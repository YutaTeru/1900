
export interface Word {
  id: number;
  en: string;
  ja: string;
}

export enum QuizMode {
  EnToJa = 'enToJa',
  JaToEn = 'jaToEn',
}
