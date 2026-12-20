export interface AssistantDialogue {
  command: string
  description: string
  response: string[]
}

export const initialAssistantGreeting = [
  'Hello.',
  '',
  "I'm Deepak's portfolio assistant.",
  '',
  'I can show you his projects,',
  'skills, education and technical focus.',
  '',
  'Type a command or click a quick prompt below:',
]

export const assistantCommands: Record<string, AssistantDialogue> = {
  '/skills': {
    command: '/skills',
    description: 'Technical competencies and toolchain',
    response: [
      'PRIMARY TECHNOLOGIES',
      '',
      '• Python (Core Programming Language)',
      '• SQL & MySQL (Database Management)',
      '• Pandas & NumPy (Data Processing & Vectorization)',
      '• Scikit-learn (Machine Learning & Regression)',
      '• OpenCV & YOLO (Computer Vision & Detection)',
      '• FastAPI & Streamlit (API & Web Deployment)',
    ],
  },
  '/projects': {
    command: '/projects',
    description: 'Overview of all 11 deployed projects',
    response: [
      'AVAILABLE EXPERIMENTS (11 DEPLOYED)',
      '',
      '01 Solar Power Prediction (Regression ML Yield Model)',
      '02 Flight Price Predictor (Dynamic Airfare ML Engine)',
      '03 Face Mask Detection (Real-Time YOLO & OpenCV Vision)',
      '04 CrimeX (AI Spatial Pattern & Clustering Analysis)',
      '05 Learning Pandas (Interactive DataFrame Workbench)',
      '06 Trip Planner (AI Travel & Itinerary Organizer)',
      '07 Smart Career Assistant (Structured Career Roadmap AI)',
      '08 MNIST Fashion Predictor (Deep Learning Apparel Classifier)',
      '09 Face Attendance System (Biometric Vision Attendance)',
      '10 E-Library Management (PHP & MySQL Digital Library)',
      '11 Gujarat Weekend Planner (Regional Getaway Explorer)',
      '',
      'Explore the ACTIVE EXPERIMENTS section to launch live demos and interactive interfaces.',
    ],
  },
  '/about': {
    command: '/about',
    description: 'Developer background and focus',
    response: [
      'OPERATOR SUMMARY',
      '',
      "I'm Deepak Singh, a BSc IT student focused on Artificial Intelligence, Machine Learning and Data Science.",
      'I work primarily with Python and data-driven technologies to build predictive models, intelligent applications and practical machine-learning systems.',
      'My interests include predictive modeling, computer vision and AI-powered applications.',
    ],
  },
  '/education': {
    command: '/education',
    description: 'Academic background and formal training',
    response: [
      'TRAINING HISTORY',
      '',
      'BSc INFORMATION TECHNOLOGY',
      'GLS UNIVERSITY — AHMEDABAD, GUJARAT, INDIA',
      '',
      'Core Curricular Focus:',
      '  - Programming (Python, C, C++, Java)',
      '  - Data Science & Statistical Computing',
      '  - Database Management Systems',
      '  - Machine Learning Foundations',
      '  - Web Architecture & APIs',
    ],
  },
  '/contact': {
    command: '/contact',
    description: 'Direct communication channels',
    response: [
      'COMMUNICATION TERMINAL TELEMETRY',
      '',
      'STATUS: OPEN TO OPPORTUNITIES',
      'FOCUS: AI / MACHINE LEARNING / DATA SCIENCE',
      'LOCATION: AHMEDABAD, INDIA',
      'EMAIL: bagheldeepak5400@gmail.com',
      '',
      'Transmit an encrypted inquiry through the Communication Terminal at the bottom of the page.',
    ],
  },
}
