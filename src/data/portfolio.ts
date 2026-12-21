export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
  thumbnail: string;
  images?: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  about: string;
  profileImage: string;
  blogUrl?: string;
  social: SocialLink[];
  skills: {
    ai: string[];
    apis: string[];
    data: string[];
    tools: string[];
  };
  experience: Experience[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  name: "Jonathan Duggan",
  role: "Senior Software Engineer",
  about:
    "Experienced Senior Software Engineer specializing in Python, AI, APIs, computer vision and automation. I turn business and product requirements into reliable technical solutions across LLM workflows, contract analysis, object detection, database processing and AI-supported learning.",
  profileImage: "/images/profile.webp",
  social: [
    {
      platform: "GitHub",
      url: "https://github.com/king3799",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/jonathan-duggan-7b53ba336",
      icon: "Linkedin",
    },
    {
      platform: "Email",
      url: "mailto:cityboyinc@gmail.com",
      icon: "Mail",
    },
  ],
  skills: {
    ai: [
      "Python",
      "Large Language Models",
      "Machine Learning",
      "Computer Vision",
      "YOLO",
      "Model Evaluation",
      "Dataset Preparation",
    ],
    apis: [
      "OpenAI API",
      "REST APIs",
      "API Integration",
      "Workflow Automation",
      "LLM Workflows",
      "Backend Development",
    ],
    data: [
      "SQL",
      "Database Management",
      "Data Modeling",
      "Data Transformation",
      "Data Analysis",
      "Structured & Unstructured Data",
      "TypeScript",
    ],
    tools: [
      "Git",
      "Technical Documentation",
      "Product Testing",
      "Beta Testing",
      "Cross-Functional Collaboration",
      "Security Awareness",
    ],
  },
  experience: [
    {
      company: "PaySauce",
      role: "Senior Software Engineer",
      period: "01/2021 - 02/2025",
      description: [
        "Partnered with product and engineering teams to convert business needs into technical requirements and practical data and automation solutions.",
        "Built Python and database capabilities to investigate, process, manipulate and analyze product, customer, market and internal data.",
        "Led Tome Block, using the OpenAI API to analyze contracts and automate data-led processes.",
        "Designed and assessed YOLO computer vision models, including data curation, model evaluation and performance analysis.",
        "Built analytics and assessment tools for data integrity, KPI tracking and process improvement.",
        "Managed technical direction, product insight and testing while facilitating cross-functional delivery.",
      ],
    },
    {
      company: "AWLabs",
      role: "AI Engineer",
      period: "06/2017 - 12/2020",
      description: [
        "Designed and implemented an AI-supported Python learning tool that structures information and generates educational content.",
        "Built analytical processes for structured and unstructured market data.",
        "Analyzed market, trend, risk and project data and produced clear, actionable conclusions.",
        "Created standardized analytical and educational content for digital asset markets, analysis and risk.",
        "Supported an online community of more than 700 traders and improved tools using community feedback.",
        "Facilitated monthly real-time market analysis and ongoing technical and educational exchanges.",
      ],
    },
    {
      company: "Sault Digital",
      role: "Data Analyst",
      period: "12/2012 - 05/2017",
      description: [
        "Developed systems to assess property purchase, refurbishment and resale opportunities.",
        "Produced financial models and budgets covering potential profit, costs and performance.",
        "Collected and analyzed project costs, schedules, subcontractor information and performance variance.",
        "Led teams spanning subcontractors, suppliers, agents, surveyors and local authority bodies.",
        "Managed multiple projects through planning, analysis, decision-making and risk management.",
      ],
    },
    {
      company: "Sentia",
      role: "Software Engineer",
      period: "11/2009 - 08/2012",
      description: [
        "Managed and delivered multi-million-dollar building projects across Sydney and Melbourne.",
        "Used planning, labour, materials and performance data to identify issues and recommend remedial actions.",
        "Implemented project monitoring and reporting processes for expenditure, invoicing and delivery.",
        "Facilitated communication and problem-solving across owners, contractors, suppliers and management.",
        "Directed teams of up to 30 people and improved planning and workflow procedures.",
      ],
    },
  ],
  projects: [
    {
      title: "KayakPro – iOS Connected Fitness App",
      description:
        "Developed an iOS fitness app that connects to KayakPro indoor rowing and kayaking machines via Bluetooth. Implemented real-time workout tracking, custom training modes, workout history synchronization, FIT file exports, and HD coaching videos to deliver an engaging training experience.",
      techStack: ["Swift", "iOS Development", "Core Bluetooth", "Bluetooth LE", "Real-Time Data Processing", "FIT File Export", "API Integration"],
      link: "https://apps.apple.com/us/app/kayakpro/id6777166653",
      thumbnail: "/images/projects/kayak-ios.jpg",
      images: [
        "/images/projects/kayak1.webp",
        "/images/projects/kayak2.webp",
        "/images/projects/kayak3.webp",
      ],
    },
    {
      title: "KayakPro – Android Connected Fitness App",
      description:
        "Built the Android version of KayakPro, enabling athletes to connect their indoor kayaking machines and monitor workout performance in real time. Developed Bluetooth connectivity, live performance metrics, customizable training modes, automatic workout history, FIT file exports, and integrated coaching videos.",
      techStack: ["Kotlin", "Java", "Android Development", "Bluetooth LE", "Real-Time Data Processing", "FIT File Export", "Android SDK"],
      link: "https://play.google.com/store/apps/details?id=com.kayakpro.erg",
      thumbnail: "/images/projects/kayak-android.jpg",
      images: [
        "/images/projects/kayak4.webp",
        "/images/projects/kayak5.webp",
        "/images/projects/kayak6.webp",
      ],
    },
    {
      title: "SuperMerch",
      description:
        "Designed and developed an e-commerce platform for custom-branded merchandise, corporate gifts, and promotional apparel. Implemented product discovery, bulk pricing, custom branding workflows, and optimized catalog performance to simplify ordering for Australian businesses.",
      techStack: ["E-Commerce", "Web Platform", "Product Catalog", "Digital Commerce"],
      link: "https://www.supermerch.com.au/",
      thumbnail: "/images/projects/supermerch.jpg",
      images: [
        "/images/projects/super_market_au1.png",
        "/images/projects/super_market_au2.png",
      ],
    },
    {
      title: "Tome Block",
      description:
        "An OpenAI-powered contract workflow that analyzes agreements, derives actionable insights and automates data-led document processes.",
      techStack: ["Python", "OpenAI API", "LLMs", "Workflow Automation"],
      thumbnail: "/images/projects/tome-block.svg",
    },
    {
      title: "YOLO Computer Vision",
      description:
        "A computer vision pipeline for object detection, covering dataset curation, YOLO model assessment and performance analysis.",
      techStack: ["Python", "YOLO", "Computer Vision", "Data Evaluation"],
      thumbnail: "/images/projects/yolo-vision.svg",
    },
    {
      title: "AI Learning Tool",
      description:
        "An AI-supported Python learning system that analyzes information, structures educational content and responds to learner queries.",
      techStack: ["Python", "AI", "NLP", "Automation"],
      thumbnail: "/images/projects/ai-learning.svg",
    },
    // {
    //   title: "Property Investment Analytics",
    //   description:
    //     "A data-led workflow for assessing property acquisition, refurbishment costs, projected revenue, risks and investment performance.",
    //   techStack: ["Python", "SQL", "Financial Modeling", "Data Analysis"],
    //   thumbnail: "/images/projects/property-analytics.svg",
    // },
    
  ],
};
