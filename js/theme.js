/* ════════════════════════════════════════════════════════════════════════════
   THEME SYSTEM — applyTheme, picker, matrix rain animation
   ════════════════════════════════════════════════════════════════════════════ */

const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

function applyTheme(themeId) {
  document.documentElement.setAttribute('data-theme', themeId);
  localStorage.setItem('terminal-theme', themeId);
  updateThemePickerUI();
  if (themeId === 'matrix-rain') {
    startMatrixRain();
  } else {
    stopMatrixRain();
  }
}

function openThemePicker() {
  THEME_PICKER.classList.add('show');
  CI.blur();
}

function closeThemePicker() {
  THEME_PICKER.classList.remove('show');
  CI.focus();
}

function isPickerOpen() {
  return THEME_PICKER.classList.contains('show');
}

function updateThemePickerUI() {
  const current = document.documentElement.getAttribute('data-theme');
  document.querySelectorAll('.theme-button').forEach(btn => {
    const isActive = btn.dataset.theme === current ||
      (btn.dataset.theme === 'matrix' && current === 'matrix-rain');
    btn.classList.toggle('active', isActive);
  });
}

function initThemePicker() {
  THEME_GRID.innerHTML = THEMES.map((t, i) => `
    <div class="theme-button" data-theme="${t.id}" data-index="${i}" data-hassub="${t.hasSub ? '1' : ''}">
      <div class="theme-swatch">
        <div class="theme-swatch-color" style="background: ${t.colors[0]}"></div>
        <div class="theme-swatch-color" style="background: ${t.colors[1]}"></div>
      </div>
      <div class="theme-name">${t.name}</div>
    </div>
  `).join('');

  document.querySelectorAll('.theme-button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.hassub === '1') {
        showMatrixSubPicker();
      } else {
        applyTheme(btn.dataset.theme);
        closeThemePicker();
        CI.focus();
      }
    });
  });

  const MATRIX_SUB   = document.getElementById('matrixSubPicker');
  const THEME_GRID_EL = document.getElementById('themeGrid');
  const THEME_HINT   = document.getElementById('themePickerHint');

  function showMatrixSubPicker() {
    THEME_GRID_EL.style.display = 'none';
    THEME_HINT.style.display = 'none';
    document.querySelector('.theme-picker-title').style.display = 'none';
    MATRIX_SUB.classList.add('show');
  }

  function hideMatrixSubPicker() {
    MATRIX_SUB.classList.remove('show');
    THEME_GRID_EL.style.display = '';
    THEME_HINT.style.display = '';
    document.querySelector('.theme-picker-title').style.display = '';
  }

  document.getElementById('matrixCleanBtn').addEventListener('click', () => {
    applyTheme('matrix'); hideMatrixSubPicker(); closeThemePicker(); CI.focus();
  });

  document.getElementById('matrixRainBtn').addEventListener('click', () => {
    applyTheme('matrix-rain'); hideMatrixSubPicker(); closeThemePicker(); CI.focus();
  });

  document.getElementById('matrixBackBtn').addEventListener('click', hideMatrixSubPicker);

  updateThemePickerUI();
}

// ── MATRIX RAIN ANIMATION ─────────────────────────────────────────────
function startMatrixRain() {
  MATRIX_CANVAS.style.display = 'block';
  const canvas = MATRIX_CANVAS;
  const ctx = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const fontSize = 16;
  const columns  = Math.floor(canvas.width / fontSize);
  const drops    = Array(columns).fill(0);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle  = '#00ff41';
    ctx.font       = `${fontSize}px JetBrains Mono`;
    ctx.shadowColor = 'rgba(0, 255, 65, 0.5)';
    ctx.shadowBlur  = 8;

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) drops[i] = 0;
      drops[i]++;
    }
    matrixAnimationId = requestAnimationFrame(drawMatrix);
  }
  drawMatrix();
}

function stopMatrixRain() {
  MATRIX_CANVAS.style.display = 'none';
  if (matrixAnimationId) {
    cancelAnimationFrame(matrixAnimationId);
    matrixAnimationId = null;
  }
  MATRIX_CANVAS.getContext('2d').clearRect(0, 0, MATRIX_CANVAS.width, MATRIX_CANVAS.height);
}

window.addEventListener('resize', () => {
  if (MATRIX_CANVAS.style.display !== 'none') {
    MATRIX_CANVAS.width  = window.innerWidth;
    MATRIX_CANVAS.height = window.innerHeight;
  }
});
