export interface WeekTopic {
  week: number;
  title: string;
  description: string;
  category: 'Momentum' | 'Energy' | 'Heat' | 'Gas' | 'Revision';
}

export enum TabView {
  LESSON = 'LESSON',
  SIMULATION = 'SIMULATION',
  QUIZ = 'QUIZ'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index 0-3
  explanation: string;
}

export interface SimulationProps {
  topic: WeekTopic;
}