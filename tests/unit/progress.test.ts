import { describe, it, expect } from 'vitest';
import { emptyDoc, merge, exportJson, parseImport, migrate } from '../../src/lib/progress';
import { review, recallAt } from '../../src/lib/srs';
import { weekSummary, minimumDone, conceptMastery } from '../../src/lib/stats';
import { kstDay, weekStart } from '../../src/lib/dates';

describe('dates', () => {
  it('uses Korea time', () => {
    expect(kstDay('2027-01-03T15:30:00Z')).toBe('2027-01-04'); // 00:30 KST Monday
    expect(weekStart('2027-01-10')).toBe('2027-01-04'); // Sunday → Monday
  });
});

describe('srs + progress', () => {
  it('reviews a new unit and schedules it in the future', async () => {
    const now = new Date('2027-01-04T12:00:00Z');
    const d = await review(emptyDoc(), 'c/x', 3, now);
    expect(d.reviewLog).toHaveLength(1);
    expect(new Date(d.cards['c/x'].fsrs.dueAt).getTime()).toBeGreaterThan(now.getTime());
    const r = await recallAt(d, 'c/x', 1, now);
    expect(r).toBeGreaterThan(0);
    expect(r).toBeLessThanOrEqual(1);
    expect(await recallAt(d, 'c/never', 1, now)).toBe(0);
  });

  it('merge is a union of logs and keeps the newer card', async () => {
    const t1 = new Date('2027-01-04T12:00:00Z');
    const t2 = new Date('2027-01-05T12:00:00Z');
    const base = emptyDoc();
    const a = await review(base, 'c/x', 3, t1);
    const b = await review({ ...base, deviceId: 'other' }, 'c/x', 1, t2);
    const m1 = merge(a, b);
    const m2 = merge(b, a);
    expect(m1.reviewLog).toHaveLength(2);
    expect(m1.cards['c/x'].updatedAt).toBe(t2.toISOString());
    expect(m2.cards['c/x'].updatedAt).toBe(t2.toISOString());
    expect(merge(m1, m1).reviewLog).toHaveLength(2);
  });

  it('export → import round-trips', async () => {
    const d = await review(emptyDoc(), 'c/x', 3, new Date('2027-01-04T12:00:00Z'));
    const back = parseImport(exportJson(d));
    expect(back.reviewLog).toEqual(d.reviewLog);
    expect(back.cards).toEqual(d.cards);
  });

  it('rejects files from a future version', () => {
    expect(() => migrate({ schemaVersion: 999 })).toThrow();
  });
});

describe('stats', () => {
  it('counts the day minimum and the study week', async () => {
    let d = emptyDoc();
    const t = new Date('2027-01-06T12:00:00Z'); // Wed KST
    for (let i = 0; i < 10; i++) d = await review(d, `c/u${i}`, 3, t);
    expect(minimumDone(d, '2027-01-06').done).toBe(true);
    const w = weekSummary(d, t);
    expect(w.thisWeek).toBe(1);
    expect(w.week[2].studied).toBe(true);
  });

  it('mastery is 0 for an untouched concept and grows after reviews', async () => {
    const idx = [{ id: 'c', title: 'c', goals: ['saa' as const], module: 'm', unitIds: ['c/a'], questionIds: [] }];
    const now = new Date('2027-01-04T12:00:00Z');
    expect((await conceptMastery(emptyDoc(), idx, now)).get('c')!.mastery).toBe(0);
    const d = await review(emptyDoc(), 'c/a', 3, now);
    expect((await conceptMastery(d, idx, now)).get('c')!.mastery).toBeGreaterThan(0);
  });
});
