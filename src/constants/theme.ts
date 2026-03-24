export type TaskFilter = 'all' | 'active' | 'completed';
export type DateFilter = 'all' | 'today' | 'upcoming' | 'overdue';

export const colors = {
  background: '#f4efe7',
  panel: '#fffdf8',
  card: '#20302b',
  accent: '#db6d4d',
  accentSoft: '#f6c7af',
  textPrimary: '#1f2724',
  textSecondary: '#66706c',
  textOnDark: '#f8f4ec',
  border: '#e7ddd1',
  success: '#5b8f63',
  danger: '#c65d4c',
  warning: '#d6a043',
  shadow: 'rgba(41, 28, 18, 0.12)',
} as const;

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
} as const;

export const radii = {
  sm: 12,
  md: 18,
  lg: 28,
  pill: 999,
} as const;

export const taskFilters: Array<{ label: string; value: TaskFilter }> = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'active' },
  { label: '已完成', value: 'completed' },
];

export const dateFilters: Array<{ label: string; value: DateFilter }> = [
  { label: '全部日期', value: 'all' },
  { label: '今天', value: 'today' },
  { label: '未来', value: 'upcoming' },
  { label: '已过期', value: 'overdue' },
];
