/* =============================================
   ALGOLAB — theory.js
   Theory cards: Big O, concepts, complexity
   ============================================= */

const THEORY_DATA = [
  {
    icon: 'Ο',
    title: 'Big O Notation',
    desc: 'Big O describes the worst-case growth rate of an algorithm as input size (n) grows. Constants and lower-order terms are dropped — only the dominant term matters.',
    complexities: ['O(1) — Constant', 'O(log n) — Logarithmic', 'O(n) — Linear', 'O(n log n) — Linearithmic', 'O(n²) — Quadratic', 'O(2ⁿ) — Exponential'],
    detail: `<strong>Examples:</strong><br>
      O(1): Array index access, hash table lookup<br>
      O(log n): Binary search<br>
      O(n): Linear scan, counting<br>
      O(n log n): Merge sort, heap sort<br>
      O(n²): Bubble sort, nested loops<br>
      O(2ⁿ): Recursive Fibonacci`
  },
  {
    icon: '🔄',
    title: 'Recursion',
    desc: 'A function that calls itself to solve a smaller version of the same problem. Every recursive function must have a base case (stopping condition) to avoid infinite loops.',
    complexities: ['Space: O(n) — call stack depth', 'Time: depends on branching'],
    detail: `<strong>Pattern:</strong><br>
      1. Base case — return immediately<br>
      2. Recursive case — reduce the problem<br>
      3. Combine sub-results<br><br>
      <strong>Watch out for:</strong> stack overflow on deep recursion`
  },
  {
    icon: '⚡',
    title: 'Divide & Conquer',
    desc: 'Recursively break a problem into smaller independent sub-problems, solve each, then combine results. Gives O(n log n) for sorting problems.',
    complexities: ['Time: T(n) = 2T(n/2) + O(n)', 'Result: O(n log n) by Master Theorem'],
    detail: `<strong>Steps:</strong><br>
      1. Divide — split into sub-problems<br>
      2. Conquer — solve recursively<br>
      3. Combine — merge results<br><br>
      <strong>Examples:</strong> Merge Sort, Quick Sort, Binary Search, FFT`
  },
  {
    icon: '💾',
    title: 'Dynamic Programming',
    desc: 'Solve overlapping sub-problems once and store the result (memoization). Avoids exponential recomputation found in naive recursion.',
    complexities: ['Top-down: memoization + recursion', 'Bottom-up: tabulation (iterative)'],
    detail: `<strong>Identify DP problems by:</strong><br>
      • Optimal substructure<br>
      • Overlapping sub-problems<br><br>
      <strong>Classic problems:</strong> Fibonacci, Knapsack, LCS, Coin Change`
  },
  {
    icon: '🌐',
    title: 'Graph Algorithms',
    desc: 'BFS explores nodes level-by-level using a queue (shortest path in unweighted graphs). DFS goes deep using a stack/recursion (cycle detection, topological sort).',
    complexities: ['BFS: O(V + E) — queue-based', 'DFS: O(V + E) — stack / recursion'],
    detail: `<strong>BFS use cases:</strong> Shortest path, level order traversal<br>
      <strong>DFS use cases:</strong> Topological sort, cycle detection, maze solving<br><br>
      V = vertices, E = edges`
  },
  {
    icon: '⚖️',
    title: 'Space vs Time Tradeoff',
    desc: 'Often you can trade memory for speed (or vice versa). Hash tables use O(n) space but give O(1) lookup. Binary search uses O(1) space but requires sorted data.',
    complexities: ['Hash table: O(n) space, O(1) time', 'Binary search: O(1) space, O(log n)'],
    detail: `<strong>Common tradeoffs:</strong><br>
      • Caching / memoization — space for time<br>
      • In-place algorithms — time for space<br>
      • Pre-sorting — upfront cost, faster queries later`
  },
  {
    icon: '🔍',
    title: 'Binary Search',
    desc: 'Efficiently find a target in a sorted array by repeatedly halving the search space. Each step eliminates half the candidates, giving O(log n) time.',
    complexities: ['Time: O(log n)', 'Space: O(1) iterative, O(log n) recursive'],
    detail: `<strong>Requires:</strong> Sorted input<br>
      <strong>Steps:</strong><br>
      1. low = 0, high = n-1<br>
      2. mid = (low + high) // 2<br>
      3. Compare arr[mid] with target<br>
      4. Narrow to left or right half`
  },
  {
    icon: '🏗️',
    title: 'Hash Tables',
    desc: 'Map keys to values using a hash function. Average O(1) for insert, delete, and lookup. Collisions are handled via chaining or open addressing.',
    complexities: ['Average: O(1) all operations', 'Worst case: O(n) with many collisions'],
    detail: `<strong>Key concepts:</strong><br>
      • Hash function maps key → index<br>
      • Load factor = n / capacity<br>
      • Rehashing when load factor > threshold<br>
      • Collision handling: chaining vs open addressing`
  },
];

function initTheory() {
  const grid = document.getElementById('theory-grid');
  if (!grid) return;
  grid.innerHTML = THEORY_DATA.map((t, i) => `
    <div class="theory-card" onclick="showTheoryDetail(${i})">
      <div class="theory-icon">${t.icon}</div>
      <div class="theory-name">${t.title}</div>
      <div class="theory-desc">${t.desc}</div>
      <div class="complexity-row">
        ${t.complexities.slice(0, 2).map(c => `<span class="complexity-pill">${c}</span>`).join('')}
      </div>
    </div>`).join('');
}

function showTheoryDetail(i) {
  const t = THEORY_DATA[i];
  const detail = document.getElementById('theory-detail');
  if (!detail) return;
  detail.style.display = 'block';
  detail.innerHTML = `
    <div class="card">
      <div style="font-size:20px;font-weight:700;margin-bottom:10px;">${t.icon} ${t.title}</div>
      <p style="color:var(--muted);line-height:1.7;margin-bottom:16px;font-size:14px;">${t.desc}</p>
      <div style="font-size:13px;line-height:1.8;color:var(--text);margin-bottom:16px;">${t.detail}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${t.complexities.map(c => `<span class="complexity-pill">${c}</span>`).join('')}
      </div>
    </div>`;
  detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
