const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getIstDateStr,
  getPreviousIstDateStr,
  getEffectiveStreak,
  evaluateGoalAndStreak,
} = require('../streak');

test('IST date rollover happens at 00:00 IST (18:30 UTC), not 00:00 UTC', () => {
  // 18:29 UTC on Dec 3 is 23:59 IST on Dec 3
  assert.equal(getIstDateStr(new Date('2026-12-03T18:29:00.000Z')), '2026-12-03');
  // 18:31 UTC on Dec 3 is 00:01 IST on Dec 4
  assert.equal(getIstDateStr(new Date('2026-12-03T18:31:00.000Z')), '2026-12-04');
  // 00:10 UTC on Dec 4 is 05:40 IST on Dec 4 (same IST day)
  assert.equal(getIstDateStr(new Date('2026-12-04T00:10:00.000Z')), '2026-12-04');
  assert.equal(getPreviousIstDateStr('2026-12-01'), '2026-11-30');
});

test('Streak increments only when both DSA and Aptitude targets are met', () => {
  const user = { current_streak: 3, best_streak: 5, last_completed_date: '2026-12-03' };

  const onlyDsa = evaluateGoalAndStreak({
    user,
    todayStr: '2026-12-04',
    goal: {
      target_dsa_count: 2,
      target_aptitude_count: 5,
      completed_dsa_count: 2,
      completed_aptitude_count: 4,
      is_completed: 0,
    },
  });
  assert.equal(onlyDsa.isGoalCompleted, false);
  assert.equal(onlyDsa.streakIncremented, false);
  assert.equal(onlyDsa.currentStreak, 3);

  const onlyApt = evaluateGoalAndStreak({
    user,
    todayStr: '2026-12-04',
    goal: {
      target_dsa_count: 2,
      target_aptitude_count: 5,
      completed_dsa_count: 1,
      completed_aptitude_count: 5,
      is_completed: 0,
    },
  });
  assert.equal(onlyApt.isGoalCompleted, false);
  assert.equal(onlyApt.streakIncremented, false);

  const bothMet = evaluateGoalAndStreak({
    user,
    todayStr: '2026-12-04',
    goal: {
      target_dsa_count: 2,
      target_aptitude_count: 5,
      completed_dsa_count: 2,
      completed_aptitude_count: 5,
      is_completed: 0,
    },
  });
  assert.equal(bothMet.isGoalCompleted, true);
  assert.equal(bothMet.streakIncremented, true);
  assert.equal(bothMet.currentStreak, 4);
  assert.equal(bothMet.bestStreak, 5);
  assert.equal(bothMet.lastCompletedDate, '2026-12-04');
});

test('Streak resets to 0 when a day is missed and restarts at 1 upon completion', () => {
  const missedUser = { current_streak: 6, best_streak: 6, last_completed_date: '2026-12-01' };

  assert.equal(getEffectiveStreak(missedUser, '2026-12-03'), 0);
  assert.equal(getEffectiveStreak(missedUser, '2026-12-02'), 6);

  const completedAfterGap = evaluateGoalAndStreak({
    user: missedUser,
    todayStr: '2026-12-03',
    goal: {
      target_dsa_count: 1,
      target_aptitude_count: 1,
      completed_dsa_count: 1,
      completed_aptitude_count: 1,
      is_completed: 0,
    },
  });

  assert.equal(completedAfterGap.isGoalCompleted, true);
  assert.equal(completedAfterGap.streakIncremented, true);
  assert.equal(completedAfterGap.currentStreak, 1);
  assert.equal(completedAfterGap.bestStreak, 6);
});
