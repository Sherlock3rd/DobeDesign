(() => {
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#menu');
  const game = $('#game');
  const choiceLayer = $('#choiceLayer');
  const choicePanel = $('#choicePanel');
  const speaker = $('#speaker');
  const line = $('#line');
  const continueBtn = $('#continueBtn');
  const headerMode = $('#headerMode');
  const speechBubble = $('#speechBubble');
  const bubbleName = $('#bubbleName');
  const bubbleText = $('#bubbleText');
  const bubbleAvatar = $('#bubbleAvatar');
  const dialogueAvatar = $('#dialogueAvatar');
  const ballotBoard = $('#ballotBoard');
  const ballotStrip = $('#ballotStrip');
  const ballotTurn = $('#ballotTurn');
  const ballotNote = $('#ballotNote');
  const liveA = $('#liveA');
  const liveB = $('#liveB');

  const modeNames = {
    baseline: '旧规点票',
    stand: '公开站边',
    sway: '桌边争取',
    mission: '领队领命'
  };
  const openLines = [
    ['杰森', '法槌落定，议会开始！'],
    ['杰森', '德拉尼炸了商业街，一间铺子，三条人命。小子们，我们该怎么算这笔账？'],
    ['杰森', '十几年了，他们不是没留下血债。但这一次，他们把灰溪镇的普通人也拖了进来。'],
    ['杰森', '桌上有两条路：暗中出手，先切断他们的武器和退路。'],
    ['杰森', '或者全面开战，今晚就去把那几个凶手揪出来。'],
    ['杰森', '帮徽都拿出来。等我点到名字，一个一个往桌上放。']
  ];
  const portraitIndex = { 杰森: 0, 伊摩: 1, 卡莱布: 2, 科尔: 3, 博姆: 4, 小八: 5, 瑞秋: 6, 你: 7 };
  const state = { mode: '', step: 0, lines: [], choice: false, winner: '', balloting: false, timer: null, currentWho: '杰森' };

  const voteLines = {
    伊摩: { a: '我投暗中突破。先把该杀的人找准。' },
    卡莱布: { a: '暗中突破。别再让镇上的人替我们挨枪。' },
    科尔: { a: '我的徽章放这边。先断他们的路。' },
    博姆: { b: '全面反击。今晚就把账算清。' },
    小八: { b: '我投全面反击。让他们记住灰烬之子。' },
    瑞秋: { b: '全面反击。退一步，他们就会再踩一步。' },
    你: { a: '我的票给暗中突破。', b: '我的票给全面反击。' }
  };

  const actionData = {
    a: [
      { name: '仓库渗透', desc: '夜间潜入，标记并炸毁德拉尼的武器储藏点。', meta: '潜行 / 爆破 · 带回枪械材料', map: '商业街后巷', goal: '标记 3 个武器箱' },
      { name: '盯梢账房', desc: '跟踪德拉尼账房，找到他们在灰溪镇的安全屋。', meta: '跟踪 / 隐蔽 · 找出据点入口', map: '灰溪镇', goal: '保持在目标 35 米内' }
    ],
    b: [
      { name: '公路截击', desc: '追击德拉尼补给车，在其抵达据点前完成截停。', meta: '载具追逐 / 枪战 · 带回车辆零件', map: '灰溪公路', goal: '在 04:00 内截停车队' },
      { name: '车厂突袭', desc: '正面攻入废弃车厂，清除守卫并摧毁改装车辆。', meta: '正面枪战 / 摧毁 · 带回枪械材料', map: '废弃车厂', goal: '清除 8 名守卫' }
    ]
  };

  function seats() {
    return [...document.querySelectorAll('.seat')];
  }

  function portraitClass(who) {
    return `p${portraitIndex[who] ?? 0}`;
  }

  function setPortrait(element, who) {
    element.classList.remove('p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7');
    element.classList.add('portrait', portraitClass(who));
  }

  function setSeat(who, kind = '') {
    const element = document.querySelector(`.seat[data-who="${who}"]`);
    if (!element) return;
    element.classList.remove('vote-a', 'vote-b', 'swing', 'changed');
    const mark = element.querySelector('.seat-vote');
    if (mark) mark.textContent = '';
    if (!kind) return;
    kind.split(/\s+/).filter(Boolean).forEach((className) => element.classList.add(className));
    if (mark) mark.textContent = kind.includes('vote-a') ? '潜' : kind.includes('vote-b') ? '战' : '';
  }

  function clearBallot() {
    if (state.timer) clearTimeout(state.timer);
    state.timer = null;
    state.balloting = false;
    seats().forEach((element) => {
      element.classList.remove('vote-a', 'vote-b', 'swing', 'changed', 'active');
      const mark = element.querySelector('.seat-vote');
      if (mark) mark.textContent = '';
    });
    $('#countA').textContent = '未开票';
    $('#countB').textContent = '未开票';
    liveA.textContent = '0';
    liveB.textContent = '0';
    ballotBoard.classList.remove('show');
    ballotStrip.innerHTML = '';
  }

  function dots(active, total = 6) {
    $('#progress').innerHTML = Array.from({ length: total }, (_, index) => `<i class="dot ${index < active ? 'on' : ''}"></i>`).join('');
  }

  function positionBubble(who) {
    const stage = document.querySelector('.stage');
    const avatar = document.querySelector(`.seat[data-who="${who}"] .avatar`);
    if (!stage || !avatar || !game.classList.contains('active')) return;
    const stageRect = stage.getBoundingClientRect();
    const avatarRect = avatar.getBoundingClientRect();
    const bubbleRect = speechBubble.getBoundingClientRect();
    const rawX = avatarRect.left + avatarRect.width / 2 - stageRect.left;
    const halfBubble = bubbleRect.width / 2;
    const safeX = Math.min(stageRect.width - halfBubble - 12, Math.max(halfBubble + 12, rawX));
    const bubbleBottom = Math.max(bubbleRect.height + 14, avatarRect.top - stageRect.top - 10);
    const renderedLeft = safeX - halfBubble;
    const tailX = Math.min(bubbleRect.width - 24, Math.max(24, rawX - renderedLeft));
    speechBubble.style.left = `${safeX}px`;
    speechBubble.style.top = `${bubbleBottom}px`;
    speechBubble.style.setProperty('--tail-x', `${tailX}px`);
    speechBubble.className = 'speech-bubble';
  }

  function setDialogue(who, text) {
    state.currentWho = who;
    speaker.textContent = who;
    line.textContent = text;
    bubbleName.textContent = who;
    bubbleText.textContent = text;
    setPortrait(dialogueAvatar, who);
    setPortrait(bubbleAvatar, who);
    seats().forEach((element) => element.classList.toggle('active', element.dataset.who === who));
    positionBubble(who);
    requestAnimationFrame(() => positionBubble(who));
  }

  function start(mode) {
    clearBallot();
    state.mode = mode;
    state.step = 0;
    state.choice = false;
    state.winner = '';
    choiceLayer.classList.remove('show');
    $('#whisper').classList.remove('show');
    continueBtn.style.visibility = 'visible';
    menu.style.display = 'none';
    game.classList.add('active');
    headerMode.textContent = modeNames[mode];
    if (mode === 'baseline') state.lines = openLines;
    if (mode === 'stand') state.lines = [
      openLines[0], openLines[1],
      ['伊摩', '等他们经过小镇再动手。我们只杀该杀的人，别再把灰溪镇拖进来。'],
      ['博姆', '他们已经踩进我们的地盘。今天不正面还手，明天死的还是镇上的人。'],
      ['杰森', '两边的话都说完了。把帮徽拿出来——新人最后一个投。']
    ];
    if (mode === 'sway') state.lines = [
      openLines[0], openLines[1],
      ['伊摩', '我支持暗中突破。少流无谓的血，把刀用在真正的目标上。'],
      ['博姆', '我支持全面反击。让德拉尼知道，碰我们的人就得付出代价。'],
      ['杰森', '科尔和瑞秋还没拿定主意。开票前，我只准你找一个人说最后一句。']
    ];
    if (mode === 'mission') state.lines = [
      openLines[0], openLines[1],
      ['伊摩', '先切断他们的武器和联络线，再决定从哪儿下刀。'],
      ['博姆', '别绕了。正面打垮他们，兄弟们才知道这票投得值。'],
      ['杰森', '先定打法。哪边赢，我就把哪边的行动名单摊在桌上。']
    ];
    $('#flowLabel').textContent = mode === 'baseline'
      ? '会规：宣案 · 逐席落徽 · 落槌 · 领命'
      : mode === 'stand'
        ? '会规：双方发言 · 公开站边 · 逐席落徽 · 领命'
        : mode === 'sway'
          ? '会规：双方发言 · 一次争取 · 逐席落徽 · 领命'
          : '会规：先定打法 · 逐席唱票 · 摊开行动名单 · 领命';
    renderLine();
  }

  function renderLine() {
    dots(state.step + 1, state.lines.length + 2);
    const item = state.lines[state.step];
    setDialogue(item[0], item[1]);
    continueBtn.textContent = state.step === state.lines.length - 1 ? '拿出帮徽 ↵' : '继续 ↵';
  }

  function advance() {
    if (state.choice || state.balloting) return;
    if (state.step < state.lines.length - 1) {
      state.step += 1;
      renderLine();
    } else {
      showModeChoice();
    }
  }

  function showChoice(title, description, items, handler) {
    choicePanel.innerHTML = `<h2>${title}</h2><p>${description}</p><div class="choices">${items.map((item, index) => `<button class="choice" style="--tone:${item[3] === 'a' ? '#e06155' : '#66a1bd'}" data-pick="${item[3]}"><b>${index + 1}. ${item[0]}</b><span>${item[1]}</span><em>${item[2]}</em></button>`).join('')}</div>`;
    choicePanel.querySelectorAll('[data-pick]').forEach((button) => button.addEventListener('click', () => handler(button.dataset.pick)));
    choiceLayer.classList.add('show');
  }

  function showModeChoice() {
    state.choice = true;
    continueBtn.style.visibility = 'hidden';
    dots(state.lines.length + 1, state.lines.length + 2);
    if (state.mode === 'baseline') showChoice('把你的帮徽放下', '杰森会按照座次逐个点名。轮到谁，谁就把帮徽推向自己支持的提案。', [
      ['推向暗中突破', '等机会，先切断德拉尼的后路。', '你的帮徽刻着：潜', 'a'],
      ['推向全面反击', '现在开战，正面摧毁德拉尼据点。', '你的帮徽刻着：战', 'b']
    ], beginBallot);
    if (state.mode === 'stand') {
      $('#whisper').classList.add('show');
      showChoice('当着所有人的面落徽', '伊摩和博姆已经把立场说在桌上。杰森让你最后一个投。', [
        ['站到暗中突破一边', '把帮徽推到伊摩面前。', '所有人都会记住你站了哪边。', 'a'],
        ['站到全面反击一边', '把帮徽推到博姆面前。', '所有人都会记住你站了哪边。', 'b']
      ], beginBallot);
    }
    if (state.mode === 'sway') showChoice('开票前，你只能找一个人', '话说完就回座位。对方最后把徽章放在哪边，要等点到名字才知道。', [
      ['对科尔说：别把镇民拖进来', '提醒他，报仇不该让灰溪镇替我们流血。', '科尔低头摩挲着帮徽。', 'a'],
      ['对瑞秋说：沉默会招来下一次', '提醒她，不还手只会让德拉尼更加放肆。', '瑞秋把帮徽攥进掌心。', 'b']
    ], beginBallot);
    if (state.mode === 'mission') showChoice('先决定这次怎么打', '落槌后，杰森只会摊开胜方的行动名单。你还要从中领走一项差事。', [
      ['支持暗中突破', '先瓦解武器与联络线，再找出手机会。', '胜方桌上：潜入与盯梢', 'a'],
      ['支持全面反击', '立即强攻，摧毁德拉尼的行动能力。', '胜方桌上：截击与突袭', 'b']
    ], beginBallot);
  }

  function buildBallotOrder(playerSide) {
    return [
      { who: '伊摩', side: 'a' },
      { who: '博姆', side: 'b' },
      { who: '卡莱布', side: 'a' },
      { who: '小八', side: 'b' },
      { who: '科尔', side: 'a', changed: state.mode === 'sway' && playerSide === 'a' },
      { who: '瑞秋', side: 'b', changed: state.mode === 'sway' && playerSide === 'b' },
      { who: '你', side: playerSide }
    ];
  }

  function beginBallot(playerSide) {
    choiceLayer.classList.remove('show');
    $('#whisper').classList.remove('show');
    state.choice = false;
    continueBtn.style.visibility = 'hidden';
    clearBallot();
    state.balloting = true;
    ballotBoard.classList.add('show');
    $('#countA').textContent = '0 票';
    $('#countB').textContent = '0 票';
    const order = buildBallotOrder(playerSide);
    ballotStrip.innerHTML = order.map((vote, index) => `<div class="ballot-token" data-ballot="${index}"><div class="face portrait ${portraitClass(vote.who)}"></div><b>${vote.who}</b><i>待落徽</i></div>`).join('');
    ballotTurn.textContent = '唱票开始';
    ballotNote.textContent = '杰森把法槌横放在桌边。';
    let index = 0;
    let a = 0;
    let b = 0;
    const castNext = () => {
      if (index >= order.length) {
        state.timer = setTimeout(() => finishBallot(playerSide, a, b), 1000);
        return;
      }
      const vote = order[index];
      const sideName = vote.side === 'a' ? '暗中突破' : '全面反击';
      const token = ballotStrip.querySelector(`[data-ballot="${index}"]`);
      if (vote.side === 'a') a += 1;
      else b += 1;
      liveA.textContent = a;
      liveB.textContent = b;
      $('#countA').textContent = `${a} 票`;
      $('#countB').textContent = `${b} 票`;
      setSeat(vote.who, `${vote.side === 'a' ? 'vote-a' : 'vote-b'} ${vote.changed ? 'changed' : ''}`);
      token.classList.add('cast', vote.side);
      token.querySelector('i').textContent = vote.side === 'a' ? '潜' : '战';
      ballotTurn.textContent = `${vote.who} · ${sideName}`;
      ballotNote.textContent = vote.changed
        ? `${vote.who}停了一秒，才把帮徽推向${sideName}。`
        : `${vote.who}把帮徽推向${sideName}。`;
      let spoken = voteLines[vote.who]?.[vote.side] || `我的票给${sideName}。`;
      if (vote.changed && vote.who === '科尔') spoken = '你说得对。报仇，也不能让镇民替我们流血。我的票给暗中突破。';
      if (vote.changed && vote.who === '瑞秋') spoken = '再沉默一次，他们就会再炸一条街。我的票给全面反击。';
      setDialogue(vote.who, spoken);
      index += 1;
      state.timer = setTimeout(castNext, 900);
    };
    state.timer = setTimeout(castNext, 650);
  }

  function finishBallot(playerSide, a, b) {
    state.balloting = false;
    state.winner = playerSide;
    ballotTurn.textContent = '唱票完毕';
    ballotNote.textContent = `杰森复核桌上的七枚帮徽：${a} 比 ${b}。`;
    setDialogue('杰森', `${playerSide === 'a' ? '暗中突破' : '全面反击'}，${a} 比 ${b}。票定了，照这个办。`);
    state.timer = setTimeout(() => {
      ballotBoard.classList.remove('show');
      voteOutcome(playerSide, a, b);
    }, 900);
  }

  function voteOutcome(winner, a, b) {
    state.choice = true;
    choiceLayer.classList.add('show');
    setDialogue('杰森', `${winner === 'a' ? '暗中突破' : '全面反击'}，${a} 比 ${b}。票已经落槌。`);
    choicePanel.innerHTML = `<div class="result show"><div class="eyebrow">THE GAVEL HAS FALLEN</div><h2>${winner === 'a' ? '暗中突破' : '全面反击'} · ${a}:${b}</h2><div class="route">全桌照票执行</div><div class="why">杰森收起法槌，把胜方的行动名单摊在桌面中央。现在需要有人领走第一项差事。</div><div class="actions"><button class="primary" id="chooseAction">查看行动名单</button><button class="secondary" id="replay">收回帮徽，重新开票</button></div></div>`;
    $('#replay').onclick = () => start(state.mode);
    $('#chooseAction').onclick = () => showActionList(winner);
  }

  function showActionList(winner) {
    const list = actionData[winner];
    setDialogue('杰森', '方向是兄弟们定的。第一件差事由你领，挑一张。');
    showChoice(`${winner === 'a' ? '暗中突破' : '全面反击'} · 行动名单`, '杰森把两张行动纸压在法槌下。你只能领走一张。', [
      [list[0].name, list[0].desc, list[0].meta, 'a'],
      [list[1].name, list[1].desc, list[1].meta, 'b']
    ], (pick) => finishAction(winner, pick));
  }

  function finishAction(winner, pick) {
    const job = actionData[winner][pick === 'a' ? 0 : 1];
    setDialogue('杰森', `${job.name}，归你。带上需要的人，别让桌边的兄弟等坏消息。`);
    const extra = `<div class="ballot"><div><b>你领到的差事</b><br>${job.name}</div><div><b>碰头地点</b><br>${job.map}</div><div><b>办妥的标准</b><br>${job.goal}</div><div><b>带回会所</b><br>${job.meta}</div></div>`;
    choicePanel.innerHTML = `<div class="result show"><div class="eyebrow">ROAD ORDERS · GREY CREEK</div><h2>你已领命</h2><div class="route">${winner === 'a' ? '暗中突破' : '全面反击'} · ${job.name}</div>${extra}<div class="why">杰森在行动纸上写下你的名字。会散了，兄弟们开始检查摩托和武器。</div><div class="actions"><button class="primary" id="replay">再开一场议事</button><button class="secondary" id="backMenu">回到会所前厅</button></div></div>`;
    $('#replay').onclick = () => start(state.mode);
    $('#backMenu').onclick = backMenu;
  }

  function backMenu() {
    clearBallot();
    state.choice = false;
    choiceLayer.classList.remove('show');
    game.classList.remove('active');
    menu.style.display = 'block';
    headerMode.textContent = '会所议事准备';
    continueBtn.style.visibility = 'visible';
    $('#whisper').classList.remove('show');
  }

  document.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => start(button.dataset.mode)));
  continueBtn.addEventListener('click', advance);
  $('#menuBtn').addEventListener('click', backMenu);
  document.addEventListener('keydown', (event) => {
    if (!game.classList.contains('active')) return;
    if ((event.key === 'Enter' || event.key === ' ') && !choiceLayer.classList.contains('show')) {
      event.preventDefault();
      advance();
    }
    if (choiceLayer.classList.contains('show') && (event.key === '1' || event.key === '2')) {
      choicePanel.querySelectorAll('[data-pick]')[Number(event.key) - 1]?.click();
    }
  });
  window.addEventListener('resize', () => requestAnimationFrame(() => positionBubble(state.currentWho)));
})();
