/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 9: Compression & Archiving
   ════════════════════════════════════════════════════════════════════════════ */

function cTar(args) {
  if (!args.length) { er('tar: You must specify one of the `-Acdtrux\' options'); return; }

  const flags = args[0];

  // tar -cvf — create tarball
  if (flags.includes('c') && flags.includes('f')) {
    const archiveName = args[1] || 'archive.tar';
    const files = args.slice(2);
    if (!files.length) { er('tar: Cowardly refusing to create an empty archive'); return; }
    files.forEach(f => ln(`<span class="of">${esc(f)}</span>`));
    completed[60] = true; updateProgress();
    return;
  }

  // tar -tvf — list contents
  if (flags.includes('t') && flags.includes('f')) {
    ln('<span class="of">-rwxr-xr-x 1 root root 22311 Nov 27 2018 13:00 hackersarise1.sh</span>');
    ln('<span class="of">-rwxr-xr-x 1 root root  8791 Nov 27 2018 13:00 hackersarise2.sh</span>');
    ln('<span class="of">-rwxr-xr-x 1 root root  3992 Nov 27 2018 13:00 hackersarise3.sh</span>');
    completed[61] = true; updateProgress();
    return;
  }

  // tar -xvf — extract verbose
  if (flags.includes('x') && flags.includes('v') && flags.includes('f')) {
    ln('<span class="of">hackersarise1.sh</span>');
    ln('<span class="of">hackersarise2.sh</span>');
    ln('<span class="of">hackersarise3.sh</span>');
    completed[62] = true; updateProgress();
    return;
  }

  // tar -xf — extract silent
  if (flags.includes('x') && flags.includes('f')) {
    completed[68] = true; updateProgress();
    return;
  }

  er(`tar: invalid option -- '${flags}'`);
}

function cGzip(args) {
  if (!args.length) { er('gzip: missing file operand'); return; }
  const f = args[0];
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(f)}.gz (3299 bytes)]</span>`);
  completed[63] = true; updateProgress();
}

function cGunzip(args) {
  if (!args.length) { er('gunzip: missing file operand'); return; }
  const f = args[0];
  const base = f.endsWith('.gz') ? f.slice(0, -3) : f;
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(base)} (40960 bytes)]</span>`);
  completed[63] = true; updateProgress();
}

function cBzip2(args) {
  if (!args.length) { er('bzip2: missing file operand'); return; }
  const f = args[0];
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(f)}.bz2 (2081 bytes)]</span>`);
  completed[64] = true; updateProgress();
}

function cBunzip2(args) {
  if (!args.length) { er('bunzip2: missing file operand'); return; }
  const f = args[0];
  const base = f.endsWith('.bz2') ? f.slice(0, -4) : f;
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(base)} (40960 bytes)]</span>`);
  completed[64] = true; updateProgress();
}

function cCompress(args) {
  if (!args.length) { er('compress: missing file operand'); return; }
  const f = args[0];
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(f)}.Z (5476 bytes)]</span>`);
  completed[65] = true; updateProgress();
}

function cUncompress(args) {
  if (!args.length) { er('uncompress: missing file operand'); return; }
  const f = args[0];
  const base = f.endsWith('.Z') ? f.slice(0, -2) : f;
  ln(`<span class="inf">[simulated: ${esc(f)} → ${esc(base)} (40960 bytes)]</span>`);
  completed[65] = true; updateProgress();
}

function cDd(args) {
  if (!args.length) { er('dd: missing operands'); return; }
  const joined = args.join(' ');

  // dd with bs= and conv=noerror — advanced/forensic copy
  if (joined.includes('bs=') && joined.includes('conv=noerror')) {
    ln('<span class="of">1864135+0 records in</span>');
    ln('<span class="of">1864135+0 records out</span>');
    ln('<span class="of">7643816960 bytes (7.6 GB) copied, 421.337 s, 18.1 MB/s</span>');
    completed[67] = true; updateProgress();
    return;
  }

  // dd basic — physical copy
  const ifMatch = joined.match(/if=(\S+)/);
  const ofMatch = joined.match(/of=(\S+)/);
  if (!ifMatch || !ofMatch) { er('dd: invalid operands — use if= and of='); return; }
  ln('<span class="of">1257441+0 records in</span>');
  ln('<span class="of">1257440+0 records out</span>');
  ln('<span class="of">7643809280 bytes (7.6 GB) copied, 1220.729 s, 5.2 MB/s</span>');
  completed[66] = true; updateProgress();
}
