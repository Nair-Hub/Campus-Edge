const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, 'placement_prep_db.json');
let db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

db.questions.push({
    "id": 8,
    "title": "Merge Intervals",
    "category": "DSA",
    "sub_topic": "Arrays",
    "difficulty": "Medium",
    "description": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.\n\n**Example:**\nInput: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]",
    "starter_code_js": "function merge(intervals) {\n    return [];\n}",
    "starter_code_java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}",
    "starter_code_cpp": "vector<vector<int>> merge(vector<vector<int>>& intervals) {\n    return {};\n}",
    "test_cases": "[{\"input\":\"[[1,3],[2,6],[8,10],[15,18]]\",\"output\":\"[[1,6],[8,10],[15,18]]\",\"hidden\":false}]",
    "options": null,
    "correct_option_index": null,
    "solution_explanation": null,
    "company_tags": "Google, Amazon, Meta",
    "points": 20
});

db.questions.push({
    "id": 9,
    "title": "Probability of Drawing Cards",
    "category": "APTITUDE",
    "sub_topic": "Probability",
    "difficulty": "Medium",
    "description": "What is the probability of drawing a face card (Jack, Queen, or King) from a standard deck of 52 cards?",
    "starter_code_js": null,
    "starter_code_java": null,
    "starter_code_cpp": null,
    "test_cases": null,
    "options": "[\"1/13\",\"2/13\",\"3/13\",\"4/13\"]",
    "correct_option_index": 2,
    "solution_explanation": "**Step 1:** Total number of cards = 52.\n**Step 2:** A standard deck has 4 suits, and each suit has 3 face cards (J, Q, K).\nTotal face cards = 4 × 3 = 12.\n**Step 3:** Probability = (Favorable outcomes) / (Total outcomes) = 12 / 52 = **3/13**.",
    "company_tags": "TCS, Wipro, Infosys",
    "points": 10
});

db.questions.push({
    "id": 10,
    "title": "Number Series Completion",
    "category": "REASONING",
    "sub_topic": "Number Series",
    "difficulty": "Easy",
    "description": "Find the next number in the series: 2, 6, 12, 20, 30, ...",
    "starter_code_js": null,
    "starter_code_java": null,
    "starter_code_cpp": null,
    "test_cases": null,
    "options": "[\"40\",\"42\",\"44\",\"48\"]",
    "correct_option_index": 1,
    "solution_explanation": "**Pattern Analysis:**\nThe differences between consecutive numbers are:\n6 - 2 = 4\n12 - 6 = 6\n20 - 12 = 8\n30 - 20 = 10\n\nThe difference is increasing by 2 each time. The next difference should be 12.\nNext number = 30 + 12 = **42**.",
    "company_tags": "Cognizant, IBM, Accenture",
    "points": 10
});

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log("Database updated with new questions");
