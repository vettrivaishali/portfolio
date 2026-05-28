// src/data.js — ALL PORTFOLIO CONTENT
// Edit this file to update your portfolio

export const personal = {
  name: "Vettri Vaishali S",
  role: "Software Developer",
  tagline: "Final-year B.Tech IT student building scalable backends and full-stack applications with Python, FastAPI, and modern web technologies.",
  email: "csvettrivaishali@gmail.com",
  phone: "7200411643",
  github: "https://github.com/VETTRIVAISHALI",
  driveCerts: "https://drive.google.com/drive/folders/1k_EdcYew-f6B4R10znvalvBMs5Z5IP__",
};

export const skills = [
  { category: "Languages",       icon: "✦", items: ["Python", "Java (Basic)", "JavaScript"],                     color: "rose"  },
  { category: "Backend & Web",   icon: "✦", items: ["FastAPI", "REST APIs", "HTML", "CSS", "React"],             color: "slate" },
  { category: "Databases",       icon: "✦", items: ["SQL", "MySQL", "SSMS"],                                     color: "gold"  },
  { category: "Data & AI/ML",    icon: "✦", items: ["Pandas", "NumPy", "Matplotlib", "NLP", "Machine Learning"], color: "rose"  },
  { category: "CS Fundamentals", icon: "✦", items: ["OOP", "Data Structures", "Algorithms", "Problem Solving"],  color: "slate" },
  { category: "Tools",           icon: "✦", items: ["Git", "GitHub", "VS Code", "Postman", "Eclipse"],           color: "gold"  },
];

export const projects = [
  {
    id: 1,
    title: "QUANTSCAN",
    subtitle: "Fundamental & Sentiment-Based NIFTY 500 Dashboard",
    description: "Full-stack investment dashboard integrating real-time stock APIs, NLP-based sentiment analysis, and predictive analytics to identify undervalued NIFTY 500 stocks for investment insights.",
    tech: ["Python", "FastAPI", "HTML/CSS/JS", "NLP", "Stock APIs", "Predictive Analytics"],
    link: "#",
    featured: true,
    year: "2025",
  },
  {
    id: 2,
    title: "Stock Price Detection",
    subtitle: "ML-Powered Prediction Dashboard",
    description: "Full-stack dashboard using React and FastAPI enabling users to input any company stock symbol and receive real-time machine learning-powered price predictions.",
    tech: ["React", "FastAPI", "Machine Learning", "Python"],
    link: "#",
    featured: true,
    year: "2025",
  },
  {
    id: 3,
    title: "AI Resume Generator",
    subtitle: "Backend API Application",
    description: "Dynamically generates structured resumes via REST APIs with input validation, modular architecture, and clean testable backend code.",
    tech: ["Python", "FastAPI", "REST API"],
    link: "#",
    featured: false,
    year: "2025",
  },
  {
    id: 4,
    title: "Recruitment Screening System",
    subtitle: "Full-Stack Hiring Tool",
    description: "Automates applicant data handling and resume filtering logic with integrated database operations and a backend-driven full-stack interface.",
    tech: ["Java", "FastAPI", "SQL", "Python"],
    link: "#",
    featured: false,
    year: "2025",
  },
];

export const experience = [
  {
    company: "AICTE – Edunet Foundation (IBM)",
    role: "Software Intern",
    period: "Sep 2025 – Oct 2025",
    description: "Worked on Python-based tasks involving databases, analytics, and cloud fundamentals through IBM's structured internship program. Solved real-world guided problems and strengthened logical reasoning.",
    tags: ["IBM", "Python", "Cloud"],
  },
  {
    company: "Inlighnx Global Pvt Ltd",
    role: "Developer Intern",
    period: "Jul 2025 – Aug 2025",
    description: "Completed training focused on programming fundamentals and project understanding. Implemented application logic using Python and followed professional development workflows.",
    tags: ["Python", "Backend"],
  },
  {
    company: "National Small Industries Corporation (NSIC)",
    role: "Essential IoT Intern",
    period: "Oct 2025 – Dec 2025",
    description: "Worked with sensors, microcontrollers, and IoT applications. Learned real-time data collection, device communication protocols, and system monitoring.",
    tags: ["IoT", "Embedded", "Hardware"],
  },
];

export const education = {
  degree: "B.Tech — Information Technology",
  school: "Meenakshi College of Engineering",
  period: "2022 – 2026",
  cgpa: "8.4 / 10",
};

export const certificates = [
  { name: "Java and Python Programming",     issuer: "Certification Body" },
  { name: "MySQL & Database Management",     issuer: "Certification Body" },
  { name: "AWS Certification",               issuer: "Amazon Web Services" },
  { name: "AI & Machine Learning Internship",issuer: "Internship Certificate" },
];
