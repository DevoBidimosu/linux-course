/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 6: Process Management (ps, top, nice, renice, kill, at)
   ════════════════════════════════════════════════════════════════════════════ */

function cPs(args) {
  const s = args.join(' ');
  if (s.includes('aux') || s.includes('-e')) {
    ln('<span class="inf">USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND</span>');
    ln('<span class="of">root         1  0.0  0.1  19064  3324 ?        Ss   10:00   0:00 /sbin/init</span>');
    ln('<span class="of">root        42  0.0  0.2  34888  5412 tty1     Ss   10:00   0:00 -bash</span>');
    ln('<span class="of">root       128  0.0  0.3  52304  7680 tty1     S    10:01   0:00 sshd: root@pts/0</span>');
    ln('<span class="of">root       200  1.2  0.5  98432 12288 ?        Ss   10:02   0:03 /usr/bin/python3</span>');
    ln('<span class="of">root       512  0.0  0.0   4012   752 tty1     R+   10:05   0:00 ps aux</span>');
    completed[21] = true; updateProgress();
  } else {
    ln('<span class="inf">  PID TTY          TIME CMD</span>');
    ln('<span class="of">   42 tty1     00:00:00 bash</span>');
    ln('<span class="of">  512 tty1     00:00:00 ps</span>');
  }
}

function cTop() {
  ln('<span class="hi">top - 10:05:32 up  5:04,  1 user,  load average: 0.00, 0.01, 0.05</span>');
  ln('<span class="of">Tasks:  87 total,   1 running,  86 sleeping,   0 stopped,   0 zombie</span>');
  ln('<span class="of">%Cpu(s):  0.3 us,  0.1 sy,  0.0 ni, 99.5 id,  0.0 wa,  0.1 hi,  0.0 si</span>');
  ln('<span class="of">MiB Mem :   1987.3 total,    423.1 free,    812.4 used,    751.8 buff/cache</span>');
  blk();
  ln('<span class="inf">  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND</span>');
  ln('<span class="of">  200 root      20   0   98432  12288   4096 S   1.2   0.6   0:03.41 python3</span>');
  ln('<span class="of">   42 root      20   0   34888   5412   2048 S   0.0   0.3   0:00.08 bash</span>');
  ln('<span class="of">    1 root      20   0   19064   3324   2560 S   0.0   0.2   0:00.23 init</span>');
  blk();
  ln('<span class="inf">Press <span class="hi">Q</span> to quit top (simulated — type any command to continue)</span>');
  completed[23] = true; updateProgress();
}

function cNice(args) {
  if (!args.length) { er('nice: missing command\nUsage: nice -n [value] [command]'); return; }
  const nFlag = args.indexOf('-n');
  const val   = nFlag !== -1 ? parseInt(args[nFlag + 1]) || 0 : 10;
  const cmd   = args.filter((a, i) => a !== '-n' && i !== nFlag + 1).join(' ') || 'command';
  ln(`<span class="inf">Starting '${esc(cmd)}' with niceness ${val >= 0 ? '+' : ''}${val}</span>`);
  ln(`<span class="suc">✔ Process started with priority ${val} (PID: ${Math.floor(Math.random() * 900) + 100})</span>`);
  ln(`<span class="inf">Range: -20 (highest priority) to +19 (lowest priority)</span>`);
  completed[24] = true; updateProgress();
}

function cRenice(args) {
  if (args.length < 2) { er('renice: missing arguments\nUsage: renice [value] [PID]'); return; }
  const val = parseInt(args[0]);
  const pid = args[1] === '$$' ? 42 : parseInt(args[1]);
  if (isNaN(val)) { er(`renice: invalid priority value: '${args[0]}'`); return; }
  ln(`<span class="inf">${pid}: old priority 0, new priority ${val}</span>`);
  ln(`<span class="suc">✔ Process ${pid} priority changed to ${val}</span>`);
  if (val < 0) ln(`<span class="warn">💡 Negative nice values require root privileges — you are root.</span>`);
  completed[25] = true; updateProgress();
}

function cKill(args) {
  if (!args.length) { er('kill: missing PID\nUsage: kill [-signal] [PID]'); return; }
  const sigFlag = args.find(a => a.startsWith('-'));
  const sig     = sigFlag ? sigFlag.slice(1) : '15';
  const pid     = args.find(a => !a.startsWith('-') && /^\d+|\$\$/.test(a));
  if (!pid) { er('kill: no PID specified'); return; }
  const sigName = sig === '9' ? 'SIGKILL' : sig === '15' ? 'SIGTERM' : `SIG${sig}`;
  ln(`<span class="suc">✔ Signal ${sigName} (${sig}) sent to PID ${pid === '$$' ? 42 : pid}</span>`);
  if (sig === '9')  { ln(`<span class="warn">💡 SIGKILL: process terminated immediately, no cleanup.</span>`); completed[27] = true; updateProgress(); }
  if (sig === '15') ln(`<span class="inf">💡 SIGTERM: graceful shutdown requested. Use -9 to force kill.</span>`);
}

function cKillall(args) {
  if (!args.length) { er('killall: missing process name'); return; }
  const sigFlag = args.find(a => a.startsWith('-'));
  const name    = args.find(a => !a.startsWith('-'));
  const sig     = sigFlag ? sigFlag.slice(1) : '15';
  if (!name) { er('killall: no process name specified'); return; }
  ln(`<span class="suc">✔ All processes named '${esc(name)}' killed with signal ${sig}</span>`);
  completed[36] = true; updateProgress();
}

function cFg(args) {
  const pid = args[0] || '1';
  ln(`<span class="inf">Bringing job ${pid} to foreground...</span>`);
  ln(`<span class="suc">✔ Process ${pid} is now in the foreground.</span>`);
  completed[37] = true; updateProgress();
}

function cAt(args) {
  if (!args.length) { er('at: missing time argument\nUsage: at [time]'); return; }
  const time = args.join(' ');
  ln(`<span class="inf">warning: commands will be executed using /bin/sh</span>`);
  ln(`<span class="inf">at&gt; <span class="hi">(type your command, then press Ctrl+D to submit)</span></span>`);
  ln(`<span class="suc">✔ Job scheduled for: ${esc(time)}</span>`);
  ln(`<span class="inf">job 1 at ${new Date().toUTCString()}</span>`);
  completed[35] = true; updateProgress();
}

function cSleep(args) {
  const secs = parseInt(args[0]) || 1;
  const bg   = args.includes('&') || (args[args.length - 1] === '&');
  if (bg) {
    const pid = Math.floor(Math.random() * 900) + 100;
    ln(`<span class="of">[1] ${pid}</span>`);
    ln(`<span class="inf">Process sleeping for ${secs}s running in background (PID ${pid})</span>`);
    completed[26] = true; updateProgress();
  } else {
    ln(`<span class="inf">Sleeping for ${secs} seconds... (simulated)</span>`);
  }
}
