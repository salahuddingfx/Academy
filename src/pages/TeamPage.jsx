import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Avatar from '@radix-ui/react-avatar';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { teamMembers } from '../data/teamData';

export default function TeamPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-10 py-4">
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900">Meet Our Team</h1>
        <p className="text-sm sm:text-base text-stone-600">
          The engineering educators and mentors behind Web Dev Academy
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            onClick={() => navigate(`/team/${member.id}`)}
            className="cursor-pointer rounded-2xl glass-panel p-6 text-center hover:border-emerald-400/60 transition-all"
          >
            <Avatar.Root className="mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-600 bg-white/80">
              <Avatar.Image
                src={member.photoUrl}
                alt={member.name}
                className="h-full w-full object-cover"
              />
              <Avatar.Fallback className="text-xl font-bold text-emerald-700">
                {member.initials}
              </Avatar.Fallback>
            </Avatar.Root>

            <h3 className="text-lg font-bold text-stone-900">{member.name}</h3>
            <p className="text-sm font-semibold text-emerald-700 mt-0.5">{member.role}</p>
            <p className="text-xs text-stone-500 mt-1">{member.specialty}</p>

            <div
              className="mt-4 flex items-center justify-center gap-2 border-t border-stone-200/60 pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              {member.social.github && (
                <a
                  href={member.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg glass-subtle p-2 text-stone-600 hover:text-stone-900 transition-colors"
                  aria-label={`${member.name} GitHub`}
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {member.social.linkedin && (
                <a
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg glass-subtle p-2 text-stone-600 hover:text-stone-900 transition-colors"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {member.social.email && (
                <a
                  href={`mailto:${member.social.email}`}
                  className="rounded-lg glass-subtle p-2 text-stone-600 hover:text-stone-900 transition-colors"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
              <Link
                to={`/team/${member.id}`}
                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                View Profile <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
