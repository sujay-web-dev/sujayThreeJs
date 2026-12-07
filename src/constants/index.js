import { netflix, covid, hulu, eventSC, crowdDapp, MERNAdmin, ecomMERN, AdminMern_1, award, Hackathon } from "../assets";

export const profile = {
  name: "Sujay Wadavadagi",
  firstName: "Sujay",
  lastName: "Wadavadagi",
  role: "AI-Enabled Senior Full Stack Engineer",
  title: "Technical Lead",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  email: "sujaywebdev@gmail.com",
  phone: "+91 90359 25456",
  phoneHref: "+919035925456",
  linkedin: "https://www.linkedin.com/in/sujaywebdev/",
  github: "https://github.com/sujay-web-dev",
  twitter: "https://twitter.com/sujayvadavadagi",
  resume: "/Sujay_Wadavadagi_Resume.pdf",
  resumeFileName: "Sujay_Wadavadagi_Resume.pdf",
};

// Page sections, in order. `id` doubles as the anchor and the HUD label source.
export const sections = [
  { id: "about", index: "01", title: "About" },
  { id: "work", index: "02", title: "Experience" },
  { id: "skills", index: "03", title: "Skills" },
  { id: "projects", index: "04", title: "Projects" },
  { id: "recognition", index: "05", title: "Recognition" },
  { id: "contact", index: "06", title: "Contact" },
];

export const stats = [
  { number: 8, suffix: "+", unit: "years", label: "across banking, aerospace and healthcare" },
  { prefix: "~", number: 100, suffix: "K", unit: "users", label: "on Fiserv banking login and authentication" },
  { number: 20, suffix: "%", unit: "faster", label: "sign-in on the multi-tenant unified login" },
  { number: 6, unit: "auth gaps", label: "fixed in a third-party auth package (2 high-priority)" },
];

// "I build ___": each phrase has its own procedural 3D model (see canvas/PhraseModels.jsx).
export const heroPhrases = [
  { text: "banking applications", context: "Fiserv · ~100K users", model: "shield" },
  { text: "aerospace software", context: "Honeywell · engine data", model: "turbine" },
  { text: "healthcare platforms", context: "Carelon · healthcare & insurance", model: "dna" },
  { text: "multi-tenant platforms", context: "Fiserv · tenant login & admin", model: "layers" },
  { text: "agentic AI workflows", context: "Devin · human-in-the-loop", model: "core" },
];

// How long each "I build ___" phrase stays on screen (ms).
export const PHRASE_MS = 2200;

export const marquee = [
  "React",
  "Remix.js",
  "TypeScript",
  "Node.js",
  "Agentic AI",
  "Devin",
  "Azure",
  "Redis",
  "Playwright",
  "Auth & MFA",
  "Multi-tenant",
  "MongoDB",
];

export const idCard = [
  { k: "Role", v: "Technical Lead · Full Stack" },
  { k: "Base", v: "Bengaluru, India" },
  { k: "Experience", v: "8+ years" },
  { k: "Domains", v: "Banking · Aerospace · Healthcare" },
  { k: "Status", v: "Open to senior / lead roles", live: true },
];

export const aiWorkflow = [
  {
    title: "Specify",
    text: "Translate Jira requirements into scoped Devin tasks with codebase context, acceptance criteria and explicit constraints.",
  },
  {
    title: "Delegate",
    text: "Use Devin for codebase exploration, implementation, debugging, refactoring and test assistance.",
  },
  {
    title: "Verify",
    text: "Review every diff: challenge wrong assumptions, limit unrelated edits and separate code fixes from environment issues.",
  },
];

// Career as releases. Tags label each note; the wording is from the resume.
export const experiences = [
  {
    version: "v4.0",
    year: "2025",
    status: "current",
    title: "Technical Lead | Full Stack Engineer",
    company: "Infinite Computer Solutions",
    client: "Fiserv",
    location: "Bengaluru, India",
    date: "Feb 2025 — Present",
    highlights: ["~100K users", "20% faster sign-in", "95% vulns resolved"],
    stack: ["React", "Remix.js", "TypeScript", "Node.js", "Redis", "Playwright", "Azure"],
    notes: [
      { tag: "LEAD", text: "Led frontend development and contributed to full-stack delivery of Fiserv enterprise banking applications (login, dashboards, tenant dashboards and administration) serving ~100,000 users." },
      { tag: "PERF", text: "Helped cut sign-in time on the multi-tenant unified login page by 20%: split the login UI into tenant-specific components and guided backend fixes for redundant tenant/API lookups and Redis-cache outage handling." },
      { tag: "UX", text: "Replaced generic \"Internal Server Error\" pages with precise, user-facing error messages across multi-step tenant authentication flows, including data-sync failures between chained auth API calls." },
      { tag: "FIX", text: "Resolved 6 gaps in the third-party authentication package (2 high-priority), including account-lockout and MFA edge cases, plus ~15 password-change, OTP/MFA and self-service issues per month." },
      { tag: "FEAT", text: "Enhanced tenant-admin user search, invitation and migration workflows used by ~200 tenant admins monthly, including API filter propagation, English/Spanish labels and responsive layouts." },
      { tag: "SEC", text: "Reviewed remediation of Sonatype and Fortify findings (dependency vulnerabilities, configuration handling), with 95% of identified vulnerabilities resolved." },
      { tag: "CI", text: "Maintained Playwright end-to-end and regression tests, investigated CI failures and contributed to 10 Azure CI/CD and environment workflows." },
    ],
  },
  {
    version: "v3.0",
    year: "2023",
    title: "Full Stack Engineer",
    company: "RLabs",
    client: "Honeywell",
    location: "Bengaluru, India",
    date: "Jul 2023 — Jul 2024",
    highlights: ["5 aerospace workflows", "Hyperledger"],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "Hyperledger", "Azure"],
    notes: [
      { tag: "FEAT", text: "Developed 5 aerospace engine-data management workflows using the MERN stack, TypeScript and Hyperledger integration." },
      { tag: "UI", text: "Built responsive React interfaces for engine-data visualization and interaction." },
      { tag: "OPS", text: "Worked with Microsoft Azure, Docker and Kubernetes to support cloud deployment and containerized microservices." },
    ],
  },
  {
    version: "v2.0",
    year: "2021",
    title: "Software Engineer (Senior UI Developer)",
    company: "Carelon Global Solutions",
    location: "Bengaluru, India",
    date: "Jun 2021 — Jul 2023",
    highlights: ["Legacy UI modernization", "GO ABOVE Award"],
    stack: ["React", "TypeScript", "Redux", "Material UI", "AG Grid", "Angular"],
    notes: [
      { tag: "UI", text: "Modernized legacy healthcare interfaces using React, TypeScript, Redux and Material UI; created reusable components for consistent UX and maintainability." },
      { tag: "FEAT", text: "Implemented AG Grid tables and Redux state management for data-intensive application screens." },
      { tag: "FEAT", text: "Developed Angular/TypeScript insurance workflows with extensive field validation and REST/Web API integration; verified endpoints with Postman." },
      { tag: "TEAM", text: "Collaborated with backend and QA teams to resolve defects and deliver iterative releases." },
    ],
  },
  {
    version: "v1.0",
    year: "2018",
    title: "Software Engineer (MERN Stack)",
    company: "ReformX Technologies",
    location: "Bengaluru, India",
    date: "Sep 2018 — Jun 2021",
    highlights: ["HR & recruitment app"],
    stack: ["React", "Redux", "Node.js", "Express.js", "MongoDB"],
    notes: [
      { tag: "FEAT", text: "Developed an HR and recruitment application using React, Node.js, Express.js and MongoDB." },
      { tag: "FEAT", text: "Built React functional components with Redux, Hooks and React Router; implemented Express middleware for HTTP request handling." },
      { tag: "CI", text: "Contributed to continuous integration and delivery workflows for application releases." },
    ],
  },
];

export const skillGroups = [
  { title: "AI-Assisted Engineering", items: ["Generative AI", "Devin", "Agentic workflows", "Requirement specification", "Human-in-the-loop review"] },
  { title: "Frontend", items: ["React", "Remix.js", "TypeScript", "JavaScript", "Redux", "Angular", "Material UI", "AG Grid", "HTML5 / CSS3 / SASS"] },
  { title: "Backend & Data", items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQL", "Redis caching"] },
  { title: "Cloud & Delivery", items: ["Microsoft Azure", "Azure DevOps", "CI/CD", "Docker", "Kubernetes", "Git", "Agile / Scrum"] },
  { title: "Quality & Security", items: ["Playwright", "End-to-end testing", "Regression validation", "Postman", "Sonatype", "Fortify", "Authentication & sessions", "Role-based access control"] },
  { title: "Additional", items: ["Multi-tenant applications", "Enterprise blockchain", "Hyperledger", "Solidity"] },
];

export const recognitions = [
  {
    title: "Spark Performer Award",
    org: "Infinite Computer Solutions",
    date: "Jul – Sep 2025",
    description: "Recognized for outstanding project performance and quality delivery following appreciation from the Fiserv delivery manager.",
  },
  {
    title: "GO ABOVE Award",
    org: "Carelon Global Solutions",
    date: "Oct 2021",
    description: "Recognized for modernizing the Prof Modeler UI while meeting UX requirements.",
    image: award,
  },
  {
    title: "Hackathon",
    org: "MERN full-stack challenge",
    description: "Built a MERN full-stack application in response to a challenge presented during a hackathon event.",
    image: Hackathon,
  },
  {
    title: "Teaching & mentoring",
    org: "MERN-stack web development",
    description: "Mentored developers in HTML, CSS, JavaScript, React, Node.js, Express.js and MongoDB.",
  },
];

export const projects = [
  {
    domain: "MERN",
    name: "MERN E-Commerce App",
    description: "An e-commerce app with a login module, admin dashboard and customer dashboard.",
    tags: ["React", "Node.js", "MongoDB"],
    image: ecomMERN,
    source_code_link: "https://github.com/sujay-web-dev/e-commerce",
  },
  {
    domain: "MERN",
    name: "MERN Admin Dashboard",
    description: "An e-commerce admin back end built with Node.js, Express.js and MongoDB.",
    tags: ["Node.js", "Express", "MongoDB"],
    image: MERNAdmin,
    source_code_link: "https://github.com/sujay-web-dev/MERN_Admin_DashBoard",
  },
  {
    domain: "MERN",
    name: "E-Commerce Back End",
    description: "An e-commerce back end built with Node.js, Express.js and MongoDB.",
    tags: ["Node.js", "Express", "MongoDB"],
    image: AdminMern_1,
    source_code_link: "https://github.com/sujay-web-dev/bigEcomApp",
  },
  {
    domain: "Web3",
    name: "Dapp Crowd Funding",
    description: "A decentralized crowdfunding web app backed by an Ethereum smart contract.",
    tags: ["Dapp", "Solidity", "Ethereum"],
    image: crowdDapp,
    web_link: "https://sensational-snickerdoodle-6d6dc0.netlify.app/",
    source_code_link: "https://github.com/sujay-web-dev/Dapp-Crowd-Funding",
  },
  {
    domain: "Web3",
    name: "Event Organization Contract",
    description: "A Solidity contract where anyone can create an event and others buy tickets, with details stored on Ethereum.",
    tags: ["Solidity", "Remix IDE", "Goerli"],
    image: eventSC,
    web_link: "https://goerli.etherscan.io/address/0xCD9B114a5dAaf4D0B5c4F6e4F138d156A640E754",
    source_code_link: "https://github.com/sujay-web-dev/event-organization-smart-contract",
  },
  {
    domain: "Web3",
    name: "Crowd Funding Contract",
    description: "A Solidity crowdfunding smart contract deployed to the Goerli Ethereum testnet.",
    tags: ["Solidity", "Remix IDE", "Goerli"],
    image: eventSC,
    web_link: "https://goerli.etherscan.io/address/0x19ded13c0bd2c4d274a7ae5fd8eef2b569cf2d2a",
    source_code_link: "https://github.com/sujay-web-dev/crowd-funding-smart-contract",
  },
  {
    domain: "Web3",
    name: "Lottery Contract",
    description: "A Solidity lottery smart contract deployed to the Goerli Ethereum testnet.",
    tags: ["Solidity", "Remix IDE", "Goerli"],
    image: eventSC,
    web_link: "https://goerli.etherscan.io/address/0x28ed4f6f95884062b980220ab52ab7603eefb82e",
    source_code_link: "https://github.com/sujay-web-dev/Lottery_Solidity",
  },
  {
    domain: "React",
    name: "Covid Tracker",
    description: "COVID-19 case tracker using the disease.sh API, with an interactive map built on react-leaflet.",
    tags: ["React", "REST API", "Leaflet"],
    image: covid,
    web_link: "https://sujay-covid19-tracker.web.app/",
    source_code_link: "https://github.com/sujay-web-dev/covid-19-tracker/tree/main",
  },
  {
    domain: "React",
    name: "Netflix Clone",
    description: "A React app with a Firebase back end, using the TMDB API for the movie catalogue.",
    tags: ["React", "Firebase", "TMDB API"],
    image: netflix,
    web_link: "https://sujayflix.web.app/",
    source_code_link: "https://github.com/sujay-web-dev/netflix-clone/tree/master",
  },
  {
    domain: "React",
    name: "Hulu Clone",
    description: "A React and Redux app with a Firebase back end, using the TMDB API for the movie catalogue.",
    tags: ["React", "Redux", "Firebase"],
    image: hulu,
    web_link: "https://sujay-hulu.web.app/",
    source_code_link: "https://github.com/sujay-web-dev/hulu-clone",
  },
];
