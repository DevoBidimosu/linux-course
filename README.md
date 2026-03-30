# Kali Terminal Emulator

An interactive browser-based terminal emulator covering all 17 chapters of
*Linux Basics for Hackers* by OccupyTheWeb. Practice real Kali Linux commands,
track your progress through 135 exercises, and complete boss-fight challenges —
no VM required.

---

## Quick Start

```
Open index.html in any modern browser. No build step, no server, no dependencies.
```

---

## Features

- **135 exercises** across chapters 1–17 with auto-check on command execution
- **Summarized and Detailed sidebar views** — toggle between a quick overview and full exercise descriptions
- **Progress bar** tracking completed exercises out of 135
- **17 Boss Fight challenges** — one per chapter, multi-step completion tasks
- **Virtual filesystem** — a simulated `/root` directory tree you can navigate with `cd`, `ls`, `cat`, `mkdir`, `cp`, `mv`, `rm`
- **Pipe and redirection support** — `cmd | grep pattern`, `cmd > file`, `cmd >> file`
- **Tab completion** on filesystem paths
- **Command history** — ↑/↓ arrow keys
- **9 colour themes** — Dracula, Matrix (with rain), Tokyo Night, Gruvbox, Nord, Catppuccin, One Dark, Monokai, Solarized
- **Resizable sidebar** — drag the handle, minimize, or close
- **Keyboard shortcuts** — `Ctrl+L` clear, `Ctrl+C` cancel, `Alt+T` theme picker

---

## File Structure

```
kali-terminal/
├── index.html               # Entry point — loads all modules, bootstraps the app
├── README.md                # This file
├── css/
│   ├── themes.css           # CSS custom-property rulesets for all 9 colour themes
│   ├── layout.css           # Sidebar + terminal split layout, resize handle
│   └── components.css       # Exercise cards, progress bar, buttons, quick-ref grid
└── js/
    ├── data.js              # All static data: THEMES, BOSS_CHALLENGES, EXERCISE_DATA,
    │                        #   REFERENCE_DATA, virtual filesystem tree, ENV_VARS
    ├── state.js             # Mutable globals: cwd, completed[], userVars,
    │                        #   histsizeVal, ps1Val, iMode (interactive cat>)
    ├── utils.js             # DOM refs, ln()/er()/blk() output helpers,
    │                        #   res() path resolver, getN() node getter, setN() node setter
    ├── theme.js             # Theme application, matrix rain canvas animation
    ├── sidebar.js           # Sidebar interactions, view toggle,
    │                        #   renderSummaryExercises(), renderDetailedExercises(),
    │                        #   toggleExercise(), updateProgress()
    ├── processor.js         # Input parser — handles pipes, redirections,
    │                        #   VAR=value assignments, PATH=$PATH: appends,
    │                        #   tab-complete (tabC), interactive cat> mode, proc()
    ├── events.js            # Keyboard event listeners (Enter, ↑↓ history,
    │                        #   Tab, Ctrl+L, Ctrl+C, Ctrl+D, Alt+T)
    └── commands/
        ├── ch1.js           # pwd, whoami, ls, cd, cat, touch, mkdir, cp, mv,
        │                    #   rm, rmdir, find, locate, whereis, which
        ├── ch2.js           # head, tail, nl, more, less, grep, sed
        ├── ch3.js           # ifconfig, iwconfig, dhclient, dig
        ├── ch4.js           # apt-cache, apt-get, git
        ├── ch5.js           # chmod, chown, chgrp, umask, find SUID/SGID
        ├── ch6.js           # ps, top, nice, renice, kill, killall, fg, at, sleep
        ├── ch7.js           # env, set, export, unset, handleVarAssign,
        │                    #   handlePathAppend (PS1, HISTSIZE, PATH, user vars)
        ├── ch8.js           # bash scripting: cat>, chmod 755, ./script,
        │                    #   nmap MySQL scanner
        ├── ch9.js           # tar, gzip, gunzip, bzip2, bunzip2,
        │                    #   compress, uncompress, dd
        ├── ch10.js          # ls /dev, fdisk, lsblk, mount, umount, df, fsck
        ├── ch11.js          # locate rsyslog, cat rsyslog.conf, logrotate,
        │                    #   service, shred
        ├── ch12.js          # service apache2/ssh/mysql/postgresql, mysql
        │                    #   interactive, msfconsole/msfdb
        ├── ch13.js          # traceroute, proxychains, service tor, openvpn
        ├── ch14.js          # iwlist, nmcli, airmon-ng, airodump-ng,
        │                    #   aireplay-ng, aircrack-ng, hciconfig, hcitool,
        │                    #   sdptool, l2ping
        ├── ch15.js          # uname, sysctl, lsmod, modinfo, modprobe,
        │                    #   insmod, rmmod, dmesg
        ├── ch16.js          # crontab -e/-l/-r, update-rc.d, rcconf, leafpad
        ├── ch17.js          # python3, pip3, socket scripts, ftp scripts,
        │                    #   nmap scripting
        └── challenges.js    # Boss fight tracker and completion logic
```

---

## Chapter Coverage

| # | Chapter | Key Commands |
|---|---------|-------------|
| 1 | The Hacker's Toolkit | pwd, whoami, ls, cd, cat, touch, mkdir, cp, mv, rm, find, locate |
| 2 | Text Manipulation | head, tail, nl, more, less, grep, sed |
| 3 | Networking | ifconfig, iwconfig, dhclient, dig |
| 4 | Software Management | apt-cache, apt-get, git clone |
| 5 | File Permissions | chmod, chown, chgrp, umask, find SUID |
| 6 | Process Management | ps, top, nice, renice, kill, killall, fg, at, sleep |
| 7 | Environment Variables | env, set, export, unset, PS1, HISTSIZE, PATH |
| 8 | Bash Scripting | cat>, chmod 755, ./script, read, nmap scanner |
| 9 | Compression & Archiving | tar, gzip, gunzip, bzip2, bunzip2, dd |
| 10 | Filesystem & Devices | ls /dev, fdisk, lsblk, mount, umount, df, fsck |
| 11 | The Logging System | rsyslog, logrotate, service, shred |
| 12 | Using & Abusing Services | apache2, ssh, mysql, postgresql, msfconsole |
| 13 | Secure & Anonymous | traceroute, proxychains, tor, openvpn |
| 14 | Wireless Networks | airmon-ng, airodump-ng, aireplay-ng, aircrack-ng, hcitool |
| 15 | Kernel & LKMs | uname, sysctl, lsmod, modinfo, modprobe, dmesg |
| 16 | Job Scheduling | crontab, update-rc.d, rcconf |
| 17 | Python Scripting | python3, pip3, socket, ftplib, nmap scripting |

---

## How the Exercise Auto-Check System Works

Every exercise in `EXERCISE_DATA` (defined in `js/data.js`) has a zero-based array index
(`num - 1`). When the matching command is successfully run in the terminal, the
relevant handler calls:

```js
completed[idx] = true;
updateProgress();
```

`updateProgress()` (in `sidebar.js`) recalculates the percentage, updates the progress
bar fill and counter, and re-renders both the summarized and detailed exercise lists so
the completed item gains the `.completed` CSS class immediately.

Users can also manually tick/untick any exercise by clicking the checkbox in the
Detailed view — this calls `toggleExercise(i)`.

---

## How to Add a New Chapter

1. Create `js/commands/chN.js` following the same pattern as existing files.
2. Add a `<script src="js/commands/chN.js"></script>` tag in `index.html` in load order.
3. Add exercises to the `EXERCISE_DATA` array in `data.js` with the correct `chapter: N`.
4. Add a boss challenge object to `BOSS_CHALLENGES` in `data.js`.
5. Add a Quick Reference entry in the summarized view section of `index.html`.
6. Register new command names in the `CMD_SET` constant in `processor.js`.
7. Add `case 'commandname': cMyCmd(args); break;` in the `proc()` switch in `processor.js`.
8. Update the hardcoded total in `updateProgress()` from `/ 135` to the new total, and
   update the `<span id="progressText">0 / 135</span>` initial value in `index.html`.

---

## Known Bugs

### 1 — `passwords.lst` not in virtual filesystem *(fixed in this version)*
**Severity:** Medium
`cat passwords.lst`, `more passwords.lst`, `nl passwords.lst`, `grep 123 passwords.lst`
all returned "No such file or directory" because the file was never added to the virtual
filesystem in `data.js`. Fixed by intercepting the filename in `cCat()` (ch1.js) and
`getFileLines()` (ch2.js) before the `res()` call, returning synthetic content.

### 2 — `chgrp` shared `completed` index with `chown` *(fixed in this version)*
**Severity:** Medium
`cChgrp()` in `ch5.js` was calling `completed[19]` (the `chown` index) instead of
`completed[40]`. Running `chgrp` re-checked the chown exercise and left the chgrp
exercise permanently unchecked. Fixed — `chgrp` now correctly marks `completed[40]`.

### 3 — `chmod` UGO method never checked off *(fixed in this version)*
**Severity:** Medium
`cChmod()` marked `completed[18]` for *all* chmod calls, regardless of whether the
octal or symbolic UGO method was used. The UGO exercise (idx 39, exercise 40) could
never be completed. Fixed — octal mode marks `completed[18]`, UGO mode marks `completed[39]`.

### 4 — `umask` view-only call never checked off *(fixed in this version)*
**Severity:** Low
Running `umask` with no arguments (exercise 39) output the current mask but never
set `completed[38]`. The set-mask path (`umask 022`) did mark `completed[20]`, which
is the `find SUID` index — also wrong. Fixed — no-arg `umask` now marks `completed[38]`.

### 5 — `ch16.js` missing entirely *(fixed in this version)*
**Severity:** High
`index.html` loaded `js/commands/ch16.js` but the file did not exist in the project.
All Chapter 16 commands (`crontab`, `update-rc.d`, `rcconf`, `leafpad`) silently
produced no output. File added.

### 6 — Hardcoded progress total
**Severity:** Low
The progress counter and bar use a hardcoded `/ 135` in `sidebar.js` and in the
`<span id="progressText">` initial value in `index.html`. Adding or removing exercises
in `data.js` without updating these will show a wrong total. Should be driven by
`EXERCISE_DATA.length` dynamically.

### 7 — Progress not persisted across page refresh
**Severity:** Medium
`completed[]` lives in `js/state.js` as a plain in-memory array. Refreshing the page
resets all progress to zero. There is no `localStorage` save/restore. See Improvements.

### 8 — Multi-stage pipes not supported
**Severity:** Low
`processor.js` explicitly rejects pipes with more than one `|`:
`if (pts.length !== 2) { er('Multi-stage pipes not supported'); return; }`
Commands like `ps aux | grep root | grep -v bash` will error. Fine for the book's
exercises but worth noting.

---

## Potential Improvements

### High Priority

**Persist progress to localStorage**
```js
// In updateProgress() — save after every change
localStorage.setItem('kali-terminal-progress', JSON.stringify(completed));

// In init — restore on load
const saved = localStorage.getItem('kali-terminal-progress');
if (saved) { const arr = JSON.parse(saved); arr.forEach((v,i) => completed[i] = v); }
```

**Add `/etc/snort/snort.conf` to the virtual filesystem**
Several Chapter 2 exercises (`nl /etc/snort/snort.conf | grep output`, `tail -20`,
`head -20`, `sed s/mysql/MySQL/g`) return "No such file". The file needs adding to
the `filesystem` object in `data.js` with realistic content (~520 lines, matching the
book's line numbers).

**Drive progress total dynamically**
Replace the hardcoded `135` in `sidebar.js` `updateProgress()` and in
`index.html`'s `<span id="progressText">` with `EXERCISE_DATA.length`.

### Medium Priority

**Add a Reset Progress button**
A button in the sidebar footer that calls `completed.fill(false)` and `updateProgress()`
so users can restart without refreshing.

**Sidebar content scrolling on small screens**
The sidebar content can overflow on short viewports. Adding
`overflow-y: auto; max-height: calc(100vh - 160px)` to `.sidebar-content` in `layout.css`
fixes this.

**Extend tab-completion to command names**
Currently `tabC()` only completes filesystem paths. It could also complete command names
when the input has no space yet, using the `CMDS` array that already exists in `processor.js`.

**`top` live refresh**
`cTop()` renders a static snapshot. It could use `setInterval` with randomised CPU/MEM
values to simulate a live updating display, clearing and re-rendering every 2 seconds,
stopped by any subsequent keypress.

### Low Priority

**Multi-stage pipe support**
Extend `handlePipe()` in `processor.js` to chain more than two commands by reducing
the output array through each subsequent stage.

**`ps aux | grep [pattern]` broader detection**
Currently only `ps aux | grep bash` marks exercise 22 (idx 22). Any `ps aux | grep X`
should count — the detection condition could be loosened to just check that the left
side is `ps aux` regardless of the grep pattern.

**Matrix rain theme teardown**
The matrix rain `setInterval` in `theme.js` should be explicitly cleared when switching
away from the matrix-rain theme to avoid a backgrounded animation loop.

**Chapter 17 Python interactive mode**
The `python3` command drops straight to script execution. A simulated `>>>` REPL mode
(like the existing MySQL and msfconsole interactive modes) would round out Ch17.

**Sound effects (optional)**
A subtle keyclick and "exercise complete" chime using the Web Audio API would improve
the gamification feel without any external dependencies.
