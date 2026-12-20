export type ExperimentCategory =
  | 'REGRESSION'
  | 'COMPUTER VISION'
  | 'AI / ML'
  | 'DATA & WEB'
  | 'IOT / HARDWARE'

export interface Experiment {
  id: string
  expNumber: string
  slotIndex: string
  shortLabel: string
  hostTag: string
  title: string
  type: string
  category: ExperimentCategory
  status: string
  tagline: string
  description: string
  image: string
  inputs?: string[]
  objective: string
  dataSummary: string
  features: string[]
  modelArchitecture: string
  technologies: string[]
  resultsSummary: string
  github: string
  demo?: string
  postUrl?: string
  interactiveType: 'solar' | 'flight' | 'mask' | 'crimex' | 'telemetry'
}

export const experiments: Experiment[] = [
  {
    id: 'exp-001',
    expNumber: 'EXP #001',
    slotIndex: '01',
    shortLabel: 'Solar Power',
    hostTag: 'STREAMLIT',
    title: 'SOLAR POWER PREDICTION',
    type: 'REGRESSION',
    category: 'REGRESSION',
    status: 'DEPLOYED',
    tagline: 'Weather-based solar energy output forecasting',
    image: '/images/solar_power.jpg',
    description:
      'Machine learning regression system designed to predict solar power output using environmental and weather-related features.',
    inputs: [
      'SOLAR IRRADIANCE',
      'TEMPERATURE',
      'HUMIDITY',
      'WIND SPEED',
      'CLOUD COVER',
    ],
    objective:
      'Forecast solar photovoltaic kilowatt-hour generation under turbulent meteorological variations to support power grid balancing.',
    dataSummary:
      'Multi-sensor time-series logs capturing atmospheric solar irradiance (W/m²), ambient temperature, relative humidity, wind velocity, and cloud cover percentage.',
    features: [
      'Solar Irradiance sensor normalization & scaling',
      'Multivariable non-linear temperature degradation curves',
      'Cloud cover attenuation coefficients',
      'Feature correlation matrices & cross-validation folds',
    ],
    modelArchitecture:
      'Random Forest Regressor & Gradient Boosted Decision Trees benchmarked against Ridge and Linear baselines with cross-validated hyperparameter optimization.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
    ],
    resultsSummary:
      'Achieved strong variance determination (R² = 0.94) and reduced Mean Absolute Error across test distributions under variable overcast conditions.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://solar-power-predictor-app.streamlit.app/',
    interactiveType: 'solar',
  },
  {
    id: 'exp-002',
    expNumber: 'EXP #002',
    slotIndex: '02',
    shortLabel: 'Flight Price',
    hostTag: 'STREAMLIT',
    title: 'FLIGHT PRICE PREDICTOR',
    type: 'REGRESSION',
    category: 'REGRESSION',
    status: 'DEPLOYED',
    tagline: 'Dynamic airfare price estimation model',
    image: '/images/flight_preview.jpg',
    description:
      'Machine learning application for estimating flight prices from airline, route, timing, duration, stops, class and days-left features.',
    inputs: [
      'AIRLINE OPERATOR',
      'SOURCE CITY',
      'DESTINATION',
      'INTERMEDIATE STOPS',
      'CABIN CLASS',
      'DAYS LEFT TO DEPARTURE',
    ],
    objective:
      'Demystify aviation dynamic yield algorithms by accurately predicting ticket cost ranges using temporal and route features.',
    dataSummary:
      'Thousands of flight itinerary records containing multi-operator pricing, stop counts, departure/arrival timestamps, and days-prior booking windows.',
    features: [
      'Date-time feature engineering (departure time bins, weekend flags)',
      'Categorical encoding for airline carriers and destination corridors',
      'Stopover duration weighting & penalty modeling',
      'Booking lead-time curve decomposition',
    ],
    modelArchitecture:
      'Ensemble regression pipeline with One-Hot encoding, standard scaling, and hyperparameter-tuned estimators evaluated via RMSE.',
    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Regression',
      'Streamlit',
    ],
    resultsSummary:
      'Accurate estimation of ticket volatility with a lightweight Streamlit deployment interface for fast user inferences.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://flight-price-prediction-a.streamlit.app/',
    interactiveType: 'flight',
  },
  {
    id: 'exp-003',
    expNumber: 'EXP #003',
    slotIndex: '03',
    shortLabel: 'Face Mask',
    hostTag: 'VERCEL / CV',
    title: 'FACE MASK DETECTION',
    type: 'COMPUTER VISION',
    category: 'COMPUTER VISION',
    status: 'DEPLOYED',
    tagline: 'Real-time face detection & safety mask classification',
    image: '/images/mask_preview.jpg',
    description:
      'Computer vision system designed to detect faces and classify mask usage in real time.',
    inputs: [
      'CAMERA VIDEO STREAM',
      'COLOR CONVERSION',
      'SPATIAL FACIAL BOUNDING BOX',
    ],
    objective:
      'Enable low-latency, automated safety audits for indoor entry checkpoints via real-time spatial detection and classification.',
    dataSummary:
      'Annotated facial imagery datasets categorized across diverse lighting angles, occlusions, and mask types (surgical, cloth, N95, unmasked).',
    features: [
      'Real-time frame extraction via OpenCV video pipeline',
      'Single-stage YOLO localization for multi-face instances',
      'Binary & multi-state safety classification',
      'Bounding box HUD overlay with confidence telemetry',
    ],
    modelArchitecture:
      'YOLO (You Only Look Once) architecture paired with OpenCV preprocessing filters and non-maximum suppression (NMS) for clean bounding box outputs.',
    technologies: [
      'Python',
      'OpenCV',
      'YOLO',
      'Computer Vision',
      'Vercel',
    ],
    resultsSummary:
      'Low inference latency suitable for 30+ FPS video feeds with high precision and recall under indoor illumination.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://face-mask-detaction.vercel.app/',
    interactiveType: 'mask',
  },
  {
    id: 'exp-004',
    expNumber: 'EXP #004',
    slotIndex: '04',
    shortLabel: 'CrimeX',
    hostTag: 'STREAMLIT',
    title: 'CRIMEX',
    type: 'AI / ML',
    category: 'AI / ML',
    status: 'DEPLOYED',
    tagline: 'AI-powered crime analysis and spatial incident clustering',
    image: '/images/crimex_preview.jpg',
    description:
      'An AI/ML analytical system designed to ingest, process, and identify recurring spatial patterns and statistical trends in incident reports.',
    inputs: [
      'INCIDENT REPORTS',
      'SPATIAL COORDINATES',
      'TIME OF OCCURRENCE',
      'SEVERITY CODES',
    ],
    objective:
      'Transform disparate, unstructured incident logs into structured intelligence to identify high-density offense hotspots.',
    dataSummary:
      'Categorized law enforcement logs containing event timestamps, geographic coordinates, offense types, and contextual narrative text.',
    features: [
      'Text tokenization & structured record parsing',
      'Density-based spatial clustering (DBSCAN / K-Means)',
      'Severity weighting & recurrence index calculations',
      'Interactive investigative telemetry display',
    ],
    modelArchitecture:
      'Machine learning pipeline integrating natural language feature extraction with unsupervised clustering and classification algorithms.',
    technologies: [
      'Python',
      'Machine Learning',
      'Pandas',
      'Scikit-learn',
      'Streamlit',
    ],
    resultsSummary:
      'Identifies incident density clusters and isolates temporal spikes across municipal sectors.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://crime-x.streamlit.app/',
    interactiveType: 'crimex',
  },
  {
    id: 'exp-005',
    expNumber: 'EXP #005',
    slotIndex: '05',
    shortLabel: 'Learning Pandas',
    hostTag: 'STREAMLIT',
    title: 'LEARNING PANDAS',
    type: 'DATA SCIENCE',
    category: 'DATA & WEB',
    status: 'DEPLOYED',
    tagline: 'Interactive Python DataFrame & data manipulation workbench',
    image: '/images/learning_pandas.jpg',
    description:
      'Interactive educational Streamlit platform designed to teach and demonstrate Pandas DataFrame operations, filtering, grouping, and data cleaning workflows.',
    inputs: [
      'CSV / TABULAR DATA',
      'FILTER QUERIES',
      'GROUPBY AGGREGATIONS',
      'DATAFRAME TRANSFORMS',
    ],
    objective:
      'Make tabular data analysis intuitive by pairing live Python Pandas code examples with instant interactive output previews.',
    dataSummary:
      'Curated structured datasets covering missing value handling, merges, pivot tables, and statistical summaries.',
    features: [
      'Step-by-step interactive DataFrame operations explorer',
      'Live filtering, sorting, and GroupBy aggregation demos',
      'Data cleaning & missing-value imputation walkthroughs',
      'Visual summary statistics and dataframe inspection',
    ],
    modelArchitecture:
      'Modular Python & Pandas execution workflow wrapped in a reactive Streamlit educational UI.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Data Analysis',
      'Streamlit',
    ],
    resultsSummary:
      'Deployed as a hands-on companion tool for mastering core Pandas data engineering workflows.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://learning-pandas.streamlit.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-006',
    expNumber: 'EXP #006',
    slotIndex: '06',
    shortLabel: 'Trip Planner',
    hostTag: 'STREAMLIT',
    title: 'TRIP PLANNER',
    type: 'AI / APP',
    category: 'DATA & WEB',
    status: 'DEPLOYED',
    tagline: 'Smart itinerary generator & travel route organizer',
    image: '/images/trip_planner.jpg',
    description:
      'Interactive travel planning application that builds personalized day-by-day itineraries based on destination, duration, budget, and travel preferences.',
    inputs: [
      'DESTINATION',
      'TRIP DURATION',
      'BUDGET RANGE',
      'INTERESTS & PACE',
    ],
    objective:
      'Streamline vacation planning by generating structured, practical travel schedules tailored to user constraints.',
    dataSummary:
      'Destination highlights, transit estimates, attraction categories, and budget allocation heuristics.',
    features: [
      'Day-wise structured itinerary generation',
      'Budget-aware destination and activity recommendations',
      'Customizable travel pace and interest filters',
      'Clean interactive Streamlit trip summary view',
    ],
    modelArchitecture:
      'Rule-assisted and AI-driven recommendation workflow organizing travel waypoints and time slots dynamically.',
    technologies: [
      'Python',
      'Streamlit',
      'Travel Logic',
      'UI Design',
    ],
    resultsSummary:
      'Produces ready-to-follow travel plans in seconds with an intuitive, user-friendly interface.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://trip-planner-ap.streamlit.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-007',
    expNumber: 'EXP #007',
    slotIndex: '07',
    shortLabel: 'Smart Career Assistant',
    hostTag: 'STREAMLIT',
    title: 'SMART CAREER ASSISTANT',
    type: 'AI / ML',
    category: 'AI / ML',
    status: 'DEPLOYED',
    tagline: 'Structured AI career guidance & skill-gap roadmap engine',
    image: '/images/career_assistant.jpg',
    description:
      'Intelligent career advisory system that evaluates user skills, academic background, and goals to recommend tailored career paths and learning roadmaps.',
    inputs: [
      'CURRENT SKILLS',
      'CAREER INTERESTS',
      'EXPERIENCE LEVEL',
      'TARGET ROLE',
    ],
    objective:
      'Help students and aspiring developers bridge the gap between current competencies and industry role requirements.',
    dataSummary:
      'Structured role profiles, technical skill taxonomies, and staged learning progression tracks across AI, data, and software domains.',
    features: [
      'Structured skill-to-role compatibility assessment',
      'Actionable learning path and project recommendations',
      'Career track comparison across tech domains',
      'Interactive Streamlit guidance dashboard',
    ],
    modelArchitecture:
      'Structured recommendation and scoring pipeline mapping user skill vectors against curated role competency matrices.',
    technologies: [
      'Python',
      'AI Assistant',
      'NLP / Matching',
      'Streamlit',
    ],
    resultsSummary:
      'Delivers personalized, structured career roadmaps for students navigating AI, ML, and software engineering.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://smart-career-assistant-structure-ap.streamlit.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-008',
    expNumber: 'EXP #008',
    slotIndex: '08',
    shortLabel: 'MNIST Fashion',
    hostTag: 'DEEP LEARNING',
    title: 'MNIST FASHION PREDICTOR',
    type: 'DEEP LEARNING',
    category: 'AI / ML',
    status: 'DEPLOYED',
    tagline: 'Neural network apparel image classification system',
    image: '/images/mnist_fashion.jpg',
    description:
      'Deep learning image classification app trained on the Fashion-MNIST dataset to recognize 10 clothing categories with confidence probability breakdowns.',
    inputs: [
      '28x28 GRAYSCALE IMAGE',
      'PIXEL NORMALIZATION',
      'CNN FEATURE MAPS',
    ],
    objective:
      'Classify apparel images accurately into 10 fashion categories while visualizing model confidence across predicted classes.',
    dataSummary:
      'Fashion-MNIST benchmark dataset comprising 70,000 grayscale 28x28 apparel images across 10 distinct classes (T-shirt, Trouser, Sneaker, Coat, etc.).',
    features: [
      'Automated image resizing and grayscale tensor normalization',
      'Multi-class neural network inference across 10 apparel labels',
      'Top-class probability confidence distribution view',
      'Interactive upload & real-time prediction interface',
    ],
    modelArchitecture:
      'Convolutional Neural Network / Deep Neural classifier trained on normalized 28x28 image tensors with softmax class probabilities.',
    technologies: [
      'Python',
      'Deep Learning',
      'TensorFlow / Keras',
      'NumPy',
      'Streamlit',
    ],
    resultsSummary:
      'Provides instant apparel recognition with clear per-class probability telemetry in the browser.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://mnist-fashion-predictor.streamlit.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-009',
    expNumber: 'EXP #009',
    slotIndex: '09',
    shortLabel: 'Face Attendance',
    hostTag: 'OPENCV',
    title: 'FACE ATTENDANCE SYSTEM',
    type: 'COMPUTER VISION',
    category: 'COMPUTER VISION',
    status: 'DEPLOYED',
    tagline: 'Automated biometric facial recognition & attendance logger',
    image: '/images/face_attendance.jpg',
    description:
      'Computer vision attendance platform that detects and verifies registered faces to automate timestamped attendance logging.',
    inputs: [
      'CAMERA SNAPSHOT / FEED',
      'FACIAL EMBEDDINGS',
      'IDENTITY MATCHING',
      'TIMESTAMP LOGS',
    ],
    objective:
      'Eliminate manual roll calls with fast, contactless facial verification and automated attendance record keeping.',
    dataSummary:
      'Registered face encodings paired with user profiles and timestamped CSV/database attendance sheets.',
    features: [
      'Automated face detection and landmark encoding',
      'Real-time identity matching against registered profiles',
      'Timestamped attendance entry logging & export',
      'Streamlit dashboard for managing attendees and records',
    ],
    modelArchitecture:
      'Computer vision pipeline combining OpenCV frame capture with facial encoding extraction and distance-based identity matching.',
    technologies: [
      'Python',
      'OpenCV',
      'Face Recognition',
      'Computer Vision',
      'Streamlit',
    ],
    resultsSummary:
      'Streamlines classroom and workplace check-ins with automated verification and exportable attendance logs.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://face-attendance-system-2026.streamlit.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-010',
    expNumber: 'EXP #010',
    slotIndex: '10',
    shortLabel: 'E-Library PHP',
    hostTag: 'PHP / SQL',
    title: 'E-LIBRARY MANAGEMENT',
    type: 'WEB / PHP',
    category: 'DATA & WEB',
    status: 'DEPLOYED',
    tagline: 'Full-stack PHP & MySQL digital library portal',
    image: '/images/elibrary_php.jpg',
    description:
      'Web-based E-Library Management System built with PHP and MySQL for cataloging books, managing member records, and tracking issue/return workflows.',
    inputs: [
      'BOOK CATALOG',
      'MEMBER ACCOUNTS',
      'ISSUE / RETURN RECORDS',
      'ADMIN QUERIES',
    ],
    objective:
      'Digitize library inventory, borrowing history, and catalog search into a responsive, database-backed web portal.',
    dataSummary:
      'Relational database schema managing books, categories, student/member profiles, and transaction timestamps.',
    features: [
      'Book catalog search, availability status, and management',
      'Member registration and borrowing history tracking',
      'Book issue, return, and due-date record workflows',
      'Database-driven admin panel hosted live online',
    ],
    modelArchitecture:
      'Server-rendered PHP application backed by a relational SQL database with structured CRUD operations.',
    technologies: [
      'PHP',
      'MySQL',
      'HTML / CSS',
      'JavaScript',
      'Web Hosting',
    ],
    resultsSummary:
      'Deployed live as a complete database-driven library management portal accessible from any browser.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://baghel-deepak.ifree.page/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-011',
    expNumber: 'EXP #011',
    slotIndex: '11',
    shortLabel: 'Gujarat Weekend Planner',
    hostTag: 'VERCEL',
    title: 'GUJARAT WEEKEND PLANNER',
    type: 'WEB / APP',
    category: 'DATA & WEB',
    status: 'DEPLOYED',
    tagline: 'Curated weekend getaway & heritage explorer for Gujarat',
    image: '/images/gujarat_planner.jpg',
    description:
      'Modern web application tailored for discovering weekend getaways, cultural destinations, and curated travel plans across Gujarat.',
    inputs: [
      'ORIGIN CITY',
      'TRIP INTEREST',
      'WEEKEND WINDOW',
      'DISTANCE FILTER',
    ],
    objective:
      'Help travelers in Gujarat quickly discover and plan memorable 1–3 day weekend trips across beaches, wildlife, heritage, and hill spots.',
    dataSummary:
      'Curated regional destination index covering travel distance, best seasons, attractions, and itinerary suggestions across Gujarat.',
    features: [
      'Curated Gujarat weekend destinations & travel categories',
      'Quick itinerary suggestions for short 1–3 day trips',
      'Responsive modern UI deployed on Vercel Edge',
      'Filterable discovery by mood, distance, and highlights',
    ],
    modelArchitecture:
      'Interactive modern web application engineered for fast client-side filtering and responsive destination planning.',
    technologies: [
      'Web App',
      'React / Next.js',
      'UI / UX',
      'Vercel',
    ],
    resultsSummary:
      'Live on Vercel with fast loading and curated regional travel planning tailored to Gujarat.',
    github: 'https://github.com/Deepaksingh-maker',
    demo: 'https://gujarat-weekend-planner.vercel.app/',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-012',
    expNumber: 'EXP #012',
    slotIndex: '12',
    shortLabel: 'AAMRS CubeSat IoT',
    hostTag: 'ESP32 / LORA',
    title: 'AAMRS CUBESAT MISSION SYSTEM',
    type: 'IOT / EMBEDDED',
    category: 'IOT / HARDWARE',
    status: 'PROTOTYPE',
    tagline: 'Adaptive autonomous mission reconfiguration prototype for CubeSats using ESP32 & LoRa',
    image: '/images/aamrs_cubesat.jpg',
    description:
      'Team hardware & firmware prototype built with Vrushabh Patel and Diya Raval: monitors essential CubeSat telemetry parameters, triggers automated relay switching and audible alerts under abnormal states, and serves diagnostics over a live ESP32 Wi-Fi dashboard.',
    inputs: [
      'DHT22 TEMP & HUMIDITY',
      'ACS712 CURRENT DRAW',
      'MPU6050 IMU ATTITUDE',
      'RELAY & BUZZER STATE',
    ],
    objective:
      'Build an adaptive, fault-tolerant CubeSat telemetry & autonomous safety reconfiguration unit bridging embedded hardware sensors with wireless LoRa and browser-based mission control.',
    dataSummary:
      'Real-time ESP32 hardware telemetry combined with fallback simulated sensor states when physical modules are offline, exposing Wi-Fi client count, free heap, uptime, and tilt estimates.',
    features: [
      'LoRa SX1278 433MHz wireless telemetry link with external antenna',
      'Automated relay switching & piezo buzzer fault alerts',
      'Dark-themed AAMRS Wi-Fi Mission Control web dashboard',
      'I2C local display readout paired with MPU6050 3-axis attitude tracking',
    ],
    modelArchitecture:
      'ESP32 firmware engineered in Embedded C/C++ (Arduino IDE) orchestrating DHT22, ACS712, MPU6050, relay control loops, and an embedded Wi-Fi HTTP telemetry server.',
    technologies: [
      'ESP32',
      'LoRa SX1278',
      'Embedded C/C++',
      'DHT22 / ACS712',
      'MPU6050 IMU',
      'Wi-Fi Dashboard',
    ],
    resultsSummary:
      'Delivered a working enclosed CubeSat prototype integrating automated relay protection, LoRa comms, and live mobile web diagnostics.',
    github: 'https://github.com/Deepaksingh-maker',
    postUrl: 'https://lnkd.in/p/d9Ah6cfr',
    interactiveType: 'telemetry',
  },
  {
    id: 'exp-013',
    expNumber: 'EXP #013',
    slotIndex: '13',
    shortLabel: 'Blind Spot Detection',
    hostTag: 'ARDUINO UNO',
    title: 'BLIND SPOT DETECTION SYSTEM',
    type: 'IOT / SAFETY',
    category: 'IOT / HARDWARE',
    status: 'PROTOTYPE',
    tagline: 'Multi-zone ultrasonic vehicle blind spot monitor using Arduino Uno',
    image: '/images/blind_spot_arduino.jpg',
    description:
      'Compact vehicle safety hardware prototype developed alongside team leader Vrushabh Patel and Diya Raval—continuously scans Left, Rear, and Right blind zones with three HC-SR04 ultrasonic sensors and reports real-time proximity alerts on a 16×2 LCD display.',
    inputs: [
      'LEFT HC-SR04 SONAR',
      'REAR HC-SR04 SONAR',
      'RIGHT HC-SR04 SONAR',
      '9V POWER RAIL',
    ],
    objective:
      'Reduce lateral and reversing collision risks with a low-cost, responsive embedded sensor array delivering instant visual zone warnings.',
    dataSummary:
      'Continuous ultrasonic pulse-echo timing intervals sampled across three independent HC-SR04 directional channels and mapped to distance thresholds.',
    features: [
      'Three-zone coverage (Left, Rear, Right) using 3× HC-SR04 sensors',
      'Real-time 16×2 character LCD status readout board',
      'Compact 9V battery-powered benchtop unit with toggle switch',
      'Solderless breadboard bus routing signals to Arduino Uno GPIO',
    ],
    modelArchitecture:
      'Arduino Uno microcontroller loop polling Left, Rear, and Right HC-SR04 trigger/echo pins and driving live proximity status updates to a 16×2 LCD.',
    technologies: [
      'Arduino Uno',
      'HC-SR04 Ultrasonic',
      '16×2 LCD Display',
      'Embedded C/C++',
      'Hardware Prototyping',
    ],
    resultsSummary:
      'Demonstrated reliable multi-angle obstacle detection on a compact cost-effective hardware rig recognized by faculty reviewers.',
    github: 'https://github.com/Deepaksingh-maker',
    postUrl: 'https://lnkd.in/p/dqhBBNWf',
    interactiveType: 'telemetry',
  },
]
