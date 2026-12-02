"""Build the lobby's CP discussion from the current section of brief.md."""
from pathlib import Path
import json
import re
from html import escape
import markdown

ROOT = Path(__file__).resolve().parent
whole = (ROOT / 'brief.md').read_text(encoding='utf-8')
source = whole.split('<!-- CP-ANALYSIS -->')[-1].split('<!-- HISTORICAL-REFERENCE -->')[0]
sections = re.split(r'^## ', source, flags=re.M)[1:]

def render(text):
    html = markdown.markdown(text, extensions=['tables'])
    html = html.replace('src="assets/', 'loading="lazy" src="../assets/')
    html = html.replace('<table>', '<div class="cp-table"><table>').replace('</table>', '</table></div>')
    html = re.sub(r'<a href="(https:[^"]+)"', r'<a target="_blank" rel="noopener" href="\1"', html)
    def figure(match):
        attrs = match.group(1)
        caption = re.search(r'alt="([^"]+)"', attrs).group(1)
        return f'<figure class="cp-proof"><img {attrs} /><figcaption>{caption} · 官方来源与映射见下文</figcaption></figure>'
    html = re.sub(r'<p><img ([^>]+) /></p>', figure, html)
    return html

intro = '''<header class="cp-intro"><span class="eyebrow">第一步 · 讨论系统定位</span>
<h2>会议要长期反复参与，<br>还是逐步引出政令系统？</h2>
<p>先确定会议在成长中的职责，再讨论四个 demo 如何表达体验。两条路线都保留帮派氛围、成员回应与主线收束，区别在于后期让玩家反复做什么。</p>
<span class="cp-status">两条 CP 待讨论 · 尚未选定路线 · 参考核对 2026.11.14</span></header>
<div class="cp-route-grid">
<a class="cp-route cp-route-a" href="#cp-a"><small>CPB · 会议本身常驻</small><h3>持续参与，越来越熟练</h3><p>“我一直在这张桌上参与事务，决定如何落实。”</p><ol><li>首次完整会议</li><li>同规则处理新议题</li><li>熟练后简化呈现</li><li>继续议事，形成政令</li></ol><b>主要矛盾</b><p>流程长，重复负担重；流程短，前期氛围不足。</p><span>展开 CPB ↓</span></a>
<a class="cp-route cp-route-b" href="#cp-b"><small>CPA · 定制会议引出常驻政令</small><h3>从参与走向发布权</h3><p>“我先被带着参与，后来能够为帮派作安排。”</p><ol><li>引导式定制会议</li><li>一次任务 / 奖励分岔</li><li>汇合主线，获得权限</li><li>常驻发布城建 buff</li></ol><b>主要矛盾</b><p>前期与日常可分别设计，但必须建立可信的权力交接。</p><span>展开 CPA ↓</span></a></div>
<p class="cp-caption">原创体验路径示意 · 不是既定阶段数量或开发排期。A/B 是系统定位，顶部四版是同一会议的体验表达。</p>
<nav class="cp-nav" aria-label="系统定位章节"><a href="#cp-common">共同目的</a><a href="#cp-a">B 常驻会议</a><a href="#cp-b">A 定制到政令</a><a href="#cp-compare">横向比较</a><a href="#cp-decision">待讨论结论</a><a href="#design-overview">第二步：看四种表达 ↓</a></nav>'''

ids = ['cp-common', 'cp-a', 'cp-b', 'cp-compare', 'cp-decision']
html = '<section class="cp-discussion" id="meeting-position">' + intro
for i, section in enumerate(sections[:5]):
    heading, body = section.split('\n', 1)
    heading = re.sub(r'^\d+\. ', '', heading)
    if i == 0:
        # The opening question is already stated above; keep all shared assumptions.
        body = body.split('### 术语与共同基础', 1)[1]
        body = '### 术语与共同基础\n' + body
        heading = '两条路线共同要完成什么'
    if i in (1, 2):
        parts = body.split('### 四个设计变量', 1)
        body_html = render(parts[0])
        body_html += '<details class="cp-details"><summary>展开：设计变量、接入范围与验证方法</summary>' + render('### 四个设计变量' + parts[1]) + '</details>'
        if i == 2:
            branch = '''<figure class="cp-fork"><figcaption>原创机制示意 · CPA 候选增量，当前 demo 未实现</figcaption><div class="cp-fork-node">一次真实选择：看清任务与奖励</div><div class="cp-fork-paths"><span>↓<br>任务路径 A<br>实际执行 → 奖励 A</span><span>↓<br>任务路径 B<br>实际执行 → 奖励 B</span></div><div class="cp-fork-node">↓ 完成后汇合主线 ↓</div><div class="cp-fork-node">正式权限节点 → 首次政令 → 城建真实生效</div><p>差异发生在执行与回报；主线仍可收束。还需通过首次政令建立与城建的连接。</p></figure>'''
            body_html = body_html.replace('<h3>Experience Proof', branch + '<h3>Experience Proof')
    else:
        body_html = render(body)
    html += f'<article id="{ids[i]}" class="cp-chapter"><h2>{heading}</h2>{body_html}</article>'
html += '</section>'
archive = '<details class="cp-archive"><summary>展开完整资料：两条长期路线的 CP、变量、接入范围与验证方法</summary>' + html.replace(intro, '') + '</details>'
purpose = whole.split('<!-- STEP1 -->')[1].split('<!-- STEP2 -->')[0]
purpose_parts = re.split(r'^### ', purpose, flags=re.M)
html = '<section class="cp-discussion" id="meeting-position"><header class="cp-intro"><span class="eyebrow">第一步 · 论述设计目的</span>' + render(purpose_parts[0]) + '</header><div class="cp-route-grid">'
for i, part in enumerate(purpose_parts[1:]):
    html += '<div class="cp-route ' + ('cp-route-b' if i == 0 else 'cp-route-a') + '">' + render('### ' + part) + '</div>'
html += '</div><p class="cp-caption">CPA / CPB 仍待确定；两条路线都可引导选择，并收束到同一主线。</p><a href="#scope-timeline">第二步：确认一日版本范围与插入位置 ↓</a></section>'
html = html.replace('CPA / CPB 仍待确定；两条路线都可引导选择，并收束到同一主线。', 'CPA / CPB 是系统路线；本轮以 CP1 作为内容讨论基础。')

format_source = whole.split('<!-- STEP3 -->')[1].split('<!-- STEP4 -->')[0]
format_heading = format_source.split('## ', 1)[1].split('\n', 1)[0]
format_intro = format_source.split('| 形式 |', 1)[0]
format_intro = re.sub(r'^\s*## [^\n]*\n', '', format_intro).strip()
table_rows = []
for line in format_source.splitlines():
    if line.strip().startswith('|'):
        cells = [cell.strip() for cell in line.strip().strip('|').split('|')]
        if cells and not all(set(cell) <= {'-', ':', ' '} for cell in cells):
            table_rows.append(cells)
assert len(table_rows) == 5, 'STEP3 must define CP1 through CP4'
formats_html = '<section id="meeting-formats" class="meeting-formats"><h2>' + escape(format_heading) + '</h2>' + render(format_intro) + '<div class="meeting-format-grid">'
reference_images = {
    'CP1': 'frostpunk2-council.jpg',
    'CP2': 'king-castle-vote-balance.png',
    'CP3': 'kings-dilemma-01.jpg',
    'CP4': 'twilight-imperium-agenda-rules.png',
}
play_modes = {'CP1': 'sway', 'CP2': 'call', 'CP3': 'amend', 'CP4': 'draft'}
legacy_labels = {'CP1': '旧02试玩：一诺换票', 'CP2': '旧01试玩：谁先领头', 'CP3': '旧03试玩：把事安排妥', 'CP4': '旧04试玩：各领其命'}
for row in table_rows[1:]:
    number, name = row[0].split(' ', 1)
    reference = re.match(r'\[([^\]]+)\]\(([^)]+)\)：(.+)', row[3])
    assert reference, f'{number} must define a linked abstract game reference'
    ref_name, ref_url, ref_summary = reference.groups()
    ref_html = (
        '<div class="form-reference">'
        f'<a class="form-reference-image" href="{escape(ref_url, quote=True)}" target="_blank" rel="noopener">'
        f'<img src="../assets/{reference_images[number]}" alt="{escape(ref_name)}参考画面" loading="lazy"></a>'
        f'<div><small>抽象游戏参考</small><h4><a href="{escape(ref_url, quote=True)}" target="_blank" rel="noopener">{escape(ref_name)}</a></h4>'
        f'<p>{escape(ref_summary)}</p></div></div>'
    )
    formats_html += (
        f'<article class="meeting-format-card {number.lower()}"><small>{escape(number)}</small>'
        f'<h3>{escape(name)}</h3><p class="format-experience">{escape(row[1])}</p>'
        f'<p><b>最小过程</b><br>{escape(row[2])}</p>{ref_html}'
        f'<p class="format-prototype"><b>{escape(legacy_labels[number])}</b><br>{escape(row[4])}</p>'
        f'<button type="button" class="form-play" data-play-form="{play_modes[number]}">进入对应试玩 ↗</button></article>'
    )
formats_html += '</div>' + render('每张形式卡都给出抽象游戏参考、旧原型映射和直达试玩入口。试玩入口仍加载旧原型，不代表 CP1–CP4 的新形式已经实现。' + format_source.split('以上四种是形式讨论提案。', 1)[1]) + '<a class="step-next" href="#meeting-content">第四步：讨论具体内容 ↓</a></section>'
content_source = whole.split('<!-- STEP4 -->')[1].split('<!-- CP-ANALYSIS -->')[0]
content_html = '<section id="meeting-content" class="meeting-content">' + render(content_source) + '</section>'
data = json.loads((ROOT / 'meeting-timeline.json').read_text(encoding='utf-8'))
slot_ids = [e['slot']['id'] for c in data['chapters'] for e in c['events'] if 'slot' in e]
assert len(slot_ids) == len(set(slot_ids)) and data['defaultSlot'] in slot_ids
(ROOT / 'playtest/meeting-timeline-data.js').write_text('/* Source: meeting-timeline.json */\nwindow.CouncilTimelineData = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8', newline='\n')

js = '''/* Generated from the current CP section of brief.md. No gameplay changes. */
(() => {
  const overview = document.getElementById('design-overview');
  if (!overview) return;
  overview.insertAdjacentHTML('beforebegin', PROGRESSION_HTML);
  document.querySelector('.dn-footer').insertAdjacentHTML('beforebegin', ARCHIVE_HTML);
  document.querySelector('.menu-head').insertAdjacentHTML('afterend', '<nav class="discussion-steps" aria-label="四步设计讨论"><a href="#meeting-position">01 设计目的</a><a href="#scope-timeline">02 剧情位置</a><a href="#meeting-formats">03 会议形式</a><a href="#meeting-content">04 会议内容</a><a href="#demo-playground">试玩</a></nav>');
  document.querySelector('.menu-head p').textContent = '设计目的 → 剧情位置 → 体验形式 → 会议内容 → 试玩';
  document.querySelector('.dn-jump').setAttribute('href', '#meeting-position');
  document.querySelector('.dn-jump').textContent = '开始讨论 ↓';
  document.querySelector('#design-overview .eyebrow').textContent = '会议形式讨论';
  document.querySelector('#design-overview h2').textContent = '先定形式，再讨论具体议题';
  document.querySelector('#design-overview p').textContent = '围绕当前锚定位置和玩家已有身份，比较四种会议体验形式；随后基于 CP1 展开会议内容讨论。';
  overview.insertAdjacentHTML('afterend', FORMATS_HTML + CONTENT_HTML);
  const grid = document.querySelector('.mode-grid');
  ['sway','call','amend','draft'].forEach(id => grid.append(grid.querySelector('[data-mode="'+id+'"]')));
  document.querySelectorAll('[data-play-form]').forEach(button => button.addEventListener('click', () => {
    const target = grid.querySelector('[data-mode="'+button.dataset.playForm+'"]');
    if (target) target.click();
  }));
  grid.querySelector('[data-mode="sway"] .ref').textContent = '进入试玩 ↗';
  const playground = document.createElement('section');
  playground.id = 'demo-playground'; playground.className = 'demo-playground';
  playground.innerHTML = '<div class="eyebrow">试玩验证 · 放在四步讨论之后</div><h2>试玩现有会议原型</h2><p>旧原型用于体验对照；CP1–CP4 的新形式与原型差距见第三步。</p>';
  playground.append(grid);
  document.querySelector('.dn-shared-notes').before(playground);
  const premise = document.getElementById('design-premise');
  premise.insertAdjacentHTML('afterbegin', '<p class="cp-baseline">CP1 用于本轮内容讨论；CPA / CPB 系统路线仍待讨论。现有原型可供对照，CP1–CP4 的新形式与后续内容链仍需细化。</p>');
})();
'''.replace('PROGRESSION_HTML', json.dumps(html, ensure_ascii=False), 1).replace('ARCHIVE_HTML', json.dumps(archive.replace('id="meeting-position"', 'id="cp-full-analysis"'), ensure_ascii=False), 1).replace('FORMATS_HTML', json.dumps(formats_html, ensure_ascii=False), 1).replace('CONTENT_HTML', json.dumps(content_html, ensure_ascii=False), 1)
(ROOT / 'playtest/progression-notes.js').write_text(js, encoding='utf-8', newline='\n')
print('Generated playtest/progression-notes.js from brief.md')
