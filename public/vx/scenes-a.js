/* Solutions scenes, one per practice. Also reused as banners on the Home bento. */
(function () {
  'use strict';
  var V = window.VXM; if (!V) return;
  var C = V.K.C;

  // ---------- 01 · AI & Intelligent Underwriting ----------
  // A submission is read by the AI core, tagged, scored on the underwriter's screen, approved, logged.
  V.define('ai', {
    vb: [-250, -200, 500, 330], intro: 1.4, still: 7,
    build: function (K) {
      var screen =
        '<text x="8" y="13" class="vx-m" font-size="8" fill="#903018">RISK SCORE</text>' +
        '<path d="M22 47A22 22 0 0 1 66 47" fill="none" stroke="#F1DCCB" stroke-width="6" stroke-linecap="round"/>' +
        '<path data-k="arc" class="vx-draw" pathLength="1" d="M22 47A22 22 0 0 1 66 47" fill="none" stroke="url(#vx-heat)" stroke-width="6" stroke-linecap="round"/>' +
        '<g transform="translate(44 47)"><g data-k="needle" class="vx-o"><path d="M-2 0L0 -19 2 0Z" fill="#3F1D0D"/></g><circle r="3" fill="#3F1D0D"/></g>';
      var circuit = '<g transform="' + K.faceT(-25, -25, 32) + '" stroke="rgba(255,255,255,.7)" stroke-width="1.4" fill="none">' +
        '<path d="M8 25H20V12H32M8 38H26V30H42M25 8V18M38 42V34"/><rect x="18" y="18" width="14" height="14" rx="2" fill="rgba(255,255,255,.35)"/>' +
        '<rect data-k="scan" x="0" y="0" width="4" height="50" fill="#fff" opacity="0" stroke="none"/></g>';
      var paper = '<g transform="' + K.faceT(-20, -25, 40) + '" fill="#E4DCD3"><rect x="6" y="7" width="22" height="3" rx="1.5" fill="#EB854A"/><rect x="6" y="15" width="28" height="2.5" rx="1"/><rect x="6" y="22" width="24" height="2.5" rx="1"/><rect x="6" y="29" width="28" height="2.5" rx="1"/><rect x="6" y="36" width="16" height="2.5" rx="1"/></g>';
      var log = '<g transform="' + K.faceL(90, 106, 52) + '">' +
        '<text x="8" y="12" class="vx-m" font-size="8" fill="#903018">AUDIT LOG</text>' +
        '<rect x="8" y="18" width="58" height="4" rx="2" fill="#E4DCD3"/><rect x="8" y="26" width="46" height="4" rx="2" fill="#E4DCD3"/>' +
        '<rect x="8" y="34" width="52" height="4" rx="2" fill="#E4DCD3"/><rect data-k="logline" class="vx-l" x="8" y="42" width="62" height="4" rx="2" fill="#EB854A"/></g>';
      return K.floor(-130, -130, 260, 260, 26, { k: 'floor' }) +
        K.route([[35, -5, 1], [62, -5, 1], [62, -118, 1]], { k: 'wire', stroke: '#D9B8A3', w: 2.2, dash: '.025 .02' }) +
        K.monitor(20, -150, 0, 100, 66, screen, { k: 'mon' }) +
        K.g(K.shadow(0, 0, 0, 70, 26) + K.box(-35, -35, 0, 70, 70, 22, 'rust') + K.box(-25, -25, 22, 50, 50, 10, 'coral', { inner: circuit }), { k: 'core' }) +
        '<ellipse data-k="halo" cx="0" cy="-46" rx="70" ry="38" fill="url(#vx-halo)" opacity=".3"/>' +
        K.box(-20, -25, 38, 40, 50, 2, 'cream', { k: 'doc', inner: paper }) +
        K.cube(35, -5, 6, 11, 'coral', { k: 'pkt' }) +
        K.box(90, 100, 0, 80, 6, 52, 'cream', { k: 'log', inner: log }) +
        K.chip(-150, -118, 'CLASS ✓', { k: 'tag0' }) + K.chip(-62, -150, 'APPETITE ✓', { k: 'tag1' }) + K.chip(30, -122, 'EXPLAINED ✓', { k: 'tag2' }) +
        K.g(K.g('<circle r="17" fill="rgba(54,116,103,.82)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><path d="M-7 0l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', { k: 'ok' }), { transform: 'translate(196 -150)' });
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      h.enter(k.core, h.life(t, 0.1, 1e9), { dy: -30 });
      h.enter(k.mon, h.life(t, 0.35, 1e9), { dy: -24, y: h.wave(t, 6, 2) });
      h.enter(k.log, h.life(t, 0.55, 1e9), { dy: -20 });
      h.op(k.wire, S(t, 0.8, 1.3)); h.flow(k.wire, t, 0.08);
      var lt = h.loopT(t, 1.4, 8);
      if (lt < 0) { ['doc', 'pkt', 'tag0', 'tag1', 'tag2', 'ok', 'logline'].forEach(function (n) { h.op(k[n], 0); }); h.draw(k.arc, 0); return; }
      // submission slides in along the x axis, then sinks into the core
      var inP = S(lt, 0, 1.3, E.inOut), sink = S(lt, 1.3, 1.8, E.in), d = h.iso(-170 * (1 - inP), 0, 0);
      h.set(k.doc, { x: d[0], y: d[1] + 12 * sink, s: 1 - 0.15 * sink, o: S(lt, 0, 0.3) * (1 - S(lt, 1.5, 1.85)) });
      h.set(k.scan, { x: 46 * S(lt, 1.6, 2.6, E.inOut), o: 0.9 * h.bump(lt, 1.6, 2.7) });
      h.op(k.halo, 0.3 + 0.6 * h.bump(lt, 1.5, 3) + h.wave(t, 3, 0.06));
      for (var i = 0; i < 3; i++) h.enter(k['tag' + i], h.life(lt, 2.1 + i * 0.22, 6.5 + i * 0.06), { dy: -12, s0: 0.7 });
      // packet travels to the underwriter's screen
      var pp = S(lt, 3, 4, E.inOut), pq = h.along(k.wire, pp), p0 = h.along(k.wire, 0);
      h.set(k.pkt, { x: pq[0] - p0[0], y: pq[1] - p0[1] - 4, o: h.bump(lt, 2.9, 4.15) * 1.4 });
      var g = 0.72 * S(lt, 3.8, 4.9) * (1 - S(lt, 7, 7.6, E.inOut));
      h.draw(k.arc, g);
      h.set(k.needle, { r: -90 + 180 * g });
      // underwriter approves (click press), the decision lands in the audit log
      var ok = h.life(lt, 4.9, 6.7);
      h.enter(k.ok, ok, { dy: -10, s0: 0.4 });
      if (lt > 5.3 && lt < 5.5) h.set(k.ok, { s: 1 - 0.04 * h.bump(lt, 5.3, 5.5), o: 1 });
      h.set(k.logline, { sx: S(lt, 5.4, 6.2), o: 1 - S(lt, 7.2, 7.6) });
    }
  });

  // ---------- 02 · Data Intelligence ----------
  // Policy, claims, exposure and third-party data stream into one governed view; lineage traces back.
  var SRC = [['POLICY', 'coral', -125], ['CLAIMS', 'teal', -65], ['EXPOSURE', 'steel', -5], ['3RD PARTY', 'ochre', 55]];
  V.define('data', {
    vb: [-250, -195, 500, 330], intro: 1.6, still: 5,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      SRC.forEach(function (s, i) {
        out += K.route([[-110, s[2], 1], [-45, s[2], 1], [-45, -5, 1], [-12, -5, 1]], { k: 'pipe' + i, cls: 'vx-draw', stroke: '#E1C7B5', w: 3 });
      });
      out += K.route([[70, -110, 1], [70, -5, 1], [-12, -5, 1], [-45, -5, 1], [-45, -65, 1], [-110, -65, 1]], { k: 'trace', cls: 'vx-draw', stroke: C.coral, w: 4 });
      out += K.route([[38, -5, 1], [70, -5, 1], [70, -110, 1]], { k: 'out', cls: 'vx-draw', stroke: '#E1C7B5', w: 3 });
      var bars = '';
      [18, 30, 22, 38].forEach(function (hh, i) { bars += '<rect data-k="bar' + i + '" x="' + (12 + i * 16) + '" y="' + (56 - hh) + '" width="10" height="' + hh + '" rx="2" fill="' + ['#EB854A', '#367467', '#44768C', '#B97621'][i] + '" style="transform-origin:center bottom"/>'; });
      var dash = '<text x="8" y="13" class="vx-m" font-size="8" fill="#903018">1 VIEW · PORTFOLIO</text>' + bars +
        '<path data-k="spark" class="vx-draw" pathLength="1" d="M76 46L86 34 94 38 104 22" fill="none" stroke="#903018" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      out += K.monitor(12, -152, 0, 120, 74, dash, { k: 'mon' });
      out += K.g(K.shadow(13, -5, 0, 48, 18) + K.box(-12, -30, 0, 50, 50, 20, 'rust') + K.box(-4, -22, 20, 34, 34, 8, 'coral'), { k: 'hub' });
      SRC.slice().reverse().forEach(function (s, j) {
        var i = SRC.length - 1 - j, q = K.iso(-125, s[2], 0);
        out += K.g(K.shadow(-125, s[2], 0, 30, 10) + K.cyl(-125, s[2], 0, 17, 44, s[1], { rings: [0.33, 0.66] }) +
          '<text transform="' + K.faceT(-102, s[2] + 9, 0) + '" x="0" y="8" class="vx-m" font-size="10" fill="#903018">' + s[0] + '</text>', { k: 'src' + i });
      });
      SRC.forEach(function (s, i) { out += K.cube(-110, s[2], 4, 9, s[1], { k: 'pk' + i }); });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      for (var i = 0; i < 4; i++) {
        h.enter(k['src' + i], h.life(t, 0.1 + i * 0.08, 1e9), { dy: -26, y: h.wave(t, 5, 1.5, i * 0.25) });
        h.draw(k['pipe' + i], S(t, 0.7 + i * 0.08, 1.4 + i * 0.08, E.inOut));
      }
      h.enter(k.hub, h.life(t, 0.45, 1e9), { dy: -24 });
      h.enter(k.mon, h.life(t, 0.6, 1e9), { dy: -24, y: h.wave(t, 6, 2) });
      h.draw(k.out, S(t, 1.2, 1.6));
      // live bars: grow in, then keep breathing (real-time feeds)
      for (var b = 0; b < 4; b++) h.set(k['bar' + b], { sy: S(t, 1.2 + b * 0.08, 1.8 + b * 0.08, E.back) * (1 + h.wave(t, 2.6, 0.12, b * 0.3)) });
      h.draw(k.spark, S(t, 1.6, 2.4, E.inOut));
      if (t < 1.6) { for (var j = 0; j < 4; j++) h.op(k['pk' + j], 0); h.draw(k.trace, 0); return; }
      // packets stream continuously, staggered per source
      for (var p = 0; p < 4; p++) {
        var u = ((t - 1.6) / 2.4 + p * 0.25) % 1, pt = h.along(k['pipe' + p], E.inOut(u)), o0 = h.along(k['pipe' + p], 0);
        h.set(k['pk' + p], { x: pt[0] - o0[0], y: pt[1] - o0[1] - 4, o: Math.min(1, u * 8, (1 - u) * 8) });
      }
      // lineage: trace a number on the dashboard back to its source (claims)
      var lt = h.loopT(t, 1.6, 7);
      h.draw(k.trace, S(lt, 3.4, 4.6, E.inOut));
      h.op(k.trace, 1 - S(lt, 5.6, 6.2));
      h.enter(k.src1, { p: 1, o: 1, x: 0 }, { y: h.wave(t, 5, 1.5, 0.25) - 6 * h.bump(lt, 4.5, 5.3) });
    }
  });

  // ---------- 03 · Insurance Product Technology ----------
  // Rating, rules and configuration layers stack; a product is assembled, rated, bound and shipped to every channel.
  var CH = [[88, -122], [118, -56], [148, 10]];
  V.define('product', {
    vb: [-250, -225, 500, 330], intro: 1.4, still: 4.6,
    build: function (K) {
      var out = K.floor(-130, -130, 260, 260, 26, { k: 'floor' });
      CH.forEach(function (c, i) {
        var scr = '<rect x="10" y="9" width="22" height="14" rx="3" fill="#EB854A" opacity=".85"/><rect x="10" y="27" width="28" height="3" rx="1.5" fill="#E4DCD3"/>' +
          '<g data-k="live' + i + '" opacity="0"><rect x="30" y="7" width="22" height="11" rx="5.5" fill="#367467"/><text x="41" y="15" text-anchor="middle" class="vx-m" font-size="6.5" fill="#fff">LIVE</text></g>';
        out += K.monitor(c[0], c[1], 0, 62, 44, scr, { k: 'ch' + i });
      });
      out += K.shadow(0, 0, 0, 92, 34);
      [['RATING ENGINE', 'rust'], ['RULES', 'coral'], ['PRODUCT CONFIG', 'ochre']].forEach(function (L, i) {
        var z = i * 20;
        out += K.box(-60, -60, z, 120, 120, 17, L[1], { k: 'layer' + i, inner: '<text transform="' + K.faceR(60, 60, z + 17) + '" x="10" y="12" class="vx-m" font-size="9.5" fill="#fff">' + L[0] + '</text>' });
      });
      out += K.box(-26, -26, 62, 52, 52, 40, 'cream', { k: 'prod', inner: '<g transform="' + K.faceL(-26, 26, 102) + '"><rect x="0" y="16" width="52" height="8" fill="#EB854A"/></g><g transform="' + K.faceR(26, 26, 102) + '"><rect x="0" y="16" width="52" height="8" fill="#CC6830"/></g>' });
      for (var i = 0; i < 3; i++) out += K.g('<rect x="-13" y="-9" width="26" height="18" rx="4" fill="rgba(255,255,255,.72)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><rect x="-8" y="-4" width="10" height="3" rx="1.5" fill="#EB854A"/><rect x="-8" y="2" width="16" height="2.5" rx="1" fill="#E4DCD3"/>', { k: 'card' + i });
      out += K.chip(-170, -190, 'QUOTE', { k: 'st0' }) + K.chip(-98, -190, 'RATE', { k: 'st1' }) + K.chip(-28, -190, 'BIND', { k: 'st2' });
      out += '<g data-k="arrows" stroke="#D9B8A3" stroke-width="1.5" fill="none"><path d="M-137 -190h12m-3-3 3 3-3 3"/><path d="M-69 -190h12m-3-3 3 3-3 3"/></g>';
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      for (var i = 0; i < 3; i++) {
        h.enter(k['layer' + i], h.life(t, 0.15 + i * 0.22, 1e9), { dy: -50, s0: 0.9 });
        h.enter(k['ch' + i], h.life(t, 0.5 + i * 0.1, 1e9), { dy: -20, y: h.wave(t, 6, 1.6, i * 0.3) });
      }
      h.op(k.arrows, S(t, 1, 1.4));
      var lt = h.loopT(t, 1.4, 8);
      if (lt < 0) { ['prod', 'card0', 'card1', 'card2', 'st0', 'st1', 'st2', 'live0', 'live1', 'live2'].forEach(function (n) { h.op(k[n], 0); }); return; }
      // product drops onto the stack, lifts off once bound
      var P = h.life(lt, 0, 2.6, 0.6, 0.4);
      h.enter(k.prod, P, { dy: -60, s0: 0.85, y: -24 * S(lt, 2.2, 2.6, E.in) });
      // quote → rate → bind; the matching layer pulses
      for (var s = 0; s < 3; s++) {
        var on = S(lt, 0.9 + s * 0.5, 1.2 + s * 0.5, E.back);
        h.set(k['st' + s], { s: 0.85 + 0.15 * on, o: (0.35 + 0.65 * on) * (1 - S(lt, 7, 7.4)) });
        k['st' + s].querySelector('rect').setAttribute('fill', on > 0.5 ? '#FBE7DB' : '#fff');
        var L = h.bump(lt, 0.9 + s * 0.5, 1.5 + s * 0.5);
        h.enter(k['layer' + (2 - s)], { p: 1, o: 1, x: 0 }, { y: -4 * L });
      }
      // product splits into channel cards that arc onto each screen
      var a = h.iso(0, 0, 110);
      for (var c = 0; c < 3; c++) {
        var b = h.iso(CH[c][0] + 20, CH[c][1] + 5, 58), u = S(lt, 2.5 + c * 0.08, 3.5 + c * 0.08, E.inOut);
        var mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 70;
        var x = (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], y = (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1];
        h.set(k['card' + c], { x: x, y: y, s: 1 - 0.4 * u, o: h.bump(lt, 2.45, 3.75) * 2 });
        var lv = h.life(lt, 3.55 + c * 0.12, 6.9);
        h.op(k['live' + c], lv.o);
      }
    }
  });
})();
