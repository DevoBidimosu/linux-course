/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Chapter 14: Understanding and Inspecting Wireless Networks
   ════════════════════════════════════════════════════════════════════════════ */

function cIwlist(args) {
  if (!args.length || args[0] !== 'wlan0' || args[1] !== 'scan') {
    ln('<span class="inf">Usage: iwlist &lt;interface&gt; scan</span>');
    return;
  }
  ln('<span class="of">wlan0     Scan completed :</span>');
  ln('<span class="of">          Cell 01 - Address: 88:AD:43:75:B3:82</span>');
  ln('<span class="of">                    Channel:1</span>');
  ln('<span class="of">                    Frequency:2.412GHz (Channel 1)</span>');
  ln('<span class="of">                    Quality=70/70  Signal level=-38 dBm</span>');
  ln('<span class="of">                    Encryption key:off</span>');
  ln('<span class="of">                    ESSID:"Hackers-Arise"</span>');
  ln('<span class="of">          Cell 02 - Address: 00:25:9C:AA:BB:11</span>');
  ln('<span class="of">                    Channel:6</span>');
  ln('<span class="of">                    Frequency:2.437GHz (Channel 6)</span>');
  ln('<span class="of">                    Quality=45/70  Signal level=-65 dBm</span>');
  ln('<span class="of">                    Encryption key:on</span>');
  ln('<span class="of">                    ESSID:"Xfinitywifi"</span>');
  ln('<span class="of">          Cell 03 - Address: 4C:ED:FB:12:34:56</span>');
  ln('<span class="of">                    Channel:11</span>');
  ln('<span class="of">                    Frequency:2.462GHz (Channel 11)</span>');
  ln('<span class="of">                    Quality=30/70  Signal level=-80 dBm</span>');
  ln('<span class="of">                    Encryption key:on</span>');
  ln('<span class="of">                    ESSID:"TPTV1"</span>');
  completed[109] = true; updateProgress();
}

function cNmcli(args) {
  if (!args.length || args[0] !== 'dev' || args[1] !== 'wifi') {
    ln('<span class="inf">Usage: nmcli dev wifi [connect &lt;SSID&gt; password &lt;pass&gt;]</span>');
    return;
  }
  if (args[2] === 'connect' && args[3] && args[4] === 'password' && args[5]) {
    const ssid = args[3];
    ln(`<span class="suc">Device 'wlan0' successfully activated with '394a5bf4-8af4-36f8-49be-da6cb530'.</span>`);
    ln(`<span class="suc">✔ Connected to ${esc(ssid)}. Run iwconfig to verify ESSID and frequency.</span>`);
    completed[111] = true; updateProgress();
    return;
  }
  ln('<span class="of">*  SSID            MODE   CHAN  RATE       SIGNAL  BARS  SECURITY</span>');
  ln('<span class="of">   Hackers-Arise   Infra  1     54 Mbit/s  100     ▂▄▆█  WPA1 WPA2</span>');
  ln('<span class="of">   Xfinitywifi     Infra  1     54 Mbit/s  75      ▂▄▆_  WPA2</span>');
  ln('<span class="of">   TPTV1           Infra  11    54 Mbit/s  44      ▂▄__  WPA1 WPA2</span>');
  completed[110] = true; updateProgress();
}

function cAirmonNg(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: airmon-ng start|stop|restart &lt;interface&gt;</span>');
    return;
  }
  if (args[0] === 'start' && args[1] === 'wlan0') {
    ln('<span class="of">Found three processes that could cause trouble.</span>');
    ln('<span class="of">If airodump-ng, aireplay-ng, or airtun-ng stops working after</span>');
    ln('<span class="of">a short period of time, you may want to run \'airmon-ng check kill\'</span>');
    blk();
    ln('<span class="of">  PHY     INTERFACE   DRIVER      Chipset</span>');
    ln('<span class="of">  phy0    wlan0       rtl8187     Realtek Semiconductor Corp. RTL8187</span>');
    blk();
    ln('<span class="of">  (mac80211 monitor mode vif enabled for [phy0]wlan0 on [phy0]wlan0mon)</span>');
    ln('<span class="suc">✔ wlan0 is now in monitor mode — interface renamed to wlan0mon</span>');
    completed[112] = true; updateProgress();
    return;
  }
  if (args[0] === 'stop' && args[1] === 'wlan0mon') {
    ln('<span class="suc">✔ Monitor mode disabled. wlan0 restored to managed mode.</span>');
    return;
  }
  ln(`<span class="inf">[simulated: airmon-ng ${esc(args.join(' '))}]</span>`);
}

function cAirodumpNg(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: airodump-ng &lt;interface&gt;</span>');
    return;
  }
  const hasBssid = args.includes('--bssid');
  if (hasBssid) {
    ln('<span class="of"> CH 1 ][ Elapsed: 0 s ][ 2018-02-08 10:30</span>');
    blk();
    ln('<span class="of"> BSSID              PWR RXQ  Beacons  #Data  #/s  CH  MB   ENC   CIPHER  AUTH  ESSID</span>');
    ln('<span class="of"> 01:01:AA:BB:CC:22   -1  96       4     0     0    1  54e  WPA2  CCMP    PSK   Hackers-Arise</span>');
    blk();
    ln('<span class="of"> BSSID              STATION             PWR  Rate   Lost  Frames  Probe</span>');
    ln('<span class="of"> 01:01:AA:BB:CC:22  A0:A3:E2:44:7C:E5  -29  0-1e    0      16</span>');
    ln('<span class="suc">✔ Capturing on channel 1. Writing to HackersArisePSK.cap</span>');
    completed[114] = true; updateProgress();
    return;
  }
  ln('<span class="of"> CH 9 ][ Elapsed: 28 s ][ 2018-02-08 10:27</span>');
  blk();
  ln('<span class="of"> BSSID              PWR  Beacons  #Data  #/s  CH  MB   ENC   CIPHER  AUTH  ESSID</span>');
  ln('<span class="of"> 01:01:AA:BB:CC:22   -1       4     26    0    1  54e  WPA2  CCMP    PSK   Hackers-Arise</span>');
  ln('<span class="of"> 00:25:9C:AA:BB:11  -45      12      8    0    6  54e  WPA2  CCMP    PSK   Xfinitywifi</span>');
  ln('<span class="of"> 4C:ED:FB:12:34:56  -80       3      0    0   11  54e  WPA1  TKIP    PSK   TPTV1</span>');
  blk();
  ln('<span class="of"> BSSID              STATION             PWR  Rate   Lost  Frames  Probe</span>');
  ln('<span class="of"> (not associated)   01:01:AA:BB:CC:22</span>');
  ln('<span class="of"> 01:02:CC:DD:03:CF  A0:A3:E2:44:7C:E5</span>');
  completed[113] = true; updateProgress();
}

function cAireplayNg(args) {
  const hasDeauth = args.includes('--deauth');
  if (!args.length || !hasDeauth) {
    ln('<span class="inf">Usage: aireplay-ng --deauth &lt;count&gt; -a &lt;AP MAC&gt; -c &lt;client MAC&gt; &lt;interface&gt;</span>');
    return;
  }
  ln('<span class="of">10:27:14  Waiting for beacon frame (BSSID: 01:01:AA:BB:CC:22) on channel 1</span>');
  ln('<span class="of">NB: this attack is more effective when targeting</span>');
  ln('<span class="of">a connected wireless client (-c &lt;client\'s mac&gt;).</span>');
  ln('<span class="of">10:27:14  Sending 64 directed DeAuth (code 7). STMAC: [A0:A3:E2:44:7C:E5] [62|63 ACKs]</span>');
  ln('<span class="of">10:27:15  Sending 64 directed DeAuth (code 7). STMAC: [A0:A3:E2:44:7C:E5] [61|63 ACKs]</span>');
  ln('<span class="of">...</span>');
  ln('<span class="suc">✔ Deauth complete. WPA2-PSK handshake should be captured in your airodump-ng window.</span>');
  completed[115] = true; updateProgress();
}

function cAircrackNg(args) {
  if (!args.length) {
    ln('<span class="hi">Aircrack-ng 1.2 rc4</span>');
    ln('<span class="inf">Usage: aircrack-ng -w &lt;wordlist&gt; -b &lt;bssid&gt; &lt;capture.cap&gt;</span>');
    return;
  }
  const hasW   = args.includes('-w');
  const hasCap = args.some(a => a.endsWith('.cap'));
  if (!hasW || !hasCap) {
    ln('<span class="err">aircrack-ng: please specify a wordlist (-w) and a capture file (.cap)</span>');
    return;
  }
  ln('<span class="of">Opening HackersArisePSK.cap</span>');
  ln('<span class="of">Reading packets, please wait...</span>');
  blk();
  ln('<span class="hi">                             Aircrack-ng 1.2 rc4</span>');
  blk();
  ln('<span class="of">  [00:00:03] 5765/57202 keys tested (2124.24 k/s)</span>');
  blk();
  ln('<span class="of">  Time left: 24 seconds                                      10.08%</span>');
  blk();
  ln('<span class="suc">                         KEY FOUND! [ 12345678 ]</span>');
  blk();
  ln('<span class="of">  Master Key     : CD 69 0D 11 8E AC 9C 0A A5 E4 19 D1 8F 43 31 C5</span>');
  ln('<span class="of">  Transient Key  : ... (truncated)</span>');
  blk();
  ln('<span class="suc">✔ WPA2-PSK password cracked: 12345678</span>');
  completed[116] = true; updateProgress();
}

function cHciconfig(args) {
  if (!args.length) {
    ln('<span class="of">hci0:   Type: BR/EDR  Bus: USB</span>');
    ln('<span class="of">        BD Address: 10:AE:60:58:F1:37  ACL MTU: 310:10  SCO MTU: 64:8</span>');
    ln('<span class="of">        UP RUNNING PSCAN INQUIRY</span>');
    ln('<span class="of">        RX bytes:131433  acl:45  sco:0  events:10519  errors:0</span>');
    ln('<span class="of">        TX bytes:42881   acl:45  sco:0  commands:5081  errors:0</span>');
    return;
  }
  if (args[0] === 'hci0' && args[1] === 'up') {
    ln('<span class="suc">✔ hci0 is up and ready.</span>');
    completed[117] = true; updateProgress();
    return;
  }
  ln(`<span class="inf">[simulated: hciconfig ${esc(args.join(' '))}]</span>`);
}

function cHcitool(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: hcitool scan|inq</span>');
    return;
  }
  if (args[0] === 'scan') {
    ln('<span class="of">Scanning...</span>');
    ln('<span class="of">  72:6E:46:65:72:66  ANDROID BT</span>');
    ln('<span class="of">  22:C5:96:08:5D:32  SCH-I535</span>');
    completed[118] = true; updateProgress();
    return;
  }
  if (args[0] === 'inq') {
    ln('<span class="of">Inquiring...</span>');
    ln('<span class="of">  24:C6:96:08:5D:33  clock offset: 0x4e8b   class: 0x5a020c</span>');
    ln('<span class="of">  76:6F:46:65:72:67  clock offset: 0x21c0   class: 0x5a020c</span>');
    return;
  }
  ln('<span class="inf">Usage: hcitool scan|inq</span>');
}

function cSdptool(args) {
  if (!args.length || args[0] !== 'browse' || !args[1]) {
    ln('<span class="inf">Usage: sdptool browse &lt;MACaddress&gt;</span>');
    return;
  }
  const mac = esc(args[1]);
  ln(`<span class="of">Browsing ${mac}...</span>`);
  ln('<span class="of">Service RecHandle: 0x10002</span>');
  ln('<span class="of">Service Class ID List:</span>');
  ln('<span class="of">  "" (0x1800)</span>');
  ln('<span class="of">Protocol Descriptor List:</span>');
  ln('<span class="of">  "L2CAP" (0x0100)</span>');
  ln('<span class="of">    PSM: 31</span>');
  ln('<span class="of">  "ATT" (0x0007)</span>');
  ln('<span class="of">    uint16: 0x1</span>');
  ln('<span class="of">    uint16: 0x5</span>');
}

function cL2ping(args) {
  if (!args.length) {
    ln('<span class="inf">Usage: l2ping &lt;MACaddress&gt; [-c count]</span>');
    return;
  }
  const mac = esc(args[0]);
  ln(`<span class="of">Ping: ${mac} from 10:AE:60:58:F1:37 (data size 44)...</span>`);
  ln(`<span class="of">44 bytes  ${mac}  id 0  time 37.57ms</span>`);
  ln(`<span class="of">44 bytes  ${mac}  id 1  time 27.23ms</span>`);
  ln(`<span class="of">44 bytes  ${mac}  id 2  time 27.59ms</span>`);
  ln(`<span class="of">44 bytes  ${mac}  id 3  time 28.04ms</span>`);
  ln('<span class="suc">✔ Device is active and within range.</span>');
}
