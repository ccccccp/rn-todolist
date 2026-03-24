import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';

export function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>当前筛选下没有任务</Text>
      <Text style={styles.description}>
        试着切换筛选条件，或者新增一条今天最重要的事项。
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
});

