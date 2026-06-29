export const personalInfo = {
  name: "Youngha Kweon",
  title: "Software Developer",
  tagline: "CS student at Calvin University. Former ROK Army Drill Sergeant. Building AI-powered applications.",
  email: "youngha2712@gmail.com",
  github: "https://github.com/YounghaKweon",
  location: "Grand Rapids, MI",
};

export const skills = {
  languages: ["Python", "C++", "TypeScript", "JavaScript"],
  frameworks: ["React", "Angular", "Flask", "Expo"],
  aiml: ["Gemini API", "Prompt Engineering", "NLP", "RAG"],
  tools: ["Git", "Firebase", "Azure", "pytest"],
};

export const projects = [
  {
    title: "CCEL Reader's Tools",
    description: "Full-stack integration for a legacy PHP codebase. Built a Python/React API bridge and embedded AI chatbot UI components to modernize the architecture.",
    tech: ["PHP", "Python", "React"],
    github: null,
    demo: null,
    highlight: "Calvin senior project — real institutional codebase, built with a teammate.",
  },
  {
    title: "Amanu AI Note Analyzer",
    description: "Web app that transcribes lecture audio and uses Gemini API with prompt engineering to synthesize notes into formatted study guides.",
    tech: ["Python", "JavaScript", "Gemini API"],
    github: null,
    demo: null,
    highlight: "Applied structured JSON prompt engineering for consistent output.",
  },
  {
    title: "AI Course Recommendation Chatbot",
    description: "NLP-powered chatbot that recommends university courses based on student preferences, validated with a pytest test suite.",
    tech: ["Python", "ML", "Gemini API"],
    github: null,
    demo: null,
    highlight: "Full test suite with pytest.",
  },
];