/* ════════════════════════════════════════════════════════════════════════════
   PROCESSOR — Input parsing, pipe/redirection, tab completion, proc()
   ════════════════════════════════════════════════════════════════════════════ */

// ── KNOWN COMMANDS (for tab completion) ──────────────────────────────
const CMDS = [
  'pwd','whoami','cd','ls','cat','touch','mkdir','cp','mv','rm','rmdir',
  'find','locate','whereis','which','grep','sed','head','tail','nl','more','less',
  'ps','top','nice','renice','kill','killall','fg','at','sleep',
  'man','clear','start','passwd','echo','help','exit','challenge','boss',
  'ifconfig','iwconfig','dhclient','dig',
  'chmod','chown','chgrp','umask',
  'apt-get','apt-cache','git',
  'env','set','export','unset',
  'aircrack-ng','nmap','python','python3','ssh','updatedb','history','uname','date','id','sudo','su',
  'read','bash',
  'tar','gzip','gunzip','bzip2','bunzip2','compress','uncompress','dd',
  'fdisk','lsblk','mount','umount','df','fsck',
  'service','shred',
  'mysql','msfconsole','raspistill',
  'traceroute','proxychains','openvpn',
  'iwlist','nmcli','airmon-ng','airodump-ng','aireplay-ng','hciconfig','hcitool','sdptool','l2ping',
  'sysctl','lsmod','modinfo','modprobe','insmod','rmmod','dmesg',
  'crontab','update-rc.d','rcconf','leafpad',
  'pip3','wget'
];

// ── PARSER UTILITIES ──────────────────────────────────────────────────
function parseA(input) {
  const a = [];
  let cur = '', inQ = false, qc = '';
  for (const c of input) {
    if (inQ) { if (c === qc) inQ = false; else cur += c; }
    else if (c === '"' || c === "'") { inQ = true; qc = c; }
    else if (c === ' ') { if (cur) { a.push(cur); cur = ''; } }
    else cur += c;
  }
  if (cur) a.push(cur);
  return a;
}

function parseRedir(input) {
  let inQ = false, qc = '';
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (inQ) { if (c === qc) inQ = false; continue; }
    if (c === '"' || c === "'") { inQ = true; qc = c; continue; }
    if (c === '>' && i + 1 < input.length && input[i + 1] === '>') {
      const cp = input.slice(0, i).trim();
      const fp = input.slice(i + 2).trim();
      if (cp && fp) return { cmdPart: cp, redirFile: fp, append: true };
    }
    if (c === '>') {
      const cp = input.slice(0, i).trim();
      const fp = input.slice(i + 1).trim();
      if (cp && fp) return { cmdPart: cp, redirFile: fp, append: false };
    }
  }
  return null;
}

// ── PIPE SUPPORT ──────────────────────────────────────────────────────
function getOutputLines(raw) {
  const pts = parseA(raw.trim());
  const cmd = pts[0];
  const args = pts.slice(1);

  if (cmd === 'ps') {
    const s = args.join(' ');
    if (s.includes('aux') || s.includes('-e')) return [
      'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND',
      'root         1  0.0  0.1  19064  3324 ?        Ss   10:00   0:00 /sbin/init',
      'root        42  0.0  0.2  34888  5412 tty1     Ss   10:00   0:00 -bash'
    ];
    return [];
  }
  if (cmd === 'cat' && args[0]) {
    const n = getN(res(args[0]));
    if (n && n.type === 'file') return (n.content || '').split('\n');
  }
  if (cmd === 'nl' && args[0]) {
    const n = getN(res(args[0]));
    if (n && n.type === 'file') {
      return (n.content || '').split('\n').map((l, i) =>
        l.trim() ? `${String(i + 1).padStart(6)}\t${l}` : '');
    }
  }
  if ((cmd === 'head' || cmd === 'tail') && args.length) {
    let count = 10;
    const fa = args.filter(a => { const m = a.match(/^-(\d+)$/); if (m) { count = parseInt(m[1]); return false; } return true; });
    const n  = fa[0] ? getN(res(fa[0])) : null;
    if (n && n.type === 'file') {
      const ls = (n.content || '').split('\n');
      return cmd === 'head' ? ls.slice(0, count) : ls.slice(-count);
    }
  }
  if (cmd === 'echo') return [args.join(' ')];
  if (cmd === 'set') {
    return [
      'BASH=/bin/bash', 'BASHOPTS=checkwinsize:cmdlist',
      `HISTSIZE=${histsizeVal}`, `HOME=/root`, `HOSTNAME=kali`, `LANG=en_US.UTF-8`,
      `PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin`,
      `PS1=${ps1Val}`, `PWD=/root`, `SHELL=/bin/bash`, `SHLVL=1`, `TERM=xterm`, `USER=root`,
      ...Object.entries(userVars).map(([k, v]) => `${k}=${v}`)
    ];
  }
  if (cmd === 'env') {
    return [
      'TERM=xterm', 'SHELL=/bin/bash', 'USER=root',
      `PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin`,
      'HOME=/root', `HISTSIZE=${histsizeVal}`, 'HOSTNAME=kali',
      ...Object.entries(userVars).map(([k, v]) => `${k}=${v}`)
    ];
  }
  if (cmd === 'dmesg') {
    return [
      '[  0.000000] Linux version 4.6.0-kali1-amd64 (devel@kali.org)',
      '[  0.000000] BIOS-provided physical RAM map',
      '[  1.234567] usb 1-1: new high-speed USB device number 2 using xhci_hcd',
      '[  2.345678] Bluetooth: Core ver 2.21',
      '[  2.345679] NET: Registered protocol family 31',
      '[  3.456789] HackersAriseNewVideo: module loaded successfully',
      '[  3.456790] video: module HackersAriseNewVideo registered'
    ];
  }
  if (cmd === 'sysctl') {
    return [
      'dev.cdrom.autoclose = 1',
      'dev.cdrom.autoeject = 0',
      'dev.cdrom.check_media = 0',
      'dev.cdrom.debug = 0',
      'net.ipv4.ip_dynaddr = 0',
      'net.ipv4.ip_early_demux = 0',
      'net.ipv4.ip_forward = 0',
      'net.ipv4.ip_forward_use_pmtu = 0',
      'vm.swappiness = 60',
      'vm.vfs_cache_pressure = 100'
    ];
  }
  if (cmd === 'crontab') {
    return [
      '# Crontab for root',
      '# m  h   dom  mon  dow  user   command',
      '00  15   *    *    3    user   /usr/share/MySQLscanner.sh',
      '00   0   10  4,6,8  *  user   /usr/share/MySQLscanner.sh',
      '00  10   *    *   2-4   user   /usr/share/MySQLscanner.sh',
      '@noon user /usr/share/MySQLscanner.sh',
      '@midnight user /usr/share/MySQLscanner.sh'
    ];
  }
  return [];
}

function handlePipe(raw) {
  const pts = raw.split('|');
  if (pts.length !== 2) { er('Multi-stage pipes not supported'); return; }
  const left  = pts[0].trim();
  const right = pts[1].trim();
  const lines = getOutputLines(left);
  const rp    = parseA(right);
  const rc    = rp[0];
  const ra    = rp.slice(1);

  if (rc === 'grep') {
    cGrep(ra, lines);
    // ps aux | grep bash → exercise idx 22
    if (left.includes('ps') && left.includes('aux') && ra[0] && ra[0].includes('bash')) {
      completed[22] = true; updateProgress();
    }
    return;
  }
  if (rc === 'more' || rc === 'less') {
    lines.slice(0, 15).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    ln('<span class="inf">-- More -- (q to quit, ENTER to scroll)</span>');
    return;
  }
  if (rc === 'head') {
    const n = parseInt(ra[0]?.replace('-', '')) || 10;
    lines.slice(0, n).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    return;
  }
  if (rc === 'tail') {
    const n = parseInt(ra[0]?.replace('-', '')) || 10;
    lines.slice(-n).forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    return;
  }
  if (rc === 'wc') { ln(`<span class="hi">      ${lines.length}</span> <span class="inf">lines</span>`); return; }
  er(`${rc}: command not found`);
}

// ── INTERACTIVE MODE (cat >) ──────────────────────────────────────────
function startInt(fp, app) { iMode = true; iFile = fp; iAppend = app; iBuf = []; upP(); }

function endInt() {
  const content  = iBuf.join('\n') + (iBuf.length ? '\n' : '');
  const existing = getN(iFile);
  if (existing && iAppend) existing.content = (existing.content || '') + content;
  else                     setN(iFile, { type: 'file', content });
  iMode = false; iFile = null; iBuf = [];
  ln('<span class="inf">[saved]</span>');
  upP();
  completed[3] = true; updateProgress();
  // Check script content for Chapter 8 exercises
  if (content.includes('#!'))                                { completed[51] = true; updateProgress(); }
  if (content.includes('echo ') || content.includes('echo\n')) { completed[52] = true; updateProgress(); }
  if (content.includes('# ') || content.match(/^#[^!]/m))   { completed[53] = true; updateProgress(); }
  if (content.includes('read '))                             { completed[56] = true; updateProgress(); }
}

// ── TAB COMPLETION ────────────────────────────────────────────────────
function tabC(input) {
  const pts = parseA(input);
  if (!pts.length || (pts.length === 1 && !input.endsWith(' '))) {
    const pre = pts[0] || '';
    const m   = CMDS.filter(c => c.startsWith(pre));
    if (m.length === 1) return m[0] + ' ';
    if (m.length > 1) { blk(); ln(m.join('  ')); }
    return input;
  }
  const last    = input.endsWith(' ') ? '' : pts[pts.length - 1];
  const hasSlash = last.includes('/');
  const dirPart  = hasSlash
    ? res(last.slice(0, last.lastIndexOf('/') + 1) || cwd)
    : cwd;
  const nmPre    = hasSlash ? last.slice(last.lastIndexOf('/') + 1) : last;
  const dn       = getN(dirPart);
  if (!dn || dn.type !== 'dir') return input;
  const matches  = Object.keys(dn.children).filter(n =>
    n.startsWith(nmPre) && (!n.startsWith('.') || nmPre.startsWith('.')));
  if (matches.length === 1) {
    const base     = input.slice(0, input.length - nmPre.length);
    const nd       = dn.children[matches[0]];
    const pathPart = hasSlash ? last.slice(0, last.lastIndexOf('/') + 1) : '';
    return base + pathPart + matches[0] + (nd.type === 'dir' ? '/' : '');
  }
  if (matches.length > 1) { blk(); ln(matches.join('  ')); }
  return input;
}

// ── MAIN COMMAND PROCESSOR ────────────────────────────────────────────
// Commands that should NOT be treated as VAR=value assignments
const CMD_SET = new Set([
  'pwd','whoami','cd','ls','cat','touch','mkdir','cp','mv','rm','rmdir',
  'find','locate','whereis','which','grep','sed','head','tail','nl','more','less',
  'ps','top','nice','renice','kill','killall','fg','at','sleep',
  'man','clear','start','passwd','echo','help','exit','challenge','boss',
  'ifconfig','iwconfig','dhclient','dig','chmod','chown','chgrp','umask',
  'env','set','export','unset','apt-get','apt-cache','git',
  'aircrack-ng','nmap','python','python3','ssh','updatedb','history','uname','date','id','sudo','su',
  'read','bash',
  'tar','gzip','gunzip','bzip2','bunzip2','compress','uncompress','dd',
  'fdisk','lsblk','mount','umount','df','fsck',
  'service','shred',
  'mysql','msfconsole','raspistill',
  'traceroute','proxychains','openvpn',
  'iwlist','nmcli','airmon-ng','airodump-ng','aireplay-ng','hciconfig','hcitool','sdptool','l2ping',
  'sysctl','lsmod','modinfo','modprobe','insmod','rmmod','dmesg',
  'crontab','update-rc.d','rcconf','leafpad',
  'pip3','wget'
]);

function proc(input, silent = false) {
  input = input.trim();
  if (!input) return;

  // ── Comment lines (# ...) — bash ignores them, mark exercise ────
  if (input.startsWith('#')) {
    ln(`<span class="inf"># (comment — ignored by the shell)</span>`);
    completed[53] = true; updateProgress();
    return;
  }

  // ── Interactive (cat >) mode ──────────────────────────────────────
  if (iMode) {
    iBuf.push(input);
    ln(`<span class="oh">${esc(input)}</span>`);
    return;
  }

  // ── MySQL interactive mode ────────────────────────────────────────
  if (mysqlMode) { handleMysql(input); return; }
  // ── Metasploit interactive mode ───────────────────────────────────
  if (msfMode)   { handleMsf(input); return; }

  if (!silent) { hist.unshift(input); hidx = -1; cln(input); }

  // ── Pipe handling ─────────────────────────────────────────────────
  if (input.includes('|') && !input.includes('>')) { handlePipe(input); return; }

  // ── Redirection handling ──────────────────────────────────────────
  const redir = parseRedir(input);
  if (redir) {
    const { cmdPart, redirFile, append } = redir;
    const fp = res(redirFile);
    const cmdTokens = parseA(cmdPart);
    const cmdBase   = cmdTokens[0];
    if (cmdBase === 'cat' && cmdTokens.length === 1) {
      const { par } = pan(fp);
      if (!par) { er(`bash: ${redirFile}: No such file or directory`); return; }
      startInt(fp, append);
      return;
    }
    const { par } = pan(fp);
    if (!par) { er(`bash: ${redirFile}: No such file or directory`); return; }
    captureMode = true; captureBuf = [];
    proc(cmdPart, true);
    captureMode = false;
    const content  = captureBuf.join('\n') + (captureBuf.length ? '\n' : '');
    captureBuf = [];
    const existing = getN(fp);
    if (append && existing && existing.type === 'file') existing.content = (existing.content || '') + content;
    else setN(fp, { type: 'file', content });
    if (!silent) ln(`<span class="inf">→ written to ${esc(redirFile)}</span>`);
    return;
  }

  // ── --help / -h shorthand ─────────────────────────────────────────
  const hm = input.match(/^(\S+)\s+(-h|--help|-\?)$/);
  if (hm) {
    const helps = {
      ls: 'LS(1) - list directory\nUsage: ls [options] [path]',
      cd: 'CD(1) - change directory\nUsage: cd [path]'
    };
    if (helps[hm[1]]) helps[hm[1]].split('\n').forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    else showMan(hm[1]);
    return;
  }

  const pts = parseA(input);
  const cmd = pts[0];
  const args = pts.slice(1);

  // ── VAR=value assignment ──────────────────────────────────────────
  const assignMatch = input.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
  if (assignMatch && !CMD_SET.has(assignMatch[1].toLowerCase())) {
    handleVarAssign(assignMatch[1], assignMatch[2]);
    return;
  }

  // ── PATH=$PATH:/dir pattern ───────────────────────────────────────
  const pathAppend = input.match(/^PATH=\$PATH:(.+)$/);
  if (pathAppend) {
    handlePathAppend(pathAppend[1].replace(/^["']|["']$/g, ''));
    return;
  }

  // ── HISTSIZE=N, PS1="..." direct patterns ─────────────────────────
  const sysAssign = input.match(/^(HISTSIZE|PS1|HISTFILESIZE)=(.*)$/);
  if (sysAssign) {
    const [, varName, rawVal] = sysAssign;
    const varVal = rawVal.replace(/^["']|["']$/g, '');
    if (varName === 'HISTSIZE' || varName === 'HISTFILESIZE') {
      histsizeVal = parseInt(varVal) || 0;
      ln(`<span class="suc">✔ ${varName} set to ${histsizeVal}${histsizeVal === 0 ? ' — stealth mode active 🕵️ (no commands stored)' : ''}</span>`);
      ln(`<span class="inf">Run <span class="hi">export ${varName}</span> to make permanent.</span>`);
    } else if (varName === 'PS1') {
      ps1Val = varVal;
      const display = varVal.replace(/\\u/g, 'root').replace(/\\h/g, 'kali').replace(/\\w/g, '~');
      document.getElementById('ps').textContent = display;
      ln(`<span class="suc">✔ Prompt updated → ${esc(display)}</span>`);
      ln(`<span class="inf">Run <span class="hi">export PS1</span> to persist.</span>`);
    }
    return;
  }

  // ── COMMAND DISPATCH ──────────────────────────────────────────────
  switch (cmd) {
    // Ch 1
    case 'pwd':    cPwd(); break;
    case 'whoami': cWhoami(); break;
    case 'cd':     cCd(args); break;
    case 'ls':
      if (args.some(a => a.includes('hashcat'))) { cLsHashcat(); break; }
      cLs(args); break;
    case 'cat':    cCat(args); break;
    case 'touch':  cTouch(args); break;
    case 'mkdir':  cMkdir(args); break;
    case 'cp':     cCp(args); break;
    case 'mv':     cMv(args); break;
    case 'rm':     cRm(args); break;
    case 'rmdir':  cRmdir(args); break;
    case 'find':
      if (args.includes('-perm') && args.some(a => a.includes('4000') || a.includes('2000'))) {
        cFindSUID(args); break;
      }
      cFind(args); break;
    case 'locate':  cLocate(args); break;
    case 'whereis': cWhereis(args); break;
    case 'which':   cWhich(args); break;
    // Ch 2
    case 'head':   cHead(args); break;
    case 'tail':   cTail(args); break;
    case 'nl':     cNl(args); break;
    case 'more':   cMore(args); break;
    case 'less':   cLess(args); break;
    case 'grep':   cGrep(args); break;
    case 'sed': {
      // Ch 13 — proxychains.conf chain-mode exercises
      const rawSed = args.join(' ');
      if (rawSed.includes('dynamic_chain') && (rawSed.includes('proxychains') || rawSed.includes('-i'))) {
        ln('<span class="suc">✔ dynamic_chain enabled in /etc/proxychains.conf</span>');
        ln('<span class="inf">Dead proxies will be skipped automatically. strict_chain is now commented out.</span>');
        completed[104] = true; updateProgress();
      } else if (rawSed.includes('random_chain') && (rawSed.includes('proxychains') || rawSed.includes('-i'))) {
        ln('<span class="suc">✔ random_chain enabled in /etc/proxychains.conf</span>');
        ln('<span class="inf">proxychains will randomly select proxies from your list each connection.</span>');
        completed[105] = true; updateProgress();
      } else {
        cSed(args);
      }
      break;
    }
    // Ch 3
    case 'ifconfig':  cIfconfig(args); break;
    case 'iwconfig':  cIwconfig(args); break;
    case 'dhclient':  cDhclient(args); break;
    case 'dig':       cDig(args); break;
    // Ch 4
    case 'apt-get':   cAptGet(args); break;
    case 'apt-cache': cAptCache(args); break;
    case 'git':       cGit(args); break;
    // Ch 5
    case 'chmod':  cChmod(args); break;
    case 'chown':  cChown(args); break;
    case 'chgrp':  cChgrp(args); break;
    case 'umask':  cUmask(args); break;
    // Ch 6
    case 'ps':      cPs(args); break;
    case 'top':     cTop(); break;
    case 'nice':    cNice(args); break;
    case 'renice':  cRenice(args); break;
    case 'kill':    cKill(args); break;
    case 'killall': cKillall(args); break;
    case 'fg':      cFg(args); break;
    case 'at':      cAt(args); break;
    case 'sleep':   cSleep(args); break;
    // Ch 7
    case 'env':    cEnv(); break;
    case 'set':
      if (args[0] === '|' && args[1] === 'grep' && args[2]) { cSetGrep(args[2]); }
      else if (args[0] === '|' && args[1] === 'more')       { cSet([]); }
      else                                                    { cSet(args); }
      break;
    case 'export': cExport(args); break;
    case 'unset':  cUnset(args); break;
    // Meta
    case 'echo': {
      const allVarMap = {
        PATH: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/sbin/bin',
        HOME: '/root', USER: 'root', SHELL: '/bin/bash',
        HOSTNAME: 'kali', TERM: 'xterm', SHLVL: '1', PWD: '/root',
        HISTSIZE: histsizeVal.toString(), PS1: ps1Val,
        ...userVars
      };
      const raw = args.join(' ');
      const expanded = raw.replace(/\$([A-Z_][A-Z0-9_]*)/g, (_, name) =>
        allVarMap[name] !== undefined ? allVarMap[name] : '');
      if (expanded === '' && raw.startsWith('$')) ln('');
      else ln(`<span class="of">${esc(expanded)}</span>`);
      if (raw === '$PATH' || raw.trim() === '$PATH') { completed[47] = true; updateProgress(); }
      if (!raw.startsWith('$') && expanded.trim() !== '') { completed[52] = true; updateProgress(); }
      if (raw.includes('$') && !raw.startsWith('$')) { completed[57] = true; updateProgress(); }
      break;
    }
    case 'man':       if (args[0]) showMan(args[0]); else er('What manual page do you want?'); break;
    case 'clear':     O.innerHTML = ''; break;
    case 'start':     cStart(); break;
    case 'help':      cHelp(); break;
    case 'passwd':    cPasswd(); break;
    case 'challenge': cChallenge(args); break;
    case 'boss':      cBoss(); break;
    case 'exit':
    case 'logout':    ln('<span class="inf">logout</span>'); break;
    case 'sudo':      ln('<span class="inf">You are already root. No need for sudo.</span>'); break;
    case 'su':        ln('<span class="inf">Already running as root.</span>'); break;
    case 'aircrack-ng': cAircrackNg(args); break;
    case 'nmap':      cNmapScript(args); break;
    case 'python':
    case 'python3':
      if (args[0] === 'setup.py' && args[1] === 'install') {
        ln('<span class="inf">running install</span>');
        ln('<span class="inf">running build</span>');
        ln('<span class="inf">running build_py</span>');
        ln('<span class="inf">creating build</span>');
        ln('<span class="inf">running install_egg_info</span>');
        ln('<span class="inf">writing /usr/local/lib/python3.6/dist-packages/python_nmap-0.3.4.egg.info</span>');
        ln('<span class="suc">✔ Package installed successfully.</span>');
      } else {
        ln('<span class="hi">Python 3.6.5</span> <span class="inf">(simulated)\n&gt;&gt;&gt;</span>');
      }
      break;
    // Ch 17 — Python Scripting Basics for Hackers
    case 'pip3':  cPip3(args); break;
    case 'wget':  cWget(args); break;
    case 'ssh':       cSshConnect(args); break;
    case 'updatedb':  ln('<span class="inf">Updating locate database... done.</span>'); break;
    case 'history':   hist.forEach((h, i) => ln(`  <span class="inf">${String(hist.length - i).padStart(3)}</span>  ${esc(h)}`)); break;
    case 'uname':
      if (args.includes('-a')) {
        ln('<span class="of">Linux kali 4.15.0-kali2-amd64 #1 SMP Kali 4.15.11-1kali1 x86_64 GNU/Linux</span>');
        completed[119] = true; updateProgress();
      } else {
        ln('Linux');
      }
      break;
    case 'date':      ln(`<span class="of">${new Date().toString()}</span>`); break;
    case 'id':        ln('<span class="of">uid=0(root) gid=0(root) groups=0(root)</span>'); break;
    // Ch 8 — Bash Scripting
    case 'read':    cReadCmd(args); break;
    case 'bash':    ln('<span class="inf">bash: entering subshell (simulated)</span>'); break;
    // Ch 9 — Compression & Archiving
    case 'tar':         cTar(args); break;
    case 'gzip':        cGzip(args); break;
    case 'gunzip':      cGunzip(args); break;
    case 'bzip2':       cBzip2(args); break;
    case 'bunzip2':     cBunzip2(args); break;
    case 'compress':    cCompress(args); break;
    case 'uncompress':  cUncompress(args); break;
    case 'dd':          cDd(args); break;
    // Ch 10 — Filesystem & Storage Device Management
    case 'fdisk':      cFdisk(args); break;
    case 'lsblk':      cLsblk(); break;
    case 'mount':      cMount(args); break;
    case 'umount':     cUmount(args); break;
    case 'df':         cDf(args); break;
    case 'fsck':       cFsck(args); break;
    // Ch 11 — The Logging System
    case 'service':    cService(args); break;
    case 'shred':      cShred(args); break;
    // Ch 12 — Using and Abusing Services
    case 'mysql':       cMysql(args); break;
    case 'msfconsole':  cMsfconsole(); break;
    case 'raspistill':  cRaspistill(args); break;
    // Ch 13 — Becoming Secure and Anonymous
    case 'traceroute':  cTraceroute(args); break;
    case 'proxychains': cProxychains(args); break;
    case 'openvpn':     cOpenvpn(args); break;
    // Ch 14 — Understanding and Inspecting Wireless Networks
    case 'iwlist':      cIwlist(args); break;
    case 'nmcli':       cNmcli(args); break;
    case 'airmon-ng':   cAirmonNg(args); break;
    case 'airodump-ng': cAirodumpNg(args); break;
    case 'aireplay-ng': cAireplayNg(args); break;
    case 'hciconfig':   cHciconfig(args); break;
    case 'hcitool':     cHcitool(args); break;
    case 'sdptool':     cSdptool(args); break;
    case 'l2ping':      cL2ping(args); break;
    // Ch 15 — Managing the Linux Kernel and Loadable Kernel Modules
    case 'sysctl':   cSysctl(args); break;
    case 'lsmod':    cLsmod(); break;
    case 'modinfo':  cModinfo(args); break;
    case 'modprobe': cModprobe(args); break;
    case 'insmod':   cInsmod(args); break;
    case 'rmmod':    cRmmod(args); break;
    case 'dmesg':    cDmesg(args); break;
    // Ch 16 — Automating Tasks with Job Scheduling
    case 'crontab':     cCrontab(args); break;
    case 'update-rc.d': cUpdateRcd(args); break;
    case 'rcconf':      cRcconf(args); break;
    case 'leafpad':     cLeafpad(args); break;
    default:
      // Detect ./scriptname execution
      if (cmd && cmd.startsWith('./')) {
        if (cmd.endsWith('.py')) { cRunPyScript([cmd.slice(2), ...args]); break; }
        cRunScript([cmd.slice(2), ...args]); break;
      }
      if (cmd) er(`${cmd}: command not found\nType 'help' to see available commands`);
  }
}
