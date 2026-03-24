import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';

type HeaderCardProps = {
  totalTasks: number;
  remainingTasks: number;
  completedCount: number;
  progress: number;
};

export function HeaderCard({
  totalTasks,
  remainingTasks,
  completedCount,
  progress,
}: HeaderCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.textBlock}>
          <Text style={styles.eyebrow}>Today's Focus</Text>
          <Text style={styles.title}>把计划收拢成清晰的一天</Text>
          <Text style={styles.subtitle}>
            {remainingTasks === 0
              ? '所有事项都已经处理完成。'
              : `还有 ${remainingTasks} 项待处理，继续保持节奏。`}
          </Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeValue}>{Math.round(progress * 100)}%</Text>
        </View>
      </View>
      <View style={styles.progressTrack}>
        <View
          style={[styles.progressFill, { width: `${Math.max(progress * 100, 8)}%` }]}
        />
      </View>
      <View style={styles.metrics}>
        <Metric label="总任务" value={totalTasks} />
        <Metric label="已完成" value={completedCount} />
        <Metric label="待处理" value={remainingTasks} />
      </View>
    </View>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.metricItem}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  textBlock: {
    flex: 1,
  },
  eyebrow: {
    color: '#d8c9b7',
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.textOnDark,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: '#d9d1c7',
    fontSize: 15,
    lineHeight: 22,
  },
  badge: {
    minWidth: 84,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: '#2b3f38',
    alignItems: 'center',
  },
  badgeValue: {
    color: colors.textOnDark,
    fontSize: 22,
    fontWeight: '700',
  },
  progressTrack: {
    height: 10,
    marginTop: spacing.lg,
    borderRadius: radii.pill,
    backgroundColor: '#304740',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
  },
  metrics: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  metricItem: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: '#2b3f38',
  },
  metricValue: {
    color: colors.textOnDark,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  metricLabel: {
    color: '#ccbfae',
    fontSize: 13,
  },
});

