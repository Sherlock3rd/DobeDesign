from pathlib import Path
import json

root = Path('docs/reference-briefings/gang-council-voting-minigames')
p = root / 'meeting-timeline.json'
data = json.loads(p.read_text(encoding='utf-8'))
summaries = [
 ('运货考验中遭到追捕与伏击，兄弟出手接应。返镇交货后，科尔通过考验，获得正式成员身份，开始承担帮派事务。', ['运货脱险','返镇验货','授予正式背章'], ['SUP驾驶／后座枪战','帮派树与职级','主线任务'], '会所汇报与转正仪式；尚未明确投票议事。'),
 ('接管改车厂并修好摩托后，爆炸打破平静。帮派召开紧急议会，决定反击；科尔备车备枪、伏击敌方车队，凭战果获得晋升。', ['接管与修车','爆炸后议事','准备并反击','成果认可与晋升'], ['改车厂城建与修车','议会','限时任务','收车／拆车／改装','SUP伏击与QTE'], '已有会议：L09 紧急议会决定反击，具体表现未定。'),
 ('反击后开始扩大经营：接管废车厂，改车赢得兄弟认可，再安排人手生产。处理镇内残余敌情后，汇报成果并继续晋升。', ['接管废车厂','竞速收服兄弟','派遣生产','处理敌情与汇报'], ['废车厂经营','NPC收服／1v1竞速','派遣／自动拆车','首次推关教学'], ''),
 ('押运泄密引出内奸线索。科尔招揽帮手、调查逼供并追击逃亡者，最终处决叛徒；随后接管商业街，继续经营与晋升。', ['调查内奸','追击与处决','接管商业街','经营与晋升'], ['常驻推关','英雄收服与养成','车辆养成','SUP／处决QTE','商业街经营'], ''),
 ('后续填充章节，具体剧情待补。', [], ['待补'], ''),
 ('后续填充章节，具体剧情待补。', [], ['待补'], '')
]
for ch, (summary, beats, systems, meeting) in zip(data['chapters'], summaries):
    ch.update(summary=summary, beats=beats, systems=systems, meeting=meeting)
p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
p=root/'playtest/scope-timeline.js'
s=p.read_text(encoding='utf-8')
s=s.replace("  const slots = D.chapters.flatMap", "  const visibleSlots = new Set(['prologue-end','existing-l09','chapter1-end','chapter2-end','chapter3-end','chapter4-slot','chapter5-slot']);\n  const slots = D.chapters.flatMap")
s=s.replace("chapterId:ch.id, after:e.node})));", "chapterId:ch.id, after:e.node}))).filter(s=>visibleSlots.has(s.id));")
s=s.replace("    const saved = JSON.parse", "    const saved = JSON.parse")
s=s.replace("    if (saved && slots.some", "    if(saved){const migration={'after-report':'prologue-end','after-membership':'prologue-end','after-repair':'existing-l09','after-dispatch':'chapter2-end'};saved.slotId=migration[saved.slotId]||saved.slotId;}\n    if (saved && slots.some")
start=s.index('  const kinds =')
end=s.index('  const root =',start)
old=s[start:end]
sources=old[old.index('  <details class="tl-source-notes">'):old.index('  <a class="tl-next"')]
new='''  const slotHTML = id => {
    const slot=slots.find(s=>s.id===id);
    return `<div class="tl-dropzone" data-slot-id="${slot.id}"><button type="button" class="tl-slot-target" data-move-slot="${slot.id}">＋ ${esc(slot.label)}</button><div class="tl-pin-home"></div></div>`;
  };
  overview.insertAdjacentHTML('beforebegin', `<section id="scope-timeline" class="tl-section" aria-labelledby="tl-title"><div class="eyebrow">第二步 · 一日版本剧情轴</div><h2 id="tl-title">从序章到第五章</h2><p class="tl-lead">第一至第三章已完成，第四、第五章为填充章节。沿剧情向下看，每章只列概述与关键系统。</p>
  <div class="tl-board" role="region" aria-label="序章至第五章纵向剧情轴"><div class="tl-columns">${D.chapters.map((ch,i)=>{
    const boundary=ch.events.filter(e=>e.slot&&visibleSlots.has(e.slot.id)&&e.slot.id!=='existing-l09').map(e=>slotHTML(e.slot.id)).join('');
    return `<section class="tl-chapter ${ch.status==='filler'?'tl-filler':''}" id="tl-${ch.id}"><div class="tl-story-card"><div class="tl-chapter-head"><span>0${i}</span><h3>${ch.name} · ${ch.title}</h3><small>${ch.status==='filler'?'填充章节':i===0?'序章':'已完成'}</small></div><p class="tl-summary">${esc(ch.summary)}</p>${ch.beats.length?`<div class="tl-beats">${ch.beats.map(b=>`<span>${esc(b)}</span>`).join('<i>→</i>')}</div>`:''}<div class="tl-systems"><b>关键系统</b><div>${ch.systems.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>${ch.meeting?`<p class="tl-meeting-note ${i===1?'is-meeting':''}">${esc(ch.meeting)}</p>`:''}${ch.id==='chapter1'?slotHTML('existing-l09'):''}</div>${boundary}</section>`;
  }).join('')}</div></div>
  <p class="tl-hint">◆ PIN 是待讨论的会议位置。可拖动，也可点击虚线位置移动。</p>
  <details class="tl-tools"><summary>调整 PIN / 添加讨论备注</summary><div class="tl-controls"><div class="tl-position"><strong id="pin-position"></strong><span id="pin-status"></span></div><div class="tl-buttons"><button type="button" id="pin-prev">← 前一处</button><button type="button" id="pin-next">后一处 →</button><button type="button" id="pin-lock" class="tl-primary">锚定此位置</button><button type="button" id="pin-reset">回到序章 → 第一章</button></div>
  <div class="tl-selects"><label>选择讨论位置<select id="pin-location" aria-label="选择讨论位置">${slots.map(s=>`<option value="${s.id}">${s.chapter} · ${esc(s.label)}</option>`).join('')}</select></label><button type="button" id="pin-reveal">查看 PIN</button></div>
  <label class="tl-note">讨论备注<input id="pin-note" type="text" maxlength="240" placeholder="这场会议希望带来什么体验？"></label><p id="pin-context"></p><small id="pin-storage"></small><div class="tl-live" role="status" aria-live="polite" id="pin-live"></div></div></details>
'''+sources+'''  <a class="tl-next" href="#design-overview">第三步：讨论实现体验 ↓</a></section>`);
'''
s=s[:start]+new+s[end:]
start=s.index('  function reveal(){')
end=s.index('  function move(',start)
s=s[:start]+"  function reveal(){pin.scrollIntoView({behavior:'auto',block:'center'});}\n"+s[end:]
start=s.index('    const bounds=board.getBoundingClientRect();')
end=s.index('    const z=document.elementFromPoint',start)
s=s[:start]+"    if(e.clientY<65)window.scrollBy(0,-18);else if(e.clientY>innerHeight-65)window.scrollBy(0,18);\n"+s[end:]
p.write_text(s,encoding='utf-8',newline='\n')

# Keep the evidence table, but make the main Markdown narrative chapter-level too.
p=root/'brief.md'
s=p.read_text(encoding='utf-8')
start=s.index('### 现有事件与会议位置')
end=s.index('<!-- STEP3 -->',start)
evidence=s[start:end]
lines=['### 章节剧情概述与关键系统','', '| 章节 | 剧情概述 | 关键系统 |','| --- | --- | --- |']
for ch in data['chapters']:
    lines.append(f"| {ch['name']} · {ch['title']} | {ch['summary']} | {'、'.join(ch['systems'])} |")
lines+=['','页面改为从上到下的章节剧情轴，不再铺开逐节点卡片或横向滚动画布。每章展示剧情概述、简短事件顺序和关键系统；序章的转正仪式、第一章 L09 会议单独标注。','', '活动 PIN 保留，以章节衔接处为主要移动位置；第一章另保留改造 L09 的位置。详细定位工具、备注和来源默认收起。旧章内细分位置映射到所在章节的衔接位置，保持本机备注与锚定状态。','', '<details>','<summary>展开原始事件依据与版本差异</summary>','',evidence,'</details>','']
s=s[:start]+'\n'.join(lines)+'\n'+s[end:]
p.write_text(s,encoding='utf-8',newline='\n')
