const DEVICON = (slug, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`;

export const SKILL_ICON_MAP = {
  HTML: DEVICON('html5'),
  HTML5: DEVICON('html5'),
  CSS: DEVICON('css3'),
  CSS3: DEVICON('css3'),
  JavaScript: DEVICON('javascript'),
  TypeScript: DEVICON('typescript'),
  React: DEVICON('react'),
  'React Native': DEVICON('react'),
  'Vue.js': DEVICON('vuejs'),
  'Tailwind CSS': DEVICON('tailwindcss'),
  'Framer Motion': DEVICON('framermotion'),
  'Node.js': DEVICON('nodejs'),
  'Express.js': DEVICON('express'),
  Python: DEVICON('python'),
  MongoDB: DEVICON('mongodb'),
  PostgreSQL: DEVICON('postgresql'),
  Redis: DEVICON('redis'),
  Firebase: DEVICON('firebase'),
  GraphQL: DEVICON('graphql', 'plain'),
  AWS: DEVICON('amazonwebservices', 'plain-wordmark'),
  Docker: DEVICON('docker'),
  Kubernetes: DEVICON('kubernetes'),
  Terraform: DEVICON('terraform'),
  Jenkins: DEVICON('jenkins'),
  Figma: DEVICON('figma'),
  'Adobe XD': DEVICON('xd', 'plain'),
  'Adobe Photoshop': DEVICON('photoshop'),
  'Adobe Illustrator': DEVICON('illustrator'),
  'Adobe Creative Suite': DEVICON('photoshop'),
  Sketch: DEVICON('sketch'),
  Flutter: DEVICON('flutter'),
  Swift: DEVICON('swift'),
  Kotlin: DEVICON('kotlin'),
};

export function getSkillIcon(skill) {
  return SKILL_ICON_MAP[skill] || null;
}
