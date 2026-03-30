/* ════════════════════════════════════════════════════════════════════════════
   COMMANDS — Challenge & Boss Fight system
   ════════════════════════════════════════════════════════════════════════════ */

function cChallenge(args) {
  if (!args.length) {
    ln('<span class="hi">Available Challenges:</span>');
    BOSS_CHALLENGES.forEach(bc => {
      ln(`<span class="inf">  challenge ${bc.part} · ${bc.title}</span>`);
    });
    return;
  }
  const chapter = parseInt(args[0]);
  const boss    = BOSS_CHALLENGES.find(b => b.part === chapter);
  if (!boss) { er(`No challenges for chapter ${chapter}`); return; }

  blk();
  ln(`<span class="hi">═══════════════════════════════════════════════════════</span>`);
  ln(`<span class="hi">📖 ${boss.title}</span>`);
  ln(`<span class="hi">═══════════════════════════════════════════════════════</span>`);
  blk();
  ln(`<span class="inf">${boss.description}</span>`);
  blk();
  ln(`<span class="hi">Practice Challenges:</span>`);
  boss.challenges.forEach(ch => {
    ln(`<span class="cmd">  ${ch.task}. ${ch.hint}</span>`);
    ln(`<span class="of">     $ ${ch.cmd}</span>`);
  });
  blk();
  ln(`<span class="hi">${boss.boss.name}</span>`);
  ln(`<span class="inf">${boss.boss.description}</span>`);
  ln(`<span class="inf">${boss.boss.hint}</span>`);
  blk();
}

function cBoss() {
  blk();
  ln(`<span class="hi">╔═══════════════════════════════════════════════════════════════╗</span>`);
  ln(`<span class="hi">║           ⚔️  BOSS FIGHTS - CHAPTER CHALLENGES  ⚔️           ║</span>`);
  ln(`<span class="hi">╚═══════════════════════════════════════════════════════════════╝</span>`);
  blk();

  BOSS_CHALLENGES.forEach(boss => {
    ln(`<span class="hi">Part ${boss.part}: ${boss.title}</span>`);
    ln(`<span class="inf">Status: ${boss.completed ? '✅ COMPLETED' : '🔒 LOCKED'}</span>`);
    ln(`<span class="inf">Difficulty: ${boss.part === 1 ? '★★★☆☆' : boss.part === 5 ? '★★★★★' : '★★★★☆'}</span>`);
    ln(`<span class="cmd">Command: challenge ${boss.part}</span>`);
    blk();
  });

  ln(`<span class="inf">Type <span class="hi">challenge [1-7]</span> to view specific challenges</span>`);
  blk();
  ln(`<span class="of">Progress: ${completed.filter(Boolean).length}/51 exercises completed</span>`);
}
