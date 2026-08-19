import { prisma } from '../lib/prisma';
import { isSameDay, startOfDay } from '../utils/dateRanges';

// A streak day is any calendar day with at least one study session logged.
// Current streak = consecutive days counting back from today (or yesterday,
// so a streak isn't broken just because the person hasn't studied *yet*
// today). Longest streak scans the whole history.
export async function getStreak(userId: string) {
  const sessions = await prisma.studySession.findMany({
    where: { userId },
    select: { date: true },
    orderBy: { date: 'asc' },
  });

  if (sessions.length === 0) {
    return { currentStreak: 0, longestStreak: 0, daysStudied: 0 };
  }

  const dayTimestamps: number[] = sessions.map((s: (typeof sessions)[number]) =>
    startOfDay(s.date).getTime(),
  );
  const uniqueDays: number[] = Array.from(new Set(dayTimestamps)).sort(
    (a: number, b: number) => a - b,
  );

  let longestStreak = 1;
  let running = 1;
  for (let i = 1; i < uniqueDays.length; i++) {
    const diffDays = Math.round((uniqueDays[i] - uniqueDays[i - 1]) / 86_400_000);
    if (diffDays === 1) {
      running += 1;
    } else if (diffDays > 1) {
      running = 1;
    }
    longestStreak = Math.max(longestStreak, running);
  }

  // Walk backwards from today through the set of studied days.
  const studiedSet = new Set(uniqueDays);
  const today = startOfDay(new Date());
  let cursor = today.getTime();
  let currentStreak = 0;

  // If today has no session yet, the streak can still be "alive" as long
  // as yesterday was studied — start the walk from yesterday in that case.
  if (!studiedSet.has(cursor)) {
    cursor -= 86_400_000;
  }

  while (studiedSet.has(cursor)) {
    currentStreak += 1;
    cursor -= 86_400_000;
  }

  return {
    currentStreak,
    longestStreak,
    daysStudied: uniqueDays.length,
    studiedToday: uniqueDays.some((d) => isSameDay(new Date(d), today)),
  };
}
