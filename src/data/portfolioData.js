export const portfolioData = {
  brand: {
    name: "ROHIT.DEV",
    shortName: "RK",
    tagline: "Final-year B.Tech IT student building full-stack apps and data dashboards."
  },
  personal: {
    greeting: "― HELLO, I'M",
    firstName: "Rohit",
    lastName: "Kumar",
    roles: [
      "Full-Stack (MERN) Developer",
      "Data Analyst",
      "AI-Assisted Builder",
      "B.Tech IT Student (2027)"
    ],
    bio: "B.Tech Information Technology student at JSS Noida with a strong foundation in JavaScript, React, Node.js, SQL, and Python. Passionate about building full-stack applications and turning complex data into actionable business insights.",
    status: "OPEN TO ROLES & INTERNSHIPS",
    email: "itrohitkumar62@gmail.com",
    phone: "+91 9958653317",
    location: "Noida, India",
    availability: "Open to entry-level roles",
    profileImage: "/profile.jpg",
    resumeUrl: "/resumes/Rohit_Kumar_MERN_Resume.pdf",
    socialLinks: {
      github: "https://github.com/r0kumar",
      linkedin: "https://linkedin.com/in/rohit-kumar-665082299",
      email: "mailto:itrohitkumar62@gmail.com",
      phone: "tel:+919958653317"
    }
  },
  resumes: {
    mern: {
      title: "Full Stack / MERN Developer Resume",
      shortTitle: "Full Stack / MERN",
      fileName: "Rohit_Kumar_MERN_Resume.pdf",
      path: "/resumes/Rohit_Kumar_MERN_Resume.pdf",
      roleKey: "fullstack"
    },
    dataAnalyst: {
      title: "Data Analyst Resume",
      shortTitle: "Data Analyst",
      fileName: "Rohit_Kumar_Data_Analyst_Resume.pdf",
      path: "/resumes/Rohit_Kumar_Data_Analyst_Resume.pdf",
      roleKey: "dataAnalyst"
    }
  },
  summaries: {
    fullstack: "B.Tech Information Technology student (graduating 2027) with a strong foundation in JavaScript, OOP, SQL and DBMS and hands-on experience building and deploying full-stack applications with React.js, Node.js, Express.js and MongoDB. Skilled in designing RESTful APIs, JWT authentication and database-driven features, with a problem-solving mindset sharpened in hackathons. Seeking an entry-level MERN Stack / Full Stack Developer role.",
    dataAnalyst: "Aspiring Data Analyst with hands-on experience in SQL, Python, Excel, and Power BI. Skilled in building interactive dashboards, performing exploratory data analysis, and translating large datasets into actionable business insights. Experienced in structured evaluation and technical documentation, with strong analytical thinking and problem-solving ability. Seeking to apply data visualization, reporting, and business intelligence skills in a Data Analyst role."
  },
  about: {
    tag: "ABOUT ME ―",
    title: "Building Scalable Digital Solutions & Data-Driven Insights",
    description: "B.Tech Information Technology student at JSS Academy of Technical Education, Noida (graduating 2027) with hands-on experience developing full-stack MERN applications, designing RESTful APIs with JWT auth, and performing exploratory data analysis using SQL, Python, Excel, and Power BI. Continuous learner with an analytical mindset honed through hackathons and QA evaluation workflows.",
    stats: [
      { value: "4+", label: "Completed Projects" },
      { value: "22K+", label: "Orders Analyzed" },
      { value: "6", label: "Certifications" },
      { value: "2027", label: "Graduation Year" }
    ]
  },
  services: [
    {
      id: "fullstack-dev",
      title: "Full-Stack Development (MERN)",
      description: "Building full-stack apps with MongoDB, Express.js, React.js and Node.js, including JWT authentication and role-based access control. Built FixMate and Resume Analyzer.",
      icon: "Code",
      target: "#projects",
      filter: "Full Stack"
    },
    {
      id: "frontend-dev",
      title: "Frontend Engineering",
      description: "Responsive user interfaces with React.js, Context API, HTML5 and CSS3, using reusable components.",
      icon: "Monitor",
      target: "#projects",
      filter: "Full Stack"
    },
    {
      id: "backend-apis",
      title: "Backend & RESTful APIs",
      description: "Designing REST APIs with Node.js, Express.js and MongoDB, secured with JWT and bcrypt, and tested with Postman.",
      icon: "Server",
      target: "#projects",
      filter: "Full Stack"
    },
    {
      id: "data-analytics",
      title: "Data Analytics & BI",
      description: "Power BI dashboard analyzing 22,000+ orders, Exploratory Data Analysis, and SQL analysis using JOINs, GROUP BY and subqueries.",
      icon: "BarChart3",
      target: "#projects",
      filter: "Data Analytics"
    },
    {
      id: "databases-sql",
      title: "Databases & SQL",
      description: "Working with MongoDB, MySQL and PostgreSQL, with a strong foundation in DBMS concepts and SQL.",
      icon: "Database",
      target: "#projects",
      filter: "Data Analytics"
    }
  ],
  skills: {
    tag: "MY EXPERTISE",
    title: "Skills & Technologies",
    bars: [
      { name: "JavaScript & React.js", percentage: 92 },
      { name: "Node.js, Express & REST APIs", percentage: 88 },
      { name: "Databases (MongoDB, SQL, PostgreSQL)", percentage: 86 },
      { name: "Data Analysis (Power BI, Python, Excel)", percentage: 85 },
      { name: "HTML5, CSS3 & Responsive Design", percentage: 94 },
      { name: "AI & Dev Tools (Cursor, Postman, Git)", percentage: 90 }
    ],
    techStack: [
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "Node.js", icon: "nodejs", color: "#68A063" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Python", icon: "python", color: "#3776AB" },
      { name: "SQL", icon: "sql", color: "#00758F" },
      { name: "MongoDB", icon: "mongodb", color: "#47A248" },
      { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8" },
      { name: "Power BI", icon: "powerbi", color: "#F2C811" },
      { name: "Excel", icon: "excel", color: "#1D6F42" },
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "Postman", icon: "postman", color: "#FF6C37" }
    ],
    skillCategories: {
      "Languages": ["JavaScript", "Python", "SQL"],
      "Frontend": ["React.js", "Context API", "HTML5", "CSS3", "Responsive Design"],
      "Backend & APIs": ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "Role-Based Access Control"],
      "Databases": ["MongoDB", "MySQL", "PostgreSQL"],
      "Data Analysis & Visualization": ["Power BI", "Microsoft Excel", "Pandas", "NumPy", "Matplotlib", "Exploratory Data Analysis (EDA)"],
      "Core Competencies (Data)": ["Data Cleaning", "Dashboard Development", "KPI Tracking", "Trend Analysis", "Business Intelligence Reporting"],
      "Tools & Platforms": ["Git", "GitHub", "Postman"],
      "Core CS": ["Object-Oriented Programming (OOP)", "DBMS", "Problem Solving"],
      "AI & Dev Tools": ["Cursor", "Google AI Studio", "AI-Assisted Coding", "LLM API Integration", "Prompt Engineering"],
      "Soft Skills": ["Communication", "Teamwork", "Problem Solving", "Adaptability", "Time Management", "Collaboration"]
    },
    aiTools: [
      {
        category: "AI Assistants",
        icon: "Bot",
        color: "#60A5FA",
        description: "Frontier multimodal reasoning & workflow acceleration",
        items: ["ChatGPT", "Google Gemini", "Claude"]
      },
      {
        category: "AI Coding Tools",
        icon: "Code2",
        color: "#F59E0B",
        description: "Agentic coding environments & real-time pair programming",
        items: ["GitHub Copilot", "Cursor", "Antigravity"]
      },
      {
        category: "AI Integration & Engineering",
        icon: "Cpu",
        color: "#EC4899",
        description: "LLM endpoints, prompt design & model evaluation",
        items: ["Google GenAI API", "LLM API Integration", "Prompt Engineering"]
      },
      {
        category: "Development Productivity",
        icon: "Zap",
        color: "#10B981",
        description: "Systematic workflows for high-velocity software engineering",
        items: ["AI-Assisted Debugging", "Code Generation", "Code Optimization"]
      }
    ]
  },
  experience: [
    {
      role: "AI Systems Evaluation Intern",
      company: "AirDawgs Labs",
      mode: "Online",
      period: "Jul 2026 – Aug 2026",
      points: [
        "Evaluated large language model (LLM) outputs against structured criteria for quality, factual accuracy, consistency and reliability across diverse test scenarios, strengthening data-driven QA workflows.",
        "Designed and refined test prompts using systematic evaluation methods to identify model strengths, weaknesses and failure patterns, generating insights used for model optimisation.",
        "Documented evaluation findings in structured reports to support quality assurance and research initiatives, applying analytical rigour and clear technical communication."
      ]
    }
  ],
  education: [
    {
      institution: "JSS Academy of Technical Education, Noida, India",
      degree: "Bachelor of Technology – Information Technology",
      period: "2023 – 2027",
      details: "Focusing on Software Engineering, Data Analytics, DBMS, and Web Technologies."
    },
    {
      institution: "Central Hindu Boys School, Varanasi",
      degree: "Intermediate (Class XII), PCM",
      period: "2021 – 2023",
      score: "CBSE Board",
      details: "Physics, Chemistry, Mathematics stream."
    },
    {
      institution: "Florence Public School, New Delhi",
      degree: "High School (Class X)",
      period: "2019 – 2021",
      score: "CBSE Board",
      details: "1st Rank in School in Class X Board Examinations."
    }
  ],
  certifications: [
    {
      title: "SQL and Relational Databases 101",
      issuer: "IBM Skills Network (Cognitive Class)",
      date: "Nov 2026",
      link: "https://courses.cognitiveclass.ai/certificates/05e8ac2481e34d04a1ab7ace201d73f3"
    },
    {
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte (Forage)",
      date: "Nov 2026",
      link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6af6f75636af9db3ebca4d7a_1794806056227_completion_certificate.pdf"
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "Sep 2025",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=8AA001056C25793DC6D4679CC0A26E34960775BEA40384416E749841949A9051"
    },
    {
      title: "Python for Everybody",
      issuer: "University of Michigan (Coursera)",
      date: "Dec 2024",
      link: "https://www.coursera.org/account/accomplishments/certificate/3DHSEC4XDP98"
    },
    {
      title: "Introduction to Front End Development",
      issuer: "Simplilearn",
      date: "2024",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxOTMzIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzY1NjQwM183OTAyNTI0MTczMzk1NTQzNjU4Ni5wbmciLCJ1c2VybmFtZSI6bnVsbH0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&%24web_only=true&_branch_match_id=1647514671033967481&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVD8zPDwkNK%2FINMk%2ByrytKTUstKsrMS49PKsovL04tsnVNSU8FACuZTcM9AAAA"
    },
    {
      title: "Data Analyst 101",
      issuer: "Simplilearn",
      date: "Sep 2026",
      link: "https://accountsv2.simplilearn.com/auth/login"
    }
  ],
  achievements: [
    {
      title: "Smart India Hackathon (SIH 2025)",
      badge: "Round 2 Shortlisted",
      description: "Advanced to and selected for Round 2 of Smart India Hackathon 2025 for innovative problem-solving under competitive conditions."
    },
    {
      title: "Academic Excellence — Class X",
      badge: "1st Rank in School",
      description: "Secured 1st rank across the entire school in the CBSE Class X Board Examinations."
    }
  ],
  projects: [
    {
      id: "fixmate",
      title: "FixMate – PG & Hostel Maintenance Tracker",
      category: "Full Stack",
      period: "Oct 2026 – Nov 2026",
      image: "/projects/fixmate.jpg",
      description: "A responsive MERN application with separate dashboards for Residents, Staff and Admin to manage maintenance activities and complaints.",
      tags: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Context API"],
      demoUrl: "https://fix-mate-pg-hostel-maintenance-trac.vercel.app/",
      githubUrl: "https://github.com/r0kumar",
      features: [
        "Developed a responsive MERN application with separate dashboards for Residents, Staff and Admin to manage maintenance activities and complaints.",
        "Built RESTful APIs using Node.js and Express.js with MongoDB to manage complaints, room details and staff assignments.",
        "Implemented JWT authentication and role-based access control to secure user accounts and restrict unauthorized access.",
        "Created reusable React components and used Context API for session management and API integration."
      ]
    },
    {
      id: "resume-analyzer",
      title: "Resume Analyzer & Report Generator",
      category: "Full Stack + AI",
      period: "Mar 2026 – Apr 2026",
      image: "/projects/resume-analyzer.png",
      description: "A full-stack MERN application that evaluates resumes against job descriptions using Google GenAI to produce match scores, skill-gap analysis, and improvement roadmaps.",
      tags: ["MERN Stack", "Google GenAI", "Puppeteer", "Multer", "pdf-parse", "Postman", "Netlify", "Render"],
      demoUrl: "https://resume-analyzer-and-report-generator.netlify.app/register",
      githubUrl: "https://github.com/r0kumar",
      features: [
        "Built a full-stack MERN application that evaluates resumes against job descriptions using Google GenAI to produce match scores, skill-gap analysis, interview Q&A and a personalised 7-day improvement roadmap.",
        "Designed and developed REST APIs for authentication, resume upload, analysis and report generation; tested every endpoint with Postman.",
        "Implemented secure JWT and bcrypt authentication and PDF resume parsing using Multer and pdf-parse.",
        "Generated structured, downloadable PDF reports with Puppeteer; deployed the frontend on Netlify and the backend on Render."
      ]
    },
    {
      id: "sales-dashboard",
      title: "Sales Performance Dashboard",
      category: "Data Analytics",
      period: "Jan 2026 – Feb 2026",
      image: "/projects/sales-dashboard.jpg",
      description: "Interactive Power BI dashboard analyzing 22,000+ orders to monitor KPIs, regional performance, and sales trends across multiple business dimensions.",
      tags: ["Power BI", "Data Cleaning", "Time-Series Analysis", "KPI Tracking", "Business Intelligence"],
      demoUrl: null,
      githubUrl: "https://github.com/r0kumar",
      features: [
        "Built an interactive Power BI dashboard analyzing 22,000+ orders to monitor KPIs, regional performance, and sales trends across multiple business dimensions.",
        "Applied time-series analysis and dynamic visualizations to surface seasonal trends, supporting data-driven strategic decision making."
      ]
    },
    {
      id: "music-store-analysis",
      title: "Music Store Database Analysis",
      category: "Data Analytics",
      period: "Nov 2025 – Dec 2025",
      image: "/projects/music-store.png",
      description: "Analyzed a relational music store database using SQL to evaluate sales performance, customer engagement, genre popularity, and artist revenue.",
      tags: ["SQL", "Relational DBMS", "JOINs", "GROUP BY", "Subqueries", "Data Analysis"],
      demoUrl: null,
      githubUrl: "https://github.com/r0kumar",
      features: [
        "Analyzed a relational music store database using SQL to evaluate sales performance, customer engagement, genre popularity, and artist revenue.",
        "Wrote complex queries using JOINs, GROUP BY, subqueries, and aggregate functions to extract structured, actionable insights from relational data.",
        "Identified customer purchasing patterns and top-performing tracks, translating raw records into business-relevant findings."
      ]
    }
  ],
  whyHireMe: [
    {
      id: 1,
      title: "Full-Stack Builder",
      tag: "MERN & REST APIs",
      icon: "Code2",
      description: "Built and deployed 2 MERN apps (FixMate, Resume Analyzer) with JWT authentication, role-based access control and REST APIs tested with Postman; deployed on Netlify and Render."
    },
    {
      id: 2,
      title: "Data-Driven Thinker",
      tag: "Power BI & SQL",
      icon: "BarChart3",
      description: "Built a Power BI dashboard analyzing 22,000+ orders and performed SQL analysis using JOINs, GROUP BY, subqueries and aggregate functions."
    },
    {
      id: 3,
      title: "AI-Ready & Quality-Focused",
      tag: "LLM QA & GenAI",
      icon: "Sparkles",
      description: "AI Systems Evaluation Intern at AirDawgs Labs; evaluated LLM outputs, designed test prompts, integrated Google GenAI, and documented findings in structured reports."
    }
  ],
  navLinks: [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "EXPERTISE", href: "#services" },
    { name: "SKILLS", href: "#skills" },
    { name: "PROJECTS", href: "#projects" },
    { name: "WHY HIRE ME", href: "#why-hire-me" },
    { name: "CONTACT", href: "#contact" }
  ]
};
