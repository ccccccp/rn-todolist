import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radii, spacing } from '../constants/theme';
import { TaskDraft } from '../hooks/useTodoList';
import {
  formatDateInputValue,
  formatDateLabel,
  getTomorrowTimestamp,
  parseDateInputValue,
} from '../utils/date';

type TaskFormProps = {
  label: string;
  value: TaskDraft;
  onChange: (nextValue: TaskDraft) => void;
};

export function TaskForm({ label, value, onChange }: TaskFormProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [webDateInput, setWebDateInput] = useState(formatDateInputValue(value.dueDate));

  useEffect(() => {
    setWebDateInput(formatDateInputValue(value.dueDate));
  }, [value.dueDate]);

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS !== 'ios') {
      setShowPicker(false);
    }

    if (event.type === 'dismissed' || !selectedDate) {
      return;
    }

    onChange({ ...value, dueDate: selectedDate.getTime() });
  };

  const handleWebDateChange = (text: string) => {
    setWebDateInput(text);

    if (!text.trim()) {
      onChange({ ...value, dueDate: null });
      return;
    }

    const parsedDate = parseDateInputValue(text);

    if (parsedDate !== null) {
      onChange({ ...value, dueDate: parsedDate });
    }
  };

  const hasWebDateError = Platform.OS === 'web' && webDateInput.trim().length > 0
    && parseDateInputValue(webDateInput) === null;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value.title}
        onChangeText={(title) => onChange({ ...value, title })}
        placeholder="输入任务标题"
        placeholderTextColor={colors.textSecondary}
        style={styles.titleInput}
      />
      <TextInput
        value={value.content}
        onChangeText={(content) => onChange({ ...value, content })}
        placeholder="补充任务说明、备注或执行细节"
        placeholderTextColor={colors.textSecondary}
        style={styles.contentInput}
        multiline
        textAlignVertical="top"
      />
      <View style={styles.dateSection}>
        <Text style={styles.dateLabel}>截止日期</Text>
        {Platform.OS === 'web' ? (
          <>
            <TextInput
              value={webDateInput}
              onChangeText={handleWebDateChange}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.webDateInput, hasWebDateError && styles.webDateInputError]}
            />
            <Text style={styles.helperText}>
              {hasWebDateError
                ? '请输入有效日期，例如 2026-03-24'
                : value.dueDate
                  ? `当前日期：${formatDateLabel(value.dueDate)}`
                  : '格式：YYYY-MM-DD，例如 2026-03-24'}
            </Text>
          </>
        ) : (
          <>
            <View style={styles.dateActions}>
              <Pressable style={styles.dateButton} onPress={() => setShowPicker(true)}>
                <Text style={styles.dateButtonText}>
                  {value.dueDate ? `已选 ${formatDateLabel(value.dueDate)}` : '选择日期'}
                </Text>
              </Pressable>
              <Pressable
                style={styles.secondaryButton}
                onPress={() => onChange({ ...value, dueDate: getTomorrowTimestamp() })}
              >
                <Text style={styles.secondaryButtonText}>明天</Text>
              </Pressable>
              <Pressable
                style={styles.secondaryButton}
                onPress={() => onChange({ ...value, dueDate: null })}
              >
                <Text style={styles.secondaryButtonText}>清除</Text>
              </Pressable>
            </View>
            {showPicker ? (
              <DateTimePicker
                value={new Date(value.dueDate ?? Date.now())}
                mode="date"
                display={Platform.OS === 'ios' ? 'inline' : 'default'}
                onChange={handleDateChange}
              />
            ) : null}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  titleInput: {
    minHeight: 56,
    backgroundColor: colors.panel,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 16,
    color: colors.textPrimary,
  },
  contentInput: {
    minHeight: 128,
    backgroundColor: colors.panel,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  dateSection: {
    backgroundColor: colors.panel,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  dateLabel: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  dateActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dateButton: {
    backgroundColor: colors.accent,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  dateButtonText: {
    color: colors.textOnDark,
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#f1e6da',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  secondaryButtonText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  webDateInput: {
    minHeight: 52,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 15,
    color: colors.textPrimary,
  },
  webDateInputError: {
    borderColor: colors.danger,
  },
  helperText: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
});
