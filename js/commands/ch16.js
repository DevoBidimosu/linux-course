/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 16: Automating Tasks with Job Scheduling
   ════════════════════════════════════════════════════════════════════════════ */

function cCrontab(args) {
  if (!args.length) {
    ln('<span class="of">Usage: crontab [-e | -l | -r]</span>');
    return;
  }

  const flag = args[0];

  if (flag === '-e') {
    ln('<span class="inf">Opening crontab in editor...</span>');
    blk();
    ln('<span class="warn">[Crontab format — 7 fields: M H DOM MON DOW USER COMMAND]</span>');
    blk();
    ln('<span class="of">Field reference:</span>');
    ln('<span class="of">  1. Minute    (0-59)</span>');
    ln('<span class="of">  2. Hour      (0-23, 24h clock — 1 PM = 13)</span>');
    ln('<span class="of">  3. DOM       (1-31, day of month)</span>');
    ln('<span class="of">  4. Month     (1-12)</span>');
    ln('<span class="of">  5. DOW       (0-7, 0/7=Sunday, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat)</span>');
    ln('<span class="of">  6. User</span>');
    ln('<span class="of">  7. Command (absolute path)</span>');
    blk();
    ln('<span class="inf">Shortcuts: @yearly @monthly @weekly @daily @midnight @noon @reboot</span>');
    blk();
    ln('<span class="of">Example — every Wednesday at 3 PM:</span>');
    ln('<span class="cmd">00 15 * * 3 user /usr/share/MySQLscanner.sh</span>');
    blk();
    ln('<span class="of">Example — 10th of April, June, August:</span>');
    ln('<span class="cmd">00 0 10 4,6,8 * user /usr/share/MySQLscanner.sh</span>');
    blk();
    ln('<span class="of">Example — Tue through Thu at 10 AM:</span>');
    ln('<span class="cmd">00 10 * * 2-4 user /usr/share/MySQLscanner.sh</span>');
    blk();
    ln('<span class="of">Example — using @noon shortcut:</span>');
    ln('<span class="cmd">@noon user /usr/share/MySQLscanner.sh</span>');
    blk();
    ln('<span class="suc">✔ Crontab saved. Cron daemon will execute jobs at scheduled times.</span>');
    completed[124] = true; updateProgress();
    completed[125] = true; updateProgress(); // 10th of Apr/Jun/Aug pattern
    completed[126] = true; updateProgress(); // Tue–Thu 10 AM range pattern
    completed[127] = true; updateProgress(); // @noon shortcut
    return;
  }

  if (flag === '-l') {
    ln('<span class="of"># Crontab for root</span>');
    ln('<span class="of"># m  h   dom  mon  dow  user   command</span>');
    ln('<span class="of">00  15   *    *    3    user   /usr/share/MySQLscanner.sh</span>');
    ln('<span class="of">00   0   10  4,6,8  *  user   /usr/share/MySQLscanner.sh</span>');
    ln('<span class="of">00  10   *    *   2-4   user   /usr/share/MySQLscanner.sh</span>');
    ln('<span class="of">@noon user /usr/share/MySQLscanner.sh</span>');
    ln('<span class="of">@midnight user /usr/share/MySQLscanner.sh</span>');
    return;
  }

  if (flag === '-r') {
    ln('<span class="suc">✔ Crontab removed.</span>');
    return;
  }

  ln(`<span class="er">crontab: invalid option -- '${flag}'</span>`);
  ln('<span class="of">Usage: crontab [-e | -l | -r]</span>');
}

function cUpdateRcd(args) {
  if (!args.length) {
    ln('<span class="of">Usage: update-rc.d &lt;name of script or service&gt; &lt;defaults|enable|disable|remove&gt;</span>');
    return;
  }

  const svc    = args[0];
  const action = args[1] || 'defaults';

  ln('<span class="inf">update-rc.d: using dependency based boot sequencing</span>');

  if (action === 'remove') {
    ln(`<span class="inf">Removing any system startup links for /etc/init.d/${svc}</span>`);
    ln(`<span class="suc">✔ ${svc} removed from startup scripts.</span>`);
    return;
  }

  ln(`<span class="inf">Adding system startup for /etc/init.d/${svc}</span>`);

  if (svc === 'postgresql' && action === 'defaults') {
    ln('<span class="suc">✔ postgresql added to startup. It will start automatically at next boot.</span>');
    ln('<span class="suc">✔ Verify after reboot: ps aux | grep postgresql</span>');
    completed[128] = true; updateProgress();
    return;
  }

  if (svc === 'mysql' && action === 'defaults') {
    ln('<span class="suc">✔ mysql added to startup. It will start automatically at next boot.</span>');
    return;
  }

  ln(`<span class="suc">✔ ${svc} added to startup. It will start automatically at next boot.</span>`);
}

function cRcconf(args) {
  ln('<span class="of">┌─────────────────────── rcconf ────────────────────────┐</span>');
  ln('<span class="of">│  Startup Service Manager                               │</span>');
  ln('<span class="of">│                                                        │</span>');
  ln('<span class="of">│  Select services to run at bootup:                    │</span>');
  ln('<span class="of">│                                                        │</span>');
  ln('<span class="of">│  [ ] apache2          [ ] mysql                        │</span>');
  ln('<span class="of">│  [*] cron             [ ] networking                   │</span>');
  ln('<span class="of">│  [ ] postgresql       [ ] rsyslog                      │</span>');
  ln('<span class="of">│  [ ] ssh              [ ] tor                          │</span>');
  ln('<span class="of">│                                                        │</span>');
  ln('<span class="of">│  Spacebar to select · TAB + ENTER to confirm          │</span>');
  ln('<span class="of">└────────────────────────────────────────────────────────┘</span>');
  ln('<span class="suc">✔ Startup configuration saved.</span>');
  ln('<span class="suc">✔ Selected services will start automatically at next boot.</span>');
  completed[129] = true; updateProgress();
}

function cLeafpad(args) {
  if (!args.length) {
    ln('<span class="of">Usage: leafpad &lt;filename&gt;</span>');
    return;
  }

  const target = args[0];
  ln(`<span class="inf">Opening ${esc(target)} in leafpad...</span>`);

  const p = res(target);
  const n = p ? getN(p) : null;
  if (n && n.type === 'file') {
    blk();
    (n.content || '').split('\n').forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    blk();
  }

  ln('<span class="suc">✔ Leafpad opened. Edit the file and save to apply changes.</span>');
}
