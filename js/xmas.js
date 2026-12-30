/* ==========================================================================
   Avanzo Designs — Christmas layer (home page)
   falling snow · string lights · snow village along the bottom of the hero
   To remove after the season: delete the xmas.css and xmas.js lines, the
   .xmas__pill and the .xmas__village elements in index.html.
   ========================================================================== */
(function () {
  "use strict";

  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LIGHTS = ["#ffd166", "#ff6fae", "#7fe3ff", "#b88cff"];
  var TOP = 80, VH = 520, GROUND = 600; // scene height in drawing units

  /* ---------------- SVG helpers ---------------- */
  function at(x, y, s, inner, id) {
    return '<g' + (id ? ' data-x="' + id + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function rect(x, y, w, h, fill, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function circle(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function oval(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function line(d, colour, w, extra) { return path(d, "none", 'stroke="' + colour + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '')); }
  function url(id) { return "url(#xm-" + id + ")"; }
  function shadow(rx) { return oval(8, 0, rx, rx * 0.16, url("shade")); }
  function twinkle(i) { return 'class="xm-twinkle" style="animation-delay:-' + ((i * 0.53) % 2.2).toFixed(2) + 's"'; }
  function bulb(x, y, r, i) { return '<g ' + twinkle(i) + '>' + circle(x, y, r * 3, url("b" + i % 4)) + circle(x, y, r, LIGHTS[i % 4]) + circle(x - r * 0.3, y - r * 0.3, r * 0.35, "#fff") + '</g>'; }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

  function defs() {
    function lin(id, a, b, horizontal) {
      return '<linearGradient id="xm-' + id + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
    }
    function rad(id, colour, opacity, mid) {
      return '<radialGradient id="xm-' + id + '"><stop offset="0" stop-color="' + colour + '" stop-opacity="' + opacity + '"/>' +
        '<stop offset="' + (mid || 0.45) + '" stop-color="' + colour + '" stop-opacity="' + opacity * 0.4 + '"/><stop offset="1" stop-color="' + colour + '" stop-opacity="0"/></radialGradient>';
    }
    var d = '<defs>' + lin("peak", "#aab6e4", "#dde4fb") + lin("far", "#dce5fb", "#c9d6f5") + lin("near", "#ffffff", "#dbe4fb") + lin("front", "#ffffff", "#eef2ff") +
      lin("needle", "#3c9b82", "#14533f") + lin("needleFar", "#8cc0c2", "#5f95a6") + lin("trunk", "#96705a", "#5d4033", true) +
      lin("glass", "#fff1b8", "#ffab4a") + lin("red", "#ea5a70", "#9e2340") + lin("gold", "#ffe9a0", "#d89424") +
      '<radialGradient id="xm-ball" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff"/><stop offset="0.6" stop-color="#eef2ff"/><stop offset="1" stop-color="#b4c1ea"/></radialGradient>' +
      rad("shade", "#5563a8", 0.42, 0.6) + rad("warm", "#ffc25c", 0.6) + rad("sun", "#ffd98a", 0.85) + rad("puff", "#ffffff", 0.95, 0.6);
    LIGHTS.forEach(function (c, i) { d += rad("b" + i, c, 0.75); });
    return d + '</defs>';
  }

  /* ---------------- Scenery (each drawn standing on 0,0) ---------------- */
  function pine(x, y, s, far, seed, id) {
    var r = seeded(seed || 7), out = far ? '' : shadow(46) + rect(-6, -20, 12, 22, url("trunk"));
    for (var t = 0; t < 5; t++) {
      var half = 46 - t * 7.5, base = -14 - t * 20, apex = base - 34;
      var d = "M0 " + apex + " Q" + half * 0.35 + " " + (base - 14) + " " + half + " " + base;
      var n = 6;
      for (var k = 1; k <= n; k++) d += " L" + (half - (2 * half * (k - 0.5)) / n).toFixed(1) + " " + (base - 7 - r() * 4).toFixed(1) + " L" + (half - (2 * half * k) / n).toFixed(1) + " " + (base + (k < n ? r() * 5 : 0)).toFixed(1);
      d += " Q" + -half * 0.35 + " " + (base - 14) + " 0 " + apex + "Z";
      out += path(d, url(far ? "needleFar" : "needle"));
      // snow lying on the bough
      out += path("M0 " + apex + " Q" + half * 0.3 + " " + (base - 17) + " " + half * 0.8 + " " + (base - 4) + " Q" + half * 0.45 + " " + (base - 11) + " " + half * 0.2 + " " + (base - 13) +
        " Q" + -half * 0.1 + " " + (base - 7) + " " + -half * 0.35 + " " + (base - 14) + " Q" + -half * 0.6 + " " + (base - 6) + " " + -half * 0.82 + " " + (base - 4) + " Q" + -half * 0.3 + " " + (base - 17) + " 0 " + apex + "Z", "#fff", 'opacity="' + (far ? 0.75 : 0.95) + '"');
    }
    return at(x, y, s, id ? '<g data-x="' + id + '">' + out + '</g>' : out);
  }

  function house(x, y, s, wall, roof, seed) {
    var out = oval(0, 4, 120, 20, url("shade")) + oval(0, -20, 130, 80, url("warm"), 'opacity="0.55"') +
      rect(28, -138, 17, 50, "#8a4b5c") + rect(37, -138, 8, 50, "#000", 0, 'opacity="0.18"') + rect(24, -143, 25, 8, "#fff", 4) +
      rect(-58, -76, 116, 76, wall) + rect(-58, -76, 116, 14, "#000", 0, 'opacity="0.2"') + rect(22, -76, 36, 76, "#000", 0, 'opacity="0.12"');
    for (var p = -64; p < -4; p += 12) out += line("M-57 " + p + " H57", "#000", 1, 'opacity="0.13"');
    out += path("M-74 -68 L0 -126 L74 -68 Z", roof) + path("M0 -126 L74 -68 H0 Z", "#000", 'opacity="0.18"') +
      path("M-82 -66 Q-40 -102 0 -136 Q42 -102 82 -66 Q74 -58 66 -66 Q56 -66 48 -82 Q40 -84 34 -94 Q20 -102 0 -117 Q-18 -100 -32 -94 Q-38 -82 -50 -80 Q-58 -66 -68 -67 Q-76 -58 -82 -66Z", "#fff");
    [-60, -44, -30, 30, 46, 62].forEach(function (ix, i) {
      var iy = -68 - (68 - Math.abs(ix)) * 0.62;
      out += path("M" + (ix - 2.5) + " " + (iy + 6) + " L" + ix + " " + (iy + 16 + (i % 3) * 4) + " L" + (ix + 2.5) + " " + (iy + 6) + "Z", "#e4ecff");
    });
    out += rect(-15, -42, 30, 42, "#3a2350", 3) + circle(8, -20, 2.4, "#ffd166") +
      circle(0, -28, 8, "none", 'stroke="#2f8f7a" stroke-width="4"') + circle(0, -21, 2.6, "#e0529c");
    [-46, 22].forEach(function (wx) {
      out += oval(wx + 12, -41, 34, 30, url("warm")) + rect(wx - 2, -56, 28, 29, "#4a2b3d", 3) + rect(wx + 1, -53, 22, 23, url("glass"), 2) +
        line("M" + (wx + 12) + " -53 V-30 M" + (wx + 1) + " -42 H" + (wx + 23), "#7a4a32", 2) + rect(wx - 5, -30, 34, 7, "#fff", 3.5) +
        oval(wx + 12, 3, 24, 6, url("warm"));
    });
    for (var i = 0; i <= 8; i++) out += bulb(-64 + i * 16, -72 - (i <= 4 ? i : 8 - i) * 12 + 9, 3, i + seed);
    return at(x, y, s, out + path("M-70 2 Q-40 -10 -14 0 Q30 -8 70 2 Z", "#fff"));
  }

  function tree(x, y) {
    var r = seeded(91), out = oval(0, -4, 150, 24, url("shade")) + oval(0, -150, 180, 200, url("warm"), 'opacity="0.35"') + rect(-14, -36, 28, 38, url("trunk"));
    var tiers = [[118, -30, -128], [96, -84, -184], [76, -138, -236], [56, -190, -280], [36, -236, -312]];
    tiers.forEach(function (t, n) {
      var half = t[0], base = t[1], apex = t[2], teeth = 11 - n;
      var d = "M0 " + apex + " Q" + half * 0.3 + " " + (base - 34) + " " + half + " " + base;
      for (var k = 1; k <= teeth; k++) d += " L" + (half - (2 * half * (k - 0.5)) / teeth).toFixed(1) + " " + (base - 10 - r() * 8).toFixed(1) + " L" + (half - (2 * half * k) / teeth).toFixed(1) + " " + (base + (k < teeth ? r() * 12 : 0)).toFixed(1);
      out += path(d + " Q" + -half * 0.3 + " " + (base - 34) + " 0 " + apex + "Z", url("needle"));
      for (var q = 0; q < 16; q++) {
        var nx = (r() - 0.5) * half * 1.3, ny = base - 6 - r() * (base - apex) * 0.35;
        out += line("M" + nx.toFixed(0) + " " + ny.toFixed(0) + " l" + (nx > 0 ? 9 : -9) + " 6", q % 3 ? "#0f4535" : "#5cbc9c", 2, 'opacity="0.6"');
      }
      out += path("M" + -half * 0.86 + " " + (base - 4) + " Q" + -half * 0.55 + " " + (base - 16) + " " + -half * 0.3 + " " + (base - 13) + " Q" + -half * 0.6 + " " + (base - 2) + " " + -half * 0.86 + " " + (base - 4) + "Z M" + half * 0.86 + " " + (base - 4) + " Q" + half * 0.55 + " " + (base - 18) + " " + half * 0.22 + " " + (base - 16) + " Q" + half * 0.55 + " " + (base - 3) + " " + half * 0.86 + " " + (base - 4) + "Z", "#fff", 'opacity="0.92"');
    });
    out += line("M-40 -224 Q4 -196 42 -232 M-66 -168 Q2 -126 62 -190 M-84 -112 Q4 -66 84 -136 M-102 -54 Q-6 -14 92 -78", "#ffd166", 1.5, 'opacity="0.8"');
    [[0, -270], [-24, -218], [22, -224], [-4, -212], [-44, -160], [-8, -154], [40, -172], [-62, -104], [-20, -90], [30, -100], [68, -124], [-80, -48], [-40, -34], [8, -38], [52, -56], [84, -74]]
      .forEach(function (p, i) { out += bulb(p[0], p[1], 4.5, i); });
    [[16, -246, "#e0529c"], [-30, -190, "#ffd166"], [34, -142, "#8e3f97"], [-52, -124, "#d63a5e"], [4, -116, "#7fe3ff"], [-6, -62, "#e0529c"], [62, -90, "#ffd166"], [-66, -68, "#8e3f97"]]
      .forEach(function (b) { out += circle(b[0], b[1], 7.5, b[2]) + circle(b[0] - 2.5, b[1] - 2.5, 2.4, "#fff", 'opacity="0.85"') + rect(b[0] - 2, b[1] - 11, 4, 4, "#e8c46a"); });
    out += '<g transform="translate(0 -318)">' + '<g data-x="star">' + circle(0, 0, 46, url("sun")) + path("M0 -25 L7 -8 L25 -7 L11 5 L15 23 L0 13 L-15 23 L-11 5 L-25 -7 L-7 -8 Z", url("gold")) + '</g></g>';
    return at(x, y, 1, out);
  }

  function snowman(x, y) {
    return at(x, y, 1, shadow(48) +
      circle(0, -28, 33, url("ball")) + circle(0, -73, 24, url("ball")) + circle(0, -107, 18, url("ball")) +
      line("M-20 -76 L-46 -92 M-38 -87 L-40 -101", "#6b4a38", 4) +
      at(20, -76, 1, '<g data-x="arm">' + line("M0 0 L28 -20 M19 -14 L32 -11", "#6b4a38", 4) + '</g>') +
      rect(-19, -94, 38, 10, url("red"), 5) + path("M5 -88 L18 -88 L22 -56 L9 -58Z", url("red")) +
      rect(-21, -124, 42, 6, "#2a1a3e", 3) + rect(-13, -149, 26, 27, "#2a1a3e", 3) + rect(-13, -132, 26, 6, "#8e3f97") + oval(-2, -149, 13, 3, "#fff") +
      circle(-6, -111, 2.4, "#2a1a3e") + circle(6, -111, 2.4, "#2a1a3e") + path("M0 -106 L23 -101 L0 -99 Z", "#ff9a3c") +
      circle(0, -76, 3, "#2a1a3e") + circle(0, -64, 3, "#2a1a3e") + circle(0, -36, 3.4, "#2a1a3e"));
  }

  /* reindeer facing right; legs and head are moved by the animation loop */
  function deer(id, nose) {
    function leg(n, x, colour) {
      return '<g transform="translate(' + x + ' -46)"><g data-x="' + id + '-l' + n + '">' + path("M-6 0 L6 0 L3 22 L-3 22Z", colour) +
        '<g transform="translate(0 21)"><g data-x="' + id + '-k' + n + '">' + line("M0 0 L0 22", colour, 5.5) + rect(-4, 20, 9, 6, "#3b261c", 2) + '</g></g></g></g>';
    }
    var antler = "M44 -110 Q36 -120 38 -138 M39 -122 L27 -130 M38 -133 L31 -141 M52 -111 Q62 -120 62 -138 M61 -124 L74 -130 M62 -133 L70 -143";
    return leg(1, -24, "#7c4a2d") + leg(3, 22, "#7c4a2d") +
      path("M-42 -52 Q-44 -70 -18 -68 Q8 -64 28 -72 Q46 -62 36 -42 Q16 -26 -16 -30 Q-40 -34 -42 -52Z", "#b0713f") +
      path("M-34 -40 Q0 -22 34 -44 Q22 -28 -8 -29Z", "#e8c9a4") + oval(-41, -58, 7, 9, "#fdf6ee") +
      leg(2, -16, "#a1663a") + leg(4, 30, "#a1663a") +
      '<g data-x="' + id + '-head">' + path("M20 -62 Q34 -74 38 -96 L56 -90 Q52 -62 38 -44Z", "#b0713f") + line(antler, "#6b4430", 4) +
      path("M42 -102 L30 -112 L46 -108Z", "#8a5634") + path("M40 -96 Q42 -114 58 -108 Q68 -100 78 -96 Q80 -88 68 -86 Q50 -80 42 -86Z", "#bd7d48") +
      circle(58, -99, 2.6, "#1f1230") + circle(59, -100, 0.8, "#fff") +
      (nose ? circle(77, -93, 13, url("b1")) + circle(77, -93, 5, "#e8335f") : circle(77, -93, 4.4, "#3b261c")) +
      line("M32 -68 Q44 -58 55 -70", "#d63a5e", 8) + line("M38 -63 L31 -42", "#d63a5e", 7) + '</g>';
  }

  function gift(x, y, w, h, box, ribbon) {
    return at(x, y, 1, shadow(w * 0.75) + rect(-w / 2, -h, w, h, box, 3) + rect(w / 2 - w * 0.3, -h, w * 0.3, h, "#000", 0, 'opacity="0.18"') +
      rect(-4, -h, 8, h, ribbon) + rect(-w / 2 - 3, -h - 9, w + 6, 11, box, 3) + rect(-w / 2 - 3, -h - 1, w + 6, 3, "#000", 0, 'opacity="0.2"') + rect(-4, -h - 9, 8, 11, ribbon) +
      line("M0 " + (-h - 9) + " q-18 -18 -16 -2 q4 6 16 2 q18 -18 16 -2 q-4 6 -16 2", ribbon, 4));
  }

  function kid(x, y, coat) {
    return at(x, y, 1, shadow(26) +
      rect(-13, -24, 10, 24, "#2a1a3e", 4) + rect(3, -24, 10, 24, "#2a1a3e", 4) + rect(-16, -5, 14, 6, "#1b0f2b", 3) + rect(2, -5, 14, 6, "#1b0f2b", 3) +
      rect(-19, -64, 38, 45, coat, 15) + rect(5, -62, 14, 40, "#000", 7, 'opacity="0.14"') +
      circle(0, -78, 17, "#f2c29b") + circle(-9, -73, 4, "#ee8f8f", 'opacity="0.55"') + circle(9, -73, 4, "#ee8f8f", 'opacity="0.55"') +
      circle(-6, -79, 2.2, "#2a1a3e") + circle(6, -79, 2.2, "#2a1a3e") + line("M-5 -70 q5 5 10 0", "#7a3b3b", 2) +
      path("M-18 -88 Q-4 -122 24 -100 L16 -88 Z", url("red")) + rect(-20, -93, 40, 9, "#fff", 4.5) + circle(25, -98, 6, "#fff"));
  }

  function sleigh(extra) {
    return (extra || '') +
      path("M-62 -58 Q-50 -30 -20 -34 H40 Q62 -36 66 -60 Q80 -18 44 -14 H-36 Q-64 -18 -62 -58 Z", url("red")) +
      line("M-62 -58 Q-50 -30 -20 -34 H40 Q62 -36 66 -60", url("gold"), 4) +
      line("M-30 -14 V0 M32 -14 V0", "#c98a2a", 5) + line("M-58 0 H56 Q82 -2 76 -22", "#e8a93b", 5);
  }

  function flight() {
    var santa = circle(-22, -48, 17, "#8e3f97") + rect(-10, -62, 26, 32, url("red"), 11) + circle(6, -72, 10, "#f2c29b") +
      path("M-5 -76 Q4 -100 22 -76 Z", url("red")) + circle(-6, -78, 4.5, "#fff") + path("M-3 -69 Q6 -48 17 -69 Q7 -63 -3 -69Z", "#fff") +
      line("M10 -50 L28 -46", "#9e2340", 7);
    return '<g data-x="trail"></g><g data-x="flight">' +
      line("M24 -46 Q90 -52 150 -38 M150 -38 L236 -48", "#6b4430", 2) +
      '<g transform="translate(140 6) scale(0.6)">' + deer("f1") + '</g><g transform="translate(230 -4) scale(0.6)">' + deer("f2", true) + '</g>' +
      sleigh(santa) + '</g>';
  }

  function skier() {
    return '<g data-x="spray"></g><g data-x="ski">' + oval(2, 3, 30, 4, url("shade")) +
      line("M-30 0 H26 Q33 0 35 -7", "#8e3f97", 4) + line("M-6 -20 L-14 -10 L-8 -2 M3 -20 L12 -12 L8 -2", "#2a1a3e", 6) +
      path("M-12 -42 Q2 -52 10 -40 L6 -18 L-10 -18Z", url("red")) + line("M4 -36 L20 -28", "#9e2340", 5) + line("M22 -32 L4 2", "#4a3a60", 2) +
      circle(8, -54, 9, "#f2c29b") + path("M-2 -57 Q8 -76 19 -58 Z", "#2f8f7a") + circle(8, -70, 3.5, "#fff") +
      line("M-6 -46 Q-20 -48 -30 -40", "#ffd166", 4, 'data-x="scarf"') + '</g>';
  }

  function cabin(colour) {
    return line("M0 0 V16", "#5a4a70", 3) + circle(0, 0, 4, "#3a2a52") + rect(-22, 16, 44, 36, colour, 9) + rect(8, 16, 14, 36, "#000", 6, 'opacity="0.16"') +
      rect(-25, 13, 50, 8, "#fff", 4) + rect(-16, 26, 14, 14, url("glass"), 2) + rect(3, 26, 14, 14, url("glass"), 2);
  }

  /* ---------------- Scene, laid out for the box it has to fill ---------------- */
  var W = 1600, mid = 800, g = 1;

  function village() {
    var s = '<svg viewBox="0 ' + TOP + ' ' + W + ' ' + VH + '" preserveAspectRatio="xMidYMax slice">' + defs();
    var r = seeded(12), i, x;

    s += circle(W * 0.87, 190, 110, url("sun")) + circle(W * 0.87, 190, 34, "#ffe9ae");

    /* two ranges of mountains, lit from the right */
    [[330, 0.55, 170], [420, 1, 0]].forEach(function (row) {
      s += '<g opacity="' + row[1] + '">';
      for (x = -row[2]; x < W + 200; x += 250 + r() * 130) {
        var px = x + 80, py = row[0] - 80 - r() * 130, hw = 190 + r() * 90;
        s += path("M" + (px - hw) + " 520 Q" + (px - hw * 0.4) + " " + (py + 110) + " " + px + " " + py + " Q" + (px + hw * 0.4) + " " + (py + 100) + " " + (px + hw) + " 520Z", url("peak")) +
          path("M" + px + " " + py + " L" + (px - 14) + " " + (py + 75) + " L" + (px - 46) + " " + (py + 120) + " L" + (px - hw) + " 520 Q" + (px - hw * 0.4) + " " + (py + 110) + " " + px + " " + py + "Z", "#7d89c2", 'opacity="0.28"') +
          path("M" + px + " " + py + " Q" + (px + 26) + " " + (py + 30) + " " + (px + 58) + " " + (py + 56) + " L" + (px + 36) + " " + (py + 50) + " L" + (px + 22) + " " + (py + 74) + " L" + (px + 4) + " " + (py + 52) + " L" + (px - 20) + " " + (py + 70) + " L" + (px - 26) + " " + (py + 48) + " L" + (px - 50) + " " + (py + 56) + " Q" + (px - 24) + " " + (py + 30) + " " + px + " " + py + "Z", "#fff");
      }
      s += '</g>';
    });

    s += '<rect x="0" y="330" width="' + W + '" height="150" fill="' + url("puff") + '" opacity="0"/>' + flight();

    /* far hill */
    s += path("M0 420 Q" + W * 0.14 + " 368 " + W * 0.3 + " 410 T" + W * 0.6 + " 402 T" + W * 0.84 + " 405 T" + W + " 385 V" + GROUND + " H0 Z", url("far"));
    for (i = 0, x = 20; x < W; i++, x += 46 + r() * 90) s += pine(x, 412 + r() * 22, 0.34 + r() * 0.3, true, i + 3);

    s += house(W * 0.1, 462, 0.82 * g, "#d1495b", "#5a2a8f", 0);
    s += house(W * 0.27, 446, 0.66 * g, "#3f4c8c", "#e0529c", 1);
    s += house(W * 0.73, 448, 0.66 * g, "#8e3f97", "#2a2f6e", 2);
    s += house(W * 0.9, 466, 0.88 * g, "#2f8f7a", "#a23a5c", 3);

    /* cable car */
    s += line("M" + W * 0.64 + " 405 Q" + W * 0.83 + " 330 " + W + " 215", "#5a4a70", 2) + rect(W * 0.64 - 4, 400, 8, 62, "#5a4a70", 3);
    s += '<g data-x="cab1">' + cabin(url("red")) + '</g><g data-x="cab2">' + cabin("#8e3f97") + '</g>';

    /* middle snow */
    s += path("M0 500 Q" + W * 0.18 + " 462 " + W * 0.36 + " 498 T" + W * 0.68 + " 492 T" + W + " 478 V" + GROUND + " H0 Z", url("near"));
    s += skier();
    [[0.025, 560, 1.3], [0.075, 532, 0.95], [0.19, 522, 0.75], [0.81, 520, 0.8], [0.925, 545, 1.05], [0.985, 575, 1.45]]
      .forEach(function (p, n) { s += pine(W * p[0], p[1], p[2] * g, false, n + 40, "sway" + n); });

    /* the gathering in the middle, scaled down on narrow screens */
    var c = snowman(-345, 560) +
      tree(0, 560) +
      gift(-82, 575, 52, 40, "#2a2f6e", "#ffd166") + gift(-26, 582, 46, 52, "#d63a5e", "#fff") + gift(34, 573, 60, 34, "#8e3f97", "#7fe3ff") + gift(78, 584, 34, 30, "#2f8f7a", "#ff6fae") +
      kid(140, 572, "#5a2a8f") + kid(196, 572, "#2f8f7a") + gift(168, 532, 30, 26, "#e0529c", "#ffd166") +
      at(315, 570, 1, shadow(84) + sleigh(gift(-24, -44, 30, 30, "#8e3f97", "#ffd166") + gift(14, -44, 34, 40, "#2f8f7a", "#fff"))) +
      '<g data-x="walker">' + oval(0, 0, 52, 8, url("shade")) + deer("w", true) + '</g>';
    s += at(mid, GROUND * (1 - g), g, c);

    s += path("M0 588 Q" + W * 0.2 + " 564 " + W * 0.4 + " 589 T" + W * 0.75 + " 586 T" + W + " 576 V" + GROUND + " H0 Z", url("front"));
    return s + '</svg>';
  }

  var stage = document.querySelector("[data-xmas-village]");
  var parts = {}, puffs = [], trail = [], spray = [];

  function build() {
    if (!stage || !stage.clientHeight) return;
    W = Math.max(600, Math.round(VH * stage.clientWidth / stage.clientHeight));
    mid = W / 2;
    g = Math.min(1, Math.max(0.68, W / 900));
    stage.innerHTML = village();
    parts = {};
    stage.querySelectorAll("[data-x]").forEach(function (el) { parts[el.getAttribute("data-x")] = el; });
    var svg = stage.querySelector("svg"), NS = "http://www.w3.org/2000/svg";
    function dots(parent, n, fill) {
      var list = [];
      for (var i = 0; i < n; i++) {
        var c = document.createElementNS(NS, "circle");
        c.setAttribute("fill", fill); c.setAttribute("r", 0);
        parent.appendChild(c); list.push(c);
      }
      return list;
    }
    // chimney smoke, sleigh sparkle, ski spray
    puffs = [[0.1, 462, 0.82], [0.27, 446, 0.66], [0.73, 448, 0.66], [0.9, 466, 0.88]].map(function (h) {
      var s = h[2] * g;
      return { x: W * h[0] + 36 * s, y: h[1] - 146 * s, s: s, dots: dots(svg, 7, url("puff")) };
    });
    trail = dots(parts.trail, 16, url("b0"));
    spray = dots(parts.spray, 10, url("puff"));
  }

  /* ---------------- Motion ---------------- */
  function set(id, v) { if (parts[id]) parts[id].setAttribute("transform", v); }
  function dot(el, x, y, r, o) { el.setAttribute("cx", x.toFixed(1)); el.setAttribute("cy", y.toFixed(1)); el.setAttribute("r", r.toFixed(1)); el.setAttribute("opacity", o.toFixed(2)); }
  function frac(v) { return v - Math.floor(v); }
  function deg(v) { return "rotate(" + v.toFixed(1) + ")"; }

  function flightAt(t) {
    var p = frac((t + 6) / 24), x = -340 + p * (W + 680);
    return { x: x, y: 250 - p * 60 + Math.sin(p * 9) * 36, tilt: Math.cos(p * 9) * 7 - 3 };
  }

  function animate(t) {
    var wind = Math.sin(t * 0.37) + 0.5 * Math.sin(t * 0.91), i, k, p;

    var f = flightAt(t);
    set("flight", "translate(" + f.x.toFixed(1) + " " + f.y.toFixed(1) + ") " + deg(f.tilt));
    ["f1", "f2"].forEach(function (id, n) {
      // galloping in the air: front and back pairs stretch and gather
      var a = t * 7 + n * 1.3;
      for (k = 1; k <= 4; k++) {
        var front = k > 2, sw = Math.sin(a + (front ? Math.PI : 0) + (k % 2) * 0.5);
        set(id + "-l" + k, deg(sw * 38 + (front ? -14 : 14)));
        set(id + "-k" + k, deg(front ? Math.max(0, sw) * 60 : -Math.max(0, -sw) * 55));
      }
      set(id + "-head", "translate(0 " + (Math.sin(a) * 3).toFixed(1) + ")");
    });
    for (i = 0; i < trail.length; i++) {
      var q = flightAt(t - 0.12 - i * 0.1);
      dot(trail[i], q.x - 55, q.y - 14 + Math.sin(i * 7 + t * 3) * 9 + i, 9 * (1 - i / trail.length) * (0.7 + 0.3 * Math.sin(t * 9 + i * 2)), q.x < f.x ? 0.9 : 0);
    }

    /* reindeer walks a few steps, stops to sniff the snow, walks back */
    var cycle = frac(t / 18), dir = cycle < 0.5 ? 1 : -1, half = frac(cycle * 2);
    var walking = half < 0.65, u = Math.min(1, half / 0.65), e = u * u * (3 - 2 * u);
    var wx = -215 + 60 * (dir > 0 ? e : 1 - e), amp = walking ? Math.sin(u * Math.PI) : 0, step = e * 22;
    set("walker", "translate(" + wx.toFixed(1) + " " + (578 - Math.abs(Math.sin(step)) * 2 * amp).toFixed(1) + ") scale(" + dir + " 1)");
    [0, Math.PI, Math.PI * 1.5, Math.PI * 0.5].forEach(function (off, n) {
      var sw = Math.sin(step + off);
      set("w-l" + (n + 1), deg(sw * 24 * amp));
      set("w-k" + (n + 1), deg(Math.max(0, Math.cos(step + off)) * (n < 2 ? -30 : 34) * amp));
    });
    var graze = walking ? 0 : Math.pow(Math.sin((half - 0.65) / 0.35 * Math.PI), 0.6);
    set("w-head", "translate(28 -55) " + deg(graze * 58 + Math.sin(step * 2) * 3 * amp) + " translate(-28 55)");

    /* skier carves down the slope, speeding up */
    var sp = frac(t / 8), ski = function (v) {
      var v2 = v * (0.45 + 0.55 * v);
      return { x: W * 0.04 + W * 0.33 * v2, y: 486 + 46 * v2 + Math.sin(v * 16) * 7 };
    };
    var a1 = ski(sp), a2 = ski(Math.min(1, sp + 0.01));
    set("ski", "translate(" + a1.x.toFixed(1) + " " + a1.y.toFixed(1) + ") " + deg(Math.atan2(a2.y - a1.y, a2.x - a1.x) * 180 / Math.PI) + " scale(" + g + ")");
    if (parts.ski) parts.ski.setAttribute("opacity", Math.min(1, sp * 12, (1 - sp) * 12).toFixed(2));
    for (i = 0; i < spray.length; i++) {
      p = frac(t * 2.4 + i / spray.length);
      var b = ski(Math.max(0, sp - p * 0.035));
      dot(spray[i], b.x - 24 - p * 12, b.y - Math.sin(p * Math.PI) * (8 + (i % 3) * 6), 2 + p * 7, sp > 0.04 ? (1 - p) * 0.95 : 0);
    }

    /* cable cars swing on their hangers */
    [0, 0.5].forEach(function (o, n) {
      var v = frac(t / 30 + o), m = 1 - v;
      var x = m * m * W * 0.64 + 2 * m * v * W * 0.83 + v * v * W, y = m * m * 405 + 2 * m * v * 330 + v * v * 215;
      set("cab" + (n + 1), "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") " + deg(Math.sin(t * 1.7 + n * 2) * 4));
    });

    puffs.forEach(function (c, n) {
      for (i = 0; i < c.dots.length; i++) {
        p = frac(t / 5 + i / c.dots.length + n * 0.23);
        dot(c.dots[i], c.x + (p * p * (46 + wind * 22) + Math.sin(p * 9 + i) * 5) * c.s, c.y - p * 100 * c.s, (6 + p * 22) * c.s, Math.min(1, p * 7) * (1 - p) * 0.9);
      }
    });

    for (i = 0; i < 6; i++) if (parts["sway" + i]) parts["sway" + i].setAttribute("transform", "skewX(" + (wind * 1.1 + Math.sin(t * 1.3 + i) * 0.6).toFixed(2) + ")");
    set("arm", deg(-12 + Math.sin(t * 3.4) * 14 * Math.max(0, Math.sin(t * 0.8))));
    set("star", "scale(" + (1 + Math.sin(t * 2.2) * 0.08).toFixed(3) + ") " + deg(Math.sin(t * 0.7) * 6));
  }

  /* ---------------- String lights + hat on the header ---------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var lights = document.createElement("div");
    lights.className = "xm-lights";
    lights.setAttribute("aria-hidden", "true");
    var html = "";
    for (var i = 0; i < 48; i++) html += '<i style="--c:' + LIGHTS[i % 4] + ';animation-delay:-' + (i % 4) * 0.4 + 's"></i>';
    lights.innerHTML = html;
    header.appendChild(lights);

    var brand = header.querySelector(".brand");
    if (brand) brand.insertAdjacentHTML("beforeend",
      '<svg class="xm-hat" viewBox="0 0 48 40" aria-hidden="true">' +
      path("M6 30 Q10 2 30 6 Q42 10 42 26 L34 17 L36 30 Z", "#d63a5e") +
      rect(3, 27, 37, 9, "#fff", 4.5) + circle(42, 27, 5.5, "#fff") + '</svg>');
  }

  build();
  animate(2);
  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (stage && Math.abs(Math.max(600, Math.round(VH * stage.clientWidth / stage.clientHeight)) - W) > 8) { build(); animate(2); }
    }, 200);
  });

  /* ---------------- Falling snow (whole page) ---------------- */
  if (still) return;
  var canvas = document.createElement("canvas");
  canvas.className = "xm-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var w = 0, h = 0, flakes = [], last = 0, clock = 0;

  /* pre-drawn flakes: a crisp one, and a soft out-of-focus one for the foreground */
  function sprite(core) {
    var c = document.createElement("canvas");
    c.width = c.height = 32;
    var sg = c.getContext("2d");
    var grad = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(core, "rgba(232,236,255,0.92)");
    grad.addColorStop((1 + core) / 2, "rgba(140,150,215,0.4)");
    grad.addColorStop(1, "rgba(140,150,215,0)");
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 32, 32);
    return c;
  }
  var sharp = sprite(0.55), soft = sprite(0.12);

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.min(220, w / 7));
    flakes = [];
    for (var i = 0; i < count; i++) {
      var near = i % 24 === 0, z = Math.random();
      flakes.push({ x: Math.random() * w, y: Math.random() * h, z: z, near: near, r: near ? 14 + z * 12 : 2.5 + z * z * 7, v: near ? 80 + z * 40 : 18 + z * 46, p: Math.random() * 6.3 });
    }
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; clock += dt;
    var wind = Math.sin(clock * 0.37) + 0.5 * Math.sin(clock * 0.91);
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt;
      f.x += (Math.sin(clock * 1.2 + f.p) * 12 + wind * (8 + f.z * 26)) * dt;
      if (f.y > h + 20) { f.y = -20; f.x = Math.random() * w; }
      if (f.x > w + 20) f.x = -20; else if (f.x < -20) f.x = w + 20;
      ctx.globalAlpha = f.near ? 0.7 : 0.55 + f.z * 0.45;
      ctx.drawImage(f.near ? soft : sharp, f.x - f.r / 2, f.y - f.r / 2, f.r, f.r);
    }
    if (window.scrollY < window.innerHeight * 1.3) animate(clock + 2);
    requestAnimationFrame(frame);
  }
  window.addEventListener("resize", size);
  size();
  requestAnimationFrame(frame);
})();
