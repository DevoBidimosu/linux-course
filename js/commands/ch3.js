/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 3: Networking (ifconfig, iwconfig, dhclient, dig)
   ════════════════════════════════════════════════════════════════════════════ */

function cIfconfig(args) {
  if (args.length) {
    if (args[1] && args[1].match(/^\d+\.\d+\.\d+\.\d+$/)) {
      ln(`<span class="success">eth0: assigned IP ${esc(args[1])}</span>`);
      completed[13] = true; updateProgress(); return;
    }
    if (args[1] === 'hw' && args[2] === 'ether') {
      ln(`<span class="success">eth0: HWaddr changed to ${esc(args[3])}</span>`);
      completed[14] = true; updateProgress(); return;
    }
    if (args[1] === 'down' || args[1] === 'up') {
      ln(`<span class="inf">eth0: interface ${esc(args[1])}</span>`); return;
    }
    if (args[1] === 'netmask') {
      ln(`<span class="success">eth0: netmask set to ${esc(args[2])}</span>`); return;
    }
  }
  ln('<span class="of">eth0  Link encap:Ethernet  HWaddr 00:0c:29:ba:82:0f</span>');
  ln('<span class="of">      inet addr:192.168.181.131  Bcast:192.168.181.255  Mask:255.255.255.0</span>');
  ln('<span class="of">      UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1</span>');
  blk();
  ln('<span class="of">lo    Link encap:Local Loopback</span>');
  ln('<span class="of">      inet addr:127.0.0.1  Mask:255.0.0.0</span>');
  ln('<span class="of">      UP LOOPBACK RUNNING  MTU:65536  Metric:1</span>');
  blk();
  ln('<span class="of">wlan0 Link encap:Ethernet  HWaddr 00:c0:ca:3f:ee:02</span>');
  ln('<span class="of">      inet addr:192.168.181.100  Bcast:192.168.181.255  Mask:255.255.255.0</span>');
  ln('<span class="of">      UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1</span>');
  completed[12] = true; updateProgress();
}

function cIwconfig() {
  ln('<span class="of">wlan0  IEEE 802.11bgn  ESSID:"HackerNet"</span>');
  ln('<span class="of">       Mode:Managed  Frequency:2.437 GHz  Access Point: 00:11:22:33:44:55</span>');
  ln('<span class="of">       Bit Rate=65 Mb/s   Tx-Power=20 dBm</span>');
  ln('<span class="of">       Link Quality=70/70  Signal level=-30 dBm</span>');
  blk();
  ln('<span class="of">eth0   no wireless extensions.</span>');
  blk();
  ln('<span class="of">lo     no wireless extensions.</span>');
}

function cDhclient(args) {
  if (!args.length) { er('dhclient: interface required'); return; }
  ln(`<span class="inf">Listening on LPF/eth0/00:0c:29:ba:82:0f</span>`);
  ln(`<span class="inf">Sending on   LPF/eth0/00:0c:29:ba:82:0f</span>`);
  ln(`<span class="inf">DHCDISCOVER on ${args[0]} to 255.255.255.255 port 67</span>`);
  ln(`<span class="inf">DHCPOFFER from 192.168.181.2</span>`);
  ln(`<span class="inf">DHCPREQUEST on ${args[0]} to 255.255.255.255 port 67</span>`);
  ln(`<span class="inf">DHCPACK from 192.168.181.2</span>`);
  ln(`<span class="inf">bound to 192.168.181.150 -- renewal in 1234 seconds.</span>`);
}

function cDig(args) {
  if (!args.length) { er('dig: domain name required'); return; }
  const domain = args[0];
  const isNs   = args.includes('ns');
  const isMx   = args.includes('mx');
  blk();
  ln(`<span class="inf">; &lt;&lt;&gt;&gt; DiG 9.10.3-P4-Debian &lt;&lt;&gt;&gt; ${args.join(' ')}</span>`);
  ln(`<span class="of">; (1 server found)</span>`);
  blk();
  ln(`<span class="of">; QUESTION SECTION:</span>`);
  ln(`<span class="of">;${domain}. ${isNs ? 'IN NS' : isMx ? 'IN MX' : 'IN A'}</span>`);
  blk();
  ln(`<span class="of">; ANSWER SECTION:</span>`);
  if (isNs) {
    ln(`<span class="of">${domain}. 3600 IN NS ns7.wixdns.net.</span>`);
    ln(`<span class="of">${domain}. 3600 IN NS ns6.wixdns.net.</span>`);
  } else if (isMx) {
    ln(`<span class="of">${domain}. 3600 IN MX 10 mail.${domain}.</span>`);
    ln(`<span class="of">${domain}. 3600 IN MX 20 mail2.${domain}.</span>`);
  } else {
    ln(`<span class="of">${domain}. 3600 IN A 93.184.216.34</span>`);
  }
  completed[15] = true; updateProgress();
  blk();
  ln(`<span class="of">; Query time: 45 msec</span>`);
  ln(`<span class="of">; SERVER: 8.8.8.8#53(8.8.8.8)</span>`);
  ln(`<span class="of">; WHEN: Wed Mar 24 12:34:56 UTC 2026</span>`);
  ln(`<span class="of">; MSG SIZE  rcvd: 216</span>`);
}
