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
    sub_topic: 'Arrays',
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
  {
    id: 12,
    title: 'Maximum Subarray',
    category: 'DSA',
    sub_topic: 'Arrays',
    difficulty: 'Medium',
    description:
      'Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and print its sum.\n\nInput Format:\n- Line 1: Integer n (1 <= n <= 10^5)\n- Line 2: n space-separated integers\n\nOutput Format:\n- Single integer representing the maximum subarray sum\n\nExample:\nInput:\n9\n-2 1 -3 4 -1 2 1 -5 4\nOutput:\n6',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = list(map(int, data[1:1 + n]))\n    # Print maximum contiguous subarray sum\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const nums = data.slice(1, 1 + n).map(Number);\n  // Print maximum contiguous subarray sum\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        // Print maximum contiguous subarray sum\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    // Print maximum contiguous subarray sum\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    // Print maximum contiguous subarray sum\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', output: '6', hidden: false },
      { input: '1\n5\n', output: '5', hidden: false },
      { input: '5\n5 4 -1 7 8\n', output: '23', hidden: false },
      { input: '4\n-5 -2 -9 -1\n', output: '-1', hidden: true },
      { input: '3\n0 -1 0\n', output: '0', hidden: true },
    ],
    company_tags: 'Amazon, Microsoft, Google, TCS',
    points: 20,
  },
  {
    id: 13,
    title: 'Valid Anagram',
    category: 'DSA',
    sub_topic: 'Strings',
    difficulty: 'Easy',
    description:
      'Given two strings s and t, print true if t is an anagram of s, and false otherwise.\n\nInput Format:\n- Line 1: String s (lowercase letters)\n- Line 2: String t (lowercase letters)\n\nOutput Format:\n- true or false\n\nExample:\nInput:\nanagram\nnagaram\nOutput:\ntrue',
    starter_code_py:
      'import sys\n\ndef solve():\n    lines = sys.stdin.read().splitlines()\n    s = lines[0] if len(lines) > 0 else ""\n    t = lines[1] if len(lines) > 1 else ""\n    # Print "true" or "false"\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const lines = fs.readFileSync(0, "utf8").split(/\\r?\\n/);\n  const s = lines[0] || "";\n  const t = lines[1] || "";\n  // Print "true" or "false"\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        String t = sc.hasNextLine() ? sc.nextLine() : "";\n        // Print "true" or "false"\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s, t;\n    getline(cin, s);\n    getline(cin, t);\n    // Print "true" or "false"\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[10005] = "", t[10005] = "";\n    fgets(s, sizeof(s), stdin);\n    fgets(t, sizeof(t), stdin);\n    s[strcspn(s, "\\r\\n")] = 0;\n    t[strcspn(t, "\\r\\n")] = 0;\n    // Print "true" or "false"\n    return 0;\n}\n',
    test_cases: [
      { input: 'anagram\nnagaram\n', output: 'true', hidden: false },
      { input: 'rat\ncar\n', output: 'false', hidden: false },
      { input: 'a\na\n', output: 'true', hidden: false },
      { input: 'ab\na\n', output: 'false', hidden: true },
      { input: 'listen\nsilent\n', output: 'true', hidden: true },
    ],
    company_tags: 'Amazon, Infosys, Wipro',
    points: 10,
  },
  {
    id: 14,
    title: 'Group Anagrams',
    category: 'DSA',
    sub_topic: 'Hashing',
    difficulty: 'Medium',
    description:
      'Given n strings, group anagrams together. Sort the strings within each group lexicographically, and sort the groups by their first string lexicographically.\n\nInput Format:\n- Line 1: Integer n\n- Line 2: n space-separated strings\n\nOutput Format:\n- One group per line, space-separated strings\n\nExample:\nInput:\n6\neat tea tan ate nat bat\nOutput:\nate eat tea\nbat\nnat tan',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    words = data[1:1 + n]\n    # Group anagrams, sort within groups, sort groups by first word, and print\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const words = data.slice(1, 1 + n);\n  // Group anagrams, sort within groups, sort groups by first word, and print\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        String[] words = new String[n];\n        for (int i = 0; i < n; i++) words[i] = sc.next();\n        // Group anagrams, sort within groups, sort groups by first word, and print\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> words(n);\n    for (int i = 0; i < n; i++) cin >> words[i];\n    // Group anagrams, sort within groups, sort groups by first word, and print\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Read n words, group anagrams, sort groups, and print\n    return 0;\n}\n',
    test_cases: [
      { input: '6\neat tea tan ate nat bat\n', output: 'ate eat tea\nbat\nnat tan', hidden: false },
      { input: '1\na\n', output: 'a', hidden: false },
      { input: '3\nabc bca cba\n', output: 'abc bca cba', hidden: false },
      { input: '4\ndog god cat tac\n', output: 'cat tac\ndog god', hidden: true },
      { input: '3\naa a aaa\n', output: 'a\naa\naaa', hidden: true },
    ],
    company_tags: 'Amazon, Google, Meta',
    points: 20,
  },
  {
    id: 15,
    title: 'Container With Most Water',
    category: 'DSA',
    sub_topic: 'Two Pointers',
    difficulty: 'Medium',
    description:
      'Given n non-negative integers height[0..n-1] where each represents a vertical line at coordinate i, find two lines that together with the x-axis form a container holding the most water.\n\nInput Format:\n- Line 1: Integer n (n >= 2)\n- Line 2: n space-separated integers\n\nOutput Format:\n- Single integer representing maximum water area\n\nExample:\nInput:\n9\n1 8 6 2 5 4 8 3 7\nOutput:\n49',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    heights = list(map(int, data[1:1 + n]))\n    # Print maximum area\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const heights = data.slice(1, 1 + n).map(Number);\n  // Print maximum area\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] heights = new int[n];\n        for (int i = 0; i < n; i++) heights[i] = sc.nextInt();\n        // Print maximum area\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> heights(n);\n    for (int i = 0; i < n; i++) cin >> heights[i];\n    // Print maximum area\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int* h = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &h[i]);\n    // Print maximum area\n    free(h);\n    return 0;\n}\n',
    test_cases: [
      { input: '9\n1 8 6 2 5 4 8 3 7\n', output: '49', hidden: false },
      { input: '2\n1 1\n', output: '1', hidden: false },
      { input: '5\n4 3 2 1 4\n', output: '16', hidden: false },
      { input: '3\n0 2 0\n', output: '0', hidden: true },
      { input: '6\n1 2 4 3 2 1\n', output: '6', hidden: true },
    ],
    company_tags: 'Amazon, Google, Microsoft',
    points: 20,
  },
  {
    id: 16,
    title: 'Minimum Size Subarray Sum',
    category: 'DSA',
    sub_topic: 'Sliding Window',
    difficulty: 'Medium',
    description:
      'Given an array of positive integers nums and a positive integer target, print the minimal length of a contiguous subarray whose sum is greater than or equal to target. If there is no such subarray, print 0.\n\nInput Format:\n- Line 1: Integer n and integer target\n- Line 2: n space-separated positive integers\n\nOutput Format:\n- Single integer (minimal subarray length, or 0)\n\nExample:\nInput:\n6 7\n2 3 1 2 4 3\nOutput:\n2',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    target = int(data[1])\n    nums = list(map(int, data[2:2 + n]))\n    # Print minimal length or 0\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const target = Number(data[1]);\n  const nums = data.slice(2, 2 + n).map(Number);\n  // Print minimal length or 0\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int target = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        // Print minimal length or 0\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    if (!(cin >> n >> target)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    // Print minimal length or 0\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n, target;\n    if (scanf("%d %d", &n, &target) != 2) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    // Print minimal length or 0\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '6 7\n2 3 1 2 4 3\n', output: '2', hidden: false },
      { input: '3 4\n1 4 4\n', output: '1', hidden: false },
      { input: '8 11\n1 1 1 1 1 1 1 1\n', output: '0', hidden: false },
      { input: '5 15\n1 2 3 4 5\n', output: '5', hidden: true },
      { input: '4 100\n10 20 30 10\n', output: '0', hidden: true },
    ],
    company_tags: 'Google, Amazon, Meta',
    points: 20,
  },
  {
    id: 17,
    title: 'Valid Parentheses',
    category: 'DSA',
    sub_topic: 'Stack',
    difficulty: 'Easy',
    description:
      'Given a string s containing only the characters (, ), {, }, [ and ], determine if the input string has valid, properly nested brackets.\n\nInput Format:\n- Single line string s\n\nOutput Format:\n- true or false\n\nExample:\nInput:\n()[]{}\nOutput:\ntrue',
    starter_code_py:
      'import sys\n\ndef solve():\n    s = sys.stdin.readline().strip()\n    # Print "true" or "false"\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const s = (fs.readFileSync(0, "utf8").split(/\\r?\\n/)[0] || "").trim();\n  // Print "true" or "false"\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";\n        // Print "true" or "false"\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    // Print "true" or "false"\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[10005] = "";\n    fgets(s, sizeof(s), stdin);\n    s[strcspn(s, "\\r\\n")] = 0;\n    // Print "true" or "false"\n    return 0;\n}\n',
    test_cases: [
      { input: '()[]{}\n', output: 'true', hidden: false },
      { input: '(]\n', output: 'false', hidden: false },
      { input: '({[]})\n', output: 'true', hidden: false },
      { input: '(\n', output: 'false', hidden: true },
      { input: '([)]\n', output: 'false', hidden: true },
    ],
    company_tags: 'Amazon, Microsoft, TCS, Infosys',
    points: 15,
  },
  {
    id: 18,
    title: 'Next Greater Element',
    category: 'DSA',
    sub_topic: 'Stack',
    difficulty: 'Medium',
    description:
      'Given an array of n integers, for each element find the next strictly greater element to its right. If no greater element exists to its right, output -1 for that position.\n\nInput Format:\n- Line 1: Integer n\n- Line 2: n space-separated integers\n\nOutput Format:\n- n space-separated integers\n\nExample:\nInput:\n4\n4 5 2 25\nOutput:\n5 25 25 -1',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = list(map(int, data[1:1 + n]))\n    # Print n space-separated next greater elements\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const nums = data.slice(1, 1 + n).map(Number);\n  // Print n space-separated next greater elements\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        // Print n space-separated next greater elements\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    // Print n space-separated next greater elements\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    // Print n space-separated next greater elements\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '4\n4 5 2 25\n', output: '5 25 25 -1', hidden: false },
      { input: '4\n13 7 6 12\n', output: '-1 12 12 -1', hidden: false },
      { input: '1\n10\n', output: '-1', hidden: false },
      { input: '5\n5 4 3 2 1\n', output: '-1 -1 -1 -1 -1', hidden: true },
      { input: '4\n1 1 2 2\n', output: '2 2 -1 -1', hidden: true },
    ],
    company_tags: 'Amazon, Microsoft, TCS',
    points: 20,
  },
  {
    id: 19,
    title: 'Binary Search',
    category: 'DSA',
    sub_topic: 'Binary Search',
    difficulty: 'Easy',
    description:
      'Given a sorted array of n distinct integers in ascending order and a target value, return the 0-based index of target if found, or -1 otherwise.\n\nInput Format:\n- Line 1: Integer n and integer target\n- Line 2: n space-separated sorted integers\n\nOutput Format:\n- Single integer (0-based index or -1)\n\nExample:\nInput:\n6 9\n-1 0 3 5 9 12\nOutput:\n4',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    target = int(data[1])\n    nums = list(map(int, data[2:2 + n]))\n    # Print index or -1\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const target = Number(data[1]);\n  const nums = data.slice(2, 2 + n).map(Number);\n  // Print index or -1\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int target = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        // Print index or -1\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    if (!(cin >> n >> target)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    // Print index or -1\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n, target;\n    if (scanf("%d %d", &n, &target) != 2) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    // Print index or -1\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '6 9\n-1 0 3 5 9 12\n', output: '4', hidden: false },
      { input: '6 2\n-1 0 3 5 9 12\n', output: '-1', hidden: false },
      { input: '1 5\n5\n', output: '0', hidden: false },
      { input: '4 -10\n-10 -3 0 5\n', output: '0', hidden: true },
      { input: '4 5\n-10 -3 0 5\n', output: '3', hidden: true },
    ],
    company_tags: 'TCS, Infosys, Google, Amazon',
    points: 10,
  },
  {
    id: 20,
    title: 'Reverse Linked List',
    category: 'DSA',
    sub_topic: 'Linked List',
    difficulty: 'Easy',
    description:
      'Build a singly linked list from n integers, reverse the linked list in-place by updating node pointers, and print the values from head to tail. If n == 0, print EMPTY.\n\nInput Format:\n- Line 1: Integer n (0 <= n <= 10^4)\n- Line 2 (if n > 0): n space-separated integers\n\nOutput Format:\n- Space-separated integers of the reversed list, or EMPTY\n\nExample:\nInput:\n5\n1 2 3 4 5\nOutput:\n5 4 3 2 1',
    starter_code_py:
      'import sys\n\nclass Node:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.next = nxt\n\ndef reverse_list(head):\n    # Reverse linked list pointers and return new head\n    return head\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    if n == 0:\n        print("EMPTY")\n        return\n    head = Node(int(data[1]))\n    cur = head\n    for i in range(2, 1 + n):\n        cur.next = Node(int(data[i]))\n        cur = cur.next\n    head = reverse_list(head)\n    out = []\n    while head:\n        out.append(str(head.val))\n        head = head.next\n    print(" ".join(out))\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nclass Node {\n  constructor(val, next = null) {\n    this.val = val;\n    this.next = next;\n  }\n}\n\nfunction reverseList(head) {\n  // Reverse linked list pointers and return new head\n  return head;\n}\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  const n = Number(data[0] || 0);\n  if (n === 0) {\n    console.log("EMPTY");\n    return;\n  }\n  let head = new Node(Number(data[1]));\n  let cur = head;\n  for (let i = 2; i <= n; i++) {\n    cur.next = new Node(Number(data[i]));\n    cur = cur.next;\n  }\n  head = reverseList(head);\n  const out = [];\n  while (head) {\n    out.push(head.val);\n    head = head.next;\n  }\n  console.log(out.join(" "));\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    static class Node {\n        int val;\n        Node next;\n        Node(int val) { this.val = val; }\n    }\n\n    static Node reverseList(Node head) {\n        // Reverse linked list pointers and return new head\n        return head;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        if (n == 0) {\n            System.out.println("EMPTY");\n            return;\n        }\n        Node head = new Node(sc.nextInt());\n        Node cur = head;\n        for (int i = 1; i < n; i++) {\n            cur.next = new Node(sc.nextInt());\n            cur = cur.next;\n        }\n        head = reverseList(head);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) {\n            if (sb.length() > 0) sb.append(" ");\n            sb.append(head.val);\n            head = head.next;\n        }\n        System.out.println(sb.toString());\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int val;\n    Node* next;\n    Node(int v) : val(v), next(nullptr) {}\n};\n\nNode* reverseList(Node* head) {\n    // Reverse linked list pointers and return new head\n    return head;\n}\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    if (n == 0) { cout << "EMPTY\\n"; return 0; }\n    int v; cin >> v;\n    Node* head = new Node(v);\n    Node* cur = head;\n    for (int i = 1; i < n; i++) { cin >> v; cur->next = new Node(v); cur = cur->next; }\n    head = reverseList(head);\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) cout << " ";\n        cout << p->val;\n    }\n    cout << "\\n";\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int val;\n    struct Node* next;\n} Node;\n\nNode* reverseList(Node* head) {\n    // Reverse linked list pointers and return new head\n    return head;\n}\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    if (n == 0) { printf("EMPTY\\n"); return 0; }\n    int v; scanf("%d", &v);\n    Node* head = (Node*)malloc(sizeof(Node));\n    head->val = v; head->next = NULL;\n    Node* cur = head;\n    for (int i = 1; i < n; i++) {\n        scanf("%d", &v);\n        Node* nxt = (Node*)malloc(sizeof(Node));\n        nxt->val = v; nxt->next = NULL;\n        cur->next = nxt; cur = nxt;\n    }\n    head = reverseList(head);\n    for (Node* p = head; p != NULL; p = p->next) {\n        printf("%s%d", p == head ? "" : " ", p->val);\n    }\n    printf("\\n");\n    return 0;\n}\n',
    test_cases: [
      { input: '5\n1 2 3 4 5\n', output: '5 4 3 2 1', hidden: false },
      { input: '2\n1 2\n', output: '2 1', hidden: false },
      { input: '0\n', output: 'EMPTY', hidden: false },
      { input: '1\n42\n', output: '42', hidden: true },
      { input: '4\n-3 0 7 -1\n', output: '-1 7 0 -3', hidden: true },
    ],
    company_tags: 'Amazon, Microsoft, TCS, Infosys',
    points: 15,
  },
  {
    id: 21,
    title: 'Generate Balanced Parentheses',
    category: 'DSA',
    sub_topic: 'Recursion',
    difficulty: 'Medium',
    description:
      'Given n pairs of parentheses, use recursion/backtracking to generate all combinations of well-formed parentheses in lexicographical order ("(" before ")").\n\nInput Format:\n- Single integer n (1 <= n <= 5)\n\nOutput Format:\n- Each valid combination on a separate line in lexicographical order\n\nExample:\nInput:\n2\nOutput:\n(())\n()()',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    # Generate and print all balanced parentheses of length 2*n\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const n = Number(fs.readFileSync(0, "utf8").trim());\n  if (!n) return;\n  // Generate and print all balanced parentheses of length 2*n\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        // Generate and print all balanced parentheses of length 2*n\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    // Generate and print all balanced parentheses of length 2*n\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Generate and print all balanced parentheses of length 2*n\n    return 0;\n}\n',
    test_cases: [
      { input: '1\n', output: '()', hidden: false },
      { input: '2\n', output: '(())\n()()', hidden: false },
      { input: '3\n', output: '((()))\n(()())\n(())()\n()(())\n()()()', hidden: false },
      {
        input: '4\n',
        output:
          '(((())))\n((()()))\n((())())\n((()))()\n(()(()))\n(()()())\n(()())()\n(())(())\n(())()()\n()((()))\n()(()())\n()(())()\n()()(())\n()()()()',
        hidden: true,
      },
      {
        input: '5\n',
        output:
          '((((()))))\n(((()())))\n(((())()))\n(((()))())\n(((())))()\n((()(())))\n((()()()))\n((()())())\n((()()))()\n((())(()))\n((())()())\n((())())()\n((()))(())\n((()))()()\n(()((())))\n(()(()()))\n(()(())())\n(()(()))()\n(()()(()))\n(()()()())\n(()()())()\n(()())(())\n(()())()()\n(())((()))\n(())(()())\n(())(())()\n(())()(())\n(())()()()\n()(((())))\n()((()()))\n()((())())\n()((()))()\n()(()(()))\n()(()()())\n()(()())()\n()(())(())\n()(())()()\n()()((()))\n()()(()())\n()()(())()\n()()()(())\n()()()()()',
        hidden: true,
      },
    ],
    company_tags: 'Google, Microsoft, Amazon',
    points: 20,
  },
  {
    id: 22,
    title: 'Climbing Stairs',
    category: 'DSA',
    sub_topic: 'Dynamic Programming',
    difficulty: 'Easy',
    description:
      'You are climbing a staircase that takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?\n\nInput Format:\n- Single integer n (1 <= n <= 45)\n\nOutput Format:\n- Single integer representing the number of distinct ways\n\nExample:\nInput:\n3\nOutput:\n3',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    # Print number of distinct ways\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const n = Number(fs.readFileSync(0, "utf8").trim());\n  if (!n) return;\n  // Print number of distinct ways\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        // Print number of distinct ways\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    // Print number of distinct ways\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    // Print number of distinct ways\n    return 0;\n}\n',
    test_cases: [
      { input: '2\n', output: '2', hidden: false },
      { input: '3\n', output: '3', hidden: false },
      { input: '1\n', output: '1', hidden: false },
      { input: '5\n', output: '8', hidden: true },
      { input: '40\n', output: '165580141', hidden: true },
    ],
    company_tags: 'Amazon, Google, TCS, Infosys',
    points: 10,
  },
  {
    id: 23,
    title: 'House Robber',
    category: 'DSA',
    sub_topic: 'Dynamic Programming',
    difficulty: 'Medium',
    description:
      'Given an array of non-negative integers representing the amount of money in each house along a street, find the maximum amount you can rob without robbing two adjacent houses.\n\nInput Format:\n- Line 1: Integer n (1 <= n <= 10^4)\n- Line 2: n space-separated non-negative integers\n\nOutput Format:\n- Single integer representing the maximum amount\n\nExample:\nInput:\n4\n1 2 3 1\nOutput:\n4',
    starter_code_py:
      'import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = list(map(int, data[1:1 + n]))\n    # Print maximum amount\n\nif __name__ == "__main__":\n    solve()\n',
    starter_code_js:
      'const fs = require("fs");\n\nfunction solve() {\n  const data = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const nums = data.slice(1, 1 + n).map(Number);\n  // Print maximum amount\n}\n\nsolve();\n',
    starter_code_java:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        // Print maximum amount\n    }\n}\n',
    starter_code_cpp:
      '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    // Print maximum amount\n    return 0;\n}\n',
    starter_code_c:
      '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    int* nums = (int*)malloc((size_t)n * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);\n    // Print maximum amount\n    free(nums);\n    return 0;\n}\n',
    test_cases: [
      { input: '4\n1 2 3 1\n', output: '4', hidden: false },
      { input: '5\n2 7 9 3 1\n', output: '12', hidden: false },
      { input: '1\n7\n', output: '7', hidden: false },
      { input: '4\n2 1 1 2\n', output: '4', hidden: true },
      { input: '3\n0 0 0\n', output: '0', hidden: true },
    ],
    company_tags: 'Amazon, Google, Microsoft',
    points: 20,
  },
];

module.exports = { DSA_PROBLEMS };
