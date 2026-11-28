export const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Monday-first month layout. */
export function monthLayout(month: Date) {
  const year = month.getFullYear();
  const index = month.getMonth();
  return {
    leadingBlanks: (new Date(year, index, 1).getDay() + 6) % 7,
    daysInMonth: new Date(year, index + 1, 0).getDate(),
  };
}

export const toDateKey = (month: Date, day: number) =>
  `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

export const shiftMonth = (month: Date, delta: number) =>
  new Date(month.getFullYear(), month.getMonth() + delta, 1);
