export interface IOptions {
  key: string;
  value: string;
}

export interface IQuestionData {
  date: number;
  options: IOptions[];
  question: string;
  uid: string;
}

export interface ILog {
  uid: string;
  answer: string;
  is_correct: number;
  date: number;
  prize: string | null;
}

export interface IGameLogs {
  challenge: string;
  falseCounter: number | null;
  log: ILog[];
}

export interface IPrizeLog {
  code: string;
  date: number;
  hasTry: number;
  isWin: number;
}
