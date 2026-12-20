export type TechnologyCategory =
  | 'ALL'
  | 'PROGRAMMING'
  | 'DATA'
  | 'ML'
  | 'AI'
  | 'BACKEND'
  | 'TOOLS'

export interface TechnologyItem {
  name: string
  category: TechnologyCategory
  status: 'ACTIVE'
  description: string
  tag: string
}

export const techCategories: { id: TechnologyCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL SYSTEMS' },
  { id: 'PROGRAMMING', label: 'PROGRAMMING' },
  { id: 'DATA', label: 'DATA' },
  { id: 'ML', label: 'MACHINE LEARNING' },
  { id: 'AI', label: 'AI / COMPUTER VISION' },
  { id: 'BACKEND', label: 'BACKEND' },
  { id: 'TOOLS', label: 'TOOLS' },
]

export const technologies: TechnologyItem[] = [
  // PROGRAMMING
  {
    name: 'Python',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    tag: 'PRIMARY',
    description: 'Primary programming engine for AI pipelines, machine learning, and data engineering.',
  },
  {
    name: 'C',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    tag: 'LOW-LEVEL',
    description: 'Procedural fundamentals, memory manipulation, and foundational computing architecture.',
  },
  {
    name: 'C++',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    tag: 'SYSTEMS',
    description: 'Object-oriented programming, data structures, and algorithmic complexity management.',
  },
  {
    name: 'Java',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    tag: 'OOP',
    description: 'Enterprise object modeling, multithreading, and platform-independent services.',
  },
  {
    name: 'JavaScript',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    tag: 'WEB',
    description: 'Client-side runtime, asynchronous event loops, and interactive dashboard frontends.',
  },

  // DATA
  {
    name: 'Pandas',
    category: 'DATA',
    status: 'ACTIVE',
    tag: 'DATAFRAMES',
    description: 'High-speed tabular manipulation, dataset cleaning, aggregation, and time-series handling.',
  },
  {
    name: 'NumPy',
    category: 'DATA',
    status: 'ACTIVE',
    tag: 'TENSORS',
    description: 'N-dimensional array vectorization, linear algebra calculations, and numerical broadcasting.',
  },
  {
    name: 'SQL',
    category: 'DATA',
    status: 'ACTIVE',
    tag: 'QUERY',
    description: 'Relational querying, window functions, schema normalization, and database indexing.',
  },
  {
    name: 'MySQL',
    category: 'DATA',
    status: 'ACTIVE',
    tag: 'RDBMS',
    description: 'Relational data persistence, foreign key relationships, and transaction management.',
  },
  {
    name: 'Matplotlib',
    category: 'DATA',
    status: 'ACTIVE',
    tag: 'PLOTTING',
    description: 'Scientific feature visualization, loss curve plotting, and statistical distributions.',
  },

  // MACHINE LEARNING
  {
    name: 'Scikit-learn',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'CORE ML',
    description: 'Standard ML estimator pipelines, cross-validation, feature scalers, and metric evaluators.',
  },
  {
    name: 'Regression',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'PREDICTIVE',
    description: 'Linear, Ridge, Lasso, and non-linear polynomial continuous value estimation.',
  },
  {
    name: 'Classification',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'DECISION',
    description: 'Logistic regression, Support Vector Machines, and ensemble discrete categorization.',
  },
  {
    name: 'Decision Trees',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'ENSEMBLE',
    description: 'CART decision boundaries, Random Forest bagging, and feature importance rankings.',
  },
  {
    name: 'Feature Engineering',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'PIPELINE',
    description: 'Dimensionality reduction, target encoding, polynomial interaction, and feature selection.',
  },
  {
    name: 'Data Preprocessing',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'ETL',
    description: 'Outlier detection, missing value imputation, one-hot encoding, and min-max scaling.',
  },
  {
    name: 'Model Evaluation',
    category: 'ML',
    status: 'ACTIVE',
    tag: 'METRICS',
    description: 'RMSE, MAE, R², Confusion Matrices, ROC-AUC curves, and k-fold cross-validation.',
  },

  // AI / COMPUTER VISION
  {
    name: 'OpenCV',
    category: 'AI',
    status: 'ACTIVE',
    tag: 'VISION',
    description: 'Real-time video frame parsing, edge filtering, morphological operations, and color spaces.',
  },
  {
    name: 'YOLO',
    category: 'AI',
    status: 'ACTIVE',
    tag: 'DETECTION',
    description: 'Single-pass spatial bounding-box regression, non-maximum suppression, and real-time inference.',
  },
  {
    name: 'Computer Vision',
    category: 'AI',
    status: 'ACTIVE',
    tag: 'PERCEPTION',
    description: 'Visual pattern recognition, frame classification, and automated safety analysis.',
  },

  // BACKEND
  {
    name: 'FastAPI',
    category: 'BACKEND',
    status: 'ACTIVE',
    tag: 'REST API',
    description: 'Asynchronous Python web framework for microsecond model inference endpoints.',
  },
  {
    name: 'Streamlit',
    category: 'BACKEND',
    status: 'ACTIVE',
    tag: 'UI PROTOTYPE',
    description: 'Interactive analytical web application framework for fast ML model demonstrations.',
  },

  // TOOLS
  {
    name: 'ESP32',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'IOT MCU',
    description: 'Dual-core Wi-Fi & Bluetooth microcontroller for embedded telemetry and web dashboards.',
  },
  {
    name: 'Arduino Uno',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'EMBEDDED',
    description: 'Microcontroller prototyping with ultrasonic arrays, LCDs, relays, and C/C++ firmware.',
  },
  {
    name: 'LoRa SX1278',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'RF COMMS',
    description: '433MHz long-range low-power wireless packet telemetry for remote IoT hardware.',
  },
  {
    name: 'Embedded C/C++',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'FIRMWARE',
    description: 'Real-time hardware interfacing, GPIO polling, and automated sensor protection loops.',
  },
  {
    name: 'Git',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'VCS',
    description: 'Atomic revision control, branching strategies, and distributed code synchronization.',
  },
  {
    name: 'GitHub',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'COLLAB',
    description: 'Remote repository hosting, issue tracking, continuous integration, and releases.',
  },
  {
    name: 'Linux / WSL',
    category: 'TOOLS',
    status: 'ACTIVE',
    tag: 'SHELL',
    description: 'POSIX terminal commands, package managers, bash scripting, and developer toolchains.',
  },
]