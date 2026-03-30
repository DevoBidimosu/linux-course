/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 13: Becoming Secure and Anonymous
   ════════════════════════════════════════════════════════════════════════════ */

function cTraceroute(args) {
  if (!args.length) {
    er('traceroute: missing host operand\nUsage: traceroute <host>');
    return;
  }

  const host = args[0];

  // Determine final IP / hostname based on destination
  let finalIp, finalHost;
  if (host === 'google.com') {
    finalIp   = '172.217.1.78';
    finalHost = 'lga15s44-in-f14.1e100.net';
  } else if (host.includes('hackers-arise')) {
    finalIp   = '104.21.34.56';
    finalHost = host;
  } else {
    // Generic — derive a plausible final IP
    finalIp   = '198.51.100.42';
    finalHost = host;
  }

  ln(`<span class="of">traceroute to ${esc(host)} (${finalIp}), 30 hops max, 60 byte packets</span>`);
  ln(`<span class="of"> 1  192.168.1.1 (192.168.1.1)  4.152 ms  3.834 ms  3.964 ms</span>`);
  ln(`<span class="of"> 2  10.0.0.1 (10.0.0.1)  5.797 ms  6.995 ms  7.679 ms</span>`);
  ln(`<span class="of"> 3  96.120.96.45 (96.120.96.45)  27.952 ms  28.377 ms  29.101 ms</span>`);
  ln(`<span class="of"> 4  68.86.90.25 (68.86.90.25)  31.450 ms  31.800 ms  32.100 ms</span>`);
  ln(`<span class="of"> 5  68.86.84.177 (68.86.84.177)  33.201 ms  33.450 ms  33.700 ms</span>`);
  ln(`<span class="of"> 6  * * *</span>`);
  ln(`<span class="of"> 7  72.14.232.35 (72.14.232.35)  42.100 ms  42.300 ms  42.500 ms</span>`);
  ln(`<span class="of"> 8  209.85.255.68 (209.85.255.68)  48.200 ms  48.400 ms  48.600 ms</span>`);
  ln(`<span class="of"> 9  * * *</span>`);
  ln(`<span class="of">10  66.249.94.1 (66.249.94.1)  51.300 ms  51.500 ms  51.700 ms</span>`);
  ln(`<span class="of">11  209.85.243.63 (209.85.243.63)  52.100 ms  52.300 ms  52.500 ms</span>`);
  ln(`<span class="of">12  * * *</span>`);
  ln(`<span class="of">13  108.170.246.33 (108.170.246.33)  53.800 ms  54.000 ms  54.200 ms</span>`);
  ln(`<span class="of">14  108.170.235.204 (108.170.235.204)  54.400 ms  54.600 ms  54.800 ms</span>`);
  ln(`<span class="of">15  * * *</span>`);
  ln(`<span class="of">16  209.85.254.14 (209.85.254.14)  55.000 ms  55.100 ms  55.200 ms</span>`);
  ln(`<span class="of">17  * * *</span>`);
  ln(`<span class="of">18  ${finalHost} (${finalIp})  94.666 ms  42.990 ms  41.564 ms</span>`);

  if (host === 'google.com') {
    completed[99] = true; updateProgress();
  } else {
    completed[100] = true; updateProgress();
  }
}

function cProxychains(args) {
  if (!args.length) {
    ln('<span class="of">ProxyChains-3.1 (http://proxychains.sf.net)</span>');
    ln('<span class="of">Usage: proxychains <prog> [args]</span>');
    return;
  }

  const subcmd = args[0];
  const subargs = args.slice(1);

  ln('<span class="inf">ProxyChains-3.1 (http://proxychains.sf.net)</span>');

  if (subcmd === 'firefox') {
    const url = subargs[0] || 'www.hackers-arise.com';
    const cleanUrl = url.replace(/^https?:\/\//, '');
    ln(`<span class="inf">|DNS-request| ${esc(cleanUrl)}</span>`);
    ln(`<span class="inf">|S-chain|-&lt;&gt;-127.0.0.1:9050-&lt;&gt;&lt;&gt;-${esc(cleanUrl)}:80-&lt;&gt;&lt;&gt;-OK</span>`);
    ln(`<span class="inf">[proxychains] Strict chain ... 127.0.0.1:9050 ... ${esc(cleanUrl)}:80 ... OK</span>`);
    ln(`<span class="suc">✔ Firefox routing through proxy. Traffic appears from proxy IP.</span>`);
    if (url.includes('proton')) {
      completed[108] = true; updateProgress();
    } else {
      completed[102] = true; updateProgress();
    }
    return;
  }

  if (subcmd === 'nmap') {
    const ip = subargs.find(a => /^\d+\.\d+\.\d+\.\d+$/.test(a)) || '192.168.1.1';
    ln(`<span class="inf">|S-chain|-&lt;&gt;-127.0.0.1:9050-&lt;&gt;&lt;&gt;-${esc(ip)}:80-&lt;&gt;&lt;&gt;-OK</span>`);
    ln(`<span class="of">Starting Nmap 7.70 ( https://nmap.org )</span>`);
    ln(`<span class="of">Nmap scan report for ${esc(ip)}</span>`);
    ln(`<span class="of">Host is up (0.055s latency).</span>`);
    ln(`<span class="of">PORT   STATE SERVICE</span>`);
    ln(`<span class="of">22/tcp open  ssh</span>`);
    ln(`<span class="of">80/tcp open  http</span>`);
    ln(`<span class="of">Nmap done: 1 IP address (1 host up) scanned in 3.21 seconds</span>`);
    completed[103] = true; updateProgress();
    return;
  }

  // Generic proxychains fallback
  ln(`<span class="inf">|S-chain|-&lt;&gt;-127.0.0.1:9050-&lt;&gt;&lt;&gt;-OK</span>`);
  ln(`<span class="inf">[simulated: proxychains ${esc(subcmd)} ${esc(subargs.join(' '))}]</span>`);
}

function cOpenvpn(args) {
  const configIdx = args.indexOf('--config');
  if (configIdx === -1 || !args[configIdx + 1]) {
    er('openvpn: option --config required\nUsage: openvpn --config <file.ovpn>');
    return;
  }

  const configFile = args[configIdx + 1];
  ln(`<span class="of">OpenVPN 2.4.6 x86_64-pc-linux-gnu</span>`);
  ln(`<span class="inf">[${esc(configFile)}] Attempting to establish tunnel...</span>`);
  ln(`<span class="inf">TUN/TAP device tun0 opened</span>`);
  ln(`<span class="inf">/sbin/ip addr add dev tun0 10.8.0.2/24</span>`);
  ln(`<span class="inf">Initialization Sequence Completed</span>`);
  ln(`<span class="suc">✔ VPN connected. Your traffic is now encrypted and your IP is cloaked.</span>`);
  completed[107] = true; updateProgress();
}
