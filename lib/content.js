// All your text lives here.
const gh = "https://github.com/charrviwadhwa/";
export const me = {
  name: "Charvi Wadhwa",
  tagline: "Building impactful products with code.",
  intro: "Software engineer and IT undergraduate at MSIT. I build full-stack products and developer tools, contribute to open source and mentor others.",
  links: [
    ["GitHub", "https://github.com/charrviwadhwa"],
    ["LinkedIn", "https://www.linkedin.com/in/charvi-wadhwa-23b565291/"],
    ["X", "https://x.com/charvi_wadhwa"],
  ],
};
// Empty site/code hides that link
export const projects = [
  {
    "name": "Gofers",
    "kind": "AI · Personal productivity",
    "text": "An assistant that brings important messages, requests and deadlines into focus.",
    "tech": "React, Node.js, Express, Neon, Drizzle, AI / RAG",
    "mark": "✳",
    "site": "",
    "code": "",
    "status": "In progress"
  },
  {
    "name": "Prescan",
    "kind": "AI · Healthcare utility",
    "text": "Extracts written lab tests and procedures from prescription images or PDFs, with a private history. Not a diagnostic tool.",
    "tech": "React, Node.js, Python, FastAPI, Gemini Vision, PostgreSQL",
    "mark": "⌁",
    "site": "",
    "code": "",
    "status": ""
  },
  {
    "name": "Memora",
    "kind": "Productivity · Browser extension",
    "text": "A browser extension and web dashboard to capture and revisit useful information.",
    "tech": "React, Tailwind CSS, Node.js, Express, Drizzle, Neon, Cloudinary",
    "mark": "○",
    "site": "https://memora-kappa-green.vercel.app/",
    "code": "https://github.com/charrviwadhwa/memora",
    "status": ""
  },
  {
    "name": "Swigit",
    "kind": "Developer tools · CLI",
    "text": "An AI-native command-line tool that makes a developer workflow easier to use from the terminal.",
    "tech": "Node.js, JavaScript, npm, Commander",
    "mark": "↗",
    "site": "https://swigit-website.vercel.app/",
    "code": "https://github.com/charrviwadhwa/swigit",
    "status": ""
  },
  {
    "name": "Hubble",
    "kind": "Web development · Events",
    "text": "A society and events platform that makes campus activities easier to discover and manage.",
    "tech": "React, Node.js, Express, PostgreSQL, Drizzle",
    "mark": "▦",
    "site": "https://hubble-lime-gamma.vercel.app/",
    "code": "https://github.com/charrviwadhwa/hubble",
    "status": ""
  },
  {
    "name": "GitPeek",
    "kind": "Developer tools · AI",
    "text": "Explains a repository using GitHub data and an AI model, so unfamiliar codebases are easier to understand.",
    "tech": "React, Express, Gemini API, GitHub REST API",
    "mark": "⌘",
    "site": "",
    "code": "",
    "status": ""
  }
];
export const work = [
  ["Aug 2025 – Present", "Karma Points", "Full Stack Developer", [
    "Conceptualised Karma Streaks, a feature to bring users back every day.",
    "Engineered a multi-platform fundraiser suite used by 1,000+ users.",
    "Standardised API documentation to make onboarding easier.",
  ]],
  ["Jun – Aug 2025", "Shiv Nadar Foundation", "SDE Intern", [
    "Built a budget management frontend with React and Tailwind CSS.",
    "Integrated it with FastAPI for secure, real-time financial tracking.",
    "Added visualisations of spending across departments.",
  ]],
];
export const education = [
  ["2023 – 2027", "Maharaja Surajmal Institute of Technology", "B.Tech, Information Technology", "CGPA 9.34"],
  ["2024 – 2025", "Geek Room", "DSA department", ""],
  ["2024 – 2025", "Microsoft Student Chapter, MSIT", "DSA department", ""],
  ["2024 – 2025", "IEEE MSIT", "Software Project department", ""],
];
export const hackathons = [
  ["Nov 2025", "HackCBS", "Built a mental wellbeing app.", gh + "Calmind"],
  ["Sep 2025", "Smart India Hackathon", "QR-based attendance system.", gh + "SIH2025"],
  ["Apr 2025", "Hackemon", "Finalist among 300+ teams with an AI platform for discovering hackathon projects.", gh + "HackXplore"],
  ["Apr 2025", "AM Hacks", "Top 15 among 2,000+ registrations with HackXplore.", gh + "HackXplore"],
  ["Oct 2024", "BVP HEX", "Semi-finalist among 250+ teams with TrackSafe, an accident-detection and heart-rate device.", gh + "Women-safety"],
];
export const openSource = [
  ["2025", "Hacktoberfest", "Recognised as a Super Contributor.", ""],
  ["Aug – Oct 2025", "GirlScript Summer of Code", "Mentor.", ""],
  ["2024", "Hacktoberfest", "8 pull requests across 3 projects.", gh + "Open-Source-Contributions"],
];
// [group, [skill names]] — logos are in lib/logos.js
export const skills = [["Languages", ["Java", "C", "C++", "JavaScript", "HTML", "CSS"]], ["Frontend & mobile", ["React", "React Native", "Next.js"]], ["Backend & data", ["Node.js", "Express", "MongoDB", "Mongoose", "PostgreSQL"]], ["Cloud, tools & AI", ["AWS", "Docker", "Git", "CI/CD", "LLM integration"]]];
export const beyond = [
  ["Hackathons", "Built and presented projects at Hackemon, AM Hacks, BVP HEX, HackCBS and Smart India Hackathon."],
  ["Open source", "Hacktoberfest contributor and Super Contributor, and a GirlScript Summer of Code mentor."],
  ["Community", "Volunteering with Geek Room, Microsoft Student Chapter MSIT and IEEE MSIT."],
];
// Replace with real quotes, used with each person's permission: [quote, name, role]
// Use [] to hide the whole section.
export const praise = [
  ["Your manager’s feedback goes here.", "Name", "Manager · Karma Points"],
  ["Your mentor’s feedback goes here.", "Name", "Mentor · Shiv Nadar Foundation"],
  ["A teammate’s feedback goes here.", "Name", "Teammate"],
];
export const blogs = [
  ["Jan 2026", "React Native Android: Beyond the Official Documentation", "What setting up React Native for Android really takes.", "https://medium.com/@charviwadhwa06/react-native-android-beyond-the-official-documentation-d9d3cd81a334"],
  ["Aug 2025", "From Zero to First PR: How to Begin Your Open Source Journey", "A practical guide to getting started with open source.", "https://medium.com/@charviwadhwa06/from-zero-to-first-pr-how-to-begin-your-open-source-journey-972a4ae53444"],
  ["May 2025", "My First Open Source Journey: Diving into GSSoC Extended and Hacktoberfest 2024", "Challenges and lessons from contributing for the first time.", "https://medium.com/@charviwadhwa06/my-first-open-source-journey-diving-into-gssoc-extended-and-hacktoberfest-2024-7c854b87283c"],
];