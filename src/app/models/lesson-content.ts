export interface CodeExample {
  language: string;
  code: string;
}

export interface LessonSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: CodeExample;
  note?: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface LessonContent {
  introduction: string;
  objectives: string[];
  sections: LessonSection[];
  exercise: {
    question: string;
    answer: string;
  };
  summary: string[];
  references: {
    title: string;
    url: string;
  }[];
}