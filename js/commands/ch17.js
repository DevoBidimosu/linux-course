/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 17: Python Scripting Basics for Hackers
   ════════════════════════════════════════════════════════════════════════════ */

function cPip3(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: pip3 [install | show] &lt;package&gt;</span>');
    return;
  }
  const sub = args[0];
  const pkg = args[1] || '';

  if (sub === 'install') {
    if (!pkg) { ln('<span class="inf">Usage: pip3 install &lt;package&gt;</span>'); return; }
    if (pkg === 'python3-pip') {
      ln('<span class="inf">python3-pip is already the newest version.</span>');
      return;
    }
    if (pkg === 'python-nmap') {
      ln('<span class="inf">Collecting python-nmap</span>');
      ln('<span class="inf">  Downloading python-nmap-0.7.1.tar.gz (23 kB)</span>');
      ln('<span class="inf">Building wheels for collected packages: python-nmap</span>');
      ln('<span class="inf">  Successfully built python-nmap</span>');
      ln('<span class="inf">Installing collected packages: python-nmap</span>');
      ln('<span class="suc">✔ Successfully installed python-nmap-0.7.1</span>');
      ln('<span class="inf">Location: /usr/local/lib/python3.6/dist-packages</span>');
      return;
    }
    ln(`<span class="inf">Collecting ${esc(pkg)}</span>`);
    ln(`<span class="inf">  Downloading ${esc(pkg)}-1.0.0.tar.gz</span>`);
    ln(`<span class="inf">Installing collected packages: ${esc(pkg)}</span>`);
    ln(`<span class="suc">✔ Successfully installed ${esc(pkg)}-1.0.0</span>`);
    return;
  }

  if (sub === 'show') {
    if (!pkg) { ln('<span class="inf">Usage: pip3 show &lt;package&gt;</span>'); return; }
    if (pkg === 'pysnmp') {
      ln('<span class="of">Name: pysnmp</span>');
      ln('<span class="of">Version: 4.4.4</span>');
      ln('<span class="of">Summary: SNMP library for Python</span>');
      ln('<span class="of">Home-page: https://github.com/etingof/pysnmp</span>');
      ln('<span class="of">Author: Ilya Etingof</span>');
      ln('<span class="of">License: BSD</span>');
      ln('<span class="of">Location: /usr/local/lib/python3.6/dist-packages</span>');
      ln('<span class="of">Requires: ptsmi, pyansl, pycryptodomex</span>');
      return;
    }
    ln(`<span class="of">Name: ${esc(pkg)}</span>`);
    ln('<span class="of">Version: 1.0.0</span>');
    ln('<span class="of">Summary: Python package</span>');
    ln('<span class="of">Location: /usr/local/lib/python3.6/dist-packages</span>');
    return;
  }

  ln(`<span class="err">pip3: unknown command '${esc(sub)}' -- did you mean 'install' or 'show'?</span>`);
}

function cWget(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: wget &lt;URL&gt;</span>');
    return;
  }
  const url = args[0];

  if (url === 'http://xael.org/norman/python/python-nmap/python-nmap-0.3.4.tar.gz') {
    ln(`<span class="inf">--2024-01-15 10:22:33--  ${esc(url)}</span>`);
    ln('<span class="inf">Resolving xael.org... 195.154.162.98</span>');
    ln('<span class="inf">Connecting to xael.org|195.154.162.98|:80... connected.</span>');
    ln('<span class="inf">HTTP request sent, awaiting response... 200 OK</span>');
    ln('<span class="inf">Length: 23520 (23K) [application/x-gzip]</span>');
    ln("<span class="inf">Saving to: 'python-nmap-0.3.4.tar.gz'</span>");
    ln('');
    ln('<span class="of">python-nmap-0.3.4.tar.gz    100%[===================>]  22.97K   112KB/s   in 0.2s</span>');
    ln('');
    ln("<span class="suc">✔ 'python-nmap-0.3.4.tar.gz' saved [23520/23520]</span>");
    ln('<span class="inf">→ Run: tar -xzf python-nmap-0.3.4.tar.gz to unpack it.</span>');
    // Add file to /root in virtual FS
    const root = getN('/root');
    if (root && root.type === 'dir') {
      root.children['python-nmap-0.3.4.tar.gz'] = { type: 'file', content: '' };
    }
    return;
  }

  // Generic URL
  const ts = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const filename = url.split('/').pop() || 'index.html';
  ln(`<span class="inf">--${esc(ts)}--  ${esc(url)}</span>`);
  ln('<span class="inf">Resolving host... connected.</span>');
  ln('<span class="inf">HTTP request sent, awaiting response... 200 OK</span>');
  ln(`<span class="suc">✔ '${esc(filename)}' saved.</span>`);
}

function cRunPyScript(args) {
  const script = args[0];
  if (!script) { er('bash: .py: No such file or directory'); return; }

  if (script === 'hackers-arise_greetings.py') {
    ln('<span class="of">Greetings to OccupyTheWeb from Hackers-Arise. The Best Place to Learn Hacking!</span>');
    completed[130] = true; updateProgress();
    return;
  }

  if (script === 'secondpythonscript.py') {
    ln('<span class="of">Hackers-Arise Is the Best Place to Learn Hacking</span>');
    ln('<span class="of">12</span>');
    ln('<span class="of">3.1415</span>');
    ln('<span class="of">4</span>');
    return;
  }

  if (script === 'HackersAriseSSHBannerGrab.py') {
    ln("<span class="of">b'SSH-2.0-OpenSSH_7.3p1 Debian-1'</span>");
    completed[131] = true; updateProgress();
    return;
  }

  if (script === 'HackersArisePortBannerGrab.py') {
    ln('<span class="of">This Is the Banner for the Port</span>');
    ln('<span class="of">21</span>');
    ln("<span class="of">b'220 (vsFTPd 2.3.4)'</span>");
    ln('');
    ln('<span class="of">This Is the Banner for the Port</span>');
    ln('<span class="of">22</span>');
    ln("<span class="of">b'SSH-2.0-OpenSSH_4.7p1 Debian-8ubuntu1'</span>");
    ln('');
    ln('<span class="of">This Is the Banner for the Port</span>');
    ln('<span class="of">25</span>');
    ln("<span class="of">b'220 metasploitable.localdomain ESMTP Postfix (Ubuntu)'</span>");
    ln('');
    ln('<span class="of">This Is the Banner for the Port</span>');
    ln('<span class="of">3306</span>');
    ln("<span class="of">b'5.0.51a-3ubuntu5'</span>");
    completed[132] = true; updateProgress();
    return;
  }

  if (script === 'tcp_server.py') {
    ln('<span class="inf">[TCP Listener started on 192.168.181.190:6996]</span>');
    ln('<span class="inf">Waiting for connections...</span>');
    ln("<span class="of">Connection address:  ('192.168.181.190', 45368)</span>");
    ln("<span class="of">Received data:  b'GET / HTTP/1.1'</span>");
    ln("<span class="of">Received data:  b'Host: 192.168.181.190:6996'</span>");
    ln("<span class="of">Received data:  b'User-Agent: Mozilla/5.0 (X11; Linux x86_64; rv:45.0)'</span>");
    ln('<span class="inf">[Connection closed]</span>');
    completed[133] = true; updateProgress();
    return;
  }

  if (script === 'ftpcracker.py') {
    ln('<span class="inf">[Simulated FTP Cracker]</span>');
    ln('<span class="of">FTP Server: 192.168.1.101 (simulated)</span>');
    ln('<span class="of">username: root (simulated)</span>');
    ln('<span class="of">Password list: /usr/share/wordlists/metasploit/passwords.lst (simulated)</span>');
    ln('<span class="of">still trying...</span>');
    ln('<span class="of">still trying...</span>');
    ln('<span class="of">still trying...</span>');
    ln('<span class="suc">Success! The password is toor</span>');
    completed[134] = true; updateProgress();
    return;
  }

  // Generic .py file
  ln(`<span class="inf">python3: simulated execution of ${esc(script)}</span>`);
  ln('<span class="inf">[No output — script ran successfully]</span>');
}
