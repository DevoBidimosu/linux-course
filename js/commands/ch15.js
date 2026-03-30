/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 15: Managing the Linux Kernel and Loadable Kernel Modules
   ════════════════════════════════════════════════════════════════════════════ */

function cSysctl(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: sysctl -a | sysctl -w &lt;key&gt;=&lt;value&gt; | sysctl -p</span>');
    return;
  }

  // sysctl -a
  if (args[0] === '-a') {
    [
      'dev.cdrom.autoclose = 1',
      'dev.cdrom.autoeject = 0',
      'dev.cdrom.check_media = 0',
      'dev.cdrom.debug = 0',
      '--snip--',
      'net.ipv4.ip_dynaddr = 0',
      'net.ipv4.ip_early_demux = 0',
      'net.ipv4.ip_forward = 0',
      'net.ipv4.ip_forward_use_pmtu = 0',
      '--snip--',
      'vm.swappiness = 60',
      'vm.vfs_cache_pressure = 100'
    ].forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    return;
  }

  // sysctl -p
  if (args[0] === '-p') {
    ln('<span class="inf">* Applying /etc/sysctl.conf ...</span>');
    ln('<span class="of">net.ipv4.ip_forward = 1</span>');
    ln('<span class="suc">✔ Kernel parameters reloaded from /etc/sysctl.conf.</span>');
    return;
  }

  // sysctl -w <key>=<value>
  if (args[0] === '-w' && args[1]) {
    const kv = args[1];
    const eq = kv.indexOf('=');
    if (eq === -1) { er('sysctl: invalid argument: ' + kv); return; }
    const key = kv.slice(0, eq);
    const val = kv.slice(eq + 1);

    ln(`<span class="of">${esc(key)} = ${esc(val)}</span>`);

    if (key === 'net.ipv4.ip_forward' && val === '1') {
      ln('<span class="suc">✔ Packet forwarding enabled. Traffic will now be forwarded between interfaces.</span>');
      ln('<span class="warn">⚠ This change is runtime only — lost on reboot. Edit /etc/sysctl.conf to persist.</span>');
      completed[121] = true; updateProgress();
    } else if (key === 'net.ipv4.ip_forward' && val === '0') {
      ln('<span class="suc">✔ Packet forwarding disabled.</span>');
    } else {
      ln('<span class="suc">✔ Kernel parameter updated (runtime only).</span>');
    }
    return;
  }

  ln('<span class="inf">Usage: sysctl -a | sysctl -w &lt;key&gt;=&lt;value&gt; | sysctl -p</span>');
}

function cLsmod() {
  [
    'Module                  Size  Used by',
    'nfnetlink_queue        20480  0',
    'nfnetlink_log          20480  0',
    'nfnetlink              16384  2 nfnetlink_log,nfnetlink_queue',
    'bluetooth             516096  0',
    'rfkill                16384  2 bluetooth',
    'crc16                  16384  1 bluetooth',
    'mac80211              802816  0',
    'cfg80211              614400  1 mac80211',
    'crct10dif_pclmul       16384  0',
    'crc32_pclmul           16384  0',
    'aesni_intel           167936  0',
    'aes_x86_64             20480  1 aesni_intel',
    '--snip--'
  ].forEach(l => ln(`<span class="of">${esc(l)}</span>`));
  completed[120] = true; updateProgress();
}

function cModinfo(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: modinfo &lt;module_name&gt;</span>');
    return;
  }
  const mod = args[0];

  if (mod === 'bluetooth') {
    [
      'filename:       /lib/modules/4.6.0-kali-amd64/kernel/net/bluetooth/bluetooth.ko',
      'alias:          net-pf-31',
      'license:        GPL',
      'version:        2.21',
      'description:    Bluetooth Core ver 2.21',
      'author:         Marcel Holtmann <marcel@holtmann.org>',
      'srcversion:     FCFDE98577FEA911A3DAFA9',
      'depends:        rfkill,crc16',
      'intree:         Y',
      'vermagic:       4.6.0-kali1-amd64 SMP mod_unload modversions',
      'parm:           disable_esco:Disable eSCO connection creation (bool)',
      'parm:           disable_ertm:Disable enhanced retransmission mode (bool)'
    ].forEach(l => ln(`<span class="of">${esc(l)}</span>`));
    completed[123] = true; updateProgress();
  } else {
    [
      `filename:       /lib/modules/4.6.0-kali-amd64/kernel/drivers/${esc(mod)}/${esc(mod)}.ko`,
      'license:        GPL',
      'version:        1.0',
      `description:    ${esc(mod)} kernel module`,
      'depends:',
      'vermagic:       4.6.0-kali1-amd64 SMP mod_unload modversions'
    ].forEach(l => ln(`<span class="of">${l}</span>`));
  }
}

function cModprobe(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: modprobe -a &lt;module_name&gt; | modprobe -r &lt;module_name&gt;</span>');
    return;
  }

  if (args[0] === '-a' && args[1]) {
    const mod = args[1];
    ln(`<span class="inf">Loading module ${esc(mod)}...</span>`);
    if (mod === 'HackersAriseNewVideo') {
      ln('<span class="suc">✔ Module HackersAriseNewVideo loaded successfully.</span>');
      ln('<span class="suc">✔ Run \'dmesg | grep video\' to check kernel message buffer for any load errors.</span>');
    } else {
      ln(`<span class="suc">✔ Module ${esc(mod)} loaded successfully. Dependencies resolved automatically.</span>`);
    }
    return;
  }

  if (args[0] === '-r' && args[1]) {
    const mod = args[1];
    ln(`<span class="inf">Removing module ${esc(mod)}...</span>`);
    ln(`<span class="suc">✔ Module ${esc(mod)} removed. Dependencies handled automatically.</span>`);
    return;
  }

  ln(`<span class="inf">[simulated: modprobe ${esc(args.join(' '))}]</span>`);
}

function cInsmod(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: insmod &lt;module_path&gt;</span>');
    return;
  }
  const mod = args[0];
  ln('<span class="warn">⚠ Warning: insmod does not resolve dependencies. Use modprobe -a for safer module loading.</span>');
  ln(`<span class="inf">Inserting module ${esc(mod)}...</span>`);
  ln('<span class="suc">✔ Module inserted (simulated). Check dmesg for any kernel messages.</span>');
}

function cRmmod(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: rmmod &lt;module_name&gt;</span>');
    return;
  }
  const mod = args[0];
  ln('<span class="warn">⚠ Warning: rmmod does not check dependencies. Use modprobe -r for safer removal.</span>');
  ln(`<span class="inf">Removing module ${esc(mod)}...</span>`);
  ln('<span class="suc">✔ Module removed (simulated).</span>');
}

function cDmesg(args) {
  const lines = [
    '[  0.000000] Linux version 4.6.0-kali1-amd64 (devel@kali.org)',
    '[  0.000000] BIOS-provided physical RAM map',
    '[  1.234567] usb 1-1: new high-speed USB device number 2 using xhci_hcd',
    '[  2.345678] Bluetooth: Core ver 2.21',
    '[  2.345679] NET: Registered protocol family 31',
    '[  3.456789] HackersAriseNewVideo: module loaded successfully',
    '[  3.456790] video: module HackersAriseNewVideo registered'
  ];
  lines.forEach(l => ln(`<span class="of">${esc(l)}</span>`));
}
