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
    timeline:  { icon: "timeline", tone: "info" }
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
    if (d.actions) actions(card, d.actions);

    host.appendChild(wrap);
    return wrap;
  }

  g.Cards = { render: render, presets: Object.keys(PRESET), version: "1.0.0" };
})(window);
