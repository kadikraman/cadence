import { describe, expect, test } from 'bun:test';
import {
  formatDaysAgo,
  formatDaysUntil,
  formatDayPhrase,
  formatHistoryDay,
  formatShortDay,
  MS_DAY,
} from './taskUtils';

const today = new Date(2026, 9, 1).getTime();

describe('formatShortDay', () => {
  test('formats weekday, month and day', () => {
    expect(formatShortDay(today)).toBe('Thu, Oct 1');
  });
});

describe('formatDayPhrase', () => {
  test('uses relative words for the last week', () => {
    expect(formatDayPhrase(today, today)).toBe('today');
    expect(formatDayPhrase(today - MS_DAY, today)).toBe('yesterday');
    expect(formatDayPhrase(today - 2 * MS_DAY, today)).toBe('2 days ago');
    expect(formatDayPhrase(today - 6 * MS_DAY, today)).toBe('6 days ago');
  });

  test('falls back to the short date with an optional prefix', () => {
    expect(formatDayPhrase(today - 10 * MS_DAY, today)).toBe('Mon, Sep 21');
    expect(formatDayPhrase(today - 10 * MS_DAY, today, 'on ')).toBe(
      'on Mon, Sep 21'
    );
  });

  test('ignores the time of day', () => {
    expect(formatDayPhrase(today - MS_DAY + 15 * 3600000, today)).toBe(
      'yesterday'
    );
  });
});

describe('formatDaysAgo', () => {
  test('counts exact days for the first two months', () => {
    expect(formatDaysAgo(today, today)).toBe('Today');
    expect(formatDaysAgo(today - MS_DAY, today)).toBe('Yesterday');
    expect(formatDaysAgo(today - 8 * MS_DAY, today)).toBe('8 days ago');
    expect(formatDaysAgo(today - 59 * MS_DAY, today)).toBe('59 days ago');
  });

  test('rounds to months, then years', () => {
    expect(formatDaysAgo(today - 90 * MS_DAY, today)).toBe('3 months ago');
    expect(formatDaysAgo(today - 400 * MS_DAY, today)).toBe('1 year ago');
    expect(formatDaysAgo(today - 800 * MS_DAY, today)).toBe('2 years ago');
  });
});

describe('formatDaysUntil', () => {
  test('words the days left or overdue', () => {
    expect(formatDaysUntil(13)).toBe('in 13 days');
    expect(formatDaysUntil(1)).toBe('Tomorrow');
    expect(formatDaysUntil(0)).toBe('Today');
    expect(formatDaysUntil(-1)).toBe('1 day overdue');
    expect(formatDaysUntil(-4)).toBe('4 days overdue');
  });
});

describe('formatHistoryDay', () => {
  test('adds the year only outside the current year', () => {
    expect(formatHistoryDay(today - 10 * MS_DAY, today)).toBe('Mon, Sep 21');
    expect(formatHistoryDay(new Date(2025, 11, 5).getTime(), today)).toBe(
      'Fri, Dec 5, 2025'
    );
  });
});
