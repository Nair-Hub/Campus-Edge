function parseCsvList(str) {
  if (!str || typeof str !== 'string') return [];
  return str
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildRecommendations({ questions, submissions, targetCompaniesStr, limit = 5 }) {
  const questionById = new Map(questions.map((q) => [q.id, q]));
  const solvedIds = new Set(
    submissions.filter((s) => Boolean(s.is_correct)).map((s) => s.question_id)
  );

  // Aggregate accuracy per sub-topic from actual submissions
  const subTopicStats = new Map();
  for (const sub of submissions) {
    const q = questionById.get(sub.question_id);
    if (!q) continue;
    const entry = subTopicStats.get(q.sub_topic) || {
      subTopic: q.sub_topic,
      attempts: 0,
      correct: 0,
    };
    entry.attempts += 1;
    if (sub.is_correct) entry.correct += 1;
    subTopicStats.set(q.sub_topic, entry);
  }

  const weakSubTopics = Array.from(subTopicStats.values())
    .map((s) => ({ ...s, accuracy: s.correct / s.attempts }))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);

  const targetCompanies = parseCsvList(targetCompaniesStr);
  const picked = [];
  const pickedIds = new Set();

  const addRec = (q, reason) => {
    if (picked.length >= limit || pickedIds.has(q.id)) return false;
    pickedIds.add(q.id);
    picked.push({
      question: q,
      recommendation_reason: reason,
      is_completed: solvedIds.has(q.id),
    });
    return true;
  };

  // 1. Weakest sub-topics (lowest submission accuracy) first, prioritizing unsolved questions
  for (const stat of weakSubTopics) {
    if (picked.length >= limit) break;
    if (stat.accuracy >= 1) continue;
    const pct = Math.round(stat.accuracy * 100);
    const candidates = questions.filter(
      (q) => q.sub_topic === stat.subTopic && !solvedIds.has(q.id)
    );
    for (const q of candidates) {
      addRec(
        q,
        `Weak sub-topic: ${stat.subTopic} (${pct}% accuracy in ${stat.attempts} attempt${stat.attempts === 1 ? '' : 's'})`
      );
      if (picked.length >= limit) break;
    }
  }

  // 2. Unsolved questions whose company_tags match target companies
  if (picked.length < limit && targetCompanies.length > 0) {
    for (const q of questions) {
      if (picked.length >= limit) break;
      if (solvedIds.has(q.id) || pickedIds.has(q.id)) continue;
      const qTags = parseCsvList(q.company_tags);
      const matched = targetCompanies.find((tc) =>
        qTags.some((tag) => tag.toLowerCase() === tc.toLowerCase())
      );
      if (matched) {
        addRec(q, `Matches target company: ${matched}`);
      }
    }
  }

  // 3. Remaining unsolved questions
  for (const q of questions) {
    if (picked.length >= limit) break;
    if (!solvedIds.has(q.id)) {
      addRec(q, `Unsolved ${q.category} practice (${q.sub_topic})`);
    }
  }

  // 4. Review solved questions if all questions are already solved
  for (const q of questions) {
    if (picked.length >= limit) break;
    addRec(q, `Review solved question (${q.sub_topic})`);
  }

  return picked;
}

function computeAnalytics({ questions, submissions, targetCompaniesStr }) {
  const questionById = new Map(questions.map((q) => [q.id, q]));
  const solvedIds = new Set(
    submissions.filter((s) => Boolean(s.is_correct)).map((s) => s.question_id)
  );

  const topicMap = new Map();
  for (const q of questions) {
    const key = `${q.category}::${q.sub_topic}`;
    const entry = topicMap.get(key) || {
      category: q.category,
      subTopic: q.sub_topic,
      totalQuestions: 0,
      solvedQuestions: 0,
      attempts: 0,
      correctAttempts: 0,
    };
    entry.totalQuestions += 1;
    if (solvedIds.has(q.id)) entry.solvedQuestions += 1;
    topicMap.set(key, entry);
  }

  for (const sub of submissions) {
    const q = questionById.get(sub.question_id);
    if (!q) continue;
    const key = `${q.category}::${q.sub_topic}`;
    const entry = topicMap.get(key);
    if (!entry) continue;
    entry.attempts += 1;
    if (sub.is_correct) entry.correctAttempts += 1;
  }

  const topicStats = Array.from(topicMap.values())
    .map((item) => ({
      ...item,
      accuracyPct: item.attempts > 0 ? Math.round((item.correctAttempts / item.attempts) * 100) : null,
      completionPct:
        item.totalQuestions > 0
          ? Math.round((item.solvedQuestions / item.totalQuestions) * 100)
          : 0,
    }))
    .sort((a, b) => {
      if (a.attempts > 0 && b.attempts === 0) return -1;
      if (a.attempts === 0 && b.attempts > 0) return 1;
      if (a.accuracyPct !== null && b.accuracyPct !== null && a.accuracyPct !== b.accuracyPct) {
        return a.accuracyPct - b.accuracyPct;
      }
      return a.subTopic.localeCompare(b.subTopic);
    });

  const targetCompanies = parseCsvList(targetCompaniesStr);
  const companyReadiness = targetCompanies.map((company) => {
    const tagged = questions.filter((q) =>
      parseCsvList(q.company_tags).some((tag) => tag.toLowerCase() === company.toLowerCase())
    );
    const total = tagged.length;
    const solved = tagged.filter((q) => solvedIds.has(q.id)).length;
    const readinessPct = total > 0 ? Math.round((solved / total) * 100) : 0;
    return {
      company,
      solved,
      total,
      readinessPct,
    };
  });

  return { topicStats, companyReadiness };
}

module.exports = {
  parseCsvList,
  buildRecommendations,
  computeAnalytics,
};
