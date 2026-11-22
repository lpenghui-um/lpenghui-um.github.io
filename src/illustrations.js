/*
 * Line-art illustrations used where a real photo or figure is not yet available.
 * They are drawn from the project descriptions, carry an "Illustration" tag on the
 * page, and are replaced automatically when a project gets thumb: { src, alt }.
 * Colors come from the page's CSS tokens, so they follow light and dark themes.
 */
window.SITE = window.SITE || {};

(function () {
  function svg(id, body) {
    return '<svg viewBox="0 0 320 200" role="img" aria-hidden="true" focusable="false">' +
      "<defs>" +
      '<marker id="' + id + '-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0 0 L10 5 L0 10 z" class="il-fill-ink2"/></marker>' +
      '<marker id="' + id + '-aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0 0 L10 5 L0 10 z" class="il-fill-acc"/></marker>' +
      "</defs>" + body + "</svg>";
  }

  // Small deterministic random generator so drawings are stable across reloads.
  function rng(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  /* Knee joint loading: several strides collapse into one averaged stride. */
  var jrf = svg("jrf",
    '<line x1="36" y1="178" x2="284" y2="178" class="il-soft"/>' +
    '<rect x="112" y="170" width="118" height="8" rx="1" class="il-soft"/>' +
    '<polyline points="150,40 178,104 170,164 200,168" class="il-ghost"/>' +
    '<polyline points="150,40 160,106 138,160 168,167" class="il-ghost"/>' +
    '<polyline points="150,40 167,107 150,164 180,169" class="il-ghost"/>' +
    '<polyline points="150,40 128,100 120,158 150,166" class="il-ghost"/>' +
    '<line x1="150" y1="40" x2="146" y2="6" class="il-ink il-thick"/>' +
    '<line x1="128" y1="40" x2="170" y2="40" class="il-ink"/>' +
    '<polyline points="150,40 170,105 156,165 186,169" class="il-ink il-thick"/>' +
    '<circle cx="150" cy="40" r="4" class="il-fill-ink"/>' +
    '<circle cx="170" cy="105" r="14" class="il-acc il-faint"/>' +
    '<circle cx="170" cy="105" r="6.5" class="il-fill-acc"/>' +
    '<line x1="176" y1="168" x2="190" y2="122" class="il-ink2" marker-end="url(#jrf-ah)"/>' +
    '<text x="196" y="128" class="il-label">GRF</text>' +
    '<text x="190" y="100" class="il-label il-label-acc">knee load</text>' +
    '<text x="36" y="118" class="il-label">many strides,</text>' +
    '<text x="36" y="130" class="il-label">averaged before</text>' +
    '<text x="36" y="142" class="il-label">simulation</text>'
  );

  /* Shoulder: Y-shaped actuator from torso to upper arm, arm abducted. */
  function pouch(cx, cy) {
    return '<rect x="' + (cx - 8) + '" y="' + (cy - 5) + '" width="16" height="10" rx="5" transform="rotate(-45.8 ' + cx + " " + cy + ')" class="il-acc il-fill-accsoft"/>';
  }
  var shoulder = svg("sh",
    '<circle cx="100" cy="30" r="13" class="il-ink"/>' +
    '<line x1="100" y1="43" x2="100" y2="50" class="il-ink"/>' +
    '<path d="M70 56 Q100 49 130 56 L124 178 L76 178 Z" class="il-ink"/>' +
    '<polyline points="72,60 60,118 58,166" class="il-ink il-thick"/>' +
    '<path d="M130 84 A26 26 0 0 0 155.7 53.9" class="il-soft il-dash"/>' +
    '<polyline points="130,58 205,46 270,40" class="il-ink il-thick"/>' +
    '<circle cx="130" cy="58" r="4" class="il-fill-ink"/>' +
    '<circle cx="276" cy="40" r="5" class="il-ink"/>' +
    '<line x1="112" y1="120" x2="150" y2="90" class="il-acc il-mid"/>' +
    '<line x1="120" y1="150" x2="150" y2="90" class="il-acc il-mid"/>' +
    '<line x1="150" y1="90" x2="185" y2="54" class="il-acc"/>' +
    pouch(157, 82.8) + pouch(167.5, 72) + pouch(178, 61.2) +
    '<circle cx="112" cy="120" r="3.5" class="il-fill-acc"/>' +
    '<circle cx="120" cy="150" r="3.5" class="il-fill-acc"/>' +
    '<circle cx="185" cy="54" r="3.5" class="il-fill-acc"/>' +
    '<line x1="240" y1="54" x2="240" y2="96" class="il-ink2" marker-end="url(#sh-ah)"/>' +
    '<text x="247" y="84" class="il-label">arm weight</text>' +
    '<text x="196" y="128" class="il-label il-label-acc">Y-shaped actuator</text>' +
    '<line x1="194" y1="122" x2="160" y2="96" class="il-soft il-dash"/>'
  );

  /* Vest: hexagonal pouch band around the torso, lateral pull on an anchor. */
  var hex = "";
  (function () {
    var r = 7.2, w = Math.sqrt(3) * r, row = 0;
    for (var y = 74; y <= 138; y += 1.5 * r, row++) {
      for (var x = 60 + (row % 2 ? w / 2 : 0); x <= 185; x += w) {
        var pts = [];
        for (var k = 0; k < 6; k++) {
          var a = Math.PI / 180 * (60 * k - 30);
          pts.push((x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1));
        }
        hex += '<polygon points="' + pts.join(" ") + '"/>';
      }
    }
  })();
  var vest = svg("vs",
    '<clipPath id="vs-clip"><path d="M70 40 Q120 30 170 40 L162 185 L78 185 Z"/></clipPath>' +
    '<circle cx="120" cy="20" r="12" class="il-ink"/>' +
    '<polyline points="70,44 54,108 50,160" class="il-ink il-thick"/>' +
    '<polyline points="170,44 186,108 190,160" class="il-ink il-thick"/>' +
    '<g clip-path="url(#vs-clip)" class="il-hex">' + hex + "</g>" +
    '<path d="M70 40 Q120 30 170 40 L162 185 L78 185 Z" class="il-ink"/>' +
    '<line x1="73" y1="70" x2="168" y2="70" class="il-acc il-thin"/>' +
    '<line x1="75" y1="142" x2="166" y2="142" class="il-acc il-thin"/>' +
    '<circle cx="165" cy="104" r="5" class="il-fill-ink"/>' +
    '<line x1="171" y1="103" x2="250" y2="96" class="il-ink2 il-mid" marker-end="url(#vs-ah)"/>' +
    '<text x="214" y="88" class="il-label">pull</text>' +
    '<text x="206" y="150" class="il-label il-label-acc">hexagonal</text>' +
    '<text x="206" y="162" class="il-label il-label-acc">pouch array</text>' +
    '<line x1="202" y1="148" x2="172" y2="130" class="il-soft il-dash"/>'
  );

  /* PID: motor, encoder, single link, and three gain sliders. */
  var pid = svg("pd",
    '<line x1="30" y1="172" x2="290" y2="172" class="il-soft"/>' +
    '<rect x="66" y="112" width="64" height="60" rx="4" class="il-ink"/>' +
    '<circle cx="98" cy="112" r="15" class="il-acc il-dashdot"/>' +
    '<line x1="98" y1="112" x2="196" y2="66" class="il-ink il-link"/>' +
    '<circle cx="98" cy="112" r="4.5" class="il-fill-ink"/>' +
    '<circle cx="196" cy="66" r="4.5" class="il-fill-ink"/>' +
    '<path d="M150 112 A52 52 0 0 0 142 84" class="il-acc" marker-end="url(#pd-aa)"/>' +
    '<rect x="160" y="140" width="56" height="32" rx="3" class="il-ink"/>' +
    '<line x1="168" y1="140" x2="168" y2="134" class="il-soft"/><line x1="178" y1="140" x2="178" y2="134" class="il-soft"/><line x1="188" y1="140" x2="188" y2="134" class="il-soft"/><line x1="198" y1="140" x2="198" y2="134" class="il-soft"/>' +
    '<path d="M160 158 C145 158 145 150 130 150" class="il-soft il-dash"/>' +
    '<text x="166" y="185" class="il-label">Arduino</text>' +
    '<text x="232" y="34" class="il-label">P</text><line x1="244" y1="31" x2="296" y2="31" class="il-soft"/><circle cx="276" cy="31" r="4" class="il-fill-acc"/>' +
    '<text x="232" y="54" class="il-label">I</text><line x1="244" y1="51" x2="296" y2="51" class="il-soft"/><circle cx="256" cy="51" r="4" class="il-fill-acc"/>' +
    '<text x="232" y="74" class="il-label">D</text><line x1="244" y1="71" x2="296" y2="71" class="il-soft"/><circle cx="266" cy="71" r="4" class="il-fill-acc"/>'
  );

  /* Scaffold: isometric cube filled with an irregular strut lattice. */
  var lattice = "";
  (function () {
    var rand = rng(7), pts = [];
    function inCube(x, y) {
      // inside the hexagonal outline of the isometric cube
      return y > 45 + Math.abs(x - 160) * 0.577 && y < 175 - Math.abs(x - 160) * 0.577 && x > 110 && x < 210;
    }
    while (pts.length < 64) {
      var x = 104 + rand() * 112, y = 42 + rand() * 136;
      if (inCube(x, y)) pts.push([x, y]);
    }
    var seen = {};
    pts.forEach(function (p, i) {
      var d = pts.map(function (q, j) { return [Math.hypot(p[0] - q[0], p[1] - q[1]), j]; })
        .sort(function (a, b) { return a[0] - b[0]; }).slice(1, 4);
      d.forEach(function (n) {
        var key = Math.min(i, n[1]) + "-" + Math.max(i, n[1]);
        if (seen[key]) return; seen[key] = 1;
        lattice += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + pts[n[1]][0].toFixed(1) + '" y2="' + pts[n[1]][1].toFixed(1) + '"/>';
      });
      lattice += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.8"/>';
    });
  })();
  var scaffold = svg("sc",
    '<polygon points="160,45 212,75 212,145 160,175 108,145 108,75" class="il-ink"/>' +
    '<polyline points="108,75 160,105 212,75" class="il-soft"/>' +
    '<line x1="160" y1="105" x2="160" y2="175" class="il-soft"/>' +
    '<clipPath id="sc-clip"><polygon points="160,45 212,75 212,145 160,175 108,145 108,75"/></clipPath>' +
    '<g class="il-lattice" clip-path="url(#sc-clip)">' + lattice + "</g>" +
    '<text x="226" y="96" class="il-label il-label-acc">local stiffness</text>' +
    '<text x="226" y="108" class="il-label il-label-acc">target</text>' +
    '<text x="34" y="96" class="il-label">6 mm</text>' +
    '<text x="34" y="108" class="il-label">regions</text>'
  );

  /* Ultrasound: robot arm with probe on a phantom, camera viewing from above. */
  var ultrasound = svg("us",
    '<path d="M150 178 Q220 104 290 178 Z" class="il-soft il-fill-soft"/>' +
    '<polygon points="199,143 184,176 220,176" class="il-fill-accsoft"/>' +
    '<rect x="38" y="160" width="54" height="16" rx="2" class="il-ink"/>' +
    '<polyline points="65,160 80,92 165,72 188,110" class="il-ink il-link"/>' +
    '<circle cx="80" cy="92" r="4.5" class="il-fill-ink"/>' +
    '<circle cx="165" cy="72" r="4.5" class="il-fill-ink"/>' +
    '<line x1="189" y1="113" x2="197" y2="138" class="il-ink2 il-probe"/>' +
    '<circle cx="199" cy="143" r="3" class="il-fill-acc"/>' +
    '<rect x="242" y="26" width="30" height="18" rx="3" class="il-ink"/>' +
    '<circle cx="257" cy="35" r="5" class="il-ink"/>' +
    '<line x1="252" y1="44" x2="214" y2="128" class="il-soft il-dash"/>' +
    '<line x1="262" y1="44" x2="270" y2="140" class="il-soft il-dash"/>' +
    '<text x="276" y="62" class="il-label">depth</text>' +
    '<text x="276" y="74" class="il-label">camera</text>' +
    '<text x="232" y="168" class="il-label">phantom</text>'
  );

  /* Interface: the three modules of the MATLAB tool. */
  function mod(x, label, sub) {
    return '<rect x="' + x + '" y="78" width="78" height="56" rx="4" class="il-ink il-fill-paper"/>' +
      '<text x="' + (x + 39) + '" y="102" text-anchor="middle" class="il-label il-label-ink">' + label + "</text>" +
      '<text x="' + (x + 39) + '" y="118" text-anchor="middle" class="il-label">' + sub + "</text>";
  }
  var gui = svg("gu",
    '<rect x="16" y="28" width="288" height="146" rx="6" class="il-soft"/>' +
    '<line x1="16" y1="46" x2="304" y2="46" class="il-soft"/>' +
    '<circle cx="28" cy="37" r="2.5" class="il-fill-soft"/><circle cx="37" cy="37" r="2.5" class="il-fill-soft"/><circle cx="46" cy="37" r="2.5" class="il-fill-soft"/>' +
    mod(30, "Preprocess", "screen strides") +
    mod(121, "Simulate", "OpenSim batch") +
    mod(212, "Visualize", "review loads") +
    '<line x1="110" y1="106" x2="119" y2="106" class="il-ink2" marker-end="url(#gu-ah)"/>' +
    '<line x1="201" y1="106" x2="210" y2="106" class="il-ink2" marker-end="url(#gu-ah)"/>' +
    '<text x="30" y="156" class="il-label il-label-acc">for researchers and clinicians new to OpenSim</text>'
  );

  window.SITE.illustrations = {
    "jrf-estimation": jrf,
    "shoulder-actuator": shoulder,
    "anchoring-vest": vest,
    "bayesian-pid": pid,
    "bone-scaffolds": scaffold,
    "robotic-ultrasound": ultrasound,
    "opensim-gui": gui
  };
})();
