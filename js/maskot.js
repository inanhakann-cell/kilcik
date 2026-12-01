// Kilcik: uygulamanin balikci karakteri. Cizim tamamen bu dosyadadir (dis gorsel yok).
import { esc } from './ui.js';

const HEAD = `<path d="M22 62c0 30 17 46 38 46s38-16 38-46Z" fill="#f3c19b"/><circle cx="22" cy="70" r="7" fill="#f3c19b"/><circle cx="98" cy="70" r="7" fill="#f3c19b"/>
<circle cx="35" cy="83" r="7" fill="#ee9479" opacity=".65"/><circle cx="85" cy="83" r="7" fill="#ee9479" opacity=".65"/>
<g class="goz"><ellipse cx="44" cy="70" rx="5" ry="6.5" fill="#14213d"/><ellipse cx="76" cy="70" rx="5" ry="6.5" fill="#14213d"/><circle cx="46" cy="67.500" r="2" fill="#fff"/><circle cx="78" cy="67.500" r="2" fill="#fff"/></g>
<path d="M48 94q12 13 24 0Z" fill="#8c3b34"/><ellipse cx="60" cy="79" rx="7.500" ry="6" fill="#e59f7a"/>
<path d="M60 84c-6-5-22-4-28 9 9 5 22 3 28-4 6 7 19 9 28 4-6-13-22-14-28-9Z" fill="#fffaf0"/>
<path d="M36 59q8-6 15 0M69 59q8-6 15 0" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M6 60c10-9 14-10 19-11 3-25 17-37 35-37s32 12 35 37c5 1 9 2 19 11 3 4-1 8-6 6-30-9-66-9-96 0-5 2-9-2-6-6Z" fill="#ffc83d"/>
<path d="M25 49c22-6 48-6 70 0" stroke="#d99a12" stroke-width="5" fill="none"/>
<g stroke="#14213d" stroke-width="2.800" stroke-linecap="round" fill="none"><path d="M45 32h24M51 27v10M57 26v12M63 27v10M45 32l-6-5v10Z"/><path d="M69 27q9 0 10 5-1 5-10 5Z" fill="#fffaf0"/></g>`;

export const face = (size = 44) => `<svg class="maskot" viewBox="0 0 120 112" width="${size}" height="${Math.round(size * 0.93)}" aria-hidden="true">${HEAD}</svg>`;

/** Boydan: yagmurluklu balikci, sandalinda, oltasiyla. */
export const scene = () => `<svg class="maskot sahne" viewBox="0 0 320 300" aria-hidden="true">
<circle class="gunes" cx="244" cy="84" r="42" fill="#ff8a5c"/><g class="sandal">
<path d="M202 170 278 62" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><path d="M278 62q20 60 8 150" stroke="#fffaf0" stroke-width="1.500" fill="none"/><circle cx="286" cy="214" r="7" fill="#ff5d4d"/>
<path d="M108 225c-2-58 16-78 52-78s54 20 52 78Z" fill="#ffc83d"/><path d="M160 150v75" stroke="#d99a12" stroke-width="4"/><circle cx="171" cy="178" r="4" fill="#14213d"/><circle cx="171" cy="200" r="4" fill="#14213d"/>
<path d="M196 168q16 14 8 10" stroke="#ffc83d" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="206" cy="172" r="11" fill="#f3c19b"/>
<g class="el"><path d="M121 176 84 142" stroke="#ffc83d" stroke-width="20" stroke-linecap="round"/><circle cx="79" cy="136" r="12" fill="#f3c19b"/></g>
<g transform="translate(94 46)scale(1.100)">${HEAD}</g>
<path d="M62 212h200q-12 46-46 46H108q-34 0-46-46Z" fill="#c4472f"/><path d="M62 212h200l-4 13H66Z" fill="#fffaf0"/></g>
<path class="dalga1" d="M-60 246q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v60H-60Z" fill="#1fa6a0" opacity=".9"/>
<path class="dalga2" d="M-60 264q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v60H-60Z" fill="#12706f"/></svg>`;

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
    box.innerHTML = `${scene()}<p class="ad">KILÇIK</p><p class="selam">${esc(greeting())}</p><p class="soz">${esc(LINES[Math.floor(Math.random() * LINES.length)])}</p>`;
    const close = () => { box.classList.add('git'); setTimeout(() => box.remove(), 300); };
    box.addEventListener('click', close);
    document.body.append(box);
    setTimeout(close, matchMedia('(prefers-reduced-motion:reduce)').matches ? 1200 : 2400);
}
