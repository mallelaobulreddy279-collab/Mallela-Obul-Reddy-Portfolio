/* ============================================================
   EDIT THIS FILE ONLY - the whole website is generated from it.
   Use null for anything you don't have yet. A null file or link
   shows "Proof will be added" / "Coming Soon" automatically.
   ============================================================ */
window.PORTFOLIO = {
  person: {
    name: "Mallela Obul Reddy",
    title: "Computer Science Engineering Student | Aspiring Software Developer | Data Analytics Enthusiast",
    roles: ["Aspiring Software Developer", "Data Analytics Enthusiast", "Python & Web Developer", "Lifelong Learner"],
    heroIntro: "I'm a Computer Science Engineering student passionate about software development, data analytics and emerging technologies. I enjoy building practical projects, exploring new technologies and transforming ideas into useful digital solutions.",
    summary: "Motivated Computer Science Engineering student interested in software development, data analytics and emerging technologies. Experienced in academic and practical projects involving Python, data cleaning, data analysis and web applications. Passionate about learning new technologies, solving problems and improving technical skills. Eager to gain practical experience and contribute to real-world projects while growing professionally.",
    interests: ["Software Development", "Data Analytics", "Cloud (AWS)", "Web Applications", "Emerging Technologies"],
    objective: "To gain practical experience and contribute to real-world projects while growing as a software developer and data professional.",
    languages: "English (Moderate) \u2022 Telugu (Fluent) \u2022 Hindi (Basic) \u2022 Kannada (Basic)",
    profileImage: "assets/images/profile.webp"
  },
  links: {
    email: "mallelaobulreddy279@gmail.com",
    linkedin: "https://www.linkedin.com/in/mallela-obul-reddy/",
    github: "https://github.com/mallelaobulreddy279-collab",
    oldPortfolio: "https://mallelaobulreddy279-collab.github.io/portfolio/"
  },
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) for real email sending.
  // Leave "" to use the mailto fallback.
  contactEndpoint: "",
  resume: { file: "assets/resume/resume.pdf", lastUpdated: "2026" },
  education: [
    { degree: "B.Tech \u2013 Computer Science and Engineering", school: "Aditya College of Engineering, JNTUA", period: "2025\u20132028", note: "Currently pursuing" },
    { degree: "Diploma in Electronics and Communication Engineering", school: "DR.YC.JAMES YEN GOVT POLYTECHNIC, KUPPAM", period: "May 2025", note: "Percentage: 76.6%" },
    { degree: "SSC (10th Class)", school: "Z.P.H.S YELLUTLA", period: "2022", note: "Percentage: 83.3%" }
  ],
  skills: [
    { group: "Programming", items: ["Python", "Java"] },
    { group: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Database", items: ["SQL"] },
    { group: "Data Analytics", items: ["Python", "Excel", "Data Cleaning", "Exploratory Data Analysis", "Data Visualization"] },
    { group: "Tools", items: ["Git", "GitHub", "VS Code", "Microsoft Excel"] },
    { group: "Design", items: ["Responsive Web Design", "UI Development"] }
  ],
  // logo / offerLetter / certificate: file path or null. verifyUrl: link or null.
  internships: [
    { company: "EdVyro", role: "Data Analytics Intern", year: "2026", logo: null,
      points: ["Worked on customer churn analysis.", "Performed data cleaning and exploratory data analysis.", "Explored business analytics and customer behaviour."],
      offerLetter: null, certificate: null, verifyUrl: null },
    { company: "SWYNEX", role: "Data Science Intern", year: "2026", logo: null,
      points: ["Performed data cleaning and preprocessing.", "Conducted exploratory data analysis.", "Worked with Python and data visualization."],
      offerLetter: null, certificate: null, verifyUrl: null },
    { company: "EWB", role: "AWS Cloud Intern", year: "2026", logo: null,
      points: ["Gained practical exposure to AWS cloud services.", "Worked with EC2 instances.", "Explored cloud deployment."],
      offerLetter: null, certificate: null, verifyUrl: null },
    { company: "Aviza Electronics Private Limited", role: "Electronics Engineering Intern", year: "2025", logo: null,
      points: ["Electronic component testing.", "Troubleshooting.", "Circuit assembly.", "Quality inspection."],
      offerLetter: null, certificate: null, verifyUrl: null }
  ],
  // category: "web" or "data".  cover: screenshot path or null.  github / live: URL or null.
  projects: [
    { title: "Campus Mate AI", category: "web", cover: null,
      desc: "A student-focused web application providing access to academic resources, study materials and learning support.",
      tech: ["HTML", "CSS", "JavaScript", "Supabase", "Render"],
      features: ["Student-focused interface", "Academic resource management", "Supabase backend integration", "Student information and resource storage", "Responsive navigation"],
      github: null, live: "https://campus-mate-ai.onrender.com/" },
    { title: "Digital Blood Donor Directory", category: "web", cover: null,
      desc: "A web-based blood donor directory connecting people searching for blood donors with registered donors.",
      tech: ["HTML", "CSS", "JavaScript", "Database"],
      features: ["Blood group organization", "Location-based donor information", "Donor search", "Responsive interface"],
      github: null, live: null },
    { title: "Customer Churn Analysis", category: "data", cover: null,
      desc: "Data cleaning and preprocessing, handling missing values and inconsistencies, and analysis of customer churn patterns.",
      tech: ["Python", "Pandas", "Excel"],
      features: ["Data cleaning", "Customer behaviour analysis", "Churn pattern identification", "Business insights"],
      github: null, live: null },
    { title: "Exploratory Data Analysis", category: "data", cover: null,
      desc: "Exploratory analysis to understand dataset structures, distributions and relationships between variables.",
      tech: ["Python", "Pandas", "Matplotlib"],
      features: ["Statistical analysis", "Data visualization", "Pattern identification", "Anomaly identification", "Five or more analytical insights"],
      github: null, live: null }
  ],
  // file: image (.jpg/.png/.webp) or .pdf in assets/certificates/<org>/ , or null
  certificates: [
    { org: "EdVyro", title: "Data Analytics Internship", year: "2026", file: null, verifyUrl: null },
    { org: "SWYNEX", title: "Data Science Internship", year: "2026", file: null, verifyUrl: null },
    { org: "EWB", title: "AWS Cloud Internship", year: "2026", file: null, verifyUrl: null },
    { org: "Aviza Electronics Private Limited", title: "Electronics Engineering Internship", year: "2025", file: null, verifyUrl: null }
  ],
  recommendation: {
    org: "SWYNEX",
    text: "Received a Letter of Recommendation from SWYNEX in recognition of internship participation, practical project work, technical skills and dedication to learning in Data Science.",
    file: null   // e.g. "assets/recommendations/swynex-lor.pdf"
  },
  achievements: [
    { icon: "chip", text: "Successfully completed an Electronics Engineering internship at Aviza Electronics Private Limited in 2025." },
    { icon: "award", text: "Received a Letter of Recommendation from SWYNEX in 2026." },
    { icon: "rocket", text: "Developed and deployed Campus Mate AI." },
    { icon: "chart", text: "Completed hands-on projects in Python, Data Analytics, Data Cleaning and Exploratory Data Analysis." }
  ]
};
