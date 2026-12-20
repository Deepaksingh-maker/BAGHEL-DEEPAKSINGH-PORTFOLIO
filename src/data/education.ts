export interface TrainingEntry {
  degree: string
  institution: string
  location: string
  status: string
  focusAreas: string[]
  details: string
}

export const trainingHistory: TrainingEntry = {
  degree: 'BSc INFORMATION TECHNOLOGY',
  institution: 'GLS UNIVERSITY',
  location: 'AHMEDABAD, GUJARAT, INDIA',
  status: 'CURRENT / ACTIVE DEGREE',
  focusAreas: [
    'Programming (Python, C, C++, Java)',
    'Data Science & Analytical Computing',
    'Database Systems (SQL, Relational Modeling, MySQL)',
    'Machine Learning Foundations & Mathematical Modeling',
    'Web Technologies & Distributed Client Architecture',
  ],
  details:
    'Rigorous undergraduate curriculum emphasizing computer science foundations, algorithms, statistical data analysis, and practical machine learning implementation.',
}
