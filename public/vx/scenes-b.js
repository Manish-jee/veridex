/* Solutions scenes 04–06 */
(function () {
  'use strict';
  var V = window.VXM; if (!V) return;
  var C = V.K.C;

  // ---------- 04 · Enterprise Security & Governance ----------
  // Zero trust: every request passes identity, device and policy gates; one is denied; everything is logged.
  var RINGS = [[118, 'IDENTITY'], [88, 'DEVICE'], [58, 'POLICY']];
  var REQ = [ // [dirX, dirY, start, blocked]
    [-1, 0, 0, false], [0, -1, 1.2, false], [0.7071, 0.7071, 2.6, true]
  ];
  V.define('security', {
    vb: [-250, -205, 500, 330], intro: 1.3, still: 3.3,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      RINGS.forEach(function (r, i) {
        out += '<ellipse data-k="ring' + i + '" cx="0" cy="0" rx="' + (r[0] * 1.2247).toFixed(1) + '" ry="' + (r[0] * 0.7071).toFixed(1) + '" fill="none" stroke="#EB854A" stroke-width="2" stroke-dasharray="6 5" opacity=".35"/>' +
          '<text transform="' + K.faceT(r[0] * 0.7071 + 4, r[0] * 0.7071 - 2, 0) + ' rotate(-90)" x="0" y="0" class="vx-m" font-size="8.5" fill="#903018" opacity=".8">' + r[1] + '</text>';
      });
      out += K.g(K.shadow(0, 0, 0, 50, 18) + K.box(-28, -28, 0, 56, 56, 18, 'rust') + K.box(-20, -20, 18, 40, 40, 6, 'coral'), { k: 'core' });
      REQ.forEach(function (r, i) { out += K.cube(0, 0, 4, 12, r[3] ? 'ochre' : 'coral', { k: 'rq' + i }); });
      out += '<ellipse data-k="halo" cx="0" cy="-82" rx="62" ry="54" fill="url(#vx-halo)" opacity=".4"/>';
      out += K.g(K.g(
        '<path d="M0 -40L32 -27V0C32 22 18 36 0 42C-18 36 -32 22 -32 0V-27Z" fill="url(#vx-glass)" stroke="#fff" stroke-width="2" filter="url(#vx-drop)"/>' +
        '<path d="M-8 -6V-12A8 8 0 0 1 8 -12V-6" fill="none" stroke="#903018" stroke-width="3.5"/><rect x="-12" y="-6" width="24" height="19" rx="4" fill="#903018"/><circle cx="0" cy="3" r="3" fill="#FBE7DB"/>',
        { k: 'shield' }), { transform: 'translate(0 -84)' });
      // identity card (left) and audit trail (right)
      out += K.g(K.g('<rect x="-48" y="-30" width="96" height="60" rx="10" fill="url(#vx-glass)" stroke="#fff" stroke-width="1.4" filter="url(#vx-drop)"/>' +
        '<circle cx="-24" cy="-4" r="12" fill="#44768C"/><circle cx="-24" cy="-8" r="5" fill="#DCE7EC"/><path d="M-32 4a8 6 0 0 1 16 0" fill="#DCE7EC"/>' +
        '<rect x="-4" y="-12" width="40" height="5" rx="2.5" fill="#E4DCD3"/><text x="-4" y="10" class="vx-m" font-size="9" fill="#903018">★★★</text>' +
        '<g data-k="idok" opacity="0"><circle cx="38" cy="-24" r="10" fill="rgba(54,116,103,.82)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><path d="M33 -24l3.5 3.5 6-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>', { k: 'id' }), { transform: 'translate(-180 -110)' });
      var rows = '';
      ['ALLOW · ID ✓ DEV ✓', 'ALLOW · ID ✓ DEV ✓', 'DENY · DEVICE ✕'].forEach(function (txt, i) {
        rows += '<g data-k="row' + i + '" class="vx-l"><rect x="8" y="' + (20 + i * 13) + '" width="78" height="10" rx="3" fill="' + (i === 2 ? '#F7DCD3' : '#EEF4F2') + '"/><text x="12" y="' + (27.5 + i * 13) + '" class="vx-m" font-size="6.5" fill="' + (i === 2 ? '#903018' : '#367467') + '">' + txt + '</text></g>';
      });
      out += K.box(105, -60, 0, 94, 6, 66, 'cream', { k: 'log', inner: '<g transform="' + K.faceL(105, -54, 66) + '"><text x="8" y="13" class="vx-m" font-size="8" fill="#903018">AUDIT TRAIL</text>' + rows + '</g>' });
      out += K.chip(0, 0, 'BLOCKED', { k: 'deny', fill: 'rgba(144,48,24,.86)', color: '#fff', stroke: '#fff' });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      h.enter(k.core, h.life(t, 0.1, 1e9), { dy: -26 });
      h.enter(k.shield, h.life(t, 0.35, 1e9), { dy: -30, s0: 0.5, y: h.wave(t, 5, 3) });
      h.enter(k.id, h.life(t, 0.55, 1e9), { dy: -16, y: h.wave(t, 6, 2.5, 0.4) });
      h.enter(k.log, h.life(t, 0.7, 1e9), { dy: -18 });
      for (var i = 0; i < 3; i++) h.op(k['ring' + i], S(t, 0.4 + i * 0.1, 0.9 + i * 0.1) * 0.35);
      var lt = h.loopT(t, 1.3, 7);
      if (lt < 0) { ['rq0', 'rq1', 'rq2', 'deny', 'row0', 'row1', 'row2', 'idok'].forEach(function (n) { h.op(k[n], 0); }); return; }
      var flash = [0, 0, 0], arrive = 0;
      REQ.forEach(function (q, n) {
        var a = q[2], r, o;
        if (!q[3]) {
          var u = S(lt, a, a + 2, E.inOut); r = h.lerp(150, 34, u); o = S(lt, a, a + 0.25) * (1 - S(lt, a + 1.9, a + 2.1));
          arrive = Math.max(arrive, h.bump(lt, a + 1.85, a + 2.4));
        } else {
          var u2 = S(lt, a, a + 1.4, E.out); r = h.lerp(150, 98, u2) + 16 * S(lt, a + 1.4, a + 1.8, E.out); o = S(lt, a, a + 0.25) * (1 - S(lt, a + 2.1, a + 2.4, E.in));
        }
        RINGS.forEach(function (R, j) { flash[j] = Math.max(flash[j], o * Math.max(0, 1 - Math.abs(r - R[0]) / 12)); });
        var p = h.iso(q[0] * r, q[1] * r, 0);
        h.set(k['rq' + n], { x: p[0], y: p[1] - 10 + h.wave(lt, 0.8, 1.5), o: o, r: q[3] ? 6 * h.bump(lt, a + 1.35, a + 1.7) : 0 });
        if (q[3]) { var L = h.life(lt, a + 1.45, a + 2.2, 0.35); h.enter(k.deny, L, { x: p[0], y: p[1] - 44, dy: -8, s0: 0.6 }); }
      });
      for (var j = 0; j < 3; j++) h.op(k['ring' + j], 0.35 + 0.65 * flash[j]);
      h.op(k.halo, 0.35 + 0.5 * arrive + h.wave(t, 3, 0.05));
      h.op(k.idok, S(lt, 0.45, 0.7) * (1 - S(lt, 6.2, 6.5)));
      // audit trail: a row per decision
      [2.05, 3.25, 4.15].forEach(function (at, n) { h.set(k['row' + n], { sx: S(lt, at, at + 0.45), o: S(lt, at, at + 0.1) * (1 - S(lt, 6.3, 6.7)) }); });
    }
  });

  // ---------- 05 · Digital Insurance Transformation ----------
  // A tangled process is redesigned into a clean flow; people adopt it, adoption climbs to 85%+.
  var NODE_LINE = [[-125, -40], [-80, -40], [-35, -40], [10, -40], [55, -40]];
  var NODE_MESS = [[-110, 10], [-40, -95], [-95, -75], [30, 15], [-20, 30]];
  V.define('transform', {
    vb: [-250, -200, 500, 330], intro: 1.2, still: 5.6,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      var m = NODE_MESS.map(function (p) { return K.iso(p[0] + 11, p[1] + 11, 14); });
      out += '<path data-k="tangle" d="M' + m[0].join(' ') + 'C' + (m[0][0] + 90) + ' ' + (m[0][1] - 70) + ' ' + (m[2][0] - 60) + ' ' + (m[2][1] + 50) + ' ' + m[2].join(' ') +
        'S' + (m[3][0] - 20) + ' ' + (m[3][1] - 90) + ' ' + m[1].join(' ') + 'S' + (m[4][0] + 80) + ' ' + (m[4][1] - 10) + ' ' + m[3].join(' ') + 'S' + (m[0][0] + 40) + ' ' + (m[0][1] + 40) + ' ' + m[4].join(' ') +
        '" fill="none" stroke="#A4A7AB" stroke-width="2" stroke-dasharray="4 4"/>';
      out += K.route([[-114, -29, 4], [66, -29, 4]], { k: 'flow', cls: 'vx-draw', stroke: C.coral, w: 3 });
      out += K.cube(-114, -29, 6, 9, 'coral', { k: 'pk' });
      NODE_LINE.forEach(function (p, i) { out += K.box(p[0], p[1], 0, 22, 22, 14, i === 4 ? 'teal' : 'cream', { k: 'n' + i }); });
      var chart = '<text x="8" y="13" class="vx-m" font-size="8" fill="#903018">USER ADOPTION</text>' +
        '<path d="M8 58H104" stroke="#E4DCD3"/><path data-k="curve" class="vx-draw" pathLength="1" d="M10 56C34 54 44 46 56 34S86 18 102 16" fill="none" stroke="url(#vx-heat)" stroke-width="3" stroke-linecap="round"/>' +
        '<text data-k="pct" x="102" y="38" text-anchor="end" class="vx-t" font-size="17" fill="#903018">0%</text>';
      out += K.monitor(8, -150, 0, 112, 70, chart, { k: 'mon' });
      for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) {
        var i = r * 4 + c, x = 30 + c * 28, y = 46 + r * 32, hd = K.iso(x, y, 22);
        out += K.g(K.cyl(x, y, 0, 6, 13, 'stone') + '<circle cx="' + hd[0].toFixed(1) + '" cy="' + hd[1].toFixed(1) + '" r="6" fill="#DCD3C9"/>' +
          K.g(K.cyl(x, y, 0, 6, 13, 'coral') + '<circle cx="' + hd[0].toFixed(1) + '" cy="' + hd[1].toFixed(1) + '" r="6" fill="#F8BC97"/>', { k: 'on' + i }), { k: 'pw' + i });
      }
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      h.enter(k.mon, h.life(t, 0.4, 1e9), { dy: -22, y: h.wave(t, 6, 2) });
      for (var w = 0; w < 8; w++) h.enter(k['pw' + w], h.life(t, 0.5 + w * 0.05, 1e9), { dy: -14 });
      var lt = Math.max(0, t - 1.2) % 8;
      // nodes glide from the mess into one line, then glide back at the end of the loop
      var tidy = [];
      for (var i = 0; i < 5; i++) {
        var u = t < 1.2 ? 0 : S(lt, 0.6 + i * 0.12, 1.5 + i * 0.12, E.inOut) * (1 - S(lt, 6.8 + i * 0.05, 7.6 + i * 0.05, E.inOut));
        tidy.push(u);
        var a = NODE_LINE[i], b = NODE_MESS[i], d = h.iso((b[0] - a[0]) * (1 - u), (b[1] - a[1]) * (1 - u), 0);
        h.enter(k['n' + i], h.life(t, 0.1 + i * 0.06, 1e9), { dy: -20, x: d[0], y: d[1] + h.wave(t, 4, 1, i * 0.2) });
      }
      h.op(k.tangle, S(t, 0.3, 0.8) * (1 - Math.min(1, tidy[0] * 3)));
      var fp = S(lt, 1.6, 2.5, E.inOut) * (1 - S(lt, 6.6, 7, E.in));
      h.draw(k.flow, t < 1.2 ? 0 : fp);
      var pu = ((lt - 2.5) / 1.6) % 1, pt = h.along(k.flow, E.inOut(Math.max(0, pu))), p0 = h.along(k.flow, 0);
      h.set(k.pk, { x: pt[0] - p0[0], y: pt[1] - p0[1] - 4, o: lt > 2.5 && lt < 6.6 ? Math.min(1, pu * 8, (1 - pu) * 8) : 0 });
      // adoption: 7 of 8 people switch on, the curve and the counter climb together
      var ad = t < 1.2 ? 0 : S(lt, 2.4, 4.4, E.out) * (1 - S(lt, 6.8, 7.4, E.inOut));
      for (var p = 0; p < 8; p++) h.op(k['on' + p], p < 7 ? S(ad, p / 7 - 0.1, p / 7 + 0.05) : 0);
      h.draw(k.curve, ad);
      k.pct.textContent = Math.round(85 * ad) + (ad > 0.99 ? '%+' : '%');
    }
  });

  // ---------- 06 · Cloud & Application Modernization ----------
  // The legacy monolith breaks into services that lift into the cloud while live traffic never stops; run cost drops 40%.
  var CLOUD = 'M-78 39C-110 39-117 0-88-10-91-46-46-62-20-39-7-72 52-72 62-33 98-36 110 7 81 23 86 39 72 39 65 39Z';
  var SLOTS = [];
  for (var sj = 0; sj < 2; sj++) for (var si = 0; si < 4; si++) SLOTS.push([-48 + si * 28 + sj * 10, -14 + sj * 24]);
  V.define('cloud', {
    vb: [-250, -215, 500, 330], intro: 1.2, still: 4.8,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      out += K.route([[-130, 95, 1], [130, 95, 1]], { k: 'traffic', stroke: C.teal, w: 3, dash: '.03 .025' });
      out += '<text transform="' + K.faceT(-70, 103, 0) + '" x="0" y="8" class="vx-m" font-size="8.5" fill="#367467">LIVE TRAFFIC · ZERO DISRUPTION</text>';
      for (var i = 0; i < 3; i++) out += K.cube(-130, 95, 3, 8, 'teal', { k: 'tr' + i });
      out += K.g(K.shadow(-110, -10, 0, 54, 20) + K.server(-140, -40, 0, 62, 62, 118, 6, 'stone', { led: '#A4A7AB', slot: 'rgba(63,29,13,.12)' }), { k: 'mono', style: 'transform-origin:center bottom' });
      out += K.g(K.g('<path d="' + CLOUD + '" fill="url(#vx-glass)" stroke="#fff" stroke-width="2"/><path d="' + CLOUD + '" fill="none" stroke="rgba(235,133,74,.45)" stroke-width="1.2" transform="translate(10 -8) scale(.96)"/>', { k: 'cloudg' }), { transform: 'translate(120 -128)' });
      SLOTS.forEach(function (s, i) { out += K.cube(0, 0, 0, 15, i % 3 === 1 ? 'steel' : 'coral', { k: 'c' + i }); });
      out += K.g(K.g('<rect x="-62" y="-26" width="124" height="52" rx="12" fill="rgba(255,255,255,.6)" stroke="#fff" stroke-width="1.4" filter="url(#vx-drop)"/>' +
        '<text x="-50" y="-8" class="vx-m" font-size="8.5" fill="#903018">RUN COST</text>' +
        '<rect x="-50" y="2" width="80" height="9" rx="4.5" fill="#F1E3D3"/><rect data-k="cost" class="vx-l" x="-50" y="2" width="80" height="9" rx="4.5" fill="url(#vx-heat)"/>' +
        '<text data-k="save" x="50" y="11" text-anchor="end" class="vx-t" font-size="13" fill="#367467">−40%</text>', { k: 'costp' }), { transform: 'translate(170 70)' });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      h.op(k.traffic, S(t, 0.2, 0.7)); h.flow(k.traffic, t, 0.1);
      // live traffic keeps moving the whole time
      for (var i = 0; i < 3; i++) {
        var u = (t / 3 + i / 3) % 1, a = h.along(k.traffic, u), a0 = h.along(k.traffic, 0);
        h.set(k['tr' + i], { x: a[0] - a0[0], y: a[1] - a0[1] - 4, o: Math.min(1, u * 10, (1 - u) * 10) * S(t, 0.4, 0.8) });
      }
      h.enter(k.cloudg, h.life(t, 0.3, 1e9), { dy: -20, s0: 0.8, y: h.wave(t, 7, 3) });
      h.enter(k.costp, h.life(t, 0.6, 1e9), { dy: -12 });
      var lt = h.loopT(t, 1.2, 8);
      var reset = lt < 0 ? 0 : S(lt, 7.1, 7.6, E.inOut);
      var regrow = lt < 0 ? 0 : S(lt, 7.5, 8, E.back);
      var moved = 0;
      var base = h.iso(-109, -9, 118);
      for (var n = 0; n < 8; n++) {
        var st = 0.8 + n * 0.3, u2 = lt < 0 ? 0 : S(lt, st, st + 1, E.inOut);
        moved += lt < 0 ? 0 : S(lt, st, st + 0.3);
        var to = [120 + SLOTS[n][0] + h.wave(t, 5, 1.5, n * 0.1), -128 + SLOTS[n][1]];
        var mx = (base[0] + to[0]) / 2, my = Math.min(base[1], to[1]) - 60;
        var x = (1 - u2) * (1 - u2) * base[0] + 2 * (1 - u2) * u2 * mx + u2 * u2 * to[0];
        var y = (1 - u2) * (1 - u2) * base[1] + 2 * (1 - u2) * u2 * my + u2 * u2 * to[1];
        h.set(k['c' + n], { x: x, y: y + 4, s: 0.8 + 0.2 * h.E.back(Math.min(1, u2 * 1.05)), o: (lt < 0 ? 0 : S(lt, st, st + 0.15)) * (1 - reset) });
      }
      // monolith shrinks as services leave, then rebuilds for the next loop
      var shrink = moved / 8;
      h.enter(k.mono, h.life(t, 0.1, 1e9), { dy: -24 });
      if (t > 0.7) h.set(k.mono, { sy: Math.max(0.12, 1 - 0.85 * shrink * (1 - regrow)) + 0.02 * regrow * (1 - regrow), o: 1 });
      var cut = lt < 0 ? 0 : S(lt, 3.6, 4.6, E.out) * (1 - reset);
      h.set(k.cost, { sx: 1 - 0.4 * cut });
      h.set(k.save, { s: 0.6 + 0.4 * S(lt, 4.2, 4.7, E.back), o: S(lt, 4.2, 4.4) * (1 - reset) });
    }
  });
})();
