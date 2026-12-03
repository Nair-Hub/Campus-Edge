const DSA_PROBLEMS = [
  {
    id: 1,
    title: 'Two Sum',
    category: 'DSA',
    sub_topic: 'Arrays & Hashing',
    difficulty: 'Easy',
    description:
      'Given an array of integers nums and an integer target, find the 0-based indices i and j (i < j) of the two numbers such that nums[i] + nums[j] == target.\n\nEach input has exactly one valid pair, and you may not use the same element twice.\n\nInput Format:\n- Line 1: Integer n (array length)\n- Line 2: n space-separated integers\n- Line 3: Integer target\n\nOutput Format:\n- Two space-separated integers: i j (with i < j)\n\nExample:\nInput:\n4\n2 7 11 15\n9\nOutput:\n0 1',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = list(map(int, data[1:1 + n]))\n    target = int(data[1 + n])\n    # Print two space-separated indices i j (i < j)\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const nums = data.slice(1, 1 + n).map(Number);\n  const target = Number(data[1 + n]);\n  // Print two space-separated indices i j (i < j)\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        // Print two space-separated indices i j (i < j)\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    // Print two space-separated indices i j (i < j)\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    int target;\n    scanf("%d", &target);\n    // Print two space-separated indices i j (i < j)\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '4\n2 7 11 15\n9\n', output: '0 1', hidden: false },
      { input: '3\n3 2 4\n6\n', output: '1 2', hidden: false },
      { input: '2\n3 3\n6\n', output: '0 1', hidden: false },
      { input: '5\n-1 -2 -3 -4 -5\n-8\n', output: '2 4', hidden: true },
      { input: '4\n0 4 3 0\n0\n', output: '0 3', hidden: true },
    ],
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
      'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nInput Format:\n- A single line containing string s (may be empty or contain spaces and punctuation)\n\nOutput Format:\n- Print true if s is a valid palindrome, otherwise false\n\nExample:\nInput:\nA man, a plan, a canal: Panama\nOutput:\ntrue',
    starter_code_py:
      'import sys\n\ndef solve():\n    s = sys.stdin.readline().rstrip("\\r\\n")\n    # Print "true" or "false"\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const s = fs.readFileSync(0, "utf8").split(/\\r?\\n/)[0] || "";\n  // Print "true" or "false"\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        // Print "true" or "false"\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    // Print "true" or "false"\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[10005] = "";\n    fgets(s, sizeof(s), stdin);\n    s[strcspn(s, "\\r\\n")] = 0;\n    // Print "true" or "false"\n    return 0;\n}\n',
    test_cases: [
      { input: 'A man, a plan, a canal: Panama\n', output: 'true', hidden: false },
      { input: 'race a car\n', output: 'false', hidden: false },
      { input: ' \n', output: 'true', hidden: false },
      { input: '0P\n', output: 'false', hidden: true },
      { input: 'Was it a car or a cat I saw?\n', output: 'true', hidden: true },
    ],
    company_tags: 'TCS, Infosys, Amazon',
    points: 10,
  },
  {
    id: 3,
    title: 'Longest Substring Without Repeating Characters',
    category: 'DSA',
    sub_topic: 'Sliding Window',
    difficulty: 'Medium',
    description:
      'Given a string s, find the length of the longest substring without repeating characters.\n\nInput Format:\n- A single line containing string s (may be empty)\n\nOutput Format:\n- A single integer representing the maximum length\n\nExample:\nInput:\nabcabcbb\nOutput:\n3',
    starter_code_py:
      'import sys\n\ndef solve():\n    s = sys.stdin.readline().rstrip("\\r\\n")\n    # Print the maximum length\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const s = fs.readFileSync(0, "utf8").split(/\\r?\\n/)[0] || "";\n  // Print the maximum length\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        // Print the maximum length\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    // Print the maximum length\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[10005] = "";\n    fgets(s, sizeof(s), stdin);\n    s[strcspn(s, "\\r\\n")] = 0;\n    // Print the maximum length\n    return 0;\n}\n',
    test_cases: [
      { input: 'abcabcbb\n', output: '3', hidden: false },
      { input: 'bbbbb\n', output: '1', hidden: false },
      { input: 'pwwkew\n', output: '3', hidden: false },
      { input: '\n', output: '0', hidden: true },
      { input: 'dvdf\n', output: '3', hidden: true },
    ],
    company_tags: 'Amazon, Microsoft, Google',
    points: 25,
  },
  {
    id: 9,
    title: 'Merge Intervals',
    category: 'DSA',
    sub_topic: 'Arrays & Sorting',
    difficulty: 'Medium',
    description:
      'Given n intervals [start, end], merge all overlapping intervals and print the resulting non-overlapping intervals sorted by start.\n\nInput Format:\n- Line 1: Integer n (number of intervals)\n- Next n lines: Two space-separated integers start end\n\nOutput Format:\n- Merged intervals sorted by start, each on its own line as: start end\n\nExample:\nInput:\n4\n1 3\n2 6\n8 10\n15 18\nOutput:\n1 6\n8 10\n15 18',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    intervals = []\n    idx = 1\n    for _ in range(n):\n        intervals.append([int(data[idx]), int(data[idx + 1])])\n        idx += 2\n    # Merge intervals and print each as "start end"\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const intervals = [];\n  for (let i = 0; i < n; i++) {\n    intervals.push([Number(data[1 + 2 * i]), Number(data[2 + 2 * i])]);\n  }\n  // Merge intervals and print each line as "start end"\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[][] intervals = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            intervals[i][0] = sc.nextInt();\n            intervals[i][1] = sc.nextInt();\n        }\n        // Merge intervals and print each line as "start end"\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\n#include <utility>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<pair<int, int>> intervals(n);\n    for (int i = 0; i < n; i++) cin >> intervals[i].first >> intervals[i].second;\n    // Merge intervals and print each line as "start end"\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int start; int end; } Interval;\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    Interval* intervals = (Interval*)malloc((size_t)n * sizeof(Interval));\n    for (int i = 0; i < n; i++) scanf("%d %d", &intervals[i].start, &intervals[i].end);\n    // Merge intervals and print each line as "start end"\n    free(intervals);\n    return 0;\n}\n',
    test_cases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18\n', output: '1 6\n8 10\n15 18', hidden: false },
      { input: '2\n1 4\n4 5\n', output: '1 5', hidden: false },
      { input: '2\n1 4\n2 3\n', output: '1 4', hidden: false },
      { input: '3\n5 7\n1 3\n2 6\n', output: '1 7', hidden: true },
      { input: '1\n0 0\n', output: '0 0', hidden: true },
    ],
    company_tags: 'Google, Amazon, Meta',
    points: 20,
  },
];

module.exports = { DSA_PROBLEMS };
