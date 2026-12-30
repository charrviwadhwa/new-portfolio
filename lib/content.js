// All your text lives here.
const gh = "https://github.com/charrviwadhwa/";
export const me = {
  name: "Charvi Wadhwa",
  tagline: "Building impactful products with code.",
  intro: "Software engineer and IT undergraduate at MSIT. I build full-stack products and developer tools, contribute to open source and mentor others.",
  resume: "/resume.pdf", // put your resume at public/resume.pdf
  links: [
    ["GitHub", "https://github.com/charrviwadhwa"],
    ["LinkedIn", "https://www.linkedin.com/in/charvi-wadhwa-23b565291/"],
    ["X", "https://x.com/charvi_wadhwa"],
    ["Medium", "https://medium.com/@charviwadhwa06"],
  ],
};
// category: the filter used on the /projects page. Empty text/site/code is simply hidden.
// image: put a screenshot in public/ and write "/name.png"
export const projects = [
  {
    "name": "Swigit",
    "kind": "Developer tools · CLI",
    "text": "An AI-powered Git CLI that writes commits, prevents leaks and ships your code, all in one command.",
    "tech": "TypeScript, Node.js, npm, Commander",
    "mark": "↗",
    "site": "https://swigit-website.vercel.app/",
    "code": "https://github.com/charrviwadhwa/swigit",
    "status": "",
    "image": "/swigit.png",
    "category": "Developer tools"
  },
  {
    "name": "Hubble",
    "kind": "Web development · Events",
    "text": "One hub for college societies and their events, where students discover, register and take part.",
    "tech": "React, Node.js, Express, PostgreSQL, Drizzle",
    "mark": "▦",
    "site": "https://hubble-lime-gamma.vercel.app/",
    "code": "https://github.com/charrviwadhwa/hubble",
    "status": "",
    "image": "/hubble.png",
    "category": "Full stack"
  },
  {
    "name": "Unlure",
    "kind": "Wellbeing · Mobile app",
    "text": "A minimalist, privacy-first wellbeing app that blocks distractions and builds mindful phone habits with streaks.",
    "tech": "React Native, TypeScript, SQLite",
    "mark": "✿",
    "site": "https://unlure-website.vercel.app/",
    "code": "https://github.com/charrviwadhwa/unlure",
    "status": "",
    "image": "/unlure.png",
    "category": "Apps"
  },
  {
    "name": "FikrNot",
    "kind": "AI voice agent · Payments",
    "text": "A Hinglish AI voice agent that calls shoppers after a dropped UPI checkout, calms debit worries and helps them finish paying. Built for the Razorpay Buildathon.",
    "tech": "TypeScript, Express, Next.js, Gemini, Twilio, Razorpay",
    "mark": "☏",
    "site": "",
    "code": "https://github.com/charrviwadhwa/fikrnot",
    "status": "",
    "image": "/fikrnot.png",
    "category": "AI"
  },
  {
    "name": "Prescan",
    "kind": "AI · Healthcare utility",
    "text": "An AI prescription analyzer that extracts lab tests from handwritten prescriptions, with secure sign-in and history. Not a diagnostic tool.",
    "tech": "React, Express, Drizzle, Neon, FastAPI, OpenCV, Gemini Vision",
    "mark": "⌁",
    "site": "",
    "code": "https://github.com/charrviwadhwa/prescan",
    "status": "",
    "image": "",
    "category": "AI"
  },
  {
    "name": "Memora",
    "kind": "Productivity · Browser extension",
    "text": "An AI-powered personal knowledge base to save, organise and search web content, with a Chrome extension and dashboard.",
    "tech": "React, Tailwind CSS, Node.js, Express, Drizzle, Neon, Cloudinary",
    "mark": "○",
    "site": "https://memora-kappa-green.vercel.app/",
    "code": "https://github.com/charrviwadhwa/memora",
    "status": "",
    "image": "/memora.png",
    "category": "Full stack"
  },
  {
    "name": "GitPeek",
    "kind": "Developer tools · AI",
    "text": "Short, readable AI summaries of any GitHub repository, even one without a README.",
    "tech": "React, Express, Gemini API, OpenAI",
    "mark": "⌘",
    "site": "",
    "code": "https://github.com/charrviwadhwa/gitpeek",
    "status": "",
    "image": "",
    "category": "AI"
  },
  {
    "name": "HackXplore",
    "kind": "",
    "text": "Brings hackathons and internships from Devfolio, Unstop, Devpost, Internshala and more into one place.",
    "tech": "TypeScript",
    "mark": "⚑",
    "site": "",
    "code": "https://github.com/charrviwadhwa/HackXplore",
    "status": "",
    "image": "",
    "category": "AI"
  },
  {
    "name": "Calmind",
    "kind": "",
    "text": "A mental wellbeing app built at HackCBS.",
    "tech": "",
    "mark": "❀",
    "site": "",
    "code": "https://github.com/charrviwadhwa/Calmind",
    "status": "",
    "image": "",
    "category": "Apps"
  },
  {
    "name": "SIH2025",
    "kind": "",
    "text": "A QR-based attendance system built for Smart India Hackathon.",
    "tech": "",
    "mark": "▣",
    "site": "",
    "code": "https://github.com/charrviwadhwa/SIH2025",
    "status": "",
    "image": "",
    "category": "Full stack"
  },
  {
    "name": "Sortiq",
    "kind": "Developer tools · CLI",
    "text": "Organises messy local folders by reading file contents and suggesting clear names and destinations.",
    "tech": "TypeScript, Node.js, OpenAI, SQLite, Commander",
    "mark": "⇅",
    "site": "",
    "code": "https://github.com/charrviwadhwa/sortiq",
    "status": "",
    "image": "",
    "category": "Developer tools"
  },
  {
    "name": "RepoMind",
    "kind": "Developer tools · AI",
    "text": "An AI repository analyzer that explains codebases, project structure and technical details through plain-language questions.",
    "tech": "React, Express, LangChain, Gemini, Pinecone",
    "mark": "❖",
    "site": "",
    "code": "https://github.com/charrviwadhwa/repomind",
    "status": "",
    "image": "",
    "category": "AI"
  }
];
export const featured = ["Swigit", "Hubble", "Unlure", "FikrNot"]; // shown on the home page, in this order
export const work = [
  ["Aug 2025 – Present", "Karma Points", "Full Stack Developer", [
    "Conceptualised Karma Streaks, a feature to bring users back every day.",
    "Engineered a multi-platform fundraiser suite used by 1,000+ users.",
    "Standardised API documentation to make onboarding easier.",
  ], "flame", "/karma.png"], // icon, then logo path
  ["Jun – Aug 2025", "Shiv Nadar Foundation", "SDE Intern", [
    "Built a budget management frontend with React and Tailwind CSS.",
    "Integrated it with FastAPI for secure, real-time financial tracking.",
    "Added visualisations of spending across departments.",
  ], "chart", "/snf.png"],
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
// One card each: [type, title, highlight, detail, date, link label, link]
export const achievements = [
  ["DSA", "LeetCode", "300+ problems", "Mostly in Java, with 50 and 100 Days badges.", "", "Profile", "https://leetcode.com/u/charrviwadhwa/"],
  ["DSA", "CodeChef", "2★ · rating 1436", "83 problems solved across 14 rated contests.", "", "Profile", "https://www.codechef.com/users/charrviwadhwa"],
  ["DSA", "Codeforces", "90+ problems", "Practising contest-style problem solving.", "", "Profile", "https://codeforces.com/profile/charviwadhwa06"],
  ["Hackathon", "AM Hacks", "Top 15", "Out of 2,000+ registrations, with HackXplore.", "Apr 2025", "Code", "https://github.com/charrviwadhwa/HackXplore"],
  ["Hackathon", "Hackemon", "Finalist", "Among 300+ teams, with HackXplore, a hub for hackathons and internships.", "Apr 2025", "Code", "https://github.com/charrviwadhwa/HackXplore"],
  ["Hackathon", "BVP HEX", "Semi-finalist", "Among 250+ teams, with TrackSafe: accident and heart-rate monitoring.", "Oct 2024", "Code", "https://github.com/charrviwadhwa/Women-safety"],
  ["Hackathon", "HackCBS", "Participant", "Built a mental wellbeing app.", "Nov 2025", "Code", "https://github.com/charrviwadhwa/Calmind"],
  ["Hackathon", "Smart India Hackathon", "Participant", "Built a QR-based attendance system.", "Sep 2025", "Code", "https://github.com/charrviwadhwa/SIH2025"],
  ["Open source", "Hacktoberfest 2025", "Super Contributor", "Recognised for contributions during the event.", "Oct 2025", "GitHub", "https://github.com/charrviwadhwa"],
  ["Open source", "GirlScript Summer of Code", "Mentor", "Mentored contributors through the programme.", "Aug – Oct 2025", "GitHub", "https://github.com/charrviwadhwa"],
  ["Open source", "Hacktoberfest 2024", "8 pull requests", "Contributed across 3 projects.", "Oct 2024", "Code", "https://github.com/charrviwadhwa/Open-Source-Contributions"],
  ["Open source", "MSIT societies", "Volunteer", "Geek Room, Microsoft Student Chapter and IEEE MSIT.", "2024 – 2025", "", ""],
];
// Replace with real quotes, used with each person's permission: [quote, name, role]
// Use [] to hide the whole section.
export const praise = [
  ["She demonstrated excellent learning agility and technical understanding while developing the Karma Streaks project, translating requirements into functional features with diligence and attention to detail.", "Kartikye Sharma", "Karma Points"],
  ["She was quite understanding throughout her internship journey, and her curiosity to learn more makes her more proficient in making this project.", "Vipin Kumar", "Shiv Nadar Foundation"],
];
