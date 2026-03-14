/* =============================================
   ALGOLAB — datastructures.js
   Stack, Queue, and Linked List visualizations
   ============================================= */

let currentDS  = 'stack';
let stackData  = [];
let queueData  = [];
let llData     = [];

// ---- DS SIDEBAR ---- //
const DS_LIST = [
  { key: 'stack',  name: 'Stack',       icon: '📚', desc: 'LIFO — Last In, First Out' },
  { key: 'queue',  name: 'Queue',       icon: '🚶', desc: 'FIFO — First In, First Out' },
  { key: 'linked', name: 'Linked List', icon: '🔗', desc: 'Dynamic node-based structure' },
];

function initDSList() {
  const list = document.getElementById('ds-list');
  if (!list) return;
  list.innerHTML = DS_LIST.map(d => `
    <div class="algo-item ${d.key === 'stack' ? 'active' : ''}" id="ds-${d.key}" onclick="selectDS('${d.key}')">
      ${d.icon} &nbsp;${d.name}
    </div>`).join('');
  renderDS('stack');
}

function selectDS(key) {
  currentDS = key;
  document.querySelectorAll('[id^="ds-"]').forEach(el => el.classList.remove('active'));
  const item = document.getElementById('ds-' + key);
  if (item) item.classList.add('active');
  renderDS(key);
}

function renderDS(key) {
  const area = document.getElementById('ds-viz-area');
  if (!area) return;
  if      (key === 'stack')  area.innerHTML = stackUI();
  else if (key === 'queue')  area.innerHTML = queueUI();
  else                       area.innerHTML = llUI();
}

// =============================================
//  STACK
// =============================================
function stackUI() {
  return `
    <div class="viz-header">
      <div>
        <div class="viz-title">Stack</div>
        <div class="viz-subtitle">LIFO — Last In, First Out</div>
      </div>
    </div>
    <div class="card" style="padding:0;overflow:hidden;">
      <div style="display:flex;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--border);">
        <span style="font-size:12px;color:var(--muted);">Top ↑</span>
        <span style="font-size:12px;color:var(--muted);">Size: <span id="stack-size" style="color:var(--accent2)">${stackData.length}</span></span>
      </div>
      <div class="stack-viz" id="stack-viz">${renderStackItems()}</div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap;">
      <input type="number" class="num-input" id="stack-input" placeholder="Value" value="${randomVal()}">
      <button class="btn primary" onclick="stackPush()">Push</button>
      <button class="btn danger"  onclick="stackPop()">Pop</button>
      <button class="btn"         onclick="stackPeek()">Peek</button>
    </div>
    <div class="status-bar" style="margin-top:12px;">
      <div class="status-dot"></div>
      <span class="status-msg" id="stack-msg">Stack is ready</span>
    </div>
    <div class="code-panel" style="margin-top:16px;">
      <div class="code-header">
        <div class="code-dot" style="background:#ff5f56"></div>
        <div class="code-dot" style="background:#ffbd2e"></div>
        <div class="code-dot" style="background:#27c93f"></div>
        <span class="code-lang">stack.py</span>
      </div>
      <pre><span class="kw">class</span> <span class="fn">Stack</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(<span class="kw">self</span>):
        <span class="kw">self</span>.data = []

    <span class="kw">def</span> <span class="fn">push</span>(<span class="kw">self</span>, val):
        <span class="kw">self</span>.data.append(val)

    <span class="kw">def</span> <span class="fn">pop</span>(<span class="kw">self</span>):
        <span class="kw">if</span> <span class="kw">self</span>.is_empty():
            <span class="kw">raise</span> <span class="fn">IndexError</span>(<span class="str">"Stack underflow"</span>)
        <span class="kw">return</span> <span class="kw">self</span>.data.pop()

    <span class="kw">def</span> <span class="fn">peek</span>(<span class="kw">self</span>):
        <span class="kw">return</span> <span class="kw">self</span>.data[-<span class="num">1</span>]

    <span class="kw">def</span> <span class="fn">is_empty</span>(<span class="kw">self</span>):
        <span class="kw">return</span> <span class="fn">len</span>(<span class="kw">self</span>.data) == <span class="num">0</span></pre>
    </div>`;
}

function renderStackItems() {
  if (stackData.length === 0)
    return '<div style="color:var(--muted);font-size:13px;padding:24px;text-align:center;">Stack is empty</div>';
  return stackData.map((v, i) =>
    `<div class="stack-item ${i === stackData.length - 1 ? 'top' : ''}">${v}</div>`
  ).join('');
}

function stackPush() {
  const input = document.getElementById('stack-input');
  const v = parseInt(input.value);
  if (isNaN(v)) return;
  stackData.push(v);
  document.getElementById('stack-viz').innerHTML = renderStackItems();
  document.getElementById('stack-size').textContent = stackData.length;
  document.getElementById('stack-msg').textContent = `Pushed ${v} onto stack`;
  input.value = randomVal();
}

function stackPop() {
  if (stackData.length === 0) {
    document.getElementById('stack-msg').textContent = '⚠ Stack underflow!';
    return;
  }
  const v = stackData.pop();
  document.getElementById('stack-viz').innerHTML = renderStackItems();
  document.getElementById('stack-size').textContent = stackData.length;
  document.getElementById('stack-msg').textContent = `Popped ${v} from stack`;
}

function stackPeek() {
  if (stackData.length === 0) {
    document.getElementById('stack-msg').textContent = '⚠ Stack is empty!';
    return;
  }
  document.getElementById('stack-msg').textContent =
    `Top element: ${stackData[stackData.length - 1]}`;
}

// =============================================
//  QUEUE
// =============================================
function queueUI() {
  return `
    <div class="viz-header">
      <div>
        <div class="viz-title">Queue</div>
        <div class="viz-subtitle">FIFO — First In, First Out</div>
      </div>
    </div>
    <div class="card" style="padding:0;overflow:hidden;">
      <div style="display:flex;justify-content:space-between;padding:10px 16px;border-bottom:1px solid var(--border);">
        <span style="font-size:12px;color:var(--muted);">← Front &nbsp;&nbsp; Rear →</span>
        <span style="font-size:12px;color:var(--muted);">Size: <span id="queue-size" style="color:var(--accent2)">${queueData.length}</span></span>
      </div>
      <div class="queue-viz" id="queue-viz">${renderQueueItems()}</div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
      <input type="number" class="num-input" id="queue-input" placeholder="Value" value="${randomVal()}">
      <button class="btn primary" onclick="enqueue()">Enqueue</button>
      <button class="btn danger"  onclick="dequeue()">Dequeue</button>
      <button class="btn"         onclick="queueFront()">Front</button>
    </div>
    <div class="status-bar" style="margin-top:12px;">
      <div class="status-dot"></div>
      <span class="status-msg" id="queue-msg">Queue is ready</span>
    </div>
    <div class="code-panel" style="margin-top:16px;">
      <div class="code-header">
        <div class="code-dot" style="background:#ff5f56"></div>
        <div class="code-dot" style="background:#ffbd2e"></div>
        <div class="code-dot" style="background:#27c93f"></div>
        <span class="code-lang">queue.py</span>
      </div>
      <pre><span class="kw">from</span> collections <span class="kw">import</span> deque

<span class="kw">class</span> <span class="fn">Queue</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(<span class="kw">self</span>):
        <span class="kw">self</span>.q = <span class="fn">deque</span>()

    <span class="kw">def</span> <span class="fn">enqueue</span>(<span class="kw">self</span>, val):
        <span class="kw">self</span>.q.append(val)        <span class="cmt"># O(1)</span>

    <span class="kw">def</span> <span class="fn">dequeue</span>(<span class="kw">self</span>):
        <span class="kw">return</span> <span class="kw">self</span>.q.popleft()    <span class="cmt"># O(1)</span>

    <span class="kw">def</span> <span class="fn">front</span>(<span class="kw">self</span>):
        <span class="kw">return</span> <span class="kw">self</span>.q[<span class="num">0</span>]

    <span class="kw">def</span> <span class="fn">is_empty</span>(<span class="kw">self</span>):
        <span class="kw">return</span> <span class="fn">len</span>(<span class="kw">self</span>.q) == <span class="num">0</span></pre>
    </div>`;
}

function renderQueueItems() {
  if (queueData.length === 0)
    return '<div style="color:var(--muted);font-size:13px;padding:20px;">Queue is empty</div>';
  return queueData.map((v, i) =>
    `<div class="queue-item ${i === 0 ? 'front' : ''}">${v}</div>`
  ).join('');
}

function enqueue() {
  const input = document.getElementById('queue-input');
  const v = parseInt(input.value);
  if (isNaN(v)) return;
  queueData.push(v);
  document.getElementById('queue-viz').innerHTML = renderQueueItems();
  document.getElementById('queue-size').textContent = queueData.length;
  document.getElementById('queue-msg').textContent = `Enqueued ${v} at rear`;
  input.value = randomVal();
}

function dequeue() {
  if (queueData.length === 0) {
    document.getElementById('queue-msg').textContent = '⚠ Queue is empty!';
    return;
  }
  const v = queueData.shift();
  document.getElementById('queue-viz').innerHTML = renderQueueItems();
  document.getElementById('queue-size').textContent = queueData.length;
  document.getElementById('queue-msg').textContent = `Dequeued ${v} from front`;
}

function queueFront() {
  if (queueData.length === 0) {
    document.getElementById('queue-msg').textContent = '⚠ Queue is empty!';
    return;
  }
  document.getElementById('queue-msg').textContent = `Front element: ${queueData[0]}`;
}

// =============================================
//  LINKED LIST
// =============================================
function llUI() {
  return `
    <div class="viz-header">
      <div>
        <div class="viz-title">Linked List</div>
        <div class="viz-subtitle">Dynamic chain of nodes with pointers</div>
      </div>
    </div>
    <div class="card" style="padding:0;overflow:hidden;min-height:100px;">
      <div class="ll-viz" id="ll-viz">${renderLL()}</div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
      <input type="number" class="num-input" id="ll-input" placeholder="Value" value="${randomVal()}">
      <button class="btn primary" onclick="llPushFront()">Push Front</button>
      <button class="btn"         onclick="llPushBack()">Push Back</button>
      <button class="btn danger"  onclick="llPopFront()">Pop Front</button>
      <button class="btn danger"  onclick="llPopBack()">Pop Back</button>
    </div>
    <div class="status-bar" style="margin-top:12px;">
      <div class="status-dot"></div>
      <span class="status-msg" id="ll-msg">Linked list is ready</span>
    </div>
    <div class="code-panel" style="margin-top:16px;">
      <div class="code-header">
        <div class="code-dot" style="background:#ff5f56"></div>
        <div class="code-dot" style="background:#ffbd2e"></div>
        <div class="code-dot" style="background:#27c93f"></div>
        <span class="code-lang">linked_list.py</span>
      </div>
      <pre><span class="kw">class</span> <span class="fn">Node</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(<span class="kw">self</span>, val):
        <span class="kw">self</span>.val  = val
        <span class="kw">self</span>.next = <span class="kw">None</span>

<span class="kw">class</span> <span class="fn">LinkedList</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(<span class="kw">self</span>):
        <span class="kw">self</span>.head = <span class="kw">None</span>

    <span class="kw">def</span> <span class="fn">push_front</span>(<span class="kw">self</span>, val):   <span class="cmt"># O(1)</span>
        node      = <span class="fn">Node</span>(val)
        node.next = <span class="kw">self</span>.head
        <span class="kw">self</span>.head = node

    <span class="kw">def</span> <span class="fn">push_back</span>(<span class="kw">self</span>, val):    <span class="cmt"># O(n)</span>
        node = <span class="fn">Node</span>(val)
        <span class="kw">if not</span> <span class="kw">self</span>.head:
            <span class="kw">self</span>.head = node; <span class="kw">return</span>
        cur = <span class="kw">self</span>.head
        <span class="kw">while</span> cur.next: cur = cur.next
        cur.next = node</pre>
    </div>`;
}

function renderLL() {
  if (llData.length === 0)
    return '<div style="color:var(--muted);font-size:13px;padding:20px;">Empty list — NULL</div>';
  return llData.map((v, i) => `
    <div class="ll-node">
      <div class="ll-box ${i === 0 ? 'highlight' : ''}">${v}</div>
      ${i < llData.length - 1 ? '<div class="ll-arrow">→</div>' : ''}
    </div>`).join('') + '<div class="ll-null">&nbsp;→ NULL</div>';
}

function llPushFront() {
  const input = document.getElementById('ll-input');
  const v = parseInt(input.value);
  if (isNaN(v)) return;
  llData.unshift(v);
  document.getElementById('ll-viz').innerHTML = renderLL();
  document.getElementById('ll-msg').textContent = `Pushed ${v} to front — O(1)`;
  input.value = randomVal();
}

function llPushBack() {
  const input = document.getElementById('ll-input');
  const v = parseInt(input.value);
  if (isNaN(v)) return;
  llData.push(v);
  document.getElementById('ll-viz').innerHTML = renderLL();
  document.getElementById('ll-msg').textContent = `Pushed ${v} to back — O(n)`;
  input.value = randomVal();
}

function llPopFront() {
  if (llData.length === 0) { document.getElementById('ll-msg').textContent = '⚠ List is empty!'; return; }
  const v = llData.shift();
  document.getElementById('ll-viz').innerHTML = renderLL();
  document.getElementById('ll-msg').textContent = `Popped ${v} from front`;
}

function llPopBack() {
  if (llData.length === 0) { document.getElementById('ll-msg').textContent = '⚠ List is empty!'; return; }
  const v = llData.pop();
  document.getElementById('ll-viz').innerHTML = renderLL();
  document.getElementById('ll-msg').textContent = `Popped ${v} from back`;
}

// ---- HELPER ---- //
function randomVal() { return Math.floor(Math.random() * 98) + 1; }
