import { useRef, useState } from 'react';
import * as Avatar from '@radix-ui/react-avatar';
import { AlertCircle, Award, Camera, CheckCircle2, Eye, EyeOff, Flame, KeyRound, Lock, Save, Sparkles, Trophy, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import {
  computeAchievementBadges,
  computeLearningStreak,
  getQuizScores,
  getUserDomains,
} from '../utils/studentRewards';

export default function ProfilePage() {
  const { currentUser, updateProfile, changePassword, userSubmissions } = useAuth();
  const [name, setName] = useState(currentUser?.name || '');
  const [username, setUsername] = useState(currentUser?.username || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [saved, setSaved] = useState(false);

  // Change password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwStatus, setPwStatus] = useState(null);

  const fileInputRef = useRef(null);

  const streakDays = computeLearningStreak(userSubmissions);
  const quizScores = getQuizScores();
  const userDomains = getUserDomains();
  const badges = computeAchievementBadges(userSubmissions, quizScores, userDomains);
  const earnedCount = badges.filter((b) => b.earned).length;

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      await updateProfile({ profileImage: ev.target.result });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile({ name, username, email, phone, bio });
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (newPw !== confirmPw) {
      setPwStatus({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    const res = await changePassword(currentPw, newPw);
    if (!res.ok) {
      setPwStatus({ type: 'error', text: res.message });
      return;
    }
    setPwStatus({ type: 'success', text: res.message });
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setTimeout(() => setPwStatus(null), 4000);
  }

  return (
    <DashboardShell title="Profile Settings">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Avatar Card */}
        <div className="rounded-2xl glass-panel p-6 flex flex-col items-center text-center space-y-4 self-start">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="relative group cursor-pointer"
            title="Change profile photo"
          >
            <Avatar.Root className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-emerald-600 bg-white/80 shadow-md">
              <Avatar.Image
                src={currentUser?.profileImage || ''}
                alt={currentUser?.name || 'Student'}
                className="h-full w-full object-cover"
              />
              <Avatar.Fallback className="text-emerald-700">
                <User className="h-10 w-10" />
              </Avatar.Fallback>
            </Avatar.Root>
            <span className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm group-hover:bg-emerald-700 transition-colors">
              <Camera className="h-4 w-4" />
            </span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
          <div>
            <h2 className="text-xl font-bold text-stone-900">{currentUser?.name}</h2>
            <p className="text-sm text-emerald-700 font-medium">@{currentUser?.username}</p>
            <p className="text-xs text-stone-500 mt-1">
              Member since{' '}
              {currentUser?.joinDate
                ? new Date(currentUser.joinDate).toLocaleDateString()
                : 'Recently'}
            </p>
          </div>

          {/* Learning Streak */}
          <div className="w-full rounded-xl glass-subtle p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                <Flame className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-stone-900">Learning Streak</p>
                <p className="text-[11px] text-stone-500">Active submission days</p>
              </div>
            </div>
            <span className="text-base font-extrabold text-amber-600">
              {streakDays}d
            </span>
          </div>

          {/* Achievement Badges */}
          <div className="w-full space-y-2.5 text-left pt-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-800">
                <Trophy className="h-3.5 w-3.5 text-emerald-600" />
                Achievement Badges
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">
                {earnedCount}/{badges.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  title={badge.description}
                  className={`rounded-xl border p-2.5 transition-colors ${
                    badge.earned
                      ? 'border-emerald-200 bg-emerald-50/80'
                      : 'border-stone-200/70 glass-subtle opacity-65'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    {badge.earned ? (
                      <Award className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-stone-400" />
                    )}
                    <span className="text-[10px] font-semibold text-stone-500">
                      {badge.progress}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-stone-900 leading-tight">{badge.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSave} className="lg:col-span-2 rounded-2xl glass-panel p-6 sm:p-8 space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Profile Settings</h1>
            <p className="text-sm text-stone-500 mt-1">
              Update your personal student details and bio.
            </p>
          </div>

          {saved && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Profile updated successfully!</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profName" className="block text-xs font-medium text-stone-600 mb-1.5">
                Full Name
              </label>
              <input
                id="profName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="profUsername"
                className="block text-xs font-medium text-stone-600 mb-1.5"
              >
                Username
              </label>
              <input
                id="profUsername"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profEmail" className="block text-xs font-medium text-stone-600 mb-1.5">
                Email Address
              </label>
              <input
                id="profEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="profPhone" className="block text-xs font-medium text-stone-600 mb-1.5">
                Phone Number
              </label>
              <input
                id="profPhone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profBio" className="block text-xs font-medium text-stone-600 mb-1.5">
              Bio
            </label>
            <textarea
              id="profBio"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell instructors about your learning goals..."
              className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Save Profile
          </button>
        </form>

        {/* Change Password Card */}
        <form
          onSubmit={handlePasswordChange}
          className="lg:col-span-2 lg:col-start-2 rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">Change Password</h2>
              <p className="text-xs text-stone-500">
                Update your account password anytime from your profile.
              </p>
            </div>
          </div>

          {pwStatus && (
            <div
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                pwStatus.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50/80 text-emerald-700'
                  : 'border-rose-200 bg-rose-50/80 text-rose-700'
              }`}
            >
              {pwStatus.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{pwStatus.text}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="curPw" className="block text-xs font-medium text-stone-600 mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <input
                  id="curPw"
                  type={showCurrentPw ? 'text' : 'password'}
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  required
                  placeholder="Current password"
                  className="w-full rounded-xl glass-input pl-3.5 pr-10 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPw((p) => !p)}
                  aria-label="Toggle current password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showCurrentPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="newPw" className="block text-xs font-medium text-stone-600 mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  id="newPw"
                  type={showNewPw ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                  placeholder="Min. 6 characters"
                  className="w-full rounded-xl glass-input pl-3.5 pr-10 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw((p) => !p)}
                  aria-label="Toggle new password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showNewPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confPw" className="block text-xs font-medium text-stone-600 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="confPw"
                  type={showConfirmPw ? 'text' : 'password'}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  required
                  placeholder="Repeat new password"
                  className="w-full rounded-xl glass-input pl-3.5 pr-10 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPw((p) => !p)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showConfirmPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <KeyRound className="h-4 w-4" />
            Update Password
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
