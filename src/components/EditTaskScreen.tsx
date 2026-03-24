import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';
import { TaskDraft } from '../hooks/useTodoList';
import { Task } from '../types/task';
import { TaskForm } from './TaskForm';

type EditTaskScreenProps = {
  task: Task;
  draft: TaskDraft;
  onChangeDraft: (nextValue: TaskDraft) => void;
  onBack: () => void;
  onSave: () => void;
};

export function EditTaskScreen({
  task,
  draft,
  onChangeDraft,
  onBack,
  onSave,
}: EditTaskScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={10}>
          <Text style={styles.backText}>返回</Text>
        </Pressable>
        <Pressable style={styles.saveButton} onPress={onSave}>
          <Text style={styles.saveText}>保存</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>Edit Task</Text>
        <Text style={styles.title}>单独编辑当前待办项</Text>
        <Text style={styles.description}>
          任务状态：{task.completed ? '已完成' : '进行中'}。你可以修改标题和详细内容。
        </Text>
        <TaskForm label="任务信息" value={draft} onChange={onChangeDraft} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  backText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  saveButton: {
    backgroundColor: colors.accent,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  saveText: {
    color: colors.textOnDark,
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.textSecondary,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
  },
  description: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
});
