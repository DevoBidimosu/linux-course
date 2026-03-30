/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 10: Filesystem & Storage Device Management
   ════════════════════════════════════════════════════════════════════════════ */

function cFdisk(args) {
  if (!args.includes('-l')) { er('fdisk: invalid option\nUsage: fdisk -l [device]'); return; }
  ln('<span class="of">Disk /dev/sda: 20 GiB, 21474836480 bytes, 41943040 sectors</span>');
  ln('<span class="of">Units: sectors of 1 * 512 = 512 bytes</span>');
  ln('<span class="of">Sector size (logical/physical): 512 bytes / 512 bytes</span>');
  ln('<span class="of">I/O size (minimum/optimal): 512 bytes / 512 bytes</span>');
  ln('<span class="of">Disk label type: dos</span>');
  ln('<span class="of">Disk identifier: 0x7c06cd70</span>');
  blk();
  ln('<span class="of">Device     Boot    Start      End  Sectors  Size Id Type</span>');
  ln('<span class="of">/dev/sda1  *        2048 39174143 39172096 18.7G 83 Linux</span>');
  ln('<span class="of">/dev/sda2       39176190 41940991  2764802  1.3G  5 Extended</span>');
  ln('<span class="of">/dev/sda5       39176192 41940991  2764800  1.3G 82 Linux swap / Solaris</span>');
  blk();
  ln('<span class="of">Disk /dev/sdb: 29.8 GiB, 31999393792 bytes, 62498816 sectors</span>');
  ln('<span class="of">Units: sectors of 1 * 512 = 512 bytes</span>');
  ln('<span class="of">Sector size (logical/physical): 512 bytes / 512 bytes</span>');
  ln('<span class="of">I/O size (minimum/optimal): 512 bytes / 512 bytes</span>');
  ln('<span class="of">Disk label type: dos</span>');
  ln('<span class="of">Disk identifier: 0xc3072e18</span>');
  blk();
  ln('<span class="of">Device    Boot Start      End  Sectors  Size Id Type</span>');
  ln('<span class="of">/dev/sdb1       32  62498815 62498784 29.8G  7 HPFS/NTFS/exFAT</span>');
  completed[70] = true; updateProgress();
}

function cLsblk() {
  ln('<span class="of">NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINT</span>');
  ln('<span class="of">fd0      2:0    1    4K  0  disk</span>');
  ln('<span class="of">sda      8:0    0   20G  0  disk</span>');
  ln('<span class="of">|-sda1   8:1    0  18.7G 0  part /</span>');
  ln('<span class="of">|-sda2   8:2    0    1K  0  part</span>');
  ln('<span class="of">|-sda5   8:5    0   1.3G 0  part [SWAP]</span>');
  ln('<span class="of">sdb      8:16   1  29.8G 0  disk</span>');
  ln('<span class="of">|-sdb1   8:17   1  29.8G 0  disk /media</span>');
  ln('<span class="of">sr0     11:0    1   2.7G 0  rom</span>');
  completed[71] = true; updateProgress();
}

function cMount(args) {
  if (!args.length) {
    ln('<span class="of">sysfs on /sys type sysfs (rw,nosuid,nodev,noexec,relatime)</span>');
    ln('<span class="of">proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)</span>');
    ln('<span class="of">/dev/sda1 on / type ext4 (rw,relatime,errors=remount-ro)</span>');
    return;
  }
  const dev   = args[0];
  const point = args[1];
  if (!dev || !point) { er('mount: usage: mount /dev/[device] [mountpoint]'); return; }
  if (!dev.startsWith('/dev/')) { er(`mount: ${dev}: not a block device`); return; }
  const mp = res(point);
  if (!mp) { er(`mount: ${point}: mount point does not exist`); return; }
  ln(`<span class="suc">[simulated: ${esc(dev)} mounted at ${esc(point)}]</span>`);
  if (dev === '/dev/sdb1' && (point === '/mnt'   || point.endsWith('/mnt')))   { completed[72] = true; updateProgress(); }
  if (dev === '/dev/sdc1' && (point === '/media' || point.endsWith('/media'))) { completed[73] = true; updateProgress(); }
}

function cUmount(args) {
  if (!args.length) { er('umount: usage: umount /dev/[device]'); return; }
  const dev = args[0];
  if (!dev.startsWith('/dev/')) { er(`umount: ${dev}: not mounted`); return; }
  ln(`<span class="suc">[simulated: ${esc(dev)} unmounted]</span>`);
  completed[74] = true; updateProgress();
}

function cDf(args) {
  ln('<span class="of">Filesystem     1K-Blocks      Used Available Use% Mounted on</span>');
  ln('<span class="of">rootfs          19620732  17096196   1504788  92% /</span>');
  ln('<span class="of">udev               10240         0     10240   0% /dev</span>');
  ln('<span class="of">/dev/sdb1       29823024  29712544    110480  99% /media/USB3.0</span>');
  completed[76] = true; updateProgress();
}

function cFsck(args) {
  const pFlag = args.includes('-p');
  const dev   = args.find(a => a.startsWith('/dev/'));

  if (!dev) { er('fsck: no device specified\nUsage: fsck [-p] /dev/[device]'); return; }

  ln('<span class="of">fsck from util-linux 2.30.2</span>');

  if (!pFlag) {
    ln(`<span class="of">${esc(dev)} is mounted.</span>`);
    ln('<span class="of">e2fsck: Cannot continue, aborting.</span>');
    ln('<span class="inf">💡 Tip: unmount the device first with <span class="hi">umount ' + esc(dev) + '</span>, then run fsck</span>');
    completed[77] = true; updateProgress();
    return;
  }

  ln('<span class="of">exfatfsck 1.2.7</span>');
  ln(`<span class="of">Checking file system on ${esc(dev)}.</span>`);
  ln('<span class="of">File system version         1.0</span>');
  ln('<span class="of">Sector size                 512 bytes</span>');
  ln('<span class="of">Cluster size                 32 KB</span>');
  ln('<span class="of">Volume size                7648 MB</span>');
  ln('<span class="of">Used space                 1265 MB</span>');
  ln('<span class="of">Available space            6383 MB</span>');
  ln('<span class="of">Totally 20 directories and 111 files.</span>');
  ln('<span class="suc">File system checking finished. No errors found.</span>');
  completed[78] = true; updateProgress();
}
