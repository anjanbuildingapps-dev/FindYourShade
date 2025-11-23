
export interface TripData {
  from: string;
  to: string;
  date: string;
  time: string;
}

export interface RecommendationResult {
  side: 'LEFT' | 'RIGHT' | 'ANY';
  explanation: string;
  sources: { uri: string; title: string }[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  CALCULATING = 'CALCULATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}