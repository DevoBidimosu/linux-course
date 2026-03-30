/* ════════════════════════════════════════════════════════════════════════════
   EVENTS — Keyboard shortcuts, input handlers, global mouse handlers
   ════════════════════════════════════════════════════════════════════════════ */

// ── GLOBAL KEYBOARD SHORTCUTS ─────────────────────────────────────────
document.addEventListener('keydown', e => {
  // Alt+T or F2 → theme picker
  if ((e.altKey && e.key.toLowerCase() === 't') || e.key === 'F2') {
    e.preventDefault();
    isPickerOpen() ? closeThemePicker() : openThemePicker();
    return;
  }

  // Escape → close picker or go back to theme grid from matrix sub-picker
  if (e.key === 'Escape') {
    const subPicker = document.getElementById('matrixSubPicker');
    if (subPicker.classList.contains('show')) {
      subPicker.classList.remove('show');
      document.getElementById('themeGrid').style.display = '';
      document.getElementById('themePickerHint').style.display = '';
      document.querySelector('.theme-picker-title').style.display = '';
      return;
    }
    if (isPickerOpen()) { closeThemePicker(); CI.focus(); return; }
  }

  // 1–9 shortcut inside picker → switch and close
  if (isPickerOpen() && /^[1-9]$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) {
    e.preventDefault();
    const idx = parseInt(e.key) - 1;
    if (idx < THEMES.length) { applyTheme(THEMES[idx].id); closeThemePicker(); CI.focus(); return; }
  }
});

// ── MOUSE: refocus input ──────────────────────────────────────────────
document.addEventListener('mousedown', e => {
  if (e.target.closest('#output')) return;
  if (!isPickerOpen()) CI.focus();
});

window.addEventListener('focus', () => {
  if (!isPickerOpen()) CI.focus();
});

// ── CLICK OUTSIDE PICKER → close ─────────────────────────────────────
THEME_PICKER.addEventListener('click', e => {
  if (e.target === THEME_PICKER) closeThemePicker();
});

// ── COMMAND INPUT HANDLER ─────────────────────────────────────────────
CI.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const v = CI.value; CI.value = ''; proc(v);

  } else if (e.key === 'd' && e.ctrlKey) {
    e.preventDefault();
    if (iMode) endInt();

  } else if ((e.key === 'l' || e.key === 'L') && e.ctrlKey) {
    e.preventDefault();
    if (!iMode) O.innerHTML = '';

  } else if (e.key === 'c' && e.ctrlKey) {
    e.preventDefault();
    if (iMode) {
      iMode = false; iFile = null; iBuf = []; upP();
      ln('<span class="inf">^C</span>');
    } else if (CI.value) {
      ln(`<span class="oc">${esc(gps() + CI.value)}</span><span class="inf">^C</span>`);
      CI.value = '';
    }

  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (hidx < hist.length - 1) {
      hidx++;
      CI.value = hist[hidx];
      setTimeout(() => CI.setSelectionRange(CI.value.length, CI.value.length), 0);
    }

  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (hidx > 0) { hidx--; CI.value = hist[hidx]; }
    else { hidx = -1; CI.value = ''; }

  } else if (e.key === 'Tab') {
    e.preventDefault();
    CI.value = tabC(CI.value);
  }
});
