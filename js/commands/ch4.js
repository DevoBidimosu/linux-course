/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 4: Package Management (apt-cache, apt-get, git)
   ════════════════════════════════════════════════════════════════════════════ */

function cAptCache(args) {
  const sub = args[0];
  if (sub === 'search') {
    const kw = args.slice(1).join(' ');
    if (!kw) { er('apt-cache search: requires a keyword\nUsage: apt-cache search [keyword]'); return; }
    ln(`<span class="inf">Searching repository for "${esc(kw)}"...</span>`);
    blk();
    if (kw.toLowerCase().includes('snort')) {
      ln(`<span class="of">fwsnort - Snort-to-iptables rule translator</span>`);
      ln(`<span class="of">ippl - IP protocols logger</span>`);
      ln(`<span class="hi">snort - flexible Network Intrusion Detection System</span>`);
      ln(`<span class="of">snort-common - flexible Network Intrusion Detection System - common files</span>`);
    } else {
      ln(`<span class="of">${esc(kw)}-tools - Tools related to ${esc(kw)}</span>`);
      ln(`<span class="of">lib${esc(kw)} - Library for ${esc(kw)} support</span>`);
      ln(`<span class="of">python3-${esc(kw)} - Python bindings for ${esc(kw)}</span>`);
    }
    blk();
    ln(`<span class="suc">✔ Search complete. Use apt-get install [package] to install.</span>`);
    completed[28] = true; updateProgress();
  } else {
    er(`apt-cache: unknown operation '${esc(sub || '')}'\nAvailable: apt-cache search [keyword]`);
  }
}

function cAptGet(args) {
  const sub = args[0];
  const pkg = args.slice(1).join(' ');
  if (!sub) { er('apt-get: no operation specified\nUsage: apt-get [install|remove|purge|update|upgrade] [package]'); return; }

  switch (sub) {
    case 'install':
      if (!pkg) { er('apt-get install: package name required'); return; }
      ln(`<span class="inf">Reading package lists... Done</span>`);
      ln(`<span class="inf">Building dependency tree</span>`);
      ln(`<span class="inf">Reading state information... Done</span>`);
      blk();
      ln(`<span class="of">The following NEW packages will be installed:</span>`);
      ln(`<span class="hi">  ${esc(pkg)}</span>`);
      blk();
      ln(`<span class="of">0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.</span>`);
      ln(`<span class="of">Need to get 1.2 MB of archives.</span>`);
      blk();
      ln(`<span class="suc">✔ ${esc(pkg)} successfully installed.</span>`);
      ln(`<span class="inf">Processing triggers for menu (2.1.47)...</span>`);
      completed[30] = true; updateProgress();
      if (pkg.trim() === 'rcconf') { completed[129] = true; updateProgress(); }
      break;

    case 'remove':
      if (!pkg) { er('apt-get remove: package name required'); return; }
      ln(`<span class="inf">Reading package lists... Done</span>`);
      ln(`<span class="inf">Building dependency tree</span>`);
      ln(`<span class="inf">Reading state information... Done</span>`);
      blk();
      ln(`<span class="of">The following packages were automatically installed and are no longer required:</span>`);
      ln(`<span class="of">  lib${esc(pkg)}-common lib${esc(pkg)}-deps</span>`);
      blk();
      ln(`<span class="of">The following packages will be REMOVED:</span>`);
      ln(`<span class="hi">  ${esc(pkg)}</span>`);
      blk();
      ln(`<span class="warn">NOTE: Configuration files are kept. Use purge to remove them.</span>`);
      ln(`<span class="suc">✔ ${esc(pkg)} removed (config files retained).</span>`);
      completed[31] = true; updateProgress();
      break;

    case 'purge':
      if (!pkg) { er('apt-get purge: package name required'); return; }
      ln(`<span class="inf">Reading package lists... Done</span>`);
      ln(`<span class="inf">Building dependency tree</span>`);
      ln(`<span class="inf">Reading state information... Done</span>`);
      blk();
      ln(`<span class="of">The following packages will be PURGED:</span>`);
      ln(`<span class="hi">  ${esc(pkg)}</span>`);
      blk();
      ln(`<span class="suc">✔ ${esc(pkg)} and all configuration files removed.</span>`);
      completed[32] = true; updateProgress();
      break;

    case 'update':
      ln(`<span class="inf">Get:1 http://mirrors.ocf.berkeley.edu/kali kali-rolling InRelease [30.5 kB]</span>`);
      ln(`<span class="inf">Get:2 http://mirrors.ocf.berkeley.edu/kali kali-rolling/main amd64 Packages [14.9 MB]</span>`);
      ln(`<span class="inf">Get:3 http://mirrors.ocf.berkeley.edu/kali kali-rolling non-free amd64 Packages [163 kB]</span>`);
      ln(`<span class="inf">Get:4 http://mirrors.ocf.berkeley.edu/kali kali-rolling/contrib amd64 Packages [107 kB]</span>`);
      blk();
      ln(`<span class="of">Fetched 15.2 MB in 1min 4s (236 kB/s)</span>`);
      ln(`<span class="suc">Reading package lists... Done</span>`);
      ln(`<span class="inf">Package index refreshed. Run apt-get upgrade to apply upgrades.</span>`);
      completed[29] = true; updateProgress();
      break;

    case 'upgrade':
      ln(`<span class="inf">Reading package lists... Done</span>`);
      ln(`<span class="inf">Building dependency tree... Done</span>`);
      ln(`<span class="inf">Calculating upgrade... Done</span>`);
      blk();
      ln(`<span class="of">The following packages will be upgraded:</span>`);
      ln(`<span class="of">  curl libssl1.1 openssh-client python3 wget [+1096 more]</span>`);
      blk();
      ln(`<span class="of">1101 upgraded, 0 newly installed, 0 to remove and 318 not upgraded.</span>`);
      ln(`<span class="of">Need to get 827 MB of archives.</span>`);
      ln(`<span class="of">After this operation, 408 MB disk space will be freed.</span>`);
      blk();
      ln(`<span class="suc">✔ All packages upgraded to latest versions.</span>`);
      completed[33] = true; updateProgress();
      break;

    default:
      er(`apt-get: invalid operation '${esc(sub)}'\nUsage: apt-get [install|remove|purge|update|upgrade]`);
  }
}

function cGit(args) {
  const sub = args[0];
  if (sub === 'clone') {
    const url = args[1];
    if (!url) { er('git clone: no repository URL specified\nUsage: git clone [url]'); return; }
    const repoName = url.split('/').pop().replace('.git', '') || 'repository';
    ln(`<span class="inf">Cloning into '${esc(repoName)}'...</span>`);
    ln(`<span class="of">remote: Counting objects: 131, Done.</span>`);
    ln(`<span class="of">remote: Total 131 (delta 0), reused 0 (delta 0), pack-reused 131</span>`);
    ln(`<span class="of">Receiving objects: 100% (131/131), 900.81 KiB | 646.00 KiB/s, Done.</span>`);
    ln(`<span class="of">Resolving deltas: 100% (9/9), Done.</span>`);
    blk();
    ln(`<span class="suc">✔ Cloning complete! Run ls -l to verify '${esc(repoName)}' directory.</span>`);
    completed[34] = true; updateProgress();
  } else {
    er(`git: '${esc(sub || '')}' is not a git command\nCommon usage: git clone [url]`);
  }
}
