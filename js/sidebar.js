/* ════════════════════════════════════════════════════════════════════════════
   SIDEBAR — Interactions, view toggle, exercise rendering, progress
   ════════════════════════════════════════════════════════════════════════════ */

// ── SIDEBAR BUTTON INTERACTIONS ───────────────────────────────────────
MINIMIZE_BTN.addEventListener('click', () => {
  SIDEBAR.classList.toggle('minimized');
  MINIMIZE_BTN.textContent = SIDEBAR.classList.contains('minimized') ? '+' : '−';
});

CLOSE_BTN.addEventListener('click', () => {
  SIDEBAR.style.position = '';
  SIDEBAR.style.left     = '';
  SIDEBAR.style.top      = '';
  SIDEBAR.style.display  = 'none';
});

TOGGLE_SIDEBAR_BTN.addEventListener('click', () => {
  SIDEBAR.style.display = (SIDEBAR.style.display === 'none') ? 'flex' : 'none';
});

// ── RESIZABLE SIDEBAR ─────────────────────────────────────────────────
SIDEBAR_RESIZE.addEventListener('mousedown', (event) => {
  isResizing = true;
  const startX     = event.clientX;
  const startWidth = SIDEBAR.offsetWidth;

  const moveFn = (e) => {
    const newWidth = startWidth + (e.clientX - startX);
    if (newWidth > 200 && newWidth < 600) SIDEBAR.style.width = newWidth + 'px';
  };

  const stopFn = () => {
    isResizing = false;
    document.removeEventListener('mousemove', moveFn);
    document.removeEventListener('mouseup',   stopFn);
  };

  document.addEventListener('mousemove', moveFn);
  document.addEventListener('mouseup',   stopFn);
});

// ── VIEW TOGGLE (Summarized / Detailed) ───────────────────────────────
VIEW_BTNS.forEach(btn => {
  btn.addEventListener('click', () => {
    VIEW_BTNS.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const view = btn.dataset.view;
    document.getElementById('summarizedView').classList.toggle('hidden', view !== 'summarized');
    document.getElementById('detailedView').classList.toggle('hidden',   view !== 'detailed');
  });
});

// ── RENDER FUNCTIONS ──────────────────────────────────────────────────
function renderSummaryExercises() {
  const container = document.getElementById('summaryExercises');
  container.innerHTML = EXERCISE_DATA.map((ex, i) => `
    <div class="exercise${completed[i] ? ' completed' : ''}" data-ex="${i}">
      <span class="exercise-number">${ex.num}</span><span class="exercise-text">${ex.name}</span>
      <div class="exercise-desc">${ex.summary}</div>
    </div>
  `).join('');
}

function renderDetailedExercises() {
  const container = document.getElementById('detailExercises');
  container.innerHTML = EXERCISE_DATA.map((ex, i) => `
    <div class="detailed-exercise${completed[i] ? ' completed' : ''}" data-ex="${i}">
      <div class="exercise-header">
        <div class="exercise-checkbox" onclick="toggleExercise(${i})"></div>
        <span class="exercise-num">${ex.num}</span>
        <span class="exercise-cmd">${ex.name}</span>
      </div>
      <div class="exercise-body">
        ${ex.detailed}
        <div class="cmd-code">$ ${ex.command}</div>
      </div>
    </div>
  `).join('');
}

function renderDetailedReference() {
  const container = document.getElementById('detailReference');
  container.innerHTML = Object.entries(REFERENCE_DATA).map(([cat, items]) => `
    <div class="ref-category">
      <div class="ref-title">${cat}</div>
      ${items.map(item => `
        <div class="ref-item">
          <span class="ref-cmd">${item.cmd}</span> — <span class="ref-desc">${item.desc}</span>
        </div>
      `).join('')}
    </div>
  `).join('');
}

function toggleExercise(i) {
  completed[i] = !completed[i];
  updateProgress();
  renderDetailedExercises();
}

function updateProgress() {
  const count      = completed.filter(Boolean).length;
  const percentage = (count / 135) * 100;
  document.getElementById('progressFill').style.width = percentage + '%';
  document.getElementById('progressText').textContent = `${count} / 135`;
  renderSummaryExercises();
}
