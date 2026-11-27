import { Link, useParams } from 'react-router-dom';
import * as Avatar from '@radix-ui/react-avatar';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { teamMembers } from '../data/teamData';
import { getSkillIcon } from '../data/skillIcons';

function SkillBadge({ skill }) {
  const iconUrl = getSkillIcon(skill);
  return (
    <span className="inline-flex items-center gap-2 rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-stone-700">
      {iconUrl ? (
        <img src={iconUrl} alt={skill} className="h-4 w-4 object-contain" loading="lazy" />
      ) : (
        <Code2 className="h-3.5 w-3.5 text-emerald-600" />
      )}
      <span>{skill}</span>
    </span>
  );
}

export default function TeamMemberPage() {
  const { id } = useParams();
  const member = teamMembers.find((m) => String(m.id) === String(id));

  if (!member) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center space-y-4">
        <div className="rounded-2xl glass-panel p-8 space-y-4">
          <h1 className="text-2xl font-bold text-stone-900">Team Member Not Found</h1>
          <p className="text-sm text-stone-600">
            The instructor profile you requested does not exist.
          </p>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Our Team
          </Link>
        </div>
      </div>
    );
  }

  const otherMembers = teamMembers.filter((m) => m.id !== member.id);

  return (
    <div className="space-y-8 py-4">
      <div>
        <Link
          to="/team"
          className="inline-flex items-center gap-2 rounded-xl glass-subtle px-4 py-2 text-sm font-medium text-stone-700 hover:bg-white/85 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Our Team
        </Link>
      </div>

      {/* Profile Header */}
      <div className="rounded-3xl glass-panel p-6 sm:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
        <Avatar.Root className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-emerald-600 bg-white/80 flex items-center justify-center shadow-md">
          <Avatar.Image src={member.photoUrl} alt={member.name} className="h-full w-full object-cover" />
          <Avatar.Fallback className="text-3xl font-bold text-emerald-700">
            {member.initials}
          </Avatar.Fallback>
        </Avatar.Root>

        <div className="flex-1 text-center md:text-left space-y-3">
          <div>
            <span className="inline-block rounded-lg bg-emerald-50/90 border border-emerald-200/80 px-3 py-1 text-xs font-semibold text-emerald-700 mb-2">
              {member.role}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900">{member.name}</h1>
            <p className="text-sm sm:text-base font-medium text-stone-600 mt-1">
              {member.specialty}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-stone-600 max-w-3xl">
            {member.bio}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-2">
            {member.social.github && (
              <a
                href={member.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl glass-subtle px-3.5 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {member.social.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl glass-subtle px-3.5 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {member.social.email && (
              <a
                href={`mailto:${member.social.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email {member.name.split(' ')[0]}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Credentials & Skills */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          <div className="rounded-2xl glass-panel p-5 flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Experience</p>
              <p className="text-base font-bold text-stone-900">{member.experience}</p>
            </div>
          </div>

          <div className="rounded-2xl glass-panel p-5 flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Education</p>
              <p className="text-base font-bold text-stone-900">{member.education}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
            <Code2 className="h-5 w-5 text-emerald-600" />
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <SkillBadge key={skill} skill={skill} />
            ))}
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
            <Award className="h-5 w-5 text-emerald-600" />
            Key Achievements
          </h2>
          <ul className="space-y-2.5 text-sm text-stone-700">
            {member.achievements.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Other Mentors */}
      <div className="space-y-4 pt-2">
        <h2 className="text-lg font-bold text-stone-900">More Mentors</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {otherMembers.map((other) => (
            <Link
              key={other.id}
              to={`/team/${other.id}`}
              className="rounded-2xl glass-panel p-4 flex items-center gap-3 hover:border-emerald-400/60 transition-all"
            >
              <Avatar.Root className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-emerald-600 bg-white/80 flex items-center justify-center">
                <Avatar.Image
                  src={other.photoUrl}
                  alt={other.name}
                  className="h-full w-full object-cover"
                />
                <Avatar.Fallback className="text-xs font-bold text-emerald-700">
                  {other.initials}
                </Avatar.Fallback>
              </Avatar.Root>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-stone-900 truncate">{other.name}</p>
                <p className="text-xs text-stone-500 truncate">{other.role}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
