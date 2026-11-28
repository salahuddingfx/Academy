import { useRef, useState } from 'react';
import * as Avatar from '@radix-ui/react-avatar';
import * as Progress from '@radix-ui/react-progress';
import * as Tabs from '@radix-ui/react-tabs';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Send,
  Shield,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getTotalTasksCount } from '../data/tasksData';
import { getSkillIcon } from '../data/skillIcons';

export function TaskDetailsContent({ task, classNumber, onOpenSubmit }) {
  return (
    <div className="space-y-5 text-stone-700">
      <div className="rounded-xl glass-subtle p-4 border-l-4 border-l-emerald-600">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-700 mb-2">
          <BookOpen className="h-4 w-4" />
          Task Description
        </h4>
        <p className="text-sm leading-relaxed text-stone-600">{task.description}</p>
      </div>

      <div className="rounded-xl glass-subtle p-4">
        <h4 className="text-sm font-semibold text-stone-900 mb-3">Step-by-Step Requirements</h4>
        <ol className="space-y-2 list-decimal list-inside text-sm text-stone-700">
          {task.requirements.map((req, idx) => (
            <li key={idx}>{req}</li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl glass-subtle p-3 text-center">
          <Calendar className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
          <p className="text-xs text-stone-500">Due Date</p>
          <p className="text-sm font-semibold text-stone-900">{task.dueDate}</p>
        </div>
        <div className="rounded-xl glass-subtle p-3 text-center">
          <Sparkles className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
          <p className="text-xs text-stone-500">Difficulty</p>
          <p className="text-sm font-semibold text-stone-900">{task.difficulty}</p>
        </div>
        <div className="rounded-xl glass-subtle p-3 text-center">
          <Layers className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
          <p className="text-xs text-stone-500">Module</p>
          <p className="text-sm font-semibold text-stone-900">Class {classNumber}</p>
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={() => onOpenSubmit(task, classNumber)}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Proceed to Submission
        </button>
      </div>
    </div>
  );
}

export function TaskSubmitForm({ task, classNumber, onClose }) {
  const { currentUser, addSubmission } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [notes, setNotes] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const fileInputRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedFile) {
      alert('Please select a file to submit!');
      return;
    }
    const result = await addSubmission({
      taskId: task.id,
      classNumber,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      notes,
    });
    setSubmitted(result);
  }

  if (submitted) {
    return (
      <div className="text-center py-4 space-y-4">
        <CheckCircle2 className="h-14 w-14 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold text-stone-900">Task Submitted Successfully</h3>
        <p className="text-sm text-stone-600">
          Your assignment has been recorded and queued for instructor review.
        </p>
        <div className="rounded-xl glass-subtle p-4 text-left text-sm space-y-1.5 text-stone-700">
          <p>
            <span className="text-stone-500">File:</span> {submitted.fileName}
          </p>
          <p>
            <span className="text-stone-500">Size:</span>{' '}
            {(submitted.fileSize / 1024 / 1024).toFixed(2)} MB
          </p>
          <p>
            <span className="text-stone-500">Submitted:</span>{' '}
            {new Date(submitted.submissionDate).toLocaleString()}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-xl glass-subtle p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-3">
          Student Information
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-stone-500 mb-1">Name</label>
            <input
              type="text"
              value={currentUser?.name || ''}
              readOnly
              className="w-full rounded-xl glass-input px-3 py-2 text-sm text-stone-700"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Email</label>
            <input
              type="email"
              value={currentUser?.email || ''}
              readOnly
              className="w-full rounded-xl glass-input px-3 py-2 text-sm text-stone-700"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2">
          Upload Completed Work ({task.title})
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files?.length > 0) {
              setSelectedFile(e.dataTransfer.files[0]);
            }
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center backdrop-blur-md transition-colors cursor-pointer ${
            dragOver
              ? 'border-emerald-500 bg-emerald-50/70'
              : 'border-stone-300/80 bg-white/50 hover:border-emerald-400'
          }`}
        >
          {selectedFile ? (
            <>
              <FileCheck className="h-10 w-10 text-emerald-600 mb-2" />
              <p className="text-sm font-semibold text-stone-900">{selectedFile.name}</p>
              <p className="text-xs text-stone-500 mt-1">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB — Click to replace
              </p>
            </>
          ) : (
            <>
              <UploadCloud className="h-10 w-10 text-emerald-600 mb-2" />
              <p className="text-sm font-medium text-stone-800">
                Click to select or drag and drop your file
              </p>
              <p className="text-xs text-stone-500 mt-1">HTML, CSS, JS, ZIP, PDF, or Images</p>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length > 0) setSelectedFile(e.target.files[0]);
          }}
        />
      </div>

      <div>
        <label htmlFor="taskNotes" className="block text-xs font-semibold text-stone-700 mb-1.5">
          Additional Notes (Optional)
        </label>
        <textarea
          id="taskNotes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes for the instructor..."
          rows={3}
          className="w-full rounded-xl glass-input px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        <Send className="h-4 w-4" />
        Submit Assignment
      </button>
    </form>
  );
}

export function MySubmissionsModalContent({ submissions, onClose }) {
  return (
    <div className="space-y-4">
      {submissions.length === 0 ? (
        <p className="text-center text-sm text-stone-500 py-8">
          You haven&apos;t submitted any tasks yet. Browse tasks to get started.
        </p>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div key={sub.id} className="rounded-xl glass-subtle p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-stone-900">
                  Task #{sub.taskId} — Class {sub.classNumber}
                </h4>
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Submitted
                </span>
              </div>
              <p className="text-xs text-stone-700">
                File: {sub.fileName} ({(sub.fileSize / 1024 / 1024).toFixed(2)} MB)
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Submitted: {new Date(sub.submissionDate).toLocaleString()}
              </p>
              {sub.notes && <p className="text-xs text-stone-600 mt-2">Notes: {sub.notes}</p>}
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={onClose}
        className="w-full rounded-xl glass-subtle py-2.5 text-sm font-medium text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
      >
        Close
      </button>
    </div>
  );
}

export function MyProgressModalContent({ completedTasks, onClose }) {
  const totalTasks = getTotalTasksCount();
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="rounded-xl glass-subtle p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-stone-800">Overall Curriculum Progress</span>
          <span className="text-sm font-bold text-emerald-600">{progressPercentage}%</span>
        </div>
        <Progress.Root
          value={progressPercentage}
          className="relative h-3 w-full overflow-hidden rounded-full bg-stone-200/80"
        >
          <Progress.Indicator
            className="h-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </Progress.Root>
        <p className="text-xs text-stone-500 mt-2">
          {completedTasks} of {totalTasks} assignments completed
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl glass-subtle p-4">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
          <p className="text-xl font-bold text-stone-900">{completedTasks}</p>
          <p className="text-xs text-stone-500">Completed</p>
        </div>
        <div className="rounded-xl glass-subtle p-4">
          <Clock className="h-5 w-5 text-amber-600 mx-auto mb-1" />
          <p className="text-xl font-bold text-stone-900">
            {Math.max(0, totalTasks - completedTasks)}
          </p>
          <p className="text-xs text-stone-500">Remaining</p>
        </div>
        <div className="rounded-xl glass-subtle p-4">
          <BookOpen className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
          <p className="text-xl font-bold text-stone-900">{totalTasks}</p>
          <p className="text-xs text-stone-500">Total Tasks</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        Close
      </button>
    </div>
  );
}

export function EditProfileModalContent({ onClose }) {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser?.name || '');
  const [username, setUsername] = useState(currentUser?.username || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [bio, setBio] = useState(currentUser?.bio || '');

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile({ name, username, email, phone, bio });
    onClose();
  }

  const inputClass = 'w-full rounded-xl glass-input px-3 py-2 text-sm';

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div>
        <label htmlFor="editName" className="block text-xs font-medium text-stone-600 mb-1">
          Full Name
        </label>
        <input
          id="editName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="editUsername" className="block text-xs font-medium text-stone-600 mb-1">
          Username
        </label>
        <input
          id="editUsername"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="editEmail" className="block text-xs font-medium text-stone-600 mb-1">
            Email
          </label>
          <input
            id="editEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="editPhone" className="block text-xs font-medium text-stone-600 mb-1">
            Phone
          </label>
          <input
            id="editPhone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="editBio" className="block text-xs font-medium text-stone-600 mb-1">
          Bio
        </label>
        <textarea
          id="editBio"
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us a bit about yourself..."
          className={inputClass}
        />
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          Save Changes
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl glass-subtle px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export function TeamMemberModalContent({ member, onClose }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-center gap-4 border-b border-stone-200/70 pb-5">
        <Avatar.Root className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-600 bg-white/80 flex items-center justify-center">
          <Avatar.Image src={member.photoUrl} alt={member.name} className="h-full w-full object-cover" />
          <Avatar.Fallback className="text-xl font-bold text-emerald-700">
            {member.initials}
          </Avatar.Fallback>
        </Avatar.Root>
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-bold text-stone-900">{member.name}</h3>
          <p className="text-sm font-semibold text-emerald-700">{member.role}</p>
          <p className="text-xs text-stone-500 mt-0.5">{member.specialty}</p>
          <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
            {member.social.github && (
              <a
                href={member.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg glass-subtle p-1.5 text-stone-600 hover:text-stone-900"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {member.social.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg glass-subtle p-1.5 text-stone-600 hover:text-stone-900"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {member.social.email && (
              <a
                href={`mailto:${member.social.email}`}
                className="rounded-lg glass-subtle p-1.5 text-stone-600 hover:text-stone-900"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <Tabs.Root defaultValue="overview" className="space-y-4">
        <Tabs.List className="flex gap-2 border-b border-stone-200/70 pb-2">
          <Tabs.Trigger
            value="overview"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-500 data-[state=active]:bg-emerald-600 data-[state=active]:text-white cursor-pointer"
          >
            Overview
          </Tabs.Trigger>
          <Tabs.Trigger
            value="skills"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-500 data-[state=active]:bg-emerald-600 data-[state=active]:text-white cursor-pointer"
          >
            Skills &amp; Credentials
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="overview" className="space-y-4">
          <p className="text-sm leading-relaxed text-stone-600">{member.bio}</p>
          <div className="rounded-xl glass-subtle p-4">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2">
              <Award className="h-4 w-4" />
              Key Achievements
            </h4>
            <ul className="space-y-1.5 text-sm text-stone-700 list-disc list-inside">
              {member.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Tabs.Content>

        <Tabs.Content value="skills" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl glass-subtle p-3">
              <p className="text-xs text-stone-500">Experience</p>
              <p className="text-sm font-semibold text-stone-900">{member.experience}</p>
            </div>
            <div className="rounded-xl glass-subtle p-3">
              <p className="text-xs text-stone-500">Education</p>
              <p className="text-sm font-semibold text-stone-900">{member.education}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg glass-subtle px-2.5 py-1 text-xs font-medium text-stone-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </Tabs.Content>
      </Tabs.Root>

      <button
        type="button"
        onClick={onClose}
        className="w-full rounded-xl glass-subtle py-2.5 text-sm font-medium text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
      >
        Close Profile
      </button>
    </div>
  );
}

export function DeveloperProfileModalContent({ onClose }) {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'Adobe Photoshop',
    'Figma',
    'Adobe XD',
    'Adobe Illustrator',
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-center gap-4 border-b border-stone-200/70 pb-5">
        <Avatar.Root className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-600 bg-white/80 flex items-center justify-center">
          <Avatar.Image
            src="/Images/Profile-Images.png"
            alt="Salah Uddin Kader"
            className="h-full w-full object-cover"
          />
          <Avatar.Fallback className="text-xl font-bold text-emerald-700">SK</Avatar.Fallback>
        </Avatar.Root>
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-bold text-stone-900">Salah Uddin Kader</h3>
          <p className="text-sm font-semibold text-emerald-700">
            Full-Stack Developer &amp; UI/UX Designer
          </p>
          <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-2">
            <a
              href="https://github.com/salahuddingfx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg glass-subtle px-2.5 py-1 text-xs text-stone-700 hover:text-stone-900"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/salahuddingfx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg glass-subtle px-2.5 py-1 text-xs text-stone-700 hover:text-stone-900"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href="https://salahuddingfx.blogspot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg glass-subtle px-2.5 py-1 text-xs text-stone-700 hover:text-stone-900"
            >
              <Globe className="h-3.5 w-3.5" />
              Blog <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-stone-600">
        Salah Uddin Kader is a Full-Stack Developer and UI/UX Designer with over 2 years of
        experience building modern web applications and educational platforms.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl glass-subtle p-3">
          <p className="text-xs text-stone-500">Experience</p>
          <p className="text-sm font-semibold text-stone-900">2+ years</p>
        </div>
        <div className="rounded-xl glass-subtle p-3">
          <p className="text-xs text-stone-500">Education</p>
          <p className="text-sm font-semibold text-stone-900">Diploma in Civil Technology</p>
        </div>
      </div>

      <div className="rounded-xl glass-subtle p-4">
        <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2.5">
          <Shield className="h-4 w-4" />
          Technical Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => {
            const iconUrl = getSkillIcon(skill);
            return (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-lg glass-subtle px-2.5 py-1 text-xs font-medium text-stone-700"
              >
                {iconUrl && (
                  <img src={iconUrl} alt={skill} className="h-3.5 w-3.5 object-contain" loading="lazy" />
                )}
                <span>{skill}</span>
              </span>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        Close Profile
      </button>
    </div>
  );
}
