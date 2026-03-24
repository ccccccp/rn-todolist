import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';
import { TaskDraft } from '../hooks/useTodoList';
import { TaskForm } from './TaskForm';

type AddTaskScreenProps = {
  draft: TaskDraft;
  onChangeDraft: (value: TaskDraft) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export function AddTaskScreen({
  draft,
  onChangeDraft,
  onBack,
  onSubmit,
}: AddTaskScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={10}>
          <Text style={styles.backText}>返回</Text>
        </Pressable>
        <Pressable style={styles.saveButton} onPress={onSubmit}>
          <Text style={styles.saveText}>创建</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>New Task</Text>
        <Text style={styles.title}>新增一条待办事项</Text>
        <Text style={styles.description}>
          单独页面更适合填写完整标题、详细内容和截止日期。
        </Text>
        <TaskForm label="任务内容" value={draft} onChange={onChangeDraft} />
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
    gap: spacing.md,
    paddingBottom: spacing.xl,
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
