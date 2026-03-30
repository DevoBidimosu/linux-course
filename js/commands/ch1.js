/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 1: Basics (navigation, files, dirs)
   ════════════════════════════════════════════════════════════════════════════ */

function cPwd()    { ln(`<span class="of">${cwd}</span>`); completed[0] = true; updateProgress(); }
function cWhoami() { ln('<span class="of">root</span>');   completed[1] = true; updateProgress(); }

function cCd(args) {
  if (!args.length) { cwd = '/root'; upP(); return; }
  const np = res(args[0]);
  if (!np) { er(`cd: ${args[0]}: No such file or directory`); return; }
  const n = getN(np);
  if (!n || n.type !== 'dir') { er(`cd: ${args[0]}: Not a directory`); return; }
  cwd = np; upP();
}

function cLs(args) {
  let path = cwd;
  let flagL = false, flagA = false, flagH = false;

  for (const arg of args) {
    if (arg.startsWith('-')) {
      const flags = arg.slice(1);
      if (flags.includes('l')) flagL = true;
      if (flags.includes('a')) flagA = true;
      if (flags.includes('h')) flagH = true;
    } else {
      const p = res(arg);
      if (p) path = p;
      else { er(`ls: cannot access '${arg}': No such file or directory`); return; }
    }
  }

  const n = getN(path);
  if (!n) { er(`ls: ${path}: No such file or directory`); return; }
  if (n.type !== 'dir') { er(`ls: ${path}: Not a directory`); return; }

  // Collect entries
  const hidden = [
    { nm: '.', nd: n },
    { nm: '..', nd: { type: 'dir' } }
  ];
  const dotfiles = [];
  const regular  = [];
  Object.entries(n.children).forEach(([nm, nd]) => {
    (nm.startsWith('.') ? dotfiles : regular).push({ nm, nd });
  });

  const entries = flagA
    ? [...hidden, ...dotfiles, ...regular]
    : regular;

  function humanSize(bytes) {
    if (!flagH) return String(bytes || 4096).padStart(8);
    const b = bytes || 4096;
    if (b >= 1048576) return `${(b/1048576).toFixed(1)}M`.padStart(5);
    if (b >= 1024)    return `${(b/1024).toFixed(1)}K`.padStart(5);
    return `${b}`.padStart(5);
  }

  if (flagL) {
    const total = entries.filter(e => e.nm !== '.' && e.nm !== '..').length * 4;
    ln(`<span class="inf">total ${flagH ? Math.ceil(total/1024)+'K' : total}</span>`);
    entries.forEach(({ nm, nd }) => {
      const isDir  = nd.type === 'dir';
      const type   = isDir ? 'd' : '-';
      const mode   = isDir ? 'rwxr-xr-x' : 'rw-r--r--';
      const size   = humanSize(nd.content ? nd.content.length : (isDir ? 4096 : 0));
      const color  = nm.startsWith('.') ? 'of'
                   : isDir              ? 'dir'
                   :                      'file';
      ln(`<span class="of">${type}${mode} 1 root root ${size} Dec  5 10:00 <span class="${color}">${nm}</span></span>`);
    });
  } else {
    entries.forEach(({ nm, nd }) => {
      const color = nm.startsWith('.') ? 'of'
                  : nd.type === 'dir'  ? 'dir'
                  :                      'file';
      ln(`<span class="${color}">${nm}</span>`);
    });
  }

  completed[2] = true; updateProgress();
  if (path === '/dev' || path === res('/dev')) { completed[69] = true; updateProgress(); }
}

function cCat(args) {
  if (!args.length) { er('cat: No file specified'); return; }

  // Special-case files that live outside the virtual filesystem
  if (args[0].includes('passwords.lst')) {
    ln('<span class="of">123456</span>'); ln('<span class="of">password</span>');
    ln('<span class="of">12345678</span>'); ln('<span class="of">qwerty</span>');
    ln('<span class="of">abc123</span>'); ln('<span class="of">monkey</span>');
    ln('<span class="of">1234567</span>'); ln('<span class="of">letmein</span>');
    ln('<span class="of">trustno1</span>'); ln('<span class="of">dragon</span>');
    ln('<span class="inf">... [88386 more passwords] ...</span>');
    ln('<span class="inf">File: /usr/share/wordlists/metasploit/passwords.lst  (88396 lines)</span>');
    completed[5] = true; updateProgress();
    return;
  }

  const p = res(args[0]);
  if (!p) { er(`cat: ${args[0]}: No such file or directory`); return; }
  const n = getN(p);
  if (!n || n.type !== 'file') { er(`cat: ${args[0]}: No such file`); return; }
  (n.content || '').split('\n').forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  if (args[0].includes('passwords.lst'))                              { completed[5]  = true; updateProgress(); }
  if (args[0].includes('resolv.conf') || args[0].includes('/etc/hosts')) { completed[16] = true; updateProgress(); }
  if (args[0] && args[0].includes('fstab'))                          { completed[75] = true; updateProgress(); }
  if (args[0] && args[0].includes('rsyslog.conf'))                   { completed[80] = true; updateProgress(); }
  if (args[0] && args[0].includes('logrotate.conf'))                 { completed[81] = true; updateProgress(); }
  if (args[0] && args[0].includes('/var/www/html/index.html'))       { completed[90] = true; updateProgress(); }
  if (args[0] && args[0].includes('proxychains.conf'))              { completed[101] = true; updateProgress(); }
  if (args[0] && args[0].includes('sysctl.conf'))                   { completed[122] = true; updateProgress(); }
  if (args[0] && args[0].includes('crontab'))                       { completed[125] = true; updateProgress(); }
}

function cTouch(args) {
  if (!args.length) { er('touch: missing operand'); return; }
  const p = res(args[0]);
  const { par, name } = pan(p);
  const pn = getN(par);
  if (!pn || pn.type !== 'dir') { er(`touch: ${par}: No such file or directory`); return; }
  if (!pn.children[name]) pn.children[name] = { type: 'file', content: '' };
  completed[3] = true; updateProgress();
}

function cMkdir(args) {
  if (!args.length) { er('mkdir: missing operand'); return; }
  const p = res(args[0]);
  const { par, name } = pan(p);
  const pn = getN(par);
  if (!pn || pn.type !== 'dir') { er(`mkdir: ${par}: No such file or directory`); return; }
  if (!pn.children[name]) pn.children[name] = { type: 'dir', children: {} };
  completed[4] = true; updateProgress();
}

function cCp(args) {
  if (args.length < 2) { er('cp: missing operand'); return; }
  const sp = res(args[0]), dp = res(args[1]);
  const sn = getN(sp);
  if (!sn) { er(`cp: ${args[0]}: No such file`); return; }
  const { par, name } = pan(dp);
  const pn = getN(par);
  if (!pn) { er(`cp: ${par}: No such file or directory`); return; }
  pn.children[name] = JSON.parse(JSON.stringify(sn));
  completed[4] = true; updateProgress();
}

function cMv(args) {
  if (args.length < 2) { er('mv: missing operand'); return; }
  const sp = res(args[0]), dp = res(args[1]);
  const sn = getN(sp);
  if (!sn) { er(`mv: ${args[0]}: No such file`); return; }
  const { par: spar, name: sname } = pan(sp);
  const spn = getN(spar);
  if (!spn) { er(`mv: ${spar}: No such file or directory`); return; }
  const { par: dpar, name: dname } = pan(dp);
  const dpn = getN(dpar);
  if (!dpn) { er(`mv: ${dpar}: No such file or directory`); return; }
  delete spn.children[sname];
  dpn.children[dname] = sn;
  completed[4] = true; updateProgress();
}

function cRm(args) {
  if (!args.length) { er('rm: missing operand'); return; }
  const p = res(args[0]);
  const { par, name } = pan(p);
  const pn = getN(par);
  if (!pn || pn.type !== 'dir') { er(`rm: ${par}: No such file or directory`); return; }
  if (!pn.children[name]) { er(`rm: ${args[0]}: No such file`); return; }
  delete pn.children[name];
  completed[4] = true; updateProgress();
}

function cRmdir(args) {
  if (!args.length) { er('rmdir: missing operand'); return; }
  const p = res(args[0]);
  const { par, name } = pan(p);
  const pn = getN(par);
  if (!pn) { er(`rmdir: ${par}: No such file or directory`); return; }
  const dn = pn.children[name];
  if (!dn || dn.type !== 'dir') { er(`rmdir: ${args[0]}: Not a directory`); return; }
  if (Object.keys(dn.children).length > 0) { er(`rmdir: ${args[0]}: Directory not empty`); return; }
  delete pn.children[name];
  completed[4] = true; updateProgress();
}

function cFind(args) {
  if (args.length < 2) { er('find: missing arguments'); return; }
  const path = res(args[0]);
  const term = args[args.length - 1];
  const n = getN(path);
  if (!n) { er(`find: ${args[0]}: No such file`); return; }
  function search(dir, prefix = '') {
    Object.entries(dir.children || {}).forEach(([nm, nd]) => {
      const full = prefix ? prefix + '/' + nm : nm;
      if (nm.includes(term)) ln(`<span class="file">${full}</span>`);
      if (nd.type === 'dir') search(nd, full);
    });
  }
  search(n);
}

function cLocate(args) {
  if (!args.length) { er('locate: missing search term'); return; }
  const term = args[0];
  if (term === 'rsyslog') {
    const files = [
      '/etc/rsyslog.conf','/etc/rsyslog.d','/etc/default/rsyslog',
      '/etc/init.d/rsyslog','/etc/logcheck/ignore.d.server/rsyslog',
      '/etc/logrotate.d/rsyslog','/etc/rc0.d/K04rsyslog',
      '/usr/sbin/rsyslogd','/var/spool/rsyslog'
    ];
    files.forEach(f => ln(`<span class="inf">${f}</span>`));
    completed[79] = true; updateProgress();
    return;
  }
  if (term.includes('auth.log')) {
    ['auth.log','auth.log.1','auth.log.2','auth.log.3','auth.log.4']
      .forEach(f => ln(`<span class="inf">/var/log/${f}</span>`));
    completed[82] = true; updateProgress();
    return;
  }
  ln(`<span class="inf">/root/${term}</span>`);
}

function cWhereis(args) {
  if (!args.length) { er('whereis: missing command'); return; }
  ln(`<span class="inf">${args[0]}: /bin/${args[0]} /usr/bin/${args[0]}</span>`);
}

function cWhich(args) {
  if (!args.length) { er('which: missing command'); return; }
  ln(`<span class="inf">/bin/${args[0]}</span>`);
}

function cStart() {
  ln('<span class="hi">┌───────────────────────────────────────────────────────────────┐</span>');
  ln('<span class="hi">│  Linux Basics for Hackers — Ch 1–17 Interactive Terminal  ⚔️  │</span>');
  ln('<span class="hi">└───────────────────────────────────────────────────────────────┘</span>');
  blk();
  ln('<span class="inf">Last login: Now on tty1</span>');
  blk();
  ln('<span class="inf">Logged in as <span class="hi">root</span>. The filesystem is yours to explore.</span>');
  ln('<span class="inf">Type <span class="hi">help</span> for all commands · <span class="hi">man [cmd]</span> for manual pages</span>');
  ln('<span class="inf">Check the sidebar for exercises and quick reference.</span>');
  blk();
  ln('<span class="inf">Shortcuts: <span class="hi">Tab</span> autocomplete · <span class="hi">↑↓</span> history · <span class="hi">Ctrl+L</span> clear · <span class="hi">Alt+T</span> themes</span>');
  blk();
  ln('<span class="inf">Parts available: <span class="hi">challenge 1</span> · <span class="hi">challenge 2</span> · <span class="hi">challenge 3</span> · <span class="hi">challenge 4</span> · <span class="hi">challenge 5</span> · <span class="hi">challenge 6</span> · <span class="hi">challenge 7</span> · <span class="hi">challenge 8</span> · <span class="hi">challenge 9</span> · <span class="hi">challenge 10</span> · <span class="hi">challenge 11</span> · <span class="hi">challenge 12</span> · <span class="hi">challenge 13</span> · <span class="hi">challenge 14</span> · <span class="hi">challenge 15</span> · <span class="hi">challenge 16</span> · <span class="hi">challenge 17</span></span>');
  ln('<span class="inf">Ch 17 preview: <span class="hi">pip3 install python-nmap</span> → <span class="hi">./hackers-arise_greetings.py</span> → <span class="hi">./HackersAriseSSHBannerGrab.py</span> → <span class="hi">./tcp_server.py</span> → <span class="hi">./ftpcracker.py</span></span>');
  blk();
}

function cHelp() {
  ln('<span class="hi">Available Commands:</span>');
  blk();
  ln('<span class="warn">── Ch 1: Basics ──────────────────────────────────</span>');
  ln('<span class="cmd">pwd</span>          - Print working directory');
  ln('<span class="cmd">whoami</span>       - Show current user');
  ln('<span class="cmd">cd [path]</span>    - Change directory');
  ln('<span class="cmd">ls [path]</span>    - List directory contents');
  ln('<span class="cmd">cat [file]</span>   - Display file contents');
  ln('<span class="cmd">touch [file]</span> - Create empty file');
  ln('<span class="cmd">mkdir [dir]</span>  - Create directory');
  ln('<span class="cmd">cp [src] [dst]</span> - Copy file');
  ln('<span class="cmd">mv [src] [dst]</span> - Move/rename file');
  ln('<span class="cmd">rm [file]</span>    - Delete file');
  blk();
  ln('<span class="warn">── Ch 2: Text Manipulation ───────────────────────</span>');
  ln('<span class="cmd">head [-N] [file]</span> - Show first N lines (default 10)');
  ln('<span class="cmd">tail [-N] [file]</span> - Show last N lines (default 10)');
  ln('<span class="cmd">nl [file]</span>    - Display file with line numbers');
  ln('<span class="cmd">more [file]</span>  - Paginated file view');
  ln('<span class="cmd">less [file]</span>  - Paginated view with search');
  ln('<span class="cmd">grep [pat] [file]</span> - Filter lines matching pattern');
  ln('<span class="cmd">sed s/old/new/g [file]</span> - Find & replace (g=global, N=Nth)');
  blk();
  ln('<span class="warn">── Ch 3: Networking ──────────────────────────────</span>');
  ln('<span class="cmd">ifconfig</span>     - View/modify network interfaces');
  ln('<span class="cmd">dig [domain]</span> - DNS lookup');
  blk();
  ln('<span class="warn">── Ch 4: Package Management ──────────────────────</span>');
  ln('<span class="cmd">apt-cache search [kw]</span>   - Search repository for packages');
  ln('<span class="cmd">apt-get install [pkg]</span>   - Install package + dependencies');
  ln('<span class="cmd">apt-get remove [pkg]</span>    - Remove package (keeps config)');
  ln('<span class="cmd">apt-get purge [pkg]</span>     - Remove package + config files');
  ln('<span class="cmd">apt-get update</span>          - Refresh package list from repos');
  ln('<span class="cmd">apt-get upgrade</span>         - Upgrade all installed packages');
  ln('<span class="cmd">git clone [url]</span>         - Clone software from GitHub');
  blk();
  ln('<span class="warn">── Ch 5: Permissions ─────────────────────────────</span>');
  ln('<span class="cmd">chmod [mode] [file]</span> - Change permissions (octal or UGO)');
  ln('<span class="cmd">chown [user] [file]</span> - Change file owner');
  ln('<span class="cmd">chgrp [group] [file]</span> - Change group ownership');
  ln('<span class="cmd">umask [mask]</span> - Show or set default permission mask');
  blk();
  ln('<span class="warn">── Ch 6: Process Management ──────────────────────</span>');
  ln('<span class="cmd">ps [aux]</span>     - View processes (aux = all users)');
  ln('<span class="cmd">top</span>          - Live resource monitor (Q to quit)');
  ln('<span class="cmd">nice / renice</span> - Set/change process priority');
  ln('<span class="cmd">kill [-9|-15] [PID]</span> - Terminate process by signal');
  ln('<span class="cmd">killall [name]</span> - Kill all processes by name');
  ln('<span class="cmd">[cmd] &</span>      - Run process in background');
  ln('<span class="cmd">fg [PID]</span>     - Bring background process to foreground');
  blk();
  ln('<span class="warn">── Ch 7: Environment Variables ───────────────────</span>');
  ln('<span class="cmd">env</span>          - View default environment variables');
  ln('<span class="cmd">set | more</span>  - View all variables page by page');
  ln('<span class="cmd">set | grep [VAR]</span> - Filter for a specific variable');
  ln('<span class="cmd">echo $VARNAME</span> - Print value of a variable');
  ln('<span class="cmd">VARNAME=value</span> - Set variable for current session');
  ln('<span class="cmd">export VARNAME</span> - Make variable change permanent');
  ln('<span class="cmd">unset VARNAME</span> - Delete a variable entirely');
  ln('<span class="cmd">PS1="prompt"</span> - Customise shell prompt (\\u \\h \\w)');
  ln('<span class="cmd">PATH=$PATH:/dir</span> - Append directory to PATH');
  blk();
  ln('<span class="warn">── Ch 8: Bash Scripting ──────────────────────────</span>');
  ln('<span class="cmd">cat > [script]</span>  - Create a bash script (Ctrl+D to save)');
  ln('<span class="cmd">chmod 755 [script]</span> - Grant execute permission');
  ln('<span class="cmd">./[script]</span>      - Run script from current directory');
  ln('<span class="cmd">read [var]</span>      - Capture keyboard input into variable');
  ln('<span class="cmd">nmap -sT [ip] -p [port]</span> - TCP connect scan for specific port');
  blk();
  ln('<span class="warn">── Ch 9: Compression & Archiving ─────────────────</span>');
  ln('<span class="cmd">tar -cvf [archive] [files]</span> - Create tarball');
  ln('<span class="cmd">tar -tvf [archive]</span>  - List tarball contents');
  ln('<span class="cmd">tar -xvf [archive]</span>  - Extract tarball (verbose)');
  ln('<span class="cmd">gzip / gunzip [file]</span> - Compress/decompress (.tar.gz)');
  ln('<span class="cmd">bzip2 / bunzip2 [file]</span> - Compress/decompress (.tar.bz2)');
  ln('<span class="cmd">compress / uncompress [file]</span> - Compress/decompress (.tar.Z)');
  ln('<span class="cmd">dd if=[src] of=[dst]</span> - Bit-by-bit physical copy');
  blk();
  ln('<span class="warn">── Ch 10: Filesystem & Storage Devices ───────────</span>');
  ln('<span class="cmd">ls -l /dev</span>       - List all device files (c=char, b=block)');
  ln('<span class="cmd">fdisk -l</span>         - List all partitions on all drives');
  ln('<span class="cmd">lsblk</span>            - Block device tree with mount points');
  ln('<span class="cmd">mount /dev/[d] [point]</span> - Attach device to filesystem');
  ln('<span class="cmd">umount /dev/[d]</span>  - Detach device (no "n" in umount)');
  ln('<span class="cmd">cat /etc/fstab</span>   - View filesystem table (read at bootup)');
  ln('<span class="cmd">df</span>               - Show disk space used/available');
  ln('<span class="cmd">fsck [-p] /dev/[d]</span> - Check/repair filesystem errors');
  blk();
  ln('<span class="warn">── Ch 11: The Logging System ─────────────────────</span>');
  ln('<span class="cmd">locate rsyslog</span>          - Find all rsyslog-related files');
  ln('<span class="cmd">cat /etc/rsyslog.conf</span>   - View rsyslog config (rules below line 50)');
  ln('<span class="cmd">cat /etc/logrotate.conf</span> - View log rotation settings');
  ln('<span class="cmd">service rsyslog stop</span>    - Disable all logging (requires root)');
  ln('<span class="cmd">service rsyslog start</span>   - Re-enable the logging daemon');
  ln('<span class="cmd">service rsyslog restart</span> - Restart daemon (apply config changes)');
  ln('<span class="cmd">shred [file]</span>            - Overwrite file to prevent recovery (4 passes)');
  ln('<span class="cmd">shred -f -n [N] [file]</span> - Force permissions + N overwrite passes');
  blk();
  ln('<span class="warn">── Ch 12: Using and Abusing Services ─────────────</span>');
  ln('<span class="cmd">service apache2 start|stop|restart</span> - Manage the Apache web server');
  ln('<span class="cmd">cat /var/www/html/index.html</span>    - View/edit the Apache default page');
  ln('<span class="cmd">service ssh start</span>               - Start OpenSSH daemon');
  ln('<span class="cmd">ssh user@&lt;ip&gt;</span>                  - Connect to a remote system via SSH');
  ln('<span class="cmd">raspistill -v -o file.jpg</span>       - Take a spy photo via Raspberry Pi camera');
  ln('<span class="cmd">service mysql start</span>             - Start MySQL (root password empty by default)');
  ln('<span class="cmd">mysql -u root -p</span>                - Open MySQL monitor (ENTER for blank password)');
  ln('<span class="cmd">show databases;</span>                 - List all MySQL databases (at mysql&gt; prompt)');
  ln('<span class="cmd">use &lt;db&gt;; / show tables;</span>       - Connect to DB and list tables');
  ln('<span class="cmd">SELECT * FROM &lt;table&gt;;</span>         - Dump all table data');
  ln('<span class="cmd">service postgresql start</span>        - Start PostgreSQL (Metasploit\'s database backend)');
  ln('<span class="cmd">msfconsole</span>                      - Launch Metasploit Framework (msf&gt; prompt)');
  ln('<span class="cmd">msfdb init</span>                      - Initialise Metasploit database');
  ln('<span class="cmd">db_connect / db_status</span>          - Connect and verify PostgreSQL in msfconsole');
  blk();
  ln('<span class="warn">── Ch 13: Becoming Secure and Anonymous ──────────</span>');
  ln('<span class="cmd">traceroute &lt;domain&gt;</span>              - Trace packet hops to a destination');
  ln('<span class="cmd">cat /etc/proxychains.conf</span>      - View proxy chain config ([ProxyList] section)');
  ln('<span class="cmd">proxychains &lt;cmd&gt; &lt;args&gt;</span>        - Route any command through your proxy chain');
  ln('<span class="cmd">proxychains firefox &lt;url&gt;</span>        - Browse anonymously through proxychains');
  ln('<span class="cmd">proxychains nmap -sT -Pn &lt;ip&gt;</span>    - Anonymous nmap scan via proxy');
  ln('<span class="cmd">service tor start</span>               - Start the Tor daemon (127.0.0.1:9050)');
  ln('<span class="cmd">openvpn --config client.ovpn</span>   - Connect to VPN — encrypts traffic, cloaks IP');
  blk();
  ln('<span class="warn">── Ch 14: Wireless Networks ──────────────────────</span>');
  ln('<span class="cmd">iwconfig</span>                         - Wireless interfaces only (mode, ESSID, power)');
  ln('<span class="cmd">iwlist wlan0 scan</span>                - All Wi-Fi APs in range (BSSID, CH, ESSID)');
  ln('<span class="cmd">nmcli dev wifi</span>                   - Rich AP listing (SSID, signal, security)');
  ln('<span class="cmd">nmcli dev wifi connect &lt;SSID&gt; password &lt;p&gt;</span> - Connect to AP');
  ln('<span class="cmd">airmon-ng start wlan0</span>            - Enable monitor mode → interface renamed wlan0mon');
  ln('<span class="cmd">airodump-ng wlan0mon</span>             - Capture AP + client data from the air');
  ln('<span class="cmd">aireplay-ng --deauth 100 -a &lt;AP&gt; -c &lt;client&gt; wlan0mon</span> - Force reauthentication');
  ln('<span class="cmd">aircrack-ng -w wordlist.dic -b &lt;MAC&gt; &lt;file.cap&gt;</span> - Crack WPA2-PSK hash');
  ln('<span class="cmd">hciconfig</span>                        - Bluetooth adapter info (like ifconfig for BT)');
  ln('<span class="cmd">hciconfig hci0 up</span>                - Bring up the Bluetooth adapter');
  ln('<span class="cmd">hcitool scan</span>                     - Find discoverable Bluetooth devices');
  ln('<span class="cmd">hcitool inq</span>                      - Inquiry — returns MAC + clock offset + class');
  ln('<span class="cmd">sdptool browse &lt;MAC&gt;</span>             - Scan BT device services (no discovery mode needed)');
  ln('<span class="cmd">l2ping &lt;MAC&gt; -c 4</span>               - Ping BT device to confirm active and in range');
  blk();
  ln('<span class="warn">── Ch 15: Kernel &amp; LKMs ──────────────────────────</span>');
  ln('<span class="cmd">uname -a</span>                         - Full kernel info (version, arch, SMP, build date)');
  ln('<span class="cmd">cat /proc/version</span>                - Same kernel info from /proc filesystem');
  ln('<span class="cmd">sysctl -a | less</span>                 - View all tunable kernel parameters');
  ln('<span class="cmd">sysctl -w net.ipv4.ip_forward=1</span>  - Enable packet forwarding (MITM) — runtime only');
  ln('<span class="cmd">sysctl -p</span>                        - Reload /etc/sysctl.conf without reboot');
  ln('<span class="cmd">cat /etc/sysctl.conf</span>             - View/edit permanent kernel tuning config');
  ln('<span class="cmd">lsmod</span>                            - List all loaded kernel modules');
  ln('<span class="cmd">modinfo &lt;module&gt;</span>                - Module details (deps, version, vermagic)');
  ln('<span class="cmd">insmod &lt;module&gt;</span>                 - Insert module (risky — ignores dependencies)');
  ln('<span class="cmd">rmmod &lt;module&gt;</span>                  - Remove module (risky — ignores dependencies)');
  ln('<span class="cmd">modprobe -a &lt;module&gt;</span>            - Add module safely (resolves dependencies)');
  ln('<span class="cmd">modprobe -r &lt;module&gt;</span>            - Remove module safely (handles deps + procedures)');
  ln('<span class="cmd">dmesg | grep video</span>               - Check kernel message buffer for driver errors');
  blk();
  ln('<span class="warn">── Ch 16: Job Scheduling ─────────────────────────</span>');
  ln('<span class="cmd">cat /etc/crontab</span>                 - View system-wide crontab (7 fields: M H DOM MON DOW USER CMD)');
  ln('<span class="cmd">crontab -e</span>                       - Open crontab in editor — add/edit scheduled jobs');
  ln('<span class="cmd">crontab -l</span>                       - List all cron jobs for current user');
  ln('<span class="cmd">crontab -r</span>                       - Remove user crontab entirely');
  ln('<span class="cmd">leafpad /etc/crontab</span>             - Open system crontab in GUI text editor');
  ln('<span class="cmd">update-rc.d &lt;svc&gt; defaults</span>      - Add service to startup (runs at every boot)');
  ln('<span class="cmd">update-rc.d postgresql defaults</span>  - Auto-start PostgreSQL at boot for Metasploit');
  ln('<span class="cmd">update-rc.d &lt;svc&gt; remove</span>        - Remove service from startup scripts');
  ln('<span class="cmd">apt-get install rcconf</span>           - Install GUI startup service manager');
  ln('<span class="cmd">rcconf</span>                           - Launch rcconf GUI — spacebar select · TAB+ENTER confirm');
  blk();
  ln('<span class="warn">── Ch 17: Python Scripting ───────────────────────</span>');
  ln('<span class="cmd">apt-get install python3-pip</span>       - Install pip3 — Python 3 package manager');
  ln('<span class="cmd">pip3 install &lt;package&gt;</span>           - Download and install a Python package from PyPI');
  ln('<span class="cmd">pip3 show &lt;package&gt;</span>             - Show installed package info (version, location, deps)');
  ln('<span class="cmd">wget &lt;url&gt;</span>                       - Download a file from the web (e.g. third-party module tarball)');
  ln('<span class="cmd">python setup.py install</span>          - Install an unpacked Python package from source');
  ln('<span class="cmd">./hackers-arise_greetings.py</span>     - Run greeting script — variables, print(), concatenation');
  ln('<span class="cmd">./secondpythonscript.py</span>          - Run multi-type variable script (str, int, float, list, dict)');
  ln('<span class="cmd">./HackersAriseSSHBannerGrab.py</span>   - Banner grab on port 22 — import socket, s.connect, s.recv');
  ln('<span class="cmd">./HackersArisePortBannerGrab.py</span>  - Multi-port banner grabber — loops through [21,22,25,3306]');
  ln('<span class="cmd">./tcp_server.py</span>                  - TCP listener — s.bind, s.listen, s.accept, while 1:');
  ln('<span class="cmd">./ftpcracker.py</span>                  - FTP password cracker — ftplib, try/except, wordlist loop');
  blk();
  ln('<span class="warn">── Meta ──────────────────────────────────────────</span>');
  ln('<span class="cmd">man [cmd]</span>    - Show manual page');
  ln('<span class="cmd">challenge [1-17]</span> - View chapter challenges');
  ln('<span class="cmd">boss</span>         - Show all BOSS FIGHT challenges');
  ln('<span class="cmd">clear</span>        - Clear screen (Ctrl+L)');
  ln('<span class="cmd">start</span>        - Show welcome banner');
}

function cPasswd() {
  ln('<span class="inf">Changing password for root.</span>');
}

function showMan(cmd) {
  const mans = {
    ls:   'LS(1) - list directory contents\nSYNOPSIS: ls [OPTION]... [FILE]...',
    cd:   'CD(1) - change the shell working directory\nSYNOPSIS: cd [dir]',
    cat:  'CAT(1) - concatenate files and print on standard output\nSYNOPSIS: cat [FILE]...',
    pwd:  'PWD(1) - print name of current working directory\nSYNOPSIS: pwd',
    mkdir:'MKDIR(1) - make directories\nSYNOPSIS: mkdir [OPTION]... DIRECTORY...',
    find: 'FIND(1) - search for files\nSYNOPSIS: find [path] -name pattern',
    head: 'HEAD(1) - output the first part of files\nSYNOPSIS: head [-N] [FILE]...\nPrint the first N lines (default 10) of each FILE.',
    tail: 'TAIL(1) - output the last part of files\nSYNOPSIS: tail [-N] [FILE]...\nPrint the last N lines (default 10). Use -n+K to start at line K.',
    nl:   'NL(1) - number lines of files\nSYNOPSIS: nl [FILE]...\nWrite FILE to stdout with line numbers added.',
    grep: 'GREP(1) - print lines matching a pattern\nSYNOPSIS: grep PATTERN [FILE]...\nSearch for PATTERN in FILE or stdin.',
    sed:  'SED(1) - stream editor for filtering and transforming text\nSYNOPSIS: sed s/FIND/REPLACE/[g|N] [FILE]\nReplace text in FILE. g=global, N=Nth occurrence.',
    more: 'MORE(1) - display file contents one screen at a time\nSYNOPSIS: more [FILE]\nPress ENTER to scroll, q to quit.',
    less: 'LESS(1) - opposite of more, with search\nSYNOPSIS: less [FILE]\nPress / to search, n for next match, q to quit.'
  };
  if (mans[cmd]) mans[cmd].split('\n').forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  else er(`No manual entry for ${cmd}`);
}
