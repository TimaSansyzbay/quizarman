export type RawQuestion = {
  id: string;
  level: string;
  text: string;
  variants: string[];
};

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  level: string;
  text: string;
  options: QuizOption[];
  correctOptionId: string;
};

export type QuizAnswer = {
  questionId: string;
  selectedOptionId: string;
  correctOptionId: string;
};

export type QuizConfig = {
  count: number;
  level: string | "all";
};
