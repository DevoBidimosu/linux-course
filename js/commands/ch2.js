/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 2: Text Manipulation (head, tail, nl, more, less, grep, sed)
   ════════════════════════════════════════════════════════════════════════════ */

function getFileLines(args) {
  if (!args.length) return null;
  const path = args[args.length - 1];
  // Virtual files not in the filesystem
  if (path.includes('passwords.lst')) {
    return ['123456','password','12345678','qwerty','abc123','monkey',
            '1234567','letmein','trustno1','dragon','master','login',
            'hello','pass123','password1','666666','!@#$%^&*','charlie',
            'donald','password2','qwerty123','121212','1q2w3e4r','pokemon',
            '...','shadow','master','654321','superman','qazwsx',
            'michael','football','batman','trustno1','zxcvbnm',
            'sunshine','iloveyou','princess','welcome','admin',
            '[88396 lines total — use grep to filter]'];
  }
  const p = res(path);
  if (!p) return null;
  const n = getN(p);
  if (!n || n.type !== 'file') return null;
  return (n.content || '').split('\n');
}

function cHead(args) {
  let count = 10;
  const fileArgs = args.filter(a => {
    const m = a.match(/^-(\d+)$/);
    if (m) { count = parseInt(m[1]); return false; }
    return true;
  });
  if (!fileArgs.length) { er('head: missing file operand'); return; }
  const lines = getFileLines(fileArgs);
  if (!lines) { er(`head: ${fileArgs[fileArgs.length - 1]}: No such file or directory`); return; }
  lines.slice(0, count).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  completed[8] = true; updateProgress();
}

function cTail(args) {
  let count = 10;
  let startLine = null;
  const nPlus = args.find(a => /^-n\+\d+$/.test(a));
  if (nPlus) startLine = parseInt(nPlus.slice(3)) - 1;
  const fileArgs = args.filter(a => {
    if (a.match(/^-\d+$/)) { count = parseInt(a.slice(1)); return false; }
    if (a === nPlus) return false;
    return true;
  });
  if (!fileArgs.length) { er('tail: missing file operand'); return; }
  const lines = getFileLines(fileArgs);
  if (!lines) { er(`tail: ${fileArgs[fileArgs.length - 1]}: No such file or directory`); return; }
  const out = startLine !== null ? lines.slice(startLine) : lines.slice(-count);
  out.forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  completed[9] = true; updateProgress();
}

function cNl(args) {
  if (!args.length) { er('nl: missing file operand'); return; }
  const fileArgs = args.filter(a => !a.startsWith('-'));
  const lines = getFileLines(fileArgs.length ? fileArgs : args);
  if (!lines) { er(`nl: ${args[args.length - 1]}: No such file or directory`); return; }
  lines.forEach((l, i) => {
    if (l.trim()) ln(`<span class="inf">${String(i + 1).padStart(6)}</span>\t<span class="of">${esc(l)}</span>`);
    else          ln(`<span class="of"></span>`);
  });
  completed[7] = true; updateProgress();
}

function cMore(args) {
  if (!args.length) { er('more: missing file operand'); return; }
  const lines = getFileLines(args);
  if (!lines) { er(`more: ${args[args.length - 1]}: No such file or directory`); return; }
  lines.slice(0, 40).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  if (lines.length > 40) ln(`<span class="inf">-- More -- (${Math.round(40 / lines.length * 100)}%) · q to quit, ENTER to scroll</span>`);
  completed[6] = true; updateProgress();
}

function cLess(args) {
  if (!args.length) { er('less: missing file operand'); return; }
  const lines = getFileLines(args);
  if (!lines) { er(`less: ${args[args.length - 1]}: No such file or directory`); return; }
  lines.slice(0, 40).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  if (lines.length > 40) ln(`<span class="inf">${esc(args[args.length - 1])} · / to search, n for next, q to quit</span>`);
  completed[6] = true; updateProgress();
}

function cGrep(args, lines = []) {
  if (!args.length) { er('grep: missing pattern'); return; }

  // Parse flags
  let countOnly = false;
  const flagArgs = [];
  for (const a of args) {
    if (a === '-c') { countOnly = true; }
    else if (a.startsWith('-')) { /* other flags, ignore */ }
    else { flagArgs.push(a); }
  }

  const pat  = flagArgs[0];
  const file = flagArgs[1];
  if (!pat) { er('grep: missing pattern'); return; }

  const regex = new RegExp(pat, 'i');
  let hits = 0;

  if (!lines.length && file) {
    if (file.includes('passwords.lst')) {
      lines = ['123456','password','12345678','qwerty','abc123','monkey',
               '1234567','letmein','trustno1','dragon','123123','baseball',
               'football','master','666666','shadow','superman','michael',
               '654321','iloveyou','password1','password2','qwerty123',
               '1q2w3e4r','batman','hunter'];
    } else {
      const fp = res(file);
      const n  = fp ? getN(fp) : null;
      if (n && n.type === 'file') lines = (n.content || '').split('\n');
      else { er(`grep: ${file}: No such file`); return; }
    }
  }

  lines.forEach(l => {
    if (regex.test(l)) {
      if (!countOnly) ln(`<span class="of">${esc(l)}</span>`);
      hits++;
    }
  });

  if (countOnly) {
    ln(`<span class="of">${hits}</span>`);
    completed[10] = true; updateProgress(); // grep -c exercise (idx 10, num 11)
  } else if (hits > 0) {
    completed[9] = true; updateProgress();  // plain grep exercise (idx 9, num 10)
  }
}

function cSed(args) {
  if (!args.length) { er('sed: missing expression'); return; }
  const pattern  = args[0];
  const file     = args[1];
  const sedMatch = pattern.match(/^s\/([^\/]*?)\/([^\/]*?)\/(g|\d*)$/);
  if (!sedMatch) { er(`sed: Invalid expression: ${pattern}`); return; }
  const find    = sedMatch[1];
  const replace = sedMatch[2];
  const flag    = sedMatch[3];
  if (!file) { er('sed: No input file specified'); return; }
  const fp = res(file);
  if (!fp) { er(`sed: ${file}: No such file or directory`); return; }
  const n = getN(fp);
  if (!n || n.type !== 'file') { er(`sed: ${file}: Not a file`); return; }
  const content = n.content || '';
  let result;
  if (flag === 'g') {
    result = content.replace(new RegExp(find, 'g'), replace);
  } else if (/^\d+$/.test(flag) && flag !== '') {
    let count = 0; const nth = parseInt(flag);
    result = content.replace(new RegExp(find, 'g'), m => (++count === nth ? replace : m));
  } else {
    result = content.replace(new RegExp(find), replace);
  }
  result.split('\n').forEach(l => { if (l) ln(`<span class="of">${esc(l)}</span>`); });
  completed[11] = true; updateProgress();
}
