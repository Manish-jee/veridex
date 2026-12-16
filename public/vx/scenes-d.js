/* Page scenes: Industries (phases, ecosystem), Contact (next steps) */
(function () {
  'use strict';
  var V = window.VXM; if (!V) return;
  var C = V.K.C;
  function qbez(a, m, b, u) { return [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * m[1] + u * u * b[1]]; }

  // ---------- Industries · phased transformation that shows value at every stage ----------
  var STEPS = ['UNDERSTAND', 'CONNECT', 'MODERNIZE', 'INTELLIGENTIZE', 'TRANSFORM'];
  function stepPos(i) { return { x: -224 + i * 112, y: 62 - i * 16, h: 16 + i * 16 }; }
  var LAND = [0.5, 1.5, 2.35, 3.2, 4.05];
  V.define('phases', {
    vb: [-300, -178, 600, 300], intro: 1, still: 5.5,
    build: function (K) {
      var out = '', line = '';
      STEPS.forEach(function (name, i) {
        var p = stepPos(i);
        out += K.g(K.g(K.shadow(0, 0, 0, 44, 14) + K.box(-26, -26, 0, 52, 52, p.h, 'cream') + K.box(-26, -26, 0, 52, 52, p.h, i === 4 ? 'rust' : 'coral', { k: 'lit' + i }) +
          '<text x="0" y="50" text-anchor="middle" class="vx-m" font-size="10" fill="#3F1D0D">' + name + '</text>', { k: 's' + i }), { transform: 'translate(' + p.x + ' ' + p.y + ')' });
        line += (i ? 'L' : 'M') + p.x + ' ' + (p.y - p.h - 46);
      });
      out += '<path data-k="value" class="vx-draw" pathLength="1" d="' + line + '" fill="none" stroke="#B97621" stroke-width="2.5" stroke-dasharray="1" stroke-linecap="round"/>';
      STEPS.forEach(function (n, i) {
        var p = stepPos(i);
        out += K.g(K.g('<path d="M0 -11L9 0 0 11-9 0Z" fill="#B97621" fill-opacity=".78" stroke="#fff" stroke-width="1.2" filter="url(#vx-glow)"/><path d="M0 -11L9 0H-9Z" fill="#fff" opacity=".45"/>', { k: 'gem' + i }), { transform: 'translate(' + p.x + ' ' + (p.y - p.h - 46) + ')' });
      });
      out += K.g('<ellipse cx="0" cy="12" rx="12" ry="5" fill="#3F1D0D" opacity=".15"/><circle cx="0" cy="0" r="11" fill="#EB854A" fill-opacity=".85" stroke="#fff" stroke-width="1.4" filter="url(#vx-glow)"/><circle cx="-3.5" cy="-3.5" r="4" fill="#fff" opacity=".55"/>', { k: 'dot', 'class': 'vx-o' });
      out += '<text data-k="vlabel" x="236" y="-150" text-anchor="end" class="vx-m" font-size="10" fill="#B97621">VALUE AT EVERY STAGE</text>';
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      for (var i = 0; i < 5; i++) h.enter(k['s' + i], h.life(t, i * 0.1, 1e9), { dy: -26, s0: 0.85 });
      var lt = h.loopT(t, 1, 7.5), end = lt < 0 ? 0 : S(lt, 6.3, 6.8, E.in);
      // the marker hops step to step on an arc, landing with a small squash
      var at = 0, u = 0;
      for (var j = 1; j < 5; j++) if (lt >= LAND[j] - 0.6) { at = j - 1; u = S(lt, LAND[j] - 0.6, LAND[j], E.inOut); }
      var a = stepPos(at), b = stepPos(Math.min(4, at + 1));
      var A = [a.x, a.y - a.h - 12], B = [b.x, b.y - b.h - 12], q = qbez(A, [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 60], B, u);
      var squash = 0;
      for (var s = 0; s < 5; s++) squash = Math.max(squash, h.bump(lt, LAND[s], LAND[s] + 0.25));
      h.set(k.dot, { x: q[0], y: q[1], sx: 1 + 0.15 * squash, sy: 1 - 0.15 * squash, o: lt < 0 ? 0 : S(lt, 0.2, 0.5) * (1 - end) });
      for (var g = 0; g < 5; g++) {
        var L = lt < 0 ? { p: 0, o: 0, x: 0 } : h.life(lt, LAND[g], 6.3 + g * 0.04, 0.5, 0.3);
        h.enter(k['gem' + g], L, { dy: -14, s0: 0.3, y: h.wave(t, 3, 2, g * 0.2) });
        h.op(k['lit' + g], lt < 0 ? 0 : S(lt, LAND[g] - 0.05, LAND[g] + 0.2) * (1 - end));
      }
      h.draw(k.value, lt < 0 ? 0 : S(lt, LAND[0], LAND[4], E.inOut) * (1 - end));
      h.op(k.vlabel, lt < 0 ? 0 : S(lt, 1, 1.4) * (1 - end));
    }
  });

  // ---------- Industries · one team, five kinds of insurance organization ----------
  var LINKS = [
    [[-125, 48, 1], [-125, -62, 1]],             // brokers → MGAs & MGUs
    [[-99, -88, 1], [0, -88, 1], [0, -36, 1]],    // MGAs → carriers
    [[36, -60, 1], [68, -60, 1], [68, -104, 1]],  // carriers → underwriting
    [[87, 40, 1], [87, 0, 1], [36, 0, 1]]         // tech teams → carriers
  ];
  V.define('ecosystem', {
    vb: [-265, -215, 530, 345], intro: 1.4, still: 6,
    build: function (K) {
      var out = K.floor(-150, -150, 290, 270, 29, { k: 'floor' });
      out += '<ellipse data-k="ring" cx="0" cy="-22" rx="232" ry="128" pathLength="1" class="vx-draw" fill="none" stroke="#EB854A" stroke-width="2.5"/>';
      LINKS.forEach(function (L, i) { out += K.route(L, { k: 'ln' + i, stroke: '#D9B8A3', w: 2.4, dash: '.04 .03' }); });
      function windows(w, h, cols, rows) {
        var s = '';
        for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += '<rect x="' + (6 + c * (w - 12) / cols) + '" y="' + (8 + r * (h - 14) / rows) + '" width="' + ((w - 12) / cols - 4) + '" height="' + ((h - 14) / rows - 5) + '" rx="1.5" fill="rgba(68,118,140,.28)"/>';
        return s;
      }
      // back to front: underwriting, MGAs, carriers, tech teams, brokers
      out += K.g(K.shadow(68, -128, 0, 44, 14) + K.box(40, -150, 0, 56, 44, 40, 'stone', { inner: '<g transform="' + K.faceL(40, -106, 40) + '">' + [8, 20, 32, 44].map(function (x) { return '<rect x="' + x + '" y="6" width="5" height="34" fill="#FFFFFF" opacity=".8"/>'; }).join('') + '</g>' }) + K.box(36, -154, 40, 64, 52, 8, 'ochre'), { k: 'b0' });
      out += K.g(K.shadow(-122, -87, 0, 38, 12) + K.box(-145, -110, 0, 46, 46, 46, 'cream', { inner: '<g transform="' + K.faceL(-145, -64, 46) + '">' + windows(46, 46, 3, 3) + '</g><g transform="' + K.faceR(-99, -64, 46) + '">' + windows(46, 46, 3, 3) + '</g>' }) + K.box(-147, -112, 46, 50, 50, 6, 'coral'), { k: 'b1' });
      out += K.g(K.shadow(0, 0, 0, 60, 22) + K.box(-36, -36, 0, 72, 72, 76, 'cream', { inner: '<g transform="' + K.faceL(-36, 36, 76) + '">' + windows(72, 76, 4, 5) + '</g><g transform="' + K.faceR(36, 36, 76) + '">' + windows(72, 76, 4, 5) + '</g>' }) + K.box(-40, -40, 76, 80, 80, 9, 'rust'), { k: 'b2' });
      out += K.g(K.shadow(87, 57, 0, 30, 10) + K.server(70, 40, 0, 34, 34, 54, 3, 'cream', { led: C.teal }), { k: 'b3' });
      out += K.g(K.shadow(-125, 70, 0, 40, 13) + K.box(-150, 50, 0, 50, 40, 34, 'cream', { inner: '<g transform="' + K.faceL(-150, 90, 34) + '"><rect x="8" y="14" width="14" height="20" fill="rgba(68,118,140,.3)"/><rect x="28" y="12" width="16" height="12" rx="1.5" fill="rgba(68,118,140,.28)"/></g>' }) + K.box(-152, 88, 24, 54, 10, 4, 'teal'), { k: 'b4' });
      LINKS.forEach(function (L, i) { out += K.cube(L[0][0], L[0][1], 3, 9, ['teal', 'coral', 'ochre', 'steel'][i], { k: 'pk' + i }); });
      [['UNDERWRITING', 68, -128, 58], ['MGAs &amp; MGUs', -122, -87, 62], ['CARRIERS', 0, 0, 96], ['TECH TEAMS', 87, 57, 66], ['BROKERS', -125, 70, 48]].forEach(function (c, i) {
        var q = K.iso(c[1], c[2], c[3] + 22);
        out += K.chip(q[0], q[1], c[0], { k: 'c' + i, w: c[0].replace('&amp;', '&').length * 6.6 + 22 });
      });
      out += K.chip(0, 106, 'VERIDEX · ONE TEAM', { k: 'team', fill: 'rgba(144,48,24,.86)', color: '#fff', stroke: '#fff' });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      h.op(k.floor, S(t, 0, 0.6));
      var lt = h.loopT(t, 1.4, 9), lift = {};
      // one team: each building lifts as the ring reaches it
      [4, 1, 0, 3, 2].forEach(function (b, n) { lift[b] = lt < 0 ? 0 : h.bump(lt, 4 + n * 0.22, 4.6 + n * 0.22); });
      [2, 1, 0, 4, 3].forEach(function (b, n) { h.enter(k['b' + b], h.life(t, 0.1 + n * 0.09, 1e9), { dy: -26, y: -8 * lift[b] }); });
      for (var c = 0; c < 5; c++) h.enter(k['c' + c], h.life(t, 0.7 + c * 0.07, 1e9), { dy: -8, s0: 0.7, y: h.wave(t, 5, 1.5, c * 0.2) });
      for (var i = 0; i < 4; i++) {
        h.op(k['ln' + i], S(t, 0.9, 1.4)); h.flow(k['ln' + i], t, 0.06);
        var u = ((t - 1.4) / 2.2 + [0, 0.45, 0.2, 0.7][i]) % 1, p = h.along(k['ln' + i], E.inOut(u)), p0 = h.along(k['ln' + i], 0);
        h.set(k['pk' + i], { x: p[0] - p0[0], y: p[1] - p0[1] - 4, o: t < 1.4 ? 0 : Math.min(1, u * 8, (1 - u) * 8) });
      }
      // a ring closes around every kind of organization
      var ring = lt < 0 ? 0 : S(lt, 3.8, 5.2, E.inOut) * (1 - S(lt, 7.8, 8.3, E.in));
      h.draw(k.ring, ring);
      h.op(k.ring, ring > 0 ? 1 : 0);
      if (lt >= 0) h.enter(k.team, h.life(lt, 5, 7.9, 0.5, 0.3), { dy: 10, s0: 0.7 });
      else h.op(k.team, 0);
    }
  });

  // ---------- Contact · what happens next ----------
  var ST = [-200, 0, 200];
  V.define('next', {
    vb: [-300, -125, 600, 215], intro: 0.8, still: 6,
    build: function (K) {
      var out = '<path d="M-200 66H200" stroke="#EEDCC9" stroke-width="2" stroke-dasharray="5 6"/>';
      // 1 · read the note
      var scr = [0, 1, 2, 3].map(function (i) { return '<rect data-k="rd' + i + '" class="vx-l" x="8" y="' + (8 + i * 8) + '" width="' + [40, 30, 36, 22][i] + '" height="4" rx="2" fill="#E4DCD3"/>'; }).join('');
      out += K.g(K.g(K.box(-34, -34, 0, 68, 68, 10, 'cream') + K.monitor(-30, -14, 10, 62, 44, scr, {}), { k: 'st0' }), { transform: 'translate(-200 20)' });
      // 2 · talk it through
      out += K.g(K.g(K.box(-34, -34, 0, 68, 68, 10, 'cream') + K.cyl(-12, 6, 10, 7, 14, 'steel') + '<circle cx="-15.6" cy="-24" r="7" fill="#8DB3C4"/>' + K.cyl(14, -14, 10, 7, 14, 'coral') + '<circle cx="24" cy="-24" r="7" fill="#F8BC97"/>', { k: 'st1' }), { transform: 'translate(0 20)' });
      [['b0', -40, -62, 'rgba(235,133,74,.82)', '#fff'], ['b1', 40, -76, 'rgba(255,255,255,.66)', '#903018'], ['b2', -36, -94, 'rgba(235,133,74,.82)', '#fff']].forEach(function (b) {
        out += K.g(K.g('<rect x="-26" y="-14" width="52" height="28" rx="12" fill="' + b[3] + '" stroke="#fff" stroke-width="1.3" filter="url(#vx-drop)"/><path d="M' + (b[1] < 0 ? '8 12 L16 22 L18 12' : '-8 12 L-16 22 L-18 12') + 'Z" fill="' + b[3] + '"/>' +
          '<circle cx="-9" cy="0" r="3" fill="' + b[4] + '"/><circle cx="0" cy="0" r="3" fill="' + b[4] + '"/><circle cx="9" cy="0" r="3" fill="' + b[4] + '"/>', { k: b[0] }), { transform: 'translate(' + b[1] + ' ' + (b[2] + 20) + ')' });
      });
      // 3 · recommend an approach
      out += K.g(K.g(K.box(-34, -34, 0, 68, 68, 10, 'cream'), { k: 'st2' }), { transform: 'translate(200 20)' });
      out += K.g(K.g('<rect x="-26" y="-34" width="52" height="66" rx="6" fill="rgba(255,255,255,.66)" stroke="#fff" stroke-width="1.4" filter="url(#vx-drop)"/><rect x="-18" y="-24" width="26" height="5" rx="2.5" fill="#EB854A"/>' +
        '<rect x="-18" y="-12" width="36" height="3.5" rx="1.75" fill="#E4DCD3"/><rect x="-18" y="-4" width="30" height="3.5" rx="1.75" fill="#E4DCD3"/><rect x="-18" y="4" width="34" height="3.5" rx="1.75" fill="#E4DCD3"/><rect x="-18" y="12" width="22" height="3.5" rx="1.75" fill="#E4DCD3"/>', { k: 'doc' }), { transform: 'translate(200 -36)' });
      out += K.g(K.g('<circle r="13" fill="rgba(54,116,103,.82)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><path d="M-5.5 0l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>', { k: 'ok' }), { transform: 'translate(226 -70)' });
      // envelope + travelling dot
      out += K.g('<rect x="-16" y="-11" width="32" height="22" rx="3" fill="rgba(255,255,255,.75)" stroke="#fff" stroke-width="1.4" filter="url(#vx-drop)"/><path d="M-16 -9L0 3 16 -9" fill="none" stroke="#EB854A" stroke-width="1.6"/>', { k: 'env' });
      out += '<circle data-k="dot" cx="0" cy="0" r="6" fill="#EB854A"/>';
      ST.forEach(function (x, i) {
        out += K.g(K.g('<circle r="13" fill="url(#vx-heat)" stroke="#fff" stroke-width="1.5" filter="url(#vx-drop)"/><text x="0" y="4.5" text-anchor="middle" class="vx-t" font-size="13" fill="#fff">' + (i + 1) + '</text>', { k: 'n' + i }), { transform: 'translate(' + x + ' 66)' });
      });
      return out;
    },
    frame: function (t, k, h) {
      var S = h.seg, E = h.E;
      for (var i = 0; i < 3; i++) {
        h.enter(k['st' + i], h.life(t, i * 0.12, 1e9), { dy: -20, y: h.wave(t, 6, 1.5, i * 0.3) });
        h.enter(k['n' + i], h.life(t, 0.3 + i * 0.12, 1e9), { dy: 8 });
      }
      var lt = h.loopT(t, 0.8, 7.5), end = lt < 0 ? 0 : S(lt, 6.5, 7, E.in);
      if (lt < 0) { ['env', 'dot', 'b0', 'b1', 'b2', 'doc', 'ok'].forEach(function (n) { h.op(k[n], 0); }); return; }
      // 1: the note flies in and is read line by line
      var e = S(lt, 0, 0.9, E.inOut), q = qbez([-300, -90], [-260, -130], [-208, -40], e);
      h.set(k.env, { x: q[0], y: q[1], s: 1 - 0.45 * e, r: -12 * (1 - e), o: S(lt, 0, 0.15) * (1 - S(lt, 0.85, 1)) });
      for (var r = 0; r < 4; r++) { var rl = S(lt, 1 + r * 0.22, 1.3 + r * 0.22); k['rd' + r].setAttribute('fill', rl > 0.5 && lt < 6.5 ? '#EB854A' : '#E4DCD3'); }
      // the conversation moves along the line to each next step
      var d1 = S(lt, 2, 2.8, E.inOut), d2 = S(lt, 4.2, 5, E.inOut);
      var dx = lt < 4.2 ? h.lerp(-200, 0, d1) : h.lerp(0, 200, d2);
      h.set(k.dot, { x: dx, y: 66, o: (h.bump(lt, 1.95, 2.85) + h.bump(lt, 4.15, 5.05)) * 1.6 });
      for (var n = 0; n < 3; n++) h.set(k['n' + n], { s: 1 + 0.18 * h.bump(lt, [0.8, 2.75, 4.95][n], [1.3, 3.25, 5.45][n]), o: 1 });
      // 2: three turns of conversation
      ['b0', 'b1', 'b2'].forEach(function (b, j) { h.enter(k[b], h.life(lt, 2.9 + j * 0.45, 6.4 + j * 0.05, 0.45, 0.25), { dy: 10, s0: 0.5 }); });
      // 3: the recommendation rises, approved
      h.enter(k.doc, h.life(lt, 5, 6.5, 0.6, 0.3), { dy: 30, s0: 0.8 });
      h.enter(k.ok, h.life(lt, 5.5, 6.5, 0.45, 0.3), { dy: -6, s0: 0.3 });
    }
  });
})();
