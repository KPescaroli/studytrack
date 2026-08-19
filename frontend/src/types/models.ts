export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';
export type GoalType = 'HOURS' | 'TASKS';
export type GoalPeriod = 'WEEKLY' | 'MONTHLY';
export type Theme = 'light' | 'dark' | 'system';

export interface User {
  id: string;
  name: string;
  email: string;
  theme: Theme;
  createdAt: string;
}

export interface SubjectStats {
  totalTasks: number;
  completedTasks: number;
  progress: number;
  studiedSeconds: number;
}

export interface Subject {
  id: string;
  name: string;
  description: string | null;
  professor: string | null;
  color: string;
  createdAt: string;
  updatedAt: string;
  stats: SubjectStats;
}

export interface TaskSubjectRef {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: Priority;
  status: TaskStatus;
  dueDate: string | null;
  category: string | null;
  isOverdue: boolean;
  subject: TaskSubjectRef | null;
  createdAt: string;
  updatedAt: string;
}

export interface StudySession {
  id: string;
  durationSec: number;
  date: string;
  notes: string | null;
  subject: TaskSubjectRef | null;
}

export interface GoalProgress {
  current: number;
  target: number;
  remaining: number;
  percentage: number;
  periodEnd: string;
}

export interface Goal {
  id: string;
  type: GoalType;
  period: GoalPeriod;
  target: number;
  startDate: string;
  progress: GoalProgress;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface DashboardData {
  studyTotals: { todaySec: number; weekSec: number; monthSec: number; totalSec: number };
  streak: { currentStreak: number; longestStreak: number; daysStudied: number; studiedToday?: boolean };
  tasks: { done: number; pending: number; inProgress: number; overdue: number; total: number; overallProgress: number };
  subjectsCount: number;
  subjects: Array<{ id: string; name: string; color: string; progress: number }>;
  upcomingTasks: Task[];
  weeklyGoal: { targetMinutes: number; currentMinutes: number; percentage: number } | null;
  weeklyChart: Array<{ date: string; seconds: number }>;
}

export interface StatisticsData {
  totals: { todaySec: number; weekSec: number; monthSec: number; totalSec: number };
  streak: { currentStreak: number; longestStreak: number; daysStudied: number };
  completionRate: number;
  tasksDone: number;
  totalTasks: number;
  mostStudiedSubject: TaskSubjectRef | null;
  hoursBySubject: Array<{ subject: TaskSubjectRef | null; durationSec: number }>;
  charts: {
    hoursPerDay: Array<{ date: string; seconds: number }>;
    tasksPerWeek: Array<{ weekStart: string; completed: number }>;
    hoursBySubject: Array<{ subject: TaskSubjectRef | null; durationSec: number }>;
    weeklyEvolution: Array<{ weekStart: string; minutes: number }>;
  };
}
