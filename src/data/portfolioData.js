export const personalInfo = {
  name: "Keshav Goyal",
  title: "Full-Stack Developer | MERN & Computer Vision",
  tagline: "Building robust web systems, scalable backend architectures, and production-ready Computer Vision pipelines.",
  location: "Kota, Rajasthan, India",
  college: "Government Engineering College, Baran (RTU Kota)",
  degree: "Bachelor of Technology (B.Tech) in Computer Science Engineering",
  timeline: "Sep 2023 - 2027",
  email: "goyalkeshav316@gmail.com",
  phone: "+91 6378211330",
  whatsapp: "https://wa.me/916378211330",
  github: "https://github.com/keshav00o7k",
  linkedin: "https://www.linkedin.com/in/keshav00o7k/",
  portfolio: "https://keshav-goyal.vercel.app/",
  availability: "Open to Full-Stack & Backend Developer Roles",
  resumePdf: "/Keshav_Goyal_Cv.pdf",
  avatar: "/assets/images/profile.png",
  summary: "Full-Stack Developer with practical experience building end-to-end web applications and production-ready AI / Computer Vision pipelines. Skilled in scalable REST APIs, high-throughput facial search with InsightFace and FAISS, and privacy-first web apps with Next.js 15 and TypeScript. First Prize winner (Block Level), Seva First Innovation Challenge 2026, Government of Rajasthan."
};

export const skillCategories = [
  {
    category: "Languages",
    icon: "fa-solid fa-code",
    skills: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3"]
  },
  {
    category: "Frontend",
    icon: "fa-solid fa-laptop-code",
    skills: ["React.js", "Next.js 15", "Tailwind CSS", "Vite", "Recharts", "Responsive UI/UX"]
  },
  {
    category: "Backend & APIs",
    icon: "fa-solid fa-server",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Email OTP", "Scrypt / HMAC Cookie Auth", "Multer (File Uploads)"]
  },
  {
    category: "AI & Computer Vision",
    icon: "fa-solid fa-brain",
    skills: ["InsightFace (ONNX Runtime)", "FAISS (Vector Similarity Search)", "OpenCV"]
  },
  {
    category: "Databases",
    icon: "fa-solid fa-database",
    skills: ["MongoDB", "MongoDB Atlas", "Mongoose", "SQLite"]
  },
  {
    category: "DevOps & Tools",
    icon: "fa-solid fa-cloud-arrow-up",
    skills: ["Git", "GitHub", "Linux VPS", "Cloudflare Tunnels", "Render", "Vercel"]
  },
  {
    category: "AI-Assisted Development",
    icon: "fa-solid fa-wand-magic-sparkles",
    skills: ["Google Antigravity", "Claude", "ChatGPT"]
  }
];

export const experienceList = [
  {
    id: "fotographiya-fulltime",
    company: "Fotographiya",
    companyUrl: "https://fotographiya.com",
    location: "Kota, Rajasthan",
    role: "MERN Stack Developer (Hybrid)",
    duration: "Aug 2025 - Aug 2026",
    type: "Hybrid",
    subProjects: [
      {
        name: "AI Event Photo-Sharing Platform (Core Product)",
        highlights: [
          "Co-developed and scaled a full-stack event platform using React.js, Node.js, Express.js, and MongoDB Atlas.",
          "Re-architected facial retrieval from request-time scanning to upload-time vector indexing, enabling sub-second selfie-based search across 2,000+ event photos.",
          "Integrated InsightFace (ONNX Runtime) and FAISS in Python for 512-D vector extraction and similarity matching (~98% verification precision).",
          "Engineered JWT authentication, Email OTP verification, protected routes, and strict selfie validation; built async background workers to index high-resolution media without blocking requests."
        ]
      },
      {
        name: "Commercial & Wedding Web Platforms",
        liveUrls: [
          { label: "fotographiya.com", url: "https://fotographiya.com" },
          { label: "wedding.fotographiya.com", url: "https://wedding.fotographiya.com" }
        ],
        highlights: [
          "Built responsive React frontends with interactive UI, smooth transitions, lazy-loaded galleries, and lead-generation funnels.",
          "Implemented structured SEO schema metadata and OpenGraph tags to improve search visibility and inbound inquiries."
        ]
      }
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Python", "InsightFace (ONNX Runtime)", "FAISS", "JWT"]
  },
  {
    id: "fotographiya-intern",
    company: "Fotographiya",
    location: "Kota, Rajasthan (On-site)",
    role: "MERN Stack Developer Intern",
    duration: "Jun 2025 - Jul 2025",
    type: "Internship",
    highlights: [
      "Designed MongoDB schemas for event folders, media assets, and granular user permissions.",
      "Implemented JWT and Email OTP authentication flows; developed the initial facial-matching photo retrieval prototype."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Email OTP"]
  },
  {
    id: "octanet-intern",
    company: "OctaNet Services Pvt Ltd",
    location: "Remote",
    role: "Python Developer Intern",
    duration: "Oct 2024 - Nov 2024",
    type: "Internship",
    highlights: [
      "Built Python automation scripts for data processing and file handling, applying OOP, data structures, and algorithmic logic."
    ],
    techStack: ["Python", "OOP", "Data Structures"]
  }
];

export const projectList = [
  {
    slug: "wearnova",
    featured: true,
    title: "WearNova - Full-Stack Fashion E-Commerce Platform",
    liveUrl: "https://democlothing.onrender.com/",
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "Multer"],
    overview: "Built a responsive e-commerce platform with 195+ products, category routing, multi-criteria filtering (category, size S-XXL, search, price sort), pagination, and persistent cart.",
    highlights: [
      {
        title: "Catalog, Filtering & Cart",
        text: "Built a responsive e-commerce platform with 195+ products, category routing, multi-criteria filtering (category, size S-XXL, search, price sort), pagination, and persistent cart."
      },
      {
        title: "4-Step UPI Checkout & Verification",
        text: "Engineered a 4-step checkout (Cart, Address, Payment, Review) with a 3-minute UPI QR modal, UPI deep links, UTR capture, and API-level blocking of order confirmation until admin payment verification."
      },
      {
        title: "Secure Admin Dashboard",
        text: "Implemented a secure admin dashboard (scrypt hashing, HMAC-SHA256 HttpOnly cookies) for product/inventory CRUD, bulk image uploads (Multer), UPI QR configuration, and order lifecycle tracking."
      },
      {
        title: "First-Party Analytics Pipeline",
        text: "Built a first-party analytics pipeline (navigator.sendBeacon + SQLite aggregation) tracking visitors, page views, click heatpoints, and checkout funnels."
      }
    ]
  },
  {
    slug: "budget-flow-tracker",
    id: "budget-flow-tracker",
    featured: true,
    title: "Budget Flow - Personal Finance & Expense Tracker",
    liveUrl: "https://budgetflowtracker.vercel.app/",
    githubUrl: "https://github.com/keshav00o7k/budgetflowtracker",
    techStack: ["Next.js 15", "React 19", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "Recharts"],
    overview: "Built a local-first finance app with offline fallback and MongoDB Atlas cloud sync; added an automated monthly budget rollover algorithm.",
    highlights: [
      {
        title: "Local-First Sync & Budget Rollover",
        text: "Built a local-first finance app with offline fallback and MongoDB Atlas cloud sync; added an automated monthly budget rollover algorithm."
      },
      {
        title: "Visual Analytics & Privacy-First Persistence",
        text: "Developed Recharts visualizations (Pie, Line, Bar) and client-side persistence with JSON import/export for privacy-first usage."
      }
    ]
  }
];

export const achievementsList = [
  {
    title: "Seva First Innovation Challenge 2026",
    organizer: "Organised by the Department of Information Technology & Communication (DoIT&C), Government of Rajasthan, under the iStart Rajasthan initiative.",
    milestones: [
      "First Prize (Team STALKERS) - Block Level, 30 Nov 2026",
      "Second Place - District Level, 08 Dec 2026",
      "Participant - State Level, 12 Dec 2026"
    ]
  }
];

export const educationInfo = {
  institution: "Government Engineering College, Baran (RTU Kota)",
  degree: "Bachelor of Technology (B.Tech) in Computer Science Engineering",
  timeline: "Sep 2023 - 2027",
  cgpa: "7.2"
};
