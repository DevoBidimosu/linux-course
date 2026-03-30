/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 5: Permissions (chmod, chown, chgrp, umask, find SUID)
   ════════════════════════════════════════════════════════════════════════════ */

function cChmod(args) {
  if (args.length < 2) { er('chmod: missing operands\nUsage: chmod [mode] [file]'); return; }
  const mode = args[0];
  const file = args.slice(1).join(' ');
  const octalMatch = mode.match(/^[0-7]{3,4}$/);
  const ugoMatch   = mode.match(/^[ugoa][-+=][rwxsXt](,[ugoa][-+=][rwxsXt])*$/);
  if (!octalMatch && !ugoMatch) { er(`chmod: invalid mode: '${mode}'`); return; }
  const fp = res(file);
  if (!fp) { er(`chmod: cannot access '${file}': No such file or directory`); return; }
  const node = getN(fp);
  if (!node) { er(`chmod: cannot access '${file}': No such file or directory`); return; }
  if (octalMatch) { node._mode    = mode; completed[18] = true; updateProgress(); }
  else            { node._modeUgo = mode; completed[39] = true; updateProgress(); }
  ln(`<span class="success">chmod: permissions changed → ${mode} on '${esc(file)}'</span>`);
  completed[18] = true; updateProgress();
}

function cChown(args) {
  if (args.length < 2) { er('chown: missing operands\nUsage: chown [user] [file]'); return; }
  const user = args[0];
  const file = args.slice(1).join(' ');
  const fp   = res(file);
  if (!fp) { er(`chown: cannot access '${file}': No such file or directory`); return; }
  const node = getN(fp);
  if (!node) { er(`chown: cannot access '${file}': No such file or directory`); return; }
  node._owner = user;
  ln(`<span class="success">chown: owner of '${esc(file)}' changed to '${esc(user)}'</span>`);
  completed[19] = true; updateProgress();
}

function cChgrp(args) {
  if (args.length < 2) { er('chgrp: missing operands\nUsage: chgrp [group] [file]'); return; }
  const group = args[0];
  const file  = args.slice(1).join(' ');
  const fp    = res(file);
  if (!fp) { er(`chgrp: cannot access '${file}': No such file or directory`); return; }
  const node = getN(fp);
  if (!node) { er(`chgrp: cannot access '${file}': No such file or directory`); return; }
  node._group = group;
  ln(`<span class="success">chgrp: group of '${esc(file)}' changed to '${esc(group)}'</span>`);
  completed[40] = true; updateProgress();
}

function cUmask(args) {
  if (!args.length) {
    ln('<span class="of">0022</span>');
    blk();
    ln('<span class="inf">Current umask: 022  (new files → 644, new dirs → 755)</span>');
    ln('<span class="inf">  Base file:  666 − 022 = <span class="hi">644</span>  (rw-r--r--)</span>');
    ln('<span class="inf">  Base dir:   777 − 022 = <span class="hi">755</span>  (rwxr-xr-x)</span>');
    completed[38] = true; updateProgress();
    return;
  }
  const mask = args[0];
  if (!mask.match(/^0?[0-7]{3}$/)) { er(`umask: invalid mask: '${mask}'`); return; }
  const m        = parseInt(mask.replace(/^0/, ''), 8);
  const filePerm = (0o666 & ~m).toString(8).padStart(3, '0');
  const dirPerm  = (0o777 & ~m).toString(8).padStart(3, '0');
  ln(`<span class="success">umask set to ${mask}</span>`);
  ln(`<span class="inf">  New files default to <span class="hi">${filePerm}</span></span>`);
  ln(`<span class="inf">  New dirs  default to <span class="hi">${dirPerm}</span></span>`);
  completed[20] = true; updateProgress();
}

function cFindSUID(args) {
  const isSUID = args.some(a => a.includes('4000'));
  const isSGID = args.some(a => a.includes('2000'));
  blk();
  if (isSUID) {
    ln('<span class="file">/usr/bin/chsh</span>');
    ln('<span class="file">/usr/bin/gpasswd</span>');
    ln('<span class="file">/usr/bin/pkexec</span>');
    ln('<span class="file">/usr/bin/sudo</span>');
    ln('<span class="file">/usr/bin/passwd</span>');
    ln('<span class="file">/usr/bin/kismet_capture</span>');
    ln('<span class="file">/usr/lib/openssh/ssh-keysign</span>');
    ln('<span class="file">/usr/lib/dbus-1.0/dbus-daemon-launch-helper</span>');
    ln('<span class="dim">... (truncated)</span>');
    blk();
    ln('<span class="warn">💡 These files run with owner (root) privileges — potential privesc vectors!</span>');
    completed[20] = true; updateProgress();
  } else if (isSGID) {
    ln('<span class="file">/usr/bin/wall</span>');
    ln('<span class="file">/usr/bin/write</span>');
    ln('<span class="file">/usr/bin/chage</span>');
    ln('<span class="file">/usr/bin/expiry</span>');
    ln('<span class="dim">... (truncated)</span>');
    blk();
    ln('<span class="warn">💡 These files run with group privileges — potential SGID escalation vectors!</span>');
    completed[20] = true; updateProgress();
  }
}

function cLsHashcat() {
  ln('<span class="inf">total 32952</span>');
  ln('<span class="of">drwxr-xr-x 5 root root     4096 Dec  5 10:47 <span class="dir">charsets</span></span>');
  ln('<span class="of">-rw-r--r-- 1 root root 33685504 Jun 28  2018 <span class="file">hashcat.hcstat</span></span>');
  ln('<span class="of">-rw-r--r-- 1 root root 33685504 Jun 28  2018 <span class="file">hashcat.hctune</span></span>');
  ln('<span class="of">drwxr-xr-x 2 root root     4096 Dec  5 10:47 <span class="dir">masks</span></span>');
  ln('<span class="of">drwxr-xr-x 2 root root     4096 Dec  5 10:47 <span class="dir">OpenCL</span></span>');
  ln('<span class="of">drwxr-xr-x 3 root root     4096 Dec  5 10:47 <span class="dir">rules</span></span>');
  completed[17] = true; updateProgress();
}
