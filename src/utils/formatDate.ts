const MONTH_DAY = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
});

const FULL_DATE = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

export const formatDate = (date: string) => FULL_DATE.format(new Date(date));

export const formatMonthDay = (date: string) => MONTH_DAY.format(new Date(date));

export const getYear = (date: string) => String(new Date(date).getFullYear());
