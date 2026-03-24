import { ReactElement } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { spacing, colors } from '../constants/theme';
import { Task } from '../types/task';
import { TaskItem } from './TaskItem';

type TaskSectionProps = {
  tasks: Task[];
  header: ReactElement;
  emptyState: ReactElement;
  onToggleTask: (taskId: string) => void;
  onRemoveTask: (taskId: string) => void;
  onEditTask: (taskId: string) => void;
};

export function TaskSection({
  tasks,
  header,
  emptyState,
  onToggleTask,
  onRemoveTask,
  onEditTask,
}: TaskSectionProps) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggle={() => onToggleTask(item.id)}
          onRemove={() => onRemoveTask(item.id)}
          onEdit={() => onEditTask(item.id)}
        />
      )}
      ListHeaderComponent={
        <View>
          {header}
          <View style={styles.headingRow}>
            <Text style={styles.title}>任务清单</Text>
            <Text style={styles.count}>{tasks.length} 项</Text>
          </View>
        </View>
      }
      ListEmptyComponent={emptyState}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  count: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  listContent: {
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
});

