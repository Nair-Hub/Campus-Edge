-- SQL Schema for AI-Powered Placement Prep Platform
-- Database: SQLite / SQL Compliant

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(100) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    target_role VARCHAR(100) DEFAULT 'Software Development Engineer',
    target_companies TEXT DEFAULT 'Google, Amazon, TCS, Microsoft, Infosys',
    current_streak INTEGER DEFAULT 0,
    best_streak INTEGER DEFAULT 0,
    last_completed_date TEXT, -- YYYY-MM-DD format
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Daily Goal Configuration & Progress Tracking Table
CREATE TABLE IF NOT EXISTS daily_goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    date TEXT NOT NULL, -- YYYY-MM-DD
    target_dsa_count INTEGER NOT NULL DEFAULT 2,
    target_aptitude_count INTEGER NOT NULL DEFAULT 5,
    completed_dsa_count INTEGER NOT NULL DEFAULT 0,
    completed_aptitude_count INTEGER NOT NULL DEFAULT 0,
    is_completed BOOLEAN DEFAULT 0, -- 1 ONLY when both completed_dsa >= target_dsa AND completed_aptitude >= target_aptitude
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(user_id, date)
);

-- 3. Questions Repository Table
CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'DSA', 'APTITUDE', 'REASONING'
    sub_topic VARCHAR(100) NOT NULL, -- e.g. 'Arrays', 'Dynamic Programming', 'Profit & Loss', 'Logical Deduction'
    difficulty VARCHAR(20) NOT NULL, -- 'Easy', 'Medium', 'Hard'
    description TEXT NOT NULL,
    
    -- DSA Specific Columns
    starter_code_js TEXT,
    starter_code_java TEXT,
    starter_code_cpp TEXT,
    test_cases JSON, -- Array of { input: string, output: string, hidden: boolean }
    
    -- Aptitude / Reasoning Specific Columns
    options JSON, -- Array of choices e.g. ["12%", "15%", "18%", "20%"]
    correct_option_index INTEGER, -- 0-based index
    solution_explanation TEXT,
    
    company_tags TEXT, -- Comma-separated company names
    points INTEGER DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. User Question Submissions & Progress Log
CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    submitted_code TEXT,
    selected_option_index INTEGER,
    is_correct BOOLEAN NOT NULL,
    execution_time_ms INTEGER,
    score_earned INTEGER DEFAULT 0,
    solved_date TEXT NOT NULL, -- YYYY-MM-DD
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

-- 5. AI Personalized Recommendations
CREATE TABLE IF NOT EXISTS ai_recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    recommendation_reason VARCHAR(255) NOT NULL, -- e.g. "Target Goal Match", "Weak Area: Profit & Loss", "High Frequency at Amazon"
    priority INTEGER DEFAULT 1,
    is_completed BOOLEAN DEFAULT 0,
    generated_date TEXT NOT NULL, -- YYYY-MM-DD
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

-- Indices for rapid performance
CREATE INDEX IF NOT EXISTS idx_daily_goals_user_date ON daily_goals(user_id, date);
CREATE INDEX IF NOT EXISTS idx_submissions_user_date ON submissions(user_id, solved_date);
CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category, sub_topic);
