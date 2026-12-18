const $ = s => document.querySelector(s);
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  bars: '<path d="M5 20V11M10 20V5M15 20v-7M20 20V8"/>',
  quote: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  reply: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  chart: '<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="4" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><rect x="10" y="10" width="5" height="5" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/>'
};
const ACCT = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  theme: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/>',
  doc: '<path d="M8 3h8l5 5v13H8z"/><path d="M16 3v5h5M10 13h8M10 17h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-.7.6-1.2 1.2-1.2 2.2M12 17h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>'
};
const MARK = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M79.71 54.18 A30 30 0 1 1 64.08 23.51" fill="none" stroke="currentColor" stroke-width="16"/><path d="M70.24 9.8 L79.09 31.49 L56.16 36.28 Z" fill="currentColor"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
const REPLY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v5"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h6"/></svg>';

document.querySelectorAll('i[data-i]').forEach(i => {
  i.outerHTML = `<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i.dataset.i] || ''}</svg></span>`;
});
document.querySelectorAll('.acct-ic[data-ai]').forEach(el => {
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ACCT[el.dataset.ai] || ''}</svg>`;
});
document.querySelectorAll('.mk').forEach(m => { m.innerHTML = MARK; });

$('#acct-name').textContent = 'Maya Chen';
$('#acct-handle').textContent = '@mayabuilt';
$('#acct-ph').textContent = 'M';
$('#queue-count').textContent = '6';
$('#watch-count').hidden = false;
$('#watch-count').textContent = '4';
$('#replies-count').textContent = '3';
$('#saved-count').textContent = '4';
$('#ex-count').textContent = '4';

$('#today-date').textContent = 'Thu 17 Dec';
$('#next-slot').hidden = false;
$('#next-slot').innerHTML = 'Good time to post now: <b>Thu 12pm–4pm</b>. Your posts in this slot get 1.6× your usual views.';
$('#kpis').innerHTML = [
  ['Replies', '18', 'Goal 18/30'],
  ['Posts', '2', 'Yesterday 1'],
  ['Engagement', '41', 'Yesterday 28'],
  ['Follows sent', '3', 'Yesterday 2'],
  ['New followers', '+12', 'Yesterday +8'],
  ['DMs sent', '5', 'Yesterday 3'],
  ['Views', '1,204', 'Yesterday 860'],
  ['ICP replies', '7', 'Yesterday 4']
].map(([k, v, c]) => `<div class="kpi"><span class="k">${k}</span><span class="v">${v}</span><span class="c">${c}</span></div>`).join('');
$('#week').innerHTML = [['Fri', 22], ['Sat', 14], ['Sun', 9], ['Mon', 31], ['Tue', 18], ['Wed', 27], ['Thu', 28]]
  .map(([d, n]) => `<div><b>${n}</b><i style="height:${Math.round(n / 31 * 120)}px"></i>${d}</div>`).join('');
$('#fol-now').textContent = '2,418';
$('#fol-note').textContent = 'Last read today from your profile page.';
$('#fol-kv').innerHTML = '<div><span>Today</span><b>+12</b></div><div><span>Last 7 days</span><b>+64</b></div><div><span>Last 30 days</span><b>+210</b></div>';

const stack = (name, handle, score, when, posts, open) => `<section class="stk ${open ? 'open' : ''}" data-a="${handle}">
  <div class="stkh" role="button" tabindex="0" aria-expanded="${open}">
    <span class="av">${name[0]}</span>
    <span class="sk-who"><b>${name}</b><span class="dim">${handle}</span><span class="chip ${score >= 8 ? 'ok' : 'heat'}">ICP ${score}</span></span>
    <span class="chip new">${posts.length} new post${posts.length > 1 ? 's' : ''}</span><span class="monon">${when}</span>
    <button class="icob doneall" type="button" aria-label="Mark all done">${CHECK}</button>
    <span class="chev" aria-hidden="true">${CHEV}</span></div>
  ${open ? posts.map(t => `<article class="qpost"><p class="txt">${t}</p><span class="monon">${when}</span>
    <a class="icob pri" href="https://x.com" aria-label="Reply on X">${REPLY}</a>
    <button class="icob done" type="button" aria-label="Mark done">${CHECK}</button></article>`).join('') : ''}
</section>`;
$('#queue-n').textContent = '6 posts from 4 people';
$('#queue-list').innerHTML = [
  stack('Agency Kit', '@agencykit', 9, '12m ago', ['Agencies can sell AI agents without doing the building themselves.', 'White-label is how the setup actually closes.'], true),
  stack('North Studio', '@northstudio', 8, '28m ago', ['We stopped pitching chatbots. We sell booked calls.'], false),
  stack('Lena Ops', '@lenaops', 7, '1h ago', ['Write the offer before you hire the closer.'], false),
  stack('Build Room', '@buildroom', 8, '2h ago', ['The demo that closed us was a dashboard, not a slide.'], false)
].join('');

$('#rp-n').textContent = '3 saved';
$('#rp-list').innerHTML = [
  ['What are you building?', 'ExOP X. It drafts the reply, scores who is worth it, and keeps the posts I want to learn from.'],
  ['How much does it cost?', 'The license is $3.99 once. AI usage is billed by the provider you connect.'],
  ['Does it post for me?', 'No. You read the draft, edit it, and post it yourself.']
].map(([t, x], i) => `<article class="rp"><div><b>${t}</b><p class="txt">${x}</p></div>
  <div class="acts"><button class="btn btn-secondary btn-sm" type="button">Copy</button><button class="btn btn-ghost btn-sm" type="button">Edit</button>
  <button class="btn btn-ghost btn-sm" type="button" ${i ? '' : 'disabled'}>↑</button><button class="btn btn-ghost btn-sm" type="button">Delete</button></div></article>`).join('');

const post = (name, handle, kind, tag, color, when, text, note) => `<article class="spost">
  <div><div class="top"><b>${name}</b><span>${handle}</span><span class="chip">${kind}</span><span class="monon">${when}</span></div>
  <p class="txt">${text}</p>
  <div class="tagrow"><span class="tpill"><i class="tdot" style="--c:${color}"></i>${tag}</span><button class="edit-tags" type="button">Edit tags</button></div>
  <button class="noteline" type="button">${NOTE}<b>Notes:</b><span>${note}</span></button></div>
  <div class="acts"><a class="btn btn-ghost btn-sm" href="https://x.com">Open on X</a><button class="btn btn-ghost btn-sm" type="button">Copy</button><button class="btn btn-danger btn-sm" type="button">Delete</button></div>
</article>`;
$('#saved-n').textContent = '4 posts';
$('#tagchips').innerHTML = '<button class="pillf" type="button" aria-pressed="true"><i class="tdot" style="--c:var(--ink-3)"></i>All<span class="cnt">4</span></button>'
  + '<button class="pillf" type="button"><i class="tdot" style="--c:#3d66e0"></i>Hook<span class="cnt">1</span></button>'
  + '<button class="pillf" type="button"><i class="tdot" style="--c:#1f8a45"></i>Offer<span class="cnt">2</span></button>'
  + '<button class="pillf" type="button"><i class="tdot" style="--c:#c98a1a"></i>Proof<span class="cnt">1</span></button>';
$('#saved-list').innerHTML = [
  post('Agency Kit', '@agencykit', 'post', 'Hook', '#3d66e0', '15 Dec, 7:04 PM', 'Agencies can sell AI agents without doing the building themselves.', 'Save this opening'),
  post('North Studio', '@northstudio', 'post', 'Offer', '#1f8a45', '14 Dec, 4:12 PM', 'We sell booked calls, not chatbots.', 'Short offer line'),
  post('Build Room', '@buildroom', 'post', 'Proof', '#c98a1a', '12 Dec, 11:20 AM', 'The demo that closed us was a dashboard, not a slide.', 'Use as proof'),
  post('Lena Ops', '@lenaops', 'post', 'Offer', '#1f8a45', '11 Dec, 9:02 AM', 'Write the offer before you hire the closer.', 'Sequence point')
].join('');

$('#tr-regions').innerHTML = '<button class="pillf" type="button" aria-pressed="true">All<span class="cnt">3</span></button><button class="pillf" type="button">Worldwide<span class="cnt">2</span></button><button class="pillf" type="button">United States<span class="cnt">1</span></button>';
const trendRow = (id, topic, region, time, hint) => `<article class="post trend-item" ${id ? `data-open="${id}"` : ''}>
  <div><div class="top"><b>${topic}</b>${region ? `<span class="chip">${region}</span>` : ''}<span class="monon">${time}</span></div>
  <p class="hint" style="margin-top:4px">${hint}</p></div>
  <div class="side2"><div class="acts"><button class="btn btn-primary btn-sm open-st" type="button">Write drafts</button><a class="btn btn-ghost btn-sm" href="https://x.com">Open on X</a><button class="btn btn-danger btn-sm del" type="button">Delete</button></div></div></article>`;
$('#tr-list').innerHTML = `<div class="sechead monon">Today</div>
  ${trendRow('astra', 'GPT Astra 3', 'Worldwide', '8:39 PM', '2 posts saved · 3 drafts')}
  ${trendRow('', 'White-label AI', 'Worldwide', '7:04 PM', '2 posts saved · 1 draft')}
  <div class="sechead monon">Tuesday 16 Dec</div>
  ${trendRow('', 'Reply scoring', 'United States', '3:18 PM', '1 post saved')}`;

const GROWTH = {
  7: { span: '11 Dec – 17 Dec', total: '+120', note: '<span class="up">▲ 18% vs previous 7D</span>', labels: ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'], vals: [120, 100, 88, 76, 84, 60, 108] },
  14: { span: '4 Dec – 17 Dec', total: '+90', note: '<span class="dim">new this period</span> <span class="dim">2,418 followers now</span>', labels: ['4 Dec', '5 Dec', '6 Dec', '7 Dec', '8 Dec', '9 Dec', '10 Dec', '11 Dec', '12 Dec', '13 Dec', '14 Dec', '15 Dec', '16 Dec', '17 Dec'], vals: [60, 68, 76, 88, 100, 112, 120, 108, 96, 84, 76, 70, 64, 60] }
};
function drawGrowth(labels, vals) {
  const W = 760, H = 220, L = 40, R = 8, T = 12, B = 28, max = 120;
  const iw = W - L - R, ih = H - T - B, slot = iw / labels.length;
  const y = v => T + ih - (v / max) * ih;
  let g = [120, 90, 60, 30].map(t => `<line class="ggrid" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text class="gyl" x="${L - 6}" y="${y(t) + 4}">${t}</text>`).join('');
  g += `<line class="gzero" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>`;
  const every = labels.length > 8 ? 2 : 1;
  vals.forEach((v, i) => {
    const bw = Math.min(26, slot * 0.55);
    const x = L + slot * i + (slot - bw) / 2;
    g += `<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="4" style="fill:var(--heat)"><title>${labels[i]}: ${v} new followers</title></rect>`;
    if (i % every === 0 || i === labels.length - 1) g += `<text class="gxl" x="${(L + slot * (i + 0.5)).toFixed(1)}" y="${H - 8}">${labels[i]}</text>`;
  });
  return `<svg class="gsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="New followers chart">${g}</svg>`;
}
function showGrowth(days) {
  const g = GROWTH[days] || GROWTH[14];
  $('#g-span').textContent = g.span;
  $('#g-total').innerHTML = `<b>${g.total}</b>${g.note}`;
  $('#g-chart').innerHTML = drawGrowth(g.labels, g.vals);
  document.querySelectorAll('#g-range .segb').forEach(b => b.setAttribute('aria-checked', b.dataset.d === String(days)));
}
$('#g-range').innerHTML = [[7, '7D'], [14, '2W'], [28, '4W'], [91, '3M'], [365, '1Y']].map(([v, l]) => `<button type="button" role="radio" class="segb" data-d="${v}" aria-checked="${v === 7}">${l}</button>`).join('');
$('#g-gran').innerHTML = '<button type="button" class="segb" aria-checked="true">Daily</button><button type="button" class="segb" aria-checked="false">Weekly</button>';
$('#g-type').innerHTML = '<button type="button" class="segb" aria-checked="true">Bar</button><button type="button" class="segb" aria-checked="false">Line</button>';
$('#g-main').innerHTML = '<option>Replies</option><option>Posts</option><option>Likes</option><option selected>New followers</option>';
$('#g-cmp').innerHTML = '<option selected>Nothing</option><option>Posts</option><option>Likes</option>';
$('#g-sub').textContent = 'per day';
showGrowth(7);

const BLOCKS = ['12a–4a', '4a–8a', '8a–12p', '12p–4p', '4p–8p', '8p–12a'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const cell = (views, mult, rank) => ({ views, mult, rank });
const thin = n => ({ posts: n });
const INSIGHTS = {
  orig: {
    answer: 'Your best time: <b>Friday 8am–12pm</b>. Your original posts there get about <b>86 views</b>, 2.4× your usual 36. Next best: Sun 8pm–12am and Sat 12pm–4pm.',
    sub: 'Each slot shows the usual views your original posts get there, from 256 posts. Times are in your time zone. Click a slot to see its posts.',
    grid: [
      [cell(29, 0.6), null, cell(34, 0.9), cell(28, 0.8), cell(36, 1.0), cell(35, 1.0)],
      [cell(18, 0.5), null, cell(32, 0.9), cell(40, 1.1), cell(28, 0.8), cell(44, 1.2)],
      [thin(1), thin(1), cell(47, 1.3), cell(63, 1.7), cell(43, 1.2), thin(2)],
      [null, thin(1), cell(29, 0.8), cell(36, 1.0), cell(68, 1.9), thin(1)],
      [thin(1), cell(44, 1.2), cell(86, 2.4, '#1'), cell(42, 1.2), cell(63, 1.8), cell(36, 1.0)],
      [cell(32, 0.9), thin(1), cell(54, 1.5), cell(68, 1.9, '#3'), cell(22, 0.6), cell(30, 0.8)],
      [thin(2), thin(2), cell(23, 0.6), cell(18, 0.5), cell(23, 0.6), cell(77, 2.1, '#2')]
    ]
  },
  reply: {
    answer: 'Your best time: <b>Wednesday 12pm–4pm</b>. Your replies there get about <b>64 views</b>, 2.1× your usual 30. Next best: Fri 8am–12pm and Tue 4pm–8pm.',
    sub: 'Each slot shows the usual views your replies get there, from 180 replies. Times are in your time zone. Click a slot to see its posts.',
    grid: [
      [thin(1), cell(14, 0.5), cell(22, 0.7), cell(28, 0.9), cell(31, 1.0), cell(18, 0.6)],
      [null, thin(2), cell(26, 0.9), cell(40, 1.3), cell(48, 1.6), cell(20, 0.7)],
      [thin(1), cell(19, 0.6), cell(33, 1.1), cell(64, 2.1, '#1'), cell(36, 1.2), thin(1)],
      [cell(16, 0.5), cell(21, 0.7), cell(30, 1.0), cell(38, 1.3), cell(27, 0.9), cell(15, 0.5)],
      [thin(2), cell(24, 0.8), cell(52, 1.7, '#2'), cell(34, 1.1), cell(29, 1.0), cell(17, 0.6)],
      [cell(12, 0.4), thin(1), cell(25, 0.8), cell(41, 1.4, '#3'), cell(22, 0.7), cell(19, 0.6)],
      [thin(1), thin(1), cell(18, 0.6), cell(21, 0.7), cell(16, 0.5), cell(27, 0.9)]
    ]
  }
};
function heatHtml(grid) {
  const body = grid.map((row, d) => `<span class="dl">${DAYS[d]}</span>` + row.map((c, b) => {
    const where = `${DAYS[d]} ${BLOCKS[b]}`;
    if (!c) return `<i class="no" data-slot="${where}" title="${where}: no posts yet"></i>`;
    if (c.posts) return `<i class="no" data-slot="${where}" title="${where}: ${c.posts} ${c.posts === 1 ? 'post' : 'posts'}, needs 3 to show a number">${c.posts} ${c.posts === 1 ? 'post' : 'posts'}</i>`;
    const p = Math.round(Math.min(100, c.mult * 38));
    return `<i class="${p > 55 ? 'hi' : ''}" data-slot="${where}" data-views="${c.views}" style="--p:${p}%"${c.rank ? ` data-rank="${c.rank}"` : ''} title="${where}: usually ${c.views} views, ${c.mult.toFixed(1)}× your usual.">${c.views}<small>${c.mult.toFixed(1)}× usual</small></i>`;
  }).join('')).join('');
  return `<div class="hm" aria-label="Usual views by day and time"><span></span>${BLOCKS.map(b => `<span>${b}</span>`).join('')}${body}</div>
    <div class="hmleg"><span>Fewer views than usual</span><span class="bar"></span><span>More</span><span>· #1–#3: your best slots · grey “2 posts”: needs 3 posts to show a number</span></div>
    <div id="in-slot" class="hint" style="margin-top:14px">Click a time slot to see its posts.</div>`;
}
function showInsights(kind) {
  const pack = INSIGHTS[kind];
  $('#in-answer').innerHTML = pack.answer;
  $('#in-sub').textContent = pack.sub;
  $('#in-grid').innerHTML = heatHtml(pack.grid);
  document.querySelectorAll('#in-kind .segb').forEach(b => b.setAttribute('aria-checked', b.dataset.k === kind));
}
$('#in-tz').innerHTML = '<button type="button" class="segb" aria-checked="true">Your time</button><button type="button" class="segb" aria-checked="false">US Eastern</button><button type="button" class="segb" aria-checked="false">UK</button>';
showInsights('orig');

$('#cal-stats').innerHTML = [
  ['Streak', '0 days', 'Days in a row with 30+ replies'],
  ['Best day', '12 Dec', '142 actions'],
  ['Followers, 30 days', '+91', 'Net change'],
  ['ICP replies, 30 days', '27', 'Replies to ICP 7+ accounts']
].map(([k, v, c]) => `<div class="kpi"><span class="k">${k}</span><span class="v">${v}</span><span class="c">${c}</span></div>`).join('');
$('#fol-delta').textContent = '+91';
{
  const W = 1100, H = 220, P = 28, n = 30, lo = 248, hi = 340;
  const x = i => P + (i / (n - 1)) * (W - 2 * P);
  const y = v => H - P - ((v - lo) / (hi - lo)) * (H - 2 * P);
  const pts = [[17, 248], [20, 262], [23, 310], [26, 334], [29, 340]];
  const line = pts.map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const last = pts.at(-1);
  $('#fol-chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Followers over the last 30 days, from 248 to 340">
    <line class="base" x1="${P}" x2="${W - P}" y1="${H - P}" y2="${H - P}"/>
    <polygon class="area" points="${x(pts[0][0]).toFixed(1)},${H - P} ${line} ${x(last[0]).toFixed(1)},${H - P}"/>
    <polyline class="line" points="${line}"/><circle class="pt" r="4" cx="${x(last[0]).toFixed(1)}" cy="${y(last[1]).toFixed(1)}"/>
    <text class="ax" x="${P}" y="${H - 8}">18 Nov</text><text class="ax" x="${W - P}" y="${H - 8}" text-anchor="end">Today</text>
    <text class="ax" x="${P}" y="14">340</text><text class="ax" x="${P}" y="${H - P - 6}">248</text></svg>`;
}
$('#cal-mo-bar').innerHTML = '<button type="button" class="btn btn-ghost btn-sm" aria-label="Previous month">‹</button><span class="cal-mo-cap">December 2026</span><button type="button" class="btn btn-ghost btn-sm" disabled>Today</button><button type="button" class="btn btn-ghost btn-sm" aria-label="Next month">›</button>';
$('#cal-head').innerHTML = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<span>${d}</span>`).join('');
const CAL = {
  '2026-12-05': { a: 42, fd: -1, s: 1 },
  '2026-12-06': { a: 57, fd: 2, s: 13, goal: 1 },
  '2026-12-07': { a: 88, fd: 15, s: 11, goal: 1 },
  '2026-12-08': { a: 82, fd: 20, s: 3 },
  '2026-12-09': { a: 90, fd: 23, s: 1 },
  '2026-12-10': { a: 22, s: 2 },
  '2026-12-11': { a: 70, fd: 16, s: 1 },
  '2026-12-12': { a: 142, fd: 6, s: 1, goal: 1 },
  '2026-12-13': { a: 52, fd: 8, s: 1 },
  '2026-12-14': { a: 18, fd: 1, s: 1 },
  '2026-12-15': { a: 59, fd: 3, s: 3 },
  '2026-12-16': { a: 6 }
};
{
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const start = new Date(2026, 10, 18), end = new Date(2026, 11, 19);
  let cells = '';
  for (let i = 0; i < start.getDay(); i++) cells += '<div class="cal-pad"></div>';
  for (let t = start.getTime(); t <= end.getTime(); t += 86400000) {
    const dt = new Date(t);
    const key = `2026-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    const c = CAL[key] || {};
    const fd = c.fd == null ? '' : `<span class="fd ${c.fd > 0 ? 'up' : 'down'}">${c.fd > 0 ? '+' : ''}${c.fd} followers</span>`;
    cells += `<button type="button" class="day${key === '2026-12-17' ? ' today' : ''}" data-d="${key}" aria-pressed="${key === '2026-12-17'}">
      <span class="d">${dt.getDate()} ${months[dt.getMonth()]}</span><span class="t">${c.a || ''}</span>${fd}
      ${c.s ? `<span class="s">${c.s} saved</span>` : ''}${c.goal ? '<span class="goal" title="Reply goal hit">✓ goal</span>' : ''}
      <span class="heat" style="--o:${c.a ? (c.a / 142).toFixed(2) : 0}"></span></button>`;
  }
  $('#cal').innerHTML = cells;
}
function showCalDay(key) {
  document.querySelectorAll('#cal .day').forEach(b => b.setAttribute('aria-pressed', b.dataset.d === key));
  const dt = new Date(key + 'T12:00:00');
  const title = `${dt.toLocaleDateString('en-GB', { weekday: 'long' })} ${dt.getDate()} ${dt.toLocaleDateString('en-GB', { month: 'long' })}`;
  const c = CAL[key] || {};
  const saved = c.s
    ? `<p style="margin:0;padding:0 24px 20px;font-size:13.5px;color:var(--ink-2)">${c.s} saved ${c.s === 1 ? 'post' : 'posts'} worth copying.</p>`
    : '<p class="hint" style="margin:0;padding:0 24px 20px">Nothing saved this day.</p>';
  $('#day-detail').innerHTML = `<div class="cell2"><div class="ct"><div><h2>${title}</h2>${c.a ? `<p>${c.a} actions</p>` : ''}</div></div></div>
    <div class="cell2"><div class="ct"><div><h2>Saved that day</h2></div></div>${saved}</div>`;
}
$('#day-detail').style.gridTemplateColumns = '1.15fr .85fr';
showCalDay('2026-12-17');
$('#cal').addEventListener('click', e => { const b = e.target.closest('.day[data-d]'); if (b) showCalDay(b.dataset.d); });

$('#w-setup').innerHTML = '<div class="cell2"><div class="ct"><div><h2>Your private X List <span class="chip ok">Linked</span></h2><p>Sample list. New posts from these people go to the reply queue.</p></div></div></div>';
$('#w-tabs').innerHTML = '<button class="wtab on" type="button">All <b>4</b></button><button class="wtab" type="button"><i style="--c:#1748d4"></i>Buyers <b>3</b></button><button class="wtab" type="button">＋ New list</button>';
$('#w-list').innerHTML = `<div class="xwrap"><table class="xt wtable"><thead><tr>
  <th>Name</th><th>List</th><th>Handle</th><th>ICP</th><th>New</th><th>Stage</th></tr></thead><tbody>
  ${[['Agency Kit', 'agencykit', 9, 2, 'Warm'], ['North Studio', 'northstudio', 8, 1, 'Warming'], ['Lena Ops', 'lenaops', 7, 0, 'Cold'], ['Build Room', 'buildroom', 8, 1, 'Warm']].map(([n, h, icp, fresh, stage]) => `<tr>
    <th scope="row"><span class="pwho"><span class="av">${n[0]}</span><b>${n}</b></span></th>
    <td><span class="ichip" style="--c:#1748d4"><i></i>Buyers</span></td>
    <td class="dim">@${h}</td>
    <td><span class="chip ${icp >= 8 ? 'ok' : 'heat'}">${icp}</span></td>
    <td>${fresh ? `<span class="chip new">${fresh}</span>` : '<span class="dim">–</span>'}</td>
    <td><span class="stchip">${stage}</span></td></tr>`).join('')}
  </tbody></table></div>`;

$('#ex-table').innerHTML = `<div class="xwrap"><table class="xt exlist"><thead><tr><th>Profile</th><th>ICP</th><th class="r">Posts</th><th class="r">Updated</th></tr></thead><tbody>
  ${[['ExOP AI', 'exopai', 'EA', 10, '1,240', 'Today', true], ['North Studio', 'northstudio', 'NS', 9, '860', 'Yesterday', false], ['Lena Ops', 'lenaops', 'LO', 8, '540', '3 days', false], ['Build Room', 'buildroom', 'BR', 8, '410', '6 days', false]].map(([n, h, ini, icp, posts, when, first]) => `<tr ${first ? 'data-open="exop"' : ''} style="cursor:pointer">
    <th scope="row"><span class="pwho"><span class="av">${ini}</span><span><b>${n}</b><span class="dim">@${h}</span></span></span></th>
    <td><span class="chip ok">ICP ${icp}</span></td><td class="r num">${posts}</td><td class="r dim">${when}</td></tr>`).join('')}
  </tbody></table></div>`;

$('#skill-list').innerHTML = `<span class="nav-sec">Built in</span>
  <button class="fbtn" type="button" aria-selected="false"><span>Humanizer</span><span class="chip heat">Auto</span></button>
  <span class="nav-sec">Your skills · 2</span>
  <button class="fbtn" type="button" aria-selected="true"><span>Short founder reply</span><span class="chip heat">Default</span></button>
  <button class="fbtn" type="button"><span>DM follow-up</span><span class="chip heat">DM</span></button>`;
$('#skill-edit').innerHTML = `<div class="ed-row"><input class="field2" value="Short founder reply" aria-label="Skill name">
  <label>Humanizer <button class="sw" type="button" role="switch" aria-checked="true"></button></label></div>
  <p class="hint">Humanizer on means the Generate panel starts with it ticked for this skill.</p>
  <textarea class="field2 wide mono" rows="12">Reply in 1–2 sentences. Sound like Maya, a founder selling a done-for-you AI setup to agencies. No hashtags. No pitch in the first line.</textarea>
  <div class="row" style="justify-content:flex-end"><span class="chip heat">One-click Generate uses this</span><button class="btn btn-primary btn-sm" type="button">Save</button></div>`;

$('#s-profile-name').value = 'Maya Chen';
$('#s-profile-x').value = '@mayabuilt';
$('#s-goal').value = '30';
$('#s-key').value = 'sk-sample';
$('#s-model').value = 'gpt-4.1-mini';
$('#s-context').value = "I'm Maya. I help agencies sell an AI setup without hiring a builder.";
$('#icp-list').innerHTML = '<div class="icpc"><b>Agency founders</b><p class="hint">People who sell AI services to clients and want delivery without a builder.</p></div>';
$('#tagset').innerHTML = [['Hook', '#3d66e0', 1], ['Offer', '#1f8a45', 2], ['Proof', '#c98a1a', 1]].map(([n, c, k]) =>
  `<div class="trow"><input class="tcolor" type="color" value="${c}" aria-label="${n} colour"><input class="field2" value="${n}"><span class="tn">${k}</span></div>`).join('');

$('#nav').addEventListener('click', e => {
  const btn = e.target.closest('.nav-i');
  if (!btn) return;
  document.querySelectorAll('.nav-i').forEach(n => n.removeAttribute('aria-current'));
  btn.setAttribute('aria-current', 'page');
  document.querySelectorAll('main > section').forEach(s => { s.hidden = s.id !== 'scr-' + btn.dataset.scr; });
});
$('#queue-list').addEventListener('click', e => {
  const head = e.target.closest('.stkh');
  if (!head) return;
  head.parentElement.classList.toggle('open');
});
$('#acct-trig').addEventListener('click', () => {
  const open = $('#acct-menu').hidden;
  $('#acct-menu').hidden = !open;
  $('#acct-trig').setAttribute('aria-expanded', open ? 'true' : 'false');
});
document.querySelector('.theme-btn').addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme !== 'light';
  root.dataset.theme = dark ? 'light' : 'dark';
  $('.acct-theme-lbl').textContent = dark ? 'Dark mode' : 'Light mode';
});
$('#q').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#saved-list .spost').forEach(card => {
    card.hidden = q && !card.textContent.toLowerCase().includes(q);
  });
});

$('#g-range').addEventListener('click', e => {
  const b = e.target.closest('.segb');
  if (!b) return;
  showGrowth(b.dataset.d === '7' ? 7 : 14);
});

$('#in-kind').addEventListener('click', e => {
  const b = e.target.closest('.segb');
  if (b) showInsights(b.dataset.k);
});
$('#in-grid').addEventListener('click', e => {
  const slot = e.target.closest('[data-slot]');
  const box = $('#in-slot');
  if (!slot || !box) return;
  const views = slot.dataset.views;
  box.innerHTML = views
    ? `<b>${slot.dataset.slot}</b> · usual ${views} views. Sample posts: “Agencies can sell the setup without hiring a builder.” · “The demo that closed us was the dashboard.”`
    : `<b>${slot.dataset.slot}</b> · not enough posts in this slot yet.`;
});

function openAstra() {
  $('#tr-listview').hidden = true;
  $('#tr-studio').hidden = false;
  $('#tr-studio').innerHTML = `
    <div class="sthead"><button class="btn btn-ghost btn-sm" id="st-back" type="button">← All trends</button>
      <div class="sttitle"><h2>GPT Astra 3</h2><span class="chip">Worldwide</span><span class="monon">saved 8:39 PM</span></div>
      <a class="btn btn-ghost btn-sm" href="https://x.com">Open on X</a></div>
    <div class="steps">
      <div class="step"><span class="sn">1</span><div class="sb"><b>Pick a post</b><p>Use one of the trend's first posts, or paste any post you like.</p>
        <div class="stpost"><div class="top"><b>ExOP AI</b><span>@exopai</span></div>
          <p class="txt">GPT Astra 3 just landed. The agencies that win will sell the outcome, not the model name.</p>
          <div class="acts"><button class="btn btn-secondary btn-sm" type="button">Use this post</button><a class="btn btn-ghost btn-sm" href="https://x.com">Open on X</a></div></div>
        <div class="stpost"><div class="top"><b>ExOP AI</b><span>@exopai</span></div>
          <p class="txt">A client does not care which model wrote the draft. They care that the reply sounds like them and goes out today.</p>
          <div class="acts"><button class="btn btn-secondary btn-sm" type="button">Use this post</button><a class="btn btn-ghost btn-sm" href="https://x.com">Open on X</a></div></div>
        <textarea class="field2 wide" rows="4" placeholder="Paste the post you want to rework">GPT Astra 3 just landed. The agencies that win will sell the outcome, not the model name.</textarea></div></div>
      <div class="step"><span class="sn">2</span><div class="sb"><b>Tell the AI what to do</b><p>Kept for next time. The AI uses only the post and this instruction, it adds no facts of its own.</p>
        <textarea class="field2 wide" rows="3">Rewrite it in a founder's voice for agency owners. Under 240 characters. End with a question.</textarea>
        <div class="row"><span class="hint">Skill</span><select class="field2" style="width:220px"><option>Short founder reply</option></select><span class="hint">Humanizer is always on.</span></div></div></div>
      <div class="step"><span class="sn">3</span><div class="sb"><b>How many drafts</b>
        <div class="row"><div class="seg">${[1, 2, 3].map(n => `<button type="button" class="segb" aria-checked="${n === 3}">${n} draft${n > 1 ? 's' : ''}</button>`).join('')}</div>
        <button class="btn btn-primary btn-sm" type="button">Generate</button></div></div></div>
      <div class="step"><span class="sn">4</span><div class="sb"><b>Pick a draft</b>
        ${[
          'Agencies will not win GPT Astra 3 by naming the model. They win by showing the client a reply that already sounds like them. What would you show first?',
          'The model changed overnight. The offer did not. If you sell the outcome, Astra 3 is just a faster way to deliver it. Who on your list needs to hear that?',
          'Stop leading with the model name. Lead with the draft the client can post today. Astra 3 only matters if that draft is theirs. Want the setup?'
        ].map(d => `<div class="stdraft"><textarea class="field2 wide" rows="4">${d}</textarea>
          <div class="row" style="justify-content:space-between"><span class="monon">${d.length} chars</span>
          <div class="row"><a class="btn btn-ghost btn-sm" href="https://x.com">Open in X</a><button class="btn btn-primary btn-sm" type="button">Copy</button></div></div></div>`).join('')}
      </div></div>
    </div>`;
  $('#st-back').onclick = () => { $('#tr-studio').hidden = true; $('#tr-listview').hidden = false; };
}
$('#tr-list').addEventListener('click', e => {
  if (e.target.closest('.del') || e.target.closest('a')) return;
  if (e.target.closest('[data-open="astra"]')) openAstra();
});

const EX_POSTS = [
  ['11 Dec', 'Agencies can sell an AI setup without hiring a builder. The demo is the dashboard.', '48,200', '1,840', '620', '410', '190', '6.4%'],
  ['10 Dec', 'Your reply is worth sending when the post is fresh, the room is open, and the person can buy.', '36,400', '1,210', '280', '190', '96', '4.9%'],
  ['9 Dec', 'We stopped pitching the model. We show the reply the client would have written.', '29,800', '980', '210', '160', '74', '4.8%'],
  ['8 Dec', 'One license. The key stays in the browser. The draft waits until you post it.', '22,600', '740', '120', '88', '40', '4.4%'],
  ['7 Dec', 'The accounts worth your morning are the ones whose buyers already sound like yours.', '18,900', '610', '90', '70', '28', '4.2%']
];
function exPosts() {
  return `<div class="cells kpi5">
      <div class="kpi"><span class="k">Saved</span><span class="v">1,240</span></div>
      <div class="kpi"><span class="k">Posts / replies</span><span class="v">860 / 380</span></div>
      <div class="kpi"><span class="k">With photo or video</span><span class="v">214</span></div>
      <div class="kpi"><span class="k">Avg views</span><span class="v">31,200</span></div>
      <div class="kpi"><span class="k">Engagement rate</span><span class="v">6.4%</span></div>
    </div>
    <div class="xwrap"><table class="xt exposts"><thead><tr><th>Date</th><th>Post</th><th class="r">Views</th><th class="r">Likes</th><th class="r">Reposts</th><th class="r">Replies</th><th class="r">Saves</th><th class="r">Eng.</th></tr></thead><tbody>
      ${EX_POSTS.map(p => `<tr><td class="dim num nowrap">${p[0]}</td><td class="t"><div class="tx">${p[1]}</div></td>${p.slice(2).map(n => `<td class="r num">${n}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`;
}
function exWorks() {
  return `<div class="wk">
    <section class="wcard ai"><div class="aihead"><h2>The playbook: what works for ExOP</h2><span class="chip heat">AI summary</span></div>
      <div class="aigrid"><div class="aifind">
        <div class="aif"><span class="aino">1</span><div><p><b>Lead with the outcome.</b> Posts that name the client result outperform posts that name the model.</p></div></div>
        <div class="aif"><span class="aino">2</span><div><p><b>Short proof.</b> One number and one scene beat a feature list.</p></div></div>
        <div class="aif"><span class="aino">3</span><div><p><b>Morning slots.</b> Original posts between 8am and noon carry the views.</p></div></div>
      </div><div class="aiuse"><span class="monon">How you can use it</span>
        <p><span class="arrow">→</span><span><b>Open with the buyer.</b> Say who gets the result before you say what you built.</span></p>
        <p><span class="arrow">→</span><span><b>Keep one proof line.</b> Views, replies, or a closed demo. Then stop.</span></p></div></div>
    </section>
    <section class="cells kpi5">
      <div class="kpi"><span class="k">Usual post</span><span class="v">31,200</span><span class="c">median views</span></div>
      <div class="kpi"><span class="k">Usual likes</span><span class="v">1,080</span><span class="c">median per post</span></div>
      <div class="kpi"><span class="k">Engagement rate</span><span class="v">6.4%</span><span class="c">reactions ÷ views</span></div>
      <div class="kpi"><span class="k">Hit rate</span><span class="v">28%</span><span class="c">posts at 2× usual or more</span></div>
      <div class="kpi"><span class="k">Posts per week</span><span class="v">9.0</span><span class="c">1,240 posts analysed</span></div>
    </section>
    <section><div class="wh"><h2>Posts that worked</h2></div>
      <div class="wcard list"><div class="wpost"><div class="wx"><b>2.4×</b><span>usual</span></div><div class="wt"><p>Agencies can sell an AI setup without hiring a builder. The demo is the dashboard.</p></div>
        <div class="wn"><span>views</span><span>likes</span><span>replies</span><b>48,200</b><b>1,840</b><b>410</b></div></div></div></section>
  </div>`;
}
function exProfile(tab) {
  $('#ex-listv').hidden = true;
  $('#ex-profv').hidden = false;
  $('#ex-profv').innerHTML = `<div class="phead exhead">
      <nav class="label"><a href="#extracts" class="crumb" id="ex-back">‹ Extracts</a><span class="br">/</span><em>@exopai</em></nav>
      <div class="ph-row"><div class="exwho"><span class="av big">EA</span><div>
        <div class="row"><h1>ExOP AI</h1><span class="chip ok">ICP 10</span></div>
        <p>@exopai · 860 posts · 380 replies · updated today</p></div></div></div>
      <div class="extabs" role="tablist">
        <button role="tab" type="button" data-tab="posts" aria-selected="${tab === 'posts'}">Posts</button>
        <button role="tab" type="button" data-tab="works" aria-selected="${tab === 'works'}">What works for them</button>
      </div></div>
    <div id="exp-body">${tab === 'posts' ? exPosts() : exWorks()}</div>`;
  $('#ex-back').onclick = e => { e.preventDefault(); $('#ex-profv').hidden = true; $('#ex-listv').hidden = false; };
  $('#ex-profv').querySelector('.extabs').onclick = e => {
    const b = e.target.closest('[data-tab]');
    if (b) exProfile(b.dataset.tab);
  };
}
$('#ex-table').addEventListener('click', e => {
  if (e.target.closest('[data-open="exop"]')) exProfile('posts');
});
