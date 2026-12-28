export type CourseModule = { title: string; lessons: number; duration: string; topics: string[] };
export type CourseDetails = {
  slug: string; title: string; category: string; level: string; instructor: string; price: string; oldPrice: string;
  hours: number; lessonCount: number; reviews: string; image: string; description: string; outcomes: string[];
  requirements: string[]; skills: string[]; includes: string[]; modules: CourseModule[];
};

const buildModules = (topics: string[][]): CourseModule[] => topics.map((items, index) => ({
  title: ["Getting Started", "Core Concepts", "Build with Confidence", "Real-World Workflows", "Projects and Next Steps"][index] ?? `Course Module ${index + 1}`,
  lessons: [8, 10, 12, 9, 6][index] ?? 6,
  duration: ["1h 45m", "3h 10m", "5h 20m", "4h 40m", "6h 00m"][index] ?? "3h 00m",
  topics: items,
}));

const shared = ["Downloadable lesson resources", "Hands-on guided projects", "Certificate of completion", "Lifetime course access", "Mentor support"];

export const courseCatalog: CourseDetails[] = [
  {
    slug: "full-stack", title: "Full Stack Web Development", category: "Full Stack", level: "Intermediate", instructor: "Arjun Sharma", price: "₹12,999", oldPrice: "₹19,999", hours: 120, lessonCount: 72, reviews: "1,248", image: "/course-fsd.png",
    description: "Master frontend, backend, databases, and deployment. Build real-world full-stack applications with React, Node.js, and Express.",
    outcomes: ["Build responsive interfaces with HTML, CSS, and JavaScript", "Master React and state management", "Create REST APIs with Node.js and Express", "Deploy applications to AWS and Vercel"],
    requirements: ["Basic computer skills", "No prior programming experience required", "A computer with a modern web browser"], skills: ["HTML5", "CSS3", "JavaScript ES6", "React", "Node.js", "Express", "MongoDB", "REST APIs", "Git"], includes: ["120 hours of on-demand video", "72 downloadable resources", "7 hands-on projects", ...shared],
    modules: buildModules([["Course setup and developer tools", "How the web works", "Your first web page"], ["Semantic HTML", "Forms and validation", "CSS layout fundamentals"], ["JavaScript essentials", "Responsive UI patterns", "React components and state"], ["Node.js and Express", "REST API design", "Data and authentication"], ["Build the capstone app", "Testing and deployment", "Next steps for your portfolio"]]),
  },
  {
    slug: "html-css", title: "HTML & CSS Fundamentals", category: "Web Development", level: "Beginner", instructor: "Sneha Patel", price: "₹1,999", oldPrice: "₹3,499", hours: 24, lessonCount: 32, reviews: "864", image: "/course-html-css.png",
    description: "Learn to structure and style modern websites from the ground up, then bring your designs to life with responsive layouts.",
    outcomes: ["Write clean, semantic HTML", "Style pages with reusable CSS", "Create flexible layouts with Flexbox and Grid", "Make pages responsive for mobile and desktop"],
    requirements: ["No coding experience needed", "A computer and web browser", "Curiosity and willingness to practise"], skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design", "Accessibility", "Forms", "Web Layout"], includes: ["24 hours of on-demand video", "32 downloadable resources", "5 guided website builds", ...shared],
    modules: buildModules([["Editor setup", "Your first HTML document", "Page structure"], ["Semantic HTML", "Links, images, and forms", "Accessible content"], ["CSS selectors", "Typography and color", "The box model"], ["Flexbox layouts", "CSS Grid", "Responsive breakpoints"], ["Build and publish a portfolio page", "Review and improve", "Where to go next"]]),
  },
  {
    slug: "javascript", title: "JavaScript Masterclass", category: "Programming", level: "Intermediate", instructor: "Rohan Das", price: "₹3,499", oldPrice: "₹5,499", hours: 42, lessonCount: 48, reviews: "972", image: "/course-javascript.png",
    description: "Build a confident JavaScript foundation and use modern language features to create interactive, maintainable web applications.",
    outcomes: ["Use variables, functions, and modern syntax", "Work with arrays, objects, and modules", "Handle events and update the DOM", "Write async code with promises and fetch"],
    requirements: ["Basic computer skills", "No previous JavaScript required", "A browser and code editor"], skills: ["JavaScript", "ES6+", "DOM", "Events", "Promises", "Async/Await", "Modules", "Debugging"], includes: ["42 hours of on-demand video", "48 lesson resources", "6 practical coding projects", ...shared],
    modules: buildModules([["Setup and first script", "Values and variables", "Operators and expressions"], ["Functions and scope", "Arrays and objects", "Modern JavaScript syntax"], ["DOM selection and updates", "Events and forms", "Build interactive UI"], ["JSON and fetch", "Promises and async/await", "Error handling"], ["Build a complete browser project", "Debug and refactor", "Continue your JavaScript journey"]]),
  },
  {
    slug: "python", title: "Python Programming for Beginners", category: "Programming", level: "Beginner", instructor: "Rajesh Kumar", price: "₹2,999", oldPrice: "₹4,999", hours: 36, lessonCount: 40, reviews: "1,036", image: "/course-python.png",
    description: "Start programming with Python through clear examples, short practice challenges, and useful projects you can build yourself.",
    outcomes: ["Write readable Python programs", "Use loops, functions, and collections", "Work with files and common libraries", "Build small command-line projects"],
    requirements: ["No programming experience required", "A computer for installing Python", "Time to practise each lesson"], skills: ["Python 3", "Data Types", "Functions", "Lists", "Dictionaries", "File I/O", "Modules", "Problem Solving"], includes: ["36 hours of on-demand video", "40 practice worksheets", "8 coding exercises", ...shared],
    modules: buildModules([["Install Python", "Your first program", "Values and variables"], ["Conditions and loops", "Functions", "Strings and collections"], ["Lists and dictionaries", "Files and errors", "Use Python modules"], ["Organize a Python project", "Work with useful libraries", "Write clean code"], ["Build a command-line app", "Practice and review", "Next steps with Python"]]),
  },
  {
    slug: "frontend", title: "Frontend Development", category: "Web Development", level: "Intermediate", instructor: "Priya Nair", price: "₹5,999", oldPrice: "₹8,499", hours: 58, lessonCount: 54, reviews: "738", image: "/course-frontend.png",
    description: "Design and build polished frontend experiences with modern components, responsive systems, and practical interface workflows.",
    outcomes: ["Translate designs into reusable UI components", "Build responsive layouts for every screen", "Manage frontend state and interactions", "Ship accessible, production-ready interfaces"],
    requirements: ["Familiarity with HTML and CSS", "Basic JavaScript knowledge", "A modern web browser"], skills: ["React", "Components", "Responsive UI", "CSS Grid", "State", "Accessibility", "Design Systems", "Git"], includes: ["58 hours of on-demand video", "54 design and code resources", "6 portfolio projects", ...shared],
    modules: buildModules([["Frontend workflow and tools", "Structure a project", "Design foundations"], ["Component-driven UI", "Props and composition", "Reusable patterns"], ["Responsive layout systems", "Forms and validation", "Accessibility essentials"], ["State and interactions", "Connect to APIs", "Frontend performance"], ["Build a polished product UI", "Deploy your project", "Portfolio review"]]),
  },
  {
    slug: "backend", title: "Backend Development & Databases", category: "Backend Development", level: "Advanced", instructor: "Arjun Menon", price: "₹6,499", oldPrice: "₹9,499", hours: 64, lessonCount: 58, reviews: "612", image: "/course-backend.png",
    description: "Learn how web services work behind the scenes by building APIs, connecting databases, and adding reliable authentication.",
    outcomes: ["Build APIs with Node.js and Express", "Design data models and database queries", "Add authentication and validation", "Deploy and monitor backend services"],
    requirements: ["Basic JavaScript knowledge", "Comfort using a command line", "A computer with internet access"], skills: ["Node.js", "Express", "REST API", "MongoDB", "SQL", "Authentication", "Testing", "Deployment"], includes: ["64 hours of on-demand video", "58 reference resources", "7 API and database projects", ...shared],
    modules: buildModules([["Backend foundations", "Node.js runtime", "Project configuration"], ["Express routes and middleware", "REST design", "Request validation"], ["Database models", "MongoDB and SQL concepts", "Queries and relationships"], ["Authentication and security", "Testing APIs", "Logging and errors"], ["Build and deploy a service", "Production checklists", "Further backend study"]]),
  },
  {
    slug: "data-science", title: "Data Science & Analytics", category: "Data Science", level: "Intermediate", instructor: "Ananya Rao", price: "₹6,999", oldPrice: "₹9,999", hours: 76, lessonCount: 64, reviews: "889", image: "/course-data-science.png",
    description: "Turn raw data into useful insights using Python, statistics, visualization, and a repeatable analytics workflow.",
    outcomes: ["Prepare and explore real-world datasets", "Use Python for analysis and visualization", "Understand core statistical methods", "Present findings with clear data stories"],
    requirements: ["Basic computer skills", "Introductory Python is helpful", "No prior data science experience needed"], skills: ["Python", "Pandas", "NumPy", "Statistics", "Data Cleaning", "Visualization", "SQL", "Analytics"], includes: ["76 hours of on-demand video", "64 sample datasets and notes", "8 guided analysis projects", ...shared],
    modules: buildModules([["Data science workflow", "Python analysis setup", "Ask useful questions"], ["Load and inspect data", "Clean missing values", "Transform tables with Pandas"], ["Descriptive statistics", "Compare and sample data", "Interpret uncertainty"], ["Charts and visual storytelling", "SQL for analysis", "Explore patterns"], ["Complete an analytics case study", "Share your findings", "Next steps in data science"]]),
  },
  {
    slug: "ai-ml", title: "Artificial Intelligence & Machine Learning", category: "AI & ML", level: "Advanced", instructor: "Vikram Sen", price: "₹14,999", oldPrice: "₹19,999", hours: 92, lessonCount: 78, reviews: "547", image: "/course-ai-ml.png",
    description: "Explore machine learning from core ideas to practical models, and learn how to evaluate and communicate AI solutions responsibly.",
    outcomes: ["Understand foundational machine learning concepts", "Prepare data and train useful models", "Evaluate model quality and limitations", "Build and present an applied AI project"],
    requirements: ["Basic Python programming", "High school algebra", "Interest in data and problem solving"], skills: ["Machine Learning", "Python", "Model Training", "Evaluation", "Neural Networks", "Feature Engineering", "Data Ethics", "AI Projects"], includes: ["92 hours of on-demand video", "78 model and dataset resources", "9 applied machine learning projects", ...shared],
    modules: buildModules([["AI and machine learning overview", "Prepare Python tools", "Explore training data"], ["Supervised learning", "Regression and classification", "Feature preparation"], ["Model evaluation", "Avoid overfitting", "Compare approaches"], ["Neural network foundations", "Practical model workflows", "Responsible AI basics"], ["Build an applied AI project", "Explain model results", "Further learning paths"]]),
  },
];

export function getCourse(slug: string) {
  return courseCatalog.find((course) => course.slug === slug);
}
