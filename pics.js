// Egna teckningar till orden. Varje bild ritas i en 100x100-ruta.
// Saknas en bild används emojin som reserv.
window.PICS = (() => {
  const sh = '<ellipse cx="50" cy="93" rx="32" ry="4.5" fill="#0000001f"/>';
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d2340"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
  const P = {
    sol: `<g>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="46" y="4" width="8" height="18" rx="4" fill="#ffb703" transform="rotate(${a} 50 50)"/>`).join('')}</g>
      <circle cx="50" cy="50" r="28" fill="#ffd23f"/><circle cx="50" cy="50" r="28" fill="none" stroke="#ffb703" stroke-width="3"/>
      <ellipse cx="41" cy="38" rx="9" ry="5" fill="#fff" opacity=".5"/>${eye(41,48)}${eye(59,48)}
      <path d="M40 58 Q50 67 60 58" stroke="#c4590a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="57" r="4" fill="#ff8a5c" opacity=".6"/><circle cx="65" cy="57" r="4" fill="#ff8a5c" opacity=".6"/>`,
    mus: `${sh}<path d="M80 74 Q96 70 92 56" stroke="#e58aa0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="56" cy="70" rx="28" ry="20" fill="#a9b1c2"/><ellipse cx="60" cy="78" rx="18" ry="8" fill="#c7cdd9"/>
      <circle cx="30" cy="40" r="13" fill="#a9b1c2"/><circle cx="30" cy="40" r="8" fill="#f6b8c6"/>
      <circle cx="52" cy="38" r="13" fill="#a9b1c2"/><circle cx="52" cy="38" r="8" fill="#f6b8c6"/>
      <path d="M22 62 Q30 46 50 52 Q60 58 54 70 Z" fill="#a9b1c2"/><circle cx="20" cy="63" r="4.5" fill="#ff7a9a"/>${eye(36,56,3.5)}
      <path d="M22 66 l-10 -2 M22 66 l-9 4" stroke="#7a8296" stroke-width="1.5"/>`,
    bil: `${sh}<path d="M8 70 Q8 56 20 54 L30 54 L40 38 Q44 33 52 33 L68 33 Q75 33 79 39 L86 54 Q94 56 94 66 L94 74 L8 74Z" fill="#ff4d4d"/>
      <path d="M8 70 L94 70 L94 76 L8 76Z" fill="#d93636"/><path d="M42 52 L49 40 L58 40 L58 52Z M63 52 L63 40 L71 40 Q74 40 76 44 L80 52Z" fill="#bfe9ff"/>
      <rect x="86" y="58" width="8" height="5" rx="2" fill="#ffe28a"/><rect x="8" y="60" width="6" height="5" rx="2" fill="#ffb3b3"/>
      <circle cx="28" cy="76" r="11" fill="#2b2f45"/><circle cx="28" cy="76" r="5" fill="#c9ced9"/><circle cx="74" cy="76" r="11" fill="#2b2f45"/><circle cx="74" cy="76" r="5" fill="#c9ced9"/>`,
    ko: `${sh}<rect x="22" y="50" width="62" height="32" rx="14" fill="#fff"/><path d="M40 52 q10 8 4 18 q-12 2 -14 -10Z M66 60 q8 -6 14 4 q-2 10 -12 8Z" fill="#2b2f45"/>
      <rect x="28" y="76" width="8" height="15" rx="3" fill="#fff"/><rect x="70" y="76" width="8" height="15" rx="3" fill="#fff"/>
      <path d="M14 30 q-6 -10 -2 -14 M38 30 q6 -10 2 -14" stroke="#e8c27a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="26" cy="44" rx="17" ry="18" fill="#fff" stroke="#e3e6ef" stroke-width="2"/><ellipse cx="26" cy="56" rx="14" ry="9" fill="#ffb3c4"/>
      <circle cx="21" cy="56" r="2" fill="#c45b75"/><circle cx="31" cy="56" r="2" fill="#c45b75"/>${eye(20,40,3)}${eye(32,40,3)}`,
    is: `${sh}<rect x="22" y="24" width="56" height="60" rx="12" fill="#9fdcff"/><rect x="22" y="24" width="56" height="60" rx="12" fill="none" stroke="#5fb8ea" stroke-width="3"/>
      <path d="M30 34 L46 34 L30 52Z" fill="#fff" opacity=".7"/><rect x="58" y="62" width="10" height="10" rx="3" fill="#fff" opacity=".45"/>`,
    'ö': `<ellipse cx="50" cy="80" rx="46" ry="14" fill="#3fa9f5"/><path d="M12 80 Q50 50 88 80Z" fill="#ffd98a"/>
      <path d="M50 74 Q48 50 56 30" stroke="#a0662f" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M56 30 Q40 20 28 30 Q42 26 56 32Z M56 30 Q72 18 84 30 Q70 26 56 32Z M56 30 Q50 14 38 12 Q54 18 56 32Z M56 30 Q66 12 76 14 Q62 20 56 32Z" fill="#43b05c"/>
      <circle cx="58" cy="34" r="3.5" fill="#7a4a1f"/><path d="M18 86 q6 -3 12 0 M66 88 q6 -3 12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`,
    ros: `<path d="M50 50 L50 94" stroke="#3a9b4f" stroke-width="5"/><path d="M50 74 Q30 64 26 74 Q38 82 50 74Z M50 66 Q70 56 74 66 Q62 74 50 66Z" fill="#43b05c"/>
      <circle cx="50" cy="34" r="22" fill="#ff3b5c"/><path d="M50 34 m-10 0 a10 10 0 1 1 10 10 a14 14 0 1 1 -14 -14" stroke="#c4123a" stroke-width="3" fill="none"/>
      <path d="M30 40 Q36 58 50 56 Q64 58 70 40 Q60 52 50 50 Q40 52 30 40Z" fill="#e02448"/>`,
    hus: `${sh}<rect x="20" y="44" width="60" height="46" fill="#ffd98a"/><rect x="62" y="18" width="10" height="20" fill="#a0662f"/>
      <path d="M12 48 L50 14 L88 48Z" fill="#ff4d4d"/><path d="M12 48 L88 48 L84 52 L16 52Z" fill="#d93636"/>
      <rect x="42" y="62" width="16" height="28" rx="3" fill="#2b59ff"/><circle cx="54" cy="77" r="1.8" fill="#ffd23f"/>
      <rect x="25" y="58" width="12" height="12" rx="2" fill="#bfe9ff"/><rect x="63" y="58" width="12" height="12" rx="2" fill="#bfe9ff"/>
      <path d="M31 58 v12 M25 64 h12 M69 58 v12 M63 64 h12" stroke="#fff" stroke-width="1.5"/>`,
    'båt': `<path d="M4 84 Q14 78 24 84 T44 84 T64 84 T84 84 T104 84 V100 H4Z" fill="#3fa9f5"/>
      <path d="M48 12 L48 68" stroke="#7a4a1f" stroke-width="3.5"/><path d="M51 14 L80 62 L51 62Z" fill="#fff"/><path d="M45 22 L22 62 L45 62Z" fill="#ffd23f"/>
      <path d="M14 68 L86 68 L76 84 L24 84Z" fill="#ff4d4d"/><path d="M18 72 L82 72" stroke="#fff" stroke-width="3"/>`,
    ost: `${sh}<path d="M12 60 L80 30 L90 50 L90 84 L12 84Z" fill="#ffc93c"/><path d="M12 60 L90 50 L90 84 L12 84Z" fill="#ffd96a"/>
      <circle cx="34" cy="70" r="6" fill="#f2b21f"/><circle cx="62" cy="64" r="4" fill="#f2b21f"/><circle cx="72" cy="76" r="5" fill="#f2b21f"/><circle cx="56" cy="44" r="4" fill="#f2b21f"/>`,
    get: `${sh}<rect x="30" y="52" width="58" height="28" rx="13" fill="#f1e4cc"/><rect x="38" y="74" width="7" height="17" rx="3" fill="#d9c7a5"/><rect x="74" y="74" width="7" height="17" rx="3" fill="#d9c7a5"/>
      <path d="M86 56 q8 -6 6 -12" stroke="#f1e4cc" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M22 22 q4 -14 14 -12 M30 24 q8 -10 16 -6" stroke="#a88a5c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="28" cy="44" rx="15" ry="18" fill="#f1e4cc"/><path d="M8 32 L18 38 L14 42Z M48 32 L38 38 L42 42Z" fill="#d9c7a5"/>
      <path d="M22 60 L28 74 L34 60Z" fill="#fff"/>${eye(22,40,3)}${eye(34,40,3)}<ellipse cx="28" cy="54" rx="6" ry="3" fill="#e8b6a0"/>`,
    'tåg': `${sh}<circle cx="24" cy="18" r="7" fill="#e6ebf5"/><circle cx="34" cy="10" r="5" fill="#e6ebf5"/>
      <rect x="18" y="28" width="12" height="18" fill="#2b2f45"/><rect x="10" y="44" width="56" height="30" rx="6" fill="#2b59ff"/>
      <rect x="56" y="26" width="34" height="48" rx="6" fill="#ff4d4d"/><rect x="62" y="32" width="22" height="16" rx="3" fill="#bfe9ff"/>
      <path d="M6 74 L94 74" stroke="#ffd23f" stroke-width="5"/>
      <circle cx="24" cy="80" r="9" fill="#2b2f45"/><circle cx="48" cy="80" r="9" fill="#2b2f45"/><circle cx="76" cy="80" r="9" fill="#2b2f45"/>
      <circle cx="24" cy="80" r="3.5" fill="#ffd23f"/><circle cx="48" cy="80" r="3.5" fill="#ffd23f"/><circle cx="76" cy="80" r="3.5" fill="#ffd23f"/>`,
    sko: `${sh}<path d="M10 82 L10 56 Q12 46 22 46 L40 46 Q48 60 64 62 L82 66 Q94 70 94 82Z" fill="#2b59ff"/>
      <path d="M8 82 L96 82 L96 90 L8 90Z" fill="#fff"/><path d="M8 82 L96 82" stroke="#d6dbe8" stroke-width="2"/>
      <path d="M38 50 L46 46 M42 56 L50 52 M48 61 L56 57" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 70 Q74 66 86 74" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    ris: `${sh}<path d="M20 44 Q28 26 50 26 Q72 26 80 44Z" fill="#fff"/><circle cx="34" cy="38" r="2" fill="#eee"/><circle cx="54" cy="32" r="2" fill="#eee"/><circle cx="66" cy="40" r="2" fill="#eee"/>
      <path d="M12 44 L88 44 Q86 80 50 84 Q14 80 12 44Z" fill="#ff7a3d"/><path d="M20 56 Q50 64 80 56" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`,
    val: `<path d="M4 84 Q14 78 24 84 T44 84 T64 84 T84 84 T104 84 V100 H4Z" fill="#3fa9f5"/>
      <path d="M46 26 q-6 -12 -14 -12 M46 26 q4 -14 14 -14 M46 26 v-16" stroke="#9fdcff" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M10 60 Q12 30 46 30 Q78 30 82 60 L92 50 Q98 62 90 72 Q96 82 90 84 L80 72 Q70 84 44 84 Q10 84 10 60Z" fill="#3b6fd8"/>
      <path d="M14 66 Q40 82 74 70 Q66 82 44 82 Q20 82 14 66Z" fill="#bfe0ff"/>${eye(30,54,4)}<path d="M22 66 Q30 70 40 66" stroke="#1d2340" stroke-width="2" fill="none"/>`,
    'lök': `${sh}<path d="M50 6 Q46 20 50 30 M50 30 Q56 18 62 10" stroke="#43b05c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M50 28 Q86 46 80 70 Q74 90 50 90 Q26 90 20 70 Q14 46 50 28Z" fill="#c9a0d6"/>
      <path d="M50 30 Q36 54 40 88 M50 30 Q64 54 60 88" stroke="#a374b8" stroke-width="2" fill="none"/><path d="M44 90 l-4 4 M50 90 v5 M56 90 l4 4" stroke="#a0662f" stroke-width="2"/>`,
    'räv': `${sh}<path d="M14 18 L34 40 L20 50Z M86 18 L66 40 L80 50Z" fill="#ff7a3d"/><path d="M18 26 L30 40 L22 44Z M82 26 L70 40 L78 44Z" fill="#2b2f45"/>
      <path d="M18 44 Q50 20 82 44 L50 88Z" fill="#ff7a3d"/><path d="M18 44 Q30 62 50 64 Q70 62 82 44 L50 88Z" fill="#fff"/>
      <circle cx="50" cy="84" r="5" fill="#2b2f45"/>${eye(38,48,3.5)}${eye(62,48,3.5)}`,
    orm: `${sh}<path d="M14 80 Q14 62 30 64 Q46 66 46 52 Q46 38 62 40 Q78 42 78 30" stroke="#43b05c" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M14 80 Q14 62 30 64 Q46 66 46 52 Q46 38 62 40 Q78 42 78 30" stroke="#8fe08a" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>
      <ellipse cx="80" cy="26" rx="12" ry="9" fill="#43b05c"/>${eye(82,23,2.8)}<path d="M92 28 l6 -2 m-6 2 l6 3" stroke="#ff4d6d" stroke-width="2" stroke-linecap="round"/>`,
    apa: `${sh}<circle cx="18" cy="46" r="11" fill="#a0662f"/><circle cx="82" cy="46" r="11" fill="#a0662f"/><circle cx="18" cy="46" r="6" fill="#f2c9a0"/><circle cx="82" cy="46" r="6" fill="#f2c9a0"/>
      <circle cx="50" cy="48" r="32" fill="#a0662f"/><path d="M50 40 Q36 26 30 40 Q22 56 34 70 Q50 82 66 70 Q78 56 70 40 Q64 26 50 40Z" fill="#f2c9a0"/>
      ${eye(41,46,3.5)}${eye(59,46,3.5)}<circle cx="46" cy="58" r="1.6" fill="#7a4a1f"/><circle cx="54" cy="58" r="1.6" fill="#7a4a1f"/>
      <path d="M40 64 Q50 72 60 64" stroke="#7a4a1f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    ben: `${sh}<g transform="rotate(-25 50 50)"><rect x="24" y="43" width="52" height="14" fill="#fff"/>
      <circle cx="22" cy="42" r="9" fill="#fff"/><circle cx="22" cy="58" r="9" fill="#fff"/><circle cx="78" cy="42" r="9" fill="#fff"/><circle cx="78" cy="58" r="9" fill="#fff"/>
      <path d="M24 46 L76 46" stroke="#e3e6ef" stroke-width="2"/></g>`,
    bok: `${sh}<path d="M50 30 Q32 22 10 26 L10 82 Q32 78 50 86Z" fill="#fff"/><path d="M50 30 Q68 22 90 26 L90 82 Q68 78 50 86Z" fill="#f4f6ff"/>
      <path d="M6 30 L10 30 L10 82 Q32 78 50 86 Q68 78 90 82 L90 30 L94 30 L94 88 L6 88Z" fill="#2b59ff"/>
      <path d="M18 38 L42 40 M18 48 L42 50 M18 58 L36 60 M58 40 L82 38 M58 50 L82 48 M58 60 L76 58" stroke="#c9d0ea" stroke-width="3" stroke-linecap="round"/>`,
    'ägg': `${sh}<path d="M50 12 Q76 14 78 56 Q78 88 50 88 Q22 88 22 56 Q24 14 50 12Z" fill="#fff6e6"/>
      <ellipse cx="38" cy="36" rx="6" ry="10" fill="#fff" transform="rotate(20 38 36)"/><path d="M50 12 Q76 14 78 56 Q78 88 50 88" stroke="#f0dcc0" stroke-width="3" fill="none"/>`,
    'öga': `<path d="M6 50 Q50 6 94 50 Q50 94 6 50Z" fill="#fff" stroke="#2b2f45" stroke-width="4"/>
      <circle cx="50" cy="50" r="20" fill="#3fa9f5"/><circle cx="50" cy="50" r="9" fill="#1d2340"/><circle cx="56" cy="44" r="4" fill="#fff"/>
      <path d="M22 30 l-6 -8 M36 22 l-3 -9 M50 19 v-10 M64 22 l3 -9 M78 30 l6 -8" stroke="#2b2f45" stroke-width="3.5" stroke-linecap="round"/>`,
    'öra': `<path d="M60 92 Q30 96 30 70 Q30 56 24 46 Q16 28 34 14 Q56 0 74 18 Q86 34 76 54 Q70 66 74 76 Q76 90 60 92Z" fill="#f7b98f"/>
      <path d="M44 66 Q40 52 36 44 Q32 30 46 24 Q62 18 66 36 Q68 46 60 52" stroke="#d9875a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    gris: `${sh}<path d="M18 30 L26 8 L40 24Z M82 30 L74 8 L60 24Z" fill="#ff9fb8"/><circle cx="50" cy="52" r="34" fill="#ffb8ca"/>
      <ellipse cx="50" cy="62" rx="15" ry="11" fill="#ff8aa6"/><ellipse cx="45" cy="62" rx="3" ry="4.5" fill="#c4426a"/><ellipse cx="55" cy="62" rx="3" ry="4.5" fill="#c4426a"/>
      ${eye(37,44,3.5)}${eye(63,44,3.5)}<circle cx="28" cy="58" r="5" fill="#ff8aa6" opacity=".6"/><circle cx="72" cy="58" r="5" fill="#ff8aa6" opacity=".6"/>`,
    fisk: `<path d="M70 50 L94 30 L90 50 L94 70Z" fill="#ff9a3d"/><path d="M40 30 Q50 14 62 30Z" fill="#ff9a3d"/>
      <ellipse cx="46" cy="50" rx="34" ry="22" fill="#ff7a3d"/><path d="M50 30 Q58 50 50 70 M60 32 Q68 50 60 68" stroke="#ffb066" stroke-width="3" fill="none"/>
      ${eye(26,46,4.5)}<path d="M14 58 Q20 60 22 56" stroke="#1d2340" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="12" cy="30" r="3" fill="none" stroke="#9fdcff" stroke-width="2"/><circle cx="6" cy="20" r="2" fill="none" stroke="#9fdcff" stroke-width="2"/>`,
    katt: `${sh}<path d="M16 40 L20 8 L42 26Z M84 40 L80 8 L58 26Z" fill="#ffa64d"/><path d="M22 30 L24 16 L34 26Z M78 30 L76 16 L66 26Z" fill="#ffd0d8"/>
      <ellipse cx="50" cy="52" rx="36" ry="32" fill="#ffa64d"/><path d="M44 22 L46 34 M50 21 V34 M56 22 L54 34" stroke="#e5781f" stroke-width="3" stroke-linecap="round"/>
      ${eye(36,48,4.5)}${eye(64,48,4.5)}<path d="M46 60 L54 60 L50 65Z" fill="#ff7a9a"/>
      <path d="M50 65 Q44 72 40 68 M50 65 Q56 72 60 68" stroke="#7a3d10" stroke-width="2" fill="none"/>
      <path d="M30 62 L12 58 M30 66 L12 68 M70 62 L88 58 M70 66 L88 68" stroke="#7a3d10" stroke-width="1.5"/>`,
    hund: `${sh}<ellipse cx="50" cy="52" rx="30" ry="32" fill="#e0a56a"/><path d="M24 26 Q8 30 12 62 Q20 68 26 56Z M76 26 Q92 30 88 62 Q80 68 74 56Z" fill="#8a5528"/>
      <ellipse cx="50" cy="66" rx="16" ry="13" fill="#f6dcc0"/><ellipse cx="50" cy="58" rx="7" ry="5" fill="#2b2f45"/>
      ${eye(39,44,4)}${eye(61,44,4)}<path d="M50 63 V68 Q44 74 40 70 M50 68 Q56 74 60 70" stroke="#2b2f45" stroke-width="2" fill="none"/>
      <path d="M48 72 Q50 82 54 72Z" fill="#ff7a9a"/>`,
    yxa: `${sh}<rect x="44" y="20" width="10" height="72" rx="5" fill="#c98a4b" transform="rotate(15 50 56)"/>
      <path d="M48 14 Q20 10 14 22 Q12 40 22 46 Q30 34 52 34Z" fill="#a9b1c2"/><path d="M14 22 Q12 40 22 46" stroke="#e6ebf5" stroke-width="3" fill="none"/>`,
    uggla: `${sh}<path d="M24 22 L32 34 L22 36Z M76 22 L68 34 L78 36Z" fill="#8a5528"/><ellipse cx="50" cy="56" rx="30" ry="34" fill="#a0662f"/>
      <ellipse cx="50" cy="68" rx="18" ry="20" fill="#e8c9a0"/><path d="M40 62 q4 3 8 0 M52 62 q4 3 8 0 M44 72 q4 3 8 0 M50 80 q4 3 8 0" stroke="#c49a6a" stroke-width="2" fill="none"/>
      <circle cx="38" cy="42" r="12" fill="#fff"/><circle cx="62" cy="42" r="12" fill="#fff"/>${eye(38,42,6)}${eye(62,42,6)}<path d="M46 50 L54 50 L50 58Z" fill="#ffb703"/>
      <path d="M38 88 l-3 5 M42 88 l0 6 M58 88 l0 6 M62 88 l3 5" stroke="#ffb703" stroke-width="2.5" stroke-linecap="round"/>`,
    banan: `${sh}<path d="M18 30 Q24 76 80 74 Q86 72 84 66 Q40 64 30 26Z" fill="#ffd23f"/><path d="M30 26 Q40 64 84 66" stroke="#e8b10a" stroke-width="3" fill="none"/>
      <path d="M18 30 L20 20 L28 22 L30 26Z" fill="#7a5a1f"/><circle cx="82" cy="70" r="3" fill="#5a3412"/>`,
    citron: `${sh}<path d="M50 20 Q86 20 90 52 Q86 84 50 84 Q14 84 10 52 Q14 20 50 20Z" fill="#ffe14a"/><path d="M8 52 L2 52 M92 52 L98 52" stroke="#ffe14a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="36" cy="38" rx="9" ry="5" fill="#fff" opacity=".6"/><path d="M52 20 Q60 6 74 10 Q66 22 52 20Z" fill="#43b05c"/>`,
    drake: `${sh}<path d="M70 70 Q92 70 94 50 Q88 62 74 60Z" fill="#43b05c"/><ellipse cx="56" cy="66" rx="26" ry="20" fill="#43b05c"/>
      <path d="M40 48 l4 -8 4 8 M52 46 l4 -8 4 8 M64 48 l4 -8 4 8" fill="#ffb703"/><ellipse cx="58" cy="72" rx="14" ry="10" fill="#bdf0a8"/>
      <path d="M60 52 Q74 30 88 40 Q76 44 66 58Z" fill="#7bd36c"/>
      <ellipse cx="28" cy="44" rx="18" ry="15" fill="#43b05c"/><path d="M20 30 L16 18 L26 28Z M34 30 L38 18 L30 28Z" fill="#ffb703"/>
      ${eye(30,40,3.5)}<circle cx="14" cy="48" r="1.8" fill="#1d2340"/><path d="M14 54 Q24 58 34 52" stroke="#1d2340" stroke-width="2" fill="none"/>
      <rect x="40" y="80" width="8" height="12" rx="3" fill="#43b05c"/><rect x="62" y="80" width="8" height="12" rx="3" fill="#43b05c"/>`,
    elefant: `${sh}<ellipse cx="22" cy="44" rx="18" ry="24" fill="#9aa6c4"/><ellipse cx="78" cy="44" rx="18" ry="24" fill="#9aa6c4"/>
      <ellipse cx="22" cy="44" rx="11" ry="16" fill="#f3b7c6"/><ellipse cx="78" cy="44" rx="11" ry="16" fill="#f3b7c6"/>
      <circle cx="50" cy="44" r="26" fill="#b4bfd9"/><path d="M42 56 Q40 80 52 90 Q60 92 60 86 Q52 82 56 58Z" fill="#b4bfd9"/>
      ${eye(40,40,3.5)}${eye(60,40,3.5)}<path d="M38 60 l-6 8 M62 60 l6 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    jordgubbe: `${sh}<path d="M50 90 Q14 64 18 40 Q24 24 50 30 Q76 24 82 40 Q86 64 50 90Z" fill="#ff3b5c"/>
      <path d="M30 30 L40 18 L50 28 L60 18 L70 30 Q50 40 30 30Z" fill="#43b05c"/><path d="M50 28 V12" stroke="#43b05c" stroke-width="4" stroke-linecap="round"/>
      ${[[34,46],[50,44],[66,46],[40,60],[58,60],[48,74],[30,58],[70,58]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.6" fill="#ffe14a"/>`).join('')}`,
    lejon: `${sh}${Array.from({length:12},(_,i)=>`<circle cx="${50+34*Math.cos(i*Math.PI/6)}" cy="${50+34*Math.sin(i*Math.PI/6)}" r="13" fill="#d9752a"/>`).join('')}
      <circle cx="50" cy="50" r="34" fill="#d9752a"/><circle cx="50" cy="52" r="26" fill="#ffc94d"/><circle cx="30" cy="32" r="7" fill="#ffc94d"/><circle cx="70" cy="32" r="7" fill="#ffc94d"/>
      ${eye(41,46,3.5)}${eye(59,46,3.5)}<ellipse cx="50" cy="62" rx="10" ry="7" fill="#fff1c9"/><path d="M46 57 L54 57 L50 61Z" fill="#7a3d10"/>
      <path d="M50 61 v4 Q46 68 43 66 M50 65 Q54 68 57 66" stroke="#7a3d10" stroke-width="1.8" fill="none"/>`,
    'måne': `<path d="M62 8 Q20 14 20 52 Q20 90 62 94 Q34 80 34 52 Q34 22 62 8Z" fill="#ffe28a"/>
      <circle cx="36" cy="46" r="2.8" fill="#1d2340"/><path d="M28 60 Q32 64 36 60" stroke="#1d2340" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M78 20 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z M84 64 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5Z" fill="#ffd23f"/>`,
    nyckel: `${sh}<circle cx="28" cy="50" r="20" fill="#ffc93c"/><circle cx="28" cy="50" r="8" fill="#bfe9ff"/>
      <rect x="44" y="45" width="48" height="10" rx="3" fill="#ffc93c"/><rect x="70" y="55" width="7" height="12" fill="#ffc93c"/><rect x="82" y="55" width="7" height="9" fill="#ffc93c"/>
      <path d="M18 38 Q24 33 32 34" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`,
    pingvin: `${sh}<ellipse cx="50" cy="56" rx="28" ry="34" fill="#2b2f45"/><ellipse cx="50" cy="62" rx="19" ry="26" fill="#fff"/>
      <path d="M22 50 Q10 64 18 74 Q24 66 26 58Z M78 50 Q90 64 82 74 Q76 66 74 58Z" fill="#2b2f45"/>
      ${eye(42,40,3.5)}${eye(58,40,3.5)}<path d="M44 48 L56 48 L50 56Z" fill="#ffb703"/>
      <ellipse cx="40" cy="90" rx="8" ry="3.5" fill="#ffb703"/><ellipse cx="60" cy="90" rx="8" ry="3.5" fill="#ffb703"/>`,
    'päron': `${sh}<path d="M50 20 Q62 20 62 38 Q62 46 72 56 Q84 72 70 84 Q50 96 30 84 Q16 72 28 56 Q38 46 38 38 Q38 20 50 20Z" fill="#b8e05a"/>
      <path d="M50 20 Q50 12 54 8" stroke="#7a4a1f" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M54 14 Q66 6 72 14 Q62 20 54 14Z" fill="#43b05c"/>
      <ellipse cx="36" cy="66" rx="5" ry="9" fill="#fff" opacity=".45"/>`,
    tomat: `${sh}<circle cx="50" cy="56" r="34" fill="#ff4d4d"/><ellipse cx="36" cy="44" rx="8" ry="5" fill="#fff" opacity=".45"/>
      <path d="M50 26 L40 18 L46 28 L32 28 L46 32 L50 40 L54 32 L68 28 L54 28 L60 18Z" fill="#43b05c"/><path d="M50 26 V14" stroke="#43b05c" stroke-width="4" stroke-linecap="round"/>`,
    'äpple': `${sh}<path d="M50 30 Q70 18 82 36 Q92 60 74 82 Q62 94 50 86 Q38 94 26 82 Q8 60 18 36 Q30 18 50 30Z" fill="#ff3b3b"/>
      <ellipse cx="32" cy="46" rx="6" ry="10" fill="#fff" opacity=".4"/><path d="M50 30 Q48 18 54 10" stroke="#7a4a1f" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M54 18 Q66 8 76 16 Q66 26 54 18Z" fill="#43b05c"/>`,
    'åska': `<path d="M20 56 Q6 56 8 42 Q10 30 24 32 Q28 14 48 16 Q64 18 68 30 Q86 26 90 42 Q92 56 78 56Z" fill="#7d86a6"/>
      <path d="M26 40 Q30 30 40 30" stroke="#a9b1c8" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M52 54 L40 76 L52 76 L44 96 L66 68 L54 68 L62 54Z" fill="#ffd23f"/>`,
    ufo: `<path d="M34 72 L22 96 L78 96 L66 72Z" fill="#fff59a" opacity=".55"/><path d="M30 44 Q32 24 50 24 Q68 24 70 44Z" fill="#9fdcff"/>
      <ellipse cx="50" cy="52" rx="42" ry="14" fill="#a9b1c2"/><ellipse cx="50" cy="48" rx="42" ry="8" fill="#c9ced9"/>
      ${[20,35,50,65,80].map(x=>`<circle cx="${x}" cy="56" r="3.5" fill="#ffd23f"/>`).join('')}<ellipse cx="50" cy="66" rx="16" ry="5" fill="#8a93a8"/>
      <circle cx="50" cy="36" r="6" fill="#7bd36c"/><circle cx="48" cy="35" r="1.4" fill="#1d2340"/><circle cx="52" cy="35" r="1.4" fill="#1d2340"/>`,
    igelkott: `${sh}<path d="M14 76 Q10 40 46 30 Q80 26 88 60 Q90 76 80 80Z" fill="#7a5230"/>
      ${Array.from({length:9},(_,i)=>{const a=Math.PI*(1.05+i*0.1);return `<path d="M${50+30*Math.cos(a)} ${62+30*Math.sin(a)} l${12*Math.cos(a)} ${12*Math.sin(a)}" stroke="#5a3a20" stroke-width="5" stroke-linecap="round"/>`}).join('')}
      <path d="M62 54 Q86 54 94 72 Q86 82 62 80Z" fill="#e8c9a0"/>${eye(76,64,3)}<circle cx="94" cy="72" r="3" fill="#2b2f45"/>`,
    krona: `${sh}<path d="M14 80 L10 30 L32 50 L50 20 L68 50 L90 30 L86 80Z" fill="#ffc93c"/><rect x="12" y="74" width="76" height="12" rx="3" fill="#f2a81f"/>
      <circle cx="10" cy="30" r="5" fill="#ffc93c"/><circle cx="50" cy="20" r="5" fill="#ffc93c"/><circle cx="90" cy="30" r="5" fill="#ffc93c"/>
      <circle cx="32" cy="66" r="5" fill="#ff3b5c"/><circle cx="50" cy="62" r="6" fill="#2b59ff"/><circle cx="68" cy="66" r="5" fill="#43b05c"/>`,
    'snögubbe': `${sh}<circle cx="50" cy="72" r="22" fill="#fff" stroke="#d6e4f0" stroke-width="2"/><circle cx="50" cy="38" r="16" fill="#fff" stroke="#d6e4f0" stroke-width="2"/>
      <rect x="36" y="12" width="28" height="16" rx="2" fill="#2b2f45"/><rect x="30" y="26" width="40" height="5" rx="2" fill="#2b2f45"/>
      ${eye(44,36,2.5)}${eye(56,36,2.5)}<path d="M50 42 L64 46 L50 46Z" fill="#ff7a3d"/>
      <path d="M34 52 Q50 58 66 52 L66 58 Q50 64 34 58Z" fill="#ff3b5c"/><circle cx="50" cy="68" r="2.5" fill="#2b2f45"/><circle cx="50" cy="78" r="2.5" fill="#2b2f45"/>`,
    jul: `${sh}<rect x="44" y="78" width="12" height="12" fill="#a0662f"/><path d="M50 10 L80 80 L20 80Z" fill="#2e9e4f"/><path d="M50 10 L72 60 L28 60Z" fill="#3fb85e"/>
      <path d="M50 4 l3 7 7 0 -6 4 2 7 -6 -4 -6 4 2 -7 -6 -4 7 0Z" fill="#ffd23f"/>
      <circle cx="40" cy="48" r="4" fill="#ff3b5c"/><circle cx="58" cy="40" r="4" fill="#2b59ff"/><circle cx="62" cy="66" r="4" fill="#ffd23f"/><circle cx="36" cy="70" r="4" fill="#ff7a3d"/>`,
    regn: `<path d="M20 50 Q6 50 8 36 Q10 24 24 26 Q28 8 48 10 Q64 12 68 24 Q86 20 90 36 Q92 50 78 50Z" fill="#9fb3d6"/>
      ${[[28,62],[48,70],[68,62],[38,84],[60,86]].map(([x,y])=>`<path d="M${x} ${y} q-5 8 0 10 q5 -2 0 -10Z" fill="#3fa9f5"/>`).join('')}`,
    docka: `${sh}<path d="M50 14 Q76 14 78 50 Q82 90 50 90 Q18 90 22 50 Q24 14 50 14Z" fill="#ff4d6d"/><circle cx="50" cy="38" r="17" fill="#ffe2c8"/>
      <path d="M33 34 Q50 18 67 34 Q60 26 50 26 Q40 26 33 34Z" fill="#7a4a1f"/>${eye(44,38,2.5)}${eye(56,38,2.5)}
      <circle cx="40" cy="45" r="3" fill="#ff8aa6"/><circle cx="60" cy="45" r="3" fill="#ff8aa6"/><path d="M46 48 Q50 51 54 48" stroke="#c4426a" stroke-width="2" fill="none"/>
      <path d="M36 66 Q50 58 64 66 Q60 80 50 80 Q40 80 36 66Z" fill="#ffd23f"/><circle cx="50" cy="70" r="4" fill="#ff7a3d"/>`
  };
  P._kaka = `<circle cx="50" cy="52" r="40" fill="#e8b14f"/><circle cx="50" cy="48" r="38" fill="#ffd98a"/>${[[34,34],[60,30],[66,56],[40,62],[52,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#7a4a1f"/>`).join('')}`;
  P._klossar = `<rect x="10" y="54" width="38" height="38" rx="6" fill="#ffd23f"/><rect x="52" y="54" width="38" height="38" rx="6" fill="#43b05c"/><rect x="31" y="12" width="38" height="38" rx="6" fill="#2b59ff"/>
    <text x="29" y="84" font-size="30" font-family="Andika,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">a</text><text x="71" y="84" font-size="30" font-family="Andika,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">b</text><text x="50" y="42" font-size="30" font-family="Andika,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">c</text>`;
  P._agg = `<path d="M50 8 Q80 10 82 56 Q82 90 50 90 Q18 90 18 56 Q20 10 50 8Z" fill="#7bd36c"/><circle cx="34" cy="40" r="7" fill="#3a9b4f" opacity=".6"/><circle cx="64" cy="66" r="8" fill="#3a9b4f" opacity=".6"/><path d="M30 50 l8 6 l6 -8 l8 7 l8 -6" stroke="#1d2340" stroke-width="3" fill="none"/>`;
  P['enhörning'] = `${sh}<path d="M58 22 Q86 30 88 62 L74 62 Q72 74 70 90 L58 90 L56 72 Q40 74 30 66 Q18 60 16 50 Q16 40 28 36 Q40 30 58 22Z" fill="#fff" stroke="#e8def5" stroke-width="2"/>
      <path d="M52 22 L44 2 L60 20Z" fill="#ffd23f"/><path d="M47 10 L55 12 M49 16 L57 17" stroke="#f2a81f" stroke-width="2"/>
      <path d="M60 20 Q76 14 84 26 Q94 40 90 60 Q84 44 76 38Z" fill="#ff7ab8"/><path d="M66 26 Q80 26 86 40 Q88 50 86 58 Q80 44 72 36Z" fill="#9b7bff"/><path d="M58 24 Q66 20 72 26 Q66 30 62 34Z" fill="#5fd0ff"/>
      <ellipse cx="22" cy="54" rx="9" ry="7" fill="#ffc2d6"/><circle cx="19" cy="53" r="1.6" fill="#c4426a"/>
      ${eye(42,42,4)}<path d="M36 36 l-4 -3 M40 34 l-2 -4" stroke="#1d2340" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="44" cy="54" r="4" fill="#ffb3cf" opacity=".7"/><path d="M60 30 L56 20 L66 26Z" fill="#fff" stroke="#e8def5" stroke-width="2"/>`;
  P.kanin = `${sh}<ellipse cx="36" cy="22" rx="8" ry="20" fill="#f1f1f6" transform="rotate(-10 36 22)"/><ellipse cx="64" cy="22" rx="8" ry="20" fill="#f1f1f6" transform="rotate(10 64 22)"/>
      <ellipse cx="36" cy="22" rx="4" ry="14" fill="#ffc2d6" transform="rotate(-10 36 22)"/><ellipse cx="64" cy="22" rx="4" ry="14" fill="#ffc2d6" transform="rotate(10 64 22)"/>
      <ellipse cx="50" cy="74" rx="26" ry="18" fill="#e6e6ee"/><circle cx="50" cy="52" r="24" fill="#f1f1f6"/>
      ${eye(41,48,3.5)}${eye(59,48,3.5)}<path d="M47 57 L53 57 L50 60Z" fill="#ff7a9a"/><path d="M50 60 Q46 65 43 63 M50 60 Q54 65 57 63" stroke="#7a8296" stroke-width="1.8" fill="none"/>
      <rect x="47" y="62" width="6" height="5" rx="1" fill="#fff" stroke="#d6d6e0"/><circle cx="35" cy="58" r="4" fill="#ffc2d6" opacity=".7"/><circle cx="65" cy="58" r="4" fill="#ffc2d6" opacity=".7"/>
      <ellipse cx="38" cy="90" rx="9" ry="4" fill="#f1f1f6"/><ellipse cx="62" cy="90" rx="9" ry="4" fill="#f1f1f6"/>`;
  P.papegoja = `${sh}<path d="M50 70 L40 96 L50 90 L60 96Z" fill="#2b59ff"/><path d="M46 72 L44 94 L50 88Z" fill="#ffd23f"/>
      <ellipse cx="50" cy="56" rx="22" ry="26" fill="#ff3b3b"/><path d="M30 50 Q22 70 38 80 Q44 66 40 50Z" fill="#43b05c"/><path d="M30 60 Q26 72 36 78" stroke="#2b59ff" stroke-width="4" fill="none"/>
      <circle cx="50" cy="32" r="18" fill="#ff3b3b"/><path d="M40 18 Q46 4 54 14 Q60 2 62 18Z" fill="#ff7a3d"/>
      <circle cx="44" cy="30" r="8" fill="#fff"/>${eye(45,30,3.5)}
      <path d="M56 28 Q74 28 70 46 Q66 40 58 40Z" fill="#ffd23f"/><path d="M58 40 Q64 40 66 44 Q62 46 58 44Z" fill="#2b2f45"/>
      <path d="M42 82 l-2 6 M58 82 l2 6" stroke="#7a8296" stroke-width="3" stroke-linecap="round"/>`;
  P['rådjur'] = `${sh}<ellipse cx="38" cy="90" rx="8" ry="4" fill="#7a4a24"/><ellipse cx="62" cy="90" rx="8" ry="4" fill="#7a4a24"/>
      <ellipse cx="50" cy="74" rx="24" ry="17" fill="#c98b4f"/><ellipse cx="50" cy="76" rx="11" ry="10" fill="#f3dcc0"/>
      <circle cx="33" cy="70" r="2.6" fill="#fff6e8"/><circle cx="38" cy="80" r="2.2" fill="#fff6e8"/><circle cx="66" cy="69" r="2.6" fill="#fff6e8"/><circle cx="63" cy="80" r="2.2" fill="#fff6e8"/>
      <path d="M41 30 L37 14 M38.5 20 L32 16 M59 30 L63 14 M61.5 20 L68 16" stroke="#8a5528" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="28" cy="36" rx="12" ry="6.5" fill="#c98b4f" transform="rotate(-25 28 36)"/><ellipse cx="28" cy="36" rx="7" ry="3.5" fill="#f3b7c6" transform="rotate(-25 28 36)"/>
      <ellipse cx="72" cy="36" rx="12" ry="6.5" fill="#c98b4f" transform="rotate(25 72 36)"/><ellipse cx="72" cy="36" rx="7" ry="3.5" fill="#f3b7c6" transform="rotate(25 72 36)"/>
      <ellipse cx="50" cy="48" rx="19" ry="20" fill="#c98b4f"/><ellipse cx="50" cy="59" rx="10" ry="8" fill="#f3dcc0"/>
      <ellipse cx="50" cy="55" rx="4.5" ry="3.2" fill="#1d2340"/><path d="M50 58 Q47 62 44 61 M50 58 Q53 62 56 61" stroke="#7a4a24" stroke-width="1.6" fill="none"/>
      ${eye(42,45,3.8)}${eye(58,45,3.8)}<circle cx="36" cy="53" r="3.5" fill="#ff9eb5" opacity=".6"/><circle cx="64" cy="53" r="3.5" fill="#ff9eb5" opacity=".6"/>`;
  P['ekorre'] = `${sh}<path d="M66 86 Q96 84 92 50 Q90 22 72 18 Q86 34 80 52 Q76 66 62 72Z" fill="#c85a1e"/><path d="M74 26 Q86 38 82 54" stroke="#e8884a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="90" rx="8" ry="4" fill="#a8461a"/><ellipse cx="56" cy="90" rx="8" ry="4" fill="#a8461a"/>
      <ellipse cx="46" cy="72" rx="20" ry="18" fill="#e0702c"/><ellipse cx="46" cy="76" rx="11" ry="11" fill="#ffe2c2"/>
      <path d="M30 30 L28 14 L40 24Z" fill="#e0702c"/><path d="M62 30 L64 14 L52 24Z" fill="#e0702c"/><path d="M31 27 L30 18 L37 24Z" fill="#ffc2a0"/><path d="M61 27 L62 18 L55 24Z" fill="#ffc2a0"/>
      <circle cx="46" cy="44" r="19" fill="#e0702c"/><ellipse cx="46" cy="53" rx="10" ry="7" fill="#ffe2c2"/>
      <ellipse cx="46" cy="50" rx="3.5" ry="2.6" fill="#5a2a10"/><path d="M46 52 Q43 56 40 55 M46 52 Q49 56 52 55" stroke="#5a2a10" stroke-width="1.6" fill="none"/>
      ${eye(39,42,3.6)}${eye(53,42,3.6)}<circle cx="33" cy="50" r="3.2" fill="#ff9eb5" opacity=".6"/><circle cx="59" cy="50" r="3.2" fill="#ff9eb5" opacity=".6"/>
      <ellipse cx="38" cy="72" rx="5" ry="6" fill="#8a5528"/><path d="M33 68 Q38 63 43 68Z" fill="#5a3a1a"/>`;
  P.ren = `${sh}<ellipse cx="38" cy="90" rx="8" ry="4" fill="#4a3020"/><ellipse cx="62" cy="90" rx="8" ry="4" fill="#4a3020"/>
      <ellipse cx="50" cy="75" rx="24" ry="16" fill="#8a6040"/><path d="M36 64 Q50 84 64 64 Q60 76 50 80 Q40 76 36 64Z" fill="#f4efe6"/>
      <path d="M40 30 Q34 18 24 14 M35 22 Q30 22 26 26 M31 17 Q30 9 26 5 M40 30 Q30 28 20 22 M60 30 Q66 18 76 14 M65 22 Q70 22 74 26 M69 17 Q70 9 74 5 M60 30 Q70 28 80 22" stroke="#e2c99a" stroke-width="4" stroke-linecap="round" fill="none"/>
      <ellipse cx="30" cy="38" rx="10" ry="5.5" fill="#8a6040" transform="rotate(-20 30 38)"/><ellipse cx="30" cy="38" rx="6" ry="3" fill="#f3b7c6" transform="rotate(-20 30 38)"/>
      <ellipse cx="70" cy="38" rx="10" ry="5.5" fill="#8a6040" transform="rotate(20 70 38)"/><ellipse cx="70" cy="38" rx="6" ry="3" fill="#f3b7c6" transform="rotate(20 70 38)"/>
      <ellipse cx="50" cy="48" rx="18" ry="19" fill="#8a6040"/><ellipse cx="50" cy="59" rx="11" ry="8.5" fill="#d9c2a3"/>
      <ellipse cx="50" cy="55" rx="5" ry="3.6" fill="#1d2340"/><path d="M50 58.5 Q47 62 44 61 M50 58.5 Q53 62 56 61" stroke="#5a3a20" stroke-width="1.6" fill="none"/>
      ${eye(42,45,3.8)}${eye(58,45,3.8)}<circle cx="36" cy="53" r="3.5" fill="#ff9eb5" opacity=".6"/><circle cx="64" cy="53" r="3.5" fill="#ff9eb5" opacity=".6"/>`;
  return P;
})();
window.pic = (w, emoji) => window.PICS && window.PICS[w]
  ? `<svg viewBox="0 0 100 100" class="art" role="img" aria-label="${w}">${window.PICS[w]}</svg>`
  : `<span class="emo">${emoji || ''}</span>`;
