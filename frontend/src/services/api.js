const API_BASE_URL = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'same-origin',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const fetchSession = () => request('/auth/session');

export const login = (password) =>
  request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });

export const logout = () =>
  request('/auth/logout', {
    method: 'POST',
  });

export const fetchDashboardStats = () => request('/dashboard/stats');

export const updateDailyGoalTarget = (targetDsa, targetAptitude) =>
  request('/goals/update', {
    method: 'POST',
    body: JSON.stringify({ targetDsa, targetAptitude }),
  });

export const fetchAiRecommendations = () => request('/questions/recommendations');

export const fetchQuestions = (category = 'ALL', difficulty = 'ALL', search = '') => {
  const query = new URLSearchParams({ category, difficulty, search }).toString();
  return request(`/questions?${query}`);
};

export const submitQuestionSolution = (
  questionId,
  submittedCode = null,
  selectedOptionIndex = null,
  language = 'javascript'
) =>
  request('/questions/solve', {
    method: 'POST',
    body: JSON.stringify({ questionId, submittedCode, selectedOptionIndex, language }),
  });
