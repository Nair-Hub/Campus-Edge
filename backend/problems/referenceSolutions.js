const REFERENCE_SOLUTIONS = {
  1: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    target = int(data[1 + n])
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            print(seen[diff], i)
            return
        seen[num] = i

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int diff = target - nums[i];
            if (seen.containsKey(diff)) {
                System.out.println(seen.get(diff) + " " + i);
                return;
            }
            seen.put(nums[i], i);
        }
    }
}
`,
  },
  2: {
    python: `import sys

def solve():
    s = sys.stdin.readline().rstrip("\\r\\n")
    cleaned = [c.lower() for c in s if c.isalnum()]
    print("true" if cleaned == cleaned[::-1] else "false")

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isLetterOrDigit(c)) {
                sb.append(Character.toLowerCase(c));
            }
        }
        String cleaned = sb.toString();
        String rev = sb.reverse().toString();
        System.out.println(cleaned.equals(rev) ? "true" : "false");
    }
}
`,
  },
  3: {
    python: `import sys

def solve():
    s = sys.stdin.readline().rstrip("\\r\\n")
    seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1
        seen[ch] = right
        best = max(best, right - left + 1)
    print(best)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        Map<Character, Integer> seen = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (seen.containsKey(ch) && seen.get(ch) >= left) {
                left = seen.get(ch) + 1;
            }
            seen.put(ch, right);
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}
`,
  },
  9: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = []
    idx = 1
    for _ in range(n):
        intervals.append([int(data[idx]), int(data[idx + 1])])
        idx += 2
    intervals.sort()
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    for start, end in merged:
        print(start, end)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }
        Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> merged = new ArrayList<>();
        for (int[] cur : intervals) {
            if (merged.isEmpty() || cur[0] > merged.get(merged.size() - 1)[1]) {
                merged.add(new int[]{cur[0], cur[1]});
            } else {
                int[] last = merged.get(merged.size() - 1);
                last[1] = Math.max(last[1], cur[1]);
            }
        }
        for (int[] m : merged) {
            System.out.println(m[0] + " " + m[1]);
        }
    }
}
`,
  },
  12: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    print(best)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int cur = sc.nextInt();
        int best = cur;
        for (int i = 1; i < n; i++) {
            int x = sc.nextInt();
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
`,
  },
  13: {
    python: `import sys
from collections import Counter

def solve():
    lines = sys.stdin.read().splitlines()
    s = lines[0] if len(lines) > 0 else ""
    t = lines[1] if len(lines) > 1 else ""
    print("true" if Counter(s) == Counter(t) else "false")

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String t = sc.hasNextLine() ? sc.nextLine() : "";
        if (s.length() != t.length()) {
            System.out.println("false");
            return;
        }
        int[] freq = new int[256];
        for (int i = 0; i < s.length(); i++) freq[s.charAt(i)]++;
        for (int i = 0; i < t.length(); i++) freq[t.charAt(i)]--;
        for (int c : freq) {
            if (c != 0) {
                System.out.println("false");
                return;
            }
        }
        System.out.println("true");
    }
}
`,
  },
  14: {
    python: `import sys
from collections import defaultdict

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    res = [sorted(g) for g in groups.values()]
    res.sort(key=lambda g: g[0])
    for g in res:
        print(" ".join(g))

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Map<String, List<String>> groups = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String w = sc.next();
            char[] arr = w.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        List<List<String>> res = new ArrayList<>();
        for (List<String> g : groups.values()) {
            Collections.sort(g);
            res.add(g);
        }
        res.sort(Comparator.comparing(g -> g.get(0)));
        for (List<String> g : res) {
            System.out.println(String.join(" ", g));
        }
    }
}
`,
  },
  15: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))
    l, r = 0, n - 1
    best = 0
    while l < r:
        best = max(best, min(h[l], h[r]) * (r - l))
        if h[l] < h[r]:
            l += 1
        else:
            r -= 1
    print(best)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        int l = 0, r = n - 1, best = 0;
        while (l < r) {
            best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
            if (h[l] < h[r]) l++;
            else r--;
        }
        System.out.println(best);
    }
}
`,
  },
  16: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    target = int(data[1])
    nums = list(map(int, data[2:2 + n]))
    left = 0
    total = 0
    best = n + 1
    for right, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    print(0 if best > n else best)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int left = 0, total = 0, best = n + 1;
        for (int right = 0; right < n; right++) {
            total += nums[right];
            while (total >= target) {
                best = Math.min(best, right - left + 1);
                total -= nums[left++];
            }
        }
        System.out.println(best > n ? 0 : best);
    }
}
`,
  },
  17: {
    python: `import sys

def solve():
    s = sys.stdin.readline().strip()
    pairs = {")": "(", "}": "{", "]": "["}
    stack = []
    for ch in s:
        if ch in "({[":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                print("false")
                return
            stack.pop()
    print("true" if not stack else "false")

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) {
                    System.out.println("false");
                    return;
                }
                char top = stack.pop();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) {
                    System.out.println("false");
                    return;
                }
            }
        }
        System.out.println(stack.isEmpty() ? "true" : "false");
    }
}
`,
  },
  18: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    ans = [-1] * n
    stack = []
    for i, val in enumerate(nums):
        while stack and nums[stack[-1]] < val:
            ans[stack.pop()] = val
        stack.append(i)
    print(" ".join(map(str, ans)))

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
                ans[stack.pop()] = nums[i];
            }
            stack.push(i);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(ans[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
  },
  19: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    target = int(data[1])
    nums = list(map(int, data[2:2 + n]))
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            print(mid)
            return
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    print(-1)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                System.out.println(mid);
                return;
            }
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        System.out.println(-1);
    }
}
`,
  },
  20: {
    python: `import sys

class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def reverse_list(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    if n == 0:
        print("EMPTY")
        return
    head = Node(int(data[1]))
    cur = head
    for i in range(2, 1 + n):
        cur.next = Node(int(data[i]))
        cur = cur.next
    head = reverse_list(head)
    out = []
    while head:
        out.append(str(head.val))
        head = head.next
    print(" ".join(out))

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    static Node reverseList(Node head) {
        Node prev = null, cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        return prev;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        Node head = new Node(sc.nextInt());
        Node cur = head;
        for (int i = 1; i < n; i++) {
            cur.next = new Node(sc.nextInt());
            cur = cur.next;
        }
        head = reverseList(head);
        StringBuilder sb = new StringBuilder();
        while (head != null) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(head.val);
            head = head.next;
        }
        System.out.println(sb.toString());
    }
}
`,
  },
  21: {
    python: `import sys

def solve():
    n = int(sys.stdin.read().strip())
    out = []
    def backtrack(cur, opened, closed):
        if len(cur) == 2 * n:
            out.append(cur)
            return
        if opened < n:
            backtrack(cur + "(", opened + 1, closed)
        if closed < opened:
            backtrack(cur + ")", opened, closed + 1)
    backtrack("", 0, 0)
    print("\\n".join(out))

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    static void backtrack(StringBuilder cur, int opened, int closed, int n, List<String> out) {
        if (cur.length() == 2 * n) {
            out.add(cur.toString());
            return;
        }
        if (opened < n) {
            cur.append('(');
            backtrack(cur, opened + 1, closed, n, out);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (closed < opened) {
            cur.append(')');
            backtrack(cur, opened, closed + 1, n, out);
            cur.deleteCharAt(cur.length() - 1);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<String> out = new ArrayList<>();
        backtrack(new StringBuilder(), 0, 0, n, out);
        for (String s : out) System.out.println(s);
    }
}
`,
  },
  22: {
    python: `import sys

def solve():
    n = int(sys.stdin.read().strip())
    if n <= 2:
        print(n)
        return
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    print(b)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n <= 2) {
            System.out.println(n);
            return;
        }
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
`,
  },
  23: {
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    print(prev1)

if __name__ == "__main__":
    solve()
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int prev2 = 0, prev1 = 0;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            int next = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = next;
        }
        System.out.println(prev1);
    }
}
`,
  },
};

module.exports = { REFERENCE_SOLUTIONS };
