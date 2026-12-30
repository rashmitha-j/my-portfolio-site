
export const profile = {
  name: "Rashmitha J",
  initials: "RJ",
  tagline: "Software Engineer | Full-Stack Developer | Building impactful applications",
  photo: "/me.jpg",
  resume: "/Rashmitha_J_Resume.pdf",
};

export const contact = {
  email: "rashmithajagadish1@gmail.com",
  phone: "+91 9066747351",
  phoneHref: "tel:+919066747351",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rashmitha-j-987765332" },
    { label: "GitHub", url: "https://github.com/rashmitha-j" },
    { label: "LeetCode", url: "https://leetcode.com/u/codewith_14/" },
    { label: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/rashmithajtkzn" },
  ],
};

export const projects = [
  {
    slug: "shopease",
    name: "ShopEase",
    image: "/shopease.jpg",
    description:
      "Full-stack MERN e-commerce platform featuring product discovery, secure authentication, shopping cart, checkout, order management and an AI-powered shopping assistant.",
    summary:
      "A complete online shopping experience with AI-powered product discovery and secure payments.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Razorpay", "JWT"],
    github: "https://github.com/rashmitha-j/shopease",
    demo: "https://shopease-three-mu.vercel.app",
    overview: [
      "ShopEase is a full-stack e-commerce application built using the MERN stack. It provides a complete shopping experience, from browsing products and managing a cart to completing purchases and tracking orders.",
      "The platform integrates secure authentication, Razorpay payments, cash on delivery and an AI shopping assistant to help users discover suitable products.",
    ],
    features: [
      "User registration, login and JWT-based authentication.",
      "Product browsing and product discovery.",
      "Shopping cart and checkout functionality.",
      "Razorpay online payments and cash on delivery.",
      "Order placement and order history.",
      "AI-powered shopping assistant.",
      "REST API integration between frontend and backend.",
    ],
    stack: [
      "React 19", "Vite", "Tailwind CSS", "Node.js", "Express.js",
      "MongoDB", "Mongoose", "JWT", "Razorpay",
    ],
    challenges: [
      {
        title: "Secure authentication",
        detail: "Implemented JWT-based authentication to protect user-specific functionality and API routes.",
      },
      {
        title: "Payment integration",
        detail: "Integrated Razorpay checkout alongside cash on delivery to support different payment methods.",
      },
      {
        title: "Full-stack integration",
        detail: "Connected the React frontend with Express APIs and MongoDB to manage products, carts and orders.",
      },
    ],
  },

  {
    slug: "greencart",
    name: "GreenCart",
    image: "/greencart.jpg",
    description:
      "Full-stack grocery shopping platform with product browsing, cart management, order processing and Stripe payment integration.",
    summary:
      "A convenient online grocery shopping platform with secure checkout and order management.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Stripe"],
    github: "https://github.com/rashmitha-j/greencart",
    demo: "https://greencart-sand.vercel.app",
    overview: [
      "GreenCart is a full-stack grocery shopping application developed using the MERN stack. It allows users to explore grocery products, add items to their shopping cart and place orders online.",
      "The application integrates Stripe for online payments and provides backend APIs for managing products and orders.",
    ],
    features: [
      "Grocery product browsing.",
      "Shopping cart management.",
      "Order placement and management.",
      "Stripe payment integration.",
      "MongoDB database integration.",
      "RESTful backend APIs.",
      "Cloud-based deployment.",
    ],
    stack: [
      "React", "Vite", "Tailwind CSS", "Node.js", "Express.js",
      "MongoDB Atlas", "Stripe", "Cloudinary", "JWT", "Render", "Vercel",
    ],
    challenges: [
      {
        title: "Payment integration",
        detail: "Integrated Stripe checkout and webhook handling to support online grocery purchases.",
      },
      {
        title: "Backend development",
        detail: "Developed backend APIs using Express.js and MongoDB to manage application data and orders.",
      },
      {
        title: "Deployment",
        detail: "Deployed the frontend and backend using Vercel and Render.",
      },
    ],
  },

  {
    slug: "winteraid",
    name: "WinterAid",
    image: "/winteraid.jpg",
    description:
      "AWS-powered winter donation platform connecting donors with people who need blankets, jackets, sweaters, gloves and other winter essentials.",
    summary:
      "A donation platform designed to share warmth through technology and cloud-based image storage.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "AWS S3"],
    github: "https://github.com/rashmitha-j/WinterAid",
    demo: "https://winter-aid.vercel.app",
    overview: [
      "WinterAid is a web-based winter donation platform developed to make donating essential winter clothing easier. Donors can submit information about available items, quantities and locations.",
      "The application uses MongoDB Atlas to store donation information and Amazon S3 to store uploaded donation images.",
    ],
    features: [
      "Donation listing and browsing.",
      "Support for blankets, jackets, sweaters, gloves and woollen socks.",
      "Donation quantity and location information.",
      "Donation image uploads.",
      "AWS S3 cloud image storage.",
      "MongoDB Atlas database integration.",
      "Responsive React frontend.",
    ],
    stack: [
      "React", "Vite", "Node.js", "Express.js", "MongoDB Atlas",
      "AWS S3", "AWS SDK", "Multer", "Vercel", "Render",
    ],
    challenges: [
      {
        title: "Cloud image storage",
        detail: "Integrated Amazon S3 to securely store uploaded donation images using cloud storage and signed URLs.",
      },
      {
        title: "Donation management",
        detail: "Designed backend APIs and MongoDB schemas to manage donation details, quantities, locations and statuses.",
      },
      {
        title: "Cloud deployment",
        detail: "Deployed the frontend and backend separately using Vercel and Render.",
      },
    ],
  },

  {
    slug: "dual-factor-authentication",
    name: "Dual-Factor Authentication",
    image: "/dual-auth.jpg",
    description:
      "A biometric authentication system combining password verification, face recognition and eye-blink liveness detection.",
    summary:
      "An additional layer of security using facial recognition and liveness verification.",
    tags: ["Python", "Face Recognition", "OpenCV", "YuNet", "SFace"],
    github: "https://github.com/rashmitha-j/dual-factor-authentication",
    overview: [
      "Dual-Factor Authentication is a security-focused project that combines traditional password verification with facial recognition.",
      "It also incorporates eye-blink liveness detection to help distinguish a live user from a static photograph during authentication.",
    ],
    features: [
      "Password-based authentication.",
      "Facial recognition using YuNet and SFace.",
      "Eye-blink liveness detection.",
      "Additional biometric verification.",
      "Database testing and authentication checks.",
    ],
    stack: [
      "Python", "OpenCV", "YuNet", "SFace", "Face Recognition", "Computer Vision",
    ],
    challenges: [
      {
        title: "Facial verification",
        detail: "Integrated face detection and recognition to add biometric verification to the authentication process.",
      },
      {
        title: "Liveness detection",
        detail: "Implemented eye-blink detection to help prevent authentication using static photographs.",
      },
      {
        title: "Testing",
        detail: "Validated database authentication and liveness detection with automated tests.",
      },
    ],
  },

  {
    slug: "nexora-ai",
    name: "Nexora AI",
    image: "/nexora.jpg",
    description:
      "AI-powered web application focused on delivering intelligent functionality through a modern web interface.",
    summary:
      "An AI-focused application demonstrating the integration of artificial intelligence into a web project.",
    tags: ["AI", "Web Development", "Full-Stack Development"],
    github: "https://github.com/rashmitha-j/Nexora-AI",
    demo: "https://nexora-ai-jcdz.onrender.com",
    overview: [
      "Nexora AI is an AI-focused web application developed to explore the integration of intelligent functionality into a web-based experience.",
      "The project demonstrates the development and deployment of an AI-oriented application.",
    ],
    features: [
      "AI-focused web application.",
      "Interactive web interface.",
      "Deployed application accessible through a live URL.",
    ],
    stack: [
      "Web Development", "Artificial Intelligence",
    ],
    challenges: [
      {
        title: "AI application development",
        detail: "Worked on developing a web application centered around AI-powered functionality.",
      },
      {
        title: "Deployment",
        detail: "Published the application online to make it accessible through a live deployment.",
      },
    ],
  },

  {
    slug: "documind-ai",
    name: "DocuMind AI",
    image: "/documind.png",
    description:
      "AI-powered PDF question-answering application that lets users upload documents, ask questions and receive answers with relevant citations.",
    summary:
      "A document intelligence application that uses retrieval-augmented generation to answer questions from PDFs.",
    tags: ["Next.js", "TypeScript", "Python", "FastAPI", "Gemini", "RAG"],
    github: "https://github.com/rashmitha-j/DocuMind-AI",
    demo: "https://docu-mind-ai-delta.vercel.app/",
    overview: [
      "DocuMind AI is a private PDF question-answering application designed to help users understand documents through natural-language questions.",
      "Users can upload PDF documents, ask questions about their content and receive AI-generated answers with relevant citations.",
    ],
    features: [
      "PDF document upload.",
      "Natural-language questions about uploaded documents.",
      "AI-generated answers grounded in document content.",
      "Relevant citations in generated answers.",
      "Retrieval-augmented generation workflow.",
      "User authentication and document isolation.",
    ],
    stack: [
      "Next.js", "TypeScript", "Python", "FastAPI",
      "PostgreSQL", "Google Gemini", "LlamaIndex", "RAG",
    ],
    challenges: [
      {
        title: "Document processing",
        detail: "Worked with PDF parsing and document content processing to make uploaded information searchable.",
      },
      {
        title: "Retrieval-augmented generation",
        detail: "Designed a retrieval-based workflow to ground AI answers in the uploaded document content.",
      },
      {
        title: "Private document access",
        detail: "Focused on authentication and user isolation for private document interactions.",
      },
    ],
  },
];

export const about = {
  paragraphs: [
    "Hello! I'm Rashmitha J, an Information Science and Engineering student at Don Bosco Institute of Technology, Bengaluru. I'm passionate about software engineering, problem-solving and building practical applications that solve real-world problems.",
    "I have hands-on experience developing full-stack applications using React, Node.js, Express.js and MongoDB, along with experience in cloud technologies such as AWS. I enjoy working across the development lifecycle, from designing features and building APIs to integrating databases and deploying applications.",
    "I actively practice Data Structures and Algorithms using C++ and continuously strengthen my understanding of computer science fundamentals. My goal is to grow as a software engineer and contribute to building reliable, scalable and impactful products.",
  ],
  facts: [
    {
      label: "Education",
      value: "B.E. Information Science & Engineering",
      detail: "2024 – 2028 · Don Bosco Institute of Technology",
    },
    {
      label: "CGPA",
      value: "9.02",
      detail: "Academic performance",
    },
    {
      label: "Focus",
      value: "Software Engineering",
      detail: "Full-Stack Development · DSA · Cloud",
    },
  ],
};

export const skills = [
  {
    group: "Frontend",
    items: [
      "HTML", "CSS", "JavaScript", "React.js", "Vite", "Tailwind CSS",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js", "Express.js", "REST APIs", "JWT Authentication",
    ],
  },
  {
    group: "Languages",
    items: [
      "C++", "Java", "Python", "JavaScript", "SQL",
    ],
  },
  {
    group: "Databases",
    items: [
      "MongoDB", "MongoDB Atlas", "MySQL", "PostgreSQL",
    ],
  },
  {
    group: "Cloud & Tools",
    items: [
      "AWS S3", "Git", "GitHub", "Vercel", "Render", "Postman",
    ],
  },
  {
    group: "Computer Science",
    items: [
      "Data Structures & Algorithms",
      "OOPS",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const achievements = [
  {
    stat: "300+",
    title: "LeetCode Problems",
    detail:
      "Solved 300+ problems to strengthen data structures, algorithms and problem-solving skills.",
  },
  {
    stat: "SIH 2026",
    title: "Smart India Hackathon",
    detail: "Participated as a Frontend Developer.",
  },
  {
    stat: "GSSoC 2026",
    title: "Open Source",
    detail:
      "Open-source contribution experience through GirlScript Summer of Code.",
  },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
