/* =============================================
   ALGOLAB — algorithms.js
   All sorting algorithms + array visualization
   ============================================= */

let arr = [];
let animSpeed = 120;
let sortRunning = false;
let cmpCount = 0, swapCount = 0;
let currentAlgo = 'bubble';

// ---- ALGORITHM DEFINITIONS ---- //
const ALGOS = {
  bubble: {
    name: 'Bubble Sort',
    diff: 'easy',
    desc: 'Compare adjacent elements and swap if out of order',
    time: 'O(n²)',
    space: 'O(1)',
    file: 'bubble_sort.py',
    code: `<span class="kw">def</span> <span class="fn">bubble_sort</span>(arr):
    n = <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(<span class="num">0</span>, n-i-<span class="num">1</span>):
            <span class="kw">if</span> arr[j] > arr[j+<span class="num">1</span>]:
                arr[j], arr[j+<span class="num">1</span>] = arr[j+<span class="num">1</span>], arr[j]
    <span class="kw">return</span> arr`,
    fn: async function (a) {
      let n = a.length;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          cmpCount++;
          renderArray(a, [j, j + 1]);
          updateCounters();
          await sleep(animSpeed);
          if (a[j] > a[j + 1]) {
            swapCount++;
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
          }
        }
      }
    }
  },

  selection: {
    name: 'Selection Sort',
    diff: 'easy',
    desc: 'Find the minimum element and place it at the beginning',
    time: 'O(n²)',
    space: 'O(1)',
    file: 'selection_sort.py',
    code: `<span class="kw">def</span> <span class="fn">selection_sort</span>(arr):
    n = <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        min_idx = i
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(i+<span class="num">1</span>, n):
            <span class="kw">if</span> arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    <span class="kw">return</span> arr`,
    fn: async function (a) {
      let n = a.length;
      for (let i = 0; i < n; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
          cmpCount++;
          renderArray(a, [min, j], [i]);
          updateCounters();
          await sleep(animSpeed);
          if (a[j] < a[min]) min = j;
        }
        swapCount++;
        [a[i], a[min]] = [a[min], a[i]];
      }
    }
  },

  insertion: {
    name: 'Insertion Sort',
    diff: 'easy',
    desc: 'Build sorted array one element at a time',
    time: 'O(n²)',
    space: 'O(1)',
    file: 'insertion_sort.py',
    code: `<span class="kw">def</span> <span class="fn">insertion_sort</span>(arr):
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="fn">len</span>(arr)):
        key = arr[i]
        j = i - <span class="num">1</span>
        <span class="kw">while</span> j >= <span class="num">0</span> <span class="kw">and</span> arr[j] > key:
            arr[j+<span class="num">1</span>] = arr[j]
            j -= <span class="num">1</span>
        arr[j+<span class="num">1</span>] = key
    <span class="kw">return</span> arr`,
    fn: async function (a) {
      for (let i = 1; i < a.length; i++) {
        let key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
          cmpCount++;
          a[j + 1] = a[j];
          j--;
          renderArray(a, [j + 1], [], [i]);
          updateCounters();
          await sleep(animSpeed);
        }
        a[j + 1] = key;
        swapCount++;
      }
    }
  },

  merge: {
    name: 'Merge Sort',
    diff: 'medium',
    desc: 'Divide, sort halves, then merge them together',
    time: 'O(n log n)',
    space: 'O(n)',
    file: 'merge_sort.py',
    code: `<span class="kw">def</span> <span class="fn">merge_sort</span>(arr):
    <span class="kw">if</span> <span class="fn">len</span>(arr) <= <span class="num">1</span>:
        <span class="kw">return</span> arr
    mid = <span class="fn">len</span>(arr) // <span class="num">2</span>
    L = <span class="fn">merge_sort</span>(arr[:mid])
    R = <span class="fn">merge_sort</span>(arr[mid:])
    <span class="kw">return</span> <span class="fn">merge</span>(L, R)

<span class="kw">def</span> <span class="fn">merge</span>(L, R):
    result, i, j = [], <span class="num">0</span>, <span class="num">0</span>
    <span class="kw">while</span> i < <span class="fn">len</span>(L) <span class="kw">and</span> j < <span class="fn">len</span>(R):
        <span class="kw">if</span> L[i] <= R[j]:
            result.append(L[i]); i += <span class="num">1</span>
        <span class="kw">else</span>:
            result.append(R[j]); j += <span class="num">1</span>
    <span class="kw">return</span> result + L[i:] + R[j:]`,
    fn: async function (a) {
      await mergeSort(a, 0, a.length - 1);
    }
  },

  quick: {
    name: 'Quick Sort',
    diff: 'medium',
    desc: 'Pick a pivot and partition around it recursively',
    time: 'O(n log n)',
    space: 'O(log n)',
    file: 'quick_sort.py',
    code: `<span class="kw">def</span> <span class="fn">quick_sort</span>(arr, low, high):
    <span class="kw">if</span> low < high:
        pi = <span class="fn">partition</span>(arr, low, high)
        <span class="fn">quick_sort</span>(arr, low, pi-<span class="num">1</span>)
        <span class="fn">quick_sort</span>(arr, pi+<span class="num">1</span>, high)

<span class="kw">def</span> <span class="fn">partition</span>(arr, low, high):
    pivot = arr[high]
    i = low - <span class="num">1</span>
    <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(low, high):
        <span class="kw">if</span> arr[j] <= pivot:
            i += <span class="num">1</span>
            arr[i], arr[j] = arr[j], arr[i]
    arr[i+<span class="num">1</span>], arr[high] = arr[high], arr[i+<span class="num">1</span>]
    <span class="kw">return</span> i + <span class="num">1</span>`,
    fn: async function (a) {
      await quickSort(a, 0, a.length - 1);
    }
  },

  heap: {
    name: 'Heap Sort',
    diff: 'hard',
    desc: 'Build a max-heap then extract elements in order',
    time: 'O(n log n)',
    space: 'O(1)',
    file: 'heap_sort.py',
    code: `<span class="kw">def</span> <span class="fn">heapify</span>(arr, n, i):
    largest = i
    l, r = <span class="num">2</span>*i+<span class="num">1</span>, <span class="num">2</span>*i+<span class="num">2</span>
    <span class="kw">if</span> l < n <span class="kw">and</span> arr[l] > arr[largest]: largest = l
    <span class="kw">if</span> r < n <span class="kw">and</span> arr[r] > arr[largest]: largest = r
    <span class="kw">if</span> largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        <span class="fn">heapify</span>(arr, n, largest)

<span class="kw">def</span> <span class="fn">heap_sort</span>(arr):
    n = <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n//<span class="num">2</span>-<span class="num">1</span>, -<span class="num">1</span>, -<span class="num">1</span>):
        <span class="fn">heapify</span>(arr, n, i)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n-<span class="num">1</span>, <span class="num">0</span>, -<span class="num">1</span>):
        arr[<span class="num">0</span>], arr[i] = arr[i], arr[<span class="num">0</span>]
        <span class="fn">heapify</span>(arr, i, <span class="num">0</span>)`,
    fn: async function (a) {
      await heapSort(a);
    }
  }
};

// ---- MERGE SORT HELPERS ---- //
async function mergeSort(a, l, r) {
  if (l >= r) return;
  let m = Math.floor((l + r) / 2);
  await mergeSort(a, l, m);
  await mergeSort(a, m + 1, r);
  let tmp = [], i = l, j = m + 1;
  while (i <= m && j <= r) {
    cmpCount++;
    if (a[i] <= a[j]) tmp.push(a[i++]);
    else              tmp.push(a[j++]);
    renderArray(a, [i, j]);
    updateCounters();
    await sleep(animSpeed);
  }
  while (i <= m) tmp.push(a[i++]);
  while (j <= r) tmp.push(a[j++]);
  for (let k = 0; k < tmp.length; k++) a[l + k] = tmp[k];
}

// ---- QUICK SORT HELPERS ---- //
async function quickSort(a, lo, hi) {
  if (lo >= hi) return;
  let pivot = a[hi], i = lo - 1;
  for (let j = lo; j < hi; j++) {
    cmpCount++;
    renderArray(a, [j], [], [hi]);
    updateCounters();
    await sleep(animSpeed);
    if (a[j] <= pivot) { i++; swapCount++; [a[i], a[j]] = [a[j], a[i]]; }
  }
  [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
  swapCount++;
  await quickSort(a, lo, i);
  await quickSort(a, i + 2, hi);
}

// ---- HEAP SORT HELPERS ---- //
async function heapSort(a) {
  let n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(a, n, i);
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    swapCount++;
    renderArray(a, [0, i]);
    updateCounters();
    await sleep(animSpeed);
    await heapify(a, i, 0);
  }
}

async function heapify(a, n, i) {
  let lg = i, l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && a[l] > a[lg]) lg = l;
  if (r < n && a[r] > a[lg]) lg = r;
  if (lg !== i) {
    [a[i], a[lg]] = [a[lg], a[i]];
    swapCount++;
    await heapify(a, n, lg);
  }
}

// ---- UTILITY ---- //
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function setSpeed(v) { animSpeed = parseInt(v); }

// ---- RENDER ---- //
function renderArray(a, highlight = [], sorted = [], pivot = []) {
  const viz = document.getElementById('array-viz');
  if (!viz) return;
  const maxVal = Math.max(...a);
  viz.innerHTML = a.map((v, i) => {
    let color = '#6c63ff';
    if (highlight.includes(i)) color = '#00d9ff';
    if (sorted.includes(i))    color = '#22d3a5';
    if (pivot.includes(i))     color = '#ff9f43';
    const h = Math.max(8, Math.round((v / maxVal) * 160));
    return `<div class="bar" style="height:${h}px;background:${color};flex:1;max-width:28px;"></div>`;
  }).join('');
}

function updateCounters() {
  const c = document.getElementById('cmp-count');
  const s = document.getElementById('swap-count');
  if (c) c.textContent = cmpCount;
  if (s) s.textContent = swapCount;
}

function randomizeArray() {
  arr = Array.from({ length: 30 }, () => Math.floor(Math.random() * 90) + 10);
  cmpCount = 0; swapCount = 0;
  updateCounters();
  const msg = document.getElementById('status-msg');
  const dot = document.getElementById('status-dot');
  if (msg) msg.textContent = 'Ready to visualize';
  if (dot) dot.className = 'status-dot';
  renderArray(arr);
}

async function runSort() {
  if (sortRunning) return;
  sortRunning = true; cmpCount = 0; swapCount = 0;
  const btn = document.getElementById('run-btn');
  const dot = document.getElementById('status-dot');
  const msg = document.getElementById('status-msg');
  if (btn) btn.textContent = '⏳ Running';
  if (dot) dot.className = 'status-dot running';
  if (msg) msg.textContent = `Running ${ALGOS[currentAlgo].name}...`;
  let a = [...arr];
  await ALGOS[currentAlgo].fn(a);
  arr = a;
  renderArray(a);
  sortRunning = false;
  if (btn) btn.textContent = '▶ Run';
  if (dot) dot.className = 'status-dot';
  if (msg) msg.textContent = `✓ Sorted! ${cmpCount} comparisons, ${swapCount} swaps`;
}

function selectAlgo(key) {
  currentAlgo = key;
  const a = ALGOS[key];
  const nameEl  = document.getElementById('algo-name');
  const descEl  = document.getElementById('algo-desc');
  const langEl  = document.getElementById('code-lang');
  const codeEl  = document.getElementById('code-block');
  if (nameEl) nameEl.textContent = a.name;
  if (descEl) descEl.textContent = a.desc;
  if (langEl) langEl.textContent = a.file;
  if (codeEl) codeEl.innerHTML = a.code.split('\n').map(l => `<span class="line">${l}</span>`).join('\n');
  document.querySelectorAll('.algo-item').forEach(el => el.classList.remove('active'));
  const item = document.getElementById('algo-' + key);
  if (item) item.classList.add('active');
  cmpCount = 0; swapCount = 0; updateCounters();
  const msg = document.getElementById('status-msg');
  if (msg) msg.textContent = `${a.name} — ${a.time} time, ${a.space} space`;
}

function initAlgoList() {
  const colors = { easy: '#22d3a5', medium: '#ff9f43', hard: '#ff6b6b' };
  const list = document.getElementById('algo-list');
  if (!list) return;
  list.innerHTML = Object.entries(ALGOS).map(([k, a]) => `
    <div class="algo-item ${k === 'bubble' ? 'active' : ''}" id="algo-${k}" onclick="selectAlgo('${k}')">
      <div class="algo-dot" style="background:${colors[a.diff]}"></div>
      ${a.name}
      <span class="tag ${a.diff}">${a.diff}</span>
    </div>`).join('');
}
