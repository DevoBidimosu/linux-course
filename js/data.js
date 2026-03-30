/* ════════════════════════════════════════════════════════════════════════════
   DATA — Themes, Challenges, Exercises, Reference, Filesystem, Env Vars
   ════════════════════════════════════════════════════════════════════════════ */

const THEMES = [
  { id: 'dracula',    name: 'Dracula',    colors: ['#282a36', '#bd93f9'] },
  { id: 'matrix',     name: 'Matrix',     colors: ['#000000', '#00ff41'], hasSub: true },
  { id: 'tokyo',      name: 'Tokyo Night',colors: ['#1a1b26', '#7aa2f7'] },
  { id: 'gruvbox',    name: 'Gruvbox',    colors: ['#282828', '#d79921'] },
  { id: 'nord',       name: 'Nord',       colors: ['#2e3440', '#88c0d0'] },
  { id: 'catppuccin', name: 'Catppuccin', colors: ['#313244', '#89b4fa'] },
  { id: 'onedark',    name: 'One Dark',   colors: ['#282c34', '#61afef'] },
  { id: 'monokai',    name: 'Monokai',    colors: ['#2d2d2d', '#66d9ef'] },
  { id: 'solarized',  name: 'Solarized',  colors: ['#073642', '#268bd2'] }
];

const BOSS_CHALLENGES = [
  {
    part: 1, title: "Chapter 1: The Hacker's Toolkit",
    description: 'Master the fundamental Linux filesystem and file manipulation',
    challenges: [
      { task: 1, cmd: 'pwd',                            hint: 'Show your location in the filesystem' },
      { task: 2, cmd: 'whoami',                         hint: 'Verify your current user is root' },
      { task: 3, cmd: 'find /root -name "*.txt"',       hint: 'Search for all text files in /root' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: File System Ninja',
      description: 'Create /root/hackerdirectory/hackedfile, copy to /root/secretfile, list both',
      hint: '💡 Hint: mkdir && touch && cp && ls',
      command: 'Complete all 3 commands in sequence'
    },
    completed: false
  },
  {
    part: 2, title: 'Chapter 2: Text Manipulation',
    description: 'Master text viewing and filtering commands on real config files',
    challenges: [
      { task: 1, cmd: 'cat /etc/snort/snort.conf | grep output', hint: 'Filter snort.conf for all lines containing "output"' },
      { task: 2, cmd: 'nl /etc/snort/snort.conf | grep output',  hint: 'Number lines then filter for "output" to find line 512' },
      { task: 3, cmd: 'tail -20 /etc/snort/snort.conf',          hint: 'Show the last 20 lines of snort.conf' },
      { task: 4, cmd: 'head -20 /etc/snort/snort.conf',          hint: 'Show the first 20 lines of snort.conf' },
      { task: 5, cmd: 'sed s/mysql/MySQL/g /etc/snort/snort.conf > snort2.conf', hint: 'Replace all mysql with MySQL globally, redirect to snort2.conf' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Text Manipulation Ninja',
      description: 'Find the 5 lines immediately before "# Step #6: Configure output plugins" in snort.conf',
      hint: '💡 Hint: nl /etc/snort/snort.conf | grep output → spot line 512 → tail -n+507 /etc/snort/snort.conf | head -n 6',
      command: 'Complete all 5 text manipulation challenges in sequence'
    },
    completed: false
  },
  {
    part: 3, title: 'Chapter 3: Network Master',
    description: 'Conquer network interfaces, IP spoofing, and DNS manipulation',
    challenges: [
      { task: 1, cmd: 'ifconfig',                hint: 'View all network interfaces and IP addresses' },
      { task: 2, cmd: 'dig hackers-arise.com ns', hint: 'Find the nameserver for a domain' },
      { task: 3, cmd: 'cat /etc/hosts',           hint: 'View the local IP-domain mappings' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Network Overlord',
      description: 'Execute full network reconnaissance: view interfaces, check DNS, modify hosts',
      hint: '💡 Hint: ifconfig → dig [domain] ns → echo "[ip] [domain]" >> /etc/hosts',
      command: 'Complete all 3 networking challenges in sequence'
    },
    completed: false
  },
  {
    part: 4, title: 'Chapter 4: Software Arsenal Master',
    description: 'Dominate package management, repositories, and software installation via apt, GUI, and git',
    challenges: [
      { task: 1, cmd: 'apt-cache search snort',                                hint: 'Search for software package in repository' },
      { task: 2, cmd: 'apt-get update',                                        hint: 'Update list of available packages from repositories' },
      { task: 3, cmd: 'apt-get install synaptic',                              hint: 'Install Synaptic GUI package manager' },
      { task: 4, cmd: 'apt-get upgrade',                                       hint: 'Upgrade all packages to latest versions' },
      { task: 5, cmd: 'git clone https://www.github.com/balle/bluediving.git', hint: 'Clone bluediving from GitHub' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Package Warrior Supreme',
      description: 'Master the complete software installation arsenal: search apt packages, update repositories, manage installations/removals/upgrades, add custom repositories, and clone from GitHub',
      hint: '💡 Hint: apt-cache search → apt-get install/remove/purge/update/upgrade → edit sources.list → git clone [repo]',
      command: 'Complete all 5 commands demonstrating full package management mastery'
    },
    completed: false
  },
  {
    part: 5, title: 'Chapter 5: Permissions Master',
    description: 'Control file permissions, ownership, and special bits like SUID/SGID',
    challenges: [
      { task: 1, cmd: 'ls -l /usr/share/hashcat',     hint: 'Long-list hashcat directory to read permission strings' },
      { task: 2, cmd: 'chmod 774 hashcat.hcstat',     hint: 'Give owner+group all perms, others read-only (octal method)' },
      { task: 3, cmd: 'chmod u-w hashcat.hcstat',     hint: 'Remove write from owner using UGO symbolic method' },
      { task: 4, cmd: 'chown root /tmp/testfile',     hint: 'Change ownership of a file to root' },
      { task: 5, cmd: 'find / -user root -perm -4000',hint: 'Find all files with the SUID bit set (privilege escalation recon)' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Permissions Overlord',
      description: 'Demonstrate full permissions mastery: read permission strings, change with octal & UGO, transfer ownership, set umask, find SUID/SGID files for privilege escalation',
      hint: '💡 Hint: ls -l → chmod [octal/UGO] → chown/chgrp → umask → find / -user root -perm -4000',
      command: 'Complete all 5 commands demonstrating full permissions mastery'
    },
    completed: false
  },
  {
    part: 6, title: 'Chapter 6: Process Management Master',
    description: 'View, monitor, prioritize, manage, and schedule processes like a hacker',
    challenges: [
      { task: 1, cmd: 'ps aux',              hint: 'Display all processes running on system for all users' },
      { task: 2, cmd: 'ps aux | grep bash',  hint: 'Filter process list to find bash shell processes' },
      { task: 3, cmd: 'top',                 hint: 'Launch live process monitor ordered by resource consumption (Q to quit)' },
      { task: 4, cmd: 'nice -n 10 bash',     hint: 'Start a process with nice value +10 (lower priority)' },
      { task: 5, cmd: 'renice -5 $$',        hint: 'Change current shell priority to -5 (higher priority, as root)' },
      { task: 6, cmd: 'sleep 300 &',         hint: 'Start a background process that sleeps for 5 minutes' },
      { task: 7, cmd: 'kill -9 [PID]',       hint: 'Send SIGKILL signal to forcefully terminate a process' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Process Management Master',
      description: 'Execute complete process control mastery: view all processes, filter by name, monitor resources, set/change priorities, run background processes, foreground processes, and terminate with appropriate signals',
      hint: '💡 Hint: ps aux → ps aux | grep [name] → top (Q to quit) → nice -n [val] [cmd] → renice [val] [PID] → [cmd] & → fg [PID] → kill -[signal] [PID]',
      command: 'Complete all 7 process management challenges in sequence'
    },
    completed: false
  },
  {
    part: 7, title: 'Chapter 7: Environment Variable Master',
    description: 'View, modify, export, and create environment variables to control and customize your hacking environment',
    challenges: [
      { task: 1, cmd: 'env',                                hint: 'View all default environment variables on your system' },
      { task: 2, cmd: 'set | more',                         hint: 'View ALL variables (including shell/user-defined) page by page' },
      { task: 3, cmd: 'set | grep HISTSIZE',                hint: 'Filter variables to find HISTSIZE and see its current value' },
      { task: 4, cmd: 'HISTSIZE=0',                         hint: 'Set HISTSIZE to 0 so your commands are no longer stored (stealth mode)' },
      { task: 5, cmd: 'export HISTSIZE',                    hint: 'Export the changed HISTSIZE to make it permanent across all sessions' },
      { task: 6, cmd: 'echo $PATH',                         hint: 'View the directories your shell searches for commands' },
      { task: 7, cmd: 'PATH=$PATH:/root/newhackingtool',    hint: 'APPEND a new directory to PATH (never replace — would break system)' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Environment Variable Overlord',
      description: 'Master full environment control: view env/set variables, filter with grep, modify HISTSIZE for stealth, customize PS1 prompt, append to PATH, create a user-defined variable, export it permanently, then unset it — leaving no trace',
      hint: '💡 Hint: env → set | grep [VAR] → VARNAME=value → export VARNAME → PS1="..." → PATH=$PATH:/dir → MYNEWVARIABLE="..." → echo $MYNEWVARIABLE → unset MYNEWVARIABLE',
      command: 'Complete all 7 environment variable challenges in sequence'
    },
    completed: false
  },
  {
    part: 8,
    title: 'Chapter 8: Bash Scripting Master',
    description: 'Write, permission, and execute bash scripts — from a Hello World to a variable-driven MySQL port scanner',
    challenges: [
      { task: 1, cmd: 'cat > HelloHackersArise',        hint: 'Create your first script file (Ctrl+D to save)' },
      { task: 2, cmd: 'chmod 755 HelloHackersArise',    hint: 'Grant execute permission so the script can run' },
      { task: 3, cmd: './HelloHackersArise',             hint: 'Run the script from the current directory' },
      { task: 4, cmd: 'cat > WelcomeScript.sh',         hint: 'Create a script that reads name and chapter via `read`' },
      { task: 5, cmd: 'nmap -sT 192.168.181.0/24 -p 3306 >/dev/null -oG MySQLscan', hint: 'Run simple MySQL port scanner one-liner' },
      { task: 6, cmd: 'cat > MySQLscanner.sh',          hint: 'Write the simple scanner script' },
      { task: 7, cmd: 'cat > MySQLscannerAdvanced.sh',  hint: 'Write the advanced scanner with user input variables' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Script Kiddie No More',
      description: 'Build a complete variable-driven bash port scanner: write the script with shebang + comments + read prompts + nmap + grep pipeline, chmod it, and run it',
      hint: '💡 Hint: cat > MySQLscannerAdvanced.sh → chmod 755 → ./MySQLscannerAdvanced.sh → enter IP range + port',
      command: 'Complete all 7 bash scripting challenges in sequence'
    },
    completed: false
  },
  {
    part: 9,
    title: 'Chapter 9: Compression & Archiving Master',
    description: 'Combine, compress, and copy files — tar three scripts into a tarball, compress with gzip, list contents, extract, and make a physical dd copy',
    challenges: [
      { task: 1, cmd: 'tar -cvf L4H.tar Linux4Hackers1 Linux4Hackers2 Linux4Hackers3', hint: 'Combine three files into a single tarball named L4H.tar' },
      { task: 2, cmd: 'tar -tvf L4H.tar',           hint: 'List the contents of the tarball without extracting' },
      { task: 3, cmd: 'tar -xvf L4H.tar',           hint: 'Extract all files from the tarball (verbose)' },
      { task: 4, cmd: 'gzip L4H.*',                 hint: 'Compress the tarball with gzip (produces .tar.gz)' },
      { task: 5, cmd: 'gunzip L4H.*',               hint: 'Decompress the gzip file back to .tar' },
      { task: 6, cmd: 'bzip2 L4H.*',               hint: 'Compress with bzip2 — better ratio, slower (.tar.bz2)' },
      { task: 7, cmd: 'bunzip2 L4H.*',              hint: 'Decompress the bzip2 file back to .tar' },
      { task: 8, cmd: 'dd if=/dev/sdb of=/root/flashcopy', hint: 'Make a physical bit-by-bit copy of a flash drive' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Compression Overlord',
      description: 'Full pipeline: create 3 scripts → tar them → gzip compress → list tarball contents → extract → bzip2 the tarball → dd copy a device',
      hint: '💡 Hint: tar -cvf → gzip → tar -tvf → tar -xvf → bzip2 → dd if=/dev/sdb of=/root/flashcopy bs=4096 conv=noerror',
      command: 'Complete all 8 compression & archiving challenges in sequence'
    },
    completed: false
  },
  {
    part: 10,
    title: 'Chapter 10: Filesystem & Storage Device Management',
    description: 'Navigate the device directory, list and inspect partitions, mount and unmount drives, check disk space, and repair filesystem errors',
    challenges: [
      { task: 1, cmd: 'ls -l /dev',              hint: 'List all devices in the /dev directory with long format' },
      { task: 2, cmd: 'fdisk -l',                hint: 'List all partitions on all drives (shows sda, sdb, partitions)' },
      { task: 3, cmd: 'lsblk',                   hint: 'List block devices in tree view — no root required' },
      { task: 4, cmd: 'mount /dev/sdb1 /mnt',    hint: 'Mount a second hard drive at /mnt (internal drives go to /mnt)' },
      { task: 5, cmd: 'mount /dev/sdc1 /media',  hint: 'Mount a USB flash drive at /media (external devices go to /media)' },
      { task: 6, cmd: 'cat /etc/fstab',          hint: 'View the filesystem table — read at every bootup' },
      { task: 7, cmd: 'df',                      hint: 'Show disk space used/available on all mounted filesystems' },
      { task: 8, cmd: 'umount /dev/sdb1',        hint: 'Unmount the drive — note: no "n" in umount' },
      { task: 9, cmd: 'fsck -p /dev/sdb1',       hint: 'Auto-repair filesystem errors — device must be unmounted first' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Storage Device Overlord',
      description: 'Full storage recon pipeline: inspect /dev → list all partitions with fdisk → view block tree with lsblk → mount a drive → view the filesystem table → check disk space with df → unmount the drive → run fsck auto-repair',
      hint: '💡 Hint: ls -l /dev → fdisk -l → lsblk → mount /dev/sdb1 /mnt → cat /etc/fstab → df → umount /dev/sdb1 → fsck -p /dev/sdb1',
      command: 'Complete all 9 filesystem & storage challenges in sequence'
    },
    completed: false
  },
  {
    part: 11,
    title: 'Chapter 11: The Logging System',
    description: 'Locate rsyslog files, read the config, view log rotation settings, stop the logging daemon, shred auth and kern logs, then restart logging',
    challenges: [
      { task: 1, cmd: 'locate rsyslog',                          hint: 'Find all files related to the rsyslog daemon' },
      { task: 2, cmd: 'cat /etc/rsyslog.conf',                   hint: 'Open the rsyslog configuration file — rules section is below line 50' },
      { task: 3, cmd: 'cat /etc/logrotate.conf',                 hint: 'View the log rotation configuration file' },
      { task: 4, cmd: 'locate /var/log/auth.log.*',              hint: 'Find all rotated auth log files (auth.log.1 through .4)' },
      { task: 5, cmd: 'service rsyslog stop',                    hint: 'Stop the rsyslog daemon to disable all logging (requires root)' },
      { task: 6, cmd: 'shred -f -n 10 /var/log/auth.log.*',     hint: 'Shred all auth log files 10 times — -f forces permission change, -n sets passes' },
      { task: 7, cmd: 'shred -f -n 10 /var/log/kern.log.*',     hint: 'Shred all kern log files to remove kernel event evidence' },
      { task: 8, cmd: 'service rsyslog start',                   hint: 'Restart the logging daemon after covering your tracks' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Log Destroyer',
      description: 'Full stealth pipeline: find rsyslog files → read rsyslog.conf → read logrotate.conf → locate rotated logs → stop rsyslog → shred auth logs → shred kern logs → restart rsyslog',
      hint: '💡 Hint: locate rsyslog → cat /etc/rsyslog.conf → cat /etc/logrotate.conf → locate /var/log/auth.log.* → service rsyslog stop → shred -f -n 10 /var/log/auth.log.* → shred -f -n 10 /var/log/kern.log.* → service rsyslog start',
      command: 'Complete all 8 logging system challenges in sequence'
    },
    completed: false
  },
  {
    part: 12,
    title: 'Chapter 12: Using and Abusing Services',
    description: 'Start all four critical hacker services, explore MySQL databases, take a remote spy photo via SSH, and wire up PostgreSQL for Metasploit',
    challenges: [
      { task: 1,  cmd: 'service apache2 start',                                        hint: 'Start the Apache web server — serves pages at http://localhost/' },
      { task: 2,  cmd: 'service ssh start',                                            hint: 'Start OpenSSH so remote systems can connect to this machine' },
      { task: 3,  cmd: 'service mysql start',                                          hint: 'Start the MySQL daemon — root password is empty by default' },
      { task: 4,  cmd: 'mysql -u root -p',                                             hint: 'Open the MySQL monitor as root (just press ENTER for blank password)' },
      { task: 5,  cmd: 'show databases;',                                              hint: 'List all databases on this MySQL instance (must be in mysql> prompt)' },
      { task: 6,  cmd: 'service postgresql start',                                     hint: 'Start PostgreSQL — default database backend for Metasploit' },
      { task: 7,  cmd: 'msfconsole',                                                   hint: 'Launch the Metasploit Framework console' },
      { task: 8,  cmd: 'msfdb init',                                                   hint: 'Initialise the Metasploit database (run at msf> prompt)' },
      { task: 9,  cmd: 'db_connect msf_user:password@127.0.0.1/hackers_arise_db',     hint: 'Connect msfconsole to the PostgreSQL database' },
      { task: 10, cmd: 'db_status',                                                    hint: 'Verify PostgreSQL is connected: [*] postgresql connected to msf' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Service Overlord',
      description: 'Full services pipeline: start Apache → start SSH → start MySQL → enter MySQL monitor → explore databases → start PostgreSQL → launch Metasploit → initialise DB → connect → verify',
      hint: '💡 Hint: service apache2 start → service ssh start → service mysql start → mysql -u root -p → show databases; → service postgresql start → msfconsole → msfdb init → db_connect msf_user:password@127.0.0.1/hackers_arise_db → db_status',
      command: 'Complete all 10 services challenges in sequence'
    },
    completed: false
  },
  {
    part: 13,
    title: 'Chapter 13: Becoming Secure and Anonymous',
    description: 'Trace your packets, configure proxychains, route traffic anonymously, and start Tor',
    challenges: [
      { task: 1, cmd: 'traceroute google.com',                     hint: 'Trace the packet route to google.com — count the hops between you and the destination' },
      { task: 2, cmd: 'cat /etc/proxychains.conf',                 hint: 'View the proxychains config file — see the [ProxyList] section at the bottom' },
      { task: 3, cmd: 'proxychains firefox www.hackers-arise.com', hint: 'Route Firefox through proxychains — your traffic appears to come from the proxy IP' },
      { task: 4, cmd: 'proxychains nmap -sT -Pn 192.168.1.1',     hint: 'Run an anonymous nmap scan — proxychains routes the scan through your proxy chain' },
      { task: 5, cmd: 'service tor start',                         hint: 'Start the Tor daemon — required before proxychains can use the default 127.0.0.1:9050 route' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Ghost on the Wire',
      description: 'Full anonymity pipeline: trace route → read proxy config → add proxy entry → enable dynamic chaining → route Firefox through proxychains',
      hint: '💡 Hint: traceroute google.com → cat /etc/proxychains.conf → service tor start → proxychains firefox www.hackers-arise.com → proxychains nmap -sT -Pn 192.168.1.1',
      command: 'Complete all 5 anonymity challenges in sequence'
    },
    completed: false
  },
  {
    part: 14,
    title: 'Chapter 14: Understanding and Inspecting Wireless Networks',
    description: 'Scan for Wi-Fi APs, enter monitor mode, capture handshakes, crack WPA2-PSK, and recon Bluetooth devices',
    challenges: [
      { task: 1, cmd: 'iwlist wlan0 scan',                                                                          hint: 'Scan for all Wi-Fi access points in range — returns BSSID, channel, frequency, quality, and ESSID' },
      { task: 2, cmd: 'airmon-ng start wlan0',                                                                      hint: 'Put wlan0 into monitor mode — the card is renamed wlan0mon and can now capture all wireless traffic' },
      { task: 3, cmd: 'airodump-ng wlan0mon',                                                                       hint: 'Capture AP + client data — upper pane shows APs (BSSID/PWR/ENC/CH/ESSID), lower pane shows clients' },
      { task: 4, cmd: 'aireplay-ng --deauth 100 -a 01:01:AA:BB:CC:22 -c A0:A3:E2:44:7C:E5 wlan0mon',              hint: 'Send 100 deauth frames to force client reauthentication — captures the WPA2-PSK four-way handshake hash' },
      { task: 5, cmd: 'aircrack-ng -w wordlist.dic -b 01:01:AA:BB:CC:22 HackersArisePSK.cap',                      hint: 'Crack the captured WPA2-PSK handshake hash against a wordlist — find the plaintext Wi-Fi password' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Wireless Overlord',
      description: 'Full Wi-Fi attack pipeline: scan APs → enter monitor mode → capture traffic → force reauthentication → crack WPA2-PSK password hash',
      hint: '💡 Hint: iwlist wlan0 scan → airmon-ng start wlan0 → airodump-ng wlan0mon → aireplay-ng --deauth 100 -a <AP MAC> -c <client MAC> wlan0mon → aircrack-ng -w wordlist.dic -b <AP MAC> HackersArisePSK.cap',
      command: 'Complete all 5 wireless recon and attack challenges in sequence'
    },
    completed: false
  },
  {
    part: 15,
    title: 'Chapter 15: Managing the Linux Kernel and Loadable Kernel Modules',
    description: 'Check kernel version, list loaded modules, enable packet forwarding for MITM, inspect module details, and load/remove a custom kernel module',
    challenges: [
      { task: 1, cmd: 'uname -a',                              hint: 'Display full kernel information — distribution, build version, architecture, SMP support, and build date' },
      { task: 2, cmd: 'lsmod',                                 hint: 'List all currently loaded kernel modules — shows name, size in bytes, and which other modules depend on them' },
      { task: 3, cmd: 'sysctl -w net.ipv4.ip_forward=1',      hint: 'Enable packet forwarding at runtime — required for MITM attacks; change is lost on reboot (edit /etc/sysctl.conf to persist)' },
      { task: 4, cmd: 'modinfo bluetooth',                     hint: 'Display detailed info about the bluetooth kernel module — filename, license, version, dependencies, kernel vermagic' },
      { task: 5, cmd: 'modprobe -a HackersAriseNewVideo',      hint: 'Load a new kernel module — modprobe resolves dependencies automatically, unlike insmod which ignores them' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Kernel Overlord',
      description: 'Full kernel recon and manipulation pipeline: check kernel version → list all modules → enable IP forwarding for MITM → inspect module details → load a new kernel module',
      hint: '💡 Hint: uname -a → lsmod → sysctl -w net.ipv4.ip_forward=1 → modinfo bluetooth → modprobe -a HackersAriseNewVideo',
      command: 'Complete all 5 kernel management challenges in sequence'
    },
    completed: false
  },
  {
    part: 16,
    title: 'Chapter 16: Automating Tasks with Job Scheduling',
    description: 'View the crontab file, schedule recurring jobs with cron syntax and shortcuts, set PostgreSQL to start at bootup, and verify startup services',
    challenges: [
      { task: 1, cmd: 'cat /etc/crontab',                        hint: 'View the system-wide cron table — note the 7 fields: M H DOM MON DOW USER COMMAND' },
      { task: 2, cmd: 'crontab -e',                              hint: 'Open the crontab editor — add a new job line and save to schedule it' },
      { task: 3, cmd: 'crontab -l',                              hint: 'List all scheduled cron jobs for the current user — verify your entries are saved' },
      { task: 4, cmd: 'update-rc.d postgresql defaults',         hint: 'Add PostgreSQL to the rc.d startup scripts — it will now start automatically at every boot' },
      { task: 5, cmd: 'ps aux | grep postgresql',                hint: 'Verify PostgreSQL is running — after reboot it appears as a real process, not just the grep itself' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Automation Overlord',
      description: 'Full automation pipeline: inspect crontab → schedule a midnight scanner job → list all jobs → add PostgreSQL to startup → verify it runs automatically',
      hint: '💡 Hint: cat /etc/crontab → crontab -e → crontab -l → update-rc.d postgresql defaults → ps aux | grep postgresql',
      command: 'Complete all 5 automation challenges in sequence'
    },
    completed: false
  },
  {
    part: 17,
    title: 'Chapter 17: Python Scripting Basics for Hackers',
    description: 'Install Python modules with pip3, run a greeting script with variables, grab SSH banners, build a TCP listener, and crack FTP credentials with a password list',
    challenges: [
      { task: 1, cmd: 'pip3 install python-nmap',              hint: 'Install the python-nmap third-party module via pip3 — packages land in /usr/local/lib/<python-version>/dist-packages' },
      { task: 2, cmd: './hackers-arise_greetings.py',          hint: 'Run the greeting script — demonstrates string variables, print(), and concatenation' },
      { task: 3, cmd: './HackersAriseSSHBannerGrab.py',        hint: 'Run the banner-grabbing script — connects to port 22, reads 1024 bytes, prints service + version' },
      { task: 4, cmd: './tcp_server.py',                       hint: 'Run the TCP listener — binds to a port, captures connecting IP + HTTP headers (like p0f)' },
      { task: 5, cmd: './ftpcracker.py',                       hint: 'Run the FTP password cracker — loops through wordlist using ftplib, try/except handles failed attempts' }
    ],
    boss: {
      name: '⚔️ BOSS FIGHT: Python Hacker Supreme',
      description: 'Full Python hacking pipeline: install a module → run a variables script → grab SSH banners → listen for TCP connections → crack FTP with a wordlist',
      hint: '💡 Hint: pip3 install python-nmap → ./hackers-arise_greetings.py → ./HackersAriseSSHBannerGrab.py → ./tcp_server.py → ./ftpcracker.py',
      command: 'Complete all 5 Python scripting challenges in sequence'
    },
    completed: false
  }
];

const EXERCISE_DATA = [
  { num: 1,  name: 'pwd',                  summary: 'Print working directory',               detailed: 'Use `pwd` from `/`, navigate with `cd`, verify with `pwd`',                                                                                                        command: 'pwd',                                                   chapter: 1 },
  { num: 2,  name: 'whoami',               summary: 'Show current user',                     detailed: 'Run `whoami` to confirm your login',                                                                                                                                 command: 'whoami',                                                chapter: 1 },
  { num: 3,  name: 'locate',               summary: 'List directory contents',               detailed: 'Use `locate` to find password wordlists',                                                                                                                            command: 'locate [kw]',                                           chapter: 1 },
  { num: 4,  name: 'cat',                  summary: 'Create & append files',                 detailed: 'Create file with `cat >` then append with `cat >>`',                                                                                                                 command: 'cat > [f] && cat >> [f]',                               chapter: 1 },
  { num: 5,  name: 'mkdir/cp',             summary: 'File Operations',                       detailed: 'Make `hackerdirectory/hackedfile`, copy to `/root/secretfile`',                                                                                                     command: 'mkdir [d] && cp [src] [dst]',                           chapter: 1 },
  { num: 6,  name: 'cat passwords.lst',    summary: 'View password wordlist with cat',       detailed: 'Navigate to `/usr/share/wordlists/metasploit` and use `cat` to stream the entire `passwords.lst` file',                                                             command: 'cat passwords.lst',                                     chapter: 2 },
  { num: 7,  name: 'more / less',          summary: 'Paginate large files',                  detailed: 'Use `more passwords.lst` (ENTER to scroll, q to quit) and `less passwords.lst` (/ to search, n for next match)',                                                   command: 'more passwords.lst',                                    chapter: 2 },
  { num: 8,  name: 'nl',                   summary: 'Number lines in a file',                detailed: 'Use `nl passwords.lst` to display the file with line numbers — there should be 88,396 passwords',                                                                  command: 'nl passwords.lst',                                      chapter: 2 },
  { num: 9,  name: 'tail -20',             summary: 'Show last 20 passwords',                detailed: 'Use `tail -20 passwords.lst` to display only the last 20 lines of the wordlist',                                                                                    command: 'tail -20 passwords.lst',                                chapter: 2 },
  { num: 10, name: 'grep 123',             summary: 'Filter passwords containing 123',       detailed: 'Use `grep 123 passwords.lst` to find lines matching the pattern 123',                                                                                               command: 'grep 123 passwords.lst',                                chapter: 2 },
  { num: 11, name: 'grep -c 123',          summary: 'Count matching lines',                  detailed: 'Use `grep -c 123 passwords.lst` to count how many passwords contain 123',                                                                                           command: 'grep -c 123 passwords.lst',                             chapter: 2 },
  { num: 12, name: 'sed s/mysql/MySQL/g',  summary: 'Replace text globally',                 detailed: 'Use `sed s/mysql/MySQL/g snort.conf > snort2.conf` to replace all occurrences',                                                                                    command: 'sed s/mysql/MySQL/g snort.conf',                        chapter: 2 },
  { num: 13, name: 'ifconfig',             summary: 'View network interfaces',               detailed: 'Run `ifconfig` to see all interfaces, IP addresses, MAC addresses',                                                                                                 command: 'ifconfig',                                              chapter: 3 },
  { num: 14, name: 'ifconfig eth0 IP',     summary: 'Change IP address',                     detailed: 'Use `ifconfig eth0 192.168.1.x` to assign a new IP',                                                                                                               command: 'ifconfig eth0 192.168.1.5',                             chapter: 3 },
  { num: 15, name: 'ifconfig hw ether',    summary: 'Spoof MAC address',                     detailed: 'Use `ifconfig eth0 hw ether XX:XX:XX:XX:XX:XX` to change MAC for anonymity',                                                                                       command: 'ifconfig eth0 hw ether 00:11:22:33:44:55',              chapter: 3 },
  { num: 16, name: 'dig ns / mx',          summary: 'DNS queries',                           detailed: 'Use `dig hackers-arise.com ns` for nameservers and `dig hackers-arise.com mx` for mail servers',                                                                   command: 'dig hackers-arise.com ns',                              chapter: 3 },
  { num: 17, name: 'cat /etc/hosts',       summary: 'View local IP-domain mappings',         detailed: 'Use `cat /etc/hosts` to see the static IP-to-hostname mappings on your system',                                                                                    command: 'cat /etc/hosts',                                        chapter: 3 },
  { num: 18, name: 'ls -l /usr/share/hashcat', summary: 'Read permission strings',          detailed: 'Run `ls -l /usr/share/hashcat` to see permission strings for all hashcat files',                                                                                    command: 'ls -l /usr/share/hashcat',                              chapter: 5 },
  { num: 19, name: 'chmod 774',            summary: 'Set permissions (octal)',               detailed: 'Use `chmod 774 hashcat.hcstat` — owner+group get full perms, others get read-only',                                                                                command: 'chmod 774 hashcat.hcstat',                              chapter: 5 },
  { num: 20, name: 'chown/chgrp',          summary: 'Change ownership',                     detailed: 'Use `chown root /tmp/testfile` and `chgrp root /tmp/testfile` to reassign file ownership',                                                                          command: 'chown root /tmp/testfile',                              chapter: 5 },
  { num: 21, name: 'find -perm -4000',     summary: 'Find SUID files',                      detailed: 'Run `find / -user root -perm -4000` to find all files with the SUID bit set — key for privilege escalation recon',                                                 command: 'find / -user root -perm -4000',                         chapter: 5 },
  { num: 22, name: 'ps aux',               summary: 'View all processes',                   detailed: 'Run `ps aux` to show every process running on the system with user, PID, CPU, MEM, and command info',                                                               command: 'ps aux',                                                chapter: 6 },
  { num: 23, name: 'ps aux | grep bash',   summary: 'Filter processes by name',             detailed: 'Pipe `ps aux` into `grep bash` to find only bash processes',                                                                                                        command: 'ps aux | grep bash',                                    chapter: 6 },
  { num: 24, name: 'top',                  summary: 'Live process monitor',                  detailed: 'Run `top` for a live, updating view of processes ordered by CPU/MEM. Press Q to quit',                                                                              command: 'top',                                                   chapter: 6 },
  { num: 25, name: 'nice -n 10',           summary: 'Start process with lower priority',    detailed: 'Use `nice -n 10 bash` to start bash with a niceness of +10 (lower priority). Range: -20 (highest) to +19 (lowest)',                                                command: 'nice -n 10 bash',                                       chapter: 6 },
  { num: 26, name: 'renice',               summary: 'Change running process priority',      detailed: 'Use `renice -5 [PID]` to change the priority of a running process. As root you can set negative values',                                                            command: 'renice -5 $$',                                          chapter: 6 },
  { num: 27, name: 'sleep 300 &',          summary: 'Run process in background',            detailed: 'Append `&` to run a command in the background, freeing your terminal immediately',                                                                                  command: 'sleep 300 &',                                           chapter: 6 },
  { num: 28, name: 'kill -9 [PID]',        summary: 'Force kill a process',                 detailed: 'Use `kill -9 [PID]` to send SIGKILL. Use `kill -15` for graceful SIGTERM first',                                                                                   command: 'kill -9 [PID]',                                         chapter: 6 },
  { num: 29, name: 'apt-cache search',     summary: 'Search for packages',                  detailed: 'Use `apt-cache search [keyword]` to search your local repository index for available packages matching the keyword',                                                command: 'apt-cache search snort',                                chapter: 4 },
  { num: 30, name: 'apt-get update',       summary: 'Refresh package index',                detailed: 'Run `apt-get update` to download the latest package lists from all configured repositories. Does NOT upgrade packages',                                             command: 'apt-get update',                                        chapter: 4 },
  { num: 31, name: 'apt-get install',      summary: 'Install a package',                    detailed: 'Use `apt-get install [package]` to download and install a package plus all its dependencies',                                                                       command: 'apt-get install synaptic',                              chapter: 4 },
  { num: 32, name: 'apt-get remove',       summary: 'Remove a package (keep config)',        detailed: 'Use `apt-get remove [package]` to uninstall a package but keep its configuration files',                                                                           command: 'apt-get remove snort',                                  chapter: 4 },
  { num: 33, name: 'apt-get purge',        summary: 'Remove package + config files',        detailed: 'Use `apt-get purge [package]` to completely remove a package including all config files — full wipe',                                                              command: 'apt-get purge snort',                                   chapter: 4 },
  { num: 34, name: 'apt-get upgrade',      summary: 'Upgrade all packages',                 detailed: 'Run `apt-get upgrade` to upgrade all installed packages to their latest available versions from the repos',                                                          command: 'apt-get upgrade',                                       chapter: 4 },
  { num: 35, name: 'git clone',            summary: 'Clone a GitHub repository',            detailed: 'Use `git clone [URL]` to download an entire repository to your local system. Creates a folder named after the repo',                                               command: 'git clone https://www.github.com/balle/bluediving.git', chapter: 4 },
  { num: 36, name: 'at',                   summary: 'Schedule a one-time job',              detailed: 'Use `at [time]` for one-time job scheduling. Enter command at the `at>` prompt, then Ctrl+D to submit',                                                             command: 'at now + 20 minutes',                                   chapter: 6 },
  { num: 37, name: 'killall',              summary: 'Kill all processes by name',           detailed: 'Use `killall -9 [name]` to kill every process matching a name instead of a PID — useful for stubborn daemons',                                                     command: 'killall -9 bash',                                       chapter: 6 },
  { num: 38, name: 'fg [PID]',             summary: 'Bring background job to foreground',   detailed: 'Use `fg [PID]` to bring a background process back to the foreground of your terminal',                                                                              command: 'fg 42',                                                 chapter: 6 },
  { num: 39, name: 'umask',                summary: 'View/set default permission mask',     detailed: 'Run `umask` to see the current mask (default 022). New files → 644, new dirs → 755. Change with `umask [mask]`',                                                   command: 'umask',                                                 chapter: 5 },
  { num: 40, name: 'chmod u-w',            summary: 'Remove write (UGO method)',            detailed: 'Use `chmod u-w [file]` to remove write permission from the owner using the symbolic UGO method',                                                                    command: 'chmod u-w hashcat.hcstat',                              chapter: 5 },
  { num: 41, name: 'chgrp',               summary: 'Change group ownership',               detailed: 'Use `chgrp [group] [file]` to change the group ownership of a file',                                                                                                command: 'chgrp root /tmp/testfile',                              chapter: 5 },
  { num: 42, name: 'env',                  summary: 'View environment variables',           detailed: 'Run `env` to display all default environment variables — uppercase, system-wide, exported to child processes',                                                      command: 'env',                                                   chapter: 7 },
  { num: 43, name: 'set | more',           summary: 'View ALL variables (paginated)',       detailed: 'Run `set | more` to view every variable including shell-internal and user-defined ones, displayed page by page',                                                    command: 'set | more',                                            chapter: 7 },
  { num: 44, name: 'set | grep',           summary: 'Filter for a specific variable',       detailed: 'Pipe `set` into `grep VARNAME` to pinpoint a single variable. Example: `set | grep HISTSIZE` reveals the command history limit',                                   command: 'set | grep HISTSIZE',                                   chapter: 7 },
  { num: 45, name: 'HISTSIZE=0',           summary: 'Disable command history (stealth)',    detailed: 'Set `HISTSIZE=0` to stop the shell storing any past commands — useful for covering your tracks on a target or your own system',                                     command: 'HISTSIZE=0',                                            chapter: 7 },
  { num: 46, name: 'export',               summary: 'Make variable change permanent',       detailed: 'After changing a variable, run `export VARNAME` to propagate the new value to all child shells and future sessions. Without export, changes are session-only',      command: 'export HISTSIZE',                                       chapter: 7 },
  { num: 47, name: 'PS1 (custom prompt)',  summary: 'Customise your shell prompt',          detailed: 'Set `PS1="..."` to change the prompt. Placeholders: `\\u` = user, `\\h` = hostname, `\\w` = working dir. Run `export PS1` to persist across sessions',            command: 'PS1="World\'s Best Hacker: #"',                          chapter: 7 },
  { num: 48, name: 'echo $PATH',           summary: 'View PATH search directories',         detailed: 'Run `echo $PATH` to see every directory the shell searches when you type a command. Directories are colon-separated',                                               command: 'echo $PATH',                                            chapter: 7 },
  { num: 49, name: 'PATH=$PATH:/dir',      summary: 'Append a directory to PATH',           detailed: 'Use `PATH=$PATH:/new/dir` to APPEND — never assign directly or you will wipe existing system directories and break all commands',                                  command: 'PATH=$PATH:/root/newhackingtool',                       chapter: 7 },
  { num: 50, name: 'User-defined variable',summary: 'Create a custom variable',             detailed: 'Assign with `MYVAR="value"` then read with `echo $MYVAR`. Export with `export MYVAR` to persist. Delete cleanly with `unset MYVAR`',                              command: 'MYNEWVARIABLE="Hacking is the most valuable skill set"', chapter: 7 },
  { num: 51, name: 'unset',               summary: 'Delete a variable',                    detailed: 'Run `unset VARNAME` to permanently remove a variable and its value from the environment. Echoing it afterwards returns a blank line',                               command: 'unset MYNEWVARIABLE',                                   chapter: 7 },

  { num: 52, name: '#! /bin/bash',          summary: 'Shebang — declares the interpreter',
    detailed: 'Every bash script starts with `#! /bin/bash`. This shebang tells the OS which interpreter to use. Without it, the script may not run correctly',
    command: '#! /bin/bash',                chapter: 8 },

  { num: 53, name: 'echo "text"',           summary: 'Print a message to the screen',
    detailed: 'Use `echo "Hello, Hackers-Arise!"` to display text. The message must be in double quotes. This is the "Hello World" of bash scripting',
    command: 'echo "Hello, Hackers-Arise!"',chapter: 8 },

  { num: 54, name: '# comment',            summary: 'Add a human-readable comment',
    detailed: 'Lines starting with `#` are comments — ignored by the interpreter, visible to humans. Use them to explain what your script does',
    command: '# This is my first bash script',chapter: 8 },

  { num: 55, name: 'chmod 755 script',      summary: 'Grant execute permission to a script',
    detailed: 'New scripts default to 644 (no execute). Run `chmod 755 HelloHackersArise` to give owner+group+others execute permission. Required before `./script` will work',
    command: 'chmod 755 HelloHackersArise', chapter: 8 },

  { num: 56, name: './scriptname',          summary: 'Run a script from the current directory',
    detailed: 'The `./` prefix tells the shell to run the file in the current directory. Without it, the shell searches only PATH directories and may not find your script',
    command: './HelloHackersArise',         chapter: 8 },

  { num: 57, name: 'read varname',          summary: 'Capture keyboard input into a variable',
    detailed: 'Use `read name` to pause and wait for user input, storing it in the variable `name`. Access it later with `$name`. Core to interactive scripts',
    command: 'read name',                   chapter: 8 },

  { num: 58, name: '$varname',              summary: 'Access a stored variable value',
    detailed: 'Prefix any variable name with `$` to use its value: `echo $name` prints what was stored. Without `$`, the shell treats it as a literal string',
    command: 'echo "Welcome" $name',        chapter: 8 },

  { num: 59, name: 'nmap -sT -p 3306',     summary: 'TCP connect scan for a specific port',
    detailed: 'Use `nmap -sT 192.168.181.0/24 -p 3306` to scan your LAN for hosts with MySQL\'s port 3306 open. `-sT` = TCP connect scan, most reliable type',
    command: 'nmap -sT 192.168.181.0/24 -p 3306',chapter: 8 },

  { num: 60, name: '-oG + grep open',       summary: 'Output grep-able nmap results, filter open ports',
    detailed: 'Add `>/dev/null -oG MySQLscan` to suppress screen output and save grep-able format. Then `cat MySQLscan | grep open > MySQLscan2` filters only open-port lines',
    command: 'cat MySQLscan | grep open > MySQLscan2',chapter: 8 },

  { num: 61, name: 'tar -cvf',          summary: 'Create a tarball from multiple files',
    detailed: 'Use `tar -cvf HackersArise.tar file1 file2 file3` to combine files into one archive. `-c`=create, `-v`=verbose, `-f`=filename. Note: the tarball will be larger than the sum of the originals due to overhead',
    command: 'tar -cvf HackersArise.tar hackersarise1 hackersarise2 hackersarise3', chapter: 9 },

  { num: 62, name: 'tar -tvf',          summary: 'List tarball contents without extracting',
    detailed: 'Use `tar -tvf HackersArise.tar` to display all files inside a tarball without unpacking them. `-t`=list contents. Useful to inspect before extracting',
    command: 'tar -tvf HackersArise.tar', chapter: 9 },

  { num: 63, name: 'tar -xvf',          summary: 'Extract files from a tarball',
    detailed: 'Use `tar -xvf HackersArise.tar` to unpack all files. `-x`=extract, `-v`=verbose. Omit `-v` for silent extraction. Warning: existing files are overwritten without prompt',
    command: 'tar -xvf HackersArise.tar', chapter: 9 },

  { num: 64, name: 'gzip / gunzip',     summary: 'Compress / decompress with GNU zip',
    detailed: 'Use `gzip HackersArise.*` to compress — produces `.tar.gz`. Use `gunzip HackersArise.*` to decompress. Most common compression utility in Linux. Also decompresses `.zip` files',
    command: 'gzip HackersArise.*',        chapter: 9 },

  { num: 65, name: 'bzip2 / bunzip2',   summary: 'Compress / decompress with bzip2',
    detailed: 'Use `bzip2 HackersArise.*` for better compression ratio than gzip — produces `.tar.bz2`. Slower than gzip but smaller files. Decompress with `bunzip2 HackersArise.*`',
    command: 'bzip2 HackersArise.*',       chapter: 9 },

  { num: 66, name: 'compress / uncompress', summary: 'Compress with the classic compress utility',
    detailed: 'Use `compress HackersArise.*` for the fastest compression — produces `.tar.Z` (uppercase Z). Largest result of the three. Decompress with `uncompress`. `gunzip` also handles `.Z` files',
    command: 'compress HackersArise.*',    chapter: 9 },

  { num: 67, name: 'dd if= of=',        summary: 'Bit-by-bit physical copy of a device',
    detailed: 'Use `dd if=/dev/sdb of=/root/flashcopy` to make a physical copy of a flash drive, including deleted files. Slow — not for everyday use. Critical for forensic investigations',
    command: 'dd if=/dev/sdb of=/root/flashcopy', chapter: 9 },

  { num: 68, name: 'dd bs= conv=noerror', summary: 'dd with block size and error tolerance',
    detailed: 'Add `bs=4096` to set block size to 4KB (matching sector size, speeds up copy) and `conv=noerror` to continue copying even when read errors are encountered — essential for damaged drives',
    command: 'dd if=/dev/media of=/root/flashcopy bs=4096 conv=noerror', chapter: 9 },

  { num: 69, name: 'tar -xf (silent)',  summary: 'Extract silently — no verbose output',
    detailed: 'Use `tar -xf HackersArise.tar` (no `-v`) to extract without printing filenames. Useful in scripts or when output should be suppressed. Files still overwrite existing ones',
    command: 'tar -xf HackersArise.tar', chapter: 9 },

  { num: 70, name: 'ls -l /dev',          summary: 'List all devices in the device directory',
    detailed: 'Use `ls -l /dev` to see every device on your system. Entries prefixed with `c` are character devices (mice, keyboards); `b` = block devices (hard drives, DVDs). Every attached device gets a file here',
    command: 'ls -l /dev',                 chapter: 10 },

  { num: 71, name: 'fdisk -l',            summary: 'List all partitions on all drives',
    detailed: 'Run `fdisk -l` to see every disk and partition. Drives are named `sda`, `sdb`, `sdc`... Partitions add a minor number: `sda1`, `sda2`. Filesystem type (ext4, NTFS, swap) is shown for each partition',
    command: 'fdisk -l',                   chapter: 10 },

  { num: 72, name: 'lsblk',              summary: 'List block devices in tree view',
    detailed: 'Use `lsblk` to see block devices in a tree showing each drive and its partitions as branches. Includes mount points. Unlike `fdisk -l`, does not require root privileges',
    command: 'lsblk',                      chapter: 10 },

  { num: 73, name: 'mount /dev/sdb1 /mnt', summary: 'Mount an internal hard drive',
    detailed: 'Use `mount /dev/sdb1 /mnt` to attach a second hard drive at `/mnt`. The mount point must be an empty directory. Internal hard drives go to `/mnt`; external USB devices go to `/media`',
    command: 'mount /dev/sdb1 /mnt',       chapter: 10 },

  { num: 74, name: 'mount /dev/sdc1 /media', summary: 'Mount an external USB device',
    detailed: 'Use `mount /dev/sdc1 /media` to attach a USB flash drive or external drive. Modern Linux automounts most devices, but manual mounting is a key skill. Any directory can be a mount point — it just needs to be empty',
    command: 'mount /dev/sdc1 /media',     chapter: 10 },

  { num: 75, name: 'umount /dev/sdb1',    summary: 'Unmount a device safely',
    detailed: 'Use `umount /dev/sdb1` to detach a drive — note the spelling: no "n". This is the equivalent of "eject" in macOS/Windows. Cannot unmount a device that is currently busy (being read/written)',
    command: 'umount /dev/sdb1',           chapter: 10 },

  { num: 76, name: 'cat /etc/fstab',      summary: 'View the filesystem table',
    detailed: 'The file `/etc/fstab` stores all filesystem mount configurations. It is read at every bootup to determine which filesystems to mount and where. Editing it lets you make mounts persistent across reboots',
    command: 'cat /etc/fstab',             chapter: 10 },

  { num: 77, name: 'df',                  summary: 'Show disk space used and available',
    detailed: 'Run `df` to see how much space is used and free on each mounted filesystem. Output is in 1KB blocks. Add a device name (`df sdb`) to check a specific drive. Shows mount point for each device',
    command: 'df',                         chapter: 10 },

  { num: 78, name: 'fsck /dev/sdb1',      summary: 'Check filesystem for errors',
    detailed: 'Use `fsck /dev/sdb1` to check a device for errors. The device MUST be unmounted first — fsck will abort with an error if the device is mounted. Bad areas are marked in a bad blocks table',
    command: 'fsck /dev/sdb1',             chapter: 10 },

  { num: 79, name: 'fsck -p /dev/sdb1',   summary: 'Auto-repair filesystem errors',
    detailed: 'Add `-p` to `fsck` to automatically repair any problems found. Checks for bad sectors, file allocation errors, and other issues. Reports filesystem version, sector size, volume size, and error status',
    command: 'fsck -p /dev/sdb1',          chapter: 10 },

  { num: 80, name: 'locate rsyslog',         summary: 'Find all rsyslog-related files',
    detailed: 'Use `locate rsyslog` to find every file referencing rsyslog — config files, init scripts, logrotate rules. The key file is `/etc/rsyslog.conf`',
    command: 'locate rsyslog',               chapter: 11 },

  { num: 81, name: 'cat /etc/rsyslog.conf',  summary: 'View the rsyslog configuration file',
    detailed: 'Open `/etc/rsyslog.conf` to see the logging daemon config. Navigate past the MODULES and GLOBAL DIRECTIVES sections to find the RULES section below line 50. Each rule uses the format: `facility.priority action`',
    command: 'cat /etc/rsyslog.conf',        chapter: 11 },

  { num: 82, name: 'cat /etc/logrotate.conf', summary: 'View the log rotation configuration',
    detailed: 'Open `/etc/logrotate.conf` to control how often logs are archived. The `weekly` keyword sets the time unit; `rotate 4` keeps 4 weeks of history. Change `rotate 4` to `rotate 52` for a year of forensic history',
    command: 'cat /etc/logrotate.conf',      chapter: 11 },

  { num: 83, name: 'locate /var/log/auth.log.*', summary: 'Find all rotated auth log files',
    detailed: 'Use `locate` with a wildcard to list all rotated auth logs (`auth.log.1` through `auth.log.4`). Logrotate renames them numerically — the oldest (`auth.log.4`) is deleted at the next rotation',
    command: 'locate /var/log/auth.log.*',   chapter: 11 },

  { num: 84, name: 'service rsyslog stop',   summary: 'Stop the rsyslog daemon (disable logging)',
    detailed: 'Use `service rsyslog stop` to disable all logging. No new log entries will be written until the daemon is restarted. Requires root. The syntax `service [name] start|stop|restart` applies to any Linux daemon',
    command: 'service rsyslog stop',         chapter: 11 },

  { num: 85, name: 'service rsyslog start',  summary: 'Start the rsyslog daemon (re-enable logging)',
    detailed: 'Use `service rsyslog start` to re-enable logging after disabling it. Good practice after covering your tracks — a stopped daemon is itself suspicious if noticed by a sysadmin',
    command: 'service rsyslog start',        chapter: 11 },

  { num: 86, name: 'service rsyslog restart', summary: 'Restart the rsyslog daemon',
    detailed: 'Use `service rsyslog restart` to stop and immediately restart the daemon — useful after editing `rsyslog.conf` to apply new logging rules without a full reboot',
    command: 'service rsyslog restart',      chapter: 11 },

  { num: 87, name: 'shred [file]',           summary: 'Overwrite a file to prevent recovery',
    detailed: 'Use `shred` on a file to overwrite it multiple times (default: 4 passes), making forensic recovery extremely difficult. Unlike `rm`, `shred` destroys the file\'s data pattern on disk',
    command: 'shred /var/log/auth.log',      chapter: 11 },

  { num: 88, name: 'shred -f -n 10 auth.log.*', summary: 'Shred all rotated auth logs 10 times',
    detailed: 'Use `shred -f -n 10 /var/log/auth.log.*` to shred all auth log rotations at once. `-f` forces a permission change if needed; `-n 10` overwrites 10 times instead of the default 4. The wildcard covers `auth.log.1` through `auth.log.4`',
    command: 'shred -f -n 10 /var/log/auth.log.*', chapter: 11 },

  { num: 89, name: 'shred -f -n 10 kern.log.*', summary: 'Shred all rotated kern log files',
    detailed: 'Repeat the shred command for kernel logs to remove evidence of kernel-level events. Combine with shredding `auth.log`, `syslog`, `daemon.log`, and `mail.log` for a thorough cover-up',
    command: 'shred -f -n 10 /var/log/kern.log.*', chapter: 11 },

  { num: 90, name: 'service apache2 start',       summary: 'Start the Apache web server',
    detailed: 'Use `service apache2 start` to start Apache. Once running, it serves its default page at `http://localhost/`. The default page source is at `/var/www/html/index.html`',
    command: 'service apache2 start',              chapter: 12 },

  { num: 91, name: 'cat /var/www/html/index.html', summary: 'View the Apache default page source',
    detailed: 'Use `cat /var/www/html/index.html` to see the HTML file Apache serves at `http://localhost/`. Edit or overwrite this file to customise your web server\'s content',
    command: 'cat /var/www/html/index.html',       chapter: 12 },

  { num: 92, name: 'service ssh start',           summary: 'Start the OpenSSH daemon',
    detailed: 'Use `service ssh start` to start OpenSSH — the encrypted replacement for insecure `telnet`. Once running, other systems on your LAN can connect via `ssh user@<ip>`',
    command: 'service ssh start',                  chapter: 12 },

  { num: 93, name: 'ssh pi@<ip>',                summary: 'Connect to a remote system via SSH',
    detailed: 'Use `ssh pi@192.168.1.101` to open an encrypted shell on the Raspberry Spy Pi. The default Raspbian password is `raspberry`. Your SSH session commands execute on the remote Pi',
    command: 'ssh pi@192.168.1.101',              chapter: 12 },

  { num: 94, name: 'raspistill -v -o',           summary: 'Take a remote spy photo on the Pi',
    detailed: 'Use `raspistill -v -o firstpicture.jpg` from your SSH session on the Pi. `-v` gives verbose output; `-o filename.jpg` sets the output filename. The Pi camera module saves a JPEG remotely',
    command: 'raspistill -v -o firstpicture.jpg', chapter: 12 },

  { num: 95, name: 'service mysql start',         summary: 'Start the MySQL database daemon',
    detailed: 'Use `service mysql start` to start MySQL. By default the root user has **no password** — a major security vulnerability. Fix this immediately after first login with `update user set password`',
    command: 'service mysql start',               chapter: 12 },

  { num: 96, name: 'mysql -u root -p',            summary: 'Open the MySQL monitor as root',
    detailed: 'Use `mysql -u root -p` and press ENTER at the password prompt (default is empty). You enter the MySQL monitor with a `mysql >` prompt. Commands must end with a semicolon. Use `exit` to leave',
    command: 'mysql -u root -p',                  chapter: 12 },

  { num: 97, name: 'show databases;',             summary: 'List all MySQL databases',
    detailed: 'Run `show databases;` at the `mysql >` prompt. MySQL ships with `information_schema`, `performance_schema`, and `mysql`. Use `use <dbname>;` to connect to one, then `show tables;` to explore',
    command: 'show databases;',                   chapter: 12 },

  { num: 98, name: 'service postgresql start',    summary: 'Start the PostgreSQL daemon',
    detailed: 'Use `service postgresql start` to start PostgreSQL — the default database backend for Metasploit. It stores Metasploit\'s modules and all scan/exploit results for easy retrieval',
    command: 'service postgresql start',          chapter: 12 },

  { num: 99, name: 'msfconsole',                 summary: 'Launch the Metasploit Framework',
    detailed: 'Run `msfconsole` to start the Metasploit console. At the `msf >` prompt run `msfdb init` to create the database, then `db_connect user:pass@127.0.0.1/dbname` and verify with `db_status`',
    command: 'msfconsole',                        chapter: 12 },

  { num: 100, name: 'traceroute google.com',    summary: 'Trace packet hops to google.com',
    detailed: 'Use `traceroute google.com` to see every router hop between you and the destination. The book shows 18 hops to google.com. Each row shows the hop number, router IP, and three round-trip times in ms. Results vary by location — packets do not always take the same route',
    command: 'traceroute google.com',             chapter: 13 },

  { num: 101, name: 'traceroute hackers-arise.com', summary: 'Trace route to hackers-arise.com',
    detailed: 'Use `traceroute hackers-arise.com` to observe a different hop path. Results differ by location and server — packets do not always take the same route on repeated tries',
    command: 'traceroute hackers-arise.com',      chapter: 13 },

  { num: 102, name: 'cat /etc/proxychains.conf', summary: 'View the proxychains config file',
    detailed: 'Use `cat /etc/proxychains.conf` to read the proxychains configuration. Key section is `[ProxyList]` at line 61. The default entry routes through Tor at `socks4 127.0.0.1:9050`. Add proxies in `Type IPaddress Port` format (e.g. `socks4 114.134.186.12 22020`)',
    command: 'cat /etc/proxychains.conf',         chapter: 13 },

  { num: 103, name: 'proxychains firefox',       summary: 'Route Firefox through a proxy chain',
    detailed: 'Use `proxychains firefox www.hackers-arise.com` to open Firefox through your configured proxy chain. Your traffic appears to come from the proxy IP, not your own. proxychains builds the chain automatically from `/etc/proxychains.conf`',
    command: 'proxychains firefox www.hackers-arise.com', chapter: 13 },

  { num: 104, name: 'proxychains nmap',          summary: 'Run an anonymous nmap scan',
    detailed: 'Use `proxychains nmap -sT -Pn 192.168.1.1` to route an nmap TCP connect scan through the proxy chain. `-Pn` skips host discovery (required through proxies). The scan result appears to originate from your proxy',
    command: 'proxychains nmap -sT -Pn 192.168.1.1', chapter: 13 },

  { num: 105, name: 'dynamic_chain',             summary: 'Enable dynamic proxy chaining',
    detailed: 'Edit `/etc/proxychains.conf` and uncomment `dynamic_chain` (line 10). This skips dead proxies automatically and continues with the next one. Comment out `strict_chain` — only one chain mode can be active at a time. Enables trouble-free anonymous hacking',
    command: 'sed -i s/#dynamic_chain/dynamic_chain/ /etc/proxychains.conf', chapter: 13 },

  { num: 106, name: 'random_chain',              summary: 'Enable random proxy chaining',
    detailed: 'Edit `/etc/proxychains.conf` and uncomment `random_chain`. proxychains randomly selects proxies from your list each time — makes traffic harder to trace. Set `chain_len = 3` to use three random proxies per connection. Increases anonymity but also increases latency',
    command: 'sed -i s/#random_chain/random_chain/ /etc/proxychains.conf', chapter: 13 },

  { num: 107, name: 'service tor start',         summary: 'Start the Tor daemon',
    detailed: 'Use `service tor start` to start the Tor daemon. Once running, proxychains will route traffic through Tor at `127.0.0.1:9050` by default. Tor encrypts your traffic and routes it through 7,000+ volunteer nodes worldwide — each hop only knows the previous hop',
    command: 'service tor start',                 chapter: 13 },

  { num: 108, name: 'openvpn --config',          summary: 'Connect to a VPN via OpenVPN',
    detailed: 'Use `openvpn --config client.ovpn` to connect to a VPN. All traffic is encrypted between you and the VPN server. Your IP is cloaked by the VPN\'s IP at the destination. Choose a no-log VPN to prevent your identity from being traced',
    command: 'openvpn --config client.ovpn',      chapter: 13 },

  { num: 109, name: 'ProtonMail (conceptual)',   summary: 'Send end-to-end encrypted email',
    detailed: 'ProtonMail provides end-to-end / browser-to-browser encryption. Even ProtonMail admins cannot read your email. Founded at CERN, Switzerland — governed by EU data protection law. Sign up free at proton.me. Send a test message to occupytheweb@protonmail.com',
    command: 'proxychains firefox proton.me',     chapter: 13 },

  { num: 110, name: 'iwlist wlan0 scan',    summary: 'Scan for all Wi-Fi APs in range',
    detailed: 'Use `iwlist wlan0 scan` to list every AP your wireless card can detect. Each entry shows the AP MAC address (BSSID), channel, frequency, signal quality, encryption status, and ESSID. You need BSSID + client MAC + channel before any Wi-Fi attack',
    command: 'iwlist wlan0 scan',           chapter: 14 },

  { num: 111, name: 'nmcli dev wifi',       summary: 'Rich AP listing via network manager',
    detailed: 'Use `nmcli dev wifi` to display all nearby APs with SSID, mode, channel, transfer rate, signal strength, and security protocol (WEP/WPA/WPA2). More readable than `iwlist`. The `*` marker shows the currently connected AP',
    command: 'nmcli dev wifi',              chapter: 14 },

  { num: 112, name: 'nmcli dev wifi connect', summary: 'Connect to a Wi-Fi AP from the CLI',
    detailed: 'Use `nmcli dev wifi connect <SSID> password <pass>` to authenticate and associate with a Wi-Fi AP. On success it prints the device name and connection UUID. After connecting, re-run `iwconfig` to verify the ESSID and frequency have updated',
    command: 'nmcli dev wifi connect Hackers-Arise password 12345678', chapter: 14 },

  { num: 113, name: 'airmon-ng start wlan0', summary: 'Put wireless card into monitor mode',
    detailed: 'Use `airmon-ng start wlan0` to enable monitor mode — the card can now capture ALL wireless traffic in range, not just traffic destined for your MAC. The interface is renamed `wlan0mon`. Monitor mode is equivalent to promiscuous mode on wired cards',
    command: 'airmon-ng start wlan0',       chapter: 14 },

  { num: 114, name: 'airodump-ng wlan0mon', summary: 'Capture AP and client data from the air',
    detailed: 'Use `airodump-ng wlan0mon` to display all APs and clients in range. Upper pane: BSSID · PWR · ENC · #Data · CH · ESSID. Lower pane: client stations and which AP they are associated with. You need BSSID + client MAC + channel from this output to proceed',
    command: 'airodump-ng wlan0mon',        chapter: 14 },

  { num: 115, name: 'airodump-ng targeted', summary: 'Targeted capture on a single channel',
    detailed: 'Use `airodump-ng -c <ch> --bssid <AP MAC> -w <file> wlan0mon` to lock onto one AP and one channel and write captured packets to a file. `-c` sets the channel, `--bssid` filters to one AP, `-w` sets the output filename. The `.cap` file is needed for aircrack-ng',
    command: 'airodump-ng -c 1 --bssid 01:01:AA:BB:CC:22 -w HackersArisePSK wlan0mon', chapter: 14 },

  { num: 116, name: 'aireplay-ng --deauth', summary: 'Force client reauthentication to capture handshake',
    detailed: 'Use `aireplay-ng --deauth 100 -a <AP MAC> -c <client MAC> wlan0mon` to send 100 deauthentication frames, kicking the client off the AP. When it reconnects the WPA2-PSK four-way handshake is captured by the running `airodump-ng` session. The hash appears in the upper-right corner of the airodump terminal',
    command: 'aireplay-ng --deauth 100 -a 01:01:AA:BB:CC:22 -c A0:A3:E2:44:7C:E5 wlan0mon', chapter: 14 },

  { num: 117, name: 'aircrack-ng -w',       summary: 'Crack WPA2-PSK hash with a wordlist',
    detailed: 'Use `aircrack-ng -w wordlist.dic -b <AP MAC> <capture.cap>` to attempt a dictionary attack on the captured WPA2-PSK handshake. `-w` specifies the wordlist, `-b` filters by AP BSSID. If the password exists in the wordlist it prints the KEY FOUND banner with the plaintext password',
    command: 'aircrack-ng -w wordlist.dic -b 01:01:AA:BB:CC:22 HackersArisePSK.cap', chapter: 14 },

  { num: 118, name: 'hciconfig',            summary: 'Check and enable the Bluetooth adapter',
    detailed: 'Use `hciconfig` to inspect your Bluetooth adapter (like `ifconfig` for BT). It shows the adapter name (`hci0`), MAC address, and status. Run `hciconfig hci0 up` to bring the adapter online — a successful command returns no output, just a new prompt',
    command: 'hciconfig hci0 up',           chapter: 14 },

  { num: 119, name: 'hcitool scan',         summary: 'Scan for discoverable Bluetooth devices',
    detailed: 'Use `hcitool scan` to find all Bluetooth devices currently in discoverable mode. Returns each device\'s MAC address and friendly name. For devices NOT in discovery mode, use `hcitool inq` (inquiry) which also returns the clock offset and class code to identify device type',
    command: 'hcitool scan',                chapter: 14 },

  { num: 120, name: 'uname -a',                    summary: 'Check the kernel version',
    detailed: 'Use `uname -a` to display full kernel information: distribution name, kernel build version, architecture (x86_64), SMP support (multi-core capable), and build date. This is the first step before installing or loading any kernel driver',
    command: 'uname -a',                            chapter: 15 },

  { num: 121, name: 'lsmod',                        summary: 'List all loaded kernel modules',
    detailed: 'Run `lsmod` to list every kernel module currently loaded. Output columns: Module (name), Size (bytes in memory), Used by (dependent modules). The `nfnetlink` module example shows it is used by both `nfnetlink_log` and `nfnetlink_queue`',
    command: 'lsmod',                               chapter: 15 },

  { num: 122, name: 'sysctl -w net.ipv4.ip_forward=1', summary: 'Enable packet forwarding for MITM',
    detailed: 'Use `sysctl -w net.ipv4.ip_forward=1` to enable IP packet forwarding at runtime — the key setting for a man-in-the-middle attack where you place your system between communicating hosts. The change is runtime only — lost on reboot. To persist, edit `/etc/sysctl.conf` and uncomment `#net.ipv4.ip_forward=1`',
    command: 'sysctl -w net.ipv4.ip_forward=1',    chapter: 15 },

  { num: 123, name: 'cat /etc/sysctl.conf',         summary: 'View the permanent kernel parameter config',
    detailed: 'Use `cat /etc/sysctl.conf` to inspect the permanent kernel tuning file. The key line is `#net.ipv4.ip_forward=1` — remove the `#` to make IP forwarding permanent. Also add `net.ipv4.icmp_echo_ignore_all=1` to hide your system from ping sweeps (OS hardening), then run `sysctl -p` to reload',
    command: 'cat /etc/sysctl.conf',               chapter: 15 },

  { num: 124, name: 'modinfo bluetooth',            summary: 'Inspect a kernel module in detail',
    detailed: 'Use `modinfo <module>` to retrieve detailed information about any kernel module: filename path, alias, license, version, description, author, source version, dependencies (`rfkill`, `crc16`), kernel vermagic string, and module parameters. Dependencies must be installed for the module to function',
    command: 'modinfo bluetooth',                   chapter: 15 },

  { num: 125, name: 'crontab -e',                            summary: 'Open crontab editor and schedule a job',
    detailed: 'Run `crontab -e` to open the crontab file in an editor. Add a line in the format `M H DOM MON DOW USER COMMAND`. To schedule `MySQLscanner.sh` every Wednesday at 3 PM: `00 15 * * 3 user /usr/share/MySQLscanner.sh`. Fields: minute=0, hour=15, DOM=any, MON=any, DOW=3 (Wednesday)',
    command: 'crontab -e',                                   chapter: 16 },

  { num: 126, name: 'crontab (10th, Apr/Jun/Aug)',           summary: 'Schedule job for specific days and months',
    detailed: 'To run only on the 10th day of April, June, and August: `00 0 10 4,6,8 * user /usr/share/MySQLscanner.sh`. Use commas to list multiple non-contiguous months. DOM=10, MON=4,6,8 (Apr, Jun, Aug), DOW=* (any day of week)',
    command: 'cat /etc/crontab',                             chapter: 16 },

  { num: 127, name: 'crontab (Tue–Thu 10 AM)',               summary: 'Schedule job across a range of weekdays',
    detailed: 'To run Tuesday through Thursday at 10 AM: `00 10 * * 2-4 user /usr/share/MySQLscanner.sh`. Use a dash to define a range for DOW. DOW=2 (Tuesday) through DOW=4 (Thursday). Equivalent to `2,3,4`',
    command: 'crontab -e',                                   chapter: 16 },

  { num: 128, name: '@noon shortcut',                        summary: 'Use crontab shortcuts instead of time fields',
    detailed: 'Instead of `00 12 * * *`, use the shortcut `@noon user /usr/share/MySQLscanner.sh`. Other shortcuts: `@yearly`, `@monthly`, `@weekly`, `@daily`, `@midnight`, `@reboot`. Shortcuts replace the entire 5-field time spec',
    command: 'crontab -e',                                   chapter: 16 },

  { num: 129, name: 'update-rc.d postgresql defaults',       summary: 'Add PostgreSQL to startup via rc.d',
    detailed: 'Run `update-rc.d postgresql defaults` to add PostgreSQL to the rc.d startup scripts. After the next reboot, PostgreSQL starts automatically — so Metasploit has its database ready. Verify with `ps aux | grep postgresql`',
    command: 'update-rc.d postgresql defaults',              chapter: 16 },

  { num: 130, name: 'apt-get install rcconf',                summary: 'Install GUI startup manager and use it',
    detailed: 'Run `apt-get install rcconf` to install the GUI startup service manager. Then run `rcconf` to open it. Scroll to PostgreSQL or MySQL, press spacebar to select, press TAB to highlight OK, press ENTER. Services selected here start automatically at every bootup',
    command: 'rcconf',                                       chapter: 16 },

  { num: 131, name: './hackers-arise_greetings.py',         summary: 'Build and run a Python greeting script with variables',
    detailed: 'Create `hackers-arise_greetings.py` with `#!/usr/bin/python3`, a string variable `name="OccupyTheWeb"`, and a `print()` concatenation. Run `chmod 755 hackers-arise_greetings.py` then `./hackers-arise_greetings.py`. Output: Greetings to OccupyTheWeb from Hackers-Arise.',
    command: './hackers-arise_greetings.py',                chapter: 17 },

  { num: 132, name: './HackersAriseSSHBannerGrab.py (port 21)', summary: 'Build SSH banner grabber then edit for port 21',
    detailed: 'Build `HackersAriseSSHBannerGrab.py` using `import socket`, `socket.socket()`, `s.connect((ip, 22))`, `s.recv(1024)`, `print(answer)`. Chmod 755 and run it. Then edit to connect to port 21 (FTP) instead of 22 (SSH) to grab the FTP banner.',
    command: './HackersAriseSSHBannerGrab.py',             chapter: 17 },

  { num: 133, name: './HackersAriseSSHBannerGrab.py --prompt', summary: 'Edit banner grabber to prompt user for IP',
    detailed: 'Rather than hardcoding `192.168.1.101`, edit the script to use `ip = input("Target IP: ")` and pass `ip` to `s.connect((ip, 22))`. This makes the tool interactive and reusable across targets.',
    command: './HackersAriseSSHBannerGrab.py',             chapter: 17 },

  { num: 134, name: './tcp_server.py (prompt for port)',    summary: 'Edit TCP listener to prompt user for port',
    detailed: 'Build `tcp_server.py` using `socket.AF_INET`, `socket.SOCK_STREAM`, `s.bind()`, `s.listen(1)`, `s.accept()`, and a `while 1:` loop. Then edit to replace hardcoded `TCP_PORT = 6996` with `TCP_PORT = int(input("Port to listen on: "))` — makes the listener flexible.',
    command: './tcp_server.py',                             chapter: 17 },

  { num: 135, name: './ftpcracker.py (wordlist for user)',  summary: 'Build FTP cracker then add wordlist for username',
    detailed: 'Build `ftpcracker.py` with `import ftplib`, nested `try/except`, `open(Passwordlist)`, `ftp.login(user, word)`, `strip()` to clean newlines. Then edit to replace `user = input(...)` with a second `open()` loop over a user wordlist — tries all user+password combos automatically.',
    command: './ftpcracker.py',                             chapter: 17 }
];

const REFERENCE_DATA = {
  'Navigation': [
    { cmd: 'pwd',              desc: 'where am I' },
    { cmd: 'whoami',           desc: 'current user' },
    { cmd: 'cd [path]',        desc: 'change dir' },
    { cmd: 'ls [-la] [path]',  desc: 'list files' }
  ],
  'Text Manipulation': [
    { cmd: 'cat [f]',              desc: 'stream entire file' },
    { cmd: 'head [-N] [f]',        desc: 'first N lines (default 10)' },
    { cmd: 'tail [-N] [f]',        desc: 'last N lines (default 10)' },
    { cmd: 'tail -n+N [f]',        desc: 'output starting at line N' },
    { cmd: 'nl [f]',               desc: 'display file with line numbers' },
    { cmd: 'more [f]',             desc: 'page view: ENTER scroll, q quit' },
    { cmd: 'less [f]',             desc: 'page + /term search, n next match' },
    { cmd: 'grep [pat] [f]',       desc: 'filter lines matching pattern' },
    { cmd: 'cmd | grep [pat]',     desc: 'pipe output into grep' },
    { cmd: 'sed s/old/new/g [f]',  desc: 'replace all occurrences globally' },
    { cmd: 'sed s/old/new/ [f]',   desc: 'replace first occurrence only' },
    { cmd: 'sed s/old/new/N [f]',  desc: 'replace Nth occurrence' }
  ],
  'Finding': [
    { cmd: 'locate [kw]',                desc: 'search all' },
    { cmd: 'whereis [cmd]',              desc: 'find binary' },
    { cmd: 'which [cmd]',                desc: 'in PATH' },
    { cmd: 'find [dir] -type f -name [n]',desc: 'recursive search' },
    { cmd: 'cmd | grep [pat]',           desc: 'filter output' }
  ],
  'Files & Dirs': [
    { cmd: 'cat [f]',        desc: 'read file' },
    { cmd: 'cat > [f]',      desc: 'create (Ctrl+D)' },
    { cmd: 'cat >> [f]',     desc: 'append' },
    { cmd: 'echo "x" > [f]', desc: 'redirect' },
    { cmd: 'touch [f]',      desc: 'create empty' },
    { cmd: 'mkdir [d]',      desc: 'make dir' },
    { cmd: 'cp [src] [dst]', desc: 'copy' },
    { cmd: 'mv [src] [dst]', desc: 'move/rename' },
    { cmd: 'rm [-r] [f]',    desc: 'remove' },
    { cmd: 'rmdir [d]',      desc: 'remove empty dir' }
  ],
  'Help': [
    { cmd: 'man [cmd]',   desc: 'manual page' },
    { cmd: '[cmd] --help',desc: 'quick help' },
    { cmd: 'help',        desc: 'list all commands' },
    { cmd: 'clear',       desc: 'clear screen (Ctrl+L)' }
  ],
  'Networking': [
    { cmd: 'ifconfig',                     desc: 'view network interfaces' },
    { cmd: 'ifconfig [int] [ip]',          desc: 'change IP address' },
    { cmd: 'ifconfig [int] netmask [m]',   desc: 'change netmask' },
    { cmd: 'ifconfig [int] hw ether [mac]',desc: 'spoof MAC address' },
    { cmd: 'iwconfig',                     desc: 'wireless device info' },
    { cmd: 'dhclient [int]',               desc: 'request DHCP IP' }
  ],
  'DNS & Hosts': [
    { cmd: 'dig [domain]',                        desc: 'DNS query' },
    { cmd: 'dig [domain] ns',                     desc: 'find nameserver' },
    { cmd: 'dig [domain] mx',                     desc: 'find mail server' },
    { cmd: 'cat /etc/resolv.conf',                desc: 'view DNS servers' },
    { cmd: 'cat /etc/hosts',                      desc: 'view IP-domain map' },
    { cmd: 'echo "nameserver [ip]" > /etc/resolv.conf', desc: 'set DNS' }
  ],
  'Permissions': [
    { cmd: 'ls -l [path]',              desc: 'show permissions (rwx triplets)' },
    { cmd: 'chmod [octal] [file]',      desc: 'set perms: r=4 w=2 x=1 (e.g. 774)' },
    { cmd: 'chmod u+x [file]',          desc: 'UGO: add exec for user' },
    { cmd: 'chmod u-w [file]',          desc: 'UGO: remove write from user' },
    { cmd: 'chmod g+rw [file]',         desc: 'UGO: add read+write to group' },
    { cmd: 'chown [user] [file]',       desc: 'change file owner' },
    { cmd: 'chgrp [group] [file]',      desc: 'change group ownership' },
    { cmd: 'umask',                     desc: 'show default permission mask' },
    { cmd: 'umask 022',                 desc: 'set mask → files 644, dirs 755' },
    { cmd: 'chmod 4644 [file]',         desc: 'set SUID bit (run as owner)' },
    { cmd: 'chmod 2644 [file]',         desc: 'set SGID bit (run as group)' },
    { cmd: 'find / -user root -perm -4000', desc: 'find SUID files (privesc recon)' },
    { cmd: 'find / -user root -perm -2000', desc: 'find SGID files' }
  ],
  'Package Management': [
    { cmd: 'apt-cache search [kw]',    desc: 'search repository for available packages' },
    { cmd: 'apt-get install [pkg]',    desc: 'download and install package + dependencies' },
    { cmd: 'apt-get remove [pkg]',     desc: 'uninstall package (keeps config files)' },
    { cmd: 'apt-get purge [pkg]',      desc: 'remove package AND config files (full wipe)' },
    { cmd: 'apt-get update',           desc: 'refresh local package index from repos (no upgrade)' },
    { cmd: 'apt-get upgrade',          desc: 'upgrade all packages to latest repo versions' },
    { cmd: 'cat /etc/apt/sources.list',desc: 'view configured software repositories' },
    { cmd: 'apt-get install synaptic', desc: 'install Synaptic GUI package manager' },
    { cmd: 'git clone [URL]',          desc: 'download GitHub repository to local system' },
    { cmd: 'ls -l',                    desc: 'verify cloned repo directory was created' }
  ],
  'Environment Variables': [
    { cmd: 'env',                           desc: 'view default environment variables (uppercase, system-wide)' },
    { cmd: 'set | more',                    desc: 'view ALL variables incl. shell & user-defined, page by page' },
    { cmd: 'set | grep [VAR]',              desc: 'filter variables list for a specific variable name' },
    { cmd: 'echo $VARNAME',                 desc: 'print the value of any variable ($ prefix required)' },
    { cmd: 'VARNAME=value',                 desc: 'set/change variable for current session only' },
    { cmd: 'export VARNAME',                desc: 'make variable change permanent across all environments' },
    { cmd: 'unset VARNAME',                 desc: 'delete a variable and its value entirely' },
    { cmd: 'echo $HISTSIZE',                desc: 'view max commands stored in history (default 1000)' },
    { cmd: 'HISTSIZE=0',                    desc: 'disable command history storage (stealth mode)' },
    { cmd: 'PS1="prompt"',                  desc: 'customise shell prompt (\\u=user \\h=host \\w=dir)' },
    { cmd: 'export PS1',                    desc: 'persist custom prompt to all future sessions' },
    { cmd: 'echo $PATH',                    desc: 'view directories shell searches for commands (colon-separated)' },
    { cmd: 'PATH=$PATH:/dir',               desc: 'APPEND directory to PATH (never assign directly — breaks cmds)' },
    { cmd: 'MYVAR="string"',                desc: 'create a user-defined variable' },
    { cmd: 'echo $VARNAME > ~/backup.txt',  desc: 'save variable value to file before modifying' }
  ],
  'Process Management': [
    { cmd: 'ps',                    desc: 'list processes for current user' },
    { cmd: 'ps aux',                desc: 'show all processes (all users, no `-` prefix)' },
    { cmd: 'ps aux | grep [name]',  desc: 'filter process by name' },
    { cmd: 'top',                   desc: 'live monitor, ordered by resources, Q to quit' },
    { cmd: 'nice -n [val] [cmd]',   desc: 'start with priority (-20 to +19, default 0)' },
    { cmd: 'renice [val] [PID]',    desc: 'change running process priority (absolute)' },
    { cmd: 'kill -15 [PID]',        desc: 'SIGTERM (graceful termination)' },
    { cmd: 'kill -9 [PID]',         desc: 'SIGKILL (force kill, no graceful exit)' },
    { cmd: 'killall -9 [name]',     desc: 'kill all by name instead of PID' },
    { cmd: '[cmd] &',               desc: 'run in background (free terminal)' },
    { cmd: 'fg [PID]',              desc: 'bring background process to foreground' },
    { cmd: 'at [time]',             desc: 'schedule job to run once (interactive at> prompt)' },
    { cmd: 'at 7:20pm',             desc: 'schedule for 7:20 PM today' },
    { cmd: 'at tomorrow',           desc: 'schedule for tomorrow' },
    { cmd: 'at now + 20 minutes',   desc: 'schedule for 20 minutes from now' }
  ],
  'Bash Scripting': [
    { cmd: '#! /bin/bash',                    desc: 'shebang — must be first line, declares bash interpreter' },
    { cmd: '# comment text',                  desc: 'comment — ignored by interpreter, human-readable notes' },
    { cmd: 'echo "message"',                  desc: 'print text to screen (requires double quotes)' },
    { cmd: 'read varname',                    desc: 'capture keyboard input and store in variable' },
    { cmd: '$varname',                        desc: 'access the value stored in a variable ($ prefix)' },
    { cmd: 'chmod 755 scriptname',            desc: 'grant execute permission (required before ./script)' },
    { cmd: './scriptname',                    desc: 'execute script from current directory' },
    { cmd: 'nmap -sT [ip] -p [port]',         desc: 'TCP connect scan — most reliable nmap scan type' },
    { cmd: '>/dev/null',                      desc: 'suppress stdout — send output to nowhere (stealth)' },
    { cmd: '-oG filename',                    desc: 'nmap grep-able output format — pipe-friendly' },
    { cmd: 'cat file | grep open',            desc: 'filter nmap output for lines with open ports only' },
    { cmd: 'nmap ... -p $port',               desc: 'use variable for port — dynamic script execution' },
    { cmd: 'nmap ... $FirstIP-$LastOctetIP',  desc: 'variable-driven IP range scanning' }
  ],
  'Compression & Archiving': [
    { cmd: 'tar -cvf [archive] [files]', desc: 'create tarball from files (c=create v=verbose f=file)' },
    { cmd: 'tar -tvf [archive]',         desc: 'list tarball contents without extracting' },
    { cmd: 'tar -xvf [archive]',         desc: 'extract tarball (verbose) — overwrites existing files' },
    { cmd: 'tar -xf [archive]',          desc: 'extract silently — no output' },
    { cmd: 'gzip [file]',                desc: 'compress → .tar.gz — most common, moderate ratio' },
    { cmd: 'gunzip [file]',              desc: 'decompress .tar.gz (also handles .Z)' },
    { cmd: 'bzip2 [file]',               desc: 'compress → .tar.bz2 — best ratio, slowest' },
    { cmd: 'bunzip2 [file]',             desc: 'decompress .tar.bz2' },
    { cmd: 'compress [file]',            desc: 'compress → .tar.Z — fastest, largest result' },
    { cmd: 'uncompress [file]',          desc: 'decompress .tar.Z' },
    { cmd: 'dd if=[src] of=[dst]',       desc: 'bit-by-bit physical copy — includes deleted files' },
    { cmd: 'dd if=[src] of=[dst] bs=4096 conv=noerror', desc: '4KB blocks, continue on errors — forensic standard' }
  ],
  'Filesystem & Storage Devices': [
    { cmd: 'ls -l /dev',                    desc: 'list all device files — c=character device, b=block device' },
    { cmd: 'fdisk -l',                      desc: 'list all partitions on all drives (requires root)' },
    { cmd: 'lsblk',                         desc: 'tree view of block devices + partitions + mount points (no root needed)' },
    { cmd: 'mount /dev/[dev] /mnt',         desc: 'mount internal hard drive at /mnt' },
    { cmd: 'mount /dev/[dev] /media',       desc: 'mount external USB device at /media' },
    { cmd: 'umount /dev/[dev]',             desc: 'unmount device — no "n" in umount — device must not be busy' },
    { cmd: 'cat /etc/fstab',               desc: 'view filesystem table — read at bootup, defines persistent mounts' },
    { cmd: 'df',                            desc: 'show disk space used/free on all mounted filesystems (1KB blocks)' },
    { cmd: 'fsck /dev/[dev]',              desc: 'check filesystem for errors — unmount device first' },
    { cmd: 'fsck -p /dev/[dev]',           desc: 'auto-repair filesystem errors — checks bad sectors, allocation' }
  ],
  'Logging System': [
    { cmd: 'locate rsyslog',                    desc: 'find all rsyslog-related files on the system' },
    { cmd: 'cat /etc/rsyslog.conf',             desc: 'view rsyslog config — rules section below line 50' },
    { cmd: 'cat /etc/logrotate.conf',           desc: 'view log rotation config — weekly/rotate N/create/compress' },
    { cmd: 'locate /var/log/[file].*',          desc: 'find all rotated variants of a log file' },
    { cmd: 'service rsyslog stop',              desc: 'disable all logging — no entries written until restarted' },
    { cmd: 'service rsyslog start',             desc: 're-enable the logging daemon' },
    { cmd: 'service rsyslog restart',           desc: 'restart daemon — apply config changes without reboot' },
    { cmd: 'shred [file]',                      desc: 'overwrite file 4 times (default) — makes recovery very hard' },
    { cmd: 'shred -f -n [N] [file]',           desc: '-f=force permission change, -n=number of overwrite passes' },
    { cmd: 'shred -f -n 10 /var/log/auth.log.*', desc: 'shred all rotated auth logs 10 times with wildcard' }
  ],
  'Services (Apache / SSH / MySQL / PostgreSQL)': [
    { cmd: 'service apache2 start',              desc: 'start the Apache web server (HTTP daemon)' },
    { cmd: 'service apache2 stop|restart',       desc: 'stop or restart Apache — restart required after config changes' },
    { cmd: 'cat /var/www/html/index.html',       desc: 'view/edit the default Apache web page source' },
    { cmd: 'service ssh start',                  desc: 'start OpenSSH — encrypted replacement for telnet' },
    { cmd: 'ssh user@<ip>',                      desc: 'open encrypted shell on a remote system' },
    { cmd: 'raspistill -v -o file.jpg',          desc: 'take a still photo via Raspberry Pi camera (-v verbose, -o output file)' },
    { cmd: 'service mysql start',                desc: 'start MySQL — root password is empty by default' },
    { cmd: 'mysql -u root -p',                   desc: 'open MySQL monitor as root (ENTER for blank password)' },
    { cmd: 'show databases;',                    desc: 'list all databases on this MySQL instance' },
    { cmd: 'use <dbname>;',                      desc: 'connect to a specific database' },
    { cmd: 'show tables;',                       desc: 'list all tables in the current database' },
    { cmd: 'describe <table>;',                  desc: 'show column names, types, and keys of a table' },
    { cmd: 'SELECT * FROM <table>;',             desc: 'dump all data from a table — the hacker\'s golden fleece' },
    { cmd: 'update user set password=PASSWORD("x") where user="root";', desc: 'set MySQL root password' },
    { cmd: 'mysql -u root -p <ip>',              desc: 'connect to a remote MySQL database' },
    { cmd: 'service postgresql start',           desc: 'start PostgreSQL — default backend for Metasploit' },
    { cmd: 'msfconsole',                         desc: 'launch Metasploit Framework console (msf> prompt)' },
    { cmd: 'msfdb init',                         desc: 'initialise the Metasploit PostgreSQL database' },
    { cmd: 'db_connect user:pass@127.0.0.1/db', desc: 'connect msfconsole to PostgreSQL database' },
    { cmd: 'db_status',                          desc: 'verify PostgreSQL connection: [*] postgresql connected to msf' }
  ],
  'Anonymity & Privacy (Ch 13)': [
    { cmd: 'traceroute <domain>',                    desc: 'trace packet hops to destination — shows each router IP and latency' },
    { cmd: 'traceroute google.com',                  desc: 'typically 15–30 hops; book shows 18 hops — results vary by location' },
    { cmd: 'proxychains <cmd> <args>',               desc: 'run any command through your configured proxy chain' },
    { cmd: 'proxychains firefox <url>',              desc: 'route browser through proxy — traffic appears from proxy IP' },
    { cmd: 'proxychains nmap -sT -Pn <ip>',          desc: 'anonymous nmap scan — use -Pn (no ping) through proxies' },
    { cmd: 'cat /etc/proxychains.conf',              desc: 'view proxy config — [ProxyList] section at line 61' },
    { cmd: 'Type IPaddress Port',                    desc: 'format for adding a proxy to proxychains.conf (e.g. socks4 114.134.186.12 22020)' },
    { cmd: 'dynamic_chain',                          desc: 'uncomment in proxychains.conf — skips dead proxies automatically' },
    { cmd: 'strict_chain',                           desc: 'all proxies must be online — request fails if any proxy is down' },
    { cmd: 'random_chain + chain_len = N',           desc: 'randomly selects N proxies per connection — harder to trace, higher latency' },
    { cmd: 'service tor start',                      desc: 'start the Tor daemon — default proxychains route is 127.0.0.1:9050' },
    { cmd: 'openvpn --config client.ovpn',           desc: 'connect to VPN — encrypts all traffic, cloaks IP at destination' },
    { cmd: 'proxychains firefox proton.me',          desc: 'access ProtonMail anonymously — end-to-end encrypted email' }
  ],
  'Wireless Networks (Ch 14)': [
    { cmd: 'iwconfig',                                    desc: 'wireless interfaces only — mode, ESSID, Tx-Power, association status' },
    { cmd: 'iwlist wlan0 scan',                           desc: 'all APs in range — BSSID · channel · frequency · quality · ESSID' },
    { cmd: 'nmcli dev wifi',                              desc: 'richer AP listing — SSID · mode · channel · rate · signal · security' },
    { cmd: 'nmcli dev wifi connect <SSID> password <p>',  desc: 'connect to AP from command line' },
    { cmd: 'airmon-ng start wlan0',                       desc: 'enable monitor mode — renames interface to wlan0mon' },
    { cmd: 'airmon-ng stop wlan0mon',                     desc: 'disable monitor mode — restore managed mode' },
    { cmd: 'airodump-ng wlan0mon',                        desc: 'capture all APs + clients — upper=APs lower=clients' },
    { cmd: 'airodump-ng -c <ch> --bssid <MAC> -w <f> wlan0mon', desc: 'targeted channel capture — writes .cap file for aircrack-ng' },
    { cmd: 'aireplay-ng --deauth 100 -a <AP> -c <client> wlan0mon', desc: 'send deauth frames — forces reauthentication and captures WPA2 handshake' },
    { cmd: 'aircrack-ng -w wordlist.dic -b <AP MAC> <file.cap>', desc: 'crack WPA2-PSK handshake with wordlist dictionary attack' },
    { cmd: 'hciconfig',                                   desc: 'Bluetooth adapter info — MAC, status (like ifconfig for BT)' },
    { cmd: 'hciconfig hci0 up',                           desc: 'bring up Bluetooth adapter — no output = success' },
    { cmd: 'hcitool scan',                                desc: 'find discoverable BT devices — returns MAC + device name' },
    { cmd: 'hcitool inq',                                 desc: 'inquiry — returns MAC + clock offset + class (device type code)' },
    { cmd: 'sdptool browse <MAC>',                        desc: 'scan BT device services — device need NOT be in discovery mode' },
    { cmd: 'l2ping <MAC> -c 4',                           desc: 'ping BT device to confirm active and in range' }
  ],
  'Kernel & LKMs (Ch 15)': [
    { cmd: 'uname -a',                              desc: 'full kernel info — distro · build · architecture · SMP · build date' },
    { cmd: 'cat /proc/version',                     desc: 'same kernel info from the version file in /proc' },
    { cmd: 'sysctl -a | less',                      desc: 'view all tunable kernel parameters — hundreds of lines' },
    { cmd: 'sysctl -a | less | grep ipv4',          desc: 'filter kernel parameters for IPv4 settings' },
    { cmd: 'sysctl -w net.ipv4.ip_forward=1',       desc: 'enable packet forwarding at runtime (MITM) — lost on reboot' },
    { cmd: 'sysctl -w net.ipv4.ip_forward=0',       desc: 'disable packet forwarding at runtime' },
    { cmd: 'sysctl -p',                             desc: 'reload /etc/sysctl.conf — apply permanent changes without reboot' },
    { cmd: 'cat /etc/sysctl.conf',                  desc: 'view/edit permanent kernel tuning config — uncomment ip_forward to persist' },
    { cmd: 'lsmod',                                 desc: 'list all loaded kernel modules — name · size · used-by dependencies' },
    { cmd: 'modinfo <module>',                      desc: 'detailed module info — filename · version · dependencies · vermagic · parameters' },
    { cmd: 'insmod <module>',                       desc: 'insert module — ignores dependencies (risky, may leave kernel unstable)' },
    { cmd: 'rmmod <module>',                        desc: 'remove module — ignores dependencies (risky)' },
    { cmd: 'modprobe -a <module>',                  desc: 'add module — preferred: resolves dependencies automatically' },
    { cmd: 'modprobe -r <module>',                  desc: 'remove module — preferred: handles dependencies and removal procedures' },
    { cmd: 'dmesg | grep video',                    desc: 'check kernel message buffer for driver/module load errors' }
  ],
  'Job Scheduling (Ch 16)': [
    { cmd: 'cat /etc/crontab',                           desc: 'view the system crontab — 7 fields: M H DOM MON DOW USER COMMAND' },
    { cmd: 'crontab -e',                                 desc: 'open user crontab in editor — add/edit scheduled jobs' },
    { cmd: 'crontab -l',                                 desc: 'list all cron jobs for current user' },
    { cmd: 'crontab -r',                                 desc: 'remove (delete) the user crontab entirely' },
    { cmd: 'leafpad /etc/crontab',                       desc: 'open system crontab in GUI text editor' },
    { cmd: '00 15 * * 3 user /path/script.sh',           desc: 'every Wednesday at 3 PM (DOW: 0=Sun, 1=Mon … 6=Sat)' },
    { cmd: '00 2 * * 0 user /path/script.sh',            desc: 'every Sunday at 2 AM' },
    { cmd: '00 2 15,30 * * user /path/script.sh',        desc: '15th and 30th of every month at 2 AM' },
    { cmd: '00 23 * * 1-5 user /path/script.sh',         desc: 'weeknights at 11 PM (Monday–Friday)' },
    { cmd: '00 2 * 6-8 0,6 user /path/script.sh',        desc: 'summer weekends at 2 AM (June–August, Sat+Sun)' },
    { cmd: '@yearly / @monthly / @weekly',               desc: 'crontab shortcuts — replace the 5 time fields entirely' },
    { cmd: '@daily / @midnight / @noon / @reboot',       desc: 'more crontab shortcuts — @reboot runs at every boot' },
    { cmd: 'update-rc.d <service> defaults',             desc: 'add service to startup — runs at next reboot automatically' },
    { cmd: 'update-rc.d <service> remove',               desc: 'remove service from startup scripts' },
    { cmd: 'update-rc.d postgresql defaults',            desc: 'auto-start PostgreSQL at boot — required before Metasploit' },
    { cmd: 'apt-get install rcconf',                     desc: 'install GUI startup manager for rc.d services' },
    { cmd: 'rcconf',                                     desc: 'launch GUI — spacebar select · TAB + ENTER confirm' }
  ],
  'Python Scripting (Ch 17)': [
    { cmd: 'apt-get install python3-pip',                desc: 'install pip3 — Python 3 package manager for PyPI modules' },
    { cmd: 'pip3 install <package>',                     desc: 'download and install a Python package from PyPI' },
    { cmd: 'pip3 show <package>',                        desc: 'display installed package info — version, location, dependencies' },
    { cmd: 'wget <url>',                                 desc: 'download a file from the web — use for third-party module tarballs' },
    { cmd: 'python setup.py install',                    desc: 'install an unpacked Python package from source directory' },
    { cmd: '#!/usr/bin/python3',                         desc: 'shebang line — tells OS to use the Python 3 interpreter' },
    { cmd: 'chmod 755 script.py',                        desc: 'grant execute permission before running a Python script' },
    { cmd: './script.py',                                desc: 'execute Python script from current directory' },
    { cmd: 'import socket',                              desc: 'import socket module for network connections (TCP/UDP/raw)' },
    { cmd: 'import ftplib',                              desc: 'import ftplib module for FTP protocol interactions' },
    { cmd: 'import nmap',                                desc: 'import python-nmap module for port scanning from Python' },
    { cmd: 'socket.socket()',                            desc: 'create a socket object — required before any network operation' },
    { cmd: 's.connect((ip, port))',                      desc: 'connect socket to IP and port — used in banner grabbing' },
    { cmd: 's.recv(1024)',                               desc: 'receive up to 1024 bytes from the socket — reads banners/data' },
    { cmd: 's.bind((ip, port))',                         desc: 'bind socket to a local IP and port — used for TCP listener' },
    { cmd: 's.listen(1) / s.accept()',                   desc: 'listen for incoming connections, accept returns (conn, addr)' },
    { cmd: 'try: ... except:',                           desc: 'exception handling — try a block; on error jump to except' },
    { cmd: 'for x in list:',                             desc: 'iterate over all items in a list, dict, or string' },
    { cmd: 'while 1: / while condition:',                desc: 'loop while true / loop while condition is met' },
    { cmd: 'if x == y: ... else:',                       desc: 'conditional branching — run different code blocks based on condition' },
    { cmd: 'word.strip()',                               desc: 'remove leading/trailing whitespace and newlines — critical in crackers' },
    { cmd: 'name = input("prompt: ")',                   desc: 'prompt user for input and store in variable' },
    { cmd: 'open(filepath, "r")',                        desc: 'open a file for reading — use in with block for auto-close' },
    { cmd: 'print("text" + variable)',                   desc: 'output to terminal — concatenate strings with +' }
  ]
};

/* ── VIRTUAL FILESYSTEM ──────────────────────────────────────────────── */
const FS = {
  '/root': { type: 'dir', children: {
    'Desktop':   { type: 'dir', children: {} },
    'Documents': { type: 'dir', children: { 'notes.txt': { type: 'file', content: 'Chapter 1 Notes\nBasic Linux Commands' } } },
    'Downloads': { type: 'dir', children: { 'script.sh': { type: 'file', content: '#!/bin/bash\necho "Hello World"' } } },
    '.bashrc':   { type: 'file', content: 'export PS1="root@kali:~# "' },
    '.profile':  { type: 'file', content: 'export PATH=/usr/bin:/bin:/usr/sbin:/sbin' },
    'example.txt': { type: 'file', content: 'Sample file for exploration' },
    'hackers-arise_greetings.py': { type: 'file', content: '#!/usr/bin/python3\nname="OccupyTheWeb"\nprint("Greetings to " + name + " from Hackers-Arise. The Best Place to Learn Hacking!")' },
    'secondpythonscript.py':      { type: 'file', content: '#!/usr/bin/python3\nHackersAriseStringVariable = "Hackers-Arise Is the Best Place to Learn Hacking"\nHackersAriseIntegerVariable = 12\nHackersAriseFloatingPointVariable = 3.1415\nHackersAriseList = [1,2,3,4,5,6]\nHackersAriseDictionary = {"name" : "OccupyTheWeb", "value" : 27}\nprint(HackersAriseStringVariable)\nprint(HackersAriseIntegerVariable)\nprint(HackersAriseFloatingPointVariable)\nprint(HackersAriseList[3])' },
    'HackersAriseSSHBannerGrab.py': { type: 'file', content: '#!/usr/bin/python3\nimport socket\ns = socket.socket()\ns.connect(("192.168.1.101", 22))\nanswer = s.recv(1024)\nprint(answer)\ns.close' },
    'HackersArisePortBannerGrab.py': { type: 'file', content: '#!/usr/bin/python3\nimport socket\nPorts = [21, 22, 25, 3306]\nfor i in range(0, 4):\n    s = socket.socket()\n    Port = Ports[i]\n    print("This Is the Banner for the Port")\n    print(Port)\n    s.connect(("192.168.1.101", Port))\n    answer = s.recv(1024)\n    print(answer)\n    s.close()' },
    'tcp_server.py':               { type: 'file', content: '#!/usr/bin/python3\nimport socket\nTCP_IP = "192.168.181.190"\nTCP_PORT = 6996\nBUFFER_SIZE = 100\ns = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\ns.bind((TCP_IP, TCP_PORT))\ns.listen(1)\nconn, addr = s.accept()\nprint("Connection address: ", addr)\nwhile 1:\n    data = conn.recv(BUFFER_SIZE)\n    if not data: break\n    print("Received data: ", data)\n    conn.send(data)\nconn.close' },
    'ftpcracker.py':               { type: 'file', content: '#!/usr/bin/python3\nimport ftplib\nserver = input("FTP Server: ")\nuser = input("username: ")\nPasswordlist = input("Path to Password List > ")\ntry:\n    with open(Passwordlist, "r") as pw:\n        for word in pw:\n            word = word.strip("\\r").strip("\\n")\n            try:\n                ftp = ftplib.FTP(server)\n                ftp.login(user, word)\n                print("Success! The password is " + word)\n            except:\n                print("still trying...")\nexcept:\n    print("Wordlist error")' }
  }},
  '/': { type: 'dir', children: {
    'bin':  { type: 'dir', children: { 'bash': { type: 'file' }, 'ls': { type: 'file' }, 'cat': { type: 'file' } } },
    'home': { type: 'dir', children: { 'user': { type: 'dir', children: {} } } },
    'root': { type: 'dir', children: {} },
    'proc': { type: 'dir', children: {
      'version': { type: 'file', content: 'Linux version 4.6.0-kali1-amd64 (devel@kali.org) (gcc version 5.4.0 20160909 (Debian 5.4.0-6) ) #1 SMP Debian 4.6.4-1kali1 (2016-07-21)' }
    }},
    'etc':  { type: 'dir', children: {
      'passwd':     { type: 'file', content: 'root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000:user:/home/user:/bin/bash' },
      'resolv.conf':{ type: 'file', content: '# Generated by NetworkManager\nnameserver 8.8.8.8\nnameserver 8.8.4.4\nsearch localdomain' },
      'hosts':      { type: 'file', content: '127.0.0.1\tlocalhost\n127.0.1.1\tkali\n::1\t\tlocalhost ip6-localhost ip6-loopback\nff02::1\t\tip6-allnodes\nff02::2\t\tip6-allrouters' },
      'fstab':      { type: 'file', content: '# /etc/fstab: static file system information.\n# <file system>  <mount point>  <type>  <options>  <dump>  <pass>\n/dev/sda1        /              ext4    errors=remount-ro  0  1\n/dev/sda5        none           swap    sw                 0  0\n/dev/sdb1        /mnt           ext4    defaults           0  2\n/dev/sdc1        /media         vfat    defaults,noauto    0  0' },
      'rsyslog.conf': { type: 'file', content: '# /etc/rsyslog.conf  Configuration file for rsyslog.\n#\n# For more information see\n# /usr/share/doc/rsyslog-doc/html/rsyslog_conf.html\n\n################\n#### MODULES ####\n################\n\nmodule(load="imuxsock") # provides support for local system logging\nmodule(load="imklog")   # provides kernel logging support\n#module(load="immark")  # provides --MARK-- message capability\n\n# provides UDP syslog reception\n#module(load="imudp")\n#input(type="imudp" port="514")\n\n# provides TCP syslog reception\n#module(load="imtcp")\n#input(type="imtcp" port="514")\n\n###########################\n#### GLOBAL DIRECTIVES ####\n###########################\n\n# Use traditional timestamp format.\n$ActionFileDefaultTemplate RSYSLOG_TraditionalFileFormat\n\n# Filter duplicated messages\n$RepeatedMsgReduction on\n\n# Set the default permissions for all log files.\n$FileOwner root\n$FileGroup adm\n$FileCreateMode 0640\n$DirCreateMode 0755\n$Umask 0022\n\n####################\n#### RULES ####\n####################\n#\n# First some standard log files. Log by facility.\n#\nauth,authpriv.*                 /var/log/auth.log\n*.*;auth,authpriv.none          -/var/log/syslog\n#cron.*                         /var/log/cron.log\ndaemon.*                        -/var/log/daemon.log\nkern.*                          -/var/log/kern.log\nlpr.*                           -/var/log/lpr.log\nmail.*                          -/var/log/mail.log\nuser.*                          -/var/log/user.log\n#\n# Logging for the mail system.\n#\nmail.info                       -/var/log/mail.info\nmail.warn                       -/var/log/mail.warn\nmail.err                        /var/log/mail.err' },
      'proxychains.conf': { type: 'file', content: '# proxychains.conf  VER 3.1\n#\n# HTTP, SOCKS4, SOCKS5 tunneling proxifier with DNS.\n#\n\n# The option below identifies how the ProxyList is treated.\n# only one option should be uncommented at time,\n# otherwise the last appearing option will be accepted\n#\n#dynamic_chain\n#\n# Dynamic - Each connection will be done via chained proxies\n# all proxies chained in the order as they appear in the list\n# at least one proxy must be online to play in chain\n# otherwise EINPROGRESS!\n#\nstrict_chain\n#\n# Strict - Each connection will be done via chained proxies\n# all proxies chained in the order as they appear in the list\n# all proxies must be online to play in chain\n# otherwise EINPROGRESS!\n#\n#random_chain\n#\n# Random - Each connection will be done via random proxy\n# (or proxy chain, see chain_len) from the list.\n# this option is good to test your IDS :)\n\n# Make sense only if random_chain\n#chain_len = 2\n\n# Quiet mode (no output from library)\n#quiet_mode\n\n# Proxy DNS requests - no leak for DNS data\nproxy_dns\n\n# Some timeouts in milliseconds\ntcp_read_time_out 15000\ntcp_connect_time_out 8000\n\n[ProxyList]\n# add proxy here ...\n# meanwhile\n# defaults set to "tor"\nsocks4  127.0.0.1 9050' },
      'sysctl.conf': { type: 'file', content: '# /etc/sysctl.conf - Configuration file for setting system variables\n# See /etc/sysctl.d/ for additional system variables.\n# See sysctl.conf (5) for information.\n\n#kernel.domainname = example.com\n\n# Uncomment the following to stop low-level messages on console.\n#kernel.printk = 3 4 1 3\n\n# Uncomment the next two lines to enable Spoof protection (reverse-path filter)\n# Turn on Source Address Verification in all interfaces to\n# prevent some spoofing attacks.\n#net.ipv4.conf.default.rp_filter=1\n#net.ipv4.conf.all.rp_filter=1\n\n# Uncomment the next line to enable TCP/IP SYN cookies\n# Note: This may impact IPv6 TCP sessions too\n#net.ipv4.tcp_syncookies=1\n\n# Uncomment the next line to enable packet forwarding for IPv4\n#net.ipv4.ip_forward=1' },
      'crontab': { type: 'file', content: '# /etc/crontab: system-wide crontab\n# Unlike any other crontab you don\'t have to run the \'crontab\'\n# command to install the new version when you edit this file\n# and files in /etc/cron.d. These files also have a username field,\n# that none of the other crontabs have.\n\nSHELL=/bin/sh\nPATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin\n\n# m  h   dom  mon  dow  user     command\n17  *   *    *    *    root     cd / && run-parts --report /etc/cron.hourly\n25  6   *    *    *    root     test -x /usr/sbin/anacron || (cd / && run-parts --report /etc/cron.daily)\n47  6   *    *    7    root     test -x /usr/sbin/anacron || (cd / && run-parts --report /etc/cron.weekly)\n52  6   1    *    *    root     test -x /usr/sbin/anacron || (cd / && run-parts --report /etc/cron.monthly)' },
      'logrotate.conf': { type: 'file', content: '# see "man logrotate" for details\n# rotate log files weekly\nweekly\n\n# keep 4 weeks worth of backlogs\nrotate 4\n\n# create new (empty) log files after rotating old ones\ncreate\n\n# uncomment this if you want your log files compressed\n#compress\n\n# packages drop log rotation information into this directory\ninclude /etc/logrotate.d\n\n# no packages own wtmp, or btmp -- we\'ll rotate them here\n/var/log/wtmp {\n    missingok\n    monthly\n    create 0664 root utmp\n    rotate 1\n}' },
      'snort':      { type: 'dir', children: {
        'snort.conf': { type: 'file', content: '# VRT Rules Packages Snort.conf\n#\n# For more information visit us at:\n#   Snort bugs: bugs@snort.org\n#\n# Snort build options:\n# Options: --enable-gre --enable-mpls --enable-targetbased\n# --enable-ppm --enable-perfprofiling enable-zlib --enable-active-response\n#\n# This file contains a sample snort configuration.\n# You can take the following steps to setup snort:\n# 1) Set the network variables.\n# 2) Configure the decoder\n# 3) Configure the base detection engine\n# 4) Configure dynamic loaded libraries\n# 5) Configure preprocessors\n# 6) Configure output plugins\n# 7) Customize your rule set\n# 8) Customize preprocessor and decoder rule set\n# 9) Customize shared object rule set\n\n##################################################\n# Step #1: Set the network variables.\n##################################################\nipvar HOME_NET any\nipvar EXTERNAL_NET !$HOME_NET\n\n##################################################\n# Step #2: Configure the decoder.\n##################################################\nconfig disable_decode_alerts\nconfig disable_tcpopt_experimental_alerts\n\n##################################################\n# Step #3: Configure the base detection engine\n##################################################\nconfig detection: search-method ac-split search-optimize max-pattern-len 20\n\n##################################################\n# Step #4: Configure dynamic loaded libraries\n##################################################\ndynamicpreprocessor directory /usr/lib/snort_dynamicpreprocessor/\ndynamicengine /usr/lib/snort_dynamicengine/libsf_engine.so\n\n##################################################\n# Step #5: Configure preprocessors\n##################################################\npreprocessor frag3_global: max_frags 65536\npreprocessor frag3_engine: policy windows detect_anomalies\n\nnested_ip inner, \\\nwhitelist $WHITE_LIST_PATH/white_list.rules, \\\nblacklist $BLACK_LIST_PATH/black_list.rules\n\n################################\n# Step #6: Configure output plugins\n# For more information, see Snort Manual, Configuring Snort - Output Modules\n################################\n\n# output unified2: filename merged.log, limit 128, nostamp, mpls_event_types, vlan_event_types\noutput unified2: filename merged.log, limit 128, nostamp, mpls_event_types, vlan_event_types\n# output alert_unified2: filename merged.log, limit 128, nostamp\n# output log_unified2: filename merged.log, limit 128, nostamp\n# output alert_syslog: LOG_AUTH LOG_ALERT\n# output log_tcpdump: tcpdump.log\n\n##################################################\n# Step #7: Customize your rule set\n##################################################\ninclude $RULE_PATH/mysql.rules\n#include $RULE_PATH/server-mysql.rules\n\n# Database Output Configuration\noutput database: mysql, dbname=snort user=mysql password=snort_pass host=localhost\nvar MYSQL_DBNAME snort\nvar MYSQL_USER mysql\nvar MYSQL_PASS snort_pass\noutput alert_mysql: mysql dbname=$MYSQL_DBNAME user=$MYSQL_USER password=$MYSQL_PASS host=localhost\npreprocessor http_inspect: server profile all ports { mysql 3306 }\n\n################################\n#dynamic library rules\n#include $SO_RULE_PATH/bad-traffic.rules\n#include $SO_RULE_PATH/chat.rules\n#include $SO_RULE_PATH/exploit.rules\n#include $SO_RULE_PATH/smtp.rules\n#include $SO_RULE_PATH/specific-threats.rules\n#include $SO_RULE_PATH/web-activex.rules\n#include $SO_RULE_PATH/web-client.rules\n#include $SO_RULE_PATH/web-iis.rules\n#include $SO_RULE_PATH/web-misc.rules\n\n#Event thresholding and suppression commands. See threshold.conf' }
      }}
    }},
    'usr': { type: 'dir', children: {
      'bin': { type: 'dir', children: {
        'sudo':   { type: 'file', content: '' },
        'passwd': { type: 'file', content: '' },
        'chmod':  { type: 'file', content: '' }
      }},
      'local': { type: 'dir', children: {} },
      'share': { type: 'dir', children: {
        'hashcat': { type: 'dir', children: {
          'charsets':       { type: 'dir',  children: {} },
          'hashcat.hcstat': { type: 'file', content: '' },
          'hashcat.hctune': { type: 'file', content: '' },
          'masks':          { type: 'dir',  children: {} },
          'OpenCL':         { type: 'dir',  children: {} },
          'rules':          { type: 'dir',  children: {} }
        }},
        'wordlists': { type: 'dir', children: {
          'metasploit': { type: 'dir', children: {
            'passwords.lst': { type: 'file', content: '123456\npassword\n12345678\nqwerty\n123456789\n12345\n1234\n111111\n1234567\ndragon\n123123\nbaseball\nabc123\nfootball\nmonkey\nletmein\n696969\nshadow\nmaster\n666666\nqwertyuiop\n123321\nmustang\n1234567890\nmichael\n654321\nsuperman\n1qaz2wsx\n7777777\nfuckyou\n121212\n000000\nqazwsx\n123qwe\nkiller\ntrustno1\njordan\njennifer\nzxcvbnm\nasdfgh\nhunter\nbuster\nsoccer\nharley\nbatman\nandrew\ntigger\nsunshine\niloveyou\n2000\ncharlie\nrobert\nthomas\nhockey\nranger\ndan\nsteve\npassworD\npassword1\npassword2\npassword3\npassword4\npassword5\nabc\nabc1\nabc12\n123abc\n1230\n12301\n12302\n12303' }
          }}
        }}
      }}
    }},
    'var': { type: 'dir', children: { 'log': { type: 'dir', children: {      'auth.log':   { type: 'file', content: 'Dec  5 10:01:22 kali sshd[1234]: Accepted password for root from 192.168.1.10 port 22 ssh2\nDec  5 10:01:22 kali sshd[1234]: pam_unix(sshd:session): session opened for user root\nDec  5 10:02:15 kali sudo: root : TTY=tty1 ; PWD=/root ; USER=root ; COMMAND=/bin/bash' },
      'auth.log.1': { type: 'file', content: 'Dec  4 08:12:01 kali sshd[998]: Failed password for root from 10.0.0.5 port 4422 ssh2\nDec  4 08:12:05 kali sshd[998]: Failed password for root from 10.0.0.5 port 4422 ssh2' },
      'auth.log.2': { type: 'file', content: 'Nov 27 14:33:10 kali sudo: root : TTY=tty1 ; PWD=/root ; USER=root ; COMMAND=/usr/bin/apt-get' },
      'auth.log.3': { type: 'file', content: 'Nov 20 09:00:01 kali sshd[512]: Accepted publickey for root from 192.168.1.1' },
      'auth.log.4': { type: 'file', content: 'Nov 13 07:55:44 kali sshd[301]: Server listening on 0.0.0.0 port 22.' },
      'syslog':     { type: 'file', content: 'Dec  5 10:00:00 kali rsyslogd: [origin software="rsyslogd" swVersion="8.32.0" x-pid="421"] start\nDec  5 10:00:01 kali kernel: [    0.000000] Linux version 4.15.0-kali2-amd64\nDec  5 10:01:00 kali systemd[1]: Started Session 1 of user root.' },
      'kern.log':   { type: 'file', content: 'Dec  5 10:00:01 kali kernel: [    0.000000] Linux version 4.15.0-kali2-amd64 (devel@kali.org)\nDec  5 10:00:01 kali kernel: [    0.000000] Command line: BOOT_IMAGE=/vmlinuz-4.15.0-kali2-amd64\nDec  5 10:00:02 kali kernel: [    1.234567] usb 1-1: new high-speed USB device number 2 using xhci_hcd' },
      'kern.log.1': { type: 'file', content: 'Dec  4 10:00:01 kali kernel: [    0.000000] Linux version 4.15.0-kali2-amd64 (devel@kali.org)' },
      'kern.log.2': { type: 'file', content: 'Nov 27 10:00:01 kali kernel: [    0.000000] Linux version 4.15.0-kali2-amd64 (devel@kali.org)' },
      'daemon.log': { type: 'file', content: 'Dec  5 10:00:05 kali NetworkManager[512]: <info> NetworkManager (version 1.10.6) is starting' },
      'mail.log':   { type: 'file', content: 'Dec  5 10:05:00 kali postfix/smtpd[2020]: connect from unknown[192.168.1.1]' }
    }},
    'www': { type: 'dir', children: {
      'html': { type: 'dir', children: {
        'index.html': { type: 'file', content: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Apache2 Debian Default Page</h1>\n<p>If you can see this page, the Apache HTTP server is working correctly.</p>\n<p>The configuration layout for an Apache2 web server installation on Debian is as follows:</p>\n<pre>\n/etc/apache2/\n|-- apache2.conf\n|-- conf-available/\n|-- conf-enabled/\n|-- envvars\n|-- magic\n|-- mods-available/\n|-- mods-enabled/\n|-- ports.conf\n|-- sites-available/\n|   `-- 000-default.conf\n`-- sites-enabled/\n    `-- 000-default.conf\n</pre>\n<p>Document Root: <code>/var/www/html</code></p>\n</body>\n</html>' }
      }}
    }}
  } },
    'tmp': { type: 'dir', children: {} },
    'mnt':   { type: 'dir', children: {} },
    'media': { type: 'dir', children: {} },
    'dev': { type: 'dir', children: {
      'agpgart': { type: 'file', content: '' },
      'autofs':  { type: 'file', content: '' },
      'cdrom':   { type: 'file', content: '' },
      'cpu':     { type: 'dir', children: {} },
      'block':   { type: 'dir', children: {} },
      'fd0':     { type: 'file', content: '' },
      'sda':     { type: 'file', content: '' },
      'sda1':    { type: 'file', content: '' },
      'sda2':    { type: 'file', content: '' },
      'sda5':    { type: 'file', content: '' },
      'sdb':     { type: 'file', content: '' },
      'sdb1':    { type: 'file', content: '' },
      'sdc':     { type: 'file', content: '' },
      'sdc1':    { type: 'file', content: '' },
      'sr0':     { type: 'file', content: '' },
      'null':    { type: 'file', content: '' },
      'zero':    { type: 'file', content: '' },
      'random':  { type: 'file', content: '' },
      'tty':     { type: 'file', content: '' },
      'tty1':    { type: 'file', content: '' }
    }}
  }}
};

/* ── DEFAULT ENV VARS ────────────────────────────────────────────────── */
const ENV_VARS = {
  SHELL: '/bin/bash', USER: 'root', HOME: '/root', TERM: 'xterm',
  HISTSIZE: '1000', HOSTNAME: 'kali', LANG: 'en_US.UTF-8',
  PATH: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/root/newhackingtool',
  PS1: 'root@kali:~#', PWD: '/root', LOGNAME: 'root',
  XDG_SESSION_ID: '2', SHLVL: '1', LS_COLORS: 'rs=0:di=01;34:ln=01;36'
};
