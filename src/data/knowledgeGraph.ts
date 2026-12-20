export interface GraphNode {
  id: string
  label: string
  subtitle: string
  category: 'CORE' | 'PRIMARY' | 'DATA' | 'ML' | 'VISION' | 'SYSTEM'
  x: number // Normalized coordinate percentage (0 - 100)
  y: number
  description: string
  technologies: string[]
  application: string
}

export interface GraphEdge {
  from: string
  to: string
  label?: string
}

export const graphNodes: GraphNode[] = [
  {
    id: 'deepak',
    label: 'DEEPAK',
    subtitle: 'AI/ML DEVELOPER',
    category: 'CORE',
    x: 50,
    y: 50,
    description:
      'The central operator node. Integrating data science, predictive machine learning pipelines, and computer vision systems.',
    technologies: ['Python', 'ML', 'Data Science', 'AI Systems'],
    application: 'System Orchestration & Research Architecture',
  },
  {
    id: 'python',
    label: 'PYTHON',
    subtitle: 'CORE LANGUAGE',
    category: 'PRIMARY',
    x: 50,
    y: 18,
    description:
      'The foundational language powering model development, automation scripts, and analytical workflows.',
    technologies: ['Python 3.11+', 'Virtual Environments', 'OOP', 'Scripts'],
    application: 'Core Architecture across AI, ML & Data Lab Experiments',
  },
  {
    id: 'pandas',
    label: 'PANDAS',
    subtitle: 'DATA ENGINE',
    category: 'DATA',
    x: 22,
    y: 48,
    description:
      'High-performance DataFrame operations, dataset cleaning, outlier handling, and tabular time-series structuring.',
    technologies: ['DataFrames', 'Series', 'Aggregations', 'Vectorized Ops'],
    application: 'Weather and Airfare Dataset ETL Pipelines',
  },
  {
    id: 'ml',
    label: 'MACHINE LEARNING',
    subtitle: 'PREDICTIVE ENGINE',
    category: 'ML',
    x: 78,
    y: 48,
    description:
      'Supervised regression modeling, classification decision boundaries, cross-validation, and hyperparameter tuning.',
    technologies: ['Scikit-learn', 'Regression', 'Random Forests', 'Evaluation'],
    application: 'Solar Yield & Flight Price Regression Models',
  },
  {
    id: 'computer-vision',
    label: 'COMPUTER VISION',
    subtitle: 'PERCEPTION',
    category: 'VISION',
    x: 32,
    y: 80,
    description:
      'Image array preprocessing, edge filters, bounding box localization, and real-time video stream inspection.',
    technologies: ['OpenCV', 'Color Spaces', 'Filters', 'NMS'],
    application: 'Face Mask Detection Video Stream Processing',
  },
  {
    id: 'data-science',
    label: 'DATA SCIENCE',
    subtitle: 'STATISTICS',
    category: 'DATA',
    x: 68,
    y: 80,
    description:
      'Exploratory data analysis, correlation heatmaps, feature distribution normalization, and statistical validation.',
    technologies: ['NumPy', 'Matplotlib', 'Hypothesis Testing', 'Metrics'],
    application: 'Environmental Feature Analysis & Solar Correlations',
  },
  {
    id: 'yolo',
    label: 'YOLO',
    subtitle: 'DETECTION',
    category: 'VISION',
    x: 32,
    y: 95,
    description:
      'Real-time object localization using single-stage deep neural detection networks with low latency inference.',
    technologies: ['YOLOv8', 'Bounding Boxes', 'Confidence Thresholds'],
    application: 'Real-Time Mask & Face Localization',
  },
]

export const graphEdges: GraphEdge[] = [
  { from: 'deepak', to: 'python', label: 'Primary Language' },
  { from: 'deepak', to: 'pandas', label: 'Data Ingestion' },
  { from: 'deepak', to: 'ml', label: 'Model Pipeline' },
  { from: 'deepak', to: 'computer-vision', label: 'Perception' },
  { from: 'deepak', to: 'data-science', label: 'Analytics' },
  { from: 'computer-vision', to: 'yolo', label: 'Inference' },
  { from: 'python', to: 'pandas' },
  { from: 'python', to: 'ml' },
  { from: 'pandas', to: 'data-science' },
  { from: 'ml', to: 'data-science' },
]
