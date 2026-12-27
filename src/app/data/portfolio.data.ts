export interface NavLink {
  id: string;
  label: string;
}

export interface Metric {
  value: number;
  /** Shown instead of the animated number when set. */
  text?: string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface RoleDescriptionLink {
  prefix: string;
  label: string;
  url: string;
  suffix: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'career', label: 'Career' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'coding-profile', label: 'Coding Profile' },
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  firstName: 'Vishal',
  lastName: 'Mishra',
  role: 'Software Engineer & AI/ML Enthusiast',
  bio:
    'I’m a Software Engineer with a knack for crafting scalable, cutting-edge solutions 🧑‍💻, backed by solid experience in modern tech stacks. ' +
    'I bring a strong foundation 🚀 in Core Computer Science, System Design, Data Structures, and Algorithms, paired with a growing expertise in AI/ML 🤖. ' +
    'Oh, and I secured AIR 3112 in GATE-CS-2022 during my third year of Computer Engineering 💪. ' +
    'Stick around, explore my repos 📂, and let’s geek out over code together! 🤝',
  photo: 'assets/images/profile.webp',
  resume: 'assets/pdf/Vishal_Mishra_Resume_2025.pdf',
  email: 'vishalmishra5544@gmail.com',
  linkedin: 'https://linkedin.com/in/vishal-mishra-30219917a',
  github: 'https://github.com/vishalmishra5544',
};

/** Rotating lines in the hero terminal prompt. */
export const TYPED_LINES = [
  'Software Engineer-AI @ TSS Consultancy',
  'AI/ML Enthusiast',
  'Core CS · System Design · DSA',
  'GATE-CS 2022 · AIR 3112',
];

export const HERO_STATS: Metric[] = [
  { prefix: 'AIR ', value: 3112, label: 'GATE-CS 2022' },
  { value: 9.6, decimals: 1, label: 'GPA · B.E. Computer Engineering' },
  { value: 500, suffix: '+', label: 'DSA problems solved' },
  { value: 0, text: 'Multiple', label: 'SDE role offers' },
];

/** Every technology named somewhere in the career / interests copy. */
export const TECH_STACK = [
  'Java',
  'Spring Boot',
  'Python',
  'Flask',
  'YOLO',
  'Computer Vision',
  'OCR',
  '.NET Core',
  'C#',
  'Angular',
  'TypeScript',
  'SQL Server',
  'Docker',
  'Kubernetes',
  'Azure AKS',
  'WhatsApp Business API',
  'Web Scraping',
  'WinForms',
];

export const JOURNEY = [
  {
    period: '2016-2017',
    title: 'High School',
    description: 'Excelled with 93.20% during high school phase from Manav Mandir High School in Mumbai.',
    img: 'school.jpg',
  },
  {
    period: '2018-2019',
    title: 'Junior College',
    description: 'Scored 79.38% in Science Stream with 92% in Mathematics from Navneet Jr. College in Mumbai.',
    img: 'college.jpg',
  },
  {
    period: '2019',
    title: 'Cleared Competitive Exams',
    description: 'Cleared competitive Exams for engineering entrance qualification like JEE-Mains, MHT-CET.',
    img: 'examlogo.jpg',
  },
  {
    period: '2019-2023',
    title: 'B.E. Computer Engineering',
    description: 'Graduated with 9.6 GPA from Atharva College (Affiliated to Mumbai University) in Mumbai.',
    img: 'university.jpg',
  },
  {
    period: '2022',
    title: 'Cleared GATE-CS Exam',
    description: 'Cleared GATE-Computer Science exam and secured AIR-3112 during my 3rd year of College.',
    img: 'gatelogo.jpg',
  },
  {
    period: '01/2023-04/2023',
    title: 'Software Engineer Intern at TSS Consultancy',
    description:
      'Stepped into industry-level development and developed Desktop based applications from scratch using WinForm in C# and .NET with SQL Server Database connection, Excel/PDF generation, etc.',
    img: 'tsslogo.jpg',
  },
  {
    period: '05/2023-08/2024',
    title: 'Associate Software Engineer at TSS Consultancy',
    description:
      'Gained more exposure in RESTful APIs development and crafted multiple backend .NET APIs and Angular frontend applications at TSS Consultancy.',
    img: 'tsslogo.jpg',
  },
  {
    period: '08/2024-06/2025',
    title: 'Associate Software Engineer-AI at TSS Consultancy',
    description:
      'Entered AI domain to fulfill organization need for AI-based APIs and developed computer vision APIs with YOLO and Flask alongside Java Backend systems.',
    img: 'tsslogo.jpg',
  },
  {
    period: '06/2025-Present',
    title: 'Software Engineer-AI at TSS Consultancy',
    description: 'Developing AI based Onboarding Solutions with various integrations.',
    img: 'tsslogo.jpg',
  },
];

export const COMPANY = {
  name: 'TSS Consultancy',
  logo: 'assets/images/tsslogo.jpg',
  span: '01/2023 — Present',
};

export const ROLES = [
  {
    date: '06/2025-Present',
    title: 'Software Engineer-AI',
    current: true,
    description: [
      {
        prefix: 'Building ',
        label: 'Screenzaa',
        url: 'https://screenzaa.in',
        suffix: ' - One stop solution for due diligence comprising trusted identity check & background verification platform.',
      },
      'Designed & Developed AI based Onboarding Solutions with Various Integrations involving CKYC, DIGILOCKER, NPCI, etc.',
      'Worked on various Whatsapp Business API based End to End solutions to enable Digital Onboarding Journey via Whatsapp Bot.',
    ],
  },
  {
    date: '08/2024-06/2025',
    title: 'Associate Software Engineer-AI',
    current: false,
    description: [
      'Developed computer vision APIs with YOLO and Flask alongside Java Backend systems.',
      'Worked on Computer Vision based APIs for Digital Customer Onboarding journey tasks involving classification and parsing data extracted via OCR from Aadhaar, Pan, Passport, Driving License (OVD/Government Issued Id) Cards with backend in Multi-Tenant architecture based Java SpringBoot application that consumes flask AI APIs.',
      'Integrated photo match and extraction libraries in AI APIs that enables extraction and comparing human photo in OVD/Government Issued Id cards with individual image of person.',
      'Integrated Whatsapp Business API to enable a digital customer onboarding journey via a Whatsapp Bot application and deployed the Dockerized app container in Azure Kubernetes Service(AKS).',
      'Developed multiple real time Web Scraping based systems to fetch public available data and provided APIs to consume them.',
      'Integrated third parties like Digilocker for document fetch, NPCI (tied up with UIDAI) for Aadhaar Based Authentication journey for user Digital Onboarding Systems.',
    ],
  },
  {
    date: '05/2023-08/2024',
    title: 'Associate Software Engineer',
    current: false,
    description: [
      'Worked on BackEnd side with major focus on .Net Core based APIs creation alongside with Sql server, Angular, Typescript & desktop application with Win Forms UI.',
      'Developed DotNet based APIs along with integration in frontend web application.',
      'Created SDKs for various APIs with Authentication, Encryption/Decryption, Bulk Request Processing, etc.',
    ],
  },
  {
    date: '01/2023-04/2023',
    title: 'Software Engineer Intern',
    current: false,
    description: [
      'Developed Desktop based applications from scratch using WinForms in C# and .NET',
      'Integrated with Sql Server Database connection',
      'Generated outputs via Excel, PDF, etc. for visualization of data.',
    ],
  },
];

export const ACHIEVEMENTS: {
  img: string;
  alt: string;
  title: string;
  description: string;
  metric: Metric;
  wide?: boolean;
}[] = [
  {
    img: 'softwareengineering.png',
    alt: 'Software engineering job offers',
    title: 'Secured Multiple Software Engineering Offers',
    description: 'Earned offers from TSS Consultancy, MindStix, HexaWare, and TCS for Software Engineering roles.',
    metric: { value: 0, text: 'Multiple', label: 'offers' },
    wide: true,
  },
  {
    img: 'graduation.jpg',
    alt: 'Graduation in B.E. Computer Engineering',
    title: 'Graduated with a 9.6 GPA in B.E in Computer Engineering from Mumbai University',
    description:
      'Completed B.E. in Computer Engineering (2019-2023) with a consistent 9.6 GPA across all semesters from Atharva College of Engineering affiliated with Mumbai University.',
    metric: { value: 9.6, decimals: 1, label: 'GPA' },
    wide: true,
  },
  {
    img: 'gatelogo.jpg',
    alt: 'GATE exam logo',
    title: 'Secured AIR-3112 in GATE-CS 2022',
    description: 'Achieved All India Rank 3112 in GATE-Computer Science during my third year of B.E. in 2022.',
    metric: { prefix: 'AIR ', value: 3112, label: 'GATE-CS 2022' },
  },
  {
    img: 'programming.jpg',
    alt: 'Programming and DSA problem solving',
    title: 'Solved 500+ Programming DSA Problems',
    description:
      'Completed over 500 DSA problems on platforms like GeeksForGeeks, LeetCode, CodeForces, CodeChef, and HackerRank.',
    metric: { value: 500, suffix: '+', label: 'problems' },
  },
  {
    img: 'gfglogo.jpg',
    alt: 'GeeksForGeeks logo',
    title: 'Ranked Top 2 on GFG Practice Platform',
    description:
      'Climbed to the top 2 institute rank on GeeksForGeeks Practice through consistent DSA problem-solving.',
    metric: { prefix: 'Top ', value: 2, label: 'institute rank' },
  },
  {
    img: 'examlogo.jpg',
    alt: 'Engineering entrance exams',
    title: 'Cleared JEE-Mains, MHT-CET, and Appeared for JEE-Advanced',
    description: 'Passed JEE-Mains (90th percentile), MHT-CET (95th percentile), and appeared for JEE-Advanced.',
    metric: { value: 95, suffix: 'th', label: 'percentile · MHT-CET' },
  },
  {
    img: 'maharashtraboard.jpg',
    alt: 'Maharashtra State Board logo, H.S.C. (12th)',
    title: 'Scored 79.38% in 12th (H.S.C) Boards',
    description: 'Achieved 79.38% in 12th (H.S.C) Boards in Science stream, with 92% in Mathematics.',
    metric: { value: 79.38, decimals: 2, suffix: '%', label: 'H.S.C · 12th' },
  },
  {
    img: 'maharashtraboard.jpg',
    alt: 'Maharashtra State Board logo, S.S.C. (10th)',
    title: 'Scored 93.20% in 10th (S.S.C) Boards',
    description: 'Attained 93.20% in 10th (S.S.C) Boards examination.',
    metric: { value: 93.2, decimals: 2, suffix: '%', label: 'S.S.C · 10th' },
  },
];

export const PROJECTS = [
  {
    title: 'My E-Classroom',
    url: 'https://github.com/vishalmishra5544/MY_E-Classroom',
    kind: 'GitHub repository',
    description:
      'Crafted a learning management system (LMS) for online teaching and learning, with an online quiz feature.',
  },
  {
    title: 'My Medi Helper',
    url: 'https://vishalmishra5544.github.io/mymedihelper-.github.io/',
    kind: 'Live site',
    description:
      'Developed an e-pharmacy system that finds local medical shops and medicine details from just a pincode.',
  },
];

export const CODING_PROFILES: {
  name: string;
  url: string;
  img: string;
  description: string;
  metric: Metric;
}[] = [
  {
    name: 'GeeksForGeeks',
    url: 'https://www.geeksforgeeks.org/user/vishalmishra5544/',
    img: 'gfglogo.jpg',
    description: 'Max Contest rating 1733. Ranked top 2 at institute level.',
    metric: { value: 1733, label: 'max contest rating' },
  },
  {
    name: 'Codeforces',
    url: 'https://codeforces.com/profile/vishalmishra5544',
    img: 'codeforceslogo.png',
    description: 'Max Contest Rating of 935.',
    metric: { value: 935, label: 'max contest rating' },
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/vishalmishra5544',
    img: 'hackerranklogo.png',
    description: '5⭐ in Problem Solving in C++ and Java.',
    metric: { value: 5, suffix: '★', label: 'problem solving' },
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/vishal_mishra5/',
    img: 'leetcodelogo.png',
    description: 'Max Contest rating 1488.',
    metric: { value: 1488, label: 'max contest rating' },
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/users/vishal_mishra5',
    img: 'codecheflogo.jpg',
    description: 'Max Contest rating 1281.',
    metric: { value: 1281, label: 'max contest rating' },
  },
];

export const EDUCATION = [
  {
    img: 'university.jpg',
    alt: 'Atharva College, Mumbai University',
    degree: 'B.E. Computer Engineering',
    school: 'Atharva College, Mumbai',
    years: '2019-2023',
    score: 'GPA: 9.6/10',
  },
  {
    img: 'college.jpg',
    alt: 'Navneet Jr. College, Mumbai',
    degree: 'H.S.C. (12th)',
    school: 'Navneet Jr. College, Mumbai',
    years: '2018-2019',
    score: '79.38%',
  },
  {
    img: 'school.jpg',
    alt: 'Manav Mandir High School, Mumbai',
    degree: 'S.S.C. (10th)',
    school: 'Manav Mandir High School, Mumbai',
    years: '2016-2017',
    score: '93.20%',
  },
];

export const INTERESTS = [
  {
    img: 'ailogo.jpg',
    alt: 'Artificial intelligence illustration',
    title: 'Artificial Intelligence',
    description:
      'Exploring various AI/ML developments specially computer vision and machine learning innovations for Intelligent Systems.',
  },
  {
    img: 'codinglogo.jpg',
    alt: 'Software development illustration',
    title: 'Software Development',
    description: 'Building scalable apps with backend comprising Java, .NET, Python and frontend with Angular.',
  },
  {
    img: 'systemdesign.jpg',
    alt: 'System design illustration',
    title: 'Robust System Architecture Design',
    description: 'Exploring robust solutions for system architectures and designing based on use cases.',
  },
  {
    img: 'cloudlogo.png',
    alt: 'Cloud computing illustration',
    title: 'Cloud Computing Services',
    description: 'Streamlining deployments and orchestrations workflows with Docker and Kubernetes.',
  },
];

export const CONTACTS = [
  { label: 'E-MAIL', handle: 'vishalmishra5544@gmail.com', url: 'mailto:vishalmishra5544@gmail.com', img: 'emaillogo.jpg' },
  { label: 'LinkedIn', handle: 'vishal-mishra-30219917a', url: 'https://linkedin.com/in/vishal-mishra-30219917a', img: 'linkedin.png' },
  { label: 'Instagram', handle: '@vishalmishra5544', url: 'https://www.instagram.com/vishalmishra5544', img: 'instagram.jpg' },
  { label: 'GitHub', handle: 'vishalmishra5544', url: 'https://github.com/vishalmishra5544', img: 'github.png' },
  { label: 'Peerlist', handle: 'vishalmishra54', url: 'https://peerlist.io/vishalmishra54', img: 'peerlist.jpg' },
];
