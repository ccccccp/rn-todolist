import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';

type TaskComposerProps = {
  onPress: () => void;
};

export function TaskComposer({ onPress }: TaskComposerProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.heroCard}>
        <View style={styles.textBlock}>
          <Text style={styles.label}>新增任务</Text>
          <Text style={styles.description}>进入独立页面填写完整标题和详细内容。</Text>
        </View>
        <Pressable style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>去创建</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  heroCard: {
    backgroundColor: colors.panel,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.textOnDark,
    fontSize: 14,
    fontWeight: '700',
  },
});
