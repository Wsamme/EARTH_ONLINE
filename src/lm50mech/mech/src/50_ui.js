
// ---- 50_ui.js ----
/* ================= the HUD (minimal, retro), phone controls, the controls card, the quit confirm, the result card =================
   Top left: the mech's shield and armour (segmented bars); top centre: the creature's hit points; top right: icon buttons (controls,
   camera distance, quit) - icon buttons carry no text labels (title / aria-label only). Centre: the crosshair (red over the creature,
   a hit marker when a blow lands). Bottom centre: the weapons (beam heat, missile reload, the carried rock). Red vignette when hit.
   Cockpit view (C, or the visor button): the camera rides in the head behind the visor; a canopy frame and a holographic display
   take the place of the boxes (heading tape, pitch ladder, range-finding reticle, a bracket on the creature, shield / armour and
   weapon gauges, the pilot's gauntlets that thrust with each punch, glass cracks as the armour goes). Original design, no text from
   any film. Phones (window.CB_MOBILE or a coarse pointer): a move stick on the left (pushed to the rim = run), drag anywhere on the right to
   look, icon buttons for punch, beam (hold), missiles, grab / throw, stomp. English text only. */
const MU = (() => {
  const SVG = (p, vb) => `<svg viewBox="${vb || '0 0 24 24'}" aria-hidden="true">${p}</svg>`;
  const IC = {
    mech:SVG('<path d="M9 3h6v4H9zM5 8h14v7h-3v6h-3v-6h-2v6H8v-6H5z" fill="currentColor"/>'),
    foe:SVG('<path d="M12 2c4 0 6 3 6 6.5 0 2-1 3.4-2 4.3l1.2 6.2-2.2-1.4-1 2.4-1-3-1 3-1-2.4-2.2 1.4L9 12.8C8 11.9 7 10.5 7 8.5 7 5 8 2 12 2z" fill="currentColor"/>'),
    fist:SVG('<path d="M6 9h11a2 2 0 012 2v4a6 6 0 01-6 6h-2a5 5 0 01-5-5zM6 9V6a2 2 0 014 0v3M10 9V5a2 2 0 014 0v4M14 9V6a2 2 0 014 0v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    beam:SVG('<path d="M3 15l7-3-1 4 12-8-7 3 1-4z" fill="currentColor"/><path d="M2 20h20" stroke="currentColor" stroke-width="2"/>'),
    rocket:SVG('<path d="M14 3c4 0 7 3 7 7l-7 7-4-4zM10 13l-4 1-3 3 4 1M11 14l-1 4-3 3-1-4" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.6" fill="#111"/>'),
    grab:SVG('<path d="M7 12V5a1.6 1.6 0 013.2 0v6M10.2 11V3.8a1.6 1.6 0 013.2 0V11M13.4 11V5a1.6 1.6 0 013.2 0v7M16.6 12V8a1.6 1.6 0 013.2 0v6a8 8 0 01-8 8h-1a7 7 0 01-6-3.5L3 14a1.6 1.6 0 012.6-1.9L7 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'),
    foot:SVG('<path d="M7 2h7v9l6 4v5H4v-5l3-2z" fill="currentColor"/><path d="M2 22h20" stroke="currentColor" stroke-width="2"/>'),
    run:SVG('<path d="M4 6l6 6-6 6M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'),
    rock:SVG('<path d="M5 9l5-5 7 2 3 7-4 7-9-1-3-6z" fill="currentColor"/>'),
    help:SVG('<path d="M9 9a3 3 0 116 0c0 2-3 2.5-3 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="18.5" r="1.4" fill="currentColor"/>'),
    cam:SVG('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'),
    x:SVG('<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
    ok:SVG('<path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
    retry:SVG('<path d="M20 12a8 8 0 11-2.4-5.7M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
    clock:SVG('<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2" fill="none" stroke="currentColor" stroke-width="2"/>'),
    bld:SVG('<path d="M4 21V9l5-3v15M9 21V3h8v18M17 21V10h3v11M2 21h20" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
    pod:SVG('<path d="M3 9l3-4h12l3 4v5l-4 5H7l-4-5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 10h12l-1.5 3h-9z" fill="currentColor"/>'),
    shield:SVG('<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/>')
  };
  const CSS = `
.mh,.mh *{box-sizing:border-box}
.mh{position:fixed;inset:0;pointer-events:none;z-index:60;font:500 11px/1.25 var(--font-mono,ui-monospace,Menlo,Consolas,monospace);color:#ece6d6;letter-spacing:.06em;text-transform:uppercase}
.mh[hidden],.mhtouch[hidden],.mhcard[hidden],.mhhelp[hidden]{display:none!important}
.mh svg{width:15px;height:15px;display:block}
.mhbox{position:absolute;background:rgba(14,14,12,.74);border:1px solid rgba(236,230,214,.32);padding:7px 9px;backdrop-filter:blur(2px)}
.mhme{left:12px;top:12px;width:236px}.mhfoe{left:50%;top:12px;transform:translateX(-50%);width:min(420px,52vw)}
.mhrow{display:flex;align-items:center;gap:7px;margin:3px 0}.mhrow .mhn{min-width:42px;text-align:right;font-variant-numeric:tabular-nums}
.mhbar{flex:1;height:10px;border:1px solid rgba(236,230,214,.45);position:relative;overflow:hidden;background:rgba(0,0,0,.35)}
.mhbar i{position:absolute;left:0;top:0;bottom:0;width:100%;background:#ece6d6;transition:width .12s}
.mhbar:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 9px,rgba(14,14,12,.9) 9px 11px)}
.mhbar.sh i{background:#8de9ff}.mhbar.hp i{background:#ffb03a}.mhbar.hp.low i{background:#ff4b36;animation:mhbl .5s steps(2) infinite}.mhbar.foe i{background:#ff4b36}
.mhfoe .mhname{display:flex;justify-content:space-between;gap:8px;margin-bottom:3px}.mhfoe .mhname b{font-weight:700;letter-spacing:.14em}
.mhbtns{position:absolute;right:12px;top:12px;display:flex;gap:6px;pointer-events:auto}
.mhb{width:34px;height:34px;display:grid;place-items:center;background:rgba(14,14,12,.78);border:1px solid rgba(236,230,214,.45);color:#ece6d6;cursor:pointer;padding:0}
.mhb:hover{background:#ece6d6;color:#141410}.mhb svg{width:17px;height:17px}
.mhx{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;color:rgba(236,230,214,.9)}
.mhx svg{width:44px;height:44px}.mhx.on{color:#ff4b36}.mhx .hm{opacity:0;transition:opacity .08s}.mhx.hit .hm{opacity:1}
.mhw{left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:12px;align-items:center}
.mhw .mhwi{display:flex;align-items:center;gap:6px}.mhw .mhbar{width:84px;flex:none;height:8px}.mhw .mhbar i{background:#8de9ff}.mhw .mhbar.hot i{background:#ff4b36}
.mhw .mhwi.fire{color:#8de9ff;text-shadow:0 0 6px #8de9ff}.mhw .mhwi.fire .mhbar{box-shadow:0 0 10px #8de9ff}.mhx.beam{color:#8de9ff;animation:mhpul .18s ease-in-out infinite alternate}
.mhbeam{position:absolute;inset:0;opacity:0;transition:opacity .12s;background:radial-gradient(ellipse at center,transparent 45%,rgba(90,210,255,.5) 100%)}
@keyframes mhpul{to{transform:scale(1.18)}}
.mhw .mhwi.off{opacity:.35}.mhw .mhwi.rk{display:none}.mhw .mhwi.rk.on{display:flex;color:#ffb03a}
.mhtoast{position:absolute;left:50%;top:18%;transform:translateX(-50%);padding:6px 12px;background:rgba(14,14,12,.8);border:1px solid rgba(236,230,214,.4);letter-spacing:.16em;opacity:0;transition:opacity .25s;white-space:nowrap}
.mhvig{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(255,40,20,.55) 100%)}
.mhscan{position:absolute;inset:0;opacity:.07;background:repeating-linear-gradient(0deg,transparent 0 2px,#000 2px 3px)}
.mhhelp{position:fixed;right:12px;top:56px;z-index:61;pointer-events:auto;width:270px}
.mhhelp dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0}.mhhelp dt{color:#ffb03a}.mhhelp dd{margin:0;text-transform:none;letter-spacing:.02em}
.mhcard{position:fixed;inset:0;z-index:62;display:grid;place-items:center;background:rgba(0,0,0,.42);pointer-events:auto;font:500 12px/1.4 var(--font-mono,ui-monospace,Menlo,Consolas,monospace);color:#ece6d6;letter-spacing:.06em}
.mhcard .mhc{background:rgba(14,14,12,.92);border:1px solid rgba(236,230,214,.45);padding:18px 20px;min-width:min(340px,86vw);max-width:92vw}
.mhcard h2{margin:0 0 4px;font:700 26px/1.1 var(--font-mono,ui-monospace,monospace);letter-spacing:.2em;text-transform:uppercase}.mhcard h2.win{color:#9cff7a}.mhcard h2.lose{color:#ff6a4a}
.mhcard .sub{opacity:.7;margin-bottom:12px;text-transform:uppercase;font-size:11px}
.mhcard dl{display:grid;grid-template-columns:18px 1fr auto;gap:5px 9px;align-items:center;margin:0 0 14px}.mhcard dl svg{width:15px;height:15px}.mhcard dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}.mhcard dt{text-transform:uppercase;font-size:11px;opacity:.85}
.mhcard .row{display:flex;gap:8px;justify-content:flex-end}.mhcard .mhb{width:44px;height:40px}.mhcard .mhb.pri{background:#ece6d6;color:#141410}
.mhtouch{position:fixed;inset:0;z-index:59;pointer-events:none;touch-action:none}
.mhstick{position:absolute;left:18px;bottom:22px;width:132px;height:132px;border-radius:50%;border:1px solid rgba(236,230,214,.45);background:rgba(14,14,12,.3);pointer-events:auto;touch-action:none}
.mhstick i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(236,230,214,.55)}
.mhlook{position:absolute;right:0;top:64px;bottom:0;width:58%;pointer-events:auto;touch-action:none}
.mhact{position:absolute;right:14px;bottom:18px;display:grid;grid-template-columns:repeat(3,54px);gap:8px;pointer-events:auto}
.mhact .mhb{width:54px;height:54px}.mhact .mhb svg{width:24px;height:24px}.mhact .mhb.big{grid-column:3;grid-row:2 / span 2;height:116px}.mhact .mhb.on{background:#ece6d6;color:#141410}
@keyframes mhbl{50%{opacity:.4}}
.mhpod{position:absolute;inset:0;display:none;color:#8de9ff;text-shadow:0 0 6px rgba(141,233,255,.55)}
.mh.pod .mhpod{display:block}.mh.pod .mhme,.mh.pod .mhw,.mh.pod .mhx{display:none}.mh.pod .mhscan{opacity:.1}
.mhpod svg{width:100%;height:100%}
.mhpod .pfr{position:absolute;inset:0}.mhpod .pfr svg{position:absolute;inset:0}
.mhpod .pcomp{position:absolute;left:50%;top:84px;width:min(520px,60vw);height:30px;transform:translateX(-50%);overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent)}
.mhpod .pcomp .pst{position:absolute;left:0;top:0;height:100%;white-space:nowrap;will-change:transform}
.mhpod .pcomp .pst b{position:absolute;top:13px;width:1px;height:8px;background:currentColor}.mhpod .pcomp .pst b.mj{height:14px;top:7px}
.mhpod .pcomp .pst span{position:absolute;top:-2px;transform:translateX(-50%);font-size:10px}
.mhpod .pcomp:after{content:"";position:absolute;left:50%;top:0;margin-left:-5px;border:5px solid transparent;border-top:7px solid #ffb03a}
.mhpod .plad{position:absolute;left:50%;top:0;width:min(560px,64vw);height:100%;transform:translateX(-50%)}
.mhpod .plad i{position:absolute;left:0;right:0;height:0;border-top:1px dashed rgba(141,233,255,.35);will-change:transform}.mhpod .plad i.hz{border-top:1px solid rgba(141,233,255,.6);left:-12%;right:-12%}
.mhpod .plad i span{position:absolute;right:-30px;top:-7px;font-size:9px}
.mhpod .pret{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px}
.mhpod .pret .rg{transform-origin:75px 75px;animation:mhrot 16s linear infinite}.mhpod .pret.on{color:#ff4b36}.mhpod .pret .hm{opacity:0;transition:opacity .08s}.mhpod .pret.hit .hm{opacity:1}
.mhpod .prng{position:absolute;left:50%;top:calc(50% + 82px);transform:translateX(-50%);font-size:11px;letter-spacing:.18em}
.mhpod .ptg{position:absolute;left:0;top:0;border:0;display:none;will-change:transform,width,height;color:#ff4b36;text-shadow:0 0 6px rgba(255,75,54,.6)}
.mhpod .ptg:before,.mhpod .ptg:after,.mhpod .ptg i:before,.mhpod .ptg i:after{content:"";position:absolute;width:18px;height:18px;border:2px solid currentColor}
.mhpod .ptg:before{left:0;top:0;border-right:0;border-bottom:0}.mhpod .ptg:after{right:0;top:0;border-left:0;border-bottom:0}.mhpod .ptg i:before{left:0;bottom:0;border-right:0;border-top:0}.mhpod .ptg i:after{right:0;bottom:0;border-left:0;border-top:0}
.mhpod .ptg span{position:absolute;left:0;top:-17px;white-space:nowrap;font-size:10px;letter-spacing:.14em}
.mhpod .pside{position:absolute;top:50%;transform:translateY(-50%);display:flex;gap:10px;align-items:flex-end}
.mhpod .pl{left:max(40px,9vw)}.mhpod .pr{right:max(40px,9vw)}
.mhpod .pv{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:9px}
.mhpod .pv .bar{width:12px;height:150px;border:1px solid rgba(141,233,255,.6);position:relative;background:rgba(0,20,26,.35)}
.mhpod .pv .bar i{position:absolute;left:0;right:0;bottom:0;height:100%;background:currentColor;box-shadow:0 0 8px currentColor;transition:height .12s}
.mhpod .pv .bar:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 8px,rgba(4,10,12,.85) 8px 10px)}
.mhpod .pv.hp{color:#ffb03a}.mhpod .pv.hp.low{color:#ff4b36;animation:mhbl .5s steps(2) infinite}.mhpod .pv.hot{color:#ff4b36}
.mhpod .pv b{font-weight:600;font-variant-numeric:tabular-nums}
.mhpod .pmsl{display:grid;grid-template-columns:repeat(2,10px);gap:4px}.mhpod .pmsl i{width:10px;height:10px;border:1px solid currentColor}.mhpod .pmsl i.on{background:currentColor;box-shadow:0 0 6px currentColor}
.mhpod .prk{display:none;color:#ffb03a}.mhpod .prk.on{display:block}.mhpod .prk svg{width:18px;height:18px}
.mhpod .pinfo{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);font-size:10px;letter-spacing:.2em;color:#ffb03a;text-shadow:0 0 6px rgba(255,176,58,.5);white-space:nowrap}
.mhpod .pg{position:absolute;bottom:-40px;width:min(300px,26vw);height:min(260px,23vw);transition:transform .09s ease-out;will-change:transform}
.mhpod .pg.l{left:13%}.mhpod .pg.r{right:13%;transform:scaleX(-1)}.mhpod .pg.l.go{transform:translate(12%,-26%) scale(1.08)}.mhpod .pg.r.go{transform:scaleX(-1) translate(12%,-26%) scale(1.08)}
.mhpod .pck{position:absolute;inset:0;opacity:0;transition:opacity .4s}
.mhpod.fl{animation:mhfl .12s steps(2) 2}
@keyframes mhrot{to{transform:rotate(360deg)}}@keyframes mhfl{50%{opacity:.35}}
@media (pointer:coarse),(max-width:640px){.mhpod .pfr,.mhpod .pg{opacity:.5}.mhpod .pside{top:58%}.mhpod .pv .bar{height:96px}.mhpod .pcomp{top:110px}}
@media (max-width:640px){.mhme{width:170px}.mhfoe{top:56px;width:62vw}.mhw{bottom:auto;top:96px}}
`;
  const U = {done:false};
  function init(){
    if (U.done) return U; U.done = true;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const h = document.createElement('div'); h.className = 'mh'; h.hidden = true;
    h.innerHTML = `<div class="mhscan"></div><div class="mhvig"></div><div class="mhbeam"></div>
<div class="mhbox mhme"><div class="mhrow" title="Shield">${IC.shield}<div class="mhbar sh"><i></i></div><span class="mhn" data-k="sh">400</span></div><div class="mhrow" title="Armour">${IC.mech}<div class="mhbar hp"><i></i></div><span class="mhn" data-k="hp">1000</span></div></div>
<div class="mhbox mhfoe"><div class="mhname"><span style="display:flex;gap:6px;align-items:center">${IC.foe}<b data-k="fn">CREATURE</b></span><span data-k="fp">100%</span></div><div class="mhbar foe"><i></i></div></div>
<div class="mhbtns"><button type="button" class="mhb" data-k="help" title="Controls" aria-label="Controls">${IC.help}</button><button type="button" class="mhb" data-k="pod" title="Cockpit view (C)" aria-label="Cockpit view">${IC.pod}</button><button type="button" class="mhb" data-k="cam" title="Camera distance (V)" aria-label="Camera distance">${IC.cam}</button><button type="button" class="mhb" data-k="quit" title="Quit (Esc)" aria-label="Quit">${IC.x}</button></div>
<div class="mhx">${SVG('<circle cx="22" cy="22" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M22 4v9M22 31v9M4 22h9M31 22h9" stroke="currentColor" stroke-width="1.6"/><path class="hm" d="M12 12l6 6M32 12l-6 6M12 32l6-6M32 32l-6-6" stroke="#ffb03a" stroke-width="2.4"/>', '0 0 44 44')}</div>
<div class="mhbox mhw"><span class="mhwi" data-k="beam" title="Beam heat">${IC.beam}<span class="mhbar"><i></i></span></span><span class="mhwi" data-k="msl" title="Missiles">${IC.rocket}<span class="mhbar"><i></i></span></span><span class="mhwi rk" data-k="rock" title="Carrying a rock">${IC.rock}</span></div>
<div class="mhtoast"></div>`;
    document.body.appendChild(h); U.h = h;
    const q = k => h.querySelector(`[data-k="${k}"]`);
    U.q = {sh:q('sh'), hp:q('hp'), fn:q('fn'), fp:q('fp'), shB:h.querySelector('.mhbar.sh i'), hpB:h.querySelector('.mhbar.hp i'), hpBar:h.querySelector('.mhbar.hp'), foeB:h.querySelector('.mhbar.foe i'),
      x:h.querySelector('.mhx'), beam:q('beam'), beamB:q('beam').querySelector('i'), beamBar:q('beam').querySelector('.mhbar'), msl:q('msl'), mslB:q('msl').querySelector('i'), rock:q('rock'), toast:h.querySelector('.mhtoast'), vig:h.querySelector('.mhvig'), bvig:h.querySelector('.mhbeam')};
    q('help').addEventListener('click', e => { e.stopPropagation(); help(); });
    q('cam').addEventListener('click', e => { e.stopPropagation(); MG.camCycle(); });
    q('pod').addEventListener('click', e => { e.stopPropagation(); MG.podToggle(); });
    q('quit').addEventListener('click', e => { e.stopPropagation(); ask(); });
    // the controls card
    const hp = document.createElement('div'); hp.className = 'mh mhbox mhhelp'; hp.hidden = true; hp.style.position = 'fixed'; hp.style.inset = 'auto'; hp.style.right = '12px'; hp.style.top = '56px';
    hp.innerHTML = `<dl><dt>W A S D</dt><dd>Walk (arrows too)</dd><dt>Shift</dt><dd>Run</dd><dt>Mouse</dt><dd>Look (click to lock the pointer; drag works too)</dd><dt>Left click · E</dt><dd>Punch (throws a carried rock)</dd><dt>Right click · R</dt><dd>Arm beam (hold)</dd><dt>Q</dt><dd>Missile salvo</dd><dt>F</dt><dd>Grab the creature · rip a chunk off a building · throw it</dd><dt>Space</dt><dd>Stomp</dd><dt>C</dt><dd>Cockpit view (inside the head)</dd><dt>V · wheel</dt><dd>Camera distance</dd><dt>Esc</dt><dd>Quit</dd></dl>`;
    document.body.appendChild(hp); U.help = hp;
    // quit confirm
    const a = document.createElement('div'); a.className = 'mhcard'; a.hidden = true;
    a.innerHTML = `<div class="mhc" role="dialog" aria-label="Quit"><h2>Leave the fight?</h2><div class="sub">The city is restored.</div><div class="row"><button type="button" class="mhb" data-k="stay" title="Keep fighting" aria-label="Keep fighting">${IC.x}</button><button type="button" class="mhb pri" data-k="go" title="Quit" aria-label="Quit">${IC.ok}</button></div></div>`;
    document.body.appendChild(a); U.ask = a;
    a.querySelector('[data-k="stay"]').addEventListener('click', () => askHide()); a.querySelector('[data-k="go"]').addEventListener('click', () => { askHide(); MG.stop(); });
    a.addEventListener('click', e => { if (e.target === a) askHide(); });
    const r = document.createElement('div'); r.className = 'mhcard'; r.hidden = true; document.body.appendChild(r); U.res = r;
    return U;
  }
  function show(on){ init(); U.h.hidden = !on; if (!on){ U.help.hidden = true; U.ask.hidden = true; U.res.hidden = true; touch(false); } }
  function help(on){ init(); U.help.hidden = on === undefined ? !U.help.hidden : !on; }
  function ask(){ init(); if (ST.result){ MG.stop(); return; } U.ask.hidden = false; ST.paused = true; try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e){ /* */ } }
  function askHide(){ if (U.ask) U.ask.hidden = true; ST.paused = false; }
  let toastT = 0;
  function toast(s, sec){ init(); const t = U.q.toast; t.textContent = s; t.style.opacity = '1'; clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = '0'; }, (sec || 2.2)*1000); }
  function flash(){ ST.hurtK = Math.min(1, ST.hurtK + 0.3); }
  // per frame (every few frames for the numbers)
  function tick(dt){
    if (!U.done || U.h.hidden) return; const q = U.q;
    const podOn = CAM.pod && !ST.down && !ST.won; if (U.h.classList.contains('pod') !== podOn) pod(podOn); if (podOn) podTick(dt);
    ST.hurtK = Math.max(0, ST.hurtK - dt*1.6); q.vig.style.opacity = (ST.hurtK*0.9 + (ST.hp < ST.hpMax*0.25 ? 0.25 + 0.15*Math.sin(ST.t*6) : 0)).toFixed(2);
    q.bvig.style.opacity = ST.firing ? (0.55 + 0.25*Math.sin(ST.t*40)).toFixed(2) : '0'; q.x.classList.toggle('beam', ST.firing); q.beam.classList.toggle('fire', ST.firing);
    ST.hitMark = Math.max(0, ST.hitMark - dt); q.x.classList.toggle('hit', ST.hitMark > 0); q.x.classList.toggle('on', ST.aim.k === 'kaiju' || ST.aim.lock >= 0);
    if ((ST.frame % 4) !== 0) return;
    q.shB.style.width = (100*ST.sh/ST.shMax).toFixed(1) + '%'; q.hpB.style.width = (100*ST.hp/ST.hpMax).toFixed(1) + '%'; q.sh.textContent = Math.round(ST.sh); q.hp.textContent = Math.round(ST.hp); q.hpBar.classList.toggle('low', ST.hp < ST.hpMax*0.25);
    let fs = null; try { fs = KJ().status().mech; } catch (e){ fs = null; } const fp = fs ? fs.hp/fs.max : 1; q.foeB.style.width = (100*fp).toFixed(1) + '%'; q.fp.textContent = Math.ceil(100*fp) + '%';
    q.beamB.style.width = (100*(1 - ST.heat)).toFixed(0) + '%'; q.beamBar.classList.toggle('hot', ST.over > 0); q.beam.classList.toggle('off', ST.over > 0);
    q.mslB.style.width = (100*(1 - Math.max(0, ST.mslCool)/11)).toFixed(0) + '%'; q.msl.classList.toggle('off', ST.mslCool > 0); q.rock.classList.toggle('on', !!ST.carry);
  }
  function foeName(s){ init(); U.q.fn.textContent = s; }
  // ---- the cockpit: canopy frame, holographic display, gauntlets, cracks (built on first use)
  const P = {built:false};
  const FRAME = `<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="mhpg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1f20"/><stop offset="1" stop-color="#0a0b0c"/></linearGradient>
<linearGradient id="mhpg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0c0d"/><stop offset="1" stop-color="#232628"/></linearGradient></defs>
<path d="M0 0H1600V58H1170L1110 96H490L430 58H0Z" fill="url(#mhpg1)"/><path d="M430 58L490 96H1110L1170 58" fill="none" stroke="rgba(141,233,255,.4)" stroke-width="2"/>
<path d="M0 0H140L44 900H0Z" fill="url(#mhpg2)"/><path d="M1600 0H1460L1556 900H1600Z" fill="url(#mhpg2)"/>
<path d="M140 0L44 900M1460 0L1556 900" stroke="rgba(141,233,255,.35)" stroke-width="2"/>
<path d="M0 0L330 58M1600 0L1270 58" stroke="#e9e2cf" stroke-opacity=".5" stroke-width="3"/>
<path d="M0 900V770L250 712L560 700L630 748H970L1040 700L1350 712L1600 770V900Z" fill="url(#mhpg1)"/>
<path d="M0 770L250 712L560 700L630 748H970L1040 700L1350 712L1600 770" fill="none" stroke="rgba(141,233,255,.4)" stroke-width="2"/>
<path d="M630 748H970" stroke="#ff7a1a" stroke-width="4"/>
<g fill="#ffb03a" opacity=".85"><rect x="300" y="760" width="14" height="6"/><rect x="324" y="760" width="14" height="6"/><rect x="348" y="760" width="14" height="6" fill="#8de9ff"/><rect x="1240" y="760" width="14" height="6" fill="#8de9ff"/><rect x="1264" y="760" width="14" height="6"/><rect x="1288" y="760" width="14" height="6"/></g>
<g fill="none" stroke="rgba(233,226,207,.18)" stroke-width="2"><path d="M180 800H520M1080 800H1420M220 840H480M1120 840H1380"/></g></svg>`;
  const GAUNT = `<svg viewBox="0 0 300 260" aria-hidden="true"><path d="M60 260L96 130L130 92L196 86L226 112L236 160L210 260Z" fill="#26292b" stroke="rgba(141,233,255,.45)" stroke-width="2"/>
<path d="M118 100L130 54L150 40L176 40L196 56L200 90Z" fill="#e9e2cf"/><path d="M134 58H190M132 72H196" stroke="#1a1c1d" stroke-width="3"/>
<path d="M100 150L222 140" stroke="#ff7a1a" stroke-width="6"/><circle cx="160" cy="196" r="9" fill="#8de9ff" opacity=".8"/><path d="M90 230H220" stroke="rgba(233,226,207,.25)" stroke-width="4"/></svg>`;
  const CRACK = `<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(230,250,255,.55)" stroke-width="1.6">
<path class="c1" d="M1190 150l-60 70 30 40-80 90m50-130l70 30 60-20m-130-10l-40-60"/><path class="c2" d="M330 640l70-50-20-60 90-70m-70 130l-80 10-40 60m120-80l60 40"/><path class="c2" d="M1300 600l-50-40 20-70m30 110l60 20"/></g></svg>`;
  function podBuild(){
    if (P.built) return; P.built = true;
    const d = document.createElement('div'); d.className = 'mhpod'; d.setAttribute('aria-hidden', 'true');
    let st = ''; for (let a = -360; a <= 360 + 360; a += 5){ const x = (a + 360)*4, m = a % 45 === 0; st += `<b class="${m ? 'mj' : ''}" style="left:${x}px"></b>`; if (m){ const n = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][((a % 360) + 360) % 360/45]; st += `<span style="left:${x}px">${n}</span>`; } }
    let lad = ''; for (const e of [-20, -10, 0, 10, 20]) lad += `<i data-e="${e}" class="${e ? '' : 'hz'}">${e ? `<span>${e > 0 ? '+' : ''}${e}</span>` : ''}</i>`;
    d.innerHTML = `<div class="pfr">${FRAME}</div><div class="pck">${CRACK}</div><div class="plad">${lad}</div><div class="pcomp"><div class="pst">${st}</div></div>
<div class="ptg"><i></i><span></span></div>
<div class="pret">${SVG('<g class="rg"><circle cx="75" cy="75" r="62" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 9"/><path d="M75 6v10M75 134v10M6 75h10M134 75h10" stroke="currentColor" stroke-width="2"/></g><circle cx="75" cy="75" r="34" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M75 47v14M75 89v14M47 75h14M89 75h14" stroke="currentColor" stroke-width="1.6"/><circle cx="75" cy="75" r="1.8" fill="currentColor"/><path class="hm" d="M58 58l8 8M92 58l-8 8M58 92l8-8M92 92l-8-8" stroke="#ffb03a" stroke-width="2.6"/>', '0 0 150 150')}</div>
<div class="prng">RNG ---</div>
<div class="pside pl"><div class="pv sh"><b data-p="sh">400</b><div class="bar"><i></i></div><span>SHLD</span></div><div class="pv hp"><b data-p="hp">1000</b><div class="bar"><i></i></div><span>HULL</span></div></div>
<div class="pside pr"><div class="pv bm"><b data-p="bm">100</b><div class="bar"><i></i></div><span>BEAM</span></div><div class="pv"><div class="pmsl">${'<i></i>'.repeat(12)}</div><span>MSL</span><div class="prk">${IC.rock}</div></div></div>
<div class="pg l">${GAUNT}</div><div class="pg r">${GAUNT}</div><div class="pinfo">SPD 0 KM/H · HDG 000</div>`;
    U.h.insertBefore(d, U.h.firstChild); P.d = d;     // (under the boxes: the creature's bar and the buttons stay on top of the canopy frame)
    const g = s => d.querySelector(s);
    Object.assign(P, {st:g('.pst'), lad:[...d.querySelectorAll('.plad i')], ret:g('.pret'), rng:g('.prng'), tg:g('.ptg'), tgs:g('.ptg span'), sh:g('.pv.sh i'), shN:g('[data-p="sh"]'), hpV:g('.pv.hp'), hp:g('.pv.hp i'), hpN:g('[data-p="hp"]'),
      bmV:g('.pv.bm'), bm:g('.pv.bm i'), bmN:g('[data-p="bm"]'), msl:[...d.querySelectorAll('.pmsl i')], rk:g('.prk'), gl:g('.pg.l'), gr:g('.pg.r'), info:g('.pinfo'), ck:g('.pck'), c2:[...d.querySelectorAll('.pck .c2')], c1:g('.pck .c1'), fl:0});
  }
  function pod(on){ init(); if (on) podBuild(); U.h.classList.toggle('pod', !!on); }
  const _pv = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  function podTick(dt){
    const S = ST.S; if (!S || !P.built) return;
    const W = innerWidth, H = innerHeight, f = (H/2)/Math.tan(camera.fov*Math.PI/360), deg = ((CAM.yaw*180/Math.PI) % 360 + 360) % 360;
    P.st.style.transform = `translateX(${(-(deg + 360)*4 + (P.st.parentNode.clientWidth/2)).toFixed(1)}px)`;
    for (const i of P.lad){ const e = +i.dataset.e*Math.PI/180, a = e + CAM.pitch; const y = H/2 - f*Math.tan(clamp(a, -1.3, 1.3)); i.style.transform = `translateY(${y.toFixed(1)}px)`; i.style.opacity = Math.abs(a) < 0.9 ? '1' : '0'; }
    P.ret.classList.toggle('on', ST.aim.k === 'kaiju' || ST.aim.lock >= 0); P.ret.classList.toggle('hit', ST.hitMark > 0);
    // the bracket on the creature: the screen box of its body spheres
    let L = []; try { L = MC.body(); } catch (e){ L = []; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0, cx = 0, cy = 0, cz = 0, w = 0;
    if (_pv) for (const s of L){ _pv.set(s.x, s.z, -s.y).project(camera); if (_pv.z > 1 || _pv.z < -1) continue; const px = (_pv.x + 1)*W/2, py = (1 - _pv.y)*H/2, d = Math.hypot(s.x - camera.position.x, s.z - camera.position.y, -s.y - camera.position.z) || 1, rr = s.r*f/d;
      x0 = Math.min(x0, px - rr); x1 = Math.max(x1, px + rr); y0 = Math.min(y0, py - rr); y1 = Math.max(y1, py + rr); n++; cx += s.x*s.r; cy += s.y*s.r; cz += s.z*s.r; w += s.r; }
    if (n && x1 > 0 && x0 < W && y1 > 0 && y0 < H && !ST.won){ x0 = Math.max(8, x0); y0 = Math.max(24, y0); x1 = Math.min(W - 8, x1); y1 = Math.min(H - 8, y1);
      P.tg.style.display = 'block'; P.tg.style.transform = `translate(${x0.toFixed(0)}px,${y0.toFixed(0)}px)`; P.tg.style.width = Math.max(30, x1 - x0).toFixed(0) + 'px'; P.tg.style.height = Math.max(30, y1 - y0).toFixed(0) + 'px';
      if ((ST.frame % 4) === 0){ const dd = Math.hypot(cx/w - S.X, cy/w - S.Y, cz/w - S.Zb - 60); let fp = 1; try { const fs = KJ().status().mech; if (fs) fp = fs.hp/fs.max; } catch (e){ /* */ } P.tgs.textContent = `${U.q.fn.textContent} · ${Math.round(dd)} M · ${Math.ceil(100*fp)}%`; } }
    else P.tg.style.display = 'none';
    // the gauntlets thrust with the punch on their side
    const A = ST.act, u = A && A.k === 'punch' ? A.t/A.dur : -1;
    P.gl.classList.toggle('go', u > 0.22 && u < 0.6 && A.side === 0); P.gr.classList.toggle('go', u > 0.22 && u < 0.6 && A.side === 1);
    if (ST.hurtK > 0.25 && !P.fl){ P.fl = 0.3; P.d.classList.remove('fl'); void P.d.offsetWidth; P.d.classList.add('fl'); } P.fl = Math.max(0, P.fl - dt);
    if ((ST.frame % 4) !== 0) return;
    P.rng.textContent = ST.aim.k === 'sky' ? 'RNG ---' : 'RNG ' + Math.round(ST.aim.d) + ' M';
    P.sh.style.height = (100*ST.sh/ST.shMax).toFixed(1) + '%'; P.shN.textContent = Math.round(ST.sh);
    P.hp.style.height = (100*ST.hp/ST.hpMax).toFixed(1) + '%'; P.hpN.textContent = Math.round(ST.hp); P.hpV.classList.toggle('low', ST.hp < ST.hpMax*0.25);
    P.bm.style.height = (100*(1 - ST.heat)).toFixed(0) + '%'; P.bmN.textContent = Math.round(100*(1 - ST.heat)); P.bmV.classList.toggle('hot', ST.over > 0);
    const rel = 1 - Math.max(0, ST.mslCool)/11, on = ST.mslCool > 0 ? Math.floor(rel*12) : 12; P.msl.forEach((m, i) => m.classList.toggle('on', i < on)); P.rk.classList.toggle('on', !!ST.carry);
    const hpk = ST.hp/ST.hpMax; P.ck.style.opacity = hpk < 0.6 ? '1' : '0'; P.c1.style.opacity = hpk < 0.6 ? '1' : '0'; for (const c of P.c2) c.style.opacity = hpk < 0.3 ? '1' : '0';
    P.info.textContent = `SPD ${Math.round(S.spd*3.6)} KM/H · HDG ${String(Math.round(deg) % 360).padStart(3, '0')} · ${ST.firing ? 'BEAM' : ST.over > 0 ? 'COOLING' : 'READY'}`;
  }
  // ---- the result card
  const fmt = s => Math.floor(s/60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function result(win){
    init(); const r = U.res, S = ST.stats, dn = ['Easy', 'Normal', 'Hard'][ST.diff] || '';
    r.innerHTML = `<div class="mhc" role="dialog" aria-label="Result"><h2 class="${win ? 'win' : 'lose'}">${win ? 'Victory' : 'Mech down'}</h2><div class="sub">${MG.foeEn()} · ${dn}</div>
<dl>${IC.clock}<dt>Time</dt><dd>${fmt(ST.t - S.t0)}</dd>${IC.fist}<dt>Damage dealt</dt><dd>${Math.round(S.dealt)}</dd>${IC.ok}<dt>Hits landed</dt><dd>${S.hits}</dd>${IC.shield}<dt>Damage taken</dt><dd>${Math.round(S.taken)}</dd>${IC.bld}<dt>Buildings destroyed</dt><dd>${S.bld}</dd></dl>
<div class="row"><button type="button" class="mhb" data-k="exit" title="Quit" aria-label="Quit">${IC.x}</button><button type="button" class="mhb pri" data-k="again" title="Fight again" aria-label="Fight again">${IC.retry}</button></div></div>`;
    r.hidden = false; try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e){ /* */ }
    r.querySelector('[data-k="exit"]').onclick = () => MG.stop(); r.querySelector('[data-k="again"]').onclick = () => MG.retry();
  }
  // ---- phone controls: a move stick, a look area, the action buttons
  const T = {built:false, stick:{id:null, x:0, y:0, cx:0, cy:0}, look:{id:null, x:0, y:0}};
  function touchBuild(){
    if (T.built) return; T.built = true;
    const d = document.createElement('div'); d.className = 'mhtouch'; d.hidden = true;
    d.innerHTML = `<div class="mhlook"></div><div class="mhstick"><i></i></div><div class="mhact"><button type="button" class="mhb" data-a="msl" aria-label="Missiles">${IC.rocket}</button><button type="button" class="mhb" data-a="grab" aria-label="Grab or throw">${IC.grab}</button><button type="button" class="mhb big" data-a="punch" aria-label="Punch">${IC.fist}</button><button type="button" class="mhb" data-a="beam" aria-label="Beam (hold)">${IC.beam}</button><button type="button" class="mhb" data-a="stomp" aria-label="Stomp">${IC.foot}</button></div>`;
    document.body.appendChild(d); T.d = d;
    const st = d.querySelector('.mhstick'), knob = st.querySelector('i'), lk = d.querySelector('.mhlook');
    const stickSet = (x, y) => { const r = st.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2, R = r.width/2; let dx = x - cx, dy = y - cy; const l = Math.hypot(dx, dy); if (l > R){ dx *= R/l; dy *= R/l; }
      knob.style.transform = `translate(${dx}px,${dy}px)`; MG.touchMove(dx/R, -dy/R); };
    st.addEventListener('pointerdown', e => { e.preventDefault(); T.stick.id = e.pointerId; try { st.setPointerCapture(e.pointerId); } catch (er){ /* */ } stickSet(e.clientX, e.clientY); });
    st.addEventListener('pointermove', e => { if (e.pointerId === T.stick.id) stickSet(e.clientX, e.clientY); });
    const up = e => { if (e.pointerId !== T.stick.id) return; T.stick.id = null; knob.style.transform = ''; MG.touchMove(0, 0); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    lk.addEventListener('pointerdown', e => { e.preventDefault(); T.look.id = e.pointerId; T.look.x = e.clientX; T.look.y = e.clientY; try { lk.setPointerCapture(e.pointerId); } catch (er){ /* */ } });
    lk.addEventListener('pointermove', e => { if (e.pointerId !== T.look.id) return; MG.look((e.clientX - T.look.x)*2.2, (e.clientY - T.look.y)*2.2); T.look.x = e.clientX; T.look.y = e.clientY; });
    const lup = e => { if (e.pointerId === T.look.id) T.look.id = null; }; lk.addEventListener('pointerup', lup); lk.addEventListener('pointercancel', lup);
    for (const b of d.querySelectorAll('[data-a]')){ const a = b.dataset.a;
      b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (a === 'beam'){ ST.beamOn = true; b.classList.add('on'); } else MG.act(a); });
      const off = () => { if (a === 'beam'){ ST.beamOn = false; b.classList.remove('on'); } }; b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off); }
  }
  function touch(on){ if (on) touchBuild(); if (T.d) T.d.hidden = !on; }
  return {init, show, help, ask, askHide, toast, flash, tick, foeName, result, touch, pod, IC, U, P};
})();
