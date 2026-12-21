/* ClaudeGUIHost cards: compact card presets for Claude chat widgets.
   Usage: <div id="c"></div><script src=".../cards.js"></script>
          <script>Cards.render("pr", {...}, "c")</script>  */
(function (g) {
  var TONE = {
    good: "var(--text-success)", bad: "var(--text-danger)", warn: "var(--text-warning)",
    info: "var(--text-accent)", pro: "var(--text-pro)", muted: "var(--text-secondary)"
  };
  var BG = {
    good: "var(--bg-success)", bad: "var(--bg-danger)", warn: "var(--bg-warning)",
    info: "var(--bg-accent)", pro: "var(--bg-pro)", muted: "var(--bg-neutral)"
  };
  var PRESET = {
    pr:        { icon: "git-merge", tone: "pro" },
    status:    { icon: "activity", tone: "info" },
    metrics:   { icon: "chart-bar", tone: "info" },
    checklist: { icon: "list-check", tone: "good" },
    compare:   { icon: "arrows-left-right", tone: "info" },
    record:    { icon: "id", tone: "muted" },
    progress:  { icon: "target", tone: "good" },
    alert:     { icon: "alert-triangle", tone: "warn" },
    timeline:  { icon: "timeline", tone: "info" },
    chart:     { icon: "chart-line", tone: "info" }
  };

  function el(tag, style, text) {
    var e = document.createElement(tag);
    if (style) e.style.cssText = style;
    if (text != null) e.textContent = String(text);
    return e;
  }
  function icon(name, style) {
    var i = el("i", style || "");
    i.className = "ti ti-" + name;
    i.setAttribute("aria-hidden", "true");
    return i;
  }
  function badge(text, tone) {
    tone = tone || "muted";
    return el("span", "background:" + BG[tone] + ";color:" + TONE[tone] +
      ";font-size:12px;padding:3px 10px;border-radius:var(--radius);white-space:nowrap", text);
  }
  function section(card) {
    var s = el("div", "border-top:0.5px solid var(--border);padding-top:10px;margin-top:12px;font-size:13px");
    card.appendChild(s);
    return s;
  }
  function heading(parent, text) {
    if (text) parent.appendChild(el("p", "margin:0 0 6px;font-size:12px;color:var(--text-secondary)", text));
  }

  function header(card, d, p) {
    if (!d.title) return;
    var tone = d.tone || p.tone || "muted";
    var h = el("div", "display:flex;align-items:center;gap:12px");
    var av = el("div", "width:40px;height:40px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;background:" + BG[tone] + ";color:" + TONE[tone]);
    av.appendChild(icon(d.icon || p.icon || "square"));
    h.appendChild(av);
    var t = el("div", "min-width:0;flex:1");
    t.appendChild(el("p", "margin:0;font-weight:500;font-size:15px", d.title));
    if (d.subtitle) t.appendChild(el("p", "margin:0;font-size:13px;color:var(--text-secondary)", d.subtitle));
    h.appendChild(t);
    if (d.badge) h.appendChild(typeof d.badge === "string" ? badge(d.badge, tone) : badge(d.badge.text, d.badge.tone));
    card.appendChild(h);
  }

  function stats(card, list) {
    var gr = el("div", "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px");
    list.forEach(function (s) {
      var b = el("div", "background:var(--bg-neutral);border-radius:var(--radius);padding:10px 12px");
      b.appendChild(el("p", "margin:0;font-size:12px;color:var(--text-secondary)", s.label));
      b.appendChild(el("p", "margin:2px 0 0;font-size:20px;font-weight:500", s.value));
      if (s.note) b.appendChild(el("p", "margin:0;font-size:12px;color:" + TONE[s.tone || "muted"], s.note));
      gr.appendChild(b);
    });
    card.appendChild(gr);
  }

  function rows(card, list, title) {
    var s = section(card); heading(s, title);
    list.forEach(function (r) {
      var row = el("div", "display:flex;justify-content:space-between;gap:12px;padding:4px 0");
      var l = el("span", "color:var(--text-secondary)");
      if (r.icon) l.appendChild(icon(r.icon, "font-size:16px;vertical-align:-2px;margin-right:6px"));
      l.appendChild(document.createTextNode(r.label));
      row.appendChild(l);
      row.appendChild(el("span", "text-align:right;color:" + (r.tone ? TONE[r.tone] : "var(--text-primary)"), r.value));
      s.appendChild(row);
    });
  }

  function checks(card, list, title) {
    var s = section(card); heading(s, title);
    list.forEach(function (c) {
      var state = c.state || (c.ok === true ? "good" : c.ok === false ? "bad" : "muted");
      var ic = { good: "circle-check", bad: "circle-x", warn: "alert-circle", muted: "circle-dashed", info: "loader-2" }[state] || "circle";
      var row = el("div", "display:flex;justify-content:space-between;gap:12px;padding:4px 0");
      var l = el("span");
      l.appendChild(icon(ic, "color:" + TONE[state] + ";vertical-align:-2px;margin-right:6px"));
      l.appendChild(document.createTextNode(c.text || c.name));
      if (c.done) l.style.color = "var(--text-secondary)";
      row.appendChild(l);
      if (c.note) row.appendChild(el("span", "color:" + (state === "bad" ? TONE.bad : TONE.muted), c.note));
      s.appendChild(row);
    });
  }

  function bars(card, list, title) {
    var s = section(card); heading(s, title);
    list.forEach(function (b) {
      var max = b.max || 100, pct = Math.max(0, Math.min(100, Math.round((b.value / max) * 100)));
      var top = el("div", "display:flex;justify-content:space-between;padding:4px 0 3px");
      top.appendChild(el("span", "", b.label));
      top.appendChild(el("span", "color:var(--text-secondary)", b.text || (b.max ? b.value + " / " + max : pct + "%")));
      var track = el("div", "height:6px;border-radius:3px;background:var(--bg-neutral);overflow:hidden");
      track.setAttribute("role", "img");
      track.setAttribute("aria-label", b.label + " " + pct + "%");
      track.appendChild(el("div", "height:100%;width:" + pct + "%;background:" + TONE[b.tone || "good"]));
      s.appendChild(top); s.appendChild(track);
    });
  }

  function list(card, items, title) {
    var s = section(card); heading(s, title);
    items.forEach(function (t) {
      var row = el("div", "display:flex;gap:8px;padding:3px 0;line-height:1.5");
      row.appendChild(icon("point", "color:var(--text-secondary);margin-top:2px"));
      row.appendChild(el("span", "", t));
      s.appendChild(row);
    });
  }

  function timeline(card, items, title) {
    var s = section(card); heading(s, title);
    items.forEach(function (t, i) {
      var row = el("div", "display:flex;gap:10px;padding:4px 0");
      var dot = el("div", "width:10px;height:10px;border-radius:50%;margin-top:5px;flex:none;background:" + TONE[t.tone || (t.done ? "good" : "muted")]);
      row.appendChild(dot);
      var body = el("div", "min-width:0");
      body.appendChild(el("p", "margin:0;font-weight:500", t.title));
      if (t.when || t.note) body.appendChild(el("p", "margin:0;color:var(--text-secondary)", [t.when, t.note].filter(Boolean).join(" · ")));
      row.appendChild(body);
      s.appendChild(row);
    });
  }

  function options(card, opts) {
    var gr = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px");
    opts.forEach(function (o) {
      var b = el("div", "border-radius:12px;padding:12px;background:var(--surface-2);border:" +
        (o.recommended ? "2px solid var(--fill-accent)" : "0.5px solid var(--border)"));
      if (o.recommended) b.appendChild(badge(typeof o.recommended === "string" ? o.recommended : "Recommended", "info"));
      var h = el("div", "display:flex;align-items:center;gap:8px;margin-top:" + (o.recommended ? "8px" : "0"));
      if (o.icon) h.appendChild(icon(o.icon, "font-size:20px"));
      h.appendChild(el("span", "font-weight:500;font-size:15px", o.name));
      b.appendChild(h);
      if (o.note) b.appendChild(el("p", "margin:4px 0 0;font-size:13px;color:var(--text-secondary)", o.note));
      (o.pros || []).forEach(function (t) { b.appendChild(pc("check", "good", t)); });
      (o.cons || []).forEach(function (t) { b.appendChild(pc("x", "bad", t)); });
      gr.appendChild(b);
    });
    card.appendChild(gr);
    function pc(ic, tone, t) {
      var r = el("div", "display:flex;gap:6px;font-size:13px;padding-top:4px");
      r.appendChild(icon(ic, "color:" + TONE[tone] + ";margin-top:2px"));
      r.appendChild(el("span", "", t));
      return r;
    }
  }

  var SERIES = ["#378ADD", "#1D9E75", "#D85A30", "#7F77DD", "#BA7517"];
  function fmt(n) {
    var a = Math.abs(n);
    if (a >= 1e6) return Math.round(n / 1e5) / 10 + "M";
    if (a >= 1e3) return Math.round(n / 100) / 10 + "k";
    return String(Math.round(n * 100) / 100);
  }
  function chart(card, c) {
    var s = section(card); heading(s, c.title);
    var NS = "http://www.w3.org/2000/svg", W = 340, H = 190, L = 36, R = 8, T = 10, B = 28;
    var labels = c.labels || [], series = c.series || [];
    var all = [];
    series.forEach(function (sr) { all = all.concat(sr.values); });
    var max = c.max != null ? c.max : Math.max.apply(null, all.concat([0]));
    var min = c.min != null ? c.min : Math.min.apply(null, all.concat([0]));
    if (max === min) max = min + 1;
    var pw = W - L - R, ph = H - T - B;
    function y(v) { return T + ph - ((v - min) / (max - min)) * ph; }
    function n(tag, attrs, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (txt != null) e.textContent = String(txt);
      return e;
    }
    var svg = n("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img",
      "aria-label": (c.title || "Chart") + ": " + series.map(function (sr) {
        return sr.name + " " + sr.values.map(function (v, i) { return (labels[i] || i) + " " + fmt(v); }).join(", ");
      }).join("; ") });
    for (var i = 0; i <= 4; i++) {
      var v = min + ((max - min) * i) / 4, yy = y(v);
      svg.appendChild(n("line", { x1: L, x2: W - R, y1: yy, y2: yy, stroke: "currentColor", "stroke-opacity": "0.12", "stroke-width": "0.5" }));
      svg.appendChild(n("text", { x: L - 6, y: yy + 4, "text-anchor": "end", "font-size": "11", fill: "currentColor", "fill-opacity": "0.6" }, fmt(v)));
    }
    var step = pw / Math.max(labels.length, 1);
    labels.forEach(function (lb, i) {
      svg.appendChild(n("text", { x: L + step * i + step / 2, y: H - 8, "text-anchor": "middle", "font-size": "11", fill: "currentColor", "fill-opacity": "0.6" }, lb));
    });
    if (c.type === "line") {
      series.forEach(function (sr, si) {
        var col = SERIES[si % SERIES.length];
        var pts = sr.values.map(function (v, i) { return (L + step * i + step / 2) + "," + y(v); }).join(" ");
        svg.appendChild(n("polyline", { points: pts, fill: "none", stroke: col, "stroke-width": "2", "stroke-linejoin": "round" }));
        sr.values.forEach(function (v, i) {
          svg.appendChild(n("circle", { cx: L + step * i + step / 2, cy: y(v), r: "3", fill: col }));
        });
      });
    } else {
      var gw = step * 0.7, bw = gw / Math.max(series.length, 1), base = y(Math.max(min, 0));
      series.forEach(function (sr, si) {
        sr.values.forEach(function (v, i) {
          var x = L + step * i + (step - gw) / 2 + bw * si, yy = y(v);
          svg.appendChild(n("rect", { x: x + 1, y: Math.min(yy, base), width: Math.max(bw - 2, 1), height: Math.abs(base - yy), rx: "2", fill: SERIES[si % SERIES.length] }));
          if (c.values !== false && series.length === 1)
            svg.appendChild(n("text", { x: x + bw / 2, y: Math.min(yy, base) - 3, "text-anchor": "middle", "font-size": "11", fill: "currentColor" }, fmt(v)));
        });
      });
    }
    svg.style.color = "var(--text-primary)";
    s.appendChild(svg);
    if (series.length > 1) {
      var lg = el("div", "display:flex;flex-wrap:wrap;gap:12px;margin-top:4px;font-size:12px;color:var(--text-secondary)");
      series.forEach(function (sr, si) {
        var it = el("span", "display:inline-flex;align-items:center;gap:6px");
        it.appendChild(el("span", "width:10px;height:10px;border-radius:2px;background:" + SERIES[si % SERIES.length]));
        it.appendChild(document.createTextNode(sr.name));
        lg.appendChild(it);
      });
      s.appendChild(lg);
    }
  }

  function text(card, t) {
    card.appendChild(el("p", "margin:12px 0 0;font-size:14px;line-height:1.6;color:var(--text-secondary)", t));
  }

  function actions(card, acts) {
    var r = el("div", "display:flex;flex-wrap:wrap;gap:8px;margin-top:14px");
    acts.forEach(function (a) {
      var b = el("button", "flex:1 1 120px", a.label + (a.prompt ? " \u2197" : ""));
      b.type = "button";
      b.addEventListener("click", function () {
        if (a.prompt && typeof g.sendPrompt === "function") g.sendPrompt(a.prompt);
        else if (a.url && typeof g.openLink === "function") g.openLink(a.url);
        else if (a.url) g.open(a.url, "_blank", "noopener");
      });
      r.appendChild(b);
    });
    card.appendChild(r);
  }

  function render(type, d, target) {
    if (typeof type === "object") { target = d; d = type; type = d.type || "record"; }
    d = d || {};
    var p = PRESET[type] || {};
    var host = typeof target === "string" ? document.getElementById(target) :
      target || (document.currentScript && document.currentScript.previousElementSibling) || document.body;

    var wrap = el("div", "background:var(--bg-neutral);border-radius:12px;padding:12px");
    var card = el("div", "background:var(--surface-2);border-radius:12px;border:0.5px solid var(--border);padding:1rem 1.25rem;font-family:var(--font-sans);color:var(--text-primary)");
    wrap.appendChild(card);

    var sr = el("h2", "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)", d.summary || d.title || type);
    wrap.insertBefore(sr, card);

    header(card, d, p);
    if (d.text) text(card, d.text);
    if (d.stats) stats(card, d.stats);
    if (d.options) options(card, d.options);
    if (d.rows) rows(card, d.rows, d.rowsTitle);
    if (d.checks) checks(card, d.checks, d.checksTitle);
    if (d.bars) bars(card, d.bars, d.barsTitle);
    if (d.list) list(card, d.list, d.listTitle);
    if (d.timeline) timeline(card, d.timeline, d.timelineTitle);
    if (d.chart) chart(card, d.chart);
    if (d.actions) actions(card, d.actions);

    host.appendChild(wrap);
    return wrap;
  }

  g.Cards = { render: render, presets: Object.keys(PRESET), version: "1.1.0" };
})(window);
