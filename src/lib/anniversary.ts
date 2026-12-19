import { addYears, differenceInCalendarDays, differenceInMonths, differenceInYears, isValid, parseISO } from 'date-fns';

export function calculateAnniversary(value: string, now: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const wedding = parseISO(value);
  if (!isValid(wedding) || wedding > now) return null;
  const years = differenceInYears(now, wedding);
  const months = differenceInMonths(now, wedding);
  let next = addYears(wedding, now.getFullYear() - wedding.getFullYear());
  const isToday = differenceInCalendarDays(next, now) === 0;
  if (next <= now) next = addYears(wedding, now.getFullYear() - wedding.getFullYear() + 1);
  const seconds = Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000));
  return { years, months, days: differenceInCalendarDays(now, wedding), isToday, next,
    remainingDays: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
