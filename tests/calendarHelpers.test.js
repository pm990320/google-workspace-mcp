// tests/calendarHelpers.test.js
import { describe, it, expect } from 'vitest';
import { buildEventTimes, formatEventType } from '../dist/tools/calendar.tools.js';

describe('buildEventTimes', () => {
  it('builds all-day dates with an exclusive end', () => {
    expect(buildEventTimes({ startDate: '2026-12-10', endDate: '2026-12-15' })).toEqual({
      start: { date: '2026-12-10' },
      end: { date: '2026-12-15' },
    });
  });

  it('builds timed events with a time zone', () => {
    expect(
      buildEventTimes({
        startDateTime: '2026-12-10T10:00:00',
        endDateTime: '2026-12-10T11:00:00',
        timeZone: 'Asia/Bangkok',
      })
    ).toEqual({
      start: { dateTime: '2026-12-10T10:00:00', timeZone: 'Asia/Bangkok' },
      end: { dateTime: '2026-12-10T11:00:00', timeZone: 'Asia/Bangkok' },
    });
  });

  it('refuses mixing dates and date-times', () => {
    expect(() =>
      buildEventTimes({ startDate: '2026-12-10', endDate: '2026-12-11', startDateTime: 'x' })
    ).toThrow(/not both/);
  });

  it('refuses an end on or before the start', () => {
    expect(() => buildEventTimes({ startDate: '2026-12-10', endDate: '2026-12-10' })).toThrow(
      /exclusive/
    );
  });

  it('refuses bad date formats and missing halves', () => {
    expect(() => buildEventTimes({ startDate: '10/12/2026', endDate: '2026-12-11' })).toThrow(
      /YYYY-MM-DD/
    );
    expect(() => buildEventTimes({ startDate: '2026-12-10' })).toThrow(/startDate and endDate/);
    expect(() => buildEventTimes({ startDateTime: '2026-12-10T10:00:00Z' })).toThrow(
      /startDateTime and endDateTime/
    );
  });
});

describe('formatEventType', () => {
  it('hides default events and marks Gmail events', () => {
    expect(formatEventType(undefined)).toBe('');
    expect(formatEventType('default')).toBe('');
    expect(formatEventType('fromGmail')).toContain('fromGmail');
    expect(formatEventType('outOfOffice')).toContain('outOfOffice');
  });
});
