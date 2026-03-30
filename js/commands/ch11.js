/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 11: The Logging System
   ════════════════════════════════════════════════════════════════════════════ */

let rsyslogRunning = true;

function cService(args) {
  if (!args.length) { er('Usage: service <servicename> start|stop|restart'); return; }
  const name   = args[0];
  const action = args[1];

  if (name === 'apache2') {
    if (action === 'start') {
      ln('<span class="inf">Starting web server: apache2</span>');
      ln('<span class="suc">✔ apache2 started. Visit http://localhost/ to view default page.</span>');
      apacheRunning = true;
      completed[89] = true; updateProgress();
    } else if (action === 'stop') {
      ln('<span class="inf">Stopping web server: apache2</span>');
      ln('<span class="suc">✔ apache2 stopped.</span>');
      apacheRunning = false;
    } else if (action === 'restart') {
      ln('<span class="inf">Restarting web server: apache2</span>');
      ln('<span class="suc">✔ apache2 restarted.</span>');
      apacheRunning = true;
      completed[89] = true; updateProgress();
    } else { ln(`<span class="inf">[simulated: service apache2 ${esc(action || '')}]</span>`); }
    return;
  }

  if (name === 'ssh') {
    if (action === 'start') {
      ln('<span class="inf">Starting OpenBSD Secure Shell server: sshd</span>');
      ln('<span class="suc">✔ ssh started. Remote connections now accepted.</span>');
      sshRunning = true;
      completed[91] = true; updateProgress();
    } else if (action === 'stop') {
      ln('<span class="inf">Stopping OpenBSD Secure Shell server: sshd</span>');
      ln('<span class="suc">✔ ssh stopped.</span>');
      sshRunning = false;
    } else if (action === 'restart') {
      ln('<span class="inf">Restarting OpenBSD Secure Shell server: sshd</span>');
      ln('<span class="suc">✔ ssh restarted.</span>');
      sshRunning = true;
      completed[91] = true; updateProgress();
    } else { ln(`<span class="inf">[simulated: service ssh ${esc(action || '')}]</span>`); }
    return;
  }

  if (name === 'mysql') {
    if (action === 'start') {
      ln('<span class="inf">Starting MySQL Community Server: mysqld</span>');
      ln('<span class="suc">✔ mysql started. Root password is empty — change it immediately.</span>');
      mysqlRunning = true;
      completed[94] = true; updateProgress();
    } else if (action === 'stop') {
      ln('<span class="inf">Stopping MySQL Community Server: mysqld</span>');
      ln('<span class="suc">✔ mysql stopped.</span>');
      mysqlRunning = false;
    } else if (action === 'restart') {
      ln('<span class="inf">Restarting MySQL Community Server: mysqld</span>');
      ln('<span class="suc">✔ mysql restarted.</span>');
      mysqlRunning = true;
      completed[94] = true; updateProgress();
    } else { ln(`<span class="inf">[simulated: service mysql ${esc(action || '')}]</span>`); }
    return;
  }

  if (name === 'postgresql') {
    if (action === 'start') {
      ln('<span class="inf">Starting PostgreSQL 9.6 database server</span>');
      ln('<span class="suc">✔ postgresql started. Default backend for Metasploit is ready.</span>');
      postgresRunning = true;
      completed[97] = true; updateProgress();
    } else if (action === 'stop') {
      ln('<span class="inf">Stopping PostgreSQL 9.6 database server</span>');
      ln('<span class="suc">✔ postgresql stopped.</span>');
      postgresRunning = false;
    } else if (action === 'restart') {
      ln('<span class="inf">Restarting PostgreSQL 9.6 database server</span>');
      ln('<span class="suc">✔ postgresql restarted.</span>');
      postgresRunning = true;
      completed[97] = true; updateProgress();
    } else { ln(`<span class="inf">[simulated: service postgresql ${esc(action || '')}]</span>`); }
    return;
  }

  if (name === 'tor') {
    if (action === 'start') {
      ln('<span class="inf">Starting tor daemon...</span>');
      ln('<span class="inf">Nov 29 10:00:00.000 [notice] Tor v0.3.5.8 running on Linux with Libevent.</span>');
      ln('<span class="inf">Nov 29 10:00:00.000 [notice] Bootstrapped 100%: Done</span>');
      ln('<span class="suc">✔ tor started. Route traffic through proxychains with socks4 127.0.0.1:9050</span>');
      completed[106] = true; updateProgress();
    } else if (action === 'stop') {
      ln('<span class="inf">Stopping tor daemon...</span>');
      ln('<span class="suc">✔ tor stopped.</span>');
    } else if (action === 'restart') {
      ln('<span class="inf">Restarting tor daemon...</span>');
      ln('<span class="suc">✔ tor restarted.</span>');
      completed[106] = true; updateProgress();
    } else { ln(`<span class="inf">[simulated: service tor ${esc(action || '')}]</span>`); }
    return;
  }

  if (name !== 'rsyslog') {
    ln(`<span class="inf">[simulated: service ${esc(name)} ${esc(action || '')}]</span>`);
    return;
  }

  if (action === 'stop') {
    ln('<span class="inf">rsyslogd: stopping...</span>');
    ln('<span class="suc">✔ rsyslog stopped. Logging disabled.</span>');
    rsyslogRunning = false;
    completed[83] = true; updateProgress();
  } else if (action === 'start') {
    ln('<span class="inf">rsyslogd: starting...</span>');
    ln('<span class="suc">✔ rsyslog started. Logging enabled.</span>');
    rsyslogRunning = true;
    completed[84] = true; updateProgress();
  } else if (action === 'restart') {
    ln('<span class="inf">rsyslogd: stopping...</span>');
    ln('<span class="inf">rsyslogd: starting...</span>');
    ln('<span class="suc">✔ rsyslog restarted.</span>');
    rsyslogRunning = true;
    completed[85] = true; updateProgress();
  } else {
    ln(`<span class="inf">[simulated: service ${esc(name)} ${esc(action || '')}]</span>`);
  }
}

function cShred(args) {
  if (!args.length) { er('shred: missing file operand'); return; }

  let forceFlag = false;
  let passes    = 4;
  let filePath  = '';

  // Parse flags
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '-f') {
      forceFlag = true;
    } else if (args[i] === '-n' && i + 1 < args.length) {
      passes = parseInt(args[i + 1]) || 4;
      i++;
    } else if (args[i].startsWith('-fn') || args[i].startsWith('-nf')) {
      // combined flags like -fn or -f already handled above
      forceFlag = true;
    } else if (!args[i].startsWith('-')) {
      filePath = args[i];
    }
  }

  if (!filePath) { er('shred: missing file operand'); return; }

  // Determine files to shred
  let files = [];
  const isWildcard = filePath.endsWith('.*');

  if (isWildcard) {
    const base = filePath.replace(/\.\*$/, '');
    const baseName = base.split('/').pop();
    if (baseName === '/var/log/auth.log' || filePath.includes('auth.log')) {
      files = ['/var/log/auth.log', '/var/log/auth.log.1', '/var/log/auth.log.2', '/var/log/auth.log.3', '/var/log/auth.log.4'];
    } else if (baseName === '/var/log/kern.log' || filePath.includes('kern.log')) {
      files = ['/var/log/kern.log', '/var/log/kern.log.1', '/var/log/kern.log.2'];
    } else {
      files = [base];
    }
  } else {
    files = [filePath];
  }

  // Output shred simulation
  files.forEach(f => {
    if (forceFlag) {
      ln(`<span class="inf">shred: ${esc(f)}: permissions changed to allow overwriting</span>`);
    }
    for (let p = 1; p <= passes; p++) {
      const type = p === passes ? '000000' : 'random';
      ln(`<span class="inf">shred: ${esc(f)}: pass ${p}/${passes} (${type})...</span>`);
    }
  });

  // Completion tracking
  const fp = filePath;
  if (!isWildcard && (fp.includes('auth.log') && !fp.includes('auth.log.'))) {
    completed[86] = true; updateProgress();
  } else if (isWildcard && fp.includes('auth.log')) {
    completed[87] = true; updateProgress();
  } else if (isWildcard && fp.includes('kern.log')) {
    completed[88] = true; updateProgress();
  }
}
