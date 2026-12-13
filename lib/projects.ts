export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  icon: string;
  category: string;
  status: string;
  github: string;
  gradient: string;
  website?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Application Médicale - MediCare',
    description:
      'Application web de gestion des patients et des dossiers médicaux, avec une interface dédiée au suivi des informations dans un environnement professionnel.',
    technologies: ['ASP.NET MVC', 'C#', 'Entity Framework', 'SQL Server', 'Razor', 'HTML5'],
    icon: 'ri-hospital-line',
    category: 'Backend',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/ApplicationM-dicale',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 2,
    title: 'Application de Déclaration de Naissance',
    description:
      'Application Flutter de déclaration de naissance avec stockage local SQLite, Firebase et synchronisation des données vers une plateforme en ligne.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Firebase', 'React', 'Express.js'],
    icon: 'ri-baby-line',
    category: 'Mobile',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/declaration_naissance',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    title: 'ChatBotIA - Intelligence Artificielle',
    description:
      "Application mobile Flutter et web Django conçue lors du hackathon DATA DAY de l'université INSI en juillet 2025, autour de l'intelligence artificielle.",
    technologies: ['Flutter', 'Django', 'Python', 'Machine Learning', 'TensorFlow', 'API REST'],
    icon: 'ri-robot-line',
    category: 'IA',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/ChatBotIA',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    title: 'SciComDigital',
    description:
      'Plateforme web de communication numérique pour gérer publications, services, campagnes, annonces et réseaux sociaux depuis un tableau de bord avec assistant IA.',
    technologies: ['React', 'TypeScript', 'Django', 'Python', 'Tailwind CSS'],
    icon: 'ri-megaphone-line',
    category: 'Full Stack',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/SciComDigital',
    gradient: 'from-fuchsia-500 to-violet-500',
    website: 'https://scicomdigital.vercel.app',
  },
  {
    id: 5,
    title: 'API de Déclaration',
    description:
      "API REST TypeScript pour gérer les inscriptions et déclarations, avec des routes d'administration, de traduction et un service de traitement des demandes.",
    technologies: ['TypeScript', 'Node.js', 'Express', 'Firebase Admin', 'PostgreSQL', 'Nodemailer'],
    icon: 'ri-code-box-line',
    category: 'Backend',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/D-claration-API',
    gradient: 'from-purple-500 to-violet-600',
    website: 'https://declaration-rust.vercel.app',
  },
  {
    id: 6,
    title: 'Urgence Santé',
    description:
      "Solution de dispatch d'ambulances avec application mobile, interface web de gestion, visualisation cartographique et suivi des demandes d'intervention.",
    technologies: ['React Native', 'Expo', 'React', 'Leaflet', 'Express.js', 'PostgreSQL'],
    icon: 'ri-ambulance-line',
    category: 'Full Stack',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/urgance-de-sante',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    id: 7,
    title: 'Backoffice Declaration',
    description:
      "Interface d'administration pour consulter et gérer les déclarations, les utilisateurs et les opérations liées à la plateforme.",
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Recharts'],
    icon: 'ri-dashboard-line',
    category: 'Frontend',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/backoffice-declaration',
    gradient: 'from-amber-500 to-orange-500',
    website: 'https://backoffice-declaration.vercel.app',
  },
  {
    id: 8,
    title: 'GlobalWorks',
    description:
      'Application web full-stack développée principalement en TypeScript.',
    technologies: ['React', 'TypeScript', 'Vite', 'Express.js', 'PostgreSQL'],
    icon: 'ri-global-line',
    category: 'Full Stack',
    status: 'Terminé',
    github: 'https://github.com/Jean-emeraldo/GlobalWorks',
    gradient: 'from-violet-500 to-violet-500',
    website: 'https://global-works-ten.vercel.app',
  },
];
