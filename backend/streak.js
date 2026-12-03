const IST_TIMEZONE = 'Asia/Kolkata';

const istFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: IST_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function getIstDateStr(date = new Date()) {
  const parts = istFormatter.formatToParts(date);
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') map[part.type] = part.value;
  }
  return `${map.year}-${map.month}-${map.day}`;
}

function getPreviousIstDateStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcMs = Date.UTC(y, m - 1, d) - 24 * 60 * 60 * 1000;
  const prev = new Date(utcMs);
  const yyyy = prev.getUTCFullYear();
  const mm = String(prev.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(prev.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getEffectiveStreak(user, todayStr) {
  if (!user || !user.last_completed_date) return 0;
  const yesterdayStr = getPreviousIstDateStr(todayStr);
  if (user.last_completed_date === todayStr || user.last_completed_date === yesterdayStr) {
    return user.current_streak || 0;
  }
  return 0;
}

function evaluateGoalAndStreak({ user, goal, todayStr }) {
  const targetDsa = Number(goal.target_dsa_count || 0);
  const targetApt = Number(goal.target_aptitude_count || 0);
  const completedDsa = Number(goal.completed_dsa_count || 0);
  const completedApt = Number(goal.completed_aptitude_count || 0);

  const wasCompleted = Boolean(goal.is_completed);
  const isNowCompleted = completedDsa >= targetDsa && completedApt >= targetApt;

  let currentStreak = getEffectiveStreak(user, todayStr);
  let bestStreak = Number(user.best_streak || 0);
  let lastCompletedDate = user.last_completed_date || null;
  let streakIncremented = false;

  if (!wasCompleted && isNowCompleted) {
    const yesterdayStr = getPreviousIstDateStr(todayStr);
    if (lastCompletedDate === todayStr) {
      // Already counted today
    } else if (lastCompletedDate === yesterdayStr) {
      currentStreak += 1;
      streakIncremented = true;
    } else {
      currentStreak = 1;
      streakIncremented = true;
    }
    lastCompletedDate = todayStr;
    bestStreak = Math.max(bestStreak, currentStreak);
  }

  return {
    isGoalCompleted: isNowCompleted,
    streakIncremented,
    currentStreak,
    bestStreak,
    lastCompletedDate,
  };
}

module.exports = {
  IST_TIMEZONE,
  getIstDateStr,
  getPreviousIstDateStr,
  getEffectiveStreak,
  evaluateGoalAndStreak,
};
