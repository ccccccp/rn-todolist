import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DateFilter, TaskFilter, colors, radii, spacing } from '../constants/theme';

type FilterTabsProps<T extends string> = {
  options: Array<{ label: string; value: T }>;
  activeValue: T;
  onChange: (value: T) => void;
  compact?: boolean;
};

export function FilterTabs<T extends TaskFilter | DateFilter>({
  options,
  activeValue,
  onChange,
  compact = false,
}: FilterTabsProps<T>) {
  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      {options.map((option) => {
        const isActive = option.value === activeValue;

        return (
          <Pressable
            key={option.value}
            style={[
              styles.tab,
              compact ? styles.tabCompact : styles.tabFill,
              isActive && styles.tabActive,
            ]}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  containerCompact: {
    flexWrap: 'wrap',
  },
  tab: {
    borderRadius: radii.pill,
    backgroundColor: '#eadfd2',
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 40,
  },
  tabFill: {
    flex: 1,
  },
  tabCompact: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
  },
  tabActive: {
    backgroundColor: colors.accent,
  },
  tabText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.textOnDark,
  },
});
