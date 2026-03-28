export type IconType = {
  name: string;
  backgroundColor: string;
};

export type TaskType = {
  id: number;
  name: string;
  time: string;
  status: 'done' | 'in-progress' | 'todo';
  icon: IconType;
};

export const tasks: TaskType[] = [
  {
    id: 1,
    name: 'Wake up',
    time: '06:00 AM',
    status: 'done',
    icon: { name: 'sun', backgroundColor: '#4ADE80' },
  },
  {
    id: 2,
    name: 'Exercise',
    time: '07:00 AM',
    status: 'done',
    icon: { name: 'fitness', backgroundColor: '#4ADE80' },
  },
  {
    id: 3,
    name: 'Breakfast',
    time: '08:00 AM',
    status: 'done',
    icon: { name: 'coffee', backgroundColor: '#4ADE80' },
  },
  {
    id: 4,
    name: 'Study React Native',
    time: '09:00 AM',
    status: 'in-progress',
    icon: { name: 'book', backgroundColor: '#FBBF24' },
  },
  {
    id: 5,
    name: 'Project Work',
    time: '11:00 AM',
    status: 'in-progress',
    icon: { name: 'laptop', backgroundColor: '#FBBF24' },
  },
  {
    id: 6,
    name: 'Lunch',
    time: '01:00 PM',
    status: 'todo',
    icon: { name: 'restaurant', backgroundColor: '#38BDF8' },
  },
  {
    id: 7,
    name: 'Rest',
    time: '02:00 PM',
    status: 'todo',
    icon: { name: 'bed', backgroundColor: '#38BDF8' },
  },
  {
    id: 8,
    name: 'Evening Walk',
    time: '05:00 PM',
    status: 'todo',
    icon: { name: 'walk', backgroundColor: '#38BDF8' },
  },
  {
    id: 9,
    name: 'Dinner',
    time: '08:00 PM',
    status: 'todo',
    icon: { name: 'pizza', backgroundColor: '#38BDF8' },
  },
  {
    id: 10,
    name: 'Sleep',
    time: '10:00 PM',
    status: 'todo',
    icon: { name: 'moon', backgroundColor: '#38BDF8' },
  },
];

export const FILTER_OPTIONS = ["All",
    "To do",
    "In progress",
    "Completed",
] as const;

export type FilterOptions = (typeof FILTER_OPTIONS)[number];