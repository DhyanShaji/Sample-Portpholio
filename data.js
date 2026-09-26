/**
 * Portfolio Data Configuration for Dhyan Shaji
 * Source of truth: Resume (Profile.pdf)
 */

const portfolioData = {
    // Skills grouped by categories based on resume & engineering domain
    skills: [
        // AI & Machine Learning
        { name: "Artificial Intelligence & ML", category: "ai_ml", level: 90, icon: "brain", desc: "Specialization in AI engineering, neural models, and machine learning." },
        { name: "Python", category: "ai_ml", level: 90, icon: "code-2", desc: "Core programming language for AI models, scripting, and data manipulation." },
        { name: "Machine Learning Concepts", category: "ai_ml", level: 85, icon: "network", desc: "Supervised & unsupervised learning, classification, and predictive modeling." },
        { name: "Deep Learning Foundations", category: "ai_ml", level: 80, icon: "cpu", desc: "Neural network architectures and deep learning principles." },
        
        // Data Science & Analytics
        { name: "Data Science & Analytics", category: "data_science", level: 88, icon: "bar-chart-3", desc: "Exploratory data analysis, statistical modeling, and insights." },
        { name: "Pandas & NumPy", category: "data_science", level: 90, icon: "table", desc: "Data processing, matrix operations, and high-performance computing." },
        { name: "SQL & Relational Databases", category: "data_science", level: 82, icon: "database", desc: "Database queries, schema management, and data retrieval." },
        { name: "Data Visualization", category: "data_science", level: 85, icon: "pie-chart", desc: "Creating visual reporting charts, graphs, and analytical views." },
        
        // Software & Computer Science
        { name: "Computer Science Principles", category: "software", level: 92, icon: "binary", desc: "Foundational CS principles, data structures, and algorithms." },
        { name: "Software Development", category: "software", level: 88, icon: "terminal", desc: "Software engineering logic, modular design, and clean code practices." },
        { name: "JavaScript (ES6+)", category: "software", level: 85, icon: "file-code-2", desc: "Interactive web applications, DOM manipulation, and dynamic scripts." },
        { name: "HTML5 & CSS3", category: "software", level: 92, icon: "layout", desc: "Responsive web layouts, modern styling, and user interfaces." },

        // Tools & Ecosystem
        { name: "Git & GitHub", category: "tools", level: 88, icon: "git-branch", desc: "Version control management, repository workflows, and code hosting." },
        { name: "Development Tools & IDEs", category: "tools", level: 95, icon: "laptop", desc: "VS Code environment, debugging, and productivity workflows." },
        { name: "Jupyter Notebooks", category: "tools", level: 90, icon: "book-open", desc: "Data science experiments, prototyping, and technical documentation." }
    ],

    // Academic Timeline & Milestones (From Profile.pdf)
    milestones: [
        {
            year: "Sep 2025 - Sep 2029",
            title: "Bachelor of Technology - Artificial Intelligence & Data Science",
            institution: "REVA University, Bengaluru, Karnataka, India",
            status: "In Progress",
            badgeClass: "badge-progress",
            description: "Pursuing specialized B.Tech degree focusing on Artificial Intelligence, Machine Learning, Data Science, and Intelligent Software Engineering.",
            highlights: ["Artificial Intelligence & Data Science", "Machine Learning & Neural Nets", "REVA University, Bengaluru"]
        },
        {
            year: "2023 - 2025",
            title: "Pre-University Education - Computer Science",
            institution: "St Claret PU College, Bengaluru, Karnataka, India",
            status: "Completed",
            badgeClass: "badge-completed",
            description: "Completed higher secondary pre-university education with specialized focus on Computer Science, Mathematics, and Analytical Logic.",
            highlights: ["Computer Science Specialization", "Foundational Programming", "St Claret PU College"]
        },
        {
            year: "2026",
            title: "Interactive Engineering Portfolio & System Launch",
            institution: "Bengaluru, Karnataka, India",
            status: "Current",
            badgeClass: "badge-progress",
            description: "Engineered high-performance web applications, interactive particle background simulations, and glassmorphic UI architecture.",
            highlights: ["HTML5 Canvas Simulation", "Modular JavaScript", "Glassmorphism Interface"]
        }
    ],

    // Achievements & Highlights (From Profile.pdf & Academic Benchmarks)
    achievements: [
        {
            title: "Admitted to B.Tech AI & Data Science",
            organization: "REVA University, Bengaluru",
            date: "Sep 2025",
            icon: "award",
            category: "Academic",
            description: "Enrolled in the B.Tech program specializing in Artificial Intelligence and Data Science at REVA University."
        },
        {
            title: "Completed Pre-University CS Education",
            organization: "St Claret PU College, Bengaluru",
            date: "2023 - 2025",
            icon: "graduation-cap",
            category: "Education",
            description: "Graduated Pre-University with specialization in Computer Science, laying the core foundation for software engineering."
        },
        {
            title: "Engineering & Interactive Systems Projects",
            organization: "Personal & Academic Projects",
            date: "2026",
            icon: "sparkles",
            category: "Engineering",
            description: "Designed and built interactive canvas physics background, custom cursor interaction models, and web applications."
        },
        {
            title: "Modern Glassmorphism UI Systems",
            organization: "Web Engineering",
            date: "2026",
            icon: "palette",
            category: "Design",
            description: "Developed modern, high-performance responsive web user interfaces utilizing CSS custom properties and backdrop filters."
        }
    ],

    // Key Counter Statistics
    stats: [
        { label: "Education Tenure", value: "2025-2029", icon: "calendar" },
        { label: "Location", value: "Bengaluru, IN", icon: "map-pin" },
        { label: "Core Major", value: "AI & Data Science", icon: "brain" },
        { label: "Degree Focus", value: "B.Tech", icon: "graduation-cap" }
    ],

    // Featured Engineering Projects
    projects: [
        {
            title: "AI-Based Early Warning and Landslide Risk Monitoring System in NER",
            github: "https://github.com/DhyanShaji/landslide_risk_monitering_complete.git",
            icon: "shield-alert",
            category: "AI & Machine Learning",
            description: "AI-powered landslide risk monitoring and early-warning system developed for the Northeastern Region (NER) of India. Integrates terrain information, historical landslide records, and rainfall data using a Random Forest machine learning model to deliver GIS visualization, location-based risk scores, shelter recommendations, and emergency actions.",
            highlights: ["Random Forest ML", "GIS Visualization", "NER India", "Landslide Risk Monitoring", "Emergency Actions"]
        },
        {
            title: "Xathletes",
            github: "https://github.com/DhyanShaji/Ofxathletes.git",
            icon: "trophy",
            category: "Sports Platform",
            description: "Sports performance and athlete networking platform providing performance tracking, training activity monitoring, personal goal management, and detailed athlete profiles. Connects athletes with coaches, enables coach discovery, and fosters an interactive sports community across multiple sports.",
            highlights: ["Performance Tracking", "Athlete Profiles", "Coach Discovery", "Training Monitoring", "Sports Community"]
        }
    ]
};
