{
/* ---------- drawing ---------- */
const INK = '#241126', SKIN = '#d9a07a', SKIN2 = '#c08560', HAIR = '#1f1513', HAIR2 = '#3b2a25';
const blobs = [[-27, -160, 13], [-31, -147, 9], [-20, -173, 14], [-7, -180, 14], [8, -181, 14], [21, -174, 14], [30, -161, 12], [33, -148, 8], [0, -172, 16]];
const person = `<ellipse cy="4" rx="27" ry="5" fill="#1a0a20" opacity=".24"/><g class="pf"><g class="ps">
 <g class="balloons sway" stroke="${INK}" stroke-width="1.2"><path d="M30-92Q44-150 34-214M30-92Q58-150 66-200M30-92Q50-160 52-236" fill="none"/><ellipse cx="34" cy="-226" rx="15" ry="18" fill="#ff7d9c"/><ellipse cx="68" cy="-212" rx="15" ry="18" fill="#ffd257"/><ellipse cx="52" cy="-250" rx="15" ry="18" fill="#fff"/></g>
 <g class="a2"><path class="sleeve" d="M0 0V24" stroke-width="15"/><g class="f2" transform="translate(0 24)"><path class="sleeve" d="M0 0V15" stroke-width="13"/><circle cy="24" r="7.5" fill="${SKIN2}"/></g></g>
 <g class="l2"><path class="leg dim" d="M0 0V30" stroke-width="17"/><g class="k2" transform="translate(0 30)"><path class="leg dim" d="M0 0V22" stroke-width="15"/><path d="M-8 32q0-10 8-10 7 0 9 4 9 1 9 6z" fill="#e9e3dc"/></g></g>
 <g class="l1"><path class="leg" d="M0 0V30" stroke-width="18"/><g class="k1" transform="translate(0 30)"><path class="leg" d="M0 0V22" stroke-width="16"/><path d="M-8 32q0-10 8-10 7 0 9 4 9 1 9 6z" fill="#fff"/></g></g>
 <g class="pack"><rect x="-37" y="-112" width="24" height="42" rx="9" fill="#e4572e"/><rect x="-35" y="-94" width="16" height="16" rx="4" fill="#ffb35c"/></g>
 <path class="top" d="M-22-104q2-10 14-11h16q12 1 14 11l3 48q-25 7-50 0z"/>
 <g class="blazer"><path d="M-7-115h14l-3 34z" fill="#fff"/><path d="M-9-116-2-82-13-98zM9-116 2-82 13-98z" fill="#5a5760"/><path d="M0-82v28" stroke="#2c2a31" stroke-width="1.6"/></g>
 <path class="hood" d="M-17-112q17 17 34 0l-3 13q-14 8-28 0z"/>
 <rect x="-8" y="-124" width="16" height="13" rx="6" fill="${SKIN2}"/>
 <g class="hd"><g fill="${HAIR}">${blobs.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`).join('')}</g>
  <ellipse cx="-27" cy="-143" rx="6" ry="8" fill="${SKIN2}"/><path d="M-26-152q0-20 27-20 27 0 27 20v12q-1 23-26 24-27-1-28-24z" fill="${SKIN}"/>
  <path d="M-21-128q5 13 24 12 19-1 24-13-3 14-24 14-20 0-24-13z" fill="#6b4535" opacity=".3"/>
  <g fill="${HAIR}"><circle cx="-20" cy="-164" r="10"/><circle cx="-8" cy="-169" r="9"/><circle cx="5" cy="-170" r="9"/><circle cx="17" cy="-168" r="9"/><circle cx="26" cy="-162" r="7"/></g>
  <path d="M-22-172q6-9 13-3M-4-184q8-6 13 2M14-176q8-5 12 3M-30-156q-3-9 5-11" fill="none" stroke="${HAIR2}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M-10-155q6-4 11-1M13-156q5-3 11 1" stroke="${HAIR}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <g class="eye"><ellipse cx="-4" cy="-145" rx="3.2" ry="4.2" fill="${INK}"/><ellipse cx="18" cy="-145" rx="3.2" ry="4.2" fill="${INK}"/><circle cx="-3" cy="-146.500" r="1.200" fill="#fff"/><circle cx="19" cy="-146.500" r="1.200" fill="#fff"/></g>
  <path d="M8-146q5 9 0 10" stroke="${SKIN2}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-4-130q11 9 21 0-3 9-10 9-8 0-11-9z" fill="#fff" stroke="#8c4038" stroke-width="2" stroke-linejoin="round"/>
  <g class="cap"><path d="M-25-168q26-10 54 0v-14h-54z" fill="#1c2951"/><path d="M-44-186 2-202 50-186 2-170z" fill="#26376b"/><path d="M2-186 40-181v20" stroke="#ffd257" stroke-width="2.500" fill="none"/><circle cx="40" cy="-158" r="4" fill="#ffd257"/></g>
  <g class="phones"><path d="M-29-146q-4-40 31-40 34 0 31 40" fill="none" stroke="#fff" stroke-width="6"/><rect x="-36" y="-154" width="12" height="20" rx="6" fill="#e4572e"/></g>
 </g>
 <g class="a1"><path class="sleeve" d="M0 0V24" stroke-width="15"/><g class="f1" transform="translate(0 24)"><path class="sleeve" d="M0 0V15" stroke-width="13"/><circle cy="24" r="7.500" fill="${SKIN}"/></g></g>
</g></g>`;
const makePerson = svg => {
  svg.setAttribute('viewBox', '-90 -270 180 280'); svg.innerHTML = person; const q = c => svg.querySelector('.' + c), J = {}; for (const c of ['pf', 'ps', 'a1', 'a2', 'f1', 'f2', 'l1', 'l2', 'k1', 'k2', 'hd', 'eye']) J[c] = q(c);
  const at = (e, x, y, r) => e.setAttribute('transform', `translate(${x} ${y}) rotate(${r.toFixed(1)})`);
  return (ph, amt, dir, wave = 0, size = 1) => {               // phase of the stride, how much he's moving, which way he faces
    const s = Math.sin(ph), c = Math.cos(ph), up = Math.abs(c) * 4 * amt;
    J.pf.setAttribute('transform', `scale(${dir * size} ${size})`); J.ps.setAttribute('transform', `translate(0 ${(-up).toFixed(2)})`);
    at(J.l1, -5, -62, -s * 30 * amt); at(J.k1, 0, 30, Math.max(0, c) * 42 * amt); at(J.l2, 6, -62, s * 30 * amt); at(J.k2, 0, 30, Math.max(0, -c) * 42 * amt);
    at(J.a1, -15, -102, s * 32 * amt * (1 - wave) + 6 + wave * 138); at(J.f1, 0, 24, -14 - 18 * amt * (1 - wave) + wave * (Math.sin(ph * 1.7 + performance.now() / 130) * 22 + 10));
    at(J.a2, 17, -102, -s * 32 * amt - 6); at(J.f2, 0, 24, -14 - 18 * amt); J.hd.setAttribute('transform', `rotate(${(s * 1.6 * amt).toFixed(2)} 0 -120)`);
  };
};

const alpaca = (x, c, d = 1) => `<g transform="translate(${x} 4) scale(${.8 * d} .8)"><path d="M-22-14v14M-12-14v14M14-14v14M24-14v14" stroke="#7a4a35" stroke-width="6"/><rect x="-32" y="-46" width="66" height="36" rx="18" fill="${c}"/><path d="M22-40q4-36 12-50h12q6 0 6 9t-9 9l-3 40z" fill="${c}"/><path d="M36-92l-2-12 7 8M44-92l3-11 3 10" fill="${c}"/><circle cx="45" cy="-83" r="2.200" fill="${INK}"/><path d="M-20-46h36v10h-36z" fill="#e4572e"/><path d="M-20-42h36" stroke="#ffd257" stroke-width="3"/></g>`;
const palm = (x, h, c = '#1f6b52') => `<g transform="translate(${x} 10)"><g class="sway"><path d="M0 0Q8-${h / 2} 2-${h}" stroke="#7a4a35" stroke-width="8" fill="none"/><g fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"><path d="M2-${h}q-24-18-44 6M2-${h}q-14-30-36-22M2-${h}q8-32 32-24M2-${h}q26-18 46 6M2-${h}q-4 12-20 22M2-${h}q6 12 22 22"/></g></g></g>`;
const win = (x, y, w, h, nx, ny, c, on = 1) => { let s = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if ((i * 7 + j * 5 + nx) % 4 < on * 3) s += `M${x + i * w / nx + 2} ${y + j * h / ny + 2}h${(w / nx - 5).toFixed(1)}v${(h / ny - 5).toFixed(1)}h-${(w / nx - 5).toFixed(1)}z`; return `<path d="${s}" fill="${c}"/>`; };
const ART = {
  lima: `<path d="M-250 40Q-170-90-120-120-90-250-52-292-30-300-10-262 30-170 60-140 130-70 250 40z" fill="#5d7a3a"/><path d="M-52-292Q-30-300-10-262 30-170 60-140 20-150-10-120-30-190-52-292z" fill="#496330"/><path d="M-90-190Q-60-215-40-196M-104-160q34-26 70-6" stroke="#7f9d50" stroke-width="7" fill="none"/>
   <g fill="#8aa65a"><path d="M-190 30h370l-22-26h-326z"/><path d="M-160 0h300l-20-24h-262z"/><path d="M-134-28h240l-18-22h-206z"/></g><g fill="#cdb79a"><path d="M-190 30h370v8h-370zM-160 0h300v7h-300zM-134-28h240v7h-240z"/></g>
   <g><path d="M-110-52h44v-30l-22-20-22 20zM-50-52h52v-34l-26-22-26 22z" fill="#d9c5a7"/><path d="M-94-52v-18h11v18zM-30-52v-20h12v20z" fill="#4a3428"/><path d="M-114-80l26-24 26 24M-54-84l30-26 30 26" fill="none" stroke="#a9553a" stroke-width="7"/></g>${alpaca(128, '#fff4e6', -1)}${alpaca(196, '#c98d62', -1)}`,
  merced: `<g transform="translate(-196 14)"><path d="M0 0v-70" stroke="#7a4a35" stroke-width="12"/><circle cy="-104" r="44" fill="#6f9a3c"/><circle cx="-18" cy="-114" r="24" fill="#86b04c"/><g fill="#fff"><circle cx="12" cy="-118" r="4"/><circle cx="-6" cy="-92" r="4"/><circle cx="24" cy="-92" r="4"/><circle cx="-26" cy="-104" r="4"/></g></g>
   <rect x="-140" y="-176" width="290" height="200" fill="#fff6ee"/><rect x="-150" y="-190" width="310" height="18" fill="#a3324b"/><rect x="-108" y="-246" width="226" height="52" rx="8" fill="#a3324b"/><text x="5" y="-212" text-anchor="middle" font-size="26" font-weight="600" fill="#ffe7c2">Piccolinas Party</text>
   ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-140 + i * 41.500}-172h41.500v26a20.700 14 0 0 1-41.500 0z" fill="${i % 2 ? '#fff' : '#ff7d9c'}"/>`).join('')}<rect x="-122" y="-122" width="112" height="92" fill="#ffe2ea"/><path d="M-100-30v-34q0-34 34-34t34 34v34" fill="none" stroke="#e2b04a" stroke-width="7"/><path d="M-84-30v-22h36v22z" fill="#e2b04a"/><rect x="24" y="-128" width="62" height="152" fill="#a3324b"/><circle cx="76" cy="-50" r="4" fill="#ffd257"/><rect x="98" y="-122" width="40" height="60" fill="#ffe2ea"/>
   ${[[150, -60, '#ff7d9c'], [168, -92, '#ffd257'], [170, -128, '#fff'], [152, -158, '#ff7d9c'], [176, -34, '#fff'], [146, -24, '#ffd257'], [184, -64, '#ff7d9c'], [170, 0, '#ff7d9c']].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="17" fill="${b[2]}" stroke="#a3324b" stroke-opacity=".25" stroke-width="2"/>`).join('')}`,
  golden: `<path d="M-214 30v-150h428v150z" fill="#f3dcae"/><path d="M-224-120h448v-16h-448z" fill="#8a2f4c"/><path d="M-78 30v-196L0-214l78 48V30z" fill="#fff1d2"/><path d="M-90-160 0-216l90 56" fill="none" stroke="#8a2f4c" stroke-width="14"/><circle cy="-158" r="17" fill="#fff" stroke="#8a2f4c" stroke-width="5"/><path d="M0-168v11h8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-30 30v-74h60v74zM0 30v-74" fill="#8a2f4c" stroke="#fff1d2" stroke-width="3"/>${[-198, -156, -114, 88, 130, 172].map(x => `<path d="M${x}-98h28v44h-28z" fill="#7fa6b8"/><path d="M${x}-76h28M${x + 14}-98v44" stroke="#fff1d2" stroke-width="3"/>`).join('')}<rect x="-132" y="-284" width="264" height="50" rx="7" fill="#8a2f4c"/><text y="-250" text-anchor="middle" font-size="26" font-weight="600" fill="#ffe7c2">Golden Valley High</text><path d="M-70-234v20M70-234v20" stroke="#8a2f4c" stroke-width="7"/><path d="M-212-34h120v36l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8z" fill="#ffd257"/><text x="-152" y="-13" text-anchor="middle" font-size="17" font-weight="600" fill="${INK}">Class of 2018</text>`,
  ucsd: `${palm(-206, 170)}${palm(214, 200)}<path d="M-34 30v-120h68v120z" fill="#8d8379"/><g fill="#cfc6bb"><path d="M-58-84H58l16-26H-74z"/><path d="M-96-114H96l14-26H-110z"/><path d="M-126-144h252l10-26h-272z"/><path d="M-112-174h224l-12-26H-100z"/><path d="M-78-204H78l-12-22H-66z"/></g><g fill="#5c87a8"><path d="M-66-106H66l5-8H-71zM-102-136h204l4-8h-212zM-128-166h256v-8h-256zM-106-196h212l-3-8h-206zM-72-222H72l-3-6H-69z"/></g><path d="M-58-84-34-40M58-84 34-40" stroke="#b3a99d" stroke-width="12"/>
   <path d="M-70-224v-14M70-224v-14" stroke="#8d8379" stroke-width="7"/><rect x="-112" y="-284" width="224" height="48" rx="6" fill="#1c2951"/><text y="-251" text-anchor="middle" font-size="27" font-weight="600" fill="#ffd257">UC San Diego</text>`,
  edladder: `<rect x="-196" y="-216" width="392" height="246" fill="#ffe6d2"/><path d="M-206-216h412v-16h-412z" fill="#1f5f66"/><rect x="-112" y="-288" width="224" height="50" rx="7" fill="#1f5f66"/><text y="-254" text-anchor="middle" font-size="28" font-weight="600" fill="#fff">EdLadder</text><path d="M-70-238v8M70-238v8" stroke="#1f5f66" stroke-width="7"/>
   <rect x="-178" y="-192" width="176" height="126" rx="6" fill="#fff" stroke="#1f5f66" stroke-width="5"/><path d="M-160-84h142" stroke="${INK}" stroke-width="3"/>${[[-154, 26, '#ff8a5c'], [-126, 40, '#ffd257'], [-98, 54, '#ff8a5c'], [-70, 70, '#ffd257'], [-42, 86, '#1f7f86']].map(v => `<rect x="${v[0]}" y="${-84 - v[1]}" width="20" height="${v[1]}" fill="${v[2]}"/>`).join('')}
   <rect x="58" y="-192" width="122" height="126" rx="6" fill="#143f45"/><g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path class="type" pathLength="100" d="M72-88 94-112 112-104 136-140 166-168" stroke="#ffd257"/></g>${[[72, -88], [94, -112], [112, -104], [136, -140], [166, -168]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff"/>`).join('')}
   <path d="M86-20h100M98-20v48M174-20v48" stroke="#8a5a3c" stroke-width="9"/><path d="M116-24h44v-32h-44z" fill="#2b2d5b"/><path d="M108-24h60" stroke="#c8cbe0" stroke-width="6"/>`,
  magikid: `<rect x="-150" y="-226" width="250" height="256" fill="#e9e4ff"/><path d="M-162-224 -25-288 112-224z" fill="#5b45b0"/><rect x="-118" y="-214" width="186" height="42" rx="6" fill="#5b45b0"/><text x="-25" y="-184" text-anchor="middle" font-size="25" font-weight="600" fill="#fff">Robotics Lab</text><rect x="-124" y="-140" width="82" height="72" fill="#ffe9a8"/><rect x="6" y="-98" width="58" height="128" fill="#5b45b0"/><g fill="#5b45b0"><circle cx="-98" cy="-98" r="14"/><circle cx="-70" cy="-112" r="9"/></g>
   <g transform="translate(168 6)"><path d="M-20 0v-24M20 0v-24" stroke="#c8cbe0" stroke-width="12"/><rect x="-36" y="-92" width="72" height="70" rx="12" fill="#ff8a5c"/><rect x="-28" y="-144" width="56" height="44" rx="12" fill="#f3f0ff"/><circle cx="-11" cy="-122" r="6" fill="${INK}"/><circle cx="11" cy="-122" r="6" fill="${INK}"/><path d="M0-144v-18M-36-74h-20v26" stroke="#c8cbe0" stroke-width="8" fill="none"/><g transform="translate(36 -74)"><path class="wave" d="M0 0h20v-28" stroke="#c8cbe0" stroke-width="8" fill="none"/></g><circle cy="-166" r="7" fill="#ffd257"/><rect x="-18" y="-76" width="36" height="24" rx="5" fill="#ffd9c7"/></g>`,
  rev: `<path d="M-130 30v-196q0-14 14-14h232q14 0 14 14v196z" fill="#2b2d5b"/><rect x="-112" y="-162" width="224" height="140" rx="8" fill="#101229"/><g>${[[-96, '#ff8a5c'], [-24, '#ffd257'], [48, '#7ddccd']].map(t => `<g transform="translate(${t[0]} -148)"><rect width="50" height="44" rx="5" fill="#353871"/><circle cx="25" cy="18" r="9" fill="${t[1]}"/><path d="M8 44q0-15 17-15t17 15z" fill="${t[1]}"/></g>`).join('')}</g><g stroke-width="6" stroke-linecap="round"><path class="type" d="M-94-84h50M-80-68h84M-80-52h60M-94-36h30" stroke="#7ddccd"/><path d="M-34-84h40M14-68h46" stroke="#ff8a5c"/><path d="M-10-52h70" stroke="#ffd257"/></g><path d="M-190 26v-50h380v50z" fill="#7a4a35"/><path d="M-204-34h408v14h-408z" fill="#a0664a"/><g transform="translate(160 -34)"><path d="M-12 0v-22h22v22zM10-18h9v10h-9" fill="none" stroke="#fff" stroke-width="5"/></g><g transform="translate(-164 -34)"><path d="M-12 0h24l4-22h-32z" fill="#ff8a5c"/><path d="M0-22q-20-14-16-36 14 8 16 36 2-28 20-34 0 24-20 34z" fill="#4c9a6a"/></g>`,
  sprint: `<g transform="translate(0 -44)"><path d="M-60 64v-190M60 64v-190" stroke="#8b8fc7" stroke-width="10"/><rect x="-150" y="-262" width="300" height="140" rx="14" fill="#ffd257"/><rect x="-140" y="-252" width="280" height="120" rx="9" fill="none" stroke="${INK}" stroke-width="4"/><text y="-196" text-anchor="middle" font-size="42" font-weight="600" fill="${INK}">8 projects</text><text y="-154" text-anchor="middle" font-size="30" fill="${INK}">in 30 days</text></g>`,
  dallas: `<g fill="#6d2f52"><rect x="-240" y="-150" width="60" height="180"/><rect x="-176" y="-214" width="52" height="244"/><path d="M-118 30v-236l34-34 34 34v236z"/><rect x="150" y="-190" width="62" height="220"/></g>${win(-240, -146, 60, 150, 3, 6, '#ffc58a')}${win(-176, -208, 52, 210, 3, 8, '#ffc58a')}${win(150, -184, 62, 180, 3, 7, '#ffc58a')}<path d="M232 30v-196" stroke="#6d2f52" stroke-width="12"/><circle cx="232" cy="-196" r="30" fill="#8a3e62"/><path d="M204-196h56M210-210h44M210-182h44" stroke="#ffd257" stroke-width="3" stroke-dasharray="4 6"/>
   <rect x="-44" y="-232" width="182" height="262" fill="#fff"/><rect x="-54" y="-246" width="202" height="18" fill="#2b4fd8"/><rect x="-32" y="-218" width="158" height="44" rx="6" fill="#2b4fd8"/><text x="47" y="-187" text-anchor="middle" font-size="28" font-weight="600" fill="#fff">MetaMinds</text>${[-30, 24, 78].map(x => `<rect x="${x}" y="-154" width="44" height="38" fill="#cfe0ff"/><rect x="${x}" y="-102" width="44" height="38" fill="#cfe0ff"/>`).join('')}<rect x="26" y="-46" width="42" height="76" fill="#2b4fd8"/><rect x="-28" y="-46" width="38" height="34" fill="#cfe0ff"/><rect x="84" y="-46" width="38" height="34" fill="#cfe0ff"/>`,
  spring: `<g transform="translate(0 -44)"><path d="M-60 64v-190M60 64v-190" stroke="#8a5a3c" stroke-width="10"/><rect x="-150" y="-262" width="300" height="140" rx="14" fill="#fff"/><rect x="-140" y="-252" width="280" height="120" rx="9" fill="none" stroke="#a3324b" stroke-width="4"/><text y="-196" text-anchor="middle" font-size="40" font-weight="600" fill="#a3324b">7 projects</text><text y="-154" text-anchor="middle" font-size="28" fill="#a3324b">Feb to April 2026</text></g>`,
  now: `<g transform="translate(96 0)"><path d="M0 20v-250" stroke="#7a4a35" stroke-width="13"/><path d="M-92-232h150l28 24-28 24H-92z" fill="#e4572e"/><text x="-14" y="-199" text-anchor="middle" font-size="26" font-weight="600" fill="#fff">Your team?</text><path d="M84-168H-52l-28 22 28 22H84z" fill="#2b4fd8"/><text x="8" y="-138" text-anchor="middle" font-size="23" font-weight="600" fill="#fff">Next project</text></g>`
};

// small things along the road
const PROP = {
  bush: c => `<path d="M-46 14q-8-34 20-34 8-24 32-14 26-10 32 16 20 6 12 32z" fill="${c}"/>`,
  rock: c => `<path d="M-30 14l8-26 22-10 26 14 8 22z" fill="${c}"/><path d="M-22-12 0-22l8 16-16 10z" fill="#fff" opacity=".18"/>`,
  flowers: c => `<g stroke="#4f6b2a" stroke-width="4"><path d="M-24 14v-30M0 14v-42M24 14v-26"/></g>${[[-24, -20], [0, -34], [24, -16]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${c}"/><circle cx="${p[0]}" cy="${p[1]}" r="3.500" fill="#ffe08a"/>`).join('')}`,
  cactus: c => `<g fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"><path d="M0 14v-96M-30-54v14q0 12 26 12M30-66v12q0 12-26 12"/></g>`,
  lamp: c => `<path d="M0 14v-168q0-16 26-16" fill="none" stroke="#6a6da3" stroke-width="7"/><path d="M14-166 46-166 86 14H-26z" fill="#ffe08a" opacity=".13"/><path d="M12-172h38l-6 12H18z" fill="#ffe08a"/>`,
  tree: c => `<path d="M0 14v-60" stroke="#7a4a35" stroke-width="10"/><circle cy="-80" r="38" fill="${c}"/><circle cx="-14" cy="-90" r="20" fill="#fff" opacity=".14"/>`
};
const ROAD = [[0, 300, 'rock', '#a9654a'], [0, 380, 'cactus', '#5d7a3a'], [0, 470, 'bush', '#7d8f34'], [1, -262, 'flowers', '#ff7d9c'], [1, 300, 'tree', '#6f9a3c'], [1, 370, 'flowers', '#fff'], [1, 440, 'bush', '#86a044'], [3, 330, 'bush', '#1f6b52'], [3, 410, 'rock', '#8d6a5a'], [5, -250, 'lamp'], [5, 320, 'lamp'], [6, -270, 'lamp'], [6, 300, 'lamp'], [8, -300, 'lamp'], [8, 330, 'bush', '#6d2f52'], [8, 400, 'tree', '#a8486a'], [9, -230, 'flowers', '#e4572e'], [10, -230, 'bush', '#c4506a'], [10, 250, 'flowers', '#ff9f7c'], [2, -270, 'tree', '#6f9a3c'], [2, 290, 'flowers', '#ff7d9c'], [2, 360, 'bush', '#86a044'], [4, -270, 'bush', '#7a4a5e'], [4, 300, 'tree', '#4f8a7a']];

/* ---------- the walk ---------- */
const { movers, wake, still } = window.site, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const trip = $('.trip'), stageEl = $('.stage'), world = $('#world'), ground = $('#ground'), far = $('#far'), near = $('#near'), sun = $('#sun'), stars = $('#stars'), moon = $('#moon'), clouds = $('#clouds'), plane = $('#plane'), mark = $('#mark'), stops = $$('.stop'), ticks = $$('#line button'), fill = $('#fill');
const SKY = ['#ffcba4', '#ffe08a', '#ffc27d', '#ff9f7c', '#ec8d88', '#46305f', '#1d1c40', '#15162f', '#ffab86', '#ffdf94', '#ffeccb'], LAND = ['#8c4a32', '#7d8f34', '#9a7a35', '#c07a45', '#8a3f55', '#2a1c40', '#101128', '#0b0c1e', '#7a3550', '#8f9a3c', '#a3324b'];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t))})`; };
const WEAR = ['tot', 'help', 'teen', 'grad', 'coach', 'lab', 'call', 'code', 'boss', 'boss', 'boss'], SIZE = [.4, .54, .7, .78, .82, .84, .84, .84, .84, .84, .84];

// lay everything out along one road, then turn scroll distance into road distance (a pause at each stop, steady walking between)
const items = [], keys = []; let x = 0;                       // keys: [scroll, road]
let sc = 0; const go = (to, vh) => { sc += vh; x = to; keys.push([sc, x]); };
keys.push([0, 0]);
stops.forEach((s, i) => {
  const name = s.dataset.art, el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.setAttribute('class', 'art'); el.setAttribute('viewBox', '-260 -310 520 360'); el.innerHTML = ART[name];
  if (i) go(x + (stops[i - 1].dataset.street ? 470 : 660), 34); s._x = x; s._sc = sc; s._art = el; items.push({ el, x: x + (name === 'now' ? 30 : 0) }); go(x, 26); 
  const pj = [...s.querySelectorAll('.pj')]; s._pj = pj;
  pj.forEach((p, j) => { const b = document.createElement('a'); b.className = 'bill'; b.href = p.querySelector('a').href; b.target = '_blank'; b.rel = 'noopener'; b.tabIndex = -1; b.innerHTML = `<img src="images/${p.dataset.k}.webp" alt="" width="1120" height="700" loading="lazy"><i></i><i></i>`;
    if (p.dataset.k === 'vault') b.innerHTML = '<pre>POST /api/students\n{ "name": "Sam Lee",\n  "grade": "7" }\n\n201 Created</pre><i></i><i></i>';
    const bx = x + (j ? 340 : 400); p._x = bx; p._b = b; items.push({ el: b, x: bx }); go(bx, 21); });
  s._end = x;
});
ROAD.forEach(([i, dx, n, c]) => { const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.setAttribute('class', 'prop'); el.setAttribute('viewBox', '-60 -188 120 200'); el.innerHTML = PROP[n](c); items.unshift({ el, x: (dx > 0 ? stops[i]._end : stops[i]._x) + dx }); });
items.forEach(o => { const h = document.createElement('div'); h.className = 'it'; h.append(o.el); world.append(h); o.h = h; o.on = null; });
const TOTAL = sc, road = s => { let i = 1; while (i < keys.length - 1 && keys[i][0] < s) i++; const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * clamp((s - a) / (b - a || 1), 0, 1); };
const bit = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); bit.id = 'jose'; stageEl.append(bit); const pose = makePerson(bit);

let lineW = 0, airW = 0, ready = false, W, H, R, k, hx, hy, top0 = 0, span = 1, pin = false, seen = -1, seenP = null, dir = 1, last = 0, amt = 0, phase = 0, dark = null;
const mover = { goal: y => !pin || y < top0 - innerHeight || y > top0 + trip.offsetHeight ? null : clamp((y - top0) / span, 0, 1) * TOTAL, pull: innerWidth > 820 ? .13 : .2, draw };
function draw(s) {
  const cam = road(s), d = cam - last; last = cam; if (Math.abs(d) > .4 && Math.abs(d) < 400) dir = d > 0 ? 1 : -1;
  phase += Math.min(Math.abs(d), 46) * .052; amt += ((Math.abs(d) > .4 ? 1 : 0) - amt) * .3;
  for (const o of items) { const a = (o.x - cam) * k / R, on = Math.abs(a) * R < Math.max(hx, W - hx) + 330 * k; if (on !== o.on) { o.on = on; o.h.style.visibility = on ? 'visible' : 'hidden'; } if (!on) continue; o.h.style.transform = `rotate(${a.toFixed(4)}rad)`;
    if (W > 820) { const f = Math.round(clamp((hx + a * R - W * .5) / (W * .1), 0, 1) * 50) / 50; if (f !== o.f) { o.f = f; o.h.style.opacity = f; } } }   // clear the way for the text
  let i = 0; while (i < stops.length - 1 && cam > (stops[i]._end + stops[i + 1]._x) / 2) i++;
  const n = Math.min(i + 1, stops.length - 1), pr = i ? stops[i - 1] : stops[0];
  // sky and ground blend over the walk between two stops
  let a = i, t = 0; if (cam > stops[i]._end && n > i) t = (cam - stops[i]._end) / (stops[n]._x - stops[i]._end); else if (cam < stops[i]._x && i) { a = i - 1; t = (cam - pr._end) / (stops[i]._x - pr._end); }
  const b = Math.min(a + 1, stops.length - 1), sky = mix(SKY[a], SKY[b], t), land = mix(LAND[a], LAND[b], t);
  stageEl.style.backgroundColor = sky; ground.style.backgroundColor = land; far.style.color = near.style.color = land; window.site.sky?.(sky, i > 4 && i < 8);
  const f = a + t; sun.style.transform = `translate3d(0,${(Math.sin((f - 5.6) * 1.05) * -.05 * H + (f > 4.4 && f < 7.700 ? H : 0) * clamp(Math.min(f - 4.4, 7.700 - f) * 2.2, 0, 1)).toFixed(1)}px,0)`; stars.style.opacity = clamp(Math.min(f - 4.500, 8 - f) * 1.500, 0, 1);
  const nt = clamp(Math.min(f - 4.500, 7.900 - f) * 1.600, 0, 1); moon.style.transform = `translate3d(0,${((1 - nt) * H * .8).toFixed(1)}px,0)`; clouds.style.transform = `translate3d(${(-cam * .09 * k % 1100).toFixed(1)}px,0,0)`;
  plane.style.transform = `translate3d(${(-360 + clamp((f - .02) / .96, 0, 1.050) * (airW + 400)).toFixed(1)}px,${(Math.sin(f * 3.1) * -H * .09).toFixed(1)}px,0) rotate(${(-3 + f * 6).toFixed(2)}deg)`; plane.style.visibility = f < 1.020 ? 'visible' : 'hidden';
  mark.style.transform = `translate3d(${(f / (stops.length - 1) * lineW).toFixed(1)}px,0,0)`;
  far.style.transform = `translate3d(${(-cam * .06 * k % 800).toFixed(1)}px,0,0)`; near.style.transform = `translate3d(${(-cam * .16 * k % 800).toFixed(1)}px,0,0)`;
  if (i !== seen) { seen = i; stops.forEach((q, j) => q.classList.toggle('on', j === i)); bit.setAttribute('class', WEAR[i]); stops.forEach((q, j) => q._art.classList.toggle('here', j === i)); if (!still && ready) bit.animate([{ scale: '1' }, { scale: '.86 1.12' }, { scale: '1.08 .94' }, { scale: '1' }], { duration: 380, easing: 'ease-out' }); ready = true; ticks.forEach((q, j) => j === i ? q.setAttribute('aria-current', 'step') : q.removeAttribute('aria-current')); stageEl.classList.toggle('night', i > 4 && i < 8); }
  const list = stops[i]._pj; if (list.length) { let q = list[0]; for (const p of list) if (cam > p._x - 170) q = p; if (q !== seenP) { seenP = q; list.forEach(p => { p.classList.toggle('on', p === q); p._b.classList.toggle('cur', p === q); }); } }
  fill.style.transform = `scaleX(${((a + t) / (stops.length - 1)).toFixed(4)})`;
  pose(phase, still ? 0 : amt, dir, 0, SIZE[a] + (SIZE[b] - SIZE[a]) * t);
  clearTimeout(rest); if (amt > .05 && !still) rest = setTimeout(settle, 30);
}
let rest = 0; const settle = () => { amt *= .7; if (amt < .04) amt = 0; pose(phase, amt, dir, 0, SIZE[Math.max(0, seen)]); if (amt) rest = setTimeout(settle, 30); };
const size = () => {
  pin = trip.classList.contains('pin'); if (!pin) return; W = stageEl.clientWidth; H = stageEl.clientHeight; const phone = W <= 820, text = $('.stops').offsetHeight;
  R = phone ? 1000 : W * 4; hx = phone ? W / 2 : W * .69; hy = H - (phone ? 78 : Math.max(96, H * .17)); k = clamp((phone ? hy - text - 14 : hy - 30) / 345, .5, phone ? 1.05 : 1.45);
  stageEl.style.cssText = `--hx:${hx}px;--hy:${hy}px;--r:${R}px;--k:${k}`;
  $('.trip').style.height = `calc(${TOTAL}vh + ${H}px)`; airW = $('#air').clientWidth; lineW = $('#line').clientWidth - ticks[0].offsetWidth; top0 = trip.getBoundingClientRect().top + scrollY - 60; span = trip.offsetHeight - H; mover.stale = true; seen = -1; wake();
};
movers.push(mover); addEventListener('measured', size); size();
ticks.forEach((b, i) => b.onclick = () => scrollTo({ top: top0 + (stops[i]._sc + 8) / TOTAL * span, behavior: still ? 'auto' : Math.abs(i - seen) < 2 ? 'smooth' : 'auto' }));

mark.setAttribute('viewBox', '-48 -206 100 100'); mark.innerHTML = '<circle cx="2" cy="-152" r="48" fill="#ffd257"/>' + person.slice(person.indexOf('<g class="hd">'), person.indexOf('<g class="a1">')).replace(/<g class="cap">[\s\S]*?<\/g>/, '').replace(/<g class="phones">[\s\S]*?<\/g>/, '');

/* say hello: he jumps when you tap him, and the arrow keys walk him from stop to stop */
const jump = () => { if (!still) bit.animate([{ translate: '0 0', easing: 'cubic-bezier(.2,.7,.4,1)' }, { translate: `0 ${-90 * k}px`, easing: 'cubic-bezier(.6,0,.8,.3)' }, { translate: '0 0', scale: '1.12 .86' }, { translate: '0 0', scale: '1' }], { duration: 640 }); };
bit.addEventListener('click', jump);
addEventListener('keydown', e => { if (!pin || /INPUT|TEXTAREA/.test(e.target.tagName) || !/^Arrow(Left|Right)$/.test(e.key) || scrollY < top0 - 80 || scrollY > top0 + span + 80) return; const t = ticks[clamp(seen + (e.key === 'ArrowRight' ? 1 : -1), 0, ticks.length - 1)]; e.preventDefault(); t.click(); });

/* the same Jose waves from the degree and at the end of the page */
$$('.cast').forEach(c => { const cls = c.getAttribute('class'), p = makePerson(c); p(0, 0, 1, 0); if (still) return p(0, 0, 1, 1); let run = 0, t0;
  const f = t => { t0 ||= t; const e = t - t0, a = clamp(e / 260, 0, 1) * clamp((3600 - e) / 260, 0, 1); p(e / 160, 0, 1, a); if (e < 3700 && run) requestAnimationFrame(f); else p(0, 0, 1, 0); };
  new IntersectionObserver(n => { run = n[0].isIntersecting; if (run) { t0 = 0; requestAnimationFrame(f); } }, { threshold: .6 }).observe(c); });

/* hero: he strolls in, waves, and points people down the page */
const hi = $('#hi'); if (hi) { const p = makePerson(hi.querySelector('svg')); hi.querySelector('svg').setAttribute('class', 'boss'); let t0 = 0;
  const step = t => { t0 ||= t; const u = clamp((t - t0) / 2600, 0, 1), done = u >= 1 || still; hi.style.transform = `translate3d(${((1 - (done ? 1 : u)) * -Math.min(innerWidth * .3, 620)).toFixed(1)}px,0,0)`; if (done) hi.classList.add('here'); p(t / 118, done ? 0 : 1, 1, done && !still ? clamp((t - t0 - 2600) / 260, 0, 1) * clamp((5600 - (t - t0)) / 260, 0, 1) : 0); if (!done || (!still && t - t0 < 5700)) requestAnimationFrame(step); };
  requestAnimationFrame(step); }
}
