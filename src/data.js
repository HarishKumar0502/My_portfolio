// All portfolio content lives here — sourced from the resume (assets/Harish_Kumar_Resume.pdf)
// and github.com/HarishKumar0502. Edit this file to update the site.

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Harish Kumar R',
  short: 'HK',
  role: 'AI Engineer',
  location: 'Tamil Nadu, India',
  timezone: 'Asia/Kolkata',
  email: 'harishkumar522004@gmail.com',
  phone: '+91 7904958584',
  github: 'https://github.com/HarishKumar0502',
  githubUser: 'HarishKumar0502',
  linkedin: 'https://www.linkedin.com/in/harish-kumar-r-719076297/',
  resume: `${base}assets/Harish_Kumar_Resume.pdf`,
  photo: `${base}assets/profile.jpg`,
  current: { title: 'AI System Engineer Intern', company: 'Hanodale Solutions' },
}

export const experience = [
  {
    role: 'AI System Engineer Intern',
    company: 'Hanodale Solutions Pvt. Ltd.',
    period: 'Aug 2026 — Present',
    meta: 'Remote',
    current: true,
    points: [
      'Developing AI skills through hands-on training and live projects.',
      'Applying AI concepts to practical project tasks and real-world problems.',
      'Working with the team on AI system engineering projects.',
      'Gaining practical experience in software development and AI technologies.',
    ],
    tags: ['AI Systems', 'Python', 'Software Development'],
  },
  {
    role: 'AI Engineer Intern',
    company: 'Global Tech Professionals',
    period: 'Jun 2026 — Present',
    meta: 'United Kingdom · Remote',
    current: true,
    points: [
      'Develop AI and computer vision solutions for client projects with Python, OpenCV and deep learning.',
      'Build, train and optimise YOLO-based object detection models for real-world image analysis.',
      'Collect, annotate and preprocess datasets — augmentation and class balancing to lift model performance.',
      'Ship models with a remote engineering team, following software development best practices.',
    ],
    tags: ['YOLO', 'OpenCV', 'PyTorch', 'Data Pipelines'],
  },
  {
    role: 'Freelance AI / Computer Vision Engineer',
    company: 'Self-Employed',
    period: 'Jan 2026 — Mar 2026',
    meta: 'Remote',
    points: [
      'Designed computer vision solutions for client use cases using deep learning and image processing.',
      'Built and trained custom YOLO object detection models for symbol and pattern recognition.',
      'Owned data collection, annotation, preprocessing and dataset balancing to improve accuracy.',
    ],
    tags: ['YOLOv8', 'Annotation', 'Image Processing'],
  },
]

// category: vision | genai | ml | web
export const projects = [
  {
    title: 'WoundCare-AI',
    tagline: 'Intelligent wound assessment & monitoring',
    category: 'vision',
    period: 'Mar 2026 — Present',
    role: 'Backend & AI Engineer · Group project',
    desc: 'YOLOv8 wound detection & segmentation plus an EfficientNet classifier, served as AI inference microservices over FastAPI and RabbitMQ on a Dockerised PostgreSQL platform.',
    stack: ['YOLOv8', 'EfficientNet', 'FastAPI', 'RabbitMQ', 'PostgreSQL', 'Docker', 'Flutter'],
    featured: true,
  },
  {
    title: 'YouTube AI Tutor',
    tagline: 'RAG over any YouTube video',
    category: 'genai',
    period: 'Jul 2026 — Present',
    desc: 'Paste a YouTube URL, ask questions. Transcript extraction → HuggingFace embeddings → FAISS semantic search → Groq LLM for grounded, context-aware answers in a Streamlit app.',
    stack: ['LangChain', 'FAISS', 'HuggingFace', 'Groq', 'Streamlit'],
    github: 'https://github.com/HarishKumar0502/Yotube_AI-powered-tutor',
    featured: true,
  },
  {
    title: 'Blueprint Symbol Detection',
    tagline: 'Drawings → structured data',
    category: 'vision',
    period: 'Dec 2025 — Jan 2026',
    desc: 'Detects and counts engineering symbols in blueprint drawings with YOLOv8, using image preprocessing to boost accuracy and converting drawings into machine-readable data for estimation.',
    stack: ['YOLOv8', 'OpenCV', 'Python', 'Deep Learning'],
    github: 'https://github.com/HarishKumar0502/blueprint_symbol_detection',
    featured: true,
  },
  {
    title: 'GPT-2 LLM & Chatbot',
    tagline: 'A language model, built from scratch',
    category: 'genai',
    period: 'Sep 2026 — Present',
    desc: 'GPT-2 style transformer in TensorFlow trained for next-token prediction and text generation, wrapped in a simple chatbot.',
    stack: ['TensorFlow', 'Transformers', 'NLP'],
    github: 'https://github.com/HarishKumar0502/GPT2_Model_Build',
  },
  {
    title: 'Fingerprint Blood Group Prediction',
    tagline: '8-class CNN classifier',
    category: 'vision',
    period: 'Apr 2026 — Present',
    desc: 'CNN that classifies blood group from fingerprint images across 8 classes, with a Streamlit app for real-time predictions and confidence scores.',
    stack: ['PyTorch', 'CNN', 'OpenCV', 'Streamlit'],
  },
  {
    title: 'BUDDY — AI Interviewer',
    tagline: 'Mock interviews with an LLM',
    category: 'genai',
    period: 'Feb 2026',
    desc: 'AI mock-interview platform that simulates real interview conversations: Groq LLM inference generates questions and evaluates responses, with a Python backend returning feedback to an HTML/CSS web interface.',
    stack: ['Groq LLM API', 'Python', 'HTML', 'CSS'],
    github: 'https://github.com/HarishKumar0502/BUDDY-AI-INTERVIEWER',
  },
  {
    title: 'Electricity Demand Forecasting',
    tagline: 'ML for the power grid',
    category: 'ml',
    period: 'Mar — Apr 2026',
    desc: 'ML model that predicts electricity demand from historical and weather data, with time-based and lag feature engineering, RMSE-based evaluation and user-friendly input handling.',
    stack: ['Scikit-learn', 'Pandas', 'NumPy'],
    github: 'https://github.com/HarishKumar0502/electricity-demand-forecasting-',
  },
  {
    title: 'Attendance System',
    tagline: 'FastAPI + SMS alerts',
    category: 'web',
    period: 'Nov 2025',
    desc: "Attendance system built with FastAPI that sends SMS notifications to students' parents on attendance updates.",
    stack: ['FastAPI', 'Python', 'SMS API'],
    github: 'https://github.com/HarishKumar0502/student-attendance',
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'vision', label: 'Computer Vision' },
  { id: 'genai', label: 'LLM / GenAI' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'web', label: 'Backend' },
]

export const skills = [
  { group: 'Programming Languages', items: ['Python'] },
  { group: 'Machine Learning', items: ['PyTorch', 'NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib'] },
  { group: 'Computer Vision', items: ['YOLO', 'OpenCV'] },
  { group: 'Frameworks', items: ['FastAPI', 'LangChain'] },
  { group: 'Tools', items: ['GitHub', 'Docker'] },
  { group: 'Database', items: ['MySQL'] },
  {
    group: 'Also used in projects',
    items: ['TensorFlow', 'Streamlit', 'EfficientNet', 'FAISS', 'HuggingFace', 'Groq', 'RabbitMQ', 'PostgreSQL', 'Flutter'],
    wide: true,
  },
]

export const marquee = [
  'PyTorch', 'YOLOv8', 'LangChain', 'OpenCV', 'FastAPI', 'TensorFlow', 'FAISS',
  'HuggingFace', 'Docker', 'Streamlit', 'RabbitMQ', 'PostgreSQL', 'Scikit-learn', 'Groq',
]

export const certifications = [
  { name: 'Python Programming', issuer: 'Infosys Springboard' },
  { name: 'Big Data Computing', issuer: 'NPTEL' },
  { name: 'AI Fluency Framework', issuer: 'Anthropic' },
  { name: 'Machine Learning & Artificial Intelligence Beginners Course', issuer: 'Udemy' },
  { name: 'HTML, CSS', issuer: 'Certified' },
  { name: 'Claude 101', issuer: 'Anthropic' },
]

export const education = {
  degree: 'M.Tech Computer Science & Engineering (Integrated)',
  school: 'Erode Sengunthar Engineering College',
  period: '2022 — Present',
  place: 'Erode, Tamil Nadu',
  cgpa: '7.5',
}
