/* =============================================
   ALGOLAB — tree.js
   Binary Search Tree — Insert, Search, BFS, DFS
   ============================================= */

let treeRoot  = null;
let treeSpeed = 300;

// ---- NODE CLASS ---- //
class TreeNode {
  constructor(val) {
    this.val   = val;
    this.left  = null;
    this.right = null;
  }
}

// ---- BST OPERATIONS ---- //
function bstInsert(root, val) {
  if (!root) return new TreeNode(val);
  if (val < root.val)       root.left  = bstInsert(root.left,  val);
  else if (val > root.val)  root.right = bstInsert(root.right, val);
  return root; // duplicate values are ignored
}

function setTreeSpeed(v) { treeSpeed = parseInt(v); }

// ---- UI ACTIONS ---- //
function treeInsert() {
  const input = document.getElementById('tree-input');
  const v = parseInt(input.value);
  if (isNaN(v) || v < 1 || v > 999) return;
  treeRoot = bstInsert(treeRoot, v);
  renderTree([v]);
  setTreeMsg(`Inserted ${v}`);
  input.value = Math.floor(Math.random() * 98) + 1;
}

async function treeSearch() {
  const input = document.getElementById('tree-input');
  const v = parseInt(input.value);
  if (isNaN(v) || !treeRoot) return;
  let path = [], cur = treeRoot;
  while (cur) {
    path.push(cur.val);
    if (v === cur.val) break;
    cur = v < cur.val ? cur.left : cur.right;
  }
  for (let i = 0; i <= path.length; i++) {
    renderTree([], path.slice(0, i));
    await sleepTree(treeSpeed);
  }
  if (path[path.length - 1] === v) {
    renderTree([v]);
    setTreeMsg(`Found ${v}! Visited ${path.length} node(s): [${path.join(' → ')}]`);
  } else {
    renderTree([]);
    setTreeMsg(`${v} not found in tree`);
  }
}

async function treeBFS() {
  if (!treeRoot) { setTreeMsg('Tree is empty — insert some nodes first'); return; }
  let queue = [treeRoot], visited = [];
  while (queue.length) {
    let node = queue.shift();
    visited.push(node.val);
    if (node.left)  queue.push(node.left);
    if (node.right) queue.push(node.right);
    renderTree([], visited);
    setTreeMsg(`BFS order: [${visited.join(', ')}]`);
    await sleepTree(treeSpeed);
  }
}

async function treeDFS() {
  if (!treeRoot) { setTreeMsg('Tree is empty — insert some nodes first'); return; }
  let visited = [];
  async function inorder(node) {
    if (!node) return;
    await inorder(node.left);
    visited.push(node.val);
    renderTree([], visited);
    setTreeMsg(`DFS in-order: [${visited.join(', ')}]`);
    await sleepTree(treeSpeed);
    await inorder(node.right);
  }
  await inorder(treeRoot);
}

function clearTree() {
  treeRoot = null;
  renderTree([]);
  setTreeMsg('Tree cleared');
}

// ---- LAYOUT ENGINE ---- //
function getTreeLayout(root) {
  const nodes = [], edges = [];
  function layout(node, x, y, spread) {
    if (!node) return;
    nodes.push({ val: node.val, x, y });
    if (node.left) {
      edges.push({ x1: x, y1: y, x2: x - spread, y2: y + 70 });
      layout(node.left,  x - spread, y + 70, spread * 0.55);
    }
    if (node.right) {
      edges.push({ x1: x, y1: y, x2: x + spread, y2: y + 70 });
      layout(node.right, x + spread, y + 70, spread * 0.55);
    }
  }
  layout(root, 0, 40, 160);
  return { nodes, edges };
}

// ---- RENDER ---- //
function renderTree(highlight = [], visited = []) {
  const svg = document.getElementById('tree-svg');
  if (!svg) return;

  if (!treeRoot) {
    svg.setAttribute('viewBox', '0 0 400 200');
    svg.style.minHeight = '200px';
    svg.innerHTML = `
      <text x="200" y="100" text-anchor="middle" fill="#8b90a0"
            font-size="14" font-family="Sora,sans-serif">
        Insert nodes to build the tree
      </text>`;
    return;
  }

  const { nodes, edges } = getTreeLayout(treeRoot);
  const xs    = nodes.map(n => n.x);
  const ys    = nodes.map(n => n.y);
  const minX  = Math.min(...xs) - 50;
  const maxX  = Math.max(...xs) + 50;
  const W     = Math.max(maxX - minX, 320);
  const H     = Math.max(...ys) + 80;
  const ox    = -minX;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.minHeight = Math.min(H, 420) + 'px';

  const edgesHTML = edges.map(e =>
    `<line x1="${e.x1 + ox}" y1="${e.y1}" x2="${e.x2 + ox}" y2="${e.y2}"
           stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/>`
  ).join('');

  const nodesHTML = nodes.map(n => {
    const isHL  = highlight.includes(n.val);
    const isVis = visited.includes(n.val);
    const fill  = isHL  ? '#6c63ff'
                : isVis ? 'rgba(0,217,255,0.2)'
                        : '#1f2435';
    const stroke = isHL  ? '#6c63ff'
                 : isVis ? '#00d9ff'
                         : 'rgba(255,255,255,0.2)';
    const tc     = isHL  ? '#fff'
                 : isVis ? '#00d9ff'
                         : '#e8eaf0';
    return `
      <circle cx="${n.x + ox}" cy="${n.y}" r="20"
              fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <text x="${n.x + ox}" y="${n.y}" text-anchor="middle"
            dominant-baseline="central"
            fill="${tc}" font-size="13" font-weight="600"
            font-family="JetBrains Mono,monospace">${n.val}</text>`;
  }).join('');

  svg.innerHTML = edgesHTML + nodesHTML;
}

// ---- HELPERS ---- //
function sleepTree(ms) { return new Promise(r => setTimeout(r, ms)); }

function setTreeMsg(msg) {
  const el = document.getElementById('tree-status-msg');
  if (el) el.textContent = msg;
}

// ---- BST CODE SNIPPET ---- //
function initTreeCode() {
  const el = document.getElementById('tree-code-block');
  if (!el) return;
  el.innerHTML = `<span class="kw">class</span> <span class="fn">Node</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(<span class="kw">self</span>, val):
        <span class="kw">self</span>.val   = val
        <span class="kw">self</span>.left  = <span class="kw">None</span>
        <span class="kw">self</span>.right = <span class="kw">None</span>

<span class="kw">def</span> <span class="fn">insert</span>(root, val):
    <span class="kw">if not</span> root:
        <span class="kw">return</span> <span class="fn">Node</span>(val)
    <span class="kw">if</span> val &lt; root.val:
        root.left  = <span class="fn">insert</span>(root.left,  val)
    <span class="kw">else</span>:
        root.right = <span class="fn">insert</span>(root.right, val)
    <span class="kw">return</span> root

<span class="kw">def</span> <span class="fn">bfs</span>(root):           <span class="cmt"># Level-order traversal</span>
    queue, result = [root], []
    <span class="kw">while</span> queue:
        node = queue.pop(<span class="num">0</span>)
        result.append(node.val)
        <span class="kw">if</span> node.left:  queue.append(node.left)
        <span class="kw">if</span> node.right: queue.append(node.right)
    <span class="kw">return</span> result

<span class="kw">def</span> <span class="fn">dfs_inorder</span>(root):   <span class="cmt"># Left → Root → Right</span>
    <span class="kw">if not</span> root: <span class="kw">return</span> []
    <span class="kw">return</span> (
        <span class="fn">dfs_inorder</span>(root.left)  +
        [root.val]               +
        <span class="fn">dfs_inorder</span>(root.right)
    )`;
}
