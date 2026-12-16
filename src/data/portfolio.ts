/**
 * All personal content for the portfolio lives here.
 * Leave a link or contact value as "" until the real one is known:
 * the site then shows that control as "coming soon" instead of a broken link.
 */

import resumeFile from "@/assets/Yamuna_T_Resume.pdf.asset.json";
import profilePhoto from "@/assets/yamuna-profile.webp.asset.json";

export const profile = {
  name: "Yamuna T",
  initials: "YT",
  role: "AI & Data Science Graduate | Aspiring Software Developer",
  intro:
    "Passionate about technology and interested in building useful, user-friendly web applications. Always eager to learn new technologies and improve my skills.",
  /** URL of the profile photo. Empty shows the YT initials avatar. */
  photoUrl: profilePhoto.url as string,
  /** URL of the resume PDF. */
  resumeUrl: resumeFile.url as string,
  email: "t.yamuna3103@gmail.com",
  /** Phone number with country code, e.g. "+91 98765 43210". Also used for WhatsApp. */
  phone: "+91 7305605030",
  linkedinUrl: "https://www.linkedin.com/in/tyamuna0331",
  githubUrl: "https://github.com/T-Yamuna",
  /**
   * Formspree form ID (the part after https://formspree.io/f/).
   * Until this is set, the contact form cannot deliver messages and says so.
   */
  formspreeFormId: "",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a recent B.Tech graduate in Artificial Intelligence and Data Science from T.J.S. Engineering College, with a strong interest in software development and web development.",
    "I enjoy turning ideas into useful, user-friendly applications and approach every challenge with a problem-solving mindset. I'm always willing to learn new technologies and keep improving my skills.",
  ],
  highlights: [
    { title: "B.Tech Graduate", text: "Artificial Intelligence and Data Science" },
    { title: "Development", text: "Software and web development" },
    { title: "Always Learning", text: "Eager to pick up new technologies" },
    { title: "Problem Solver", text: "A practical, solution-focused mindset" },
  ],
};

export const education = [
  {
    title: "B.Tech Artificial Intelligence and Data Science",
    place: "T.J.S. Engineering College",
    period: "2022 – 2026",
  },
  {
    title: "Higher Secondary",
    place: "Chennai Higher Secondary School",
    period: "2021 – 2022",
  },
];

export const skillGroups = [
  { key: "programming", title: "Programming", items: ["Python", "SQL", "MySQL"] },
  { key: "web", title: "Web Development", items: ["HTML", "CSS"] },
  {
    key: "technologies",
    title: "Technologies",
    items: ["MediaPipe", "OpenCV", "scikit-learn", "NumPy", "Pandas"],
  },
  {
    key: "tools",
    title: "Tools",
    items: ["VS Code", "Git", "GitHub", "Google Colab", "Jupyter Notebook"],
  },
] as const;

export const projects = [
  {
    title: "Real-Time Personalized Sign Language to Speech Conversion",
    tag: "Final-year project",
    description:
      "Recognizes hand gestures in real time and converts them into speech, using MediaPipe and OpenCV with Random Forest classification.",
    tech: ["Python", "MediaPipe", "OpenCV", "Random Forest"],
    codeUrl: "https://github.com/T-Yamuna/final-year-project",
    demoUrl: "",
  },
  {
    title: "QR Code Generator",
    tag: "Web project",
    description: "A QR code generator built with HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/T-Yamuna/QRCode-Generator",
    demoUrl: "https://t-yamuna.github.io/QRCode-Generator/",
  },
  {
    title: "StreamFlix – Netflix-Inspired Landing Page",
    tag: "Web project",
    description: "A Netflix-inspired landing page built with HTML and CSS.",
    tech: ["HTML", "CSS"],
    codeUrl: "https://github.com/T-Yamuna/Landing_Page",
    demoUrl: "",
  },
  {
    title: "Mock Event Website",
    tag: "Web project",
    description: "A mock event website built with HTML and CSS.",
    tech: ["HTML", "CSS"],
    codeUrl: "",
    demoUrl: "",
  },
];

export const experience = [
  {
    role: "Web Development Intern",
    company: "iNetZ Technologies, Chennai",
    period: "March – April 2026",
    description:
      "One-month internship involving static web page development using HTML and CSS and learning frontend development workflows.",
  },
];

export const certifications = [
  { title: "Full Stack Development MasterClass", issuer: "NoviTech R&D", year: "2025" },
  { title: "Diploma in Python", issuer: "Sri Ramanuja Charitable Trust", year: "2025" },
  { title: "Prathmic Hindi Examination", issuer: "", year: "2025" },
];

export const activities = [
  { title: "Udayan Care NGO", text: "Mentoring school students." },
  { title: "Plogathon", text: "Beach cleaning activities." },
  { title: "Walkathon", text: "Walkathon and college volunteering activities." },
];
