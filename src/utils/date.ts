const oneDay = 24 * 60 * 60 * 1000;

export function getStartOfDay(timestamp: number) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

export function isSameDay(timestamp: number, compareTimestamp: number) {
  return getStartOfDay(timestamp) === getStartOfDay(compareTimestamp);
}

export function formatDateLabel(timestamp: number | null) {
  if (!timestamp) {
    return '未设置日期';
  }

  const date = new Date(timestamp);
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${month}/${day}`;
}

export function formatDateInputValue(timestamp: number | null) {
  if (!timestamp) {
    return '';
  }

  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateInputValue(value: string) {
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) {
    return null;
  }

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date.getTime();
}

export function isOverdue(timestamp: number | null, now = Date.now()) {
  if (!timestamp) {
    return false;
  }

  return getStartOfDay(timestamp) < getStartOfDay(now);
}

export function isUpcoming(timestamp: number | null, now = Date.now()) {
  if (!timestamp) {
    return false;
  }

  return getStartOfDay(timestamp) > getStartOfDay(now);
}

export function isToday(timestamp: number | null, now = Date.now()) {
  if (!timestamp) {
    return false;
  }

  return isSameDay(timestamp, now);
}

export function getTomorrowTimestamp(now = Date.now()) {
  return getStartOfDay(now) + oneDay;
}
