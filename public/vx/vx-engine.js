/* VeriDex motion engine.
   Every scene is an inline SVG whose state is a pure function of its own clock (t, seconds),
   like a Remotion composition. Clocks only run while a scene is on screen. */
(function () {
  'use strict';

  // Brand palette (VeriDex brand guidelines, palette 02 + navy from palette 01)
  var C = {
    rust: '#903018', coral: '#EB854A', teal: '#367467', steel: '#44768C', ochre: '#B97621',
    navy: '#13255E', brown: '#3F1D0D', cream: '#FDF9EE', sand: '#F9ECDE', stone: '#E4DCD3',
    grey: '#A4A7AB', white: '#FFFFFF'
  };
  // Isometric materials: [top, left face, right face]
  var MAT = {
    rust: ['#C8674E', '#A63B21', '#7E2914'],
    coral: ['#F8BC97', '#EB854A', '#CC6830'],
    cream: ['#FFFFFF', '#F6E2D2', '#E6CDBB'],
    stone: ['#F5F1EC', '#E2D8CE', '#CBBFB3'],
    teal: ['#79B5A7', '#367467', '#27584E'],
    steel: ['#8DB3C4', '#44768C', '#325A6B'],
    ochre: ['#E4B46E', '#B97621', '#905B17'],
    navy: ['#4B5E95', '#13255E', '#0B1943'],
    glass: ['rgba(255,255,255,.75)', 'rgba(249,236,222,.6)', 'rgba(228,220,211,.6)']
  };

  // Glassmorphism: every material is tinted glass. Alphas per face [top, left, right]; clear glass for neutrals
  var GLASS = {
    rust: [0.78, 0.76, 0.88], coral: [0.76, 0.72, 0.86], teal: [0.76, 0.72, 0.86], steel: [0.76, 0.72, 0.86],
    ochre: [0.76, 0.72, 0.86], navy: [0.78, 0.76, 0.88], cream: [0.92, 0.7, 0.78], stone: [0.88, 0.66, 0.74]
  };

  // ---------- math + easing ----------
  var E = {
    lin: function (t) { return t; },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    in: function (t) { return t * t * t; },
    inOut: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    // ~cubic-bezier(0.34, 1.56, 0.64, 1): entrance with a slight overshoot
    back: function (t) { var c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  };
  function seg(t, a, b, ease) {
    if (t <= a) return 0;
    if (t >= b) return 1;
    return (ease || E.out)((t - a) / (b - a));
  }
  function lerp(a, b, p) { return a + (b - a) * p; }
  // 0 → 1 → 0 pulse between a and b
  function bump(t, a, b) { var m = (a + b) / 2; return seg(t, a, m, E.inOut) * (1 - seg(t, m, b, E.inOut)); }
  // Loop clock: -1 before the intro ends, then 0..loop repeating
  function loopT(t, intro, loop) { return t < intro ? -1 : (t - intro) % loop; }
  function wave(t, period, amp, phase) { return Math.sin((t / period + (phase || 0)) * Math.PI * 2) * amp; }
  // 0 → 1 on enter (overshoot), 1 → 0 on exit (faster, ease-in): a "life" window inside a loop
  function life(t, a, b, inDur, outDur) {
    inDur = inDur || 0.5; outDur = outDur || inDur * 0.6;
    return { p: seg(t, a, a + inDur, E.back), o: seg(t, a, a + inDur * 0.6) * (1 - seg(t, b, b + outDur, E.in)), x: seg(t, b, b + outDur, E.in) };
  }

  // ---------- isometric kit (returns SVG markup) ----------
  var CS = 0.8660254;
  function iso(x, y, z) { return [(x - y) * CS, (x + y) * 0.5 - (z || 0)]; }
  function P(list) {
    return list.map(function (p) { var q = iso(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
  }
  function attrs(o) {
    var s = '';
    for (var k in o) if (o[k] !== undefined && o[k] !== null && o[k] !== false) s += ' ' + (k === 'k' ? 'data-k' : k) + '="' + o[k] + '"';
    return s;
  }
  function g(inner, o) { return '<g' + attrs(o || {}) + '>' + inner + '</g>'; }
  // Plane transforms: draw flat 2D content (y down) onto an iso face whose top-left corner is (x,y,z)
  function faceL(x, y, z) { var q = iso(x, y, z); return 'matrix(' + CS + ' .5 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')'; }
  function faceR(x, y, z) { var q = iso(x, y, z); return 'matrix(' + CS + ' -.5 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')'; }
  function faceT(x, y, z) { var q = iso(x, y, z); return 'matrix(' + CS + ' .5 ' + (-CS) + ' .5 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')'; }

  function box(x, y, z, w, d, h, mat, o) {
    var m = MAT[mat] || mat;
    o = o || {};
    var top = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
    var left = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
    var right = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
    // translucent gradient faces + bright rims: the glass edge catches the light
    var named = typeof mat === 'string' && GLASS[mat];
    var fT = named ? 'url(#vx-gt-' + mat + ')' : m[0], fL = named ? 'url(#vx-gl-' + mat + ')' : m[1], fR = named ? 'url(#vx-gr-' + mat + ')' : m[2];
    var rims = o.edge === false ? '' :
      '<polyline points="' + P([[x, y + d, z + h], [x, y + d, z], [x + w, y + d, z], [x + w, y, z], [x + w, y, z + h]]) + '" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1"/>' +
      '<polyline points="' + P([[x + w, y + d, z], [x + w, y + d, z + h]]) + '" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.1"/>' +
      '<polygon points="' + P(top) + '" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="1.2" stroke-linejoin="round"/>';
    return g(
      '<polygon points="' + P(left) + '" fill="' + fL + '"/>' +
      '<polygon points="' + P(right) + '" fill="' + fR + '"/>' +
      '<polygon points="' + P(top) + '" fill="' + fT + '"/>' + (o.inner || '') + rims,
      { k: o.k, 'class': o.cls, opacity: o.op, style: o.style, filter: o.filter }
    );
  }
  // Vertical cylinder; (x,y,z) is the centre of its base
  function cyl(x, y, z, r, h, mat, o) {
    var m = MAT[mat] || mat;
    o = o || {};
    var c = iso(x, y, z + h), b = iso(x, y, z), rx = r * 1.2247, ry = r * 0.7071;
    var body = 'M' + (b[0] - rx).toFixed(1) + ' ' + b[1].toFixed(1) + 'L' + (c[0] - rx).toFixed(1) + ' ' + c[1].toFixed(1) +
      'L' + (c[0] + rx).toFixed(1) + ' ' + c[1].toFixed(1) + 'L' + (b[0] + rx).toFixed(1) + ' ' + b[1].toFixed(1) +
      'A' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 1 ' + (b[0] - rx).toFixed(1) + ' ' + b[1].toFixed(1) + 'Z';
    var rings = '';
    (o.rings || []).forEach(function (f) {
      var q = iso(x, y, z + h * f);
      rings += '<path d="M' + (q[0] - rx).toFixed(1) + ' ' + q[1].toFixed(1) + 'A' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 0 ' + (q[0] + rx).toFixed(1) + ' ' + q[1].toFixed(1) + '" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>';
    });
    return g(
      '<path d="' + body + '" fill="url(#vx-cyl-' + (o.grad || mat) + ')" stroke="rgba(255,255,255,.45)" stroke-width="1"/>' + rings +
      '<path d="M' + (c[0] - rx * 0.55).toFixed(1) + ' ' + (c[1] + ry * 0.7).toFixed(1) + 'V' + (b[1] + ry * 0.5).toFixed(1) + '" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="' + (GLASS[mat] ? 'url(#vx-gt-' + mat + ')' : m[0]) + '" stroke="rgba(255,255,255,.95)" stroke-width="1.2"/>',
      { k: o.k, 'class': o.cls, opacity: o.op }
    );
  }
  // Rack server: a box with drive slots + LEDs on its left face
  function server(x, y, z, w, d, h, units, mat, o) {
    o = o || {};
    var slots = '', uh = h / units;
    for (var i = 0; i < units; i++) {
      var top = uh * i + uh * 0.28, bh = uh * 0.44;
      slots += '<rect x="' + (w * 0.1).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + (w * 0.55).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="' + (bh / 2).toFixed(1) + '" fill="' + (o.slot || 'rgba(144,48,24,.16)') + '"/>' +
        '<circle cx="' + (w * 0.78).toFixed(1) + '" cy="' + (top + bh / 2).toFixed(1) + '" r="' + Math.min(3, bh / 2.4).toFixed(1) + '" fill="' + (o.led || C.coral) + '" class="vx-led" style="animation-delay:' + (-i * 0.37 - (o.ledPhase || 0)) + 's"' + (o.k ? ' data-k="' + o.k + '-led' + i + '"' : '') + '/>';
    }
    return box(x, y, z, w, d, h, mat, { k: o.k, cls: o.cls, inner: '<g transform="' + faceL(x, y + d, z + h) + '">' + slots + '</g>' });
  }
  // Monitor on a stand. The screen is the left face; `screen` is flat 2D markup in a (w × h) box
  function monitor(x, y, z, w, h, screen, o) {
    o = o || {};
    var d = 5, sz = z + 18;
    var stand = box(x + w / 2 - 4, y - 2, z, 8, 6, 20, 'stone', { edge: false }) + box(x + w / 2 - 18, y - 12, z, 36, 26, 3, 'stone', { edge: false });
    var face = '<g transform="' + faceL(x, y + d, sz + h) + '">' +
      '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="4" fill="url(#vx-screen)"/>' +
      '<g transform="translate(4 4)">' + (screen || '') + '</g>' +
      '<path d="M4 4H' + (w * 0.42).toFixed(1) + 'L' + (w * 0.2).toFixed(1) + ' ' + (h - 4) + 'H4Z" fill="#fff" opacity=".22"/></g>';
    return g(stand + box(x, y, sz, w, d, h, o.mat || 'cream', { inner: face }), { k: o.k, 'class': o.cls });
  }
  // Floating cube "data packet"
  function cube(x, y, z, s, mat, o) {
    o = o || {};
    if (o.filter === undefined) o.filter = 'url(#vx-glow)';
    return box(x - s / 2, y - s / 2, z, s, s, s, mat, o);
  }
  // Soft floor shadow
  function shadow(x, y, z, rx, ry, op) {
    var q = iso(x, y, z);
    var e = 'cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '"', k = op || 0.12;
    return '<ellipse ' + e + ' rx="' + (rx * 1.2).toFixed(1) + '" ry="' + (ry * 1.2).toFixed(1) + '" fill="#EB854A" opacity="' + (k * 2.2).toFixed(2) + '" filter="url(#vx-blur)"/>' +
      '<ellipse ' + e + ' rx="' + (rx * 0.7).toFixed(1) + '" ry="' + (ry * 0.6).toFixed(1) + '" fill="#903018" opacity="' + (k * 0.6).toFixed(2) + '" filter="url(#vx-blur)"/>';
  }
  // Iso floor plate with a faint grid
  function floor(x, y, w, d, step, o) {
    o = o || {};
    var lines = '';
    for (var i = step; i < w; i += step) lines += '<polyline points="' + P([[x + i, y, 0], [x + i, y + d, 0]]) + '"/>';
    for (var j = step; j < d; j += step) lines += '<polyline points="' + P([[x, y + j, 0], [x + w, y + j, 0]]) + '"/>';
    var th = 6;
    return g(
      '<polygon points="' + P([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, -th], [x, y + d, -th]]) + '" fill="rgba(255,255,255,.45)" stroke="rgba(255,255,255,.75)" stroke-width=".8"/>' +
      '<polygon points="' + P([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, -th], [x + w, y, -th]]) + '" fill="rgba(235,133,74,.16)" stroke="rgba(255,255,255,.75)" stroke-width=".8"/>' +
      '<polygon points="' + P([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]]) + '" fill="' + (o.fill || 'url(#vx-floor)') + '" stroke="rgba(255,255,255,.95)" stroke-width="1.2"/>' +
      '<g fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1">' + lines + '</g>', { k: o.k });
  }
  // Path on the floor through iso points; pathLength=1 so it can be "drawn" with draw()
  function route(points, o) {
    o = o || {};
    var d = points.map(function (p, i) { var q = iso(p[0], p[1], p[2] || 0); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('');
    return '<path d="' + d + '"' + attrs({ k: o.k, 'class': o.cls }) + ' pathLength="1" fill="none" stroke="' + (o.stroke || C.coral) + '" stroke-width="' + (o.w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + ' opacity="' + (o.op === undefined ? 1 : o.op) + '"/>';
  }
  function label(x, y, z, text, o) {
    o = o || {};
    var q = iso(x, y, z);
    return '<text x="' + q[0].toFixed(1) + '" y="' + q[1].toFixed(1) + '" text-anchor="' + (o.anchor || 'middle') + '" class="' + (o.mono === false ? 'vx-t' : 'vx-m') + '" fill="' + (o.fill || C.brown) + '" font-size="' + (o.size || 11) + '"' + attrs({ k: o.k }) + '>' + text + '</text>';
  }
  // Pill chip in screen space
  function chip(cx, cy, text, o) {
    o = o || {};
    var w = o.w || (text.length * 6.6 + 22);
    // the animated group sits inside a positioned one: a CSS transform would override a transform attribute
    return g(g('<rect x="' + (-w / 2) + '" y="-12" width="' + w + '" height="24" rx="12" fill="' + (o.fill || 'rgba(255,255,255,.62)') + '" stroke="' + (o.stroke || 'rgba(255,255,255,.95)') + '" stroke-width="1.2" filter="url(#vx-drop)"/>' +
      '<text x="0" y="4" text-anchor="middle" class="vx-m" font-size="10" fill="' + (o.color || C.rust) + '">' + text + '</text>',
      { k: o.k }), { transform: 'translate(' + cx + ' ' + cy + ')' });
  }
  // VeriDex mark, traced from the brand logo (viewBox 180 465 1575 1000)
  function mark(o) {
    o = o || {};
    return g(g(
      '<path d="M186 478H468L800 990 668 1280Z" fill="#902F17"/>' +
      '<path d="M1430 716C1490 780 1520 860 1517 940 1513 1060 1450 1170 1340 1205 1260 1222 1160 1222 1050 1217L902 1458H1250C1420 1435 1540 1380 1620 1300 1700 1220 1745 1120 1745 1010 1745 980 1742 955 1738 930 1700 870 1640 800 1560 765 1510 742 1465 726 1430 716Z" fill="url(#vx-mark-bowl)"/>' +
      '<path d="M827 477C1000 474 1200 473 1360 476 1480 480 1560 530 1610 580 1700 670 1735 800 1738 930 1690 850 1620 790 1560 765 1500 735 1450 722 1430 716 1300 700 1100 698 955 696Z" fill="url(#vx-mark-top)"/>' +
      '<path d="M933 777H1224L775 1455C740 1405 700 1340 670 1282 650 1230 668 1170 720 1085L800 990Z" fill="url(#vx-mark-arm)"/>',
      { k: o.k }), { transform: o.transform });
  }

  // Shared gradients/filters, injected once per page (never display:none, or Chrome drops the gradients)
  function defs() {
    if (document.getElementById('vx-defs')) return;
    function st(off, col, a) { return '<stop offset="' + off + '" stop-color="' + col + '" stop-opacity="' + Math.max(0, Math.min(1, a)).toFixed(2) + '"/>'; }
    var cylG = '';
    Object.keys(GLASS).forEach(function (n) {
      var m = MAT[n], a = GLASS[n], clear = n === 'cream' || n === 'stone';
      cylG +=
        '<linearGradient id="vx-gt-' + n + '" x1="0" y1="0" x2="1" y2="1">' + st(0, '#FFFFFF', clear ? 0.95 : 0.8) + st(0.6, m[0], a[0]) + st(1, m[0], a[0] * 0.88) + '</linearGradient>' +
        '<linearGradient id="vx-gl-' + n + '" x1="0" y1="0" x2="0" y2="1">' + st(0, m[1], a[1] + 0.14) + st(1, m[1], a[1] - 0.16) + '</linearGradient>' +
        '<linearGradient id="vx-gr-' + n + '" x1="0" y1="0" x2="0" y2="1">' + st(0, m[2], a[2] + 0.1) + st(1, m[2], a[2] - 0.14) + '</linearGradient>' +
        '<linearGradient id="vx-cyl-' + n + '" x1="0" x2="1" y1="0" y2="0">' + st(0, m[1], a[1]) + st(0.2, '#FFFFFF', 0.6) + st(0.34, m[1], a[1] - 0.04) + st(1, m[2], a[2] + 0.05) + '</linearGradient>';
    });
    cylG += '<linearGradient id="vx-floor" x1="0" y1="0" x2="1" y2="1">' + st(0, '#FFFFFF', 0.62) + st(1, '#FFFFFF', 0.22) + '</linearGradient>' +
      '<filter id="vx-drop" x="-30%" y="-40%" width="160%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#903018" flood-opacity=".16"/></filter>' +
      '<filter id="vx-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('id', 'vx-defs');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
    svg.innerHTML = '<defs>' + cylG +
      '<linearGradient id="vx-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".8"/><stop offset="1" stop-color="#FBE3D4" stop-opacity=".62"/></linearGradient>' +
      '<linearGradient id="vx-heat" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#EB854A"/><stop offset="1" stop-color="#903018"/></linearGradient>' +
      '<linearGradient id="vx-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".6" stop-color="#FBE7DB" stop-opacity=".75"/><stop offset="1" stop-color="#F3B692" stop-opacity=".6"/></linearGradient>' +
      '<linearGradient id="vx-cool" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCE7EC"/><stop offset="1" stop-color="#8DB3C4"/></linearGradient>' +
      '<linearGradient id="vx-mark-arm" x1=".2" y1="1" x2=".85" y2="0"><stop offset="0" stop-color="#E8834A"/><stop offset=".5" stop-color="#C24E20"/><stop offset="1" stop-color="#902F17"/></linearGradient>' +
      '<linearGradient id="vx-mark-top" x1="0" y1=".3" x2="1" y2=".7"><stop offset="0" stop-color="#902F17"/><stop offset=".55" stop-color="#C24E20"/><stop offset="1" stop-color="#E8834A"/></linearGradient>' +
      '<linearGradient id="vx-mark-bowl" x1="1" y1=".15" x2=".2" y2="1"><stop offset="0" stop-color="#8E2C16"/><stop offset=".45" stop-color="#C24E20"/><stop offset="1" stop-color="#8E2C16"/></linearGradient>' +
      '<radialGradient id="vx-halo"><stop offset="0" stop-color="#EB854A" stop-opacity=".45"/><stop offset="1" stop-color="#EB854A" stop-opacity="0"/></radialGradient>' +
      '<filter id="vx-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '</defs>';
    document.body.insertBefore(svg, document.body.firstChild);
  }

  // ---------- runtime ----------
  var scenes = {}, live = [], last = 0, reduced = false, frozen = false;
  try { reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function set(el, o) {
    if (!el) return;
    var s = o.s === undefined ? 1 : o.s;
    el.style.transform = 'translate(' + (o.x || 0).toFixed(2) + 'px,' + (o.y || 0).toFixed(2) + 'px) rotate(' + (o.r || 0).toFixed(2) + 'deg) scale(' +
      (o.sx === undefined ? s : o.sx).toFixed(4) + ',' + (o.sy === undefined ? s : o.sy).toFixed(4) + ')';
    if (o.o !== undefined) el.style.opacity = Math.max(0, Math.min(1, o.o)).toFixed(3);
  }
  function op(el, v) { if (el) el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(3); }
  function draw(el, p) { if (el) el.style.strokeDashoffset = (1 - Math.max(0, Math.min(1, p))).toFixed(4); }
  // Point along a path element at progress p (0..1)
  function along(el, p) {
    if (!el) return [0, 0];
    if (!el.__len) el.__len = el.getTotalLength();
    var q = el.getPointAtLength(el.__len * Math.max(0, Math.min(1, p)));
    return [q.x, q.y];
  }
  // Standard entrance from a life window: drop in from dy with overshoot, scale from s0
  function enter(el, L, o) {
    o = o || {};
    set(el, { x: (o.x || 0) + (o.dx || 0) * (1 - L.p), y: (o.y || 0) + (o.dy === undefined ? -18 : o.dy) * (1 - L.p) + (o.dyOut || 0) * L.x, s: lerp(o.s0 === undefined ? 0.6 : o.s0, 1, L.p) * (1 - 0.1 * L.x), o: L.o });
  }

  // Flowing dashes along a pathLength=1 route
  function flow(el, t, speed) { if (el) el.style.strokeDashoffset = (-(t * (speed || 0.12)) % 1).toFixed(4); }

  var H = { E: E, C: C, seg: seg, lerp: lerp, wave: wave, life: life, bump: bump, loopT: loopT, flow: flow, set: set, op: op, draw: draw, along: along, enter: enter, iso: iso };
  var K = { C: C, MAT: MAT, iso: iso, P: P, g: g, box: box, cyl: cyl, server: server, monitor: monitor, cube: cube, shadow: shadow, floor: floor, route: route, label: label, chip: chip, mark: mark, faceL: faceL, faceR: faceR, faceT: faceT, attrs: attrs };

  function mount(el) {
    var def = scenes[el.getAttribute('data-scene')];
    if (!def || el.__vx) return;
    var vb = def.vb;
    el.style.setProperty('--ar', vb[2] + '/' + vb[3]);
    var svg = '<svg viewBox="' + vb.join(' ') + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g data-k="cam">' + def.build(K) + '</g></svg>';
    el.insertAdjacentHTML('beforeend', svg);
    var k = {};
    Array.prototype.forEach.call(el.querySelectorAll('[data-k]'), function (n) { k[n.getAttribute('data-k')] = n; });
    var inst = { el: el, def: def, k: k, t: 0, on: false };
    el.__vx = inst;
    // camera: slow, never-stopping micro push (launch-motion golden rule)
    inst.render = function () {
      set(k.cam, { s: 1 + 0.025 * (0.5 - 0.5 * Math.cos(inst.t / 12 * Math.PI * 2)) });
      def.frame(inst.t, k, H);
    };
    if (reduced) { inst.t = def.still || (def.intro || 0) + 1; inst.render(); return; }
    inst.render();
    live.push(inst);
  }

  function tick(now) {
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    for (var i = 0; i < live.length; i++) {
      var s = live[i];
      if (!s.on || frozen) continue;
      s.t += dt;
      s.render();
    }
    requestAnimationFrame(tick);
  }

  var started = false, io = null;
  function scan(root) {
    if (!document.getElementById('vx-defs') && document.body) defs();
    var els = (root || document).querySelectorAll('.vxm[data-scene]');
    Array.prototype.forEach.call(els, function (el) {
      if (el.__vx) return;
      mount(el);
      if (io && el.__vx) io.observe(el);
    });
  }
  function init() {
    if (started) { scan(); return; }
    started = true;
    defs();
    if (!reduced) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.target.__vx) en.target.__vx.on = en.isIntersecting; });
      }, { threshold: 0.2 });
      requestAnimationFrame(tick);
    }
    scan();
    // the page may render its markup after load (and re-render it): mount every scene that appears
    try {
      new MutationObserver(function () { scan(); }).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }

  window.VXM = {
    define: function (name, def) { scenes[name] = def; },
    // Frame-exact export: stops the live clocks and renders every scene at time t (seconds)
    seek: function (t) { frozen = true; live.forEach(function (s) { s.t = t; s.render(); }); },
    K: K, H: H
  };
  // Scene files load after this one (defer), so wait until they have all registered
  if (document.readyState === 'complete') setTimeout(init, 0);
  else { document.addEventListener('DOMContentLoaded', init); window.addEventListener('load', init); }
  setTimeout(init, 600); setTimeout(init, 2000);
})();
