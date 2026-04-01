import { Candidate, Position } from "./types";

export const POSITIONS: Position[] = [
  { id: 'pres', title: 'President' },
  { id: 'vpres', title: 'Vice President' },
  { id: 'sec', title: 'Secretary' },
  { id: 'treas', title: 'Treasurer' },
];

export const CANDIDATES: Candidate[] = [
  {
    id: 'c1',
    name: 'Alice Johnson',
    photo: 'https://picsum.photos/seed/alice/200/200',
    party: 'Unity Party',
    platform: 'Empowering students through technology and transparency.',
    positionId: 'pres',
  },
  {
    id: 'c2',
    name: 'Bob Smith',
    photo: 'https://picsum.photos/seed/bob/200/200',
    party: 'Progressive Alliance',
    platform: 'A voice for every student, a future for all.',
    positionId: 'pres',
  },
  {
    id: 'c3',
    name: 'Charlie Davis',
    photo: 'https://picsum.photos/seed/charlie/200/200',
    party: 'Unity Party',
    platform: 'Strengthening our community through collaboration.',
    positionId: 'vpres',
  },
  {
    id: 'c4',
    name: 'Diana Prince',
    photo: 'https://picsum.photos/seed/diana/200/200',
    party: 'Progressive Alliance',
    platform: 'Building a sustainable campus for the next generation.',
    positionId: 'vpres',
  },
  {
    id: 'c5',
    name: 'Ethan Hunt',
    photo: 'https://picsum.photos/seed/ethan/200/200',
    party: 'Unity Party',
    platform: 'Efficient administration and clear communication.',
    positionId: 'sec',
  },
  {
    id: 'c6',
    name: 'Fiona Gallagher',
    photo: 'https://picsum.photos/seed/fiona/200/200',
    party: 'Progressive Alliance',
    platform: 'Accountability and integrity in every record.',
    positionId: 'sec',
  },
  {
    id: 'c7',
    name: 'George Miller',
    photo: 'https://picsum.photos/seed/george/200/200',
    party: 'Unity Party',
    platform: 'Responsible budgeting for student initiatives.',
    positionId: 'treas',
  },
  {
    id: 'c8',
    name: 'Hannah Abbott',
    photo: 'https://picsum.photos/seed/hannah/200/200',
    party: 'Progressive Alliance',
    platform: 'Transparent financial reporting and fair allocation.',
    positionId: 'treas',
  },
];
