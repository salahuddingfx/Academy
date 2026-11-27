import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import * as Avatar from '@radix-ui/react-avatar';
import { CheckCircle2, ImagePlus, MessageSquarePlus, Quote, Star, Video, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';

function StarDisplay({ rating, size = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-500">
      {[1, 2, 3, 4, 5].map((star) => {
        const full = rating >= star;
        const half = !full && rating >= star - 0.5;
        return (
          <span key={star} className={`relative inline-block ${size}`}>
            <Star className={`${size} text-stone-300`} />
            {(full || half) && (
              <span
                className={`absolute inset-0 overflow-hidden ${half ? 'w-1/2' : 'w-full'}`}
              >
                <Star className={`${size} fill-amber-500 text-amber-500`} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Tanvir Hasan',
    role: 'Full-Stack Batch 12',
    rating: 5,
    course: 'React & Node.js Track',
    comment:
      'The structured 90-class task system helped me go from basic HTML to deploying full-stack apps. The feedback loop on every assignment is super practical.',
    date: '2025-02-14',
  },
  {
    id: 2,
    name: 'Maliha Chowdhury',
    role: 'Frontend Specialist Track',
    rating: 5,
    course: 'UI/UX & Modern CSS',
    comment:
      'Clean workspace, clear requirements, and real-world projects. Submitting tasks and tracking progress in the dashboard kept me consistent every week.',
    date: '2025-02-10',
  },
  {
    id: 3,
    name: 'ashikur Rahman',
    role: 'Backend Engineering Student',
    rating: 5,
    course: 'APIs & Databases',
    comment:
      'The backend tasks covering REST APIs, MongoDB, and authentication gave me the confidence to build my own production projects.',
    date: '2025-01-29',
  },
  {
    id: 4,
    name: 'Nusrat Jahan',
    role: 'Junior Web Developer',
    rating: 4,
    course: 'JavaScript Fundamentals',
    comment:
      'Great progression from beginner DOM tasks to async JavaScript. Having all class tasks organized in one place saved so much time.',
    date: '2025-01-18',
  },
];

function getStoredReviews() {
  try {
    const raw = localStorage.getItem('academyReviews');
    return raw ? JSON.parse(raw) : INITIAL_REVIEWS;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export default function ReviewsPage({ inDashboard = false }) {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState(getStoredReviews);
  const [filterRating, setFilterRating] = useState(0);
  const [name, setName] = useState(currentUser?.name || '');
  const [course, setCourse] = useState('Full-Stack Web Development');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [imageData, setImageData] = useState('');
  const [videoData, setVideoData] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [mediaNote, setMediaNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState({});
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.review-card', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const baseReviews = inDashboard
    ? reviews.filter(
        (r) =>
          (currentUser?.email && r.authorEmail === currentUser.email) ||
          (currentUser?.name && r.name?.toLowerCase() === currentUser.name.toLowerCase())
      )
    : reviews;

  const averageRating =
    baseReviews.length > 0
      ? (baseReviews.reduce((sum, r) => sum + r.rating, 0) / baseReviews.length).toFixed(1)
      : '5.0';

  const visibleReviews =
    filterRating === 0
      ? baseReviews
      : filterRating === 5
      ? baseReviews.filter((r) => r.rating === 5)
      : filterRating === 4
      ? baseReviews.filter((r) => r.rating >= 4 && r.rating < 5)
      : baseReviews.filter((r) => r.rating < 4);

  function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageData(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  }

  function handleVideoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaNote('');
    if (file.size <= 2.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        setVideoData(String(reader.result || ''));
      };
      reader.readAsDataURL(file);
    } else {
      setVideoData(URL.createObjectURL(file));
      setMediaNote('Large video loaded for this session.');
    }
  }

  function handleAddReview(e) {
    e.preventDefault();
    const resolvedVideo = videoData || videoUrl.trim();
    const newReview = {
      id: Date.now(),
      name: name.trim() || 'Student',
      authorEmail: currentUser?.email || '',
      role: 'Web Dev Academy Student',
      rating,
      course,
      comment: comment.trim(),
      ...(imageData ? { image: imageData } : {}),
      ...(resolvedVideo ? { video: resolvedVideo } : {}),
      date: new Date().toISOString().split('T')[0],
    };
    const next = [newReview, ...reviews];
    setReviews(next);
    try {
      localStorage.setItem('academyReviews', JSON.stringify(next));
    } catch {
      // Ignore storage quota overflow for large media
    }
    setComment('');
    setImageData('');
    setVideoData('');
    setVideoUrl('');
    setMediaNote('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  const content = (
    <div ref={ref} className={inDashboard ? 'space-y-6' : 'space-y-10 py-4'}>
      {/* Header & Summary (Public only) */}
      {!inDashboard && (
        <div className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <h1 className="text-3xl font-bold text-stone-900">Student Reviews</h1>
            <p className="text-sm text-stone-600">
              Verified feedback from learners across our 90-class web engineering curriculum.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl glass-subtle px-5 py-3.5">
            <div className="text-3xl font-extrabold text-emerald-700">{averageRating}</div>
            <div>
              <StarDisplay rating={Number(averageRating)} />
              <p className="text-xs text-stone-500 mt-0.5">Based on {reviews.length} reviews</p>
            </div>
          </div>
        </div>
      )}

      {/* Filter Bar (Public only) */}
      {!inDashboard && (
        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: 'All Reviews', value: 0 },
            { label: '5 Stars', value: 5 },
            { label: '4 Stars', value: 4 },
            { label: '3 Stars', value: 3 },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilterRating(item.value)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                filterRating === item.value
                  ? 'bg-emerald-600 text-white'
                  : 'glass-subtle text-stone-700 hover:bg-white/80'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div
        className={
          inDashboard ? 'grid gap-6 lg:grid-cols-5' : 'space-y-6'
        }
      >
        {/* Reviews List */}
        <div
          className={
            inDashboard
              ? 'lg:col-span-3 space-y-4'
              : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {inDashboard && (
            <div className="flex items-center justify-between px-1">
              <h2 className="text-base font-bold text-stone-900">
                Your Submitted Reviews ({visibleReviews.length})
              </h2>
              {visibleReviews.length > 0 && (
                <span className="text-xs font-semibold text-emerald-700">
                  Avg {averageRating} / 5.0
                </span>
              )}
            </div>
          )}

          {visibleReviews.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl glass-panel p-8 text-center text-sm text-stone-500">
              {inDashboard
                ? 'You have not submitted a review yet. Use the form to share your feedback, rating, photo, or video.'
                : 'No reviews found for this rating filter.'}
            </div>
          ) : (
            visibleReviews.map((review) => {
              const initials = review.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              return (
                <motion.div
                  key={review.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  className="review-card min-w-0 overflow-hidden flex flex-col justify-between rounded-2xl glass-panel p-6"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <StarDisplay rating={review.rating} />
                        <span className="text-xs font-semibold text-stone-500">
                          {Number(review.rating).toFixed(1)}
                        </span>
                      </div>
                      <Quote className="h-4 w-4 text-emerald-600/60" />
                    </div>
                    {(() => {
                      const text = review.comment || '';
                      const isLong = text.length > 220;
                      const isExpanded = Boolean(expandedReviews[review.id]);
                      const displayText =
                        isLong && !isExpanded ? `${text.slice(0, 220)}...` : text;
                      return (
                        <div className="mb-4">
                          <p className="text-sm leading-relaxed text-stone-700 [overflow-wrap:anywhere] break-words whitespace-pre-line">
                            &ldquo;{displayText}&rdquo;
                          </p>
                          {isLong && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedReviews((prev) => ({
                                  ...prev,
                                  [review.id]: !prev[review.id],
                                }))
                              }
                              className="mt-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                            >
                              {isExpanded ? 'Show less' : 'Read more'}
                            </button>
                          )}
                        </div>
                      );
                    })()}
                    {review.image && (
                      <div className="mb-4 overflow-hidden rounded-xl border border-stone-200/70">
                        <img
                          src={review.image}
                          alt={`Review by ${review.name}`}
                          className="w-full max-h-52 object-cover"
                        />
                      </div>
                    )}
                    {review.video && (
                      <div className="mb-4 overflow-hidden rounded-xl border border-stone-200/70 bg-black">
                        <video
                          src={review.video}
                          controls
                          className="w-full max-h-52"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 border-t border-stone-200/60 pt-4">
                    <Avatar.Root className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-700">
                      <Avatar.Fallback>{initials}</Avatar.Fallback>
                    </Avatar.Root>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-stone-900 truncate">{review.name}</p>
                      <p className="text-xs text-stone-500 truncate">
                        {review.course} &middot; {review.date}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Add Review Form (Private Dashboard Only) */}
        {inDashboard && (
          <form
            onSubmit={handleAddReview}
            className="rounded-2xl glass-panel p-6 space-y-4 self-start lg:col-span-2"
          >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <MessageSquarePlus className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Share Your Review</h2>
              <p className="text-xs text-stone-500">Tell others about your experience</p>
            </div>
          </div>

          {submitted && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Thank you! Your review has been published.</span>
            </div>
          )}

          <div>
            <label htmlFor="revName" className="block text-xs font-medium text-stone-600 mb-1">
              Your Name
            </label>
            <input
              id="revName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your name"
              className="w-full rounded-xl glass-input px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="revCourse" className="block text-xs font-medium text-stone-600 mb-1">
              Track / Module
            </label>
            <input
              id="revCourse"
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
              className="w-full rounded-xl glass-input px-3 py-2 text-sm"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-stone-600">Rating (Half-stars supported)</span>
              <span className="text-xs font-bold text-amber-600">
                {(hoverRating || rating).toFixed(1)} / 5.0
              </span>
            </div>
            <div
              className="flex items-center gap-1"
              onMouseLeave={() => setHoverRating(0)}
            >
              {[1, 2, 3, 4, 5].map((star) => {
                const displayVal = hoverRating || rating;
                const full = displayVal >= star;
                const half = !full && displayVal >= star - 0.5;
                return (
                  <div key={star} className="relative h-7 w-7 cursor-pointer">
                    <Star className="h-7 w-7 text-stone-300" />
                    {(full || half) && (
                      <span
                        className={`pointer-events-none absolute inset-0 overflow-hidden ${
                          half ? 'w-1/2' : 'w-full'
                        }`}
                      >
                        <Star className="h-7 w-7 fill-amber-500 text-amber-500" />
                      </span>
                    )}
                    <button
                      type="button"
                      onMouseEnter={() => setHoverRating(star - 0.5)}
                      onClick={() => setRating(star - 0.5)}
                      aria-label={`Rate ${star - 0.5} stars`}
                      className="absolute inset-y-0 left-0 w-1/2 cursor-pointer"
                    />
                    <button
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="absolute inset-y-0 right-0 w-1/2 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="revComment" className="block text-xs font-medium text-stone-600 mb-1">
              Review
            </label>
            <textarea
              id="revComment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              placeholder="Share what you learned or liked..."
              className="w-full rounded-xl glass-input px-3 py-2 text-sm"
            />
          </div>

          {/* Image & Video Attachments */}
          <div className="space-y-2.5">
            <span className="block text-xs font-medium text-stone-600">
              Attach Photo or Video (Optional)
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex items-center justify-center gap-1.5 rounded-xl glass-subtle px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-white/80 cursor-pointer transition-colors">
                <ImagePlus className="h-4 w-4 text-emerald-600" />
                <span>Add Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <label className="flex items-center justify-center gap-1.5 rounded-xl glass-subtle px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-white/80 cursor-pointer transition-colors">
                <Video className="h-4 w-4 text-emerald-600" />
                <span>Add Video</span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Or paste a direct video URL (.mp4)"
              className="w-full rounded-xl glass-input px-3 py-2 text-xs"
            />

            {mediaNote && (
              <p className="text-[11px] text-amber-600">{mediaNote}</p>
            )}

            {imageData && (
              <div className="relative overflow-hidden rounded-xl border border-stone-200/70">
                <img src={imageData} alt="Preview" className="w-full max-h-32 object-cover" />
                <button
                  type="button"
                  onClick={() => setImageData('')}
                  aria-label="Remove image"
                  className="absolute top-1.5 right-1.5 rounded-full bg-stone-900/70 p-1 text-white hover:bg-stone-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {videoData && (
              <div className="relative overflow-hidden rounded-xl border border-stone-200/70 bg-black">
                <video src={videoData} controls className="w-full max-h-32" />
                <button
                  type="button"
                  onClick={() => setVideoData('')}
                  aria-label="Remove video"
                  className="absolute top-1.5 right-1.5 rounded-full bg-stone-900/70 p-1 text-white hover:bg-stone-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            Submit Review
          </button>
          </form>
        )}
      </div>
    </div>
  );

  if (inDashboard) {
    return <DashboardShell title="Student Reviews">{content}</DashboardShell>;
  }

  return content;
}
