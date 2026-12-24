// All of the portfolio's wording and links live here, so details can be updated in one place.
// Leave a link as "" until the real one is known: the site hides or disables it instead of
// pointing somewhere made up.

import portraitUrl from "@/components/portfolio/photourl.jpg";

export const profile = {
  name: "Divya Lakshmi Penuboyina",
  initials: "DP",
  title: "AI Engineer | Machine Learning | Deep Learning",
  intro:
    "I'm an aspiring AI Engineer with a background in Electronics and Communication Engineering, passionate about building intelligent applications and exploring Artificial Intelligence, Machine Learning and Deep Learning.",
  email: "divyalakshmipenuboyina@gmail.com",
  photoUrl: portraitUrl,
  resumeUrl: "/downloads/Divya_Lakshmi_Penuboyina_Resume.pdf",
  resumeFileName: "Divya_Lakshmi_Penuboyina_Resume.pdf",
};

export type SocialKey = "github" | "linkedin" | "twitter" | "substack" | "medium" | "instagram" | "quora" | "reddit";

// Links without a username are the sites' home pages, as supplied by the owner for now; replace
// each with the full profile address when it is known.
export const socials: { key: SocialKey; label: string; url: string }[] = [
  { key: "github", label: "GitHub", url: "https://github.com/" },
  {
    key: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/divyalakshmi-penuboyina-1b4225341/",
  },
  { key: "twitter", label: "X (Twitter)", url: "https://x.com/penuboyina1043" },
  { key: "substack", label: "Substack", url: "https://substack.com/" },
  { key: "medium", label: "Medium", url: "https://medium.com/" },
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
  { key: "quora", label: "Quora", url: "https://www.quora.com/" },
  { key: "reddit", label: "Reddit", url: "https://www.reddit.com/" },
];

export const about = {
  paragraphs: [
    "I'm an Electronics and Communication Engineering graduate with a strong focus on Artificial Intelligence, Python development, Machine Learning and Deep Learning.",
    "I have foundational knowledge of Python, Object-Oriented Programming, SQL, machine learning algorithms, neural networks and transformer architectures, and I learn by putting concepts into practice in Google Colab.",
    "I enjoy building intelligent applications and solving real-world problems, and I keep expanding what I know about emerging AI technologies. My goal is to grow into a skilled AI Engineer.",
  ],
  highlights: [
    {
      label: "Background",
      text: "B.Tech in Electronics and Communication Engineering",
    },
    {
      label: "Interests",
      text: "Artificial Intelligence and emerging technologies",
    },
    {
      label: "Currently learning",
      text: "Python, SQL, Machine Learning and Deep Learning",
    },
    {
      label: "What I like building",
      text: "Practical AI applications that solve real problems",
    },
    {
      label: "Career goal",
      text: "To become a skilled AI Engineer",
    },
  ],
};

export type SkillIcon = "code" | "ml" | "data" | "dl" | "genai" | "tools";

export const skillGroups: { title: string; icon: SkillIcon; skills: string[] }[] = [
  { title: "Programming Languages", icon: "code", skills: ["Python", "SQL"] },
  {
    title: "Machine Learning",
    icon: "ml",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression",
      "Classification",
      "Clustering",
      "Decision Trees",
      "Random Forest",
      "KNN",
      "SVM",
      "Scikit-learn",
    ],
  },
  {
    title: "Data Analysis",
    icon: "data",
    skills: [
      "NumPy",
      "Pandas",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Data Visualization",
    ],
  },
  {
    title: "Deep Learning",
    icon: "dl",
    skills: [
      "Neural Networks",
      "CNN",
      "RNN",
      "LSTM",
      "GANs",
      "Transformers",
      "Attention Mechanisms",
      "PyTorch / TensorFlow",
    ],
  },
  { title: "Tools and Platforms", icon: "tools", skills: ["Git", "GitHub", "VS Code", "Google Colab"] },
];

export type ProjectArt = "vision" | "prediction" | "clustering";

export const projects: {
  title: string;
  art: ProjectArt;
  placeholder: boolean;
  context: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  demoUrl: string;
}[] = [
  {
    title: "Fire and Smoke Detection System",
    art: "vision",
    placeholder: false,
    context: "College team project",
    description:
      "A system that identifies potential fire hazards by detecting fire and smoke early, to improve safety and reduce potential damage.",
    technologies: [
      "ESP32 / Arduino Uno",
      "MQ-2 Smoke Sensor",
      "IR Flame Sensor",
      "DHT11 Temperature Sensor",
      "Buzzer",
      "LED",
    ],
    features: [
      "Detects fire and smoke to flag potential hazards",
      "Focused on early detection to improve safety",
      "Worked on system design, implementation and project documentation",
    ],
    githubUrl: "",
    demoUrl: "",
  },
  {
    title: "Clustering – Machine Learning",
    art: "clustering",
    placeholder: false,
    context: "Machine Learning",
    description:
      "Implemented a clustering model to group similar data points based on patterns and similarities in the dataset.",
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
    features: [
      "Performed data preprocessing, exploratory data analysis (EDA), and feature scaling.",
      "Applied the K-Means clustering algorithm to identify meaningful clusters.",
      "Used the Elbow Method to determine the optimal number of clusters.",
      "Visualized cluster distributions and analyzed the grouping results using Python libraries.",
    ],
    githubUrl: "",
    demoUrl: "",
  },
  {
    title: "Machine Learning Prediction System",
    art: "prediction",
    placeholder: false,
    context: "Machine Learning",
    description:
      "Developed a machine learning system to analyze data and generate predictions based on input features.",
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    features: [
      "Performed data preprocessing, cleaning, and exploratory data analysis (EDA).",
      "Implemented machine learning algorithms using Python and Scikit-learn.",
      "Trained and tested models to evaluate prediction performance.",
      "Visualized results to understand model performance and accuracy.",
    ],
    githubUrl: "",
    demoUrl: "",
  },
];

export const experience: {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}[] = [
  {
    role: "AI Engineer Intern",
    company: "Ticker Academy",
    duration: "September 2026 – Present",
    responsibilities: [
      "Developed Python-based applications by applying Object-Oriented Programming concepts and software development fundamentals.",
      "Implemented Machine Learning algorithms, including Linear Regression, Logistic Regression, Decision Trees, Random Forest and Support Vector Machines.",
      "Performed data preprocessing, exploratory data analysis, feature engineering and model evaluation using Python libraries.",
      "Explored Deep Learning architectures, including Artificial Neural Networks, CNN, RNN, LSTM and Transformer models.",
    ],
    technologies: ["Python", "OOP", "Machine Learning", "Data Analysis", "Deep Learning"],
  },
];

export const education: {
  degree: string;
  field: string;
  school: string;
  years: string;
  result: string;
}[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Communication Engineering",
    school: "Eluru College of Engineering and Technology",
    years: "2022 – 2026",
    result: "CGPA 7.9",
  },
  {
    degree: "Intermediate",
    field: "",
    school: "NRI Junior College, Eluru",
    years: "2019 – 2021",
    result: "76%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "",
    school: "ZPBH High School, Duddukuru",
    years: "2018 – 2019",
    result: "85%",
  },
];

export const certifications: {
  title: string;
  issuer: string;
  date: string;
  kind: string;
  description: string;
  imageUrl: string;
}[] = [
  {
    title: "Blue Prism Intelligent Automation",
    issuer: "EduSkills",
    date: "2024",
    kind: "Technical certification",
    description: "RPA workflow design and process automation.",
    imageUrl: "",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

/** True when a link points at a specific profile rather than a site's home page. */
export function isProfileLink(url: string): boolean {
  try {
    return new URL(url).pathname.replace(/\/+$/, "") !== "";
  } catch {
    return false;
  }
}
