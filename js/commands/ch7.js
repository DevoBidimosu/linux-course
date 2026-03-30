/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 7: Environment Variables (env, set, export, unset, echo)
   ════════════════════════════════════════════════════════════════════════════ */

function cEnv() {
  ln('<span class="inf">XDG_VTNR=7</span>');
  ln('<span class="inf">SSHAGENT_PID=922</span>');
  ln('<span class="inf">XDG_SESSION_ID=2</span>');
  ln('<span class="inf">GLADE_PIXMAP_PATH=:echo</span>');
  ln('<span class="hi">TERM=xterm</span>');
  ln('<span class="hi">SHELL=/bin/bash</span>');
  ln('<span class="inf">--snip--</span>');
  ln('<span class="hi">USER=root</span>');
  ln('<span class="inf">--snip--</span>');
  ln('<span class="hi">PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin</span>');
  ln('<span class="inf">--snip--</span>');
  ln('<span class="hi">HOME=/root</span>');
  ln(`<span class="hi">HISTSIZE=${histsizeVal}</span>`);
  ln('<span class="hi">HOSTNAME=kali</span>');
  Object.entries(userVars).forEach(([k, v]) => ln(`<span class="suc">${esc(k)}=${esc(v)}</span>`));
  blk();
  ln('<span class="inf">💡 Use <span class="hi">set | grep [VAR]</span> to search for a specific variable</span>');
  completed[41] = true; updateProgress();
}

function cSet(args) {
  const allVars = [
    'BASH=/bin/bash',
    'BASHOPTS=checkwinsize:cmdlist:complete_fullquote',
    'BASH_ALIASES=()',
    'BASH_ARGC=()',
    'BASH_VERSION=5.1.0(1)-release',
    `HISTSIZE=${histsizeVal}`,
    `HOME=/root`,
    `HOSTNAME=kali`,
    `LANG=en_US.UTF-8`,
    `PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin`,
    `PS1=${ps1Val}`,
    `PWD=/root`,
    `SHELL=/bin/bash`,
    `SHLVL=1`,
    `TERM=xterm`,
    `USER=root`,
    ...Object.entries(userVars).map(([k, v]) => `${k}=${v}`)
  ];
  allVars.slice(0, 12).forEach(v => ln(`<span class="of">${esc(v)}</span>`));
  ln('<span class="inf">-- More -- (press q to quit, ENTER to continue)</span>');
  ln('<span class="inf">💡 Tip: <span class="hi">set | grep VARNAME</span> to jump to a specific variable</span>');
  completed[42] = true; updateProgress();
}

function cSetGrep(varName) {
  const all = {
    HISTSIZE: histsizeVal.toString(), HOME: '/root', HOSTNAME: 'kali',
    SHELL: '/bin/bash', USER: 'root',
    PATH: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin',
    PS1: ps1Val, TERM: 'xterm', LANG: 'en_US.UTF-8', SHLVL: '1', PWD: '/root',
    ...userVars
  };
  const upper   = varName.toUpperCase();
  const matches = Object.entries(all).filter(([k]) => k.includes(upper));
  if (matches.length === 0) {
    ln(`<span class="warn">No variables matching '${esc(varName)}' found.</span>`);
  } else {
    matches.forEach(([k, v]) => ln(`<span class="hi">${esc(k)}=${esc(v)}</span>`));
    completed[43] = true; updateProgress();
  }
}

function cExport(args) {
  const varName = args[0];
  if (!varName) { er('export: missing variable name\nUsage: export VARNAME'); return; }
  const all = { HISTSIZE: histsizeVal.toString(), PS1: ps1Val, ...userVars };
  if (all[varName] !== undefined || ENV_VARS[varName]) {
    ln(`<span class="suc">✔ ${esc(varName)} exported — change is now permanent across all sessions.</span>`);
    if (varName === 'HISTSIZE') { completed[45] = true; updateProgress(); }
    if (varName === 'PS1') {
      document.getElementById('ps').textContent =
        ps1Val.replace(/\\u/g, 'root').replace(/\\h/g, 'kali').replace(/\\w/g, '~');
      completed[46] = true; updateProgress();
    }
  } else {
    ln(`<span class="warn">export: '${esc(varName)}' not set — create it first with ${esc(varName)}=value</span>`);
  }
}

function cUnset(args) {
  const varName = args[0];
  if (!varName) { er('unset: missing variable name\nUsage: unset VARNAME'); return; }
  if (userVars[varName] !== undefined) {
    delete userVars[varName];
    ln(`<span class="suc">✔ ${esc(varName)} unset — variable deleted.</span>`);
    ln(`<span class="inf">Verify: <span class="hi">echo $${esc(varName)}</span> will now return a blank line.</span>`);
    completed[50] = true; updateProgress();
  } else if (ENV_VARS[varName]) {
    ln(`<span class="warn">⚠ Warning: Unsetting system variable '${esc(varName)}' could break your environment!</span>`);
    ln(`<span class="inf">Variable removed for this session. Use with caution.</span>`);
  } else {
    ln(`<span class="inf">${esc(varName)}: variable not set (already blank)</span>`);
  }
}

// ── VAR=value assignment handler (called from processor) ──────────────
function handleVarAssign(varName, rawVal) {
  const varVal = rawVal.replace(/^["']|["']$/g, '');

  if (varName === 'HISTSIZE') {
    histsizeVal = parseInt(varVal) || 0;
    ln(`<span class="suc">✔ HISTSIZE set to ${histsizeVal}${histsizeVal === 0 ? ' — command history disabled (stealth mode 🕵️)' : ''}</span>`);
    ln(`<span class="inf">Run <span class="hi">export HISTSIZE</span> to make this permanent.</span>`);
    completed[44] = true; updateProgress();

  } else if (varName === 'PS1') {
    ps1Val = varVal;
    const display = varVal.replace(/\\u/g, 'root').replace(/\\h/g, 'kali').replace(/\\w/g, '~');
    document.getElementById('ps').textContent = display;
    ln(`<span class="suc">✔ PS1 updated → prompt now shows: ${esc(display)}</span>`);
    ln(`<span class="inf">Run <span class="hi">export PS1</span> to persist across sessions.</span>`);
    completed[46] = true; updateProgress();

  } else if (varName === 'PATH') {
    if (varVal.startsWith('$PATH:') || varVal.startsWith('/usr/local')) {
      const appended = varVal.replace('$PATH', '/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin');
      ln(`<span class="suc">✔ PATH updated — new directory appended.</span>`);
      ln(`<span class="hi">${esc(appended)}</span>`);
    } else {
      ln(`<span class="red">⚠ DANGER: You are REPLACING PATH, not appending!</span>`);
      ln(`<span class="warn">System commands like cd, ls, echo will break.</span>`);
      ln(`<span class="inf">Correct syntax: <span class="hi">PATH=$PATH:${esc(varVal)}</span></span>`);
    }

  } else {
    userVars[varName] = varVal;
    ln(`<span class="suc">✔ ${esc(varName)}="${esc(varVal)}"</span>`);
    ln(`<span class="inf">Run <span class="hi">export ${esc(varName)}</span> to persist across all sessions.</span>`);
    completed[49] = true; updateProgress();
  }
}

// ── PATH=$PATH:/dir shorthand ─────────────────────────────────────────
function handlePathAppend(newDir) {
  ln(`<span class="suc">✔ PATH updated — ${esc(newDir)} appended.</span>`);
  ln(`<span class="hi">/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin:${esc(newDir)}</span>`);
  ln(`<span class="inf">Run <span class="hi">export PATH</span> to persist across sessions.</span>`);
  completed[48] = true; updateProgress();
}
