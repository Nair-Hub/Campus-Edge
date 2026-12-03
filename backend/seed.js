const { dbRun, dbGet, dbAll, initDatabase } = require('./db');

const seedData = async () => {
    try {
        await initDatabase();

        // 1. Create Default User
        const existingUser = await dbGet('SELECT * FROM users WHERE username = ?', ['alex_dev']);
        let userId;
        if (!existingUser) {
            const result = await dbRun(
                `INSERT INTO users (username, full_name, email, target_role, target_companies, current_streak, best_streak, last_completed_date)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                ['alex_dev', 'Alex Rivers', 'alex@example.com', 'Senior Software Engineer', 'Google, Amazon, Microsoft, TCS, Infosys', 5, 14, '2026-08-04']
            );
            userId = result.id;
            console.log('Seeded User ID:', userId);
        } else {
            userId = existingUser.id;
        }

        // Today's date string YYYY-MM-DD
        const today = new Date().toISOString().split('T')[0];

        // 2. Set Today's Goal
        const existingGoal = await dbGet('SELECT * FROM daily_goals WHERE user_id = ? AND date = ?', [userId, today]);
        if (!existingGoal) {
            await dbRun(
                `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count, completed_dsa_count, completed_aptitude_count, is_completed)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [userId, today, 2, 5, 1, 3, 0] // Currently 1/2 DSA and 3/5 Aptitude solved
            );
            console.log('Seeded Today Daily Goal (2 DSA + 5 Aptitude)');
        }

        // Also seed past 7 days streak history for calendar display
        const pastDates = [
            { date: '2026-07-30', dsa_t: 2, apt_t: 5, dsa_c: 2, apt_c: 5, is_c: 1 },
            { date: '2026-07-31', dsa_t: 2, apt_t: 5, dsa_c: 2, apt_c: 5, is_c: 1 },
            { date: '2026-08-01', dsa_t: 3, apt_t: 5, dsa_c: 3, apt_c: 5, is_c: 1 },
            { date: '2026-08-02', dsa_t: 2, apt_t: 4, dsa_c: 2, apt_c: 4, is_c: 1 },
            { date: '2026-08-03', dsa_t: 2, apt_t: 5, dsa_c: 2, apt_c: 5, is_c: 1 },
            { date: '2026-08-04', dsa_t: 2, apt_t: 5, dsa_c: 2, apt_c: 5, is_c: 1 },
        ];

        for (const pd of pastDates) {
            const check = await dbGet('SELECT * FROM daily_goals WHERE user_id = ? AND date = ?', [userId, pd.date]);
            if (!check) {
                await dbRun(
                    `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count, completed_dsa_count, completed_aptitude_count, is_completed)
                     VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [userId, pd.date, pd.dsa_t, pd.apt_t, pd.dsa_c, pd.apt_c, pd.is_c]
                );
            }
        }

        // 3. Seed Questions Repository
        const questionsList = [
            // --- DSA QUESTIONS ---
            {
                title: 'Two Sum',
                category: 'DSA',
                sub_topic: 'Arrays & Hashing',
                difficulty: 'Easy',
                description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\n**Example 1:**\n```\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].\n```',
                starter_code_js: 'function twoSum(nums, target) {\n    // Write your solution here\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        let diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}',
                starter_code_java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your Java code\n        return new int[]{};\n    }\n}',
                starter_code_cpp: 'vector<int> twoSum(vector<int>& nums, int target) {\n    // Your C++ code\n    return {};\n}',
                test_cases: JSON.stringify([
                    { input: '[2,7,11,15], 9', output: '[0,1]', hidden: false },
                    { input: '[3,2,4], 6', output: '[1,2]', hidden: false },
                    { input: '[3,3], 6', output: '[0,1]', hidden: true }
                ]),
                options: null,
                correct_option_index: null,
                solution_explanation: null,
                company_tags: 'Amazon, Google, Microsoft, Meta',
                points: 15
            },
            {
                title: 'Valid Palindrome',
                category: 'DSA',
                sub_topic: 'Two Pointers',
                difficulty: 'Easy',
                description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\n**Example:**\n```\nInput: s = "A man, a plan, a canal: Panama"\nOutput: true\n```',
                starter_code_js: 'function isPalindrome(s) {\n    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n    return cleaned === cleaned.split("").reverse().join("");\n}',
                starter_code_java: 'class Solution {\n    public boolean isPalindrome(String s) {\n        return true;\n    }\n}',
                starter_code_cpp: 'bool isPalindrome(string s) {\n    return true;\n}',
                test_cases: JSON.stringify([
                    { input: '"A man, a plan, a canal: Panama"', output: 'true', hidden: false },
                    { input: '"race a car"', output: 'false', hidden: false }
                ]),
                options: null,
                correct_option_index: null,
                solution_explanation: null,
                company_tags: 'TCS, Infosys, Amazon',
                points: 10
            },
            {
                title: 'Longest Substring Without Repeating Characters',
                category: 'DSA',
                sub_topic: 'Sliding Window',
                difficulty: 'Medium',
                description: 'Given a string `s`, find the length of the longest substring without repeating characters.\n\n**Example 1:**\n```\nInput: s = "abcabcbb"\nOutput: 3\nExplanation: The answer is "abc", with the length of 3.\n```',
                starter_code_js: 'function lengthOfLongestSubstring(s) {\n    let set = new Set();\n    let left = 0, maxLen = 0;\n    for (let right = 0; right < s.length; right++) {\n        while (set.has(s[right])) {\n            set.delete(s[left]);\n            left++;\n        }\n        set.add(s[right]);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}',
                starter_code_java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}',
                starter_code_cpp: 'int lengthOfLongestSubstring(string s) {\n    return 0;\n}',
                test_cases: JSON.stringify([
                    { input: '"abcabcbb"', output: '3', hidden: false },
                    { input: '"bbbbb"', output: '1', hidden: false },
                    { input: '"pwwkew"', output: '3', hidden: true }
                ]),
                options: null,
                correct_option_index: null,
                solution_explanation: null,
                company_tags: 'Amazon, Microsoft, Google',
                points: 25
            },
            {
                title: 'Merge K Sorted Lists',
                category: 'DSA',
                sub_topic: 'Heap / Priority Queue',
                difficulty: 'Hard',
                description: 'You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order.\nMerge all the linked-lists into one sorted linked-list and return it.',
                starter_code_js: 'function mergeKLists(lists) {\n    // Write your min-heap solution\n    return null;\n}',
                starter_code_java: 'class Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        return null;\n    }\n}',
                starter_code_cpp: 'ListNode* mergeKLists(vector<ListNode*>& lists) {\n    return nullptr;\n}',
                test_cases: JSON.stringify([
                    { input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]', hidden: false }
                ]),
                options: null,
                correct_option_index: null,
                solution_explanation: null,
                company_tags: 'Google, Meta',
                points: 40
            },

            // --- APTITUDE & REASONING QUESTIONS (IndiaBIX Style) ---
            {
                title: 'Profit & Loss Calculation',
                category: 'APTITUDE',
                sub_topic: 'Profit & Loss',
                difficulty: 'Easy',
                description: 'A trader buys an article for ₹800 and sells it for ₹960. Find the profit percentage earned by the trader.',
                starter_code_js: null,
                starter_code_java: null,
                starter_code_cpp: null,
                test_cases: null,
                options: JSON.stringify(['15%', '18%', '20%', '25%']),
                correct_option_index: 2, // 20%
                solution_explanation: '**Formula:** Profit Percentage = (Profit / Cost Price) × 100\n\n1. Profit = Selling Price - Cost Price = 960 - 800 = ₹160\n2. Profit % = (160 / 800) × 100 = 0.2 × 100 = **20%**.',
                company_tags: 'TCS NQT, Infosys, Wipro, Accenture',
                points: 10
            },
            {
                title: 'Time, Speed and Distance - Train Crossing',
                category: 'APTITUDE',
                sub_topic: 'Trains & Distance',
                difficulty: 'Medium',
                description: 'A train 150 meters long is running at a speed of 54 km/hr. In how many seconds will it pass a telegraph post standing by the railway track?',
                starter_code_js: null,
                starter_code_java: null,
                starter_code_cpp: null,
                test_cases: null,
                options: JSON.stringify(['8 seconds', '10 seconds', '12 seconds', '15 seconds']),
                correct_option_index: 1, // 10 seconds
                solution_explanation: '**Step 1:** Convert Speed from km/hr to m/s:\nSpeed = 54 × (5/18) = 15 m/s.\n\n**Step 2:** Time = Distance / Speed\nTime = 150 / 15 = **10 seconds**.',
                company_tags: 'Cognizant, TCS, IBM',
                points: 15
            },
            {
                title: 'Work & Time Ratio',
                category: 'APTITUDE',
                sub_topic: 'Time & Work',
                difficulty: 'Medium',
                description: 'A can complete a work in 12 days. B is 60% more efficient than A. How many days will B alone take to finish the same work?',
                starter_code_js: null,
                starter_code_java: null,
                starter_code_cpp: null,
                test_cases: null,
                options: JSON.stringify(['6.5 days', '7.5 days', '8 days', '9.5 days']),
                correct_option_index: 1, // 7.5 days
                solution_explanation: '**Efficiency Ratio:** A : B = 100 : 160 = 5 : 8.\nSince Time is inversely proportional to Efficiency:\nTime ratio A : B = 8 : 5.\n8 units = 12 days → 1 unit = 1.5 days.\n5 units (B\'s time) = 5 × 1.5 = **7.5 days**.',
                company_tags: 'Infosys, Deloitte, Capgemini',
                points: 15
            },
            {
                title: 'Logical Deduction - Syllogism',
                category: 'REASONING',
                sub_topic: 'Logical Reasoning',
                difficulty: 'Medium',
                description: 'Statements:\n1. All cars are vehicles.\n2. Some vehicles are electric.\n\nConclusions:\nI. Some cars are electric.\nII. Some electric items are vehicles.\n\nWhich of the conclusions logically follow?',
                starter_code_js: null,
                starter_code_java: null,
                starter_code_cpp: null,
                test_cases: null,
                options: JSON.stringify(['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither follows']),
                correct_option_index: 1, // Only II follows
                solution_explanation: 'From Statement 2 ("Some vehicles are electric"), by conversion "Some electric items are vehicles" is directly valid (Conclusion II).\nHowever, no definitive link forces cars to overlap with electric vehicles (Conclusion I is not definite). Thus, **Only conclusion II follows**.',
                company_tags: 'TCS Ninja, Mindtree, LTI',
                points: 15
            },
            {
                title: 'Number Series Completion',
                category: 'REASONING',
                sub_topic: 'Series & Patterns',
                difficulty: 'Easy',
                description: 'Find the next number in the given sequence: 4, 9, 19, 39, 79, ?',
                starter_code_js: null,
                starter_code_java: null,
                starter_code_cpp: null,
                test_cases: null,
                options: JSON.stringify(['119', '149', '159', '169']),
                correct_option_index: 2, // 159
                solution_explanation: 'The pattern is: Multiply by 2 and add 1.\n- 4 × 2 + 1 = 9\n- 9 × 2 + 1 = 19\n- 19 × 2 + 1 = 39\n- 39 × 2 + 1 = 79\n- 79 × 2 + 1 = **159**.',
                company_tags: 'Amazon, Infosys, Tech Mahindra',
                points: 10
            }
        ];

        for (const q of questionsList) {
            const check = await dbGet('SELECT * FROM questions WHERE title = ?', [q.title]);
            if (!check) {
                await dbRun(
                    `INSERT INTO questions (title, category, sub_topic, difficulty, description, starter_code_js, starter_code_java, starter_code_cpp, test_cases, options, correct_option_index, solution_explanation, company_tags, points)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        q.title, q.category, q.sub_topic, q.difficulty, q.description,
                        q.starter_code_js, q.starter_code_java, q.starter_code_cpp, q.test_cases,
                        q.options, q.correct_option_index, q.solution_explanation, q.company_tags, q.points
                    ]
                );
            }
        }
        console.log('Seeded Questions Repository.');

        // 4. Seed AI Recommendations for Today
        const questions = await dbAll('SELECT id, title, category, sub_topic FROM questions');
        const dsaQ1 = questions.find(q => q.title === 'Two Sum');
        const dsaQ2 = questions.find(q => q.title === 'Longest Substring Without Repeating Characters');
        const aptQ1 = questions.find(q => q.title === 'Profit & Loss Calculation');
        const aptQ2 = questions.find(q => q.title === 'Time, Speed and Distance - Train Crossing');
        const reasQ1 = questions.find(q => q.title === 'Logical Deduction - Syllogism');

        const recs = [
            { qId: dsaQ1.id, reason: 'Matches Target DSA Goal & Amazon Top Asked' },
            { qId: dsaQ2.id, reason: 'AI Insight: Improve Sliding Window Speed' },
            { qId: aptQ1.id, reason: 'Recommended based on TCS NQT Pattern' },
            { qId: aptQ2.id, reason: 'Target Aptitude Goal Match' },
            { qId: reasQ1.id, reason: 'Practice Weak Topic: Logical Deductions' }
        ];

        for (const r of recs) {
            const checkRec = await dbGet('SELECT * FROM ai_recommendations WHERE user_id = ? AND question_id = ? AND generated_date = ?', [userId, r.qId, today]);
            if (!checkRec) {
                await dbRun(
                    `INSERT INTO ai_recommendations (user_id, question_id, recommendation_reason, priority, generated_date)
                     VALUES (?, ?, ?, 1, ?)`,
                    [userId, r.qId, r.reason, today]
                );
            }
        }
        console.log('Seeded AI Recommendations for user.');

    } catch (err) {
        console.error('Error seeding database:', err);
    }
};

seedData().then(() => {
    console.log('Database seeding process complete.');
    process.exit(0);
});
