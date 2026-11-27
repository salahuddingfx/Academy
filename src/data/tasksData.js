const baseTasksData = {
  1: [
    {
      id: 1,
      title: 'HTML Basics',
      description: 'Learn HTML structure and elements.',
      requirements: ['Create semantic HTML', 'Use headings and lists'],
      dueDate: '2024-01-20',
      difficulty: 'Beginner',
    },
    {
      id: 101,
      title: 'HTML Forms',
      description: 'Build forms and handle input types.',
      requirements: ['Create form fields', 'Use labels and validation'],
      dueDate: '2024-01-22',
      difficulty: 'Beginner',
    },
  ],
  2: [
    {
      id: 2,
      title: 'CSS Fundamentals',
      description: 'Styling with CSS selectors and layout.',
      requirements: ['Use Flexbox', 'Apply responsive design'],
      dueDate: '2024-01-24',
      difficulty: 'Beginner',
    },
    {
      id: 102,
      title: 'Advanced CSS',
      description: 'Learn transitions and animations.',
      requirements: ['Create animations', 'Use transitions'],
      dueDate: '2024-01-26',
      difficulty: 'Intermediate',
    },
  ],
  3: [
    {
      id: 3,
      title: 'JavaScript Variables & Functions',
      description: 'Practice JavaScript fundamentals.',
      requirements: ['Create variables', 'Write functions'],
      dueDate: '2024-01-28',
      difficulty: 'Beginner',
    },
    {
      id: 203,
      title: 'DOM Manipulation Basics',
      description: 'Learn to manipulate HTML elements using JavaScript.',
      requirements: ['Select DOM elements', 'Change content', 'Add event listeners'],
      dueDate: '2024-01-30',
      difficulty: 'Intermediate',
    },
  ],
  4: [
    {
      id: 4,
      title: 'Responsive Portfolio',
      description: 'Build a responsive portfolio website.',
      requirements: ['Mobile-first design', 'Use Grid or Flexbox'],
      dueDate: '2024-01-30',
      difficulty: 'Intermediate',
    },
    {
      id: 104,
      title: 'Bootstrap Framework',
      description: 'Create a responsive website using Bootstrap.',
      requirements: ['Use Bootstrap components', 'Customize theme'],
      dueDate: '2024-02-02',
      difficulty: 'Intermediate',
    },
  ],
  5: [
    {
      id: 5,
      title: 'Interactive To-Do App',
      description: 'Create a to-do application.',
      requirements: ['DOM manipulation', 'Local storage'],
      dueDate: '2024-02-05',
      difficulty: 'Intermediate',
    },
    {
      id: 105,
      title: 'JavaScript Arrays & Objects',
      description: 'Work with arrays and objects.',
      requirements: ['Manipulate arrays', 'Use object methods'],
      dueDate: '2024-02-08',
      difficulty: 'Intermediate',
    },
  ],
  6: [
    {
      id: 106,
      title: 'ES6+ Features',
      description: 'Learn modern JavaScript features.',
      requirements: ['Arrow functions', 'Destructuring'],
      dueDate: '2024-02-10',
      difficulty: 'Intermediate',
    },
    {
      id: 206,
      title: 'Async JavaScript',
      description: 'Master promises and async/await.',
      requirements: ['Use promises', 'Implement async/await'],
      dueDate: '2024-02-12',
      difficulty: 'Advanced',
    },
  ],
  7: [
    {
      id: 107,
      title: 'API Integration',
      description: 'Integrate external APIs.',
      requirements: ['Fetch data', 'Handle responses'],
      dueDate: '2024-02-15',
      difficulty: 'Advanced',
    },
    {
      id: 207,
      title: 'Weather App Project',
      description: 'Build a weather application.',
      requirements: ['Use weather API', 'Display current weather'],
      dueDate: '2024-02-18',
      difficulty: 'Advanced',
    },
  ],
  8: [
    {
      id: 108,
      title: 'React Introduction',
      description: 'Get started with React.',
      requirements: ['Create components', 'Use JSX'],
      dueDate: '2024-02-20',
      difficulty: 'Advanced',
    },
    {
      id: 208,
      title: 'React Props & State',
      description: 'Master props and state.',
      requirements: ['Pass props', 'Manage state'],
      dueDate: '2024-02-22',
      difficulty: 'Advanced',
    },
  ],
  9: [
    {
      id: 109,
      title: 'React Hooks',
      description: 'Learn React hooks.',
      requirements: ['useState', 'useEffect'],
      dueDate: '2024-02-25',
      difficulty: 'Advanced',
    },
    {
      id: 209,
      title: 'React Router',
      description: 'Implement client-side routing.',
      requirements: ['Set up routes', 'Handle navigation'],
      dueDate: '2024-02-28',
      difficulty: 'Advanced',
    },
  ],
  10: [
    {
      id: 110,
      title: 'Node.js Basics',
      description: 'Intro to server-side JavaScript.',
      requirements: ['Set up Node', 'Create server'],
      dueDate: '2024-03-02',
      difficulty: 'Advanced',
    },
    {
      id: 210,
      title: 'Express.js Framework',
      description: 'Build apps with Express.',
      requirements: ['Create API routes', 'Handle middleware'],
      dueDate: '2024-03-05',
      difficulty: 'Advanced',
    },
  ],
};

const advancedTopics = [
  'MongoDB Database',
  'RESTful APIs',
  'Authentication & JWT',
  'File Upload System',
  'Real-time Chat App',
  'E-commerce Platform',
  'Blog Management',
  'User Dashboard',
  'Payment Integration',
  'Email System',
  'Image Gallery',
  'Social Media App',
  'Task Management',
  'Calendar App',
  'Video Streaming',
  'Music Player',
  'Game Development',
  'Data Visualization',
  'Machine Learning',
  'AI Chatbot',
  'Blockchain Basics',
  'Cryptocurrency',
  'NFT Marketplace',
  'Cloud Deployment',
  'Docker Containers',
  'Microservices',
  'GraphQL API',
  'Progressive Web App',
  'Mobile App',
  'Desktop App',
  'Chrome Extension',
  'VS Code Extension',
  'Automation Scripts',
  'Testing Framework',
  'CI/CD Pipeline',
  'Performance Optimization',
  'Security Implementation',
  'Accessibility Features',
  'SEO Optimization',
  'Analytics Integration',
];

const projectTypes = [
  'Build a complete',
  'Create an advanced',
  'Develop a modern',
  'Design and implement',
  'Build a scalable',
  'Create a responsive',
  'Develop a full-stack',
  'Build an interactive',
  'Create a dynamic',
  'Develop a professional',
];

const requirementSets = [
  ['Use modern JavaScript ES6+', 'Implement responsive design', 'Add proper error handling'],
  ['Follow MVC architecture', 'Use database integration', 'Implement user authentication'],
  ['Add real-time features', 'Use modern frameworks', 'Implement API integration'],
  ['Follow best practices', 'Add comprehensive testing', 'Use version control'],
  ['Implement security measures', 'Add performance optimization', 'Use cloud deployment'],
  ['Add mobile responsiveness', 'Implement PWA features', 'Use modern build tools'],
  ['Follow accessibility guidelines', 'Add SEO optimization', 'Implement analytics'],
  ['Use TypeScript', 'Add comprehensive documentation', 'Implement CI/CD pipeline'],
];

const tasksData = { ...baseTasksData };

for (let i = 11; i <= 90; i++) {
  const topicIndex = (i - 11) % advancedTopics.length;
  const projectTypeIndex = (i - 11) % projectTypes.length;
  const reqIndex = (i - 11) % requirementSets.length;

  const month = Math.ceil(i / 10) + 2;
  const day = ((i - 1) % 10) * 3 + 5;

  tasksData[i] = [
    {
      id: i * 10,
      title: `${projectTypes[projectTypeIndex]} ${advancedTopics[topicIndex]}`,
      description: `${projectTypes[projectTypeIndex]} ${advancedTopics[topicIndex].toLowerCase()} system for Class ${i}. This advanced project will test your full-stack development skills.`,
      requirements: requirementSets[reqIndex],
      dueDate: `2024-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      difficulty: i <= 20 ? 'Intermediate' : i <= 35 ? 'Advanced' : 'Expert',
    },
    {
      id: i * 10 + 1,
      title: `${advancedTopics[topicIndex]} - Frontend`,
      description: `Focus on the frontend implementation of ${advancedTopics[topicIndex].toLowerCase()} with modern UI/UX design.`,
      requirements: ['Create responsive UI', 'Implement modern design', 'Add interactive features'],
      dueDate: `2024-${String(month).padStart(2, '0')}-${String(day + 3).padStart(2, '0')}`,
      difficulty: i <= 20 ? 'Intermediate' : i <= 35 ? 'Advanced' : 'Expert',
    },
    {
      id: i * 10 + 2,
      title: `${advancedTopics[topicIndex]} - Backend`,
      description: `Develop the backend infrastructure for ${advancedTopics[topicIndex].toLowerCase()} with robust API design.`,
      requirements: ['Build RESTful APIs', 'Implement database design', 'Add security measures'],
      dueDate: `2024-${String(month).padStart(2, '0')}-${String(day + 6).padStart(2, '0')}`,
      difficulty: i <= 20 ? 'Advanced' : 'Expert',
    },
  ];
}

export function getTotalTasksCount() {
  return Object.values(tasksData).reduce((sum, list) => sum + list.length, 0);
}

export default tasksData;
