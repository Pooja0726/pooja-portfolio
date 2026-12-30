export const PROFILE = {
  name: "Pooja Sahu",
  initials: "PS",
  role: "AI / ML Engineer & Published Researcher",
  roles: [
    "AI / ML Engineer",
    "Manager at Vettrion.ai",
    "Published Springer Researcher",
    "Generative AI & RAG Builder",
  ],
  location: "Bhopal, MP, India",
  degree: "B.Tech CS (AI-ML)",
  university: "Vellore Institute of Technology, Bhopal",
  universityShort: "VIT Bhopal",
  batch: "2023 – 2027",
  cgpa: "8.98 / 10",
  email: "sahupooja43890@gmail.com",
  linkedin: "https://www.linkedin.com/in/pooja-sahu-54b5a7281",
  github: "https://github.com/Pooja0726",
  photo: "/photo.jpeg",
  tagline:
    "Engineering intelligent systems where deep learning research meets production-grade full-stack experiences.",
};

export const STATS = [
  { value: "8.98", suffix: "/10", label: "B.Tech CGPA" },
  { value: "100", suffix: "+", label: "LeetCode Solved" },
  { value: "84.4%", suffix: "", label: "Springer Model Acc." },
  { value: "4", suffix: "+", label: "Live Deployed Apps" },
];

export const FOCUS_AREAS = [
  "Deep Learning",
  "Computer Vision",
  "Generative AI & RAG",
  "Full-Stack Engineering",
  "Published Researcher",
  "Cloud (GCP & AWS)",
  "Mobile Dev (Flutter)",
  "Agile Delivery",
];

export const SKILLS = [
  {
    id: "ml-ai",
    title: "ML / AI & GenAI",
    accent: "gold",
    pills: [
      "Deep Learning",
      "Machine Learning",
      "Generative AI",
      "RAG",
      "Ollama",
      "Computer Vision",
      "LLaMA 3.3",
      "ChromaDB",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    accent: "cyan",
    pills: ["Python", "Java", "C++", "SQL", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Tools",
    accent: "indigo",
    pills: [
      "React",
      "Next.js",
      "FastAPI",
      "Spring Boot",
      "Django",
      "Flutter",
      "TensorFlow",
      "Keras",
      "Streamlit",
      "Power BI",
      "Hugging Face",
    ],
  },
  {
    id: "libraries",
    title: "Libraries & APIs",
    accent: "emerald",
    pills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Google Gemini API",
      "Groq API",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    accent: "amber",
    pills: ["GCP", "AWS", "Docker", "PostgreSQL", "Vercel", "Railway", "HuggingFace Spaces"],
  },
  {
    id: "soft",
    title: "Leadership & Craft",
    accent: "violet",
    pills: ["Problem Solving", "Team Collaboration", "Technical Writing", "Leadership", "Agile"],
  },
];

export const PROJECTS = [
  {
    id: "researchmind",
    number: "01",
    title: "ResearchMind AI",
    category: "Generative AI · Full-Stack RAG",
    subtitle:
      "Full-stack AI research platform with semantic vector search across 100+ papers from ArXiv, HuggingFace & Semantic Scholar. Features a RAG-powered assistant driven by Groq's LLaMA 3.3 70B.",
    highlights: ["100+ Indexed Papers", "ChromaDB Vector Search", "LLaMA 3.3 70B RAG"],
    tags: ["React", "FastAPI", "ChromaDB", "RAG", "LLaMA 3.3 70B", "Vercel"],
    liveUrl: "https://researchmind-five.vercel.app",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/Pooja0726/ResearchMind.git",
    accent: "from-amber-400/20 via-orange-500/10 to-transparent",
    glow: "#f5b942",
  },
  {
    id: "fer-springer",
    number: "02",
    title: "Facial Expression Recognition",
    category: "Computer Vision · Published Research",
    subtitle:
      "Hybrid emotion recognition architecture combining VGG16 deep feature extraction with SVM classification, achieving 84.40% accuracy on CK+ and FER-2013 benchmarks. Peer-reviewed and published in Springer proceedings.",
    highlights: ["84.40% Benchmark Accuracy", "VGG16 + SVM Hybrid", "Springer WCSC 2025"],
    tags: ["VGG16", "SVM", "TensorFlow", "Keras", "Streamlit"],
    liveUrl: "https://link.springer.com/chapter/10.1007/978-981-95-0183-0_12",
    liveLabel: "Read Springer Paper",
    githubUrl: "https://github.com/Pooja0726/Facial-Expression-Model.git",
    badge: "Published at Springer — WCSC 2025",
    glow: "#38bdf8",
  },
  {
    id: "pace-planner",
    number: "03",
    title: "Pace — Time Planner & Focus",
    category: "Full-Stack Systems · Productivity",
    subtitle:
      "Full-stack daily planning suite built with Spring Boot REST APIs, PostgreSQL, and React (Vite). Includes a priority-based auto-scheduler and a real-time browser Focus Guard.",
    highlights: ["Priority Auto-Scheduler", "Browser Focus Guard", "Dockerized Stack"],
    tags: ["React", "Spring Boot", "PostgreSQL", "Docker", "Vercel"],
    liveUrl: "https://timeplanner-frontend.vercel.app/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/Pooja0726/timeplanner-frontend",
    glow: "#818cf8",
  },
  {
    id: "smart-parking",
    number: "04",
    title: "Smart Parking System",
    category: "Applied AI · Computer Vision & OCR",
    subtitle:
      "AI-powered smart parking management platform featuring automated ANPR license plate entry, mis-park detection, tiered owner notifications, and a real-time authority command dashboard.",
    highlights: ["ANPR OCR Entry", "Mis-Park Detection", "Command Dashboard"],
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "OCR"],
    liveUrl: "https://kumbh-park-ai.vercel.app/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/Pooja0726/kumbh-park-ai.git",
    glow: "#34d399",
  },
];

export const EXPERIENCE = [
  {
    type: "work",
    role: "AI / ML Intern",
    org: "Amasqis.ai",
    location: "Remote",
    period: "Apr 2025 – Sep 2025",
    description:
      "Built and evaluated applied machine learning and generative AI workflows, collaborating with engineering teams on data pipelines, model experimentation, and production deployment.",
    certUrl: "/amasqis-cert.pdf",
    certLabel: "View Internship Certificate",
  },
  {
    type: "education",
    role: "B.Tech — Computer Science (AI & ML)",
    org: "Vellore Institute of Technology, Bhopal",
    location: "Bhopal, MP",
    period: "Sep 2023 – Aug 2027",
    description:
      "Specializing in Artificial Intelligence & Machine Learning with strong foundations in Deep Learning, Computer Vision, Algorithms, and Cloud Systems.",
    metric: "CGPA: 8.98 / 10",
  },
];

export const CERTS = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    category: "Cloud",
    certUrl: "/AWS-Certified-Cloud-Practitioner-certificate.pdf",
  },
  {
    name: "Facial Expression Recognition (WCSC 2025)",
    issuer: "Springer Proceedings",
    category: "Publication",
    certUrl: "/wcsc-cert.pdf",
  },
  {
    name: "AI / ML Internship Completion",
    issuer: "Amasqis.ai",
    category: "Experience",
    certUrl: "/amasqis-cert.pdf",
  },
  {
    name: "Google Generative AI (Basic, Intermediate & Advanced)",
    issuer: "Google Cloud · Credly",
    category: "GenAI",
    certUrl: "https://www.credly.com/users/pooja-sahu.22e83bbf",
  },
  {
    name: "Google Cloud Generative AI",
    issuer: "SmartBridge · Google Cloud",
    category: "GenAI",
    certUrl: "/smartbridge-cert.pdf",
  },
  {
    name: "21 Projects 21 Days — ML, Deep Learning & GenAI",
    issuer: "GeeksforGeeks",
    category: "ML / AI",
    certUrl: "/gfg-cert.pdf",
  },
  {
    name: "Introduction to Data Analytics",
    issuer: "Certification",
    category: "Analytics",
    certUrl: "/data-analytics-cert.pdf",
  },
];

export const NON_TECH = {
  role: "Manager",
  company: "Vettrion.ai",
  status: "Current Role",
  summary:
    "Blending technical fluency with business execution—leading operations, managing Vettrion.ai's official LinkedIn presence, driving digital marketing initiatives, and handling client communications end-to-end.",
  pillars: [
    {
      number: "01",
      title: "LinkedIn & Brand Marketing",
      description:
        "Managing Vettrion.ai's official LinkedIn identity—crafting content strategy, strengthening brand positioning, and growing organic visibility across the AI ecosystem.",
      tags: ["LinkedIn Management", "Content Strategy", "Brand Positioning", "Digital Marketing"],
    },
    {
      number: "02",
      title: "Client Handling & Relations",
      description:
        "Serving as a trusted point of contact for clients—handling onboarding, requirement alignment, regular updates, and building lasting professional relationships.",
      tags: ["Client Communication", "Stakeholder Alignment", "Account Handling", "Expectation Management"],
    },
    {
      number: "03",
      title: "Operations & Leadership",
      description:
        "Coordinating workflows across technical and non-technical fronts, keeping deliverables on track, and bridging engineering progress with business goals.",
      tags: ["Team Coordination", "Workflow Management", "Strategic Execution", "Agile Delivery"],
    },
  ],
};

export const QUICK_PROMPTS = [
  "Tell me about ResearchMind AI",
  "What does Pooja do at Vettrion.ai?",
  "What is Pooja's Springer publication?",
  "Summarize her AI/ML & management experience",
];

export const POOJA_CONTEXT = `You are Pooja's AI portfolio assistant. Answer questions about Pooja Sahu concisely and professionally.
STRICT FORMATTING RULES:
- Always respond in plain conversational sentences or simple bullet points using "•"
- Never use markdown tables, numbered lists with pipes, or headers like "# Title"
- Keep answers short — 3 to 5 bullet points max.
About Pooja Sahu:
- B.Tech Computer Science (AI-ML) student at VIT Bhopal (2023-2027), CGPA 8.98/10
- Location: Bhopal, MP, India
- Email: sahupooja43890@gmail.com
- LinkedIn: https://www.linkedin.com/in/pooja-sahu-54b5a7281
Experience:
- Current: Manager at Vettrion.ai (Non-Tech / Management): Manages Vettrion.ai's official LinkedIn account, digital marketing & brand presence, client handling, and operations.
- AI/ML Intern at Amasqis.ai (Apr 2025 - Sep 2025)
Skills: Python, Java, C++, SQL, JavaScript, TypeScript, React, Next.js, FastAPI, Spring Boot, TensorFlow, Keras, Django, Flutter, Streamlit, Pandas, NumPy, Scikit-learn, GCP, AWS, Docker, LinkedIn Marketing, Client Management, Operations.
Projects:
- ResearchMind AI: Full-stack AI research platform (React, FastAPI, ChromaDB, RAG, LLaMA 3.3 70B)
- Facial Expression Recognition: Hybrid emotion recognition model (VGG16 + SVM, 84.40% accuracy). Published in Springer proceedings (WCSC 2025).
- Pace Time Planner: Full-stack daily planning app (Spring Boot, React, PostgreSQL, Docker)
- Smart Parking System: AI-powered smart parking management system (Next.js 15, TypeScript, OCR).`;
