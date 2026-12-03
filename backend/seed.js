const { readDb, writeDb, initDatabase } = require('./db');
const { getTodayStr } = require('./utils');

const DEFAULT_USER = {
  id: 1,
  username: 'student',
  full_name: 'CampusEdge Learner',
  email: 'learner@campusedge.local',
  target_role: 'Software Development Engineer',
  target_companies: 'Google, Amazon, Microsoft, TCS, Infosys',
  current_streak: 0,
  best_streak: 0,
  last_completed_date: null,
  created_at: new Date().toISOString(),
};

const QUESTIONS = [
  {
    id: 1,
    title: 'Two Sum',
    category: 'DSA',
    sub_topic: 'Arrays & Hashing',
    difficulty: 'Easy',
    description:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.',
    starter_code_py:
      'def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []',
    starter_code_js:
      'function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}',
    starter_code_java:
      'import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}',
    starter_code_cpp:
      '#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < (int)nums.size(); i++) {\n        int diff = target - nums[i];\n        if (seen.count(diff)) return {seen[diff], i};\n        seen[nums[i]] = i;\n    }\n    return {};\n}',
    starter_code_c:
      '#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    *returnSize = 2;\n    int* res = (int*)malloc(2 * sizeof(int));\n    for (int i = 0; i < numsSize; i++) {\n        for (int j = i + 1; j < numsSize; j++) {\n            if (nums[i] + nums[j] == target) {\n                res[0] = i; res[1] = j;\n                return res;\n            }\n        }\n    }\n    return res;\n}',
    test_cases: JSON.stringify([
      { input: '[2,7,11,15], 9', output: '[0,1]', hidden: false },
      { input: '[3,2,4], 6', output: '[1,2]', hidden: false },
      { input: '[3,3], 6', output: '[0,1]', hidden: true },
    ]),
    options: null,
    correct_option_index: null,
    solution_explanation: null,
    company_tags: 'Amazon, Google, Microsoft, Meta',
    points: 15,
  },
  {
    id: 2,
    title: 'Valid Palindrome',
    category: 'DSA',
    sub_topic: 'Two Pointers',
    difficulty: 'Easy',
    description:
      'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.',
    starter_code_py:
      'def isPalindrome(s: str) -> bool:\n    cleaned = [c.lower() for c in s if c.isalnum()]\n    return cleaned == cleaned[::-1]',
    starter_code_js:
      'function isPalindrome(s) {\n    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n    return cleaned === cleaned.split("").reverse().join("");\n}',
    starter_code_java:
      'class Solution {\n    public boolean isPalindrome(String s) {\n        String cleaned = s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();\n        String reversed = new StringBuilder(cleaned).reverse().toString();\n        return cleaned.equals(reversed);\n    }\n}',
    starter_code_cpp:
      '#include <string>\n#include <cctype>\nusing namespace std;\n\nbool isPalindrome(string s) {\n    int l = 0, r = (int)s.length() - 1;\n    while (l < r) {\n        while (l < r && !isalnum(s[l])) l++;\n        while (l < r && !isalnum(s[r])) r--;\n        if (tolower(s[l]) != tolower(s[r])) return false;\n        l++; r--;\n    }\n    return true;\n}',
    starter_code_c:
      '#include <stdbool.h>\n#include <ctype.h>\n#include <string.h>\n\nbool isPalindrome(char* s) {\n    int l = 0, r = strlen(s) - 1;\n    while (l < r) {\n        while (l < r && !isalnum(s[l])) l++;\n        while (l < r && !isalnum(s[r])) r--;\n        if (tolower(s[l]) != tolower(s[r])) return false;\n        l++; r--;\n    }\n    return true;\n}',
    test_cases: JSON.stringify([
      { input: '"A man, a plan, a canal: Panama"', output: 'true', hidden: false },
      { input: '"race a car"', output: 'false', hidden: false },
    ]),
    options: null,
    correct_option_index: null,
    solution_explanation: null,
    company_tags: 'TCS, Infosys, Amazon',
    points: 10,
  },
  {
    id: 3,
    title: 'Longest Substring Without Repeating Characters',
    category: 'DSA',
    sub_topic: 'Sliding Window',
    difficulty: 'Medium',
    description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    starter_code_py:
      'def lengthOfLongestSubstring(s: str) -> int:\n    seen = {}\n    left = 0\n    max_len = 0\n    for right, char in enumerate(s):\n        if char in seen and seen[char] >= left:\n            left = seen[char] + 1\n        seen[char] = right\n        max_len = max(max_len, right - left + 1)\n    return max_len',
    starter_code_js:
      'function lengthOfLongestSubstring(s) {\n    let set = new Set(), left = 0, maxLen = 0;\n    for (let right = 0; right < s.length; right++) {\n        while (set.has(s[right])) {\n            set.delete(s[left]);\n            left++;\n        }\n        set.add(s[right]);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}',
    starter_code_java:
      'import java.util.*;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> seen = new HashMap<>();\n        int left = 0, maxLen = 0;\n        for (int right = 0; right < s.length(); right++) {\n            char c = s.charAt(right);\n            if (seen.containsKey(c) && seen.get(c) >= left) {\n                left = seen.get(c) + 1;\n            }\n            seen.put(c, right);\n            maxLen = Math.max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n}',
    starter_code_cpp:
      '#include <string>\n#include <unordered_map>\n#include <algorithm>\nusing namespace std;\n\nint lengthOfLongestSubstring(string s) {\n    unordered_map<char, int> seen;\n    int left = 0, maxLen = 0;\n    for (int right = 0; right < (int)s.length(); right++) {\n        if (seen.count(s[right]) && seen[s[right]] >= left) {\n            left = seen[s[right]] + 1;\n        }\n        seen[s[right]] = right;\n        maxLen = max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}',
    starter_code_c:
      '#include <string.h>\n\nint lengthOfLongestSubstring(char* s) {\n    int n = strlen(s), maxLen = 0, left = 0;\n    int lastIdx[256];\n    memset(lastIdx, -1, sizeof(lastIdx));\n    for (int right = 0; right < n; right++) {\n        if (lastIdx[(unsigned char)s[right]] >= left) {\n            left = lastIdx[(unsigned char)s[right]] + 1;\n        }\n        lastIdx[(unsigned char)s[right]] = right;\n        if (right - left + 1 > maxLen) maxLen = right - left + 1;\n    }\n    return maxLen;\n}',
    test_cases: JSON.stringify([
      { input: '"abcabcbb"', output: '3', hidden: false },
      { input: '"bbbbb"', output: '1', hidden: false },
      { input: '"pwwkew"', output: '3', hidden: true },
    ]),
    options: null,
    correct_option_index: null,
    solution_explanation: null,
    company_tags: 'Amazon, Microsoft, Google',
    points: 25,
  },
  {
    id: 4,
    title: 'Profit & Loss Calculation',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Easy',
    description: 'A trader buys an article for Rs. 800 and sells it for Rs. 960. Find the profit percentage earned by the trader.',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['15%', '18%', '20%', '25%']),
    correct_option_index: 2,
    solution_explanation:
      'Profit = Selling Price - Cost Price = 960 - 800 = 160.\nProfit % = (160 / 800) * 100 = 20%.',
    company_tags: 'TCS, Infosys, Wipro, Accenture',
    points: 10,
  },
  {
    id: 5,
    title: 'Time, Speed and Distance - Train Crossing',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Medium',
    description: 'A train 150 meters long is running at a speed of 54 km/hr. In how many seconds will it pass a telegraph post standing by the railway track?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['8 seconds', '10 seconds', '12 seconds', '15 seconds']),
    correct_option_index: 1,
    solution_explanation:
      'Speed = 54 * (5 / 18) = 15 m/s.\nTime = Distance / Speed = 150 / 15 = 10 seconds.',
    company_tags: 'Cognizant, TCS, IBM',
    points: 15,
  },
  {
    id: 6,
    title: 'Work & Time Ratio',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Medium',
    description: 'A can complete a work in 12 days. B is 60% more efficient than A. How many days will B alone take to finish the same work?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['6.5 days', '7.5 days', '8 days', '9.5 days']),
    correct_option_index: 1,
    solution_explanation:
      'Efficiency ratio A : B = 100 : 160 = 5 : 8.\nTime ratio A : B = 8 : 5.\nSince 8 units = 12 days, 1 unit = 1.5 days.\nB takes 5 * 1.5 = 7.5 days.',
    company_tags: 'Infosys, Deloitte, Capgemini',
    points: 15,
  },
  {
    id: 7,
    title: 'Logical Deduction - Syllogism',
    category: 'REASONING',
    sub_topic: 'Syllogisms',
    difficulty: 'Medium',
    description:
      'Statements:\n1. All cars are vehicles.\n2. Some vehicles are electric.\n\nConclusions:\nI. Some cars are electric.\nII. Some electric items are vehicles.\n\nWhich of the conclusions logically follow?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither follows']),
    correct_option_index: 1,
    solution_explanation:
      'From Statement 2 ("Some vehicles are electric"), conversion gives "Some electric items are vehicles" (Conclusion II).\nNo statement forces an overlap between cars and electric vehicles, so Conclusion I does not follow.',
    company_tags: 'TCS, Mindtree, LTI',
    points: 15,
  },
  {
    id: 8,
    title: 'Number Series - Multiply and Add',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the given sequence: 4, 9, 19, 39, 79, ?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['119', '149', '159', '169']),
    correct_option_index: 2,
    solution_explanation:
      'Each term is 2 * previous + 1:\n4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79, 79*2+1 = 159.',
    company_tags: 'Amazon, Infosys, Tech Mahindra',
    points: 10,
  },
  {
    id: 9,
    title: 'Merge Intervals',
    category: 'DSA',
    sub_topic: 'Arrays & Sorting',
    difficulty: 'Medium',
    description:
      'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    starter_code_py: 'def merge(intervals):\n    return []',
    starter_code_js: 'function merge(intervals) {\n    return [];\n}',
    starter_code_java: 'class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}',
    starter_code_cpp: 'vector<vector<int>> merge(vector<vector<int>>& intervals) {\n    return {};\n}',
    starter_code_c: '#include <stdlib.h>\n// Write C solution',
    test_cases: JSON.stringify([
      { input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', hidden: false },
    ]),
    options: null,
    correct_option_index: null,
    solution_explanation: null,
    company_tags: 'Google, Amazon, Meta',
    points: 20,
  },
  {
    id: 10,
    title: 'Probability of Drawing Cards',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Medium',
    description: 'What is the probability of drawing a face card (Jack, Queen, or King) from a standard deck of 52 cards?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['1/13', '2/13', '3/13', '4/13']),
    correct_option_index: 2,
    solution_explanation:
      'A standard 52-card deck has 4 suits with 3 face cards each (4 * 3 = 12 face cards).\nProbability = 12 / 52 = 3/13.',
    company_tags: 'TCS, Wipro, Infosys',
    points: 10,
  },
  {
    id: 11,
    title: 'Number Series - Difference Pattern',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
    options: JSON.stringify(['40', '42', '44', '48']),
    correct_option_index: 1,
    solution_explanation:
      'Consecutive differences are 4, 6, 8, 10 (increasing by 2).\nNext difference is 12, so 30 + 12 = 42.',
    company_tags: 'Cognizant, IBM, Accenture',
    points: 10,
  },
];

async function seed() {
  await initDatabase();
  const db = readDb();

  if (!Array.isArray(db.users) || db.users.length === 0) {
    db.users = [DEFAULT_USER];
  }

  const user = db.users[0];
  const today = getTodayStr();

  if (!Array.isArray(db.daily_goals)) db.daily_goals = [];
  const hasTodayGoal = db.daily_goals.some((g) => g.user_id === user.id && g.date === today);
  if (!hasTodayGoal) {
    db.daily_goals.push({
      id: db.daily_goals.length + 1,
      user_id: user.id,
      date: today,
      target_dsa_count: 2,
      target_aptitude_count: 5,
      completed_dsa_count: 0,
      completed_aptitude_count: 0,
      is_completed: 0,
    });
  }

  if (!Array.isArray(db.questions)) db.questions = [];
  for (const q of QUESTIONS) {
    const idx = db.questions.findIndex((existing) => existing.id === q.id);
    if (idx === -1) {
      db.questions.push(q);
    } else {
      db.questions[idx] = q;
    }
  }

  if (!Array.isArray(db.submissions)) db.submissions = [];
  if (!Array.isArray(db.ai_recommendations)) db.ai_recommendations = [];

  writeDb(db);
}

if (require.main === module) {
  seed()
    .then(() => process.exit(0))
    .catch((err) => {
      process.stderr.write(`Seed failed: ${err.message}\n`);
      process.exit(1);
    });
}

module.exports = { seed, QUESTIONS };
