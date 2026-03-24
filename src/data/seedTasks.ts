import { Task } from '../types/task';

const now = Date.now();
const oneDay = 24 * 60 * 60 * 1000;

export const seedTasks: Task[] = [
  {
    id: 'task-1',
    title: '整理今天的优先事项',
    content: '把会议、设计修改和发布检查按优先级重新排序。',
    completed: false,
    createdAt: 1,
    dueDate: now,
  },
  {
    id: 'task-2',
    title: '完成首页视觉样式调整',
    content: '确认标题层级、卡片留白和高亮按钮的色彩对比。',
    completed: true,
    createdAt: 2,
    dueDate: now + oneDay,
  },
  {
    id: 'task-3',
    title: '确认下周需求评审时间',
    content: '和产品、开发、测试同步可用时间，避免冲突。',
    completed: false,
    createdAt: 3,
    dueDate: now - oneDay,
  },
];
