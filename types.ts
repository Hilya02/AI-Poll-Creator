
export interface Option {
  id: number;
  text: string;
}

export interface Vote {
  text: string;
  count: number;
}

export interface Poll {
  id: string;
  question: string;
  options: Option[];
  votes: Vote[];
}

export enum AppView {
  FORM = 'form',
  VOTE = 'vote',
  RESULTS = 'results',
}

export interface PollGenerationResult {
    question: string;
    options: string[];
}
