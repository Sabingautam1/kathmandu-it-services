// Careers content – used by the React app and validated by the API.
//
// ⚠ The positions below are EXAMPLES. Edit, remove or add roles to match
// what you are actually hiring for. Set `positions = []` when nothing is open:
// the page will then show only the general application form.

export const cultureValues = [
  {
    icon: "zap",
    title: "Meaningful work",
    text: "Build real systems that businesses rely on every day, not throwaway demos.",
  },
  {
    icon: "trendUp",
    title: "Learn & grow",
    text: "Work across the full stack, from database design to deployment, and grow your skills with every project.",
  },
  {
    icon: "users",
    title: "Collaborative team",
    text: "Code reviews, pair programming and open discussion. We help each other ship great work.",
  },
  {
    icon: "layers",
    title: "Modern technology",
    text: "React, Node.js, PostgreSQL, Docker and modern best practices, with no legacy lock-in.",
  },
];

export const hiringSteps = [
  { title: "Apply", text: "Send your details and a link to your CV, portfolio or GitHub." },
  { title: "Intro call", text: "A friendly 20–30 minute chat about you and the role." },
  { title: "Technical task", text: "A short, practical exercise or code walkthrough. No trick questions." },
  { title: "Offer", text: "Meet the team, ask your questions and receive an offer." },
];

export const positions = [
  {
    slug: "full-stack-developer",
    title: "Full-Stack Developer (React / Node.js)",
    type: "Full-time",
    location: "Kathmandu / Remote",
    level: "Mid-level",
    summary:
      "Build and maintain custom web applications for our clients, working across the frontend, backend and database.",
    responsibilities: [
      "Develop responsive web applications with React",
      "Build REST APIs and business logic with Node.js and Express",
      "Design and query relational databases (PostgreSQL / MySQL)",
      "Write tests and take part in code reviews",
      "Communicate with clients to understand requirements",
    ],
    requirements: [
      "2+ years of professional web development experience",
      "Strong JavaScript, React and Node.js skills",
      "Good understanding of SQL and database design",
      "Familiarity with Git and modern development workflows",
    ],
  },
  {
    slug: "database-developer",
    title: "Database Developer",
    type: "Full-time",
    location: "Kathmandu / Remote",
    level: "Mid-level",
    summary:
      "Design, optimise and maintain the databases that power our clients' management systems.",
    responsibilities: [
      "Design schemas and data models for new systems",
      "Plan and execute data migrations from spreadsheets and legacy systems",
      "Optimise queries, indexes and overall performance",
      "Set up backups, access control and monitoring",
    ],
    requirements: [
      "Strong SQL skills (PostgreSQL, MySQL or SQL Server)",
      "Experience with data modelling and normalisation",
      "Understanding of database security and backup strategies",
      "Scripting experience (Node.js or Python) is a plus",
    ],
  },
  {
    slug: "junior-web-developer",
    title: "Junior Web Developer / Intern",
    type: "Internship",
    location: "Kathmandu / Remote",
    level: "Entry-level",
    summary:
      "Start your career building real software alongside experienced developers, with mentoring along the way.",
    responsibilities: [
      "Build UI components and pages in React",
      "Fix bugs and implement small features",
      "Learn testing, code review and deployment practices",
    ],
    requirements: [
      "Solid HTML, CSS and JavaScript fundamentals",
      "A portfolio, GitHub profile or personal projects to show",
      "Eagerness to learn and ask questions",
    ],
  },
];
