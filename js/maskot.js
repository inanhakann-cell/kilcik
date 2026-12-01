// Kilcik: uygulamanin balikci karakteri ve canli deniz sahnesi. Cizim tamamen bu dosyadadir (dis gorsel yok).
import { esc } from './ui.js';

const grad = (id, stops, kind = 'linear', attr = 'x1="0" y1="0" x2="0" y2="1"') => `<${kind}Gradient id="${id}" ${attr}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</${kind}Gradient>`;
const ball = 'cx=".4" cy=".32" r=".8"';
// Renk gecisleri sayfaya bir kez konur; butun cizimler bunlari kullanir.
const DEFS = [
    grad('k-ten', [[0, '#ffe0c2'], [0.5, '#eeb58a'], [1, '#b06a45']], 'radial', ball),
    grad('k-burun', [[0, '#ffd2b0'], [0.55, '#e69a72'], [1, '#b05f40']], 'radial', ball),
    grad('k-yanak', [[0, '#e8694f', 0.55], [1, '#e8694f', 0]], 'radial', ''),
    grad('k-sapka', [[0, '#fff0a3'], [0.35, '#ffcf3f'], [0.72, '#e79d10'], [1, '#9c5f04']], 'radial', 'cx=".36" cy=".24" r=".9"'),
    grad('k-kenar', [[0, '#ffe47c'], [0.5, '#f6b92a'], [1, '#b87208']]),
    grad('k-sakal', [[0, '#ffffff'], [0.55, '#e9edf2'], [1, '#97a5b8']], 'radial', 'cx=".45" cy=".25" r=".85"'),
    grad('k-biyik', [[0, '#ffffff'], [1, '#cfd7e0']]),
    grad('k-iris', [[0, '#8fd6ef'], [0.6, '#2f7fa8'], [1, '#123f5c']], 'radial', ''),
    grad('k-mont', [[0, '#a86704'], [0.22, '#f0ad1c'], [0.5, '#ffd95c'], [0.78, '#eba515'], [1, '#935802']], 'linear', 'x1="0" y1="0" x2="1" y2="0"'),
    grad('k-kol', [[0, '#ffdc66'], [0.6, '#efab1b'], [1, '#a96a06']], 'radial', 'cx=".35" cy=".25" r=".9"'),
    grad('k-kazak', [[0, '#35507c'], [1, '#14213d']]),
    grad('k-tahta', [[0, '#d8925a'], [0.5, '#a75c2e'], [1, '#5c2c14']]),
    grad('k-kirmizi', [[0, '#f0664a'], [0.55, '#c33a26'], [1, '#701a12']]),
    grad('k-kamis', [[0, '#3b2418'], [0.5, '#a97142'], [1, '#f0cf9c']], 'linear', 'x1="0" y1="1" x2="1" y2="0"'),
    grad('k-balik', [[0, '#6f93b3'], [0.5, '#dbe8f1'], [1, '#ffffff']]),
    grad('k-hale', [[0, '#fff3c4', 0.95], [0.25, '#ffd27a', 0.5], [1, '#ffd27a', 0]], 'radial', ''),
    grad('k-ayhale', [[0, '#dfeaff', 0.5], [1, '#dfeaff', 0]], 'radial', ''),
    grad('k-isik', [[0, '#fff1b8', 0.75], [1, '#fff1b8', 0]], 'linear', 'x1="1" y1="0" x2="0" y2="0"'),
    grad('k-bulut', [[0, '#ffffff', 0.95], [1, '#ffffff', 0.35]]),
    ...[['gunduz', ['#1f7fc4', '#6cbbe8', '#cdeaf6']], ['altin', ['#27406f', '#c8617a', '#ffb765']], ['gece', ['#050d20', '#10264b', '#274873']], ['kapali', ['#4a5d73', '#7d8fa1', '#b3bfc9']], ['firtina', ['#1d2735', '#3a4a5c', '#66788a']]].map(([n, c]) => grad(`k-gok-${n}`, [[0, c[0]], [0.6, c[1]], [1, c[2]]])),
    ...[['gunduz', ['#2c9fc0', '#0b4f78']], ['altin', ['#a8647a', '#1c2f55']], ['gece', ['#1d3f66', '#081730']], ['kapali', ['#5f8190', '#1d3c4d']], ['firtina', ['#42586a', '#14232f']]].map(([n, c]) => grad(`k-su-${n}`, [[0, c[0]], [1, c[1]]]))
].join('');
const holder = document.createElement('div');
holder.setAttribute('aria-hidden', 'true');
holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
holder.innerHTML = `<svg width="0" height="0"><defs>${DEFS}</defs></svg>`;
document.body.prepend(holder);

const eye = x => `<g transform="translate(${x} 127)"><ellipse rx="13" ry="9.500" fill="#8a4c31" opacity=".35"/><ellipse rx="11.500" ry="8" fill="#fffdf8"/><circle r="6.600" fill="url(#k-iris)"/><circle r="3" fill="#0a1526"/><circle cx="2.400" cy="-2.600" r="1.900" fill="#fff"/><circle cx="-2" cy="2.500" r=".9" fill="#fff" opacity=".7"/><path d="M-13 0C-9-12 9-12 13 0 8-4.500-8-4.500-13 0Z" fill="#c9835a"/><path d="M-10 9q10 5 20 0" stroke="#a8623f" stroke-width="1.600" fill="none" opacity=".7"/></g>`;
// 240 x 240: gunes yanigi yuz, kir sakal, mavi goz, sari yagmur sapkasi
const HEAD = `<ellipse cx="52" cy="134" rx="13" ry="18" fill="url(#k-ten)"/><ellipse cx="188" cy="134" rx="13" ry="18" fill="url(#k-ten)"/><path d="M47 128q8 4 6 16M193 128q-8 4-6 16" stroke="#a8623f" stroke-width="2.500" fill="none" opacity=".7"/>
<path d="M54 92c-6 36 2 76 24 96 22 18 62 18 84 0 22-20 30-60 24-96Z" fill="url(#k-ten)"/>
<path d="M54 94h132c2 14 1 22-1 29-40-17-90-17-130 0-2-9-2-17-1-29Z" fill="#6b3218" opacity=".36"/>
<circle cx="74" cy="150" r="20" fill="url(#k-yanak)"/><circle cx="166" cy="150" r="20" fill="url(#k-yanak)"/>
<path d="M60 128l-8-4M60 133l-9 1M61 138l-7 5M180 128l8-4M180 133l9 1M179 138l7 5" stroke="#a8623f" stroke-width="1.700" stroke-linecap="round" opacity=".7"/>
<path d="M50 130c-5 36 2 66 20 86 11 14 29 23 50 25 21-2 39-11 50-25 18-20 25-50 20-86-5 12-9 24-17 32-13 8-31 4-53 4s-40 4-53-4c-8-8-12-20-17-32Z" fill="url(#k-sakal)"/>
<g stroke="#a9b6c6" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"><path d="M58 160q4 26 22 48M68 176q6 24 26 46M84 190q6 22 24 42M100 198q4 20 14 36M120 202v34M140 198q-4 20-14 36M156 190q-6 22-24 42M172 176q-6 24-26 46M182 160q-4 26-22 48"/></g>
<path d="M98 174q22 8 44 0-6 22-22 22t-22-22Z" fill="#651f1c"/><path d="M103 176q17 5 34 0l-2 5q-15 4-30 0Z" fill="#fff8ee"/><path d="M108 190q12-8 24 0-5 6-12 6t-12-6Z" fill="#d9675a"/>
<path d="M120 112c-3 14-17 24-17 36 0 11 8 15 17 15s17-4 17-15c0-12-14-22-17-36Z" fill="url(#k-burun)"/><ellipse cx="114" cy="143" rx="5" ry="7" fill="#fff" opacity=".4"/><path d="M110 159q4-3 7 1M130 159q-4-3-7 1" stroke="#7e3d25" stroke-width="2.400" fill="none" stroke-linecap="round"/>
<g class="goz">${eye(89)}${eye(151)}</g>
<path d="M120 158c-10-8-31-8-43 2-8 6-15 8-22 5 5 15 22 22 40 18 12-2 21-8 25-16 4 8 13 14 25 16 18 4 35-3 40-18-7 3-14 1-22-5-12-10-33-10-43-2Z" fill="url(#k-biyik)"/><path d="M112 166q-18-6-38 6M114 171q-16 4-32 8M128 166q18-6 38 6M126 171q16 4 32 8" stroke="#a3b1c2" stroke-width="1.800" fill="none" stroke-linecap="round"/>
<path d="M68 115c7-15 30-17 41-5l-2 6c-12-5-27-4-39-1ZM172 115c-7-15-30-17-41-5l2 6c12-5 27-4 39-1Z" fill="url(#k-biyik)"/><path d="M74 110q12-8 28-2M166 110q-12-8-28-2" stroke="#aebbc9" stroke-width="1.600" fill="none"/>
<g transform="translate(0 -9)"><path d="M56 92c-2-50 22-82 64-82s66 32 64 82c-36-16-92-16-128 0Z" fill="url(#k-sapka)"/><path d="M120 10c-26 14-36 44-38 72M120 10c26 14 36 44 38 72M120 10v70" stroke="#b87708" stroke-width="1.800" fill="none" opacity=".65"/>
<path d="M74 70c0-24 10-42 26-50-10 14-14 30-14 46Z" fill="#fff" opacity=".45"/><path d="M57 80c38-16 88-16 126 0l1 13c-38-16-90-16-128 0Z" fill="#a96a06" opacity=".75"/>
<path d="M16 114c6-22 24-32 42-36 40-12 84-12 124 0 18 4 36 14 42 36 2 9-5 12-12 7-56-30-128-30-184 0-7 5-14 2-12-7Z" fill="url(#k-kenar)"/><path d="M24 110c10-18 26-25 44-28 34-8 70-8 104 0" stroke="#fff3b5" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/><path d="M28 121c56-30 128-30 184 0" stroke="#8f5503" stroke-width="3" fill="none" opacity=".55"/>
<g transform="translate(120 50)"><ellipse rx="33" ry="17" fill="#14305a"/><ellipse rx="33" ry="17" fill="none" stroke="#fff3b5" stroke-width="2"/><g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-17 0h27M-8-6V6M-1-7V7M6-6V6M-17 0l-7-6v12Z"/><path d="M11-6q10 0 12 6-2 6-12 6Z" fill="#fff"/></g></g></g>`;

export const face = (size = 44) => `<svg class="maskot" viewBox="10 -4 220 246" width="${size}" height="${Math.round(size * 1.08)}" aria-hidden="true">${HEAD}</svg>`;

// 320 x 310: sandaldaki balikci. Suyun ustu 262.
const FISHER = `<g class="olta"><path d="M202 246 322 44l2 1L209 250Z" fill="url(#k-kamis)"/><path d="M323 44q16 90 6 208" stroke="#fff" stroke-width="1.200" fill="none" opacity=".85"/><g class="mantar"><circle cx="329" cy="254" r="7" fill="#fff"/><path d="M322 254a7 7 0 0 1 14 0Z" fill="#e8432e"/></g></g>
<path d="M88 268c-4-62 12-96 42-104h60c30 8 46 42 42 104Z" fill="url(#k-mont)"/><path d="M124 162c10 18 62 18 72 0l8 6c-12 26-76 26-88 0Z" fill="url(#k-kazak)"/><path d="M160 184v84" stroke="#9a5f04" stroke-width="3"/><path d="M108 214c4 20 6 36 5 54M212 214c-4 20-6 36-5 54M140 196q-4 30-2 72" stroke="#a56806" stroke-width="2.500" fill="none" opacity=".6"/>
<g fill="#5b3503"><circle cx="169" cy="206" r="4.500"/><circle cx="169" cy="230" r="4.500"/></g><g fill="#ffe9a8"><circle cx="168" cy="205" r="1.400"/><circle cx="168" cy="229" r="1.400"/></g>
<path d="M206 172c22 6 40 32 34 56-4 14-22 22-34 14-6-6-4-16 2-20 2-12-6-24-16-28Z" fill="url(#k-kol)"/><path d="M234 214q-8 4-16 2M236 226q-8 4-18 2" stroke="#a56806" stroke-width="2" fill="none" opacity=".7"/>
<g transform="translate(212 234)"><ellipse rx="15" ry="13" fill="url(#k-ten)"/><path d="M-9-5q8-5 15-1M-11 1q9-4 17 0M-10 7q9-3 15 0" stroke="#a8623f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="14" cy="10" r="8" fill="#1d2a3d"/><circle cx="14" cy="10" r="3.500" fill="#8fa3b8"/><path d="M14 10l10 5" stroke="#c5d2de" stroke-width="2.500" stroke-linecap="round"/></g>
<g class="el"><path d="M118 172c-26 6-52 14-62-2-6-12-6-24-4-36l26 0c0 12 2 18 10 18 10 0 16-2 24-2Z" fill="url(#k-kol)"/><path d="M50 146h30" stroke="#a56806" stroke-width="2.500" opacity=".7"/><path d="M52 138q-4-16 2-26h22q6 12 2 26Z" fill="url(#k-ten)"/><g stroke="#eeb58a" stroke-width="7.500" stroke-linecap="round"><path d="M56 114l-5-18M63 111l-1-22M70 111l3-21M76 116l8-16"/><path d="M53 124l-13-8" stroke="#e2a277"/></g><path d="M58 122q8 6 16 1" stroke="#b06a45" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<g transform="translate(86 20) scale(.62)">${HEAD}</g>
<path d="M30 238c60 16 190 16 264-6-4 30-18 54-38 70H84c-28-12-46-36-54-64Z" fill="url(#k-kirmizi)"/><path d="M42 264c60 12 176 12 240-4M58 284c60 8 148 8 202-2" stroke="#4d100b" stroke-width="2.500" fill="none" opacity=".55"/><path d="M26 232c64 18 196 18 272-8l-2 14c-74 22-206 22-268 8Z" fill="url(#k-tahta)"/><path d="M28 233c64 17 194 17 268-7" stroke="#f3c794" stroke-width="2" fill="none" opacity=".8"/><text x="114" y="262" font-family="Georgia,serif" font-size="16" font-weight="700" letter-spacing="5" fill="#fff3d6">KILÇIK</text>`;

const wavePath = (w, len, amp, h) => { let d = `M${-len * 2} 0`; for (let x = -len * 2; x < w + len * 2; x += len) d += `q${len / 4} ${-amp * 2} ${len / 2} 0t${len / 2} 0`; return `${d}v${h}H${-len * 2}Z`; };
const cloud = (x, y, s, n) => `<g class="bulut b${n}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 24c-12 0-14-16-1-18 1-12 17-15 23-5 7-7 21-3 21 7 12 0 13 16 1 16Z" fill="url(#k-bulut)"/></g>`;
const gull = (x, y, n) => `<g transform="translate(${x} ${y})"><path class="marti m${n}" d="M-11 0Q-6-7 0 0 6-7 11 0" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`;
/** Ayin gorunen hali: phase 0 yeni ay, 0.5 dolunay. */
function moon(x, y, r, phase) {
    const p = ((phase % 1) + 1) % 1, lit = p <= 0.5 ? 1 : 0, k = Math.cos(2 * Math.PI * p) * r;
    return `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="url(#k-ayhale)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#1b2f55"/><path d="M${x} ${y - r}A${r} ${r} 0 0 ${lit} ${x} ${y + r}A${Math.abs(k).toFixed(2)} ${r} 0 0 ${(k > 0) === Boolean(lit) ? 0 : 1} ${x} ${y - r}Z" fill="#f4f1df"/>`;
}
/**
 * Canli deniz. look: { mood, wave (m), rain, moon, stars }; boat: 'buyuk' acilis, 'kucuk' ana ekran, '' yok.
 * Ana ekranda degerler o anki tahminden gelir.
 */
export function seascape(w, h, { mood = 'gunduz', wave = 0.4, rain = false, phase = 0.5, boat = 'kucuk' } = {}) {
    const big = boat === 'buyuk';
    const hz = Math.round(h * (big ? 0.5 : 0.6));
    const amp = Math.min(13, 2.5 + wave * 6) * (big ? 1.3 : 1);
    const sunX = big ? w * 0.86 : boat === 'orta' ? w * 0.8 : w * 0.565;
    const skyY = big ? hz * 0.13 : boat === 'orta' ? hz * 0.2 : hz * 0.5;
    const night = mood === 'gece';
    const dim = mood === 'kapali' || mood === 'firtina';
    const mid = boat === 'orta';
    const s = big ? Math.min(1, w / 380) : mid ? 0.72 : (w > 700 ? 0.6 : 0.46);
    const bx = big || mid ? (w - 330 * s) / 2 : w - 330 * s - 14, by = (big ? hz + h * 0.15 : hz + h * 0.13) - 262 * s;
    const layer = (i, y, o) => {
        const d = wavePath(w, 100, amp * (0.55 + i * 0.16), h);
        return `<g transform="translate(0 ${y})"><g class="su su${i}"><path d="${d}" fill="url(#k-su-${mood})" opacity="${o}" stroke="#eaf6ff" stroke-opacity="${night ? 0.28 : 0.5}" stroke-width="1.600"/><path d="${d}" fill="#04172b" opacity="${(0.05 + i * 0.07).toFixed(2)}"/></g></g>`;
    };
    const stars = night ? `<g fill="#fff">${Array.from({ length: 34 }, (_, i) => `<circle class="yildiz y${i % 3}" cx="${(i * 97) % w}" cy="${(i * 53) % Math.max(20, hz - 20)}" r="${0.6 + (i % 3) * 0.45}"/>`).join('')}</g>` : '';
    return `<svg class="deniz${dim ? ' kapali' : ''}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect width="${w}" height="${h}" fill="url(#k-gok-${mood})"/>${stars}
${night ? moon(sunX, skyY, big ? 24 : 13, phase) : dim ? '' : `<circle class="hale" cx="${sunX}" cy="${mood === 'altin' ? hz - 14 : skyY}" r="${big ? 150 : 84}" fill="url(#k-hale)"/><circle cx="${sunX}" cy="${mood === 'altin' ? hz - 14 : skyY}" r="${big ? 34 : 18}" fill="${mood === 'altin' ? '#ffe0a0' : '#fffbe6'}"/>`}
<g opacity="${night ? 0.16 : mood === 'altin' ? 0.6 : 0.9}">${cloud(w * 0.06, hz * 0.3, big ? 1.5 : 0.9, 1)}${cloud(w * 0.5, hz * 0.14, big ? 1.1 : 0.7, 2)}${cloud(w * 0.78, hz * 0.46, big ? 0.9 : 0.6, 3)}${dim ? cloud(w * 0.3, hz * 0.2, 1.3, 2) + cloud(w * 0.66, hz * 0.1, 1.5, 1) : ''}</g>
${night || rain ? '' : gull(w * 0.3, hz * 0.45, 1) + gull(w * 0.38, hz * 0.6, 2) + gull(w * 0.6, hz * 0.36, 3)}
<path d="M0 ${hz + 2}c${w * 0.05}-18 ${w * 0.12}-34 ${w * 0.2}-32s${w * 0.12} 24 ${w * 0.22} 32Z" fill="${night ? '#0b1b38' : dim ? '#3d5160' : mood === 'altin' ? '#4b3a5e' : '#3f7f86'}"/>
<g transform="translate(${w * 0.16} ${hz - 30})">${night || mood === 'altin' ? '<path class="huzme" d="M0-20-150-44v44Z" fill="url(#k-isik)"/>' : ''}<path d="M-5 2-3.500-18h7L5 2Z" fill="#f7f1e6"/><path d="M-4.500-5-4-11h8l.5 6Z" fill="#d4432f"/><path d="M-4-18h8v-5h-8Z" fill="#ffe9a0"/><path d="M-5-23 0-28l5 5Z" fill="#8f2a1d"/></g>
<rect y="${hz}" width="${w}" height="${h - hz}" fill="url(#k-su-${mood})"/>
${dim ? '' : `<g class="parilti" fill="${night ? '#dfeaff' : '#fff2c4'}">${[0, 1, 2, 3, 4, 5].map(i => `<rect class="p${i % 3}" x="${sunX - 8 - i * 5}" y="${hz + 4 + i * (big ? 13 : 7)}" width="${16 + i * 10}" height="1.800" rx="1" opacity=".5"/>`).join('')}</g>`}
${layer(1, hz + h * 0.06, 0.75)}
${boat ? `<g class="atla" style="--x:${w * 0.28}px;--y:${hz + h * 0.14}px"><g transform="scale(${big ? 1 : 0.6})"><path d="M-22 0q18-15 38 0-20 13-38 0Zm1 0-11-8 2 8-2 8Z" fill="url(#k-balik)"/><circle cx="9" cy="-2" r="1.800" fill="#14213d"/></g></g>` : ''}
${layer(2, hz + h * 0.11, 0.8)}
${boat ? `<g transform="translate(${bx} ${by}) scale(${s})"><g class="gelis"><g class="sandal">${FISHER}</g></g></g>` : ''}
${layer(3, hz + h * 0.165, 0.86)}${layer(4, hz + h * 0.25, 1)}
${rain ? `<g class="yagmur" stroke="#dbe8f4" stroke-width="1.300" opacity=".55">${Array.from({ length: 46 }, (_, i) => `<path d="M${(i * 61) % (w + 40)} ${(i * 37) % h - h}l-5 16m5 ${h - 16}l-5 16"/>`).join('')}</g>` : ''}</svg>`;
}
/** Saatten ve (varsa) tahminden gokyuzu: gunesin gercek yuksekligi, bulut, yagis, dalga. */
export function nowLook(place = null, row = null, now = new Date()) {
    const sun = window.SunCalc;
    const at = place || { lat: 40, lon: 28 };
    const alt = sun ? sun.getPosition(now, at.lat, at.lon).altitude * 180 / Math.PI : 20;
    const light = alt < -6 ? 'gece' : alt < 9 ? 'altin' : 'gunduz';
    const rain = Boolean(row && row.precip > 0.1);
    const storm = Boolean(row && (row.code >= 95 || row.wind >= 22));
    return {
        mood: light === 'gece' ? 'gece' : storm ? 'firtina' : rain || (row && row.cloud >= 80) ? 'kapali' : light,
        wave: row?.wave ?? 0.4, rain, phase: sun ? Math.round(sun.getMoonIllumination(now).phase * 50) / 50 : 0.5
    };
}

/** Kucuk kutuda Kilcik ve deniz (sohbet, ilk acilis). */
export const scene = () => `<div class="sahne">${seascape(400, 300, { ...nowLook(), boat: 'orta' })}</div>`;

const hello = h => (h < 5 ? 'Gece avcısı, hoş geldin!' : h < 11 ? 'Günaydın reis!' : h < 17 ? 'Hoş geldin reis!' : h < 22 ? 'İyi akşamlar reis!' : 'Gece avcısı, hoş geldin!');
export const greeting = () => hello(new Date().getHours());

const LINES = ['Çayını al, denize birlikte bakalım.', 'Oltan hazırsa ben de hazırım.', 'Önce güvenlik, sonra balık.', 'Küçük balığı bırak, büyüsün de gel.', 'Boş dönmek de avdandır; yaz ki öğrenelim.', 'Misinanı kıyıda bırakma, deniz bizim.', 'Acele etme; deniz sabredeni sever.'];

/** Acilis karsilamasi: dokununca hemen, dokunulmazsa kisa surede kapanir. */
export function intro() {
    // Surum yenilemesinde sayfa tekrar yuklenirse ikinci kez cikmaz.
    const last = Number(sessionStorage.getItem('karsilama') || 0);
    if (Date.now() - last < 60000) return;
    sessionStorage.setItem('karsilama', String(Date.now()));
    const box = document.createElement('div');
    box.id = 'intro';
    box.setAttribute('role', 'status');
    box.innerHTML = `${seascape(400, Math.round(400 * innerHeight / innerWidth), { ...nowLook(), boat: 'buyuk' })}<div class="yazi"><p class="ad">${[...'KILÇIK'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</p><p class="selam">${esc(greeting())}</p><p class="soz">${esc(LINES[Math.floor(Math.random() * LINES.length)])}</p></div>`;
    const close = () => { box.classList.add('git'); setTimeout(() => box.remove(), 300); };
    box.addEventListener('click', close);
    document.body.append(box);
    setTimeout(close, matchMedia('(prefers-reduced-motion:reduce)').matches ? 1200 : 3000);
}
