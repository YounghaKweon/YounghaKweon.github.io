export const personalInfo = {
  name: "Youngha Kweon",
  title: "Software Developer",
  tagline: "CS student at Calvin University. Former ROK Army Drill Sergeant. Building AI-powered applications.",
  email: "youngha2712@gmail.com",
  github: "https://github.com/YounghaKweon",
  location: "Grand Rapids, MI",
};

export const certifications = [
  {
    name: "Azure Fundamentals",
    code: "AZ-900",
    issuer: "Microsoft",
    validationUrl: "https://learn.microsoft.com/api/credentials/share/en-us/YounghaKweon-3858/3D3EF8E1BAA73AE3?sharingId=BBCE55E8E873C109",
  },
];

export const skills = {
  languages: ["Python", "C++", "TypeScript", "JavaScript"],
  frameworks: ["React", "Angular", "Flask", "Expo"],
  aiml: ["Gemini API", "Prompt Engineering", "NLP", "RAG"],
  tools: ["Git", "Firebase", "Azure", "pytest"],
};

export const projects = [
  {
    title: "Airport Translation Model",
    description: "Real-time translation tool for airport announcements built at Calvin Hackathon 2025. Captures spoken announcements via Web Speech API and outputs multilingual translations to a downloadable XLSX file — no server required.",
    tech: ["React", "Web Speech API", "XLSX"],
    github: "https://github.com/YounghaKweon/Airport-Translation-Model",
    demo: null,
    highlight: "Calvin Hackathon 2025 — built for real-world traveler accessibility.",
    inProgress: false,
  },
  {
    title: "Pizza-Choice",
    description: "Team web app for collaborative pizza order management built with Angular and real-time Firebase sync. Course project covering component-based architecture and live database integration.",
    tech: ["Angular", "Firebase"],
    github: "https://github.com/YounghaKweon/cs336",
    demo: null,
    highlight: "Full-stack course project with real-time Firebase sync.",
    inProgress: false,
  },
  {
    title: "AI Course Advisor",
    description: "NLP-powered chatbot that recommends Calvin University courses based on student preferences, validated with a pytest test suite.",
    tech: ["Python", "ML", "Gemini API"],
    github: "https://github.com/YounghaKweon/Course-Advisor",
    demo: null,
    highlight: "Full test suite with pytest.",
    inProgress: false,
  },
  {
    title: "CCEL Reader's Tools",
    description: "Contributed to modernizing the CCEL platform by building a Python REST API bridge within an existing PHP codebase and developing embedded React chatbot components to enable AI-powered reader assistance.",
    tech: ["PHP", "Python", "React"],
    github: null,
    demo: null,
    highlight: "Calvin senior project — real institutional codebase, built with a teammate.",
    inProgress: false,
  },
];

export const currentProject = {
  title: "Course Advisor RAG Upgrade",
  description: "Rebuilding the AI Course Advisor on a RAG pipeline — embedding Calvin's full course catalog into a vector store so the chatbot retrieves semantically relevant courses before generating a response. Moves recommendations from LLM memory alone to answers grounded in real, up-to-date course data.",
  tech: ["Python", "RAG", "Gemini API", "Vector DB"],
  github: "https://github.com/YounghaKweon/course-advisor-v2",
};
