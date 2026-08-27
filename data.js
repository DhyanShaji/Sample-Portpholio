/**
 * Portfolio Data Configuration for Dhyan Shaji
 * Modify this file to easily update skills, milestones, achievements, and stats.
 */

const portfolioData = {
    // Skills grouped by categories
    skills: [
        // AI & Machine Learning
        { name: "Python", category: "ai_ml", level: 90, icon: "code-2", desc: "Core language for AI models, scripting, and data manipulation." },
        { name: "Machine Learning", category: "ai_ml", level: 85, icon: "brain", desc: "Supervised & unsupervised algorithms, regression, classification." },
        { name: "Neural Networks & Deep Learning", category: "ai_ml", level: 80, icon: "network", desc: "Model architecture, deep neural nets, and AI principles." },
        { name: "PyTorch & TensorFlow", category: "ai_ml", level: 75, icon: "cpu", desc: "Building, training, and testing deep learning models." },
        
        // Data Science & Analytics
        { name: "Data Science & Analytics", category: "data_science", level: 88, icon: "bar-chart-3", desc: "Exploratory data analysis, statistical modeling, and insights." },
        { name: "Pandas & NumPy", category: "data_science", level: 90, icon: "table", desc: "High-performance data manipulation, vectors, and matrices." },
        { name: "SQL & Databases", category: "data_science", level: 82, icon: "database", desc: "Relational database querying, schema design, and data fetching." },
        { name: "Data Visualization", category: "data_science", level: 85, icon: "pie-chart", desc: "Creating visual charts, graphs, and clear reporting dashboards." },
        
        // Software & Web Engineering
        { name: "Computer Science Principles", category: "software", level: 90, icon: "binary", desc: "Data structures, algorithms, object-oriented design." },
        { name: "JavaScript (ES6+)", category: "software", level: 85, icon: "file-code-2", desc: "Interactive frontend logic, dynamic DOM, and animations." },
        { name: "HTML5 & Modern CSS3", category: "software", level: 92, icon: "layout", desc: "Glassmorphism UI, flexbox/grid, CSS animations, responsive layouts." },
        { name: "Git & Version Control", category: "software", level: 88, icon: "git-branch", desc: "Source code management, repository workflows, and GitHub." },

        // Tools & Ecosystem
        { name: "Jupyter Notebooks", category: "tools", level: 92, icon: "book-open", desc: "Interactive prototyping, data experiments, and documentation." },
        { name: "VS Code & Development Tools", category: "tools", level: 95, icon: "terminal", desc: "Development workflow, extension ecosystem, and debugging." },
        { name: "Linux / Command Line", category: "tools", level: 80, icon: "square-terminal", desc: "Shell scripting, navigation, and development environment setup." }
    ],

    // Academic Timeline & Milestones
    milestones: [
        {
            year: "2025 - 2029",
            title: "B.Tech in Artificial Intelligence & Data Science",
            institution: "REVA University, Bengaluru",
            status: "In Progress",
            badgeClass: "badge-progress",
            description: "Pursuing specialized engineering degree focusing on Machine Learning, Deep Learning, Big Data Analytics, Neural Networks, and AI System Architecture.",
            highlights: ["Machine Learning & Data Structures", "AI Ethics & Intelligent Systems", "Data Science Engineering"]
        },
        {
            year: "2023 - 2025",
            title: "Pre-University Computer Science Focus",
            institution: "St Claret PU College, Bengaluru",
            status: "Completed",
            badgeClass: "badge-completed",
            description: "Completed higher secondary education specializing in Computer Science, Mathematics, and foundational programming logic.",
            highlights: ["Core Computer Science Foundations", "C++ / Programming Fundamentals", "Mathematics & Analytical Thinking"]
        },
        {
            year: "2026",
            title: "Intelligent Systems & Interactive Portfolio Launch",
            institution: "Independent & Academic Projects",
            status: "Current",
            badgeClass: "badge-progress",
            description: "Designed and engineered high-performance interactive web tools, particle background physics canvas, and personal digital space.",
            highlights: ["HTML5 Canvas Particle Simulation", "Glassmorphism Design Tokens", "Modular JavaScript Architecture"]
        },
        {
            year: "2027 - 2029 (Upcoming)",
            title: "Advanced AI Specialization & Research Projects",
            institution: "Future Vision",
            status: "Upcoming",
            badgeClass: "badge-upcoming",
            description: "Targeting advanced AI model deployments, computer vision applications, NLP systems, and industry-grade data pipelines.",
            highlights: ["Scalable ML Deployments", "Computer Vision & Generative AI", "Industry Collaboration & Internships"]
        }
    ],

    // Achievements & Highlights
    achievements: [
        {
            title: "Admitted to B.Tech AI & Data Science",
            organization: "REVA University",
            date: "2025",
            icon: "award",
            category: "Academic",
            description: "Selected into the specialized Bachelor of Technology program in Artificial Intelligence and Data Science at REVA University."
        },
        {
            title: "Computer Science Foundation Excellence",
            organization: "St Claret PU College",
            date: "2023",
            icon: "graduation-cap",
            category: "Education",
            description: "Successfully completed Computer Science Pre-University program, building strong logic, algorithmic thinking, and code basics."
        },
        {
            title: "Interactive Antigravity Physics System",
            organization: "Personal Engineering Project",
            date: "2026",
            icon: "sparkles",
            category: "Projects",
            description: "Engineered high-fps HTML5 Canvas physics repulsion system with custom particle vector force calculations and custom cursor interactions."
        },
        {
            title: "Modern Glassmorphism UI Architecture",
            organization: "Web Engineering",
            date: "2026",
            icon: "palette",
            category: "Design",
            description: "Created responsive UI design system leveraging CSS backdrop filters, radial glowing typography, and custom micro-animations."
        }
    ],

    // Key Counter Statistics
    stats: [
        { label: "Academic Journey", value: "2023-2029", icon: "calendar" },
        { label: "Core AI & CS Skills", value: "15+", icon: "code" },
        { label: "Key Milestones", value: "4 Major", icon: "milestone" },
        { label: "Target Domain", value: "AI & Data", icon: "brain" }
    ]
};
