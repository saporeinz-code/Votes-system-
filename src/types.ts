export interface Candidate {
  id: string;
  name: string;
  photo: string;
  party: string;
  platform: string;
  positionId: string;
}

export interface Position {
  id: string;
  title: string;
}

export interface User {
  studentId: string;
  name: string;
  hasVoted: boolean;
}

export type ElectionStatus = 'open' | 'closed';
