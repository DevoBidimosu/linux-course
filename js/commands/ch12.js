/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 12: Using and Abusing Services
   ════════════════════════════════════════════════════════════════════════════ */

// ── cMysql — enter MySQL interactive mode ─────────────────────────────
function cMysql(args) {
  if (!mysqlRunning) {
    er('ERROR 2002 (HY000): Can\'t connect to local MySQL server — is service mysql running?');
    return;
  }
  ln('<span class="inf">Enter password:</span>');
  ln('<span class="inf">Welcome to the MySQL monitor.  Commands end with ; or \\g.</span>');
  ln('<span class="inf">Your MySQL connection id is 1</span>');
  ln('<span class="inf">Server version: 5.7.26-0+deb9u1 (Debian)</span>');
  ln('<span class="inf">Type \'help;\' or \'\\h\' for help. Type \'\\c\' to clear the current input statement.</span>');
  blk();
  mysqlMode = true;
  mysqlDb = 'none';
  completed[95] = true; updateProgress();
  document.getElementById('ps').textContent = 'mysql>';
}

// ── handleMysql — SQL command dispatcher ──────────────────────────────
function handleMysql(input) {
  const raw = input.trim().replace(/;$/, '').toLowerCase().trim();
  cln(input);

  if (raw === 'show databases') {
    ln('<span class="of">+--------------------+</span>');
    ln('<span class="of">| Database           |</span>');
    ln('<span class="of">+--------------------+</span>');
    ln('<span class="of">| information_schema |</span>');
    ln('<span class="of">| creditcardnumbers  |</span>');
    ln('<span class="of">| mysql              |</span>');
    ln('<span class="of">| performance_schema |</span>');
    ln('<span class="of">+--------------------+</span>');
    ln('<span class="inf">4 rows in set (0.00 sec)</span>');
    completed[96] = true; updateProgress();

  } else if (raw === 'use mysql') {
    mysqlDb = 'mysql';
    ln('<span class="inf">Database changed</span>');

  } else if (raw === 'use creditcardnumbers') {
    mysqlDb = 'creditcardnumbers';
    ln('<span class="inf">Database changed</span>');

  } else if (raw.startsWith('use ')) {
    mysqlDb = raw.slice(4).trim();
    ln('<span class="inf">Database changed</span>');

  } else if (raw === 'show tables') {
    if (mysqlDb === 'creditcardnumbers') {
      ln('<span class="of">+-----------------------------+</span>');
      ln('<span class="of">| Tables_in_creditcardnumbers |</span>');
      ln('<span class="of">+-----------------------------+</span>');
      ln('<span class="of">| cardnumbers                 |</span>');
      ln('<span class="of">+-----------------------------+</span>');
      ln('<span class="inf">1 row in set (0.00 sec)</span>');
    } else {
      ln('<span class="of">+---------------------------+</span>');
      ln('<span class="of">| Tables_in_mysql           |</span>');
      ln('<span class="of">+---------------------------+</span>');
      ln('<span class="of">| columns_priv              |</span>');
      ln('<span class="of">| db                        |</span>');
      ln('<span class="of">| event                     |</span>');
      ln('<span class="of">| func                      |</span>');
      ln('<span class="of">| tables_priv               |</span>');
      ln('<span class="of">| user                      |</span>');
      ln('<span class="of">+---------------------------+</span>');
      ln('<span class="inf">6 rows in set (0.00 sec)</span>');
    }

  } else if (raw === 'describe cardnumbers') {
    ln('<span class="of">+------------------+--------------+------+-----+---------+-------+</span>');
    ln('<span class="of">| Field            | Type         | Null | Key | Default | Extra |</span>');
    ln('<span class="of">+------------------+--------------+------+-----+---------+-------+</span>');
    ln('<span class="of">| FirstName        | varchar(50)  | YES  |     | NULL    |       |</span>');
    ln('<span class="of">| LastName         | varchar(50)  | YES  |     | NULL    |       |</span>');
    ln('<span class="of">| CreditCardNumber | varchar(20)  | YES  |     | NULL    |       |</span>');
    ln('<span class="of">| Expiry           | varchar(10)  | YES  |     | NULL    |       |</span>');
    ln('<span class="of">+------------------+--------------+------+-----+---------+-------+</span>');
    ln('<span class="inf">4 rows in set (0.00 sec)</span>');

  } else if (raw === 'select * from cardnumbers') {
    ln('<span class="of">+-----------+----------+---------------------+--------+</span>');
    ln('<span class="of">| FirstName | LastName | CreditCardNumber    | Expiry |</span>');
    ln('<span class="of">+-----------+----------+---------------------+--------+</span>');
    ln('<span class="of">| John      | Smith    | 4111111111111111    | 12/25  |</span>');
    ln('<span class="of">| Jane      | Doe      | 5500005555555559    | 09/26  |</span>');
    ln('<span class="of">| Bob       | Hacker   | 340000000000009     | 03/24  |</span>');
    ln('<span class="of">| Alice     | Target   | 6011000990139424    | 07/27  |</span>');
    ln('<span class="of">+-----------+----------+---------------------+--------+</span>');
    ln('<span class="inf">4 rows in set (0.00 sec)</span>');

  } else if (raw === 'select user, host, password from mysql.user') {
    ln('<span class="of">+------+-----------+----------+</span>');
    ln('<span class="of">| user | host      | password |</span>');
    ln('<span class="of">+------+-----------+----------+</span>');
    ln('<span class="of">| root | localhost |          |</span>');
    ln('<span class="of">| root | 127.0.0.1 |          |</span>');
    ln('<span class="of">+------+-----------+----------+</span>');
    ln('<span class="inf">2 rows in set (0.00 sec)</span>');

  } else if (raw.startsWith('update user set password')) {
    ln('<span class="suc">Query OK, 2 rows affected (0.01 sec)</span>');
    ln('<span class="inf">Rows matched: 2  Changed: 2  Warnings: 0</span>');

  } else if (raw === 'exit' || raw === 'quit') {
    ln('<span class="inf">Bye</span>');
    mysqlMode = false;
    mysqlDb = 'none';
    document.getElementById('ps').textContent = ps1Val;

  } else {
    er('ERROR 1064 (42000): You have an error in your SQL syntax; check the manual for the right syntax near \'' + esc(input.slice(0, 20)) + '\'');
  }
}

// ── cRaspistill — simulate Raspberry Pi camera ───────────────────────
function cRaspistill(args) {
  if (!args.length) {
    ln('<span class="inf">raspistill Camera App v1.3.8</span>');
    ln('<span class="inf">Runs camera for specific time, and takes JPG capture at end if requested</span>');
    ln('<span class="inf">usage: raspistill [options]</span>');
    ln('<span class="inf">  -v, --verbose  : Output verbose information during run</span>');
    ln('<span class="inf">  -o, --output   : Output filename &lt;filename&gt;</span>');
    return;
  }
  const oIdx = args.indexOf('-o');
  const filename = oIdx !== -1 && args[oIdx + 1] ? args[oIdx + 1] : 'output.jpg';
  ln('<span class="inf">Starting camera. Press Ctrl+C to interrupt</span>');
  ln('<span class="inf">Camera App Exiting</span>');
  ln(`<span class="inf">Saving image as ${esc(filename)}</span>`);
  ln(`<span class="suc">✔ ${esc(filename)} saved.</span>`);
  completed[93] = true; updateProgress();
}

// ── cMsfconsole — launch Metasploit Framework ────────────────────────
function cMsfconsole() {
  if (!postgresRunning) {
    ln('<span class="warn">[!] Warning: No database support: could not connect to server</span>');
  }
  ln('<span class="hi">       =[ metasploit v5.0.20-dev                          ]</span>');
  ln('<span class="hi">+ -- --=[ 1852 exploits - 1046 auxiliary - 325 post       ]</span>');
  ln('<span class="hi">+ -- --=[ 541 payloads - 44 encoders - 10 nops            ]</span>');
  ln('<span class="hi">+ -- --=[ 2 evasion                                        ]</span>');
  blk();
  msfMode = true;
  postgresMode = false;
  completed[98] = true; updateProgress();
  document.getElementById('ps').textContent = 'msf5 >';
}

// ── handleMsf — Metasploit command dispatcher ─────────────────────────
function handleMsf(input) {
  const raw = input.trim().toLowerCase();
  cln(input);

  if (postgresMode) {
    // nested postgres shell inside msf
    if (raw === 'exit' || raw === 'logout') {
      postgresMode = false;
      document.getElementById('ps').textContent = 'msf5 >';
    } else if (raw.startsWith('createuser')) {
      ln('<span class="inf">Enter password for new role:</span>');
      ln('<span class="inf">Enter it again:</span>');
    } else if (raw.startsWith('createdb')) {
      // no output — matches real behaviour
    } else {
      er(`bash: ${esc(raw.split(' ')[0])}: command not found`);
    }
    return;
  }

  if (raw === 'msfdb init') {
    ln('<span class="inf">[*] exec: msfdb init</span>');
    ln('<span class="inf">[*] Creating database user \'msf\'</span>');
    ln('<span class="inf">[*] Creating databases \'msf\'</span>');
    ln('<span class="inf">[*] Creating databases \'msf_test\'</span>');
    ln('<span class="inf">[*] Creating configuration file \'/usr/share/metasploit-framework/config/database.yml\'</span>');
    ln('<span class="inf">[*] Creating initial database schema</span>');
    ln('<span class="suc">[+] Database successfully initialized</span>');
    completed[97] = true; updateProgress();

  } else if (raw === 'su postgres') {
    postgresMode = true;
    document.getElementById('ps').textContent = 'postgres@kali:/root$';

  } else if (raw.startsWith('db_connect') && raw.includes('@')) {
    const target = input.trim().slice('db_connect'.length).trim();
    ln(`<span class="suc">[*] Connected to ${esc(target.split('@')[1] || target)}. Connection type: postgresql.</span>`);

  } else if (raw === 'db_status') {
    ln('<span class="suc">[*] postgresql connected to msf</span>');

  } else if (raw === 'exit' || raw === 'back') {
    msfMode = false;
    document.getElementById('ps').textContent = ps1Val;

  } else {
    ln(`<span class="warn">[-] Unknown command: ${esc(input.trim().split(' ')[0])}. Run 'help' to see all commands.</span>`);
  }
}

// ── cSshConnect — open encrypted shell on a remote system ────────────
function cSshConnect(args) {
  if (!args.length) { er('ssh: no target specified. Usage: ssh user@host'); return; }
  const target = args[0];
  ln(`<span class="inf">The authenticity of host '${esc(target)}' can't be established.</span>`);
  ln(`<span class="inf">ECDSA key fingerprint is SHA256:abc123xyz+def456.</span>`);
  ln(`<span class="inf">Are you sure you want to continue connecting (yes/no)? yes</span>`);
  ln(`<span class="inf">Warning: Permanently added '${esc(target)}' (ECDSA) to the list of known hosts.</span>`);
  ln(`<span class="inf">${esc(target)}'s password:</span>`);
  ln(`<span class="suc">✔ Connected to ${esc(target)}. Remote shell active (simulated).</span>`);
  completed[92] = true; updateProgress();
}
