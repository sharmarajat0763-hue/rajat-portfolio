export const profile = {
  name: 'Rajat Sharma',
  brand: 'Rajat.',
  role: 'Software Engineer',
  specialty: 'React Native',
  location: 'Chandigarh, India',
  phone: '+91-8556862977',
  email: 'sharma.rajat0763@gmail.com',
  linkedin: 'https://linkedin.com/in/rajat-sharma-csen',
  whatsappUrl: 'https://wa.me/918556862977',
  resumeUrl: '/documents/Rajat-Sharma-Resume.pdf',
  summary:
    'I specialize in React Native, JavaScript, and TypeScript, with strong experience shipping scalable iOS and Android apps. I lead product releases, build reusable component systems, and use AI-first workflows with Azure OpenAI, RAG, Cursor, and GitHub Copilot.',
  tagline: 'Building polished mobile products that feel fast, stable, and intentional.',
}

export const stats = [
  { label: 'Years of experience', value: '6+' },
  { label: 'Apps shipped', value: '10+' },
  { label: 'Reusable components', value: '40+' },
  { label: 'Team leadership', value: '4–6' },
]

export const skillGroups = [
  {
    title: 'Mobile & Frontend',
    items: [
      'React Native',
      'JavaScript',
      'TypeScript',
      'Redux Toolkit',
      'React Navigation',
      'Responsive UI',
      'Offline-first sync',
      'Performance tuning',
    ],
  },
  {
    title: 'Platforms & Tooling',
    items: [
      'Xcode',
      'Android Studio',
      'Firebase / Crashlytics',
      'OneSignal / FCM',
      'Git / GitHub / GitLab',
      'Azure DevOps / Jira',
      'REST APIs / Axios',
      'Agile / Scrum',
    ],
  },
  {
    title: 'AI & Product Engineering',
    items: [
      'Azure OpenAI',
      'RAG systems',
      'AI Agents',
      'Cursor',
      'GitHub Copilot',
      'Google ML Kit',
      'Accessibility APIs',
      'Secure storage',
    ],
  },
]

export const projects = [
  {
    title: 'Butler: Recipe & Meal Planner',
    period: 'Oct 2025 – Present',
    role: 'Sr. Software Engineer',
    category: 'application',
    status: 'Live',
    description:
      'Recipe and meal planning app for organizing recipes, weekly plans, pantry inventory, and smart grocery lists. Built a scalable mobile architecture with offline-first data sync.',
    impact:
      'Delivered MVP in 6 weeks; component library cut future feature work by 30%.',
    tech: ['React Native', 'MVC', 'Xcode', 'Android Studio', 'Jira', 'Git'],
    links: [
      { label: 'Website', href: 'https://butlerkitchen.com/' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/butler-recipes-meal-planner/id6756612960',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.butler.kitchen',
      },
    ],
  },
  {
    title: 'Forex Online',
    period: 'Oct 2024 – Present',
    role: 'Sr. Software Engineer',
    category: 'application',
    status: 'Live',
    description:
      'Secure foreign currency approval portal with application submission, document upload, real-time status tracking, email notifications, and AI-powered contextual help.',
    impact:
      'Reduced application processing queries by 45% via self-service tracking and AI assistance.',
    tech: ['React Native', 'REST APIs', 'Secure storage', 'Navigation'],
    links: [],
  },
  {
    title: 'We R Saksham – Interactive Games',
    period: 'May 2024 – Nov 2024',
    role: 'Sr. Software Engineer',
    category: 'application',
    status: 'Shipped',
    description:
      'Accessibility-focused learning platform with interactive games, AI-generated stories, Bionic Reading mode, and image-to-text recognition for diverse learning needs.',
    impact:
      'Enabled 500+ learners; AI story generation increased engagement by 60%.',
    tech: ['React Native', 'Azure OpenAI', 'Google ML Kit', 'Accessibility'],
    links: [],
  },
  {
    title: 'Extended Stay America – Hotel Booking',
    period: 'Apr 2023 – Jun 2024',
    role: 'Software Engineer',
    category: 'application',
    status: 'Shipped',
    description:
      'Hotel booking platform with search, reservations, nearby attractions, reviews, secure payments, and responsive UI across complex listing and booking flows.',
    impact:
      'Improved booking completion rate by 25% through UX and performance work.',
    tech: ['React Native', 'REST APIs', 'Payments', 'Performance'],
    links: [],
  },
  {
    title: 'Direct Licensing Hub',
    period: 'Jun 2021 – Mar 2023',
    role: 'Software Engineer',
    category: 'application',
    status: 'Shipped',
    description:
      'Dual-interface licensing platform with Face ID / Fingerprint auth, dynamic theming, push notifications, license management, and secure token refresh.',
    impact:
      'Cut login friction by 50%; dynamic theming supported 3 white-label clients.',
    tech: ['React Native', 'Biometrics', 'OneSignal', 'Secure storage'],
    links: [],
  },
  {
    title: 'Another Round – Golf Course Food Delivery',
    period: 'Sep 2020 – Jun 2021',
    role: 'Software Engineer',
    category: 'application',
    status: 'Shipped',
    description:
      'Golf course food delivery with user and agent workflows, live order tracking, payments, geolocation, and fulfillment notifications.',
    impact:
      'Enabled 200+ daily orders across 15 golf courses with real-time order visibility.',
    tech: ['React Native', 'JWT', 'Push notifications', 'Geolocation'],
    links: [],
  },
  {
    title: 'Manulife TravelAid',
    period: 'Jun 2020 – Sep 2020',
    role: 'Software Engineer',
    category: 'application',
    status: 'Shipped',
    description:
      'Travel insurance companion with accessibility-first navigation, claim submission, and nearby help center tracking via maps.',
    impact: 'Reduced average claim submission time by 40%.',
    tech: ['React Native', 'MapView', 'Accessibility', 'Mobile UX'],
    links: [],
  },
]

export const experience = [
  {
    title: 'Senior Software Engineer',
    company: 'R Systems, Noida',
    period: '03/2023 – Present',
    points: [
      'Owned end-to-end mobile architecture using MVC/MVVM patterns.',
      'Led product releases, app configuration, and iOS/Android deployments.',
      'Built reusable, responsive UI components for tablets and phones.',
      'Ran code reviews, cross-functional troubleshooting, and Agile ceremonies.',
    ],
  },
  {
    title: 'Developer',
    company: 'Net Solutions India Pvt Ltd',
    period: '09/2020 – 03/2023',
    points: [
      'Delivered pixel-perfect Android and iOS interfaces in React Native.',
      'Handled API integration, bug fixes, and performance optimization.',
      'Built a mini IMDB replica app and managed sprint delivery.',
      'Worked with SonarQube, Taiga, Azure DevOps, Jira, and Basecamp.',
    ],
  },
  {
    title: 'Developer Intern',
    company: 'Net Solutions India',
    period: '01/2020 – 09/2020',
    points: [
      'Joined scrum ceremonies and gathered functional requirements.',
      'Followed Git/GitLab workflows for version control.',
      'Supported development of the mini IMDB replica application.',
    ],
  },
]

export const education = [
  {
    school: 'Panjab University',
    degree: 'MCA',
    period: '2017 – 2020',
  },
  {
    school: 'Panjab University',
    degree: 'BCA',
    period: '2013 – 2016',
  },
]

export const achievements = [
  'Improved app performance by 30% through optimization and efficient rendering.',
  'Built 40+ reusable components, reducing development time by 35%.',
  'Led teams of 4–6 people to deliver 3 projects on time in Agile sprints.',
  'Delivered 10+ cross-platform React Native applications across iOS and Android.',
  'Adopted AI-first workflows to accelerate prototyping, debugging, and delivery.',
]

export const awards = [
  'Employee of the Month — Mar 2024',
  'Performance Award — Aug 2024',
  'On-Time Delivery Recognition — Dec 2025',
  'Client Appreciation — recognized across most projects',
]

export const languages = [
  { name: 'English', level: 'Professional proficiency' },
  { name: 'Hindi', level: 'Native / bilingual' },
  { name: 'Punjabi', level: 'Native / bilingual' },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Work', to: '/work' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]
