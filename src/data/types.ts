export interface Question {
  prompt: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  /** Shown after answering: points back to the text. */
  why: string;
}
export interface PinVersions {
  child: string;
  teen: string;
  /** 1 question for the child version. */
  childQuestions: Question[];
  /** 2 questions answerable from both the teen and the adult version. */
  questions: Question[];
}
export type Level = 'child' | 'teen' | 'adult';
