export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'Frontend' | 'AI & Python' | 'Systems';
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  metrics?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: { name: string; level: number; icon: string; description: string }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  organization: string;
  description: string[];
  tags: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Aadhi Raj J",
  title: "Computer Science Engineering Student",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Problem Solver",
    "Tech Explorer",
    "Software Engineer"
  ],
  bio: "I'm a Computer Science Engineering student passionate about building modern web applications and solving real-world problems through technology. I enjoy creating responsive websites, exploring new technologies, and continuously improving my software development skills.",
  degree: "B.E Computer Science Engineering",
  passion: "Building innovative web applications and cutting-edge software solutions.",
  mission: "To become a skilled software engineer who creates meaningful, intuitive, and high-impact digital experiences.",
  avatar: "/aadhi_photo.jpg",
  email: "aadhiraj.dev@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  location: "Tamil Nadu, India",
  resumeUrl: "#",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    icon: "Code2",
    color: "#00f0ff",
    skills: [
      { name: "C", level: 85, icon: "FileCode", description: "Memory management & low-level algorithms" },
      { name: "C++", level: 90, icon: "Cpu", description: "Object Oriented Programming & Data Structures" },
      { name: "Python", level: 92, icon: "Terminal", description: "Scripting, Automation, Data Science & APIs" },
      { name: "JavaScript", level: 95, icon: "Zap", description: "ES6+, Async programming & modern DOM manipulation" },
    ]
  },
  {
    title: "Frontend",
    icon: "Layout",
    color: "#a855f7",
    skills: [
      { name: "HTML", level: 98, icon: "Globe", description: "Semantic markup & web accessibility (a11y)" },
      { name: "CSS", level: 95, icon: "Palette", description: "Flexbox, Grid, Animations & Glassmorphism" },
      { name: "React", level: 92, icon: "Atom", description: "Hooks, Context, Performance & Component Architecture" },
      { name: "Tailwind", level: 94, icon: "Wind", description: "Utility-first responsive design & custom design systems" },
    ]
  },
  {
    title: "Backend",
    icon: "Server",
    color: "#3b82f6",
    skills: [
      { name: "FastAPI", level: 88, icon: "Zap", description: "High-performance Python REST APIs & Async endpoints" },
      { name: "Node.js", level: 86, icon: "Server", description: "Event loop, Express middleware & API integration" },
    ]
  },
  {
    title: "Tools & DevOps",
    icon: "Wrench",
    color: "#10b981",
    skills: [
      { name: "Git", level: 90, icon: "GitBranch", description: "Version control, branching strategies & rebase" },
      { name: "GitHub", level: 92, icon: "Github", description: "CI/CD pipelines, Pull Requests & Project Management" },
      { name: "VS Code", level: 95, icon: "Code", description: "Custom extensions, debugging & productivity tools" },
      { name: "Linux", level: 88, icon: "Terminal", description: "Bash shell scripting, process management & server admin" },
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "cyber-hub",
    title: "Nexus Cyber Analytics Portal",
    subtitle: "Real-time AI Threat Dashboard & Network Telemetry",
    description: "A futuristic real-time monitoring system featuring interactive 3D graphs, live socket streams, and automated anomaly detection.",
    longDescription: "Built with React, Three.js, and FastAPI. Includes custom shader visualizers, live system metrics streaming, interactive 3D nodal topology, and instant incident response alerting.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    techStack: ["React", "Three.js", "FastAPI", "Tailwind CSS", "Python"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    metrics: "Sub-10ms Latency | 60 FPS 3D Render"
  },
  {
    id: "quantum-code",
    title: "Aura AI Code Synthesizer",
    subtitle: "Intelligent Developer Productivity Assistant",
    description: "Web application powered by LLM APIs that transforms natural language prompts into clean, optimized TypeScript & Python code.",
    longDescription: "Features syntax highlighting, multi-file code diff generator, algorithmic time-complexity analysis, and one-click code refactoring.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    techStack: ["React", "Node.js", "JavaScript", "Tailwind CSS", "OpenAI API"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    metrics: "98% Code Accuracy | 10k+ Queries"
  },
  {
    id: "3d-space-portfolio",
    title: "Celestial 3D Web Experience",
    subtitle: "Interactive WebGL Orbital Explorer",
    description: "An immersive 3D space exploration site created with React Three Fiber, custom GLSL lighting shaders, and audio reactive particles.",
    longDescription: "Demonstrates advanced 3D web engineering, particle simulations with over 50,000 instanced vertices, and glassmorphic micro-UI controls.",
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    techStack: ["React", "Three.js", "React Three Fiber", "GSAP", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    metrics: "Smooth 60 FPS | Zero Drop"
  },
  {
    id: "fast-algo-visualizer",
    title: "OmniAlgo 3D Sorting Engine",
    subtitle: "Interactive Data Structures & Algorithm Lab",
    description: "A high-performance algorithmic visualizer built in C++ and WebAssembly that renders complex graph traversals in 3D.",
    longDescription: "Supports Dijkstra, A* Pathfinding, QuickSort, MergeSort, and BST rotations in realtime with step-by-step playback speed controls.",
    category: "Systems",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80",
    techStack: ["C++", "Python", "JavaScript", "HTML5", "CSS3"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    metrics: "WebAssembly Accelerated"
  },
  {
    id: "smart-campus",
    title: "Smart Campus IoT Network",
    subtitle: "Automated Resource Management System",
    description: "Python FastAPI backend connecting smart sensors for attendance tracking, classroom scheduling, and energy consumption monitoring.",
    longDescription: "Integrated with MQTT brokers, MySQL database, and responsive React dashboard for real-time campus administration analytics.",
    category: "AI & Python",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    techStack: ["Python", "FastAPI", "React", "Linux", "Git"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    metrics: "Active Campus Testing"
  },
  {
    id: "dev-flow-cli",
    title: "DevFlow CLI & Shell Tools",
    subtitle: "Developer Workflow Automation",
    description: "Custom Linux command-line interface written in C++ and Python to automate project initialization, git hooks, and container builds.",
    longDescription: "Streamlines repetitive developer commands, generates standardized boilerplate code, and manages environment variables with encryption.",
    category: "Systems",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1000&q=80",
    techStack: ["C++", "Python", "Linux", "Git", "Bash"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    metrics: "Lightning Fast Performance"
  }
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: "exp-1",
    year: "2025 - Present",
    title: "Full Stack Web Developer Intern",
    subtitle: "Tech Solutions Lab",
    organization: "InnovateX Technologies",
    description: [
      "Architected and implemented responsive full-stack features using React, Node.js, and FastAPI.",
      "Optimized API query performance by 40% using database indexing and asynchronous endpoint handlers.",
      "Collaborated with cross-functional teams in an Agile environment using Git & GitHub code review workflows."
    ],
    tags: ["React", "FastAPI", "Node.js", "Git", "Tailwind CSS"]
  },
  {
    id: "exp-2",
    year: "2024 - 2025",
    title: "Open Source Contributor & Developer Lead",
    subtitle: "Computer Science Society",
    organization: "College Tech Club",
    description: [
      "Led student workshops on Web Development, Version Control (Git), and Problem Solving in C++ / Python.",
      "Built and maintained the official technical symposium portal reaching over 2,000 student registrants.",
      "Contributed bug fixes and feature enhancements to community open-source repositories."
    ],
    tags: ["C++", "Python", "JavaScript", "React", "GitHub"]
  }
];

export const EDUCATION_TIMELINE: TimelineItem[] = [
  {
    id: "edu-1",
    year: "2022 - 2026 (Expected)",
    title: "Bachelor of Engineering (B.E)",
    subtitle: "Computer Science Engineering",
    organization: "Anna University Affiliated Engineering College",
    description: [
      "Specializing in Data Structures, Algorithms, Web Engineering, Database Management Systems (DBMS), Operating Systems, and Object-Oriented Software Engineering.",
      "Consistently maintaining strong academic performance with distinction in core software courses.",
      "Active participant in national hackathons and coding hack-events."
    ],
    tags: ["Data Structures", "Algorithms", "Web Dev", "DBMS", "Operating Systems"]
  },
  {
    id: "edu-2",
    year: "2020 - 2022",
    title: "Higher Secondary Certificate (HSC)",
    subtitle: "Computer Science & Mathematics Stream",
    organization: "State Board of Secondary Education",
    description: [
      "Completed with Top Honors (Physics, Chemistry, Mathematics, Computer Science).",
      "Founded student coding circle and excelled in early algorithmic programming competitions."
    ],
    tags: ["Mathematics", "Computer Science", "Physics"]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Full Stack Web Development Professional",
    issuer: "Meta / Coursera",
    date: "2024",
    credentialId: "META-FSWD-98421",
    verifyUrl: "#",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    skills: ["React", "JavaScript", "HTML/CSS", "Git"]
  },
  {
    id: "cert-2",
    title: "Python for Data Science & Automation",
    issuer: "HackerRank & Python Institute",
    date: "2024",
    credentialId: "PY-ADV-77490",
    verifyUrl: "#",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    skills: ["Python", "FastAPI", "Data Analysis"]
  },
  {
    id: "cert-3",
    title: "Data Structures & Algorithms in C++",
    issuer: "LeetCode & CodeChef Masterclass",
    date: "2023",
    credentialId: "DSA-CPP-33102",
    verifyUrl: "#",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80",
    skills: ["C++", "C", "Algorithms", "Problem Solving"]
  }
];

export const STATS = [
  { label: "Projects Completed", value: 10, suffix: "+" },
  { label: "Core Technologies", value: 8, suffix: "+" },
  { label: "Hours of Coding", value: 1000, suffix: "+" },
  { label: "Problem Solving Score", value: 100, suffix: "%" }
];
