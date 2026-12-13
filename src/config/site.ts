export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  subtitle?: string;
  features?: string[];
  year?: string;
  links: { live?: string; source?: string };
  featured?: boolean;
  status?: string;
  image?: string;
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
};

export type FreelanceProject = {
  title: string;
  category: string;
  description: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  fullStack: string[];
};

export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export type OpenSourceContribution = {
  title: string;
  repo: string;
  prNumber: number;
  url: string;
  status: "Merged";
  description: string;
  technologies: string[];
};

export type EducationEntry = {
  degree: string;
  university: string;
  year: string;
  cgpa: string;
};

const firstName = "Subham";
const name = "Subham Samanta";
const role = "Full-Stack Developer";
const email = "subhamsamanta065@gmail.com";
const username = "Subham3008";

export const site = {
  firstName, name, role, email,
  initials: "SS",
  location: "West Bengal, India",
  timezone: "Asia/Kolkata",
  specialization: "MERN Stack Development",
  targetRoles: [
    role,
    "Software Developer",
    "MERN Stack Developer",
    "Backend Developer"
  ],
  url: "",
  seo: {
    title: `${name} — ${role}`,
    description: `${name} is a Full-Stack Developer specializing in MERN stack development, real-time applications, backend engineering, and modern web technologies.`,
    keywords: `${name}, Full Stack Developer, MERN Stack Developer, React Developer, Node.js Developer, Software Developer, Backend Developer, JavaScript, TypeScript`
  },
  profileImages: [
    "/profile.webp",
    "/profile2.webp"
  ],
  socialBannerImage: "",
  greeting: `Hey, I'm ${firstName}.`,
  tagline: "I build full-stack applications, real-time experiences, and scalable backend systems.",
  about: [
    "I'm Subham Samanta, a Full-Stack Developer with a Master's degree in Computer Applications from Techno India University. I enjoy building applications that combine intuitive user experiences with efficient and reliable backend systems.",
    "I primarily work with JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and MongoDB. My interests include backend engineering, real-time communication, event-driven architectures, and scalable application development.",
    "Through projects like Melodify and BidArena, I have gained hands-on experience with media streaming, background job processing, caching, recommendation systems, real-time bidding, authentication, and payment integration.",
    "I'm currently strengthening my knowledge of data structures, system design, backend engineering, and modern software development practices while looking for opportunities to contribute to an engineering team."
  ],
  status: {
    available: true,
    availableText: "Open to software engineering opportunities.",
    employment: "Fresher",
    joining: "Immediate joiner",
    relocation: "Open to relocating anywhere in India",
    nowLearning: [
      "Data Structures and Algorithms",
      "System Design",
      "Backend Engineering",
      "TypeScript",
      "Agentic AI"
    ],
    nowBuilding: "Full-stack applications and exploring scalable backend architectures.",
    nowListening: "",
    hobbies: ""
  },
  socials: {
    github: `https://github.com/${username}`,
    linkedin: "https://www.linkedin.com/in/subham-samanta",
    email: `mailto:${email}`,
    resume: "https://drive.google.com/file/d/1eqQd05VG475ppS1Iz5dwN2YbMV1UThTp/view?usp=sharing",
    twitter: "",
    medium: "",
    discord: ""
  },
  experience: [
    {
      company: "Euphoria GenX",
      role: "Full-Stack Web Development Intern",
      period: "February 2025 – August 2025",
      blurb: "Developed responsive web interfaces using React.js, JavaScript, HTML, CSS, Tailwind CSS, and Bootstrap.\n\nBuilt RESTful APIs and CRUD functionality using Node.js, Express.js, MongoDB, and Mongoose.\n\nImplemented authentication and role-based authorization using JWT and bcrypt.\n\nWorked with React Router, form handling, API integration, and application state management.\n\nUsed Git, GitHub, Postman, and MongoDB Compass for development, version control, API testing, and debugging.\n\nGained practical experience deploying web applications using Vercel, Render, and Netlify."
    }
  ] as Job[],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      university: "Techno India University",
      year: "2025",
      cgpa: "8.1/10"
    }
  ] as EducationEntry[],
  projects: [
    {
      title: "Melodify",
      subtitle: "Full-Stack Music Streaming & Recommendation Platform",
      featured: true,
      year: "2026",
      categories: [
        "Fullstack",
        "Backend"
      ],
      status: "Live",
      blurb: "A full-stack music streaming platform featuring adaptive audio streaming, personalized recommendations, event-driven background processing, and modern music discovery.",
      story: "Melodify is a music streaming and recommendation platform built using Next.js, TypeScript, Node.js, Express.js, MongoDB, Redis, and BullMQ.\n\nThe platform uses FFmpeg to process audio into HLS streams with four bitrate variants ranging from 64 to 192 kbps. Audio segments are stored in object storage and delivered through a CDN to support adaptive streaming.\n\nAn event-driven recommendation pipeline processes user interactions such as listening activity, likes, and playlist actions through Redis and BullMQ. Background workers handle recommendation generation and audio-processing tasks independently of the main API.\n\nThe backend exposes more than 35 REST API endpoints covering authentication, tracks, playlists, likes, listening history, recommendations, artist and album discovery, and administration.\n\nThe application separates its Express API, recommendation workers, and audio-processing worker into independent processes. Docker and GitHub Actions support containerization and automated build workflows.",
      features: [
        "Adaptive HLS audio streaming",
        "FFmpeg audio processing",
        "Four audio bitrate variants",
        "Personalized music recommendations",
        "Event-driven architecture",
        "Redis caching and BullMQ job queues",
        "Background recommendation workers",
        "Playlist and liked-song management",
        "Listening history",
        "Artist and album discovery",
        "Admin functionality",
        "REST API architecture",
        "Docker and CI workflows"
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Redis",
        "BullMQ",
        "FFmpeg",
        "HLS",
        "Docker",
        "GitHub Actions"
      ],
      links: {
        live: "https://melodify-ashy.vercel.app/",
        source: "https://github.com/Subham3008/melodify"
      },
      image: "/project-images/melodify.webp"
    },
    {
      title: "BidArena",
      subtitle: "Real-Time Auction & Bidding Platform",
      featured: true,
      year: "2026",
      categories: [
        "Fullstack",
        "Backend"
      ],
      status: "Live",
      blurb: "A real-time auction platform featuring live bidding, synchronized countdown timers, participant activity, seller dashboards, and integrated payment processing.",
      story: "BidArena is a full-stack auction and bidding platform that enables sellers to create auctions and buyers to participate in real-time bidding.\n\nSocket.IO powers live bid updates, participant activity, auction statistics, countdown synchronization, and live chat. Redis supports real-time application infrastructure.\n\nThe platform includes seller dashboards, auction management, search, filtering, pagination, protected routes, and JWT-based authentication.\n\nRazorpay integration enables auction winners to complete payments. The frontend uses React, TanStack Query, React Hook Form, and Zod to support efficient server-state management and form validation.",
      features: [
        "Real-time bidding using Socket.IO",
        "Live auction countdown timers",
        "Auction creation and management",
        "Seller dashboards",
        "Participant activity tracking",
        "Live chat",
        "Search, filtering, and pagination",
        "JWT authentication",
        "Protected routes",
        "Razorpay payment integration",
        "Responsive user interface"
      ],
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "Redis",
        "Razorpay",
        "Cloudinary",
        "JWT",
        "TanStack Query",
        "React Hook Form",
        "Zod"
      ],
      links: {
        live: "https://bidarena-indol.vercel.app/",
        source: "https://github.com/Subham3008/bidarena"
      },
      image: "/project-images/bidarena.webp"
    },
    {
      title: "Inkwell",
      subtitle: "Blog Management Application",
      featured: false,
      categories: [
        "Frontend"
      ],
      status: "Live",
      blurb: "A responsive blog management application with draft and publishing workflows, protected routes, and centralized application state.",
      story: "Inkwell is a React-based blog management application that allows users to create and manage blog content through an intuitive interface. It supports draft and published content, form handling, public and protected routes, and centralized state management using React Context.",
      features: [
        "Blog creation and management",
        "Draft and publish functionality",
        "Protected and public routes",
        "Form handling",
        "Responsive design",
        "Context-based state management"
      ],
      stack: [
        "React",
        "Tailwind CSS",
        "React Router",
        "React Hook Form",
        "Context API"
      ],
      links: {
        live: "https://blog-management-plum.vercel.app/"
      },
      image: "/project-images/inkwell.webp"
    },
    {
      title: "SkyMart",
      subtitle: "E-Commerce Frontend Application",
      featured: false,
      categories: [
        "Frontend"
      ],
      status: "Live",
      blurb: "A responsive e-commerce application featuring product discovery, search, category filters, pagination, and detailed product pages.",
      story: "SkyMart is a React-based e-commerce frontend that integrates the DummyJSON API for product data. It uses React Router loaders for data loading and supports product search, filtering, pagination, and product detail views.",
      features: [
        "Product catalog",
        "Product search",
        "Category filtering",
        "Pagination",
        "Product detail pages",
        "API integration",
        "Responsive interface",
        "React Router data loaders"
      ],
      stack: [
        "React",
        "Tailwind CSS",
        "React Router",
        "JavaScript",
        "REST APIs"
      ],
      links: {
        live: "https://my-mart-sandy.vercel.app/login"
      },
      image: "/project-images/skymart.webp"
    }
  ] as Project[],
  skills: {
    Languages: [
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SQL"
    ],
    Frontend: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "React Router",
      "React Hook Form",
      "TanStack Query",
      "Context API",
      "shadcn/ui"
    ],
    Backend: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT",
      "bcrypt",
      "Google OAuth",
      "Zod"
    ],
    "Databases and caching": [
      "MongoDB",
      "Mongoose",
      "Redis",
      "MySQL"
    ],
    "Background processing and media": [
      "BullMQ",
      "FFmpeg",
      "HLS"
    ],
    "Tools and deployment": [
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Postman",
      "VS Code",
      "Vercel",
      "Render"
    ],
    Integrations: [
      "Razorpay",
      "Cloudinary",
      "ImageKit",
      "Nodemailer"
    ]
  } as Record<string, string[]>,
  freelanceProjects: [] as FreelanceProject[],
  writing: [] as Post[],
  openSourceContributions: [] as OpenSourceContribution[],
  github: {
    username,
    api: "https://github-contributions-api.jogruber.de/v4"
  },
  analyticsEnabled: false, // Enable after activating Web Analytics on your Vercel project.
  visitorCounter: {
    key: "",
    api: "https://countapi.mileshilliard.com/api/v1"
  },
  experimentLinks: {
    yearVisualizer: "",
    thumbprint: "",
  },
  templateAuthor: "Harshit Raghuwanshi",
};

export type Site = typeof site;
