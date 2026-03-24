import { useRef } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, radii, spacing } from '../constants/theme';
import { formatDateLabel, isOverdue, isToday } from '../utils/date';
import { Task } from '../types/task';

type TaskItemProps = {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
  onEdit: () => void;
};

const SWIPE_LIMIT = 96;

export function TaskItem({ task, onToggle, onRemove, onEdit }: TaskItemProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const dueToday = isToday(task.dueDate);
  const overdue = isOverdue(task.dueDate) && !task.completed;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        const horizontalDistance = Math.abs(gestureState.dx);
        const verticalDistance = Math.abs(gestureState.dy);

        return horizontalDistance > 16 && horizontalDistance > verticalDistance * 1.3;
      },
      onPanResponderMove: (_, gestureState) => {
        const nextX = Math.max(Math.min(gestureState.dx, SWIPE_LIMIT), -SWIPE_LIMIT);
        translateX.setValue(nextX);
      },
      onPanResponderTerminationRequest: () => true,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx >= 72) {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          onToggle();
          return;
        }

        if (gestureState.dx <= -72) {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          onRemove();
          return;
        }

        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    }),
  ).current;

  return (
    <View style={styles.swipeWrap}>
      <View style={styles.actionRail}>
        <View style={[styles.actionHint, styles.actionSuccess]}>
          <Text style={styles.actionText}>右滑完成</Text>
        </View>
        <View style={[styles.actionHint, styles.actionDanger]}>
          <Text style={styles.actionText}>左滑删除</Text>
        </View>
      </View>
      <Animated.View
        style={[styles.card, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <Pressable
          style={[styles.check, task.completed && styles.checkCompleted]}
          onPress={onToggle}
        >
          {task.completed ? <View style={styles.checkDot} /> : null}
        </Pressable>
        <Pressable style={styles.content} onPress={onEdit}>
          <Text style={[styles.title, task.completed && styles.titleCompleted]}>
            {task.title}
          </Text>
          <Text
            style={[styles.body, task.completed && styles.titleCompleted]}
            numberOfLines={2}
          >
            {task.content || '暂无详细内容'}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.caption}>
              {task.completed ? '已完成，点击可继续编辑' : '点击进入独立编辑页'}
            </Text>
            <View
              style={[
                styles.dateBadge,
                overdue && styles.dateBadgeOverdue,
                dueToday && styles.dateBadgeToday,
              ]}
            >
              <Text
                style={[
                  styles.dateBadgeText,
                  overdue && styles.dateBadgeTextOverdue,
                  dueToday && styles.dateBadgeTextToday,
                ]}
              >
                {task.dueDate ? `截止 ${formatDateLabel(task.dueDate)}` : '未设日期'}
              </Text>
            </View>
          </View>
        </Pressable>
        <Pressable style={styles.editButton} onPress={onEdit}>
          <Text style={styles.editText}>编辑</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  swipeWrap: {
    marginBottom: spacing.sm,
  },
  actionRail: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  actionHint: {
    width: 112,
    borderRadius: radii.md,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  actionSuccess: {
    backgroundColor: '#dcefe0',
    alignItems: 'flex-start',
  },
  actionDanger: {
    backgroundColor: '#f8ddda',
    alignItems: 'flex-end',
  },
  actionText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.panel,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff6f1',
  },
  checkCompleted: {
    backgroundColor: colors.accent,
  },
  checkDot: {
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.textOnDark,
  },
  content: {
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  titleCompleted: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  body: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  caption: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 13,
  },
  dateBadge: {
    borderRadius: radii.pill,
    backgroundColor: '#efe6d6',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  dateBadgeToday: {
    backgroundColor: '#fbe5b7',
  },
  dateBadgeOverdue: {
    backgroundColor: '#f8ddda',
  },
  dateBadgeText: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  dateBadgeTextToday: {
    color: '#8a5a00',
  },
  dateBadgeTextOverdue: {
    color: colors.danger,
  },
  editButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: '#f9ede8',
  },
  editText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
});
