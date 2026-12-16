/* Page scenes: Home (challenge), About (equation, commitment) */
(function () {
  'use strict';
  var V = window.VXM; if (!V) return;
  var C = V.K.C;
  function qbez(a, m, b, u) { return [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * m[1] + u * u * b[1]]; }

  // ---------- Home · Insurance is changing ----------
  // Legacy systems with broken links and stray data; VeriDex rises in the middle and connects everything.
  var LEG = [[-118, -98, 64], [62, -122, 52], [-128, 52, 56]];
  var DOCS = [[42, 58, 34], [-20, -120, 46]];
  V.define('legacy', {
    vb: [-245, -205, 490, 330], intro: 1.2, still: 6,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      LEG.forEach(function (s, i) {
        var a = [s[0] + 20, s[1] + 20, 1], b = [10, 10, 1], q = K.iso((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
        out += K.route([a, b], { k: 'bad' + i, stroke: '#A4A7AB', w: 2, dash: '.05 .06' });
        out += K.route([a, b], { k: 'good' + i, cls: 'vx-draw', stroke: C.coral, w: 3 });
        out += K.g(K.g('<circle r="9" fill="rgba(255,255,255,.72)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><path d="M-3.5 -3.5l7 7m0-7l-7 7" stroke="#903018" stroke-width="2" stroke-linecap="round"/>', { k: 'x' + i }), { transform: 'translate(' + q[0].toFixed(1) + ' ' + (q[1] - 6).toFixed(1) + ')' });
      });
      var top = '<g transform="' + K.faceT(-20, -20, 20) + '"><g transform="translate(6 15) scale(.031) translate(-180 -465)"><path d="M186 478H468L800 990 668 1280Z M1430 716C1490 780 1520 860 1517 940 1513 1060 1450 1170 1340 1205 1260 1222 1160 1222 1050 1217L902 1458H1250C1420 1435 1540 1380 1620 1300 1700 1220 1745 1120 1745 1010 1745 980 1742 955 1738 930 1700 870 1640 800 1560 765 1510 742 1465 726 1430 716Z M827 477C1000 474 1200 473 1360 476 1480 480 1560 530 1610 580 1700 670 1735 800 1738 930 1690 850 1620 790 1560 765 1500 735 1450 722 1430 716 1300 700 1100 698 955 696Z M933 777H1224L775 1455C740 1405 700 1340 670 1282 650 1230 668 1170 720 1085L800 990Z" fill="#fff" opacity=".92"/></g></g>';
      out += '<ellipse data-k="halo" cx="0" cy="-12" rx="90" ry="50" fill="url(#vx-halo)" opacity="0"/>';
      out += K.g(K.shadow(10, 10, 0, 56, 20) + K.box(-20, -20, 0, 60, 60, 20, 'rust', { inner: top }), { k: 'core' });
      LEG.forEach(function (s, i) {
        out += K.g(K.shadow(s[0] + 20, s[1] + 20, 0, 34, 12) + K.server(s[0], s[1], 0, 40, 40, s[2], Math.round(s[2] / 16), 'stone', { k: 'srv' + i, led: '#A4A7AB', slot: 'rgba(63,29,13,.12)', ledPhase: i }), { k: 'leg' + i });
      });
      DOCS.forEach(function (d, i) {
        out += K.box(d[0], d[1], d[2], 30, 38, 2, 'cream', { k: 'doc' + i, inner: '<g transform="' + K.faceT(d[0], d[1], d[2] + 2) + '" fill="#E4DCD3"><rect x="5" y="6" width="18" height="3" rx="1.5" fill="' + (i ? '#44768C' : '#B97621') + '"/><rect x="5" y="13" width="20" height="2.5" rx="1"/><rect x="5" y="19" width="15" height="2.5" rx="1"/><rect x="5" y="25" width="20" height="2.5" rx="1"/></g>' });
      });
      for (var p = 0; p < 3; p++) out += K.cube(LEG[p][0] + 20, LEG[p][1] + 20, 4, 9, 'coral', { k: 'pk' + p });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      for (var i = 0; i < 3; i++) h.enter(k['leg' + i], h.life(t, 0.1 + i * 0.1, 1e9), { dy: -24 });
      var lt = h.loopT(t, 1.2, 9), on = lt < 0 ? 0 : S(lt, 2.6, 3.4) * (1 - S(lt, 7.6, 8.1, E.in));
      var coreL = lt < 0 ? { p: 0, o: 0, x: 0 } : h.life(lt, 2.6, 7.7, 0.6, 0.45);
      h.enter(k.core, coreL, { dy: 34, s0: 0.85, dyOut: 20 });
      h.op(k.halo, on * (0.55 + h.wave(t, 3, 0.1)));
      for (var j = 0; j < 3; j++) {
        // broken links: grey dashes with ✕ marks, swapped for live coral links once VeriDex connects them
        h.op(k['bad' + j], S(t, 0.5, 1) * (1 - on));
        var xs = lt < 0 ? S(t, 0.7 + j * 0.1, 1.1 + j * 0.1, E.back) : (1 - S(lt, 3 + j * 0.12, 3.3 + j * 0.12, E.in)) + S(lt, 8.1 + j * 0.1, 8.5 + j * 0.1, E.back) * (lt > 8 ? 1 : 0);
        h.set(k['x' + j], { s: Math.min(1, xs) * (1 + 0.08 * h.wave(t, 1.2, 1, j * 0.3)), o: Math.min(1, xs) });
        h.draw(k['good' + j], lt < 0 ? 0 : S(lt, 3.1 + j * 0.15, 3.9 + j * 0.15, E.inOut) * (1 - S(lt, 7.6, 8, E.in)));
        var u = ((lt - 4) / 1.3 + j / 3) % 1, a = h.along(k['good' + j], u), a0 = h.along(k['good' + j], 0);
        h.set(k['pk' + j], { x: a[0] - a0[0], y: a[1] - a0[1] - 4, o: lt > 4 && lt < 7.6 ? Math.min(1, u * 8, (1 - u) * 8) : 0 });
        for (var l = 0; l < 6; l++) { var led = k['srv' + j + '-led' + l]; if (led) led.setAttribute('fill', on > 0.5 && lt > 4.4 ? C.coral : C.grey); }
      }
      // stray data drifts, then is pulled into the core
      for (var d = 0; d < 2; d++) {
        var a = 4.2 + d * 0.25, pull = (lt < 0 || lt >= 8.2) ? 0 : S(lt, a, a + 0.9, E.inOut);
        var from = h.iso(DOCS[d][0] + 15, DOCS[d][1] + 19, DOCS[d][2]), to = h.iso(10, 10, 22);
        var m = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 50], q = qbez(from, m, to, pull);
        var vis = lt < 0 ? 1 : lt < 8.2 ? 1 - S(lt, a + 0.75, a + 0.9) : S(lt, 8.2, 8.9);
        h.set(k['doc' + d], { x: q[0] - from[0], y: q[1] - from[1] + h.wave(t, 4, 3, d * 0.5) * (1 - pull), s: 1 - 0.6 * pull, r: h.wave(t, 5, 3, d * 0.3) * (1 - pull), o: S(t, 0.6 + d * 0.2, 1 + d * 0.2) * vis });
      }
    }
  });

  // ---------- About · AI + Data + Cloud + Insurance = VeriDex ----------
  var TERMS = [['AI', 'coral', -216], ['DATA', 'teal', -72], ['CLOUD', 'steel', 72], ['INSURANCE', 'rust', 216]];
  var GLYPH = {
    AI: '<path d="M0 -42l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fff"/><path d="M14 -48l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FBE7DB"/>',
    DATA: '<ellipse cx="0" cy="-44" rx="13" ry="5" fill="#fff"/><path d="M-13 -44v22c0 3 6 5 13 5s13-2 13-5v-22" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M-13 -33c0 3 6 5 13 5s13-2 13-5" fill="none" stroke="#fff" stroke-width="2.4"/>',
    CLOUD: '<path d="M-12 -22h24a8 8 0 0 0 1-16 12 12 0 0 0-23-2 7 7 0 0 0-2 18z" fill="#fff"/>',
    INSURANCE: '<path d="M0 -50l15 6v10c0 9-6 15-15 18-9-3-15-9-15-18v-10z" fill="#fff"/><path d="M-6 -34l4 4 8-9" fill="none" stroke="#903018" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  V.define('equation', {
    vb: [-300, -125, 600, 230], intro: 0, still: 1.8,
    build: function (K) {
      var out = '<ellipse data-k="burst" cx="0" cy="-20" rx="120" ry="120" fill="none" stroke="#EB854A" stroke-width="2" opacity="0"/>' +
        '<ellipse data-k="glow" cx="0" cy="-18" rx="170" ry="90" fill="url(#vx-halo)" opacity="0"/>';
      TERMS.forEach(function (T, i) {
        var m = K.MAT[T[1]];
        out += K.g(K.g(K.shadow(0, 0, 0, 40, 10, 0.14) + K.box(-24, -24, 0, 48, 48, 16, T[1]) +
          '<g transform="translate(0 -12)"><circle cx="0" cy="-36" r="24" fill="' + m[1] + '" fill-opacity=".8" stroke="#fff" stroke-width="1.6" filter="url(#vx-drop)"/><ellipse cx="-8" cy="-47" rx="10" ry="5" fill="#fff" opacity=".4"/>' + GLYPH[T[0]] + '</g>' +
          '<text x="0" y="62" text-anchor="middle" class="vx-t" font-size="15" fill="#3F1D0D">' + ['AI', 'Data', 'Cloud', 'Insurance'][i] + '</text>', { k: 't' + i }), { transform: 'translate(' + T[2] + ' 6)' });
        if (i < 3) out += K.g(K.g('<text x="0" y="10" text-anchor="middle" class="vx-t" font-size="30" fill="#EB854A">+</text>', { k: 'plus' + i }), { transform: 'translate(' + (T[2] + 72) + ' -32)' });
      });
      out += K.mark({ k: 'mark', transform: 'translate(-85 -88) scale(.108) translate(-180 -465)' });
      out += '<text data-k="tag" x="0" y="74" text-anchor="middle" class="vx-m" font-size="11" fill="#903018" opacity="0">TRUSTED INTELLIGENCE</text>';
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E, lt = t % 7.6;
      var merge = S(lt, 2.7, 3.5, E.inOut);
      for (var i = 0; i < 4; i++) {
        var L = h.life(lt, i * 0.18, 1e9), x = -TERMS[i][2] * merge;
        h.set(k['t' + i], { x: x, y: -18 * (1 - L.p) + h.wave(t, 4, 3, i * 0.22) * (1 - merge), s: lerpS(L.p) * (1 - 0.55 * merge), o: L.o * (1 - S(lt, 3.2, 3.5)) });
        if (i < 3) {
          var P = h.life(lt, 0.3 + i * 0.18, 2.6, 0.45, 0.25);
          h.set(k['plus' + i], { s: 0.4 + 0.6 * P.p, o: P.o, r: 90 * (1 - P.p) });
        }
      }
      function lerpS(p) { return 0.6 + 0.4 * p; }
      var M = h.life(lt, 3.3, 6.7, 0.6, 0.35);
      h.set(k.mark, { s: (0.4 + 0.6 * M.p) * (1 - 0.15 * M.x) * (1 + 0.015 * h.wave(t, 4, 1)), o: M.o });
      h.set(k.burst, { s: 0.3 + 1.2 * S(lt, 3.3, 4.3, E.out), o: 0.8 * (1 - S(lt, 3.5, 4.3)) * S(lt, 3.3, 3.4) });
      h.op(k.glow, M.o * (0.7 + h.wave(t, 3, 0.1)));
      var T2 = h.life(lt, 3.7, 6.6, 0.5, 0.3);
      h.set(k.tag, { y: 8 * (1 - T2.p), o: T2.o });
    }
  });

  // ---------- About · Built for today, designed for tomorrow ----------
  // Six forces of change arrive; the foundation absorbs each one and the structure grows instead of breaking.
  var FORCES = [['RISKS', 'rust', -210, -120], ['PRODUCTS', 'coral', 0, -175], ['CHANNELS', 'teal', 210, -120], ['REGULATION', 'steel', 215, 70], ['TECHNOLOGY', 'navy', 0, 120], ['CUSTOMERS', 'ochre', -215, 70]];
  var MODS = [[-58, -58, 24], [34, -58, 24], [-58, 34, 24], [-12, -12, 56], [34, 34, 24], [-12, -12, 76]];
  var ORDER = [0, 1, 2, 'core', 3, 5, 4];
  V.define('commitment', {
    vb: [-260, -200, 520, 340], intro: 1, still: 7,
    build: function (K) {
      var out = '<ellipse cx="0" cy="40" rx="215" ry="118" fill="none" stroke="rgba(144,48,24,.12)" stroke-dasharray="4 6"/>';
      out += K.g(K.shadow(0, 0, 0, 120, 44, 0.14) + K.box(-70, -70, 0, 140, 140, 16, 'rust') + K.box(-62, -62, 16, 124, 124, 8, 'coral'), { k: 'base' });
      ORDER.forEach(function (o) {
        if (o === 'core') { out += K.box(-30, -30, 24, 60, 60, 32, 'cream', { k: 'core' }); return; }
        var m = MODS[o];
        out += K.box(m[0], m[1], m[2], 24, 24, 18, FORCES[o][1], { k: 'm' + o });
      });
      FORCES.forEach(function (f, i) {
        var m = K.MAT[f[1]];
        out += K.g('<circle r="9" fill="' + m[1] + '" fill-opacity=".8" filter="url(#vx-glow)"/><circle r="9" fill="none" stroke="#fff" stroke-width="1.6"/><ellipse cx="-3" cy="-4" rx="4" ry="2.4" fill="#fff" opacity=".55"/>' +
          '<text x="0" y="-15" text-anchor="middle" class="vx-m" font-size="9" fill="#3F1D0D">NEW ' + f[0] + '</text>', { k: 'f' + i });
      });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.enter(k.core, h.life(t, 0.25, 1e9), { dy: -30, y: h.wave(t, 6, 1.5) });
      var lt = h.loopT(t, 1, 9), grown = 0;
      for (var i = 0; i < 6; i++) {
        var a = 0.4 + i * 0.85, u = lt < 0 ? 0 : S(lt, a, a + 0.85, E.inOut);
        var from = [FORCES[i][2], FORCES[i][3]], to = h.iso(MODS[i][0] + 12, MODS[i][1] + 12, MODS[i][2] + 26);
        var m = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 40], q = qbez(from, m, to, u);
        var fo = lt < 0 ? 0 : S(lt, a - 0.2, a + 0.1) * (1 - S(lt, a + 0.75, a + 0.9));
        h.set(k['f' + i], { x: q[0], y: q[1] + h.wave(t, 2, 2, i * 0.2) * (1 - u), s: 1 - 0.4 * u, o: fo });
        var L = lt < 0 ? { p: 0, o: 0, x: 0 } : h.life(lt, a + 0.8, 7.7 + i * 0.07, 0.5, 0.3);
        h.enter(k['m' + i], L, { dy: -22, s0: 0.5 });
        grown += L.o;
      }
      // the base reacts to every arrival with a small settle, never a crack
      h.enter(k.base, h.life(t, 0, 1e9), { dy: -20, s0: 0.9, y: lt > 0 ? 2 * Math.sin(grown * Math.PI) : 0 });
    }
  });
})();
