export const personalInfo = {
  name: "Karthika Vijay",
  tagline: "Building intelligent applications, immersive web experiences, and scalable software solutions using AI, React, and modern technologies.",
  email: "Karthikav929@gmail.com",
  roles: ["AI Engineer", "Problem Solver"],
  links: {
    github: "https://github.com/KARTHIKA-id12",
    linkedin: "https://linkedin.com/in/karthika-vijay-846499326",
    leetcode: "https://leetcode.com/u/Karthika_id12/",
    codechef: "https://www.codechef.com/users/kgisl_23aia46",
  },
};

export const stats = [
  { value: "400+", label: "LeetCode Problems", icon: "Code" },
  { value: "1000+", label: "CodeChef Problems", icon: "Trophy" },
  { value: "200+", label: "Day Streak", icon: "Flame" },
  { value: "2", label: "Internships", icon: "Briefcase" },
  { value: "2x", label: "Academic Topper", icon: "Star" },
];

export const about = `I am an Artificial Intelligence & Data Science undergraduate passionate about building impactful software that combines intelligent systems with modern user experiences. My interests span AI/ML, full stack development, computer vision, NLP, and scalable backend engineering. I enjoy transforming complex ideas into real-world applications — from LLM-powered chatbots and predictive analytics systems to interactive web platforms and automation tools.

I have hands-on experience developing end-to-end AI solutions involving machine learning, deep learning, computer vision, and RESTful backend services using Flask. Alongside AI, I actively explore modern frontend technologies like React.js, JavaScript, and Tailwind CSS to create visually engaging and interactive interfaces.`;

export const skills = [
  {
    category: "Programming Languages",
    icon: "Terminal",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/30",
    items: ["Python", "Java", "C"],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/30",
    items: ["Flask", "REST APIs", "API Integration", "MySQL"],
  },
  {
    category: "AI / ML",
    icon: "Brain",
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/30",
    items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Transformers", "LLMs", "Keras"],
  },
  {
    category: "Cloud Services",
    icon: "Cloud",
    color: "from-sky-500 to-blue-600",
    glow: "shadow-sky-500/30",
    items: ["AWS VPC", "AWS EC2", "AWS S3", "Snowflake Data Pipeline Design"],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/30",
    items: ["Git", "GitHub", "Docker", "Jenkins"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Smart Vehicle Service & Predictive Maintenance System",
    description: "An AI-powered smart vehicle maintenance platform designed to monitor vehicle health, predict service requirements, and streamline customer-service center interactions through intelligent automation and real-time analytics.",
    tech: ["Python", "Flask", "Machine Learning", "REST APIs"],
    gradient: "from-violet-600 via-purple-600 to-blue-600",
    category: "AI / ML",
    featured: true,
    image: "/images/project1.png",
  },

  {
    id: 3,
    title: "Content Reader Chatbot",
    description: "A smart document-based chatbot capable of understanding and answering queries from PDFs and documents using advanced Large Language Models and NLP pipelines.",
    tech: ["LLaMA", "Transformers", "Flask", "NLP"],
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
    category: "LLM",
    featured: true,
    image: "/images/project2.png",
  },
  {
    id: 4,
    title: "Gesture Cube – Touchless Interaction System",
    description: "A computer vision-based interactive system enabling touchless gesture control using hand tracking and motion recognition.",
    tech: ["OpenCV", "MediaPipe", "Computer Vision"],
    gradient: "from-pink-600 via-rose-600 to-red-600",
    category: "Computer Vision",
    image: "/images/project3.png",
  },
  {
    id: 5,
    title: "Real-Time Vehicle Tracking System",
    description: "YOLO-based multi-object vehicle tracking and detection system with real-time performance and high accuracy detection.",
    tech: ["YOLO", "OpenCV", "Deep Learning"],
    gradient: "from-amber-600 via-orange-600 to-yellow-600",
    category: "Computer Vision",
    image: "/images/project4.png",
  },
  {
    id: 6,
    title: "Cardiovascular Disease Prediction System",
    description: "IoT-integrated healthcare monitoring and cardiovascular risk prediction system using machine learning algorithms.",
    tech: ["ML", "IoT", "Flask"],
    gradient: "from-red-600 via-rose-600 to-pink-600",
    category: "Healthcare AI",
    image: "/images/project5.png",
  },
  {
    id: 7,
    title: "AI Career Guidance Platform",
    description: "AI-driven career recommendation and ATS scoring platform that intelligently matches candidates with career paths.",
    tech: ["ML", "Recommendation Systems", "Flask"],
    gradient: "from-blue-600 via-indigo-600 to-violet-600",
    category: "AI / ML",
    image: "/images/project6.png",
  },
  {
    id: 8,
    title: "AI Voice Generation & Cloning System",
    description: "Deep learning-based voice cloning application with optimized TTS pipeline for high-quality voice synthesis.",
    tech: ["Deep Learning", "TTS", "NLP"],
    gradient: "from-purple-600 via-violet-600 to-indigo-600",
    category: "Deep Learning",
    image: "/images/project7.png",
  },
  {
    id: 9,
    title: "Plant Disease Prediction System",
    description: "Deep learning-based plant disease classification system using ResNet architecture for accurate disease identification.",
    tech: ["ResNet", "OpenCV"],
    gradient: "from-green-600 via-emerald-600 to-teal-600",
    category: "Computer Vision",
    image: "https://loremflickr.com/800/600/plant,disease?lock=9",
  },
];

export const achievements = [
  { icon: "GraduationCap", title: "Academic Topper", desc: "Two Consecutive Years", color: "from-amber-400 to-yellow-500" },
  { icon: "Code2", title: "LeetCode Badges", desc: "5 Badges Earned", color: "from-orange-400 to-amber-500" },
  { icon: "Medal", title: "CodeChef Certificates", desc: "5 Certificates Earned", color: "from-cyan-400 to-blue-500" },
  { icon: "Zap", title: "400+ Problems", desc: "LeetCode Solved", color: "from-violet-400 to-purple-500" },
  { icon: "TrendingUp", title: "1000+ Problems", desc: "CodeChef Solved", color: "from-emerald-400 to-teal-500" },
  { icon: "Flame", title: "200+ Day Streak", desc: "LeetCode Streak", color: "from-rose-400 to-pink-500" },
];

export const certifications = [
  { title: "Machine Learning in Python", org: "Coursera", color: "from-orange-500 to-amber-500" },
  { title: "Java (Basic)", org: "HackerRank", color: "from-emerald-500 to-green-500" },
  { title: "AI Foundations", org: "IBM", color: "from-blue-500 to-indigo-500" },
  { title: "Java Problem Solving", org: "CodeChef", color: "from-amber-500 to-orange-500" },
  { title: "Python Problem Solving", org: "CodeChef", color: "from-blue-400 to-cyan-500" },
  { title: "Convolutional Neural Networks", org: "Coursera", color: "from-blue-400 to-cyan-500" },
  { title: "Java Course - Mastering the Fundamentals", org: "Scaler", color: "from-violet-500 to-purple-500" },
  { title: "AI for Business Professionals", org: "HP LIFE", color: "from-cyan-500 to-blue-500" },
  { title: "Python Programming", org: "HackerRank", color: "from-pink-500 to-rose-500" },
];

export const experience = [
  {
    title: "AI & ML Intern",
    company: "VDART",
    period: "June 2025 – July 2025",
    type: "Internship",
    color: "from-violet-500 to-purple-600",
    responsibilities: [
      "Developed predictive maintenance ML models for real-world datasets",
      "Performed feature engineering to improve model accuracy and performance",
      "Built Flask backend APIs for ML model deployment and integration",
      "Worked with real-world industrial datasets for training and evaluation",
      "Collaborated on end-to-end AI solution development and deployment",
    ],
  },
];

export const codingProfiles = [
  {
    name: "GitHub",
    handle: "@KARTHIKA-id12",
    url: "https://github.com/KARTHIKA-id12",
    icon: "Github",
    gradient: "from-gray-700 to-gray-900",
    glow: "shadow-gray-500/30",
    desc: "Open source contributions & project repos",
  },
  {
    name: "LinkedIn",
    handle: "karthika-vijay",
    url: "https://linkedin.com/in/karthika-vijay-846499326",
    icon: "Linkedin",
    gradient: "from-blue-600 to-blue-800",
    glow: "shadow-blue-500/30",
    desc: "Professional network & career milestones",
  },
  {
    name: "LeetCode",
    handle: "Karthika_id12",
    url: "https://leetcode.com/u/Karthika_id12/",
    icon: "Code2",
    gradient: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/30",
    desc: "400+ problems solved • 200+ day streak",
  },
  {
    name: "CodeChef",
    handle: "kgisl_23aia46",
    url: "https://www.codechef.com/users/kgisl_23aia46",
    icon: "ChefHat",
    gradient: "from-rose-600 to-pink-700",
    glow: "shadow-rose-500/30",
    desc: "1000+ problems solved • 3 badges",
  },
];
