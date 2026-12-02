/* Presentation only: consumes real votes; never changes vote or mission state. */
(() => {
  const game=document.querySelector('#game'),stage=document.querySelector('.stage');
  const toolbar=document.createElement('nav');
  toolbar.className='vote-view-toolbar';toolbar.setAttribute('aria-label','看票方式');
  toolbar.innerHTML='<span>看票方式</span><button data-view="line" aria-pressed="true">对抗线</button><button data-view="split" aria-pressed="false">两边落徽</button><button data-view="seats" aria-pressed="false">席位举徽</button>';
  game.prepend(toolbar);
  const deck=document.createElement('section');deck.id='voteView';deck.className='vote-view';deck.setAttribute('aria-label','议会票数');
  stage.after(deck);
  game.append(document.querySelector('#choiceLayer'));
  let style='line',votes=[],total=7,label='尚未表态',phase='idle',previousX=50;
  const portraits={杰森:0,伊摩:1,卡莱布:2,科尔:3,博姆:4,小八:5,瑞秋:6,你:7};
  const people=['伊摩','博姆','卡莱布','小八','科尔','瑞秋','你'];
  const badge=v=>`<span class="view-badge ${v.side}" title="${v.who}：${v.side==='a'?'暗中突破':'全面反击'}"><i class="portrait p${portraits[v.who]}"></i><b>${v.who}</b></span>`;
  function render(){
    const a=votes.filter(v=>v.side==='a').length,b=votes.filter(v=>v.side==='b').length;
    const score=`<div class="view-caption"><strong class="red">暗中突破 <b>${a}</b></strong><span>${label}${phase==='idle'?'':` · ${votes.length}/${total}${phase==='forecast'?' 人表态':' 席已落徽'}`}</span><strong class="blue"><b>${b}</b> 全面反击</strong></div>`;
    if(style==='line'){
      // Fixed -7..7 range: one vote moves one division, independent of votes cast.
      const x=50+(b-a)/7*50,from=previousX;previousX=x;
      deck.innerHTML=score+`<div class="contest-track" role="img" aria-label="暗中突破${a}票，全面反击${b}票，差${Math.abs(a-b)}${phase==='forecast'?'人':'票'}"><div class="track-a"></div><div class="track-b"></div><div class="advantage ${a>b?'a':'b'}" style="left:${Math.min(x,50)}%;width:${Math.abs(x-50)}%"></div><span class="center-tick"></span><span class="contest-marker" style="left:${x}%;--from:${from}%">◆</span></div><div class="line-key"><span>← 暗中突破领先</span><span>${a===b?'双方持平':`${a>b?'暗中突破':'全面反击'}领先 ${Math.abs(a-b)} ${phase==='forecast'?'人':'票'}`}</span><span>全面反击领先 →</span></div>`;
    } else if(style==='split'){
      deck.innerHTML=score+`<div class="split-trays"><div class="tray a">${votes.filter(v=>v.side==='a').map(badge).join('')||'<small>尚无人落徽</small>'}</div><div class="tray b">${votes.filter(v=>v.side==='b').map(badge).join('')||'<small>尚无人落徽</small>'}</div></div>`;
    } else {
      deck.innerHTML=score+`<p class="seat-guide">看桌边的帮徽：<b class="red">潜</b> 暗中突破 · <b class="blue">战</b> 全面反击 · ${phase==='forecast'?'虚线是会前表态，尚未正式落徽':'未举徽者不计入已投票'}</p>`;
    }
    game.dataset.voteView=style;
    toolbar.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.view===style)));
    people.forEach(who=>{
      const seat=document.querySelector(`.seat[data-who="${who}"]`),v=votes.find(v=>v.who===who);
      seat.classList.remove('view-a','view-b','view-forecast');
      if(v){seat.classList.add(`view-${v.side}`);if(phase==='forecast')seat.classList.add('view-forecast');}
      const mark=seat.querySelector('.seat-vote');mark.textContent=v?(v.side==='a'?'潜':'战'):'';
    });
  }
  toolbar.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{style=btn.dataset.view;render();});
  window.CouncilVoteView={
    reset(mode){style=mode==='baseline'?'split':mode==='sway'?'line':'seats';votes=[];phase='idle';label='尚未表态';render();},
    update(list,text,kind='ballot'){votes=list.slice();phase=kind;label=text;render();}
  };
  render();
})();
