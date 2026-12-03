// Standard API Data Fetching Service for Placement Prep Platform
const API_BASE_URL = 'http://localhost:5000/api';

export const fetchUserProfile = async () => {
    const res = await fetch(`${API_BASE_URL}/user/profile`);
    return await res.json();
};

export const fetchDashboardStats = async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
    return await res.json();
};

export const updateDailyGoalTarget = async (targetDsa, targetAptitude) => {
    const res = await fetch(`${API_BASE_URL}/goals/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetDsa, targetAptitude })
    });
    return await res.json();
};

export const fetchAiRecommendations = async () => {
    const res = await fetch(`${API_BASE_URL}/questions/recommendations`);
    return await res.json();
};

export const fetchQuestions = async (category = 'ALL', difficulty = 'ALL', search = '') => {
    const query = new URLSearchParams({ category, difficulty, search }).toString();
    const res = await fetch(`${API_BASE_URL}/questions?${query}`);
    return await res.json();
};

export const fetchQuestionById = async (id) => {
    const res = await fetch(`${API_BASE_URL}/questions/${id}`);
    return await res.json();
};

export const submitQuestionSolution = async (questionId, submittedCode = null, selectedOptionIndex = null, language = 'javascript') => {
    const res = await fetch(`${API_BASE_URL}/questions/solve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId, submittedCode, selectedOptionIndex, language })
    });
    return await res.json();
};
