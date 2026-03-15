import type { EventCardItem, EventTeam, UserProfile } from './types'

export const events: EventCardItem[] = [
  {
    id: 1,
    slug: 'ai-collab-sprint',
    category: 'Hackathon',
    title: 'AI Collab Sprint',
    environment: 'Hybrid Lab',
    venue: 'CodeBridge Innovation Center, Baku',
    time: '18:00 - 21:00',
    shortDescription:
      'A practical hack session that turns AI ideas into working prototypes.',
    longDescription:
      'This event brings together teams with AI-driven concepts. Mentors guide participants through problem framing, roadmap design, and rapid prototyping.',
    coverLabel: 'AI',
    requirements: ['Laptop', 'GitHub account', 'Communication in team'],
    organizerMaxParticipants: 6,
    organizers: [
      {
        name: 'Laman Mammadova',
        role: 'Lead Organizer',
        socials: {
          linkedin: 'https://linkedin.com/in/laman-mammadova',
          x: 'https://x.com/lamancodes',
        },
      },
      {
        name: 'Elvin Rahimli',
        role: 'Technical Mentor',
        socials: {
          github: 'https://github.com/elvinrahimli',
        },
      },
    ],
  },
  {
    id: 2,
    slug: 'product-design-jam',
    category: 'Ideathon',
    title: 'Product Design Jam',
    environment: 'Creative Studio',
    venue: 'Design Hub 12, Baku',
    time: '14:00 - 19:00',
    shortDescription:
      'A fast-paced design challenge combining UX, UI, and product thinking.',
    longDescription:
      'Participants build a user research scenario, produce wireframes and high-fidelity mockups, and pitch their concept around a real user problem.',
    coverLabel: 'UX',
    requirements: ['Figma basics', 'Portfolio or sample work'],
    organizerMaxParticipants: 5,
    organizers: [
      {
        name: 'Aysel Hasanli',
        role: 'Design Lead',
        socials: {
          linkedin: 'https://linkedin.com/in/aysel-hasanli',
        },
      },
    ],
  },
  {
    id: 3,
    slug: 'backend-architecture-lab',
    category: 'Competition',
    title: 'Backend Architecture Lab',
    environment: 'Server Room',
    venue: 'Tech Park, Floor 3',
    time: '10:00 - 16:00',
    shortDescription:
      'A hands-on session focused on scalable backend patterns and clean architecture.',
    longDescription:
      'Teams work through practical architecture tasks: monolith to microservices migration, API contracts, queue strategy, and caching decisions.',
    coverLabel: 'API',
    requirements: ['Node.js or Go basics', 'REST API knowledge'],
    organizerMaxParticipants: 5,
    organizers: [
      {
        name: 'Murad Quliyev',
        role: 'System Architect',
        socials: {
          github: 'https://github.com/murad-quliyev',
          linkedin: 'https://linkedin.com/in/murad-quliyev',
        },
      },
    ],
  },
  {
    id: 4,
    slug: 'frontend-performance-night',
    category: 'Competition',
    title: 'Frontend Performance Night',
    environment: 'Open Workspace',
    venue: 'Digital Loft, Baku',
    time: '19:30 - 23:00',
    shortDescription:
      'An evening challenge on frontend performance, accessibility, and UX speed.',
    longDescription:
      'Teams audit the same app and tackle bundle splitting, rendering bottlenecks, and Core Web Vitals improvements.',
    coverLabel: 'FE',
    requirements: ['React fundamentals', 'Browser devtools'],
    organizerMaxParticipants: 6,
    organizers: [
      {
        name: 'Nijat Rustamov',
        role: 'Frontend Mentor',
        socials: {
          github: 'https://github.com/nijat-rustamov',
        },
      },
    ],
  },
  {
    id: 5,
    slug: 'data-storytelling-meetup',
    category: 'Ideathon',
    title: 'Data Storytelling Meetup',
    environment: 'Conference Hall',
    venue: 'Metro Center Hall A',
    time: '13:00 - 17:00',
    shortDescription:
      'A meetup on turning raw data into compelling stories and decision-ready insights.',
    longDescription:
      'Participants explore collection, cleaning, visualization, and storytelling workflows through guided exercises and mini presentations.',
    coverLabel: 'DATA',
    requirements: ['Spreadsheet familiarity', 'Basic chart reading'],
    organizerMaxParticipants: 4,
    organizers: [
      {
        name: 'Sahila Ismayil',
        role: 'Data Coach',
        socials: {
          linkedin: 'https://linkedin.com/in/sahila-ismayil',
        },
      },
    ],
  },
  {
    id: 6,
    slug: 'mobile-prototype-rally',
    category: 'Hackathon',
    title: 'Mobile Prototype Rally',
    environment: 'Prototype Lab',
    venue: 'App Garage',
    time: '12:00 - 18:00',
    shortDescription:
      'A one-day sprint to design, prototype, and validate a mobile app concept.',
    longDescription:
      'Teams craft user flows, build clickable prototypes, define onboarding strategy, and demo their concept to the jury.',
    coverLabel: 'MOB',
    requirements: ['Design or product thinking', 'Team collaboration'],
    organizerMaxParticipants: 5,
    organizers: [
      {
        name: 'Rena Karimli',
        role: 'Product Mentor',
        socials: {
          linkedin: 'https://linkedin.com/in/rena-karimli',
        },
      },
    ],
  },
  {
    id: 7,
    slug: 'security-capture-day',
    category: 'Competition',
    title: 'Security Capture Day',
    environment: 'Cyber Arena',
    venue: 'SecureWorks Arena',
    time: '11:00 - 18:00',
    shortDescription:
      'A CTF-style challenge focused on web security and incident response drills.',
    longDescription:
      'Participants solve team-based tasks in vulnerability analysis, secure coding patterns, and practical threat modeling.',
    coverLabel: 'SEC',
    requirements: ['Networking basics', 'Problem-solving mindset'],
    organizerMaxParticipants: 4,
    organizers: [
      {
        name: 'Tural Asgarli',
        role: 'Security Engineer',
        socials: {
          github: 'https://github.com/tural-asgarli',
        },
      },
    ],
  },
  {
    id: 8,
    slug: 'community-build-day',
    category: 'Ideathon',
    title: 'Community Build Day',
    environment: 'Startup Lounge',
    venue: 'Founder Space, Baku',
    time: '15:00 - 20:00',
    shortDescription:
      'A networking-first ideathon with mini build challenges across mixed disciplines.',
    longDescription:
      'Community-driven teams meet new collaborators, solve compact challenges, and receive live feedback from mentors and peers.',
    coverLabel: 'NET',
    requirements: ['Open mind', 'Collaborative attitude'],
    organizerMaxParticipants: 7,
    organizers: [
      {
        name: 'Amin Guliyev',
        role: 'Community Lead',
        socials: {
          x: 'https://x.com/aminguliyev',
        },
      },
    ],
  },
]

export const teams: EventTeam[] = [
  {
    slug: 'pixel-raiders',
    eventSlug: 'ai-collab-sprint',
    name: 'Pixel Raiders',
    description: 'AI assisted UI workflows for rapid feature delivery.',
    idea: 'Design-to-code with confidence scoring.',
    memberCount: 4,
    maxMembers: 6,
    contact: {
      discord: 'pixel-raiders#8821',
      slack: '#pixel-raiders',
    },
    members: [
      {
        name: 'Nigar Jafar',
        role: 'Frontend',
        github: 'https://github.com/nigarjafar',
        linkedin: 'https://linkedin.com/in/nigarjafar',
      },
      {
        name: 'Kamal Ali',
        role: 'Backend',
        github: 'https://github.com/kamalali',
        linkedin: 'https://linkedin.com/in/kamalali',
      },
    ],
  },
  {
    slug: 'neural-crafters',
    eventSlug: 'ai-collab-sprint',
    name: 'Neural Crafters',
    description: 'Prompt engineering and fine-tuning experiments.',
    idea: 'Team-matching AI recommender.',
    memberCount: 3,
    maxMembers: 6,
    contact: {
      discord: 'neural-crafters#9913',
      slack: '#neural-crafters',
    },
    members: [
      {
        name: 'Orkhan Zeynal',
        role: 'ML Engineer',
        github: 'https://github.com/orkhanzeynal',
        linkedin: 'https://linkedin.com/in/orkhanzeynal',
      },
    ],
  },
  {
    slug: 'flow-forge',
    eventSlug: 'product-design-jam',
    name: 'Flow Forge',
    description: 'User journeys optimized for retention.',
    memberCount: 2,
    maxMembers: 5,
    contact: {
      discord: 'flow-forge#2201',
      slack: '#flow-forge',
    },
    members: [
      {
        name: 'Arzu Mehdi',
        role: 'UX Designer',
        github: 'https://github.com/arzu-mehdi',
        linkedin: 'https://linkedin.com/in/arzu-mehdi',
      },
    ],
  },
  {
    slug: 'api-pioneers',
    eventSlug: 'backend-architecture-lab',
    name: 'API Pioneers',
    description: 'Service architecture and distributed systems.',
    idea: 'Queue-first architecture for event tools.',
    memberCount: 5,
    maxMembers: 5,
    contact: {
      discord: 'api-pioneers#3172',
      slack: '#api-pioneers',
    },
    members: [
      {
        name: 'Ramil Agayev',
        role: 'Architect',
        github: 'https://github.com/ramilagayev',
        linkedin: 'https://linkedin.com/in/ramilagayev',
      },
    ],
  },
  {
    slug: 'latency-hunters',
    eventSlug: 'frontend-performance-night',
    name: 'Latency Hunters',
    description: 'Performance-first frontend team.',
    memberCount: 4,
    maxMembers: 6,
    contact: {
      discord: 'latency-hunters#4450',
      slack: '#latency-hunters',
    },
    members: [
      {
        name: 'Ayan Babayeva',
        role: 'Frontend Engineer',
        github: 'https://github.com/ayanb',
        linkedin: 'https://linkedin.com/in/ayanb',
      },
    ],
  },
  {
    slug: 'viz-voyagers',
    eventSlug: 'data-storytelling-meetup',
    name: 'Viz Voyagers',
    description: 'Data stories that drive clear decisions.',
    memberCount: 2,
    maxMembers: 4,
    contact: {
      discord: 'viz-voyagers#7720',
      slack: '#viz-voyagers',
    },
    members: [
      {
        name: 'Farid Huseyn',
        role: 'Data Analyst',
        github: 'https://github.com/faridh',
        linkedin: 'https://linkedin.com/in/faridh',
      },
    ],
  },
  {
    slug: 'mobile-mavericks',
    eventSlug: 'mobile-prototype-rally',
    name: 'Mobile Mavericks',
    description: 'Building delightful mobile-first product prototypes.',
    memberCount: 3,
    maxMembers: 5,
    contact: {
      discord: 'mobile-mavericks#1552',
      slack: '#mobile-mavericks',
    },
    members: [
      {
        name: 'Leyla Oruj',
        role: 'Product Designer',
        github: 'https://github.com/leylaoruj',
        linkedin: 'https://linkedin.com/in/leylaoruj',
      },
    ],
  },
  {
    slug: 'shield-breakers',
    eventSlug: 'security-capture-day',
    name: 'Shield Breakers',
    description: 'Security testing and defensive coding practices.',
    memberCount: 3,
    maxMembers: 4,
    contact: {
      discord: 'shield-breakers#1084',
      slack: '#shield-breakers',
    },
    members: [
      {
        name: 'Nazim Hasanov',
        role: 'Security Analyst',
        github: 'https://github.com/nazimh',
        linkedin: 'https://linkedin.com/in/nazimh',
      },
    ],
  },
  {
    slug: 'social-builders',
    eventSlug: 'community-build-day',
    name: 'Social Builders',
    description: 'Community-first product concepts and collaboration.',
    memberCount: 1,
    maxMembers: 7,
    contact: {
      discord: 'social-builders#8020',
      slack: '#social-builders',
    },
    members: [
      {
        name: 'Ulkar Mammadli',
        role: 'Community Manager',
        github: 'https://github.com/ulkarm',
        linkedin: 'https://linkedin.com/in/ulkarm',
      },
    ],
  },
]

export const userProfile: UserProfile = {
  fullName: 'Aydin Novruz',
  field: 'Full-stack Product Engineering',
  experienceLevel: 'Mid-level (3 years)',
  goals: ['Build faster with AI', 'Find a team for pitching', 'Improve public speaking'],
  softSkills: [
    { name: 'Communication', level: 84 },
    { name: 'Leadership', level: 72 },
    { name: 'Adaptability', level: 88 },
  ],
  hardSkills: [
    { name: 'React', level: 81 },
    { name: 'Node.js', level: 76 },
    { name: 'System Design', level: 63 },
  ],
  recommendations: [
    'Join mixed-discipline teams for stronger pitch quality.',
    'Take ownership of demo storytelling in your next sprint.',
    'Pair with a data-focused teammate to validate assumptions faster.',
  ],
}
