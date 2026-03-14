/* =============================================
   ALGOLAB — main.js
   Page routing and initialization
   ============================================= */

// ---- PAGE NAVIGATION ---- //
function showPage(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Deactivate all nav tabs
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

  // Show the requested page
  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');

  // Activate matching nav tab
  document.querySelectorAll('.nav-tab').forEach(tab => {
    const label = tab.textContent.trim().toLowerCase();
    if (label === name || (name === 'home' && label === 'home')) {
      tab.classList.add('active');
    }
  });

  // Page-specific initialization
  if (name === 'sorting') {
    initAlgoList();
    randomizeArray();
    selectAlgo('bubble');
  }
  if (name === 'structures') {
    initDSList();
  }
  if (name === 'trees') {
    initTreeCode();
    renderTree();
  }
  if (name === 'theory') {
    initTheory();
  }
}

// ---- BOOTSTRAP ---- //
document.addEventListener('DOMContentLoaded', () => {
  // The home page is visible by default (set in HTML).
  // Pre-load the code block so it's ready when sorting page opens.
  const codeEl = document.getElementById('code-block');
  if (codeEl && typeof ALGOS !== 'undefined') {
    codeEl.innerHTML = ALGOS['bubble'].code
      .split('\n')
      .map(l => `<span class="line">${l}</span>`)
      .join('\n');
  }
});
