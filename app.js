import { trip, days, hkWalk, szGuide, routeFood, foods, foodNote, phrases, checklist, checkCats, sos, sosLinks, places, mapPoints, sights, sightRoutes } from './data.js?v=6';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const P = {
  home: 'M3 10 12 3l9 7M5 9v12h5v-6h4v6h5V9', map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', locate: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3', now: 'M20 7a9 9 0 1 0 1 9M20 2v5h-5', plan: 'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 14h2M14 14h2',
  travel: 'M5 4h14v13H5zM5 11h14M8 20l-2 2M16 20l2 2M8 15h1M15 15h1', food: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8',
  money: 'M3 6h17v15H3zM3 6l14-3v3M15 11h6v5h-6z', trip: 'M4 7h16v14H4zM8 7V3h8v4M9 7v14M15 7v14', plus: 'M12 5v14M5 12h14',
  check: 'M5 12l4 4L19 6', pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0', star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11', trash: 'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3', sound: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  plane: 'm3 12 7-2V4c0-3 4-3 4 0v6l7 2v3l-7-1v5l3 2H7l3-2v-5l-7 1z', ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', download: 'M12 3v12M7 10l5 5 5-5M4 15v6h16v-6', upload: 'M12 21V9M7 14l5-5 5 5M4 9V3h16v6',
  edit: 'm4 16 12-12 4 4L8 20H4z', phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.pin}"/></svg>`;
const btn = (text, action, cls = '', extra = '') => `<button type="button" class="btn ${cls}" data-action="${action}" ${extra}>${text}</button>`;
const ext = (text, url, cls = '') => `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text} ${icon('ext')}</a>`;
const kindIcon = { flight: '✈︎', hotel: '🛏', shop: '🛍', food: '🍜', go: '🚆', temple: '⛩', walk: '🚶', ferry: '⛴', view: '🌃', photo: '📸', custom: '📝' };

const KEY = 'szhk-v1';
const DEF = () => ({ version: 1, done: {}, custom: {}, notes: {}, fav: {}, visited: {}, want: {}, exp: [], checks: {}, people: ['คนที่ 1', 'คนที่ 2'],
  rates: { CNY: 4.6, HKD: 4.2, date: '', src: 'เรทตัวอย่าง • กดอัปเดตหรือแก้เอง' }, hotel: { name: '', zh: '', addr: '', phone: '' }, sim: '' });
let S; try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = DEF(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('บันทึกไม่สำเร็จ'); } };

const nav = [['now', 'ตอนนี้', 'ตอนนี้'], ['places', 'ที่ควรไป', 'ที่เที่ยว'], ['home', 'แดชบอร์ด', 'หน้าแรก'], ['plan', 'แผนเที่ยว', 'แผน'], ['map', 'แผนที่', 'แผนที่'], ['travel', 'เดินทาง', 'เดินทาง'], ['food', 'ร้านอาหาร', 'ร้าน'], ['money', 'บัญชี', 'บัญชี'], ['trip', 'ทริปของฉัน', 'ทริป']];
let page = (location.hash.slice(1) || 'home').split('/')[0];
if (!nav.some(n => n[0] === page)) page = 'home';
let ui = { routeCity: 'SZ', routeFrom: '', routeTo: '', rail: false, mapDay: null, mapMode: 'google', gFocus: null, placeCity: 'all', placeFlag: 'all', day: '', travelTab: 'hk', foodCity: 'all', foodType: 'all', foodFlag: 'all', moneyCur: 'CNY', conv: 100, convCur: 'CNY', phraseLang: 'zh-CN' };

// ---------- time helpers (Asia/Shanghai = Hong Kong time) ----------
function nowParts() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: trip.tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  let date = `${p.year}-${p.month}-${p.day}`, time = `${p.hour}:${p.minute}`;
  if (S.sim) { date = S.sim.slice(0, 10); time = S.sim.slice(11, 16) || time; }
  return { date, time };
}
const thDate = d => new Date(d + 'T00:00:00').toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'short' });
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
const dayItems = d => {
  const base = [...d.morning, ...d.evening].map((x, i) => ({ id: d.date + '-' + i, time: x[0], text: x[1], kind: x[2], must: !!x[3] }));
  const cus = (S.custom[d.date] || []).map(c => ({ ...c, kind: 'custom', custom: true }));
  const all = [...base, ...cus];
  // keep original order but slot custom items by time
  return all.map((x, i) => ({ ...x, _o: i })).sort((a, b) => (a.time && b.time ? a.time.localeCompare(b.time) : a._o - b._o) || a._o - b._o);
};
const dayStatus = () => {
  const { date, time } = nowParts();
  if (date < trip.start) return { phase: 'before', left: daysBetween(date, trip.start), date, time };
  if (date > trip.end) return { phase: 'after', date, time };
  const d = days.find(x => x.date === date);
  const items = dayItems(d).filter(x => x.time);
  let cur = null, next = null;
  for (const it of items) { if (it.time <= time) cur = it; else { next = it; break; } }
  return { phase: 'during', d, cur, next, date, time };
};

// ---------- money ----------
const CUR = { THB: '฿', CNY: '¥', HKD: 'HK$' };
const toTHB = (amt, cur) => cur === 'THB' ? +amt : +amt * (+S.rates[cur] || 0);
const fmt = (n, cur = 'THB') => (CUR[cur] || '') + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
const cats = ['อาหาร', 'เครื่องดื่ม/ขนม', 'เดินทาง', 'ช้อปปิ้ง', 'ที่พัก', 'ตั๋ว/เข้าชม', 'อื่นๆ'];

// ---------- shell ----------
function shell() {
  const navHtml = nav.map(([k, t]) => `<a href="#${k}" data-nav="${k}" class="${page === k ? 'on' : ''}">${icon(k)}<span>${t}</span></a>`).join('');
  const navShort = nav.map(([k, , t]) => `<a href="#${k}" data-nav="${k}" class="${page === k ? 'on' : ''}">${icon(k)}<span>${t}</span></a>`).join('');
  $('#sidebar').innerHTML = `<div class="brand"><span class="logo">深</span><div><b>SZ · HK</b><small>CITY WALK</small></div></div><p class="side-label">YOUR JOURNEY</p><nav class="side-nav">${navHtml}</nav><div class="side-foot"><span>Shenzhen & Hong Kong</span><span>3–7 ธ.ค. 2026 • 2 คน</span></div>`;
  $('#bottom').innerHTML = navShort;
  $('#topbar').innerHTML = `<a class="brand mini" href="#home"><span class="logo">深</span><b>SZ·HK</b></a><div class="crumb">ทริปของฉัน / <b>${esc(trip.title)}</b></div><div class="top-actions"><button class="sos" data-action="sos">SOS<small>ฉุกเฉิน</small></button><span class="pill" id="net">${navigator.onLine ? 'ออนไลน์' : 'ออฟไลน์'}</span><span class="pill dates">3 ธ.ค. – 7 ธ.ค.</span></div>`;
}
function render() {
  shell();
  if (LM) { LM.remove(); LM = null; }
  const R = { now: pageNow, places: pagePlaces, home: pageHome, plan: pagePlan, map: pageMap, travel: pageTravel, food: pageFood, money: pageMoney, trip: pageTrip }[page];
  $('#app').innerHTML = R();
  $('#app').focus({ preventScroll: true });
  if (page === 'map' && ui.mapMode !== 'google') initMap();
  if (page === 'places' && ui.placeQ) filterSights();
}
const head = (kicker, title, sub = '') => `<header class="page-head"><p class="kicker">${kicker}</p><h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</header>`;

// ---------- pages ----------
function pageNow() {
  const st = dayStatus();
  let status;
  if (st.phase === 'before') status = `<div class="card dark"><p class="kicker light">COUNTDOWN</p><h2 class="big">อีก ${st.left} วัน</h2><p>ออกเดินทาง พฤ. 3 ธ.ค. 2026 • เที่ยวบิน BKK 12:10 → SZX 15:55</p><div class="row">${btn('ดูแผนวันแรก', 'goday', 'light', 'data-day="2026-12-03"')}${btn('เช็กลิสต์ก่อนบิน', 'goto', 'ghost-light', 'data-page="trip"')}</div></div>`;
  else if (st.phase === 'after') status = `<div class="card dark"><p class="kicker light">WELCOME HOME</p><h2 class="big">จบทริปแล้ว</h2><p>ดูสรุปค่าใช้จ่ายและแบ่งเงินในหน้าบัญชี</p>${btn('ไปหน้าบัญชี', 'goto', 'light', 'data-page="money"')}</div>`;
  else {
    const d = st.d;
    status = `<div class="card dark"><p class="kicker light">DAY ${days.indexOf(d) + 1} • ${d.city === 'HK' ? 'HONG KONG' : 'SHENZHEN'} • ${st.time}</p>
      <h2 class="big">${st.cur ? esc(st.cur.text) : 'ยังไม่เริ่มกิจกรรม'}</h2>
      <p>${st.next ? `ถัดไป <b>${st.next.time}</b> • ${esc(st.next.text)}` : 'ไม่มีกิจกรรมที่กำหนดเวลาแล้ววันนี้'}</p>
      <div class="row wrap">${btn('เปิดแผนวันนี้', 'goday', 'light', `data-day="${d.date}"`)}${btn('แผนที่วันนี้', 'mapday', 'ghost-light', `data-day="${d.date}"`)}${d.city === 'HK' ? btn('City walk HK', 'travel', 'ghost-light', 'data-tab="hk"') : btn('วิธีเดินทาง SZ', 'travel', 'ghost-light', 'data-tab="sz"')}</div></div>`;
  }
  return head('CONNECTED WHEN YOU NEED IT', 'ตอนนี้', `เวลาท้องถิ่นจีน/ฮ่องกง (UTC+8) • เร็วกว่าไทย 1 ชม.${S.sim ? ' • <b class="warn">โหมดจำลองเวลา</b>' : ''}`) + `
  <div class="grid">${status}
    <div class="card" id="weather"><div class="card-head"><h3>สภาพอากาศ</h3>${btn('อัปเดต', 'weather', 'sm')}</div><div class="wx">${weatherHtml()}</div><p class="tiny">ข้อมูลจาก Open-Meteo</p></div>
    <div class="card"><div class="card-head"><h3>เรทเงิน</h3>${btn('อัปเดตเรท', 'ratefetch', 'sm')}</div>
      <div class="rates"><div><small>CNY → THB</small><b>¥1 = ฿${(+S.rates.CNY).toFixed(2)}</b></div><div><small>HKD → THB</small><b>HK$1 = ฿${(+S.rates.HKD).toFixed(2)}</b></div></div>
      <p class="tiny">${esc(S.rates.src)}${S.rates.date ? ' • ' + esc(S.rates.date) : ''}</p>${converter()}</div>
    <div class="card"><h3>เที่ยวบิน</h3>${trip.flights.map(f => `<div class="flight">${icon('plane')}<div><b>${f.from} ${f.dep} → ${f.to} ${f.arr}</b><small>${f.label} • ${thDate(f.date)}</small></div></div>`).join('')}
      <p class="tiny">7 ธ.ค. ตั้งเป้าออกจากโรงแรม 11:30 และถึง SZX 13:10</p></div>
    <div class="card"><h3>ทางลัด</h3><div class="quick">${btn('🗣 ประโยคจีน/กวางตุ้ง', 'travel', '', 'data-tab="talk"')}${btn('🍜 ร้านใกล้เส้นทาง', 'goto', '', 'data-page="food"')}${btn('🚕 การ์ดโรงแรมให้แท็กซี่', 'hotelcard')}${btn('🆘 เบอร์ฉุกเฉิน', 'sos')}</div></div>
    <div class="card"><h3>จำลองเวลา</h3><p class="muted">ลองดูหน้าตอนนี้ระหว่างทริป (เก็บในเครื่องนี้)</p><div class="row"><input type="datetime-local" id="sim" min="2026-12-03T00:00" max="2026-12-07T23:59" value="${esc(S.sim)}">${btn('ใช้', 'simset', 'sm')}${S.sim ? btn('ยกเลิก', 'simclear', 'sm ghost') : ''}</div></div>
  </div>`;
}
function converter() {
  const v = +ui.conv || 0, thb = toTHB(v, ui.convCur);
  const other = ui.convCur === 'CNY' ? ['HKD', thb / S.rates.HKD] : ui.convCur === 'HKD' ? ['CNY', thb / S.rates.CNY] : ['CNY', thb / S.rates.CNY];
  return `<div class="conv"><input type="number" inputmode="decimal" id="convAmt" value="${esc(ui.conv)}"><select id="convCur">${['CNY', 'HKD', 'THB'].map(c => `<option ${c === ui.convCur ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <div class="conv-out"><b id="convOut">${fmt(thb)}</b><small id="convOther">≈ ${fmt(other[1], other[0])}</small></div></div>`;
}
let WX = null; try { WX = JSON.parse(localStorage.getItem('szhk-wx')); } catch {}
function weatherHtml() {
  return Object.entries(places).map(([k, p]) => {
    const w = WX?.[k];
    return `<div class="wx-city"><small>${p.name.toUpperCase()} ${p.zh}</small>${w ? `<b>${Math.round(w.t)}°C</b><span>${wxText(w.code)} • รู้สึก ${Math.round(w.feel)}° • ฝน ${w.rain} mm</span>` : '<b>—</b><span>กดอัปเดตเพื่อโหลด</span>'}</div>`;
  }).join('') + (WX?.at ? `<p class="tiny">อัปเดตล่าสุด ${esc(WX.at)}</p>` : '');
}
const wxText = c => c === 0 ? 'ฟ้าใส' : c <= 3 ? 'มีเมฆบางส่วน' : c <= 48 ? 'หมอก' : c <= 67 ? 'ฝน' : c <= 77 ? 'หิมะ' : c <= 82 ? 'ฝนเป็นช่วง' : 'พายุฝนฟ้าคะนอง';
async function loadWeather(silent) {
  try {
    const out = {};
    await Promise.all(Object.entries(places).map(async ([k, p]) => {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,apparent_temperature,precipitation,weather_code&timezone=Asia%2FShanghai`);
      const j = await r.json(); out[k] = { t: j.current.temperature_2m, feel: j.current.apparent_temperature, rain: j.current.precipitation, code: j.current.weather_code };
    }));
    out.at = nowParts().date + ' ' + nowParts().time; WX = out; localStorage.setItem('szhk-wx', JSON.stringify(out));
    if (page === 'now') render(); if (!silent) toast('อัปเดตสภาพอากาศแล้ว');
  } catch { if (!silent) toast('โหลดสภาพอากาศไม่ได้ (ออฟไลน์?)'); }
}
async function fetchRates() {
  try {
    const j = await (await fetch('https://open.er-api.com/v6/latest/THB')).json();
    if (j.result !== 'success') throw 0;
    S.rates = { CNY: +(1 / j.rates.CNY).toFixed(4), HKD: +(1 / j.rates.HKD).toFixed(4), date: (j.time_last_update_utc || '').slice(5, 16), src: 'open.er-api.com (เรทกลาง ไม่ใช่เรทร้านแลกเงิน)' };
    save(); render(); toast('อัปเดตเรทแล้ว');
  } catch { toast('อัปเดตเรทไม่ได้ ลองใหม่หรือแก้เองในหน้าบัญชี'); }
}

function pageHome() {
  const total = days.reduce((n, d) => n + dayItems(d).length, 0), done = days.reduce((n, d) => n + dayItems(d).filter(x => S.done[x.id]).length, 0);
  const favs = Object.values(S.fav).filter(Boolean).length, spent = S.exp.reduce((n, e) => n + toTHB(e.amt, e.cur), 0);
  const checks = checklist.filter((_, i) => S.checks[i]).length;
  return head(trip.edition, 'Shenzhen <span class="x">×</span> Hong Kong', esc(trip.subtitle)) + `
  <section class="hero"><div class="hero-imgs">${days.map(d => `<img src="${d.img}" alt="">`).join('')}</div><div class="hero-body"><span class="chip">เซินเจิ้น · ฮ่องกง</span><h2>เมืองใหม่ วัดเก่า และวิวอ่าวยามค่ำ</h2><p>City walk ฮ่องกง 1 วัน • เซินเจิ้น Futian & Nanshan 3 วัน • ร้านอาหาร ชา ขนม ที่คัดมาแล้ว</p><div class="row">${btn('ดูแผนเที่ยว', 'goto', 'primary', 'data-page="plan"')}${btn('ตอนนี้ต้องทำอะไร', 'goto', 'ghost', 'data-page="now"')}</div></div></section>
  <div class="stats"><div><b>${done}/${total}</b><small>กิจกรรมที่เสร็จ</small></div><div><b>${checks}/${checklist.length}</b><small>เช็กลิสต์ก่อนบิน</small></div><div><b>${favs}</b><small>ร้านที่ถูกใจ</small></div><div><b>${fmt(spent)}</b><small>ใช้จ่ายแล้ว</small></div></div>
  <h2 class="section-title">5 วัน 4 คืน</h2>
  <div class="day-cards">${days.map(d => {
    const it = dayItems(d), dn = it.filter(x => S.done[x.id]).length;
    return `<button class="day-card" data-action="goday" data-day="${d.date}"><img src="${d.img}" alt=""><div><span class="daynum">${d.num}</span><span class="dow">${d.dow} / ${d.city}</span></div><b>${esc(d.title)}</b><small>${it.slice(0, 3).map(x => esc(x.text.split(' / ')[0])).join(' → ')}</small><span class="prog"><i style="width:${it.length ? dn / it.length * 100 : 0}%"></i></span></button>`;
  }).join('')}</div>
  <div class="card note"><ul>${trip.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`;
}

function pagePlan() {
  const st = dayStatus();
  if (!ui.day) ui.day = st.phase === 'during' ? st.d.date : days[0].date;
  const d = days.find(x => x.date === ui.day) || days[0];
  const items = dayItems(d);
  const tabs = `<div class="day-tabs">${days.map(x => `<button data-action="day" data-day="${x.date}" class="${x.date === d.date ? 'on' : ''}"><b>${x.num}</b><small>${x.dow} ${x.city}</small></button>`).join('')}</div>`;
  const tl = items.map(x => `<li class="${S.done[x.id] ? 'done' : ''}"><button class="tick" data-action="tick" data-id="${x.id}" aria-label="เสร็จแล้ว">${S.done[x.id] ? icon('check') : ''}</button><span class="t">${esc(x.time) || '•'}</span><span class="k">${kindIcon[x.kind] || '•'}</span><span class="txt">${x.must ? '<b>' + esc(x.text) + '</b>' : esc(x.text)}</span>${x.custom ? `<button class="icon-btn" data-action="customdel" data-id="${x.id}" aria-label="ลบ">${icon('trash')}</button>` : ''}</li>`).join('');
  const route = d.city === 'HK' ? hkWalk.rows.map(r => [r[0] + ' ' + r[1], r[2], r[3]]) : (szGuide.sections.find(s => s.date === d.date)?.rows || []);
  const food = { '2026-12-03': [routeFood.sz[0]], '2026-12-04': routeFood.hk, '2026-12-05': [routeFood.sz[1]], '2026-12-06': [routeFood.sz[2], routeFood.sz[3]] }[d.date] || [];
  return head('ITINERARY', 'แผนเที่ยวของเรา', 'ติ๊กกิจกรรมที่ทำแล้ว เพิ่มรายการของตัวเอง และจดโน้ตแต่ละวัน • บันทึกในเครื่องนี้') + tabs + `
  <div class="grid plan">
    <div class="card span2"><div class="day-head"><img src="${d.img}" alt=""><div><p class="kicker">${thDate(d.date)} • ${d.city === 'HK' ? 'HONG KONG' : 'SHENZHEN'}</p><h2>${esc(d.title)}</h2><p class="muted">ช่วงเช้า ${d.morning.length} • ช่วงบ่าย–ค่ำ ${d.evening.length} • เสร็จ ${items.filter(x => S.done[x.id]).length}/${items.length}</p></div></div>
      <ol class="timeline">${tl}</ol>
      <form class="add-row" data-form="custom"><input name="time" type="time" aria-label="เวลา"><input name="text" placeholder="เพิ่มกิจกรรม เช่น แวะร้านขนม" required><button class="btn primary sm" type="submit">${icon('plus')} เพิ่ม</button></form>
      <div class="optional"><b>Optional / ปรับแผน</b><span>${esc(d.optional)}</span></div></div>
    <div class="card"><h3>วิธีเดินทางวันนี้</h3>${route.length ? `<ul class="route">${route.map(r => `<li><b>${esc(r[0])}</b>${r[1] ? ` <span class="zh">${esc(r[1])}</span>` : ''}<p>${esc(r[2])}</p></li>`).join('')}</ul>` : '<p class="muted">—</p>'}
      ${d.city === 'HK' ? `<div class="callout"><b>ขากลับ</b> ${esc(hkWalk.back)}</div>` : ''}<div class="row wrap">${btn('เปิดคู่มือเดินทาง', 'travel', 'sm', `data-tab="${d.city === 'HK' ? 'hk' : 'sz'}"`)}${btn(icon('map') + ' ดูบนแผนที่', 'mapday', 'sm primary', `data-day="${d.date}"`)}</div></div>
    <div class="card"><h3>ร้านอาหารตามเส้นทาง</h3>${food.length ? `<ul class="route">${food.map(f => `<li><b>${esc(f[0])}</b> <span class="zh">${esc(f[1])}</span><small class="addr">${esc(f[2])}</small><p>${esc(f[3])}</p></li>`).join('')}</ul>` : '<p class="muted">วันเดินทางกลับ • กินใกล้โรงแรมหรือที่สนามบิน</p>'}</div>
    <div class="card span2"><h3>โน้ตของวันนี้</h3><textarea id="daynote" data-day="${d.date}" rows="3" placeholder="เช่น เบอร์ร้าน, รอบรถไฟที่จอง, ของที่อยากซื้อ">${esc(S.notes[d.date] || '')}</textarea><p class="tiny">บันทึกอัตโนมัติ</p></div>
  </div>`;
}

function pageTravel() {
  const tabs = [['hk', 'HK City walk'], ['sz', 'Shenzhen'], ['talk', 'ภาษา'], ['tips', 'เคล็ดลับ']];
  let body = '';
  if (ui.travelTab === 'hk') body = `<div class="card"><p class="kicker">FIELD GUIDE / 01 • CITY WALK EDITION</p><h2>${hkWalk.title}</h2><p class="muted">${esc(hkWalk.sub)}</p>
    <div class="chain">${hkWalk.chain.map((c, i) => `<div class="node"><span>${i + 1}</span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></div>`).join('')}</div>
    <div class="table">${hkWalk.rows.map(r => `<div class="tr"><div class="td-time"><b>${r[0]}</b><span>${esc(r[1])} ${r[2] ? `<span class="zh">${r[2]}</span>` : ''}</span></div><div class="td-body">${esc(r[3])}<a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r[1].split(' → ').pop() + ' Hong Kong')}">${icon('pin')} แผนที่</a></div></div>`).join('')}</div>
    <div class="callout"><b>ขากลับ:</b> ${esc(hkWalk.back)}</div><div class="row wrap">${hkWalk.links.map(l => ext(l[0], l[1], 'sm')).join('')}</div></div>`;
  else if (ui.travelTab === 'sz') body = `<div class="card"><p class="kicker">FIELD GUIDE / 02 • CITY WALK EDITION</p><h2>${szGuide.title}</h2><p class="muted">${esc(szGuide.sub)}</p>
    ${szGuide.sections.map(s => `<h3 class="sec">${esc(s.head)}</h3><div class="table">${s.rows.map(r => `<div class="tr"><div class="td-time"><b>${esc(r[0])}</b>${r[1] ? `<span class="zh">${esc(r[1])}</span>` : ''}</div><div class="td-body">${esc(r[2])}${r[1] ? `<a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r[1].split(' / ')[0] + ' 深圳')}">${icon('pin')} Maps</a>` : ''}</div></div>`).join('')}</div>`).join('')}
    <div class="callout">ในจีนแผ่นดินใหญ่ Google Maps ใช้ได้จำกัด แนะนำ Amap (高德地图) และเรียก DiDi ผ่าน Alipay • แสดงชื่อจีนให้คนขับดู</div>
    <div class="row wrap">${szGuide.links.map(l => ext(l[0], l[1], 'sm')).join('')}</div></div>`;
  else if (ui.travelTab === 'talk') body = `<div class="card"><div class="card-head"><div><h2>ประโยคพร้อมเสียง</h2><p class="muted">เซินเจิ้นใช้จีนกลาง • ฮ่องกงใช้กวางตุ้ง (กดที่การ์ดเพื่อฟังเสียง / แตะค้างเพื่อขยายให้คนท้องถิ่นดู)</p></div></div>
    <div class="seg">${[['zh-CN', 'จีนกลาง 普通话'], ['zh-HK', 'กวางตุ้ง 廣東話']].map(([k, t]) => `<button data-action="lang" data-lang="${k}" class="${ui.phraseLang === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="phrases">${phrases.map((p, i) => { const hk = ui.phraseLang === 'zh-HK'; return `<div class="phrase"><button class="ph-main" data-action="speak" data-i="${i}"><small>${esc(p[0])}</small><b>${esc(hk ? p[3] : p[1])}</b><span>${esc(hk ? p[4] : p[2])}</span></button><button class="icon-btn" data-action="bigtext" data-i="${i}" aria-label="ขยาย">⤢</button></div>`; }).join('')}</div>
    <p class="tiny">เสียงอ่านใช้ระบบของอุปกรณ์ ถ้าไม่มีเสียงให้ติดตั้งภาษาจีนในการตั้งค่าเครื่อง</p></div>`;
  else body = `<div class="grid"><div class="card"><h3>ข้ามแดน SZ ⇄ HK</h3><ul class="dots"><li>HSR Futian ⇄ West Kowloon ผ่าน ตม. ในสถานีเดียว (co-location) ใช้เวลาวิ่งไม่ถึง 20 นาที</li><li>ไปถึงสถานีก่อนรถออก 60–90 นาทีตามแผน</li><li>สำรอง: East Rail ไป Lok Ma Chau แล้วข้ามด่าน Futian</li><li>พาสปอร์ตอยู่ติดตัวตลอดวัน 4 ธ.ค.</li></ul></div>
    <div class="card"><h3>จ่ายเงิน</h3><ul class="dots"><li>เซินเจิ้น: Alipay / WeChat Pay แทบทุกร้าน เงินสดใช้ได้แต่ทอนยาก</li><li>ฮ่องกง: Octopus ใช้ MTR, Star Ferry, ร้านสะดวกซื้อ; บัตรเครดิตใช้ได้กว้าง</li><li>ร้านเล็กใน HK บางร้านรับเงินสดเท่านั้น</li></ul></div>
    <div class="card"><h3>อินเทอร์เน็ต</h3><ul class="dots"><li>Google / LINE / Instagram ถูกบล็อกในจีนแผ่นดินใหญ่ ใช้ eSIM/Roaming ต่างประเทศ</li><li>ดาวน์โหลดแผนที่และหน้านี้ไว้ก่อน — แอปนี้ใช้ออฟไลน์ได้หลังเปิดครั้งแรก</li></ul></div>
    <div class="card"><h3>ไฟฟ้า & อากาศ</h3><ul class="dots"><li>จีน 220V ปลั๊ก A/I • HK 220V ปลั๊ก G (3 ขาแบบอังกฤษ)</li><li>ธ.ค. อากาศเย็นสบายประมาณ 15–22°C ค่ำอาจลมแรงริมอ่าว</li></ul></div></div>`;
  return head('EXPLORE WITH CONFIDENCE', 'ไปไหนก็ได้', 'คู่มือเดินทาง City walk ฮ่องกง • Metro/DiDi เซินเจิ้น • ประโยคจีนกลางและกวางตุ้ง') +
    transitCards() + `<div class="tabs">${tabs.map(([k, t]) => `<button data-action="travel" data-tab="${k}" class="${ui.travelTab === k ? 'on' : ''}">${t}</button>`).join('')}</div>` + body;
}

const extraPlaces = [
  ['Futian Checkpoint', '福田口岸', 22.5155, 114.0665], ['Lok Ma Chau Station', '落馬洲站', 22.5146, 114.0656], ['Luohu / Lo Wu', '罗湖口岸', 22.5326, 114.1131],
  ['Shenzhen North Station', '深圳北站', 22.6094, 114.0291], ['Hong Kong Airport (HKG)', '香港國際機場', 22.308, 113.9185], ['Mong Kok Station', '旺角站', 22.3193, 114.1694],
  ['Tsim Sha Tsui Station', '尖沙咀站', 22.2975, 114.1722], ['Central Station', '中環站', 22.282, 114.1581], ['Victoria Peak', '山頂', 22.2759, 114.1455], ['Window of the World', '世界之窗', 22.5367, 113.9735]
].map(([name, zh, lat, lon]) => ({ name, zh, lat, lon }));
const allPlaces = () => [...mapPoints, ...extraPlaces];
const findPlace = v => { const q = v.trim().toLowerCase(); return q ? allPlaces().find(p => p.name.toLowerCase() === q || p.zh === v.trim() || (p.name + ' ' + p.zh).toLowerCase() === q) : null; };
const railMaps = [
  ['HK', 'ฮ่องกง • MTR', 'แผนผัง MTR ทุกสาย รวม East Rail ไป Lo Wu / Lok Ma Chau', [['แผนที่ MTR (PDF ทางการ)', 'https://www.mtr.com.hk/archive/en/services/routemap.pdf'], ['MTR Trip Planner', 'https://www.mtr.com.hk/en/customer/jp/index.php']]],
  ['SZ', 'เซินเจิ้น • Shenzhen Metro', 'รถไฟใต้ดิน 深圳地铁 เส้นที่ใช้บ่อยคือ 1, 2, 4, 9, 11, 14 • แอป Amap มีแผนที่สายครบ', [['Shenzhen Metro (ทางการ)', 'https://www.szmc.net/'], ['แผนที่ + รายชื่อสาย (Wikipedia)', 'https://en.wikipedia.org/wiki/Shenzhen_Metro']]]
];
function transitCards() {
  const c = ui.routeCity;
  return `<div class="grid two transit"><section class="card"><h2>ไปที่อื่น?</h2><p class="muted">ใส่ชื่อสถานี โรงแรม หรือสถานที่ เพื่อเปิดเส้นทางรถสาธารณะปัจจุบัน</p>
    <div class="seg">${[['SZ', 'เซินเจิ้น 深圳'], ['HK', 'ฮ่องกง 香港']].map(([k, t]) => `<button type="button" data-action="routecity" data-city="${k}" class="${c === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <form data-form="route" class="routeform"><label class="fld">เริ่มต้น<input name="from" list="placelist" placeholder="ว่างไว้ = ตำแหน่งปัจจุบัน" value="${esc(ui.routeFrom || '')}"></label>
    <label class="fld">ปลายทาง<input name="to" list="placelist" required placeholder="${c === 'HK' ? 'เช่น Mong Kok Station' : 'เช่น Nantou Ancient City'}" value="${esc(ui.routeTo || '')}"></label>
    <datalist id="placelist">${allPlaces().map(p => `<option value="${esc(p.name)}">${esc(p.zh)}</option>`).join('')}</datalist>
    <button class="btn primary full" type="submit" name="app" value="google">ค้นเส้นทางออนไลน์ (Google Maps)</button>
    <button class="btn full" type="submit" name="app" value="amap">สำรอง: เปิดด้วย Amap (ถ้า Google ใช้ไม่ได้ในจีน)</button></form>
    <p class="tiny">${c === 'SZ' ? 'ในจีนแผ่นดินใหญ่ Google ใช้ไม่ได้ถ้าไม่มี VPN/eSIM ต่างประเทศ • ' : ''}เลือกชื่อจากรายการจะได้ตำแหน่งแม่นที่สุด</p></section>
    <section class="card"><h2>ดูภาพรวมก่อนขึ้นรถ</h2><p>แผนที่รถไฟใต้ดินและเครือข่ายรถไฟ เลือกดูแยกตามเมืองได้</p>${btn('เปิดแผนที่รถไฟ', 'railmaps', 'full soft')}${btn(icon('map') + ' ดูเส้นรถไฟบนแผนที่ในแอป', 'railoverlay', 'full', 'style="margin-top:8px"')}</section></div>`;
}
function keepRoute() { const f = $('.routeform'); if (f) { ui.routeFrom = f.from.value; ui.routeTo = f.to.value; } }
function routeUrl(from, to, app) {
  const city = ui.routeCity === 'HK' ? 'Hong Kong' : 'Shenzhen', a = findPlace(from), b = findPlace(to);
  if (app === 'amap') {
    const pt = p => `${p.lon},${p.lat},${encodeURIComponent(p.zh || p.name)}`;
    if (b) return `https://uri.amap.com/navigation?${a ? 'from=' + pt(a) + '&' : ''}to=${pt(b)}&mode=bus&policy=1&coordinate=wgs84&callnative=1`;
    return `https://uri.amap.com/search?keyword=${encodeURIComponent(to)}&city=${encodeURIComponent(ui.routeCity === 'HK' ? '香港' : '深圳')}&callnative=1`;
  }
  const g = (v, p) => p ? `${p.lat},${p.lon}` : encodeURIComponent(v + ' ' + city);
  return `https://www.google.com/maps/dir/?api=1${from.trim() ? '&origin=' + g(from, a) : ''}&destination=${g(to, b)}&travelmode=transit`;
}

function mapUrl(f) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name.split(' / ')[0] + ' ' + f.area.split(' / ')[0] + (f.city === 'SZ' ? ' Shenzhen' : ' Hong Kong'))}`;
}
const sightQ = x => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name + (x.city === 'SZ' ? ' Shenzhen' : ' Hong Kong'))}`;
const sightMins = x => { const n = parseFloat(x.time) || 1; return /ครึ่งวัน/.test(x.time) ? 240 : /ชม/.test(x.time) ? Math.round(n * 60) : n; };
const routeMins = r => r.stops.reduce((t, id) => t + sightMins(sights.find(x => x.id === id)) + 20, -20);
const hrs = m => m >= 60 ? `${Math.floor(m / 60)} ชม.${m % 60 ? ' ' + (m % 60) + ' นาที' : ''}` : m + ' นาที';
const routeGmaps = r => { const pts = r.stops.map(id => sights.find(x => x.id === id)), sfx = r.city === 'SZ' ? ' Shenzhen' : ' Hong Kong', e = x => encodeURIComponent(x.name + sfx);
  return `https://www.google.com/maps/dir/?api=1&origin=${e(pts[0])}&destination=${e(pts.at(-1))}${pts.length > 2 ? '&waypoints=' + pts.slice(1, -1).map(e).join('%7C') : ''}&travelmode=transit`; };
const dayPick = city => `<label class="fld">วัน<select name="day">${days.map(d => `<option value="${d.date}" ${d === (days.find(y => y.city === city) || days[0]) ? 'selected' : ''}>${d.num} ${d.dow} • ${esc(d.title)}</option>`).join('')}</select></label>`;
function filterSights() {
  const q = (ui.placeQ || '').trim().toLowerCase(); let any = false;
  document.querySelectorAll('.sights').forEach(g => { let n = 0; g.querySelectorAll('.sight').forEach(c => { const ok = !q || c.dataset.search.includes(q); c.hidden = !ok; n += ok; }); g.hidden = !n; g.previousElementSibling.hidden = !n; any ||= n > 0; });
  const r = $('.sroutes'); if (r) { r.hidden = !!q; r.previousElementSibling.hidden = !!q; }
  const e = $('#placenone'); if (e) e.hidden = any;
}
function routeCards() {
  const list = sightRoutes.filter(r => ui.placeCity === 'all' || r.city === ui.placeCity);
  if (!list.length || ui.placeFlag === 'want') return '';
  return `<h2 class="section-title">เส้นทางแนะนำ <small>${list.length} เส้นทาง • กดเพิ่มลงทริปได้ทั้งชุด</small></h2><div class="sroutes">${list.map(r => `<article class="sroute"><small class="muted">${r.city === 'SZ' ? 'เซินเจิ้น' : 'ฮ่องกง'} • ${r.stops.length} จุด • ประมาณ ${hrs(routeMins(r))}</small><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p>
    <div class="sroute-stops">${r.stops.map((id, i) => { const x = sights.find(y => y.id === id); return `<span class="stop">${i ? '<span aria-hidden="true">→</span>' : ''}<button class="chip link" data-action="sightinfo" data-id="${id}">${esc(x.name)}</button></span>`; }).join('')}</div>
    <div class="sight-actions"><a class="btn" target="_blank" rel="noopener" href="${routeGmaps(r)}">🗺 เส้นทาง ↗</a><button class="btn primary" data-action="addroute" data-id="${r.id}">＋ เพิ่มทั้งชุด</button></div></article>`).join('')}</div>`;
}
function pagePlaces() {
  const want = S.want || {};
  let list = sights.filter(x => ui.placeCity === 'all' || x.city === ui.placeCity);
  if (ui.placeFlag === 'want') list = list.filter(x => want[x.id]);
  const seg = (key, opts) => `<div class="seg">${opts.map(([k, t]) => `<button data-action="placef" data-k="${key}" data-v="${k}" class="${ui[key] === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const q = sightQ;
  const card = x => { const mp = x.mp && mapPoints.find(m => m.id === x.mp), inPlan = mp && days.filter(d => mp.days.includes(d.date));
    return `<article class="sight" data-search="${esc((x.name + ' ' + x.zh + ' ' + x.th + ' ' + x.area + ' ' + x.tags.join(' ')).toLowerCase())}"><div class="sight-photo"><span class="sight-ph">${esc(x.name)}</span><img src="${esc(x.img)}" alt="${esc(x.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><a class="sight-big" href="${esc(x.big)}" target="_blank" rel="noopener">ดูภาพใหญ่ ↗</a></div>
    <div class="sight-body"><small class="muted">${esc(x.area)}</small><h3>${esc(x.name)} <span class="zh">${esc(x.zh)}</span></h3><p class="sight-th">${esc(x.th)}</p>
    <div class="chips"><span class="chip info">ℹ️ ยังไม่ยืนยันสถานะล่าสุด</span><span class="chip warn">ข้อมูลพื้นฐาน · เช็กก่อนไป</span>${inPlan?.length ? `<span class="chip plan">✓ อยู่ในแผน ${inPlan.map(d => d.num).join(', ')} ธ.ค.</span>` : ''}</div>
    <div class="chips">${x.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
    <p class="sight-desc">${esc(x.desc)}</p>
    <dl class="facts"><dt>🚉 สถานี</dt><dd>${esc(x.station)}</dd><dt>💴 ค่าเข้า</dt><dd>${esc(x.fee)}</dd><dt>⏱ เผื่อเวลา</dt><dd>${esc(x.time)}</dd><dt>🕘 เวลาเปิด</dt><dd>${esc(x.hours)}</dd></dl>
    <div class="sight-actions"><a class="btn" target="_blank" rel="noopener" href="${q(x)}">🗺 Maps ↗</a><button class="btn ${want[x.id] ? 'on' : ''}" data-action="want" data-id="${x.id}">${want[x.id] ? '♥' : '♡'} อยากไป</button>
    <button class="btn primary full" data-action="addsight" data-id="${x.id}">＋ เพิ่มลงทริป</button><button class="btn ghost full" data-action="sightinfo" data-id="${x.id}">รายละเอียดทั้งหมด →</button></div></div></article>`; };
  const areas = [...new Set(list.map(x => x.city + '|' + x.area))];
  return head('PLACES TO GO • SHENZHEN & HONG KONG', 'ที่ควรไป', 'สถานที่แนะนำ เลือก ♡ อยากไป หรือกด + เพิ่มลงทริปเพื่อใส่ในแผนวันที่ต้องการ') + `
  <label class="fld search"><input type="search" id="placeq" placeholder="ค้นหา เช่น วัด, ช้อปปิ้ง, Peak, 大館" value="${esc(ui.placeQ || '')}" aria-label="ค้นหาสถานที่"></label>
  <div class="filters">${seg('placeCity', [['all', 'ทั้งหมด'], ['SZ', 'เซินเจิ้น'], ['HK', 'ฮ่องกง']])}${seg('placeFlag', [['all', `ทุกที่ (${sights.length})`], ['want', `♥ อยากไป (${Object.values(want).filter(Boolean).length})`]])}</div>
  ${routeCards()}${areas.map(a => { const [c, ar] = a.split('|'), g = list.filter(x => x.city === c && x.area === ar); return `<h2 class="section-title area-title">${esc(ar)} <small>${c === 'SZ' ? 'เซินเจิ้น' : 'ฮ่องกง'} • ${g.length} ที่</small></h2><div class="sights">${g.map(card).join('')}</div>`; }).join('') + '<div class="card empty" id="placenone" hidden>ไม่พบสถานที่ที่ค้นหา</div>' || '<div class="card empty">ยังไม่มีสถานที่ที่กด ♡ อยากไป</div>'}
  <p class="tiny">ค่าเข้าและเวลาเปิดเป็นข้อมูลโดยประมาณ อาจเปลี่ยนได้ ควรเช็กเว็บทางการก่อนไป • รูปจาก Wikimedia Commons</p>`;
}
function pageFood() {
  const T = { food: 'ร้านอาหาร', tea: 'ร้านชา / คาเฟ่', dessert: 'ร้านขนม' };
  let list = foods.filter(f => (ui.foodCity === 'all' || f.city === ui.foodCity) && (ui.foodType === 'all' || f.type === ui.foodType));
  if (ui.foodFlag === 'must') list = list.filter(f => f.must);
  if (ui.foodFlag === 'fav') list = list.filter(f => S.fav[f.id]);
  if (ui.foodFlag === 'todo') list = list.filter(f => !S.visited[f.id]);
  const seg = (key, opts) => `<div class="seg">${opts.map(([k, t]) => `<button data-action="foodf" data-k="${key}" data-v="${k}" class="${ui[key] === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const card = f => `<article class="food ${S.visited[f.id] ? 'visited' : ''}"><div class="food-top"><span class="tag ${f.city}">${f.city === 'SZ' ? 'เซินเจิ้น' : 'ฮ่องกง'}</span>${f.must ? '<span class="tag must">★ Must Try</span>' : ''}${f.group ? `<span class="tag ${f.group}">${f.group === 'local' ? 'Local pick' : 'Optional • Famous'}</span>` : ''}</div>
    <h3>${esc(f.name)} ${f.zh ? `<span class="zh">${esc(f.zh)}</span>` : ''}</h3><p>${esc(f.desc)}</p><div class="food-meta"><span>${icon('pin')} ${esc(f.area)}</span><b>${esc(f.price)}</b></div>
    <div class="food-actions"><button class="icon-btn ${S.fav[f.id] ? 'on' : ''}" data-action="fav" data-id="${f.id}" aria-label="ถูกใจ">${icon('heart')}</button><button class="btn sm ${S.visited[f.id] ? 'primary' : ''}" data-action="visited" data-id="${f.id}">${S.visited[f.id] ? icon('check') + ' ไปแล้ว' : 'ยังไม่ได้ไป'}</button><a class="btn sm" target="_blank" rel="noopener" href="${mapUrl(f)}">Maps ${icon('ext')}</a></div></article>`;
  const groups = Object.keys(T).map(t => { const g = list.filter(f => f.type === t); return g.length ? `<h2 class="section-title">${T[t]} <small>${g.length}</small></h2><div class="foods">${g.map(card).join('')}</div>` : ''; }).join('');
  return head('FOOD LIST • SHENZHEN & HONG KONG', 'ร้านอาหาร • ร้านชา • ร้านขนม', 'เหมาะกับทริป 3–7 ธ.ค. 2026 • ★ = Must Try • กด ♥ เพื่อเก็บร้านที่อยากไป') + `
  <img class="banner" src="img/hero.jpg" alt="Food List: Shenzhen & Hong Kong">
  <div class="filters">${seg('foodCity', [['all', 'ทั้งหมด'], ['SZ', 'เซินเจิ้น'], ['HK', 'ฮ่องกง']])}${seg('foodType', [['all', 'ทุกประเภท'], ['food', 'อาหาร'], ['tea', 'ชา'], ['dessert', 'ขนม']])}${seg('foodFlag', [['all', 'ทุกร้าน'], ['must', '★ Must'], ['fav', '♥ ถูกใจ'], ['todo', 'ยังไม่ไป']])}</div>
  ${groups || '<div class="card empty">ไม่พบร้านตามตัวกรอง</div>'}
  <div class="callout">${esc(foodNote)}</div>
  <div class="card"><p class="kicker">FIELD GUIDE / 03</p><h2>ร้านอาหารตามเส้นทาง</h2><p class="muted">${esc(routeFood.sub)}</p>
    ${[['Hong Kong • 4 ธ.ค.', routeFood.hk, 'HK'], ['Shenzhen • 3, 5–6 ธ.ค.', routeFood.sz, 'SZ']].map(([h, rows, c]) => `<h3 class="sec">${h}</h3><div class="table">${rows.map(r => `<div class="tr"><div class="td-time"><b>${esc(r[0])}</b>${r[1] ? `<span class="zh">${esc(r[1])}</span>` : ''}<span>${esc(r[2])}</span></div><div class="td-body">${esc(r[3])}${r[1] ? `<a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c === 'SZ' ? r[1] + ' 深圳' : r[0] + ' ' + r[2])}">${icon('pin')} แผนที่</a>` : ''}</div></div>`).join('')}</div>`).join('')}
    <div class="callout">${esc(routeFood.note)}</div></div>`;
}

function pageMoney() {
  const total = S.exp.reduce((n, e) => n + toTHB(e.amt, e.cur), 0);
  const [a, b] = S.people;
  const paid = [0, 0], share = [0, 0];
  S.exp.forEach(e => { const v = toTHB(e.amt, e.cur); paid[e.payer] += v; if (e.split === 'both') { share[0] += v / 2; share[1] += v / 2; } else share[e.payer] += v; });
  const bal = paid[0] - share[0];
  const settle = Math.abs(bal) < 0.5 ? 'ยังไม่มียอดค้าง' : bal > 0 ? `${esc(b)} ต้องจ่ายให้ ${esc(a)} ${fmt(bal)}` : `${esc(a)} ต้องจ่ายให้ ${esc(b)} ${fmt(-bal)}`;
  const byCat = cats.map(c => [c, S.exp.filter(e => e.cat === c).reduce((n, e) => n + toTHB(e.amt, e.cur), 0)]).filter(x => x[1] > 0);
  const byCur = ['CNY', 'HKD', 'THB'].map(c => [c, S.exp.filter(e => e.cur === c).reduce((n, e) => n + +e.amt, 0)]).filter(x => x[1] > 0);
  const nd = nowParts().date, defDay = nd >= trip.start && nd <= trip.end ? nd : trip.start;
  const rows = [...S.exp].sort((x, y) => (y.day + y.ts).localeCompare(x.day + x.ts));
  return head('MY TRAVEL WALLET', 'บัญชีทริป', 'บันทึกเป็น ¥ / HK$ / ฿ แล้วแปลงเป็นบาทให้อัตโนมัติ • แบ่งจ่าย 2 คน') + `
  <div class="grid">
    <div class="card dark"><div class="card-head"><p class="kicker light">ใช้จ่ายรวม</p><span class="pill">THB</span></div><h2 class="big">${fmt(total)}</h2><p>${byCur.map(([c, v]) => fmt(v, c)).join(' • ') || 'ยังไม่มีรายการ'}</p>
      <div class="split"><div><small>${esc(a)} จ่ายไป</small><b>${fmt(paid[0])}</b></div><div><small>${esc(b)} จ่ายไป</small><b>${fmt(paid[1])}</b></div></div><p class="settle">${settle}</p></div>
    <div class="card"><h3>เพิ่มรายจ่าย</h3><form class="exp-form" data-form="exp">
      <div class="row"><input name="amt" type="number" step="0.01" min="0" inputmode="decimal" placeholder="จำนวนเงิน" required><select name="cur">${['CNY', 'HKD', 'THB'].map(c => `<option ${c === ui.moneyCur ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <input name="note" placeholder="รายการ เช่น หม้อไฟ 3rd Chushan">
      <div class="row"><select name="cat">${cats.map(c => `<option>${c}</option>`).join('')}</select><select name="day">${days.map(d => `<option value="${d.date}" ${d.date === defDay ? 'selected' : ''}>${d.num} ${d.dow} ${d.city}</option>`).join('')}</select></div>
      <div class="row"><select name="payer"><option value="0">${esc(a)} จ่าย</option><option value="1">${esc(b)} จ่าย</option></select><select name="split"><option value="both">หารสองคน</option><option value="self">ของคนจ่ายคนเดียว</option></select></div>
      <button class="btn primary" type="submit">${icon('plus')} บันทึก</button></form></div>
    <div class="card"><div class="card-head"><h3>เรทที่ใช้คำนวณ</h3>${btn('อัปเดตออนไลน์', 'ratefetch', 'sm')}</div><form class="row" data-form="rate"><label>¥1 = ฿<input name="CNY" type="number" step="0.0001" value="${S.rates.CNY}"></label><label>HK$1 = ฿<input name="HKD" type="number" step="0.0001" value="${S.rates.HKD}"></label><button class="btn sm" type="submit">ตั้งเรท</button></form><p class="tiny">${esc(S.rates.src)}${S.rates.date ? ' • ' + esc(S.rates.date) : ''}</p>${converter()}</div>
    <div class="card"><h3>ตามหมวด</h3>${byCat.length ? byCat.map(([c, v]) => `<div class="bar"><span>${c}</span><i style="width:${v / total * 100}%"></i><b>${fmt(v)}</b></div>`).join('') : '<p class="muted">ยังไม่มีรายการ</p>'}</div>
    <div class="card span2"><div class="card-head"><h3>รายการทั้งหมด</h3><span class="pill">${S.exp.length} รายการ</span></div>
      ${rows.length ? `<ul class="exp-list">${rows.map(e => `<li><div><b>${esc(e.note || e.cat)}</b><small>${days.find(d => d.date === e.day)?.num || ''} ธ.ค. • ${esc(e.cat)} • ${esc(S.people[e.payer])} จ่าย${e.split === 'both' ? ' • หารสอง' : ''}</small></div><div class="amt"><b>${fmt(e.amt, e.cur)}</b>${e.cur !== 'THB' ? `<small>${fmt(toTHB(e.amt, e.cur))}</small>` : ''}</div><button class="icon-btn" data-action="expdel" data-id="${e.id}" aria-label="ลบ">${icon('trash')}</button></li>`).join('')}</ul>` : '<p class="muted empty">ยังไม่มีรายการ เริ่มบันทึกค่าใช้จ่ายแรกได้เลย</p>'}</div>
  </div>`;
}

function pageTrip() {
  const groups = Object.entries(checkCats).map(([k, t]) => `<h4>${t}</h4>${checklist.map((c, i) => c[0] === k ? `<label class="check"><input type="checkbox" data-check="${i}" ${S.checks[i] ? 'checked' : ''}><span>${esc(c[1])}</span></label>` : '').join('')}`).join('');
  const h = S.hotel;
  return head('MY TRIP', 'ทริปของฉัน', 'ข้อมูลโรงแรม ผู้เดินทาง เช็กลิสต์ และสำรองข้อมูล') + `
  <div class="grid">
    <div class="card"><h3>ผู้เดินทาง</h3><form data-form="people" class="stack"><input name="p0" value="${esc(S.people[0])}" aria-label="คนที่ 1"><input name="p1" value="${esc(S.people[1])}" aria-label="คนที่ 2"><button class="btn sm" type="submit">บันทึกชื่อ</button></form></div>
    <div class="card"><h3>โรงแรม (Futian)</h3><form data-form="hotel" class="stack"><input name="name" placeholder="ชื่อโรงแรม (อังกฤษ)" value="${esc(h.name)}"><input name="zh" placeholder="ชื่อภาษาจีน 酒店名称" value="${esc(h.zh)}"><textarea name="addr" rows="2" placeholder="ที่อยู่ภาษาจีน (ไว้ให้คนขับ DiDi/แท็กซี่ดู)">${esc(h.addr)}</textarea><input name="phone" placeholder="เบอร์โทรโรงแรม" value="${esc(h.phone)}"><div class="row"><button class="btn sm primary" type="submit">บันทึก</button>${btn('แสดงการ์ดให้คนขับ', 'hotelcard', 'sm')}</div></form></div>
    <div class="card span2"><div class="card-head"><h3>เช็กลิสต์ก่อนเดินทาง</h3><span class="pill">${checklist.filter((_, i) => S.checks[i]).length}/${checklist.length}</span></div><div class="checks">${groups}</div></div>
    <div class="card"><h3>สำรองข้อมูล</h3><p class="muted">ข้อมูลทั้งหมดเก็บในเบราว์เซอร์นี้เท่านั้น ส่งออกไฟล์ไว้ย้ายเครื่องหรือแชร์ให้เพื่อนร่วมทริป</p><div class="row wrap">${btn(icon('download') + ' ส่งออก JSON', 'export', 'sm')}${btn(icon('upload') + ' นำเข้า', 'import', 'sm')}${btn('ล้างข้อมูล', 'reset', 'sm danger')}</div></div>
    <div class="card"><h3>ใช้งานออฟไลน์</h3><p class="muted">เปิดแอปนี้ครั้งหนึ่งขณะออนไลน์ แล้วกด “เพิ่มไปยังหน้าจอหลัก” ในเบราว์เซอร์ จะใช้งานได้แม้ไม่มีเน็ต</p><p class="tiny" id="swstate">${navigator.serviceWorker?.controller ? 'พร้อมใช้งานออฟไลน์' : 'กำลังเตรียมไฟล์ออฟไลน์…'}</p></div>
  </div>`;
}

// ---------- map ----------
const dayColor = { '2026-12-03': '#b4564b', '2026-12-04': '#c7772f', '2026-12-05': '#254e48', '2026-12-06': '#3d6fa3', '2026-12-07': '#7a5aa0' };
let LM = null, LMarks = {}, meMarker = null, watchId = null;
const mapPts = () => ui.mapDay ? mapPoints.filter(p => p.days.includes(ui.mapDay)) : mapPoints;
const navUrl = (p, app) => app === 'amap' ? `https://uri.amap.com/marker?position=${p.lon},${p.lat}&name=${encodeURIComponent(p.zh || p.name)}&coordinate=wgs84&callnative=1`
  : `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`;
const gEmbed = () => {
  const f = mapPoints.find(p => p.id === ui.gFocus), pts = mapPts().filter(p => p.route), ll = p => `${p.lat},${p.lon}`;
  if (f) return `https://maps.google.com/maps?q=${ll(f)}(${encodeURIComponent(f.name)})&z=16&hl=en&output=embed`;
  if (ui.mapDay && pts.length > 1) return `https://maps.google.com/maps?saddr=${ll(pts[0])}&daddr=${pts.slice(1).map(ll).join('+to:')}&hl=en&output=embed`;
  return 'https://maps.google.com/maps?ll=22.42,114.06&z=10&hl=en&output=embed';
};
const gDayUrl = () => { const pts = mapPts().filter(p => p.route), ll = p => `${p.lat},${p.lon}`;
  return `https://www.google.com/maps/dir/?api=1&origin=${ll(pts[0])}&destination=${ll(pts.at(-1))}${pts.length > 2 ? '&waypoints=' + pts.slice(1, -1).map(ll).join('%7C') : ''}`; };
function pageMap() {
  if (ui.mapDay === null) { const st = dayStatus(); ui.mapDay = st.phase === 'during' ? st.d.date : ''; }
  const pts = mapPts(), col = p => dayColor[ui.mapDay || p.days[0]];
  return head('ONLINE MAP', 'แผนที่ทริป', 'หมุดทุกจุดตามแผน • เส้นทางของแต่ละวัน • กดหมุดเพื่อนำทางด้วย Google Maps') + `
  <div class="seg" style="margin-bottom:12px">${[['', 'ทั้งหมด'], ...days.map(d => [d.date, d.num + ' ' + d.city])].map(([k, t]) => `<button data-action="mapfilter" data-day="${k}" class="${ui.mapDay === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  ${ui.mapDay ? '' : `<div class="legend">${days.map(d => `<span><i style="background:${dayColor[d.date]}"></i>${d.num} ${d.dow} ${d.city}</span>`).join('')}</div>`}
  <div class="seg" style="margin-bottom:12px">${[['google', 'Google Maps'], ['app', 'แผนที่แอป (หมุดทุกจุด)']].map(([k, t]) => `<button data-action="mapmode" data-mode="${k}" class="${ui.mapMode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="map-wrap">${ui.mapMode === 'google' ? `<iframe id="gmap" src="${gEmbed()}" title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>` : '<div id="map" role="application" aria-label="แผนที่"></div>'}${navigator.onLine ? '' : '<div class="map-offline">ออฟไลน์อยู่ • แผนที่ต้องใช้อินเทอร์เน็ต</div>'}
    <div class="map-tools">${ui.mapMode === 'google' ? (ui.gFocus ? btn('ดูเส้นทางทั้งวัน', 'gclear', 'sm') : '') + (ui.mapDay ? `<a class="btn sm" href="${gDayUrl()}" target="_blank" rel="noopener">เปิดในแอป Google Maps</a>` : '') : btn(icon('locate') + ' ตำแหน่งของฉัน', 'locate', 'sm') + btn('แสดงทุกหมุด', 'fitall', 'sm')}</div></div>
  <div class="card"><div class="card-head"><h3>${ui.mapDay ? thDate(ui.mapDay) + ' • ' + esc(days.find(d => d.date === ui.mapDay).title) : 'ทุกสถานที่'}</h3><span class="pill">${pts.length} จุด</span></div>
    <ul class="plist">${pts.map((p, i) => `<li data-action="mapfocus" data-id="${p.id}"><span class="num" style="background:${col(p)}">${ui.mapDay ? i + 1 : days.find(d => d.date === p.days[0]).num}</span><div><b>${esc(p.name)}</b> <span class="zh">${esc(p.zh)}</span><small>${esc(p.note)}${p.route ? '' : ' • จุดเสริม'}</small></div></li>`).join('')}</ul>
    <p class="tiny">${ui.mapMode === 'google' ? 'Google Maps: เลือกวันเพื่อดูเส้นทาง กดชื่อสถานที่เพื่อดูตำแหน่ง • ในจีนแผ่นดินใหญ่ Google ใช้ไม่ได้ถ้าไม่มี VPN/eSIM ต่างประเทศ ให้สลับเป็นแผนที่แอป' : 'แผนที่ภาษาอังกฤษ: OpenFreeMap / Esri • เปลี่ยนเป็นดาวเทียมหรือภาษาท้องถิ่น (จีน) ได้ที่มุมขวาบน • ในจีนแผ่นดินใหญ่ถ้าแผนที่โหลดช้า ให้กดนำทางด้วย Amap'}</p></div>` + transitCards();
}
function initMap() {
  const el = $('#map'); if (!el || !window.L) { if (el) el.innerHTML = '<div class="map-offline">โหลดแผนที่ไม่ได้</div>'; return; }
  LM = L.map(el, { zoomControl: true, attributionControl: true });
  const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' });
  const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors' });
  const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Imagery © Esri' });
  const rail = L.tileLayer('https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', { maxZoom: 19, subdomains: 'abc', opacity: .85, attribution: 'Rail © OpenRailwayMap' });
  const labels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19 });
  const satEn = L.layerGroup([sat, labels]);
  const topo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors' });
  const en = englishLayer();
  (en || topo).addTo(LM); L.control.layers({ ...(en ? { 'English (ทั้งหมด)': en } : {}), 'English + ภูมิประเทศ': topo, 'English (ถนนเด่น)': esri, 'ดาวเทียม + English': satEn, 'ภาษาท้องถิ่น (OSM 中文)': osm }, { 'เส้นรถไฟ / Metro': rail }, { position: 'topright' }).addTo(LM);
  if (ui.rail) rail.addTo(LM);
  LM.on('overlayadd overlayremove', e => { if (e.layer === rail) ui.rail = e.type === 'overlayadd'; });
  const pts = mapPts(); LMarks = {};
  pts.forEach((p, i) => {
    const c = dayColor[ui.mapDay || p.days[0]], label = ui.mapDay ? i + 1 : days.find(d => d.date === p.days[0]).num;
    const m = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: '', html: `<div class="pin ${p.route ? '' : 'extra'}" style="background:${c}"><b>${label}</b></div>`, iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26] }) }).addTo(LM);
    m.bindPopup(`<div class="pop"><b>${esc(p.name)}</b><span class="zh">${esc(p.zh)}</span><p>${esc(p.note)}</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="${navUrl(p, 'g')}">Google Maps</a></div></div>`);
    LMarks[p.id] = m;
  });
  (ui.mapDay ? [ui.mapDay] : days.map(d => d.date)).forEach(d => {
    const line = mapPoints.filter(p => p.route && p.days.includes(d)).map(p => [p.lat, p.lon]);
    if (line.length > 1) L.polyline(line, { color: dayColor[d], weight: 4, opacity: .7, dashArray: d === '2026-12-04' ? null : '6 8' }).addTo(LM);
  });
  fitAll();
  if (meMarker) meMarker = L.marker(meMarker.getLatLng(), { icon: L.divIcon({ className: '', html: '<div class="me-dot"></div>', iconSize: [16, 16] }) }).addTo(LM);
  setTimeout(() => LM && LM.invalidateSize(), 50);
}
const EN_TEXT = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin']];
function englishLayer() {
  if (!L.maplibreGL || !window.maplibregl || !maplibregl.supported?.({ failIfMajorPerformanceCaveat: false }) && maplibregl.supported) return null;
  try {
    const layer = L.maplibreGL({ style: 'https://tiles.openfreemap.org/styles/liberty', attributionControl: false });
    layer.getAttribution = () => '© OpenFreeMap © OpenMapTiles © OpenStreetMap contributors';
    layer.on('add', () => {
      const gl = layer.getMaplibreMap(); if (!gl) return;
      const toEn = () => gl.getStyle().layers.forEach(l => { const t = l.layout && l.layout['text-field']; if (t && JSON.stringify(t).includes('name')) gl.setLayoutProperty(l.id, 'text-field', EN_TEXT); });
      if (gl.isStyleLoaded()) toEn(); else gl.once('style.load', toEn);
    });
    return layer;
  } catch { return null; }
}
function fitAll() { const pts = mapPts(); if (LM && pts.length) LM.fitBounds(L.latLngBounds(pts.map(p => [p.lat, p.lon])), { padding: [30, 30], maxZoom: 15 }); }
function locate() {
  if (!navigator.geolocation) return toast('อุปกรณ์นี้ไม่รองรับตำแหน่ง');
  toast('กำลังหาตำแหน่ง…'); let first = true;
  if (watchId != null) navigator.geolocation.clearWatch(watchId);
  watchId = navigator.geolocation.watchPosition(pos => {
    const ll = [pos.coords.latitude, pos.coords.longitude];
    if (!LM) return;
    if (meMarker && LM.hasLayer(meMarker)) meMarker.setLatLng(ll);
    else meMarker = L.marker(ll, { icon: L.divIcon({ className: '', html: '<div class="me-dot"></div>', iconSize: [16, 16] }), zIndexOffset: 1000 }).addTo(LM).bindPopup('ตำแหน่งของฉัน');
    if (first) { LM.setView(ll, 15); first = false; }
  }, () => toast('ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง'), { enableHighAccuracy: true, maximumAge: 15000 });
}

// ---------- modal / toast ----------
function modal(html) { $('#modalbody').innerHTML = html + `<div class="row end">${btn('ปิด', 'close', 'ghost')}</div>`; $('#modal').showModal(); }
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); }
function speak(text, lang) {
  if (!('speechSynthesis' in window)) return toast('อุปกรณ์นี้ไม่รองรับเสียงอ่าน');
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = .85;
  const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase())); if (v) u.voice = v;
  speechSynthesis.speak(u);
}

// ---------- events ----------
document.addEventListener('click', e => {
  const n = e.target.closest('[data-nav]'); if (n) { e.preventDefault(); go(n.dataset.nav); return; }
  const b = e.target.closest('[data-action]'); if (!b) return;
  const a = b.dataset.action, id = b.dataset.id;
  switch (a) {
    case 'goto': go(b.dataset.page); break;
    case 'mapday': ui.mapDay = b.dataset.day; go('map'); break;
    case 'mapfilter': ui.mapDay = b.dataset.day; ui.gFocus = null; render(); break;
    case 'mapmode': ui.mapMode = b.dataset.mode; ui.gFocus = null; render(); break;
    case 'gclear': ui.gFocus = null; render(); break;
    case 'mapfocus': { if (ui.mapMode === 'google') { ui.gFocus = id; render(); $('#gmap')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); break; } const m = LMarks[id]; if (m) { LM.setView(m.getLatLng(), 16); m.openPopup(); $('#map').scrollIntoView({ behavior: 'smooth', block: 'center' }); } break; }
    case 'locate': locate(); break;
    case 'routecity': ui.routeCity = b.dataset.city; keepRoute(); render(); break;
    case 'railoverlay': if ($('#modal').open) $('#modal').close(); ui.rail = true; ui.mapDay = ''; ui.mapMode = 'app'; go('map'); break;
    case 'railmaps': modal(`<h2>แผนที่รถไฟ</h2><div class="grid railgrid">${railMaps.map(([k, t, d, links]) => `<div class="card railcard ${k}"><h3>${t}</h3><p class="muted">${d}</p><div class="row wrap">${links.map(l => ext(l[0], l[1], 'sm')).join('')}</div></div>`).join('')}</div><div class="row">${btn(icon('map') + ' ดูเส้นรถไฟบนแผนที่ในแอป', 'railoverlay', 'primary')}</div><p class="tiny">แผนที่ในแอปแสดงเส้นรถไฟจาก OpenRailwayMap ทั้งสองเมือง (ต้องใช้อินเทอร์เน็ต)</p>`); break;
    case 'fitall': fitAll(); break;
    case 'goday': case 'day': ui.day = b.dataset.day; a === 'goday' ? go('plan') : render(); break;
    case 'travel': ui.travelTab = b.dataset.tab; page === 'travel' ? render() : go('travel'); break;
    case 'tick': S.done[id] = !S.done[id]; save(); render(); break;
    case 'customdel': S.custom[ui.day] = (S.custom[ui.day] || []).filter(x => x.id !== id); delete S.done[id]; save(); render(); break;
    case 'fav': S.fav[id] = !S.fav[id]; save(); render(); break;
    case 'want': (S.want ||= {})[id] = !S.want[id]; save(); render(); break;
    case 'placef': ui[b.dataset.k] = b.dataset.v; render(); break;
    case 'sightinfo': { const x = sights.find(y => y.id === id), near = sights.filter(y => y.area === x.area && y.id !== x.id), rts = sightRoutes.filter(r => r.stops.includes(x.id));
      modal(`<img class="sight-hero" src="${esc(x.img)}" alt="${esc(x.name)}" referrerpolicy="no-referrer" onerror="this.remove()"><small class="muted">${esc(x.area)} • ${x.city === 'SZ' ? 'เซินเจิ้น' : 'ฮ่องกง'}</small><h2>${esc(x.name)} <span class="zh">${esc(x.zh)}</span></h2><p class="sight-th">${esc(x.th)}</p><div class="chips">${x.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div><p class="sight-desc">${esc(x.desc)}</p>
      <dl class="facts"><dt>🚉 สถานี</dt><dd>${esc(x.station)}</dd><dt>💴 ค่าเข้า</dt><dd>${esc(x.fee)}</dd><dt>⏱ เผื่อเวลา</dt><dd>${esc(x.time)}</dd><dt>🕘 เวลาเปิด</dt><dd>${esc(x.hours)}</dd><dt>🀄 ชื่อจีน</dt><dd>${esc(x.zh)} <button class="icon-btn" data-action="say" data-text="${esc(x.zh)}" data-lang="${x.city === 'SZ' ? 'zh-CN' : 'zh-HK'}" aria-label="ฟังเสียง">${icon('sound')}</button></dd></dl>
      ${rts.length ? `<p><b>อยู่ในเส้นทางแนะนำ:</b> ${rts.map(r => esc(r.name)).join(' • ')}</p>` : ''}${near.length ? `<p><b>ใกล้กันในย่านนี้:</b></p><div class="chips">${near.map(y => `<button class="chip link" data-action="sightinfo" data-id="${y.id}">${esc(y.name)}</button>`).join('')}</div>` : ''}
      <div class="sight-actions" style="margin-top:14px"><a class="btn" target="_blank" rel="noopener" href="${sightQ(x)}">🗺 Maps ↗</a><button class="btn primary" data-action="addsight" data-id="${x.id}">＋ เพิ่มลงทริป</button></div><p class="tiny">ข้อมูลโดยประมาณ ควรเช็กก่อนไป</p>`); break; }
    case 'addroute': { const r = sightRoutes.find(y => y.id === id); modal(`<h2>เพิ่มเส้นทางลงทริป</h2><p><b>${esc(r.name)}</b><br><span class="muted">${r.stops.map(i => esc(sights.find(x => x.id === i).name)).join(' → ')}</span></p><form data-form="addroute" class="stack"><input type="hidden" name="id" value="${r.id}">${dayPick(r.city)}<label class="fld">เวลาเริ่ม<input name="time" type="time" value="10:00" required></label><p class="tiny">แอปจะใส่เวลาของแต่ละจุดให้ตามเวลาที่ควรเผื่อ + เดินทาง 20 นาที</p><button class="btn primary full" type="submit">เพิ่ม ${r.stops.length} จุดลงแผน</button></form>`); break; }
    case 'addsight': { const x = sights.find(y => y.id === id); modal(`<h2>เพิ่มลงทริป</h2><p><b>${esc(x.name)}</b> <span class="zh">${esc(x.zh)}</span></p><form data-form="addsight" class="stack"><input type="hidden" name="id" value="${x.id}">${dayPick(x.city)}<label class="fld">เวลา (ไม่บังคับ)<input name="time" type="time"></label><button class="btn primary full" type="submit">เพิ่มลงแผน</button></form>`); break; }
    case 'visited': S.visited[id] = !S.visited[id]; save(); render(); break;
    case 'foodf': ui[b.dataset.k] = b.dataset.v; render(); break;
    case 'lang': ui.phraseLang = b.dataset.lang; render(); break;
    case 'say': speak(b.dataset.text, b.dataset.lang); break;
    case 'speak': { const p = phrases[+b.dataset.i]; speak(ui.phraseLang === 'zh-HK' ? p[3].split(' / ')[0] : p[1], ui.phraseLang); break; }
    case 'bigtext': { const p = phrases[+b.dataset.i]; const t = ui.phraseLang === 'zh-HK' ? p[3] : p[1]; modal(`<p class="muted">${esc(p[0])}</p><p class="bigtext">${esc(t)}</p>`); break; }
    case 'expdel': if (confirm('ลบรายการนี้?')) { S.exp = S.exp.filter(x => x.id !== id); save(); render(); } break;
    case 'ratefetch': fetchRates(); break;
    case 'weather': loadWeather(); break;
    case 'simset': { const v = $('#sim').value; if (v) { S.sim = v; save(); render(); } break; }
    case 'simclear': S.sim = ''; save(); render(); break;
    case 'sos': modal(`<h2>เบอร์ฉุกเฉิน</h2><div class="sos-list">${sos.map(([t, n]) => `<a class="sos-item" href="tel:${n}">${icon('phone')}<span>${t}</span><b>${n}</b></a>`).join('')}</div><h3>สถานกงสุลไทย</h3><div class="row wrap">${sosLinks.map(l => ext(l[0], l[1], 'sm')).join('')}</div><p class="tiny">ตรวจสอบเบอร์โทรล่าสุดจากเว็บไซต์ทางการ • พาสปอร์ตหาย ให้แจ้งตำรวจท้องที่และติดต่อสถานกงสุล</p>${S.hotel.name || S.hotel.addr ? `<h3>โรงแรม</h3><p>${esc(S.hotel.name)} ${esc(S.hotel.zh)}<br>${esc(S.hotel.addr)}<br>${S.hotel.phone ? `<a href="tel:${esc(S.hotel.phone)}">${esc(S.hotel.phone)}</a>` : ''}</p>` : ''}`); break;
    case 'hotelcard': { const h = S.hotel; modal(h.addr || h.zh ? `<p class="muted">请带我去这里 • กรุณาพาไปที่นี่</p><p class="bigtext">${esc(h.zh || h.name)}</p><p class="bigaddr">${esc(h.addr)}</p>${h.phone ? `<p>☎ ${esc(h.phone)}</p>` : ''}` : `<h2>ยังไม่มีข้อมูลโรงแรม</h2><p>ไปที่ “ทริปของฉัน” แล้วกรอกชื่อและที่อยู่ภาษาจีนของโรงแรม</p>${btn('ไปกรอกข้อมูล', 'gotrip', 'primary')}`); break; }
    case 'gotrip': $('#modal').close(); go('trip'); break;
    case 'close': $('#modal').close(); break;
    case 'export': { const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }); const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = 'szhk-trip-backup.json'; l.click(); URL.revokeObjectURL(l.href); break; }
    case 'import': $('#importfile').click(); break;
    case 'reset': if (confirm('ล้างข้อมูลทั้งหมดในเครื่องนี้?')) { S = DEF(); save(); render(); toast('ล้างข้อมูลแล้ว'); } break;
  }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  switch (f.dataset.form) {
    case 'addroute': { const r = sightRoutes.find(y => y.id === v.id); let [h, m] = v.time.split(':').map(Number), t = h * 60 + m;
      r.stops.forEach(id => { const x = sights.find(y => y.id === id); (S.custom[v.day] ||= []).push({ id: 'c-' + uid(), time: `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`, text: `${x.name} ${x.zh}` }); t += sightMins(x) + 20; });
      $('#modal').close(); toast(`เพิ่ม ${r.stops.length} จุดลงแผนวันที่ ${days.find(d => d.date === v.day).num} แล้ว`); break; }
    case 'addsight': { const x = sights.find(y => y.id === v.id); (S.custom[v.day] ||= []).push({ id: 'c-' + uid(), time: v.time, text: `${x.name} ${x.zh}` }); $('#modal').close(); toast('เพิ่มลงแผนวันที่ ' + days.find(d => d.date === v.day).num + ' แล้ว'); break; }
    case 'custom': (S.custom[ui.day] ||= []).push({ id: 'c-' + uid(), time: v.time, text: v.text.trim() }); break;
    case 'exp': if (!(+v.amt > 0)) return toast('ใส่จำนวนเงิน'); ui.moneyCur = v.cur; S.exp.push({ id: uid(), amt: +v.amt, cur: v.cur, note: v.note.trim(), cat: v.cat, day: v.day, payer: +v.payer, split: v.split, ts: new Date().toISOString() }); toast('บันทึกแล้ว'); break;
    case 'rate': S.rates = { ...S.rates, CNY: +v.CNY || S.rates.CNY, HKD: +v.HKD || S.rates.HKD, src: 'ตั้งเองโดยผู้ใช้', date: nowParts().date }; toast('ตั้งเรทแล้ว'); break;
    case 'people': S.people = [v.p0.trim() || 'คนที่ 1', v.p1.trim() || 'คนที่ 2']; toast('บันทึกแล้ว'); break;
    case 'route': { ui.routeFrom = v.from; ui.routeTo = v.to; const app = e.submitter?.value || 'google'; window.open(routeUrl(v.from, v.to, app), '_blank', 'noopener'); return; }
    case 'hotel': S.hotel = { name: v.name.trim(), zh: v.zh.trim(), addr: v.addr.trim(), phone: v.phone.trim() }; toast('บันทึกโรงแรมแล้ว'); break;
  }
  save(); render();
});
document.addEventListener('input', e => {
  if (e.target.id === 'placeq') { ui.placeQ = e.target.value; filterSights(); return; }
  if (e.target.id === 'daynote') { S.notes[e.target.dataset.day] = e.target.value; save(); }
  if (e.target.id === 'convAmt' || e.target.id === 'convCur') {
    ui.conv = $('#convAmt').value; ui.convCur = $('#convCur').value;
    const box = e.target.closest('.card'), tmp = document.createElement('div'); tmp.innerHTML = converter();
    box.querySelector('#convOut').textContent = tmp.querySelector('#convOut').textContent; box.querySelector('#convOther').textContent = tmp.querySelector('#convOther').textContent;
  }
});
document.addEventListener('change', e => {
  if (e.target.dataset.check != null) { S.checks[e.target.dataset.check] = e.target.checked; save(); render(); }
  if (e.target.id === 'importfile' && e.target.files[0]) {
    e.target.files[0].text().then(t => { const j = JSON.parse(t); if (j.version !== 1) throw 0; S = Object.assign(DEF(), j); save(); render(); toast('นำเข้าข้อมูลแล้ว'); }).catch(() => toast('ไฟล์ไม่ถูกต้อง')).finally(() => { e.target.value = ''; });
  }
});
function go(p) { page = p; history.pushState(null, '', '#' + p); render(); scrollTo({ top: 0 }); }
addEventListener('popstate', () => { page = (location.hash.slice(1) || 'home'); if (!nav.some(n => n[0] === page)) page = 'home'; render(); });
addEventListener('online', () => { const n = $('#net'); if (n) n.textContent = 'ออนไลน์'; });
addEventListener('offline', () => { const n = $('#net'); if (n) n.textContent = 'ออฟไลน์'; });
setInterval(() => { if (page === 'now' && !document.querySelector('input:focus')) render(); }, 60000);

render();
if (navigator.onLine && (!WX?.at || page === 'now')) loadWeather(true);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { const s = $('#swstate'); if (s) s.textContent = 'พร้อมใช้งานออฟไลน์'; }).catch(() => {});
