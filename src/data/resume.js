import resumePdf from "../assets/resume.pdf";

export const resume = {
  name: "Monu Kumar",
  initials: "MK",
  role: "B.Sc. IT Graduate | Python & Web Developer",
  availability: "Open to internships & entry-level roles",
  location: "Patna, Bihar, India",
  shortLocation: "Patna, India",
  phone: "+91 7780067596",
  phoneHref: "+917780067596",
  email: "monuvip2k18@gmail.com",
  linkedin: "https://linkedin.com/in/monu-kumar/",
  linkedinLabel: "linkedin.com/in/monu-kumar",
  resumeUrl: resumePdf,
  tagline:
    "I build practical web and software projects while growing into a thoughtful, well-rounded IT professional.",

  about: [
    "I'm a B.Sc. Information Technology graduate from A.N. College, Patna (2022–2025). I enjoy turning ideas into practical software — from Python utilities to database-backed web apps — and learning by building.",
    "My interests span web development, cloud, and AI. I'm looking for an internship or entry-level role where I can contribute to a real team, sharpen my skills, and grow into a dependable IT professional.",
  ],

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],

  skills: [
    {
      category: "Programming",
      icon: "code",
      items: ["Python", "Java", "C++"],
    },
    {
      category: "Web Development",
      icon: "web",
      items: ["HTML", "CSS", "JavaScript"],
    },
    {
      category: "Cloud & AI",
      icon: "ai",
      items: ["Generative AI", "Vertex AI", "LLMs", "Responsible AI"],
    },
    {
      category: "Cybersecurity",
      icon: "security",
      items: ["IAM fundamentals"],
    },
    {
      category: "Tools",
      icon: "tools",
      items: ["Git", "MS Office"],
    },
  ],

  projects: [
    {
      number: "01",
      title: "Travel Automation System",
      type: "Academic project",
      period: "2024",
      icon: "travel",
      technologies: ["C++", "MySQL", "HTML", "CSS"],
      points: [
        "Booking and cancellation flows for managing customer travel records.",
        "Invoice generation backed by a structured MySQL database.",
        "Modular C++ logic paired with a simple HTML and CSS interface.",
      ],
    },
    {
      number: "02",
      title: "Mini Projects",
      type: "Self-learning builds",
      period: "2022 — 2024",
      icon: "mini",
      technologies: ["Python", "HTML", "CSS", "JavaScript", "MySQL"],
      points: [
        "A to-do list app built in Python for everyday task management.",
        "A responsive calculator using HTML, CSS, and JavaScript.",
        "Explored Python–MySQL connectivity for persistent data storage.",
      ],
    },
  ],

  education: [
    {
      degree: "Matriculation",
      board: "CBSE",
      institution: "Camford Public School, Patna",
      period: "2018 — 2020",
      score: "85.8%",
    },
    {
      degree: "Intermediate (Science)",
      board: "BSEB",
      institution: "College of Commerce, Patna",
      period: "2020 — 2022",
      score: "78.8%",
    },
    {
      degree: "B.Sc. Information Technology",
      board: "",
      institution: "A.N. College, Patna",
      period: "2022 — 2025",
      score: "73.6%",
    },
  ],

  certifications: [
    {
      title: "Introduction to Java",
      issuer: "Coursera · LearnQuest",
      icon: "code",
    },
    {
      title: "Generative AI, Vertex AI Studio, LLMs & Responsible AI",
      issuer: "Coursera · Google Cloud",
      icon: "ai",
    },
    {
      title: "Cybersecurity Analyst Job Simulation",
      issuer: "Forage",
      icon: "security",
    },
  ],
};
