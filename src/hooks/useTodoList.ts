import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';

import { DateFilter, TaskFilter } from '../constants/theme';
import { seedTasks } from '../data/seedTasks';
import { isOverdue, isToday, isUpcoming } from '../utils/date';
import { Task } from '../types/task';

const STORAGE_KEY = 'todo-list-storage-v2';

export type TaskDraft = {
  title: string;
  content: string;
  dueDate: number | null;
};

const emptyDraft: TaskDraft = {
  title: '',
  content: '',
  dueDate: null,
};

const normalizeTask = (task: Task): Task => ({
  id: String(task.id),
  title: typeof task.title === 'string' ? task.title : '',
  content: typeof task.content === 'string' ? task.content : '',
  completed: Boolean(task.completed),
  createdAt:
    typeof task.createdAt === 'number' && Number.isFinite(task.createdAt)
      ? task.createdAt
      : Date.now(),
  dueDate:
    typeof task.dueDate === 'number' && Number.isFinite(task.dueDate)
      ? task.dueDate
      : null,
});

const createTask = (draft: TaskDraft): Task => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
  title: draft.title.trim(),
  content: draft.content.trim(),
  dueDate: draft.dueDate,
  completed: false,
  createdAt: Date.now(),
});

const taskStatusFilterMap: Record<TaskFilter, (task: Task) => boolean> = {
  all: () => true,
  active: (task) => !task.completed,
  completed: (task) => task.completed,
};

const taskDateFilterMap: Record<DateFilter, (task: Task) => boolean> = {
  all: () => true,
  today: (task) => isToday(task.dueDate),
  upcoming: (task) => isUpcoming(task.dueDate),
  overdue: (task) => isOverdue(task.dueDate) && !task.completed,
};

export function useTodoList() {
  const [tasks, setTasks] = useState<Task[]>(seedTasks);
  const [isHydrated, setIsHydrated] = useState(false);
  const [composerDraft, setComposerDraft] = useState<TaskDraft>(emptyDraft);
  const [editorDraft, setEditorDraft] = useState<TaskDraft>(emptyDraft);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('active');
  const [activeDateFilter, setActiveDateFilter] = useState<DateFilter>('today');
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  useEffect(() => {
    const hydrateTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedTasks) {
          const parsedTasks = JSON.parse(savedTasks) as Task[];
          setTasks(parsedTasks.map(normalizeTask));
        }
      } catch {
        setTasks(seedTasks);
      } finally {
        setIsHydrated(true);
      }
    };

    hydrateTasks();
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch(() => undefined);
  }, [isHydrated, tasks]);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );

  const visibleTasks = useMemo(
    () =>
      tasks
        .filter(taskStatusFilterMap[activeFilter])
        .filter(taskDateFilterMap[activeDateFilter])
        .sort((left, right) => {
          if (left.dueDate === null && right.dueDate === null) {
            return right.createdAt - left.createdAt;
          }

          if (left.dueDate === null) {
            return 1;
          }

          if (right.dueDate === null) {
            return -1;
          }

          return left.dueDate - right.dueDate;
        }),
    [activeDateFilter, activeFilter, tasks],
  );

  const editingTask = useMemo(
    () => tasks.find((task) => task.id === editingTaskId) ?? null,
    [editingTaskId, tasks],
  );

  const totalTasks = tasks.length;
  const remainingTasks = totalTasks - completedCount;
  const progress = totalTasks === 0 ? 0 : completedCount / totalTasks;

  const resetComposerDraft = () => {
    setComposerDraft(emptyDraft);
  };

  const addTask = () => {
    if (!composerDraft.title.trim()) {
      return false;
    }

    setTasks((current) => [createTask(composerDraft), ...current]);
    resetComposerDraft();
    return true;
  };

  const toggleTask = (taskId: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const removeTask = (taskId: string) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));

    if (editingTaskId === taskId) {
      setEditingTaskId(null);
      setEditorDraft(emptyDraft);
    }
  };

  const openEditor = (taskId: string) => {
    const targetTask = tasks.find((task) => task.id === taskId);

    if (!targetTask) {
      return false;
    }

    setEditingTaskId(taskId);
    setEditorDraft({
      title: targetTask.title,
      content: targetTask.content,
      dueDate: targetTask.dueDate,
    });
    return true;
  };

  const closeEditor = () => {
    setEditingTaskId(null);
    setEditorDraft(emptyDraft);
  };

  const saveEditingTask = () => {
    if (!editingTaskId || !editorDraft.title.trim()) {
      return false;
    }

    setTasks((current) =>
      current.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              title: editorDraft.title.trim(),
              content: editorDraft.content.trim(),
              dueDate: editorDraft.dueDate,
            }
          : task,
      ),
    );
    closeEditor();
    return true;
  };

  return {
    composerDraft,
    editorDraft,
    activeFilter,
    activeDateFilter,
    visibleTasks,
    completedCount,
    progress,
    totalTasks,
    remainingTasks,
    isHydrated,
    editingTask,
    setComposerDraft,
    setEditorDraft,
    setActiveFilter,
    setActiveDateFilter,
    addTask,
    resetComposerDraft,
    toggleTask,
    removeTask,
    openEditor,
    closeEditor,
    saveEditingTask,
  };
}
