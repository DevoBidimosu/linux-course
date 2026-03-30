/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 8: Bash Scripting
   ════════════════════════════════════════════════════════════════════════════ */

function cShebang() {
  ln('<span class="inf">#!/bin/bash — declares the bash interpreter (must be first line of every script)</span>');
  completed[51] = true; updateProgress();
}

function cReadCmd(args) {
  const varName = args[0] || 'varname';
  ln(`<span class="inf">[waiting for input... simulated]</span>`);
  ln(`<span class="of">${esc(varName)}=OccupytheWeb</span>`);
  completed[56] = true; updateProgress();
}

function cRunScript(args) {
  const script = args[0];

  if (script === 'HelloHackersArise') {
    ln('<span class="of">Hello, Hackers-Arise!</span>');
    completed[54] = true; // chmod ex
    completed[55] = true; // run script ex
    updateProgress();
    return;
  }

  if (script === 'WelcomeScript.sh') {
    ln('<span class="of">What is your name?</span>');
    ln('<span class="inf">[simulated: OccupytheWeb]</span>');
    ln('<span class="of">What chapter are you on in Linux Basics for Hackers?</span>');
    ln('<span class="inf">[simulated: 8]</span>');
    ln('<span class="of">Welcome OccupytheWeb to Chapter 8 of Linux Basics for Hackers!</span>');
    completed[56] = true; // read
    completed[55] = true; // run script
    updateProgress();
    return;
  }

  if (script === 'MySQLscanner.sh') {
    ln('<span class="of">host: 192.168.181.69 () Ports: 3306/open/tcp//mysql///</span>');
    completed[55] = true; // run script
    updateProgress();
    return;
  }

  if (script === 'MySQLscannerAdvanced.sh') {
    ln('<span class="of">Enter the starting IP address :</span>');
    ln('<span class="inf">[simulated: 192.168.181.0]</span>');
    ln('<span class="of">Enter the last octet of the last IP address :</span>');
    ln('<span class="inf">[simulated: 255]</span>');
    ln('<span class="of">Enter the port number you want to scan for :</span>');
    ln('<span class="inf">[simulated: 3306]</span>');
    ln('<span class="of">Host: 192.168.181.254 () Ports: 3306/open/tcp//mysql//</span>');
    completed[55] = true; // run script
    completed[56] = true; // read (variables)
    updateProgress();
    return;
  }

  // Generic script execution
  const p = res('./' + script) || res(script);
  if (p) {
    const n = getN(p);
    if (n && n.type === 'file') {
      ln(`<span class="inf">Executing ${esc(script)}...</span>`);
      (n.content || '').split('\n').forEach(l => {
        if (!l.startsWith('#') && l.trim()) ln(`<span class="of">${esc(l)}</span>`);
      });
      completed[55] = true; updateProgress();
      return;
    }
  }
  er(`bash: ./${esc(script)}: Permission denied or file not found`);
}

function cNmapScript(args) {
  // Detect -sT scan with -p
  const input = args.join(' ');
  if (input.includes('-sT') || input.includes('-p')) {
    ln('<span class="of">Starting Nmap 7.70 ( https://nmap.org )</span>');
    ln('<span class="of">Nmap scan report for 192.168.181.69</span>');
    ln('<span class="of">Host is up (0.00043s latency).</span>');
    ln('<span class="of">PORT     STATE SERVICE</span>');
    ln('<span class="of">3306/tcp open  mysql</span>');
    ln('<span class="of">Nmap done: 256 IP addresses (3 hosts up) scanned in 4.21 seconds</span>');
    completed[58] = true; // nmap scan
    completed[59] = true; // port scanner
    updateProgress();
  } else {
    ln('<span class="hi">Nmap 7.70 ( https://nmap.org )</span>');
    ln('<span class="inf">Usage: nmap [Scan Type] [Options] {target}</span>');
  }
}
