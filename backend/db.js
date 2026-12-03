const fs = require('fs');
const path = require('path');

const dataFilePath = path.resolve(__dirname, 'placement_prep_db.json');

// Default Database State adhering strictly to the SQL schema
const initialDbState = {
    users: [
        {
            id: 1,
            username: 'Nair',
            full_name: 'Prathamesh unni krishnan Nair',
            email: 'nairkamolika009@gmail.com',
            target_role: 'Senior Software Engineer',
            target_companies: 'Google, Amazon, Microsoft, TCS, Infosys',
            current_streak: 5,
            best_streak: 14,
            last_completed_date: '2026-08-04',
            created_at: new Date().toISOString()
        }
    ],
    daily_goals: [
        {
            id: 1,
            user_id: 1,
            date: '2026-07-30',
            target_dsa_count: 2,
            target_aptitude_count: 5,
            completed_dsa_count: 2,
            completed_aptitude_count: 5,
            is_completed: 1
        },
        {
            id: 2,
            user_id: 1,
            date: '2026-07-31',
            target_dsa_count: 2,
            target_aptitude_count: 5,
            completed_dsa_count: 2,
            completed_aptitude_count: 5,
            is_completed: 1
        },
        {
            id: 3,
            user_id: 1,
            date: '2026-08-01',
            target_dsa_count: 3,
            target_aptitude_count: 5,
            completed_dsa_count: 3,
            completed_aptitude_count: 5,
            is_completed: 1
        },
        {
            id: 4,
            user_id: 1,
            date: '2026-08-02',
            target_dsa_count: 2,
            target_aptitude_count: 4,
            completed_dsa_count: 2,
            completed_aptitude_count: 4,
            is_completed: 1
        },
        {
            id: 5,
            user_id: 1,
            date: '2026-08-03',
            target_dsa_count: 2,
            target_aptitude_count: 5,
            completed_dsa_count: 2,
            completed_aptitude_count: 5,
            is_completed: 1
        },
        {
            id: 6,
            user_id: 1,
            date: '2026-08-04',
            target_dsa_count: 2,
            target_aptitude_count: 5,
            completed_dsa_count: 2,
            completed_aptitude_count: 5,
            is_completed: 1
        },
        {
            id: 7,
            user_id: 1,
            date: new Date().toISOString().split('T')[0], // Today
            target_dsa_count: 2,
            target_aptitude_count: 5,
            completed_dsa_count: 1,
            completed_aptitude_count: 3,
            is_completed: 0
        }
    ],
    questions: [
        {
            id: 1,
            title: 'Two Sum',
            category: 'DSA',
            sub_topic: 'Arrays & Hashing',
            difficulty: 'Easy',
            description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\n**Example 1:**\n```\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].\n```',
            starter_code_py: 'def twoSum(nums, target):\n    # Write Python solution here\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []',
            starter_code_js: 'function twoSum(nums, target) {\n    // Write your solution here\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        let diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}',
            starter_code_java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your Java code\n        return new int[]{};\n    }\n}',
            starter_code_cpp: 'vector<int> twoSum(vector<int>& nums, int target) {\n    // Your C++ code\n    return {};\n}',
            starter_code_c: 'int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Your C code\n    *returnSize = 2;\n    int* res = (int*)malloc(2 * sizeof(int));\n    return res;\n}',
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
            id: 2,
            title: 'Valid Palindrome',
            category: 'DSA',
            sub_topic: 'Two Pointers',
            difficulty: 'Easy',
            description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\n**Example:**\n```\nInput: s = "A man, a plan, a canal: Panama"\nOutput: true\n```',
            starter_code_py: 'def isPalindrome(s: str) -> bool:\n    cleaned = "".join(c.lower() for c in s if c.isalnum())\n    return cleaned == cleaned[::-1]',
            starter_code_js: 'function isPalindrome(s) {\n    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n    return cleaned === cleaned.split("").reverse().join("");\n}',
            starter_code_java: 'class Solution {\n    public boolean isPalindrome(String s) {\n        return true;\n    }\n}',
            starter_code_cpp: 'bool isPalindrome(string s) {\n    return true;\n}',
            starter_code_c: 'bool isPalindrome(char* s) {\n    return true;\n}',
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
            id: 3,
            title: 'Longest Substring Without Repeating Characters',
            category: 'DSA',
            sub_topic: 'Sliding Window',
            difficulty: 'Medium',
            description: 'Given a string `s`, find the length of the longest substring without repeating characters.\n\n**Example 1:**\n```\nInput: s = "abcabcbb"\nOutput: 3\nExplanation: The answer is "abc", with the length of 3.\n```',
            starter_code_py: 'def lengthOfLongestSubstring(s: str) -> int:\n    seen = {}\n    left = 0\n    max_len = 0\n    for right, char in enumerate(s):\n        if char in seen and seen[char] >= left:\n            left = seen[char] + 1\n        seen[char] = right\n        max_len = max(max_len, right - left + 1)\n    return max_len',
            starter_code_js: 'function lengthOfLongestSubstring(s) {\n    let set = new Set();\n    let left = 0, maxLen = 0;\n    for (let right = 0; right < s.length; right++) {\n        while (set.has(s[right])) {\n            set.delete(s[left]);\n            left++;\n        }\n        set.add(s[right]);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}',
            starter_code_java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}',
            starter_code_cpp: 'int lengthOfLongestSubstring(string s) {\n    return 0;\n}',
            starter_code_c: 'int lengthOfLongestSubstring(char* s) {\n    return 0;\n}',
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
            id: 4,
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
            id: 5,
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
            id: 6,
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
            id: 7,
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
            id: 8,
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
    ],
    submissions: [
        {
            id: 1,
            user_id: 1,
            question_id: 1,
            submitted_code: 'function twoSum(nums, target) { ... }',
            selected_option_index: null,
            is_correct: 1,
            execution_time_ms: 32,
            score_earned: 15,
            solved_date: new Date().toISOString().split('T')[0],
            created_at: new Date().toISOString()
        }
    ],
    ai_recommendations: [
        {
            id: 1,
            user_id: 1,
            question_id: 1,
            recommendation_reason: 'Target DSA Goal Match & Amazon Top Asked',
            priority: 1,
            is_completed: 1,
            generated_date: new Date().toISOString().split('T')[0]
        },
        {
            id: 2,
            user_id: 1,
            question_id: 3,
            recommendation_reason: 'AI Insight: Practice Sliding Window Speed',
            priority: 1,
            is_completed: 0,
            generated_date: new Date().toISOString().split('T')[0]
        },
        {
            id: 3,
            user_id: 1,
            question_id: 4,
            recommendation_reason: 'Recommended based on TCS NQT Pattern',
            priority: 1,
            is_completed: 1,
            generated_date: new Date().toISOString().split('T')[0]
        },
        {
            id: 4,
            user_id: 1,
            question_id: 5,
            recommendation_reason: 'Target Aptitude Goal Match',
            priority: 1,
            is_completed: 1,
            generated_date: new Date().toISOString().split('T')[0]
        },
        {
            id: 5,
            user_id: 1,
            question_id: 7,
            recommendation_reason: 'Weak Area Practice: Logical Deductions',
            priority: 1,
            is_completed: 0,
            generated_date: new Date().toISOString().split('T')[0]
        }
    ]
};

// Read database file or create with initial state
const readDb = () => {
    if (!fs.existsSync(dataFilePath)) {
        fs.writeFileSync(dataFilePath, JSON.stringify(initialDbState, null, 2), 'utf-8');
        return initialDbState;
    }
    try {
        const raw = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(raw);
    } catch (e) {
        return initialDbState;
    }
};

const writeDb = (data) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
};

const initDatabase = async () => {
    readDb();
    console.log('SQL File Database initialized smoothly.');
};

module.exports = {
    readDb,
    writeDb,
    initDatabase
};
