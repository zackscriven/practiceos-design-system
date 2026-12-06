/* PracticeOS components. Built from components/src by scripts/build.mjs. */
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // components/src/core.jsx
  var core_exports = {};
  __export(core_exports, {
    Button: () => Button,
    Chip: () => Chip,
    ChoiceGroup: () => ChoiceGroup,
    Field: () => Field,
    Icon: () => Icon,
    IconButton: () => IconButton,
    Kicker: () => Kicker,
    LAYERS: () => LAYERS,
    LayerGlyph: () => LayerGlyph,
    Logo: () => Logo,
    Mark: () => Mark,
    Status: () => Status,
    usePopover: () => usePopover
  });
  var React = window.React;
  var LAYERS = ["human", "system", "foundation"];
  var ICONS = {
    tuck: /* @__PURE__ */ React.createElement("rect", { x: "3", y: "7", width: "10", height: "2.5", rx: "1.25", fill: "currentColor", stroke: "none" }),
    fill: /* @__PURE__ */ React.createElement("path", { d: "M3.5 6.5v-3h3M9.5 3.5h3v3M12.5 9.5v3h-3M6.5 12.5h-3v-3" }),
    restore: /* @__PURE__ */ React.createElement("path", { d: "M5.5 3.5h7v7M3.5 5.5h7v7h-7z" }),
    close: /* @__PURE__ */ React.createElement("path", { d: "M4.5 4.5l7 7M11.5 4.5l-7 7" }),
    copy: /* @__PURE__ */ React.createElement("g", null, /* @__PURE__ */ React.createElement("rect", { x: "5.5", y: "5.5", width: "8", height: "8", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 4 9.5h.5" })),
    check: /* @__PURE__ */ React.createElement("path", { d: "M3.5 8.5l3 3 6-7" }),
    menu: /* @__PURE__ */ React.createElement("g", { fill: "currentColor", stroke: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "2", y: "3", width: "12", height: "2.5", rx: "1.25" }), /* @__PURE__ */ React.createElement("rect", { x: "2", y: "6.75", width: "12", height: "2.5", rx: "1.25" }), /* @__PURE__ */ React.createElement("rect", { x: "2", y: "10.5", width: "12", height: "2.5", rx: "1.25" })),
    down: /* @__PURE__ */ React.createElement("path", { d: "M4 6.5l4 4 4-4" }),
    out: /* @__PURE__ */ React.createElement("path", { d: "M6.5 3.5h6v6M12.5 3.5l-8 8" }),
    search: /* @__PURE__ */ React.createElement("g", null, /* @__PURE__ */ React.createElement("rect", { x: "2.5", y: "2.5", width: "8", height: "8", rx: "2.5" }), /* @__PURE__ */ React.createElement("path", { d: "M10 10l3.5 3.5" }))
  };
  function Icon({ name, size = 16, label }) {
    return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": label ? void 0 : "true", role: label ? "img" : void 0, "aria-label": label }, ICONS[name] || null);
  }
  function Mark({ size = 32, ground = "ink" }) {
    return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 124 124", role: "img", "aria-label": "PracticeOS" }, /* @__PURE__ */ React.createElement("rect", { width: "124", height: "124", rx: "24", fill: ground === "surface" ? "#241B2E" : "#1C1523" }), /* @__PURE__ */ React.createElement("rect", { x: "12", y: "12", width: "100", height: "100", rx: "18", fill: "none", stroke: "#EFCB9D", strokeWidth: "2.5" }), /* @__PURE__ */ React.createElement("rect", { x: "34", y: "74", width: "56", height: "12", rx: "6", fill: "#554861" }), /* @__PURE__ */ React.createElement("rect", { x: "34", y: "56", width: "56", height: "12", rx: "6", fill: "#A78BC8" }), /* @__PURE__ */ React.createElement("rect", { x: "34", y: "38", width: "56", height: "12", rx: "6", fill: "#EFCB9D" }));
  }
  function Logo({ size = "md", tagline = true, href, kind = "lockup" }) {
    const s = { sm: { mark: 28, word: 18, chipW: 34, chipH: 22, chipF: 12, chipR: 6, tag: 8 }, md: { mark: 44, word: 26, chipW: 48, chipH: 30, chipF: 16, chipR: 8, tag: 9 }, lg: { mark: 96, word: 48, chipW: 86, chipH: 52, chipF: 28, chipR: 12, tag: 13 } }[size];
    const inner = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Mark, { size: s.mark }), kind === "lockup" && /* @__PURE__ */ React.createElement("span", { className: "pos-logo__word" }, /* @__PURE__ */ React.createElement("span", { className: "pos-logo__line", style: { fontSize: s.word, lineHeight: 1 } }, "Practice", /* @__PURE__ */ React.createElement("span", { className: "pos-logo__os", style: { width: s.chipW, height: s.chipH, borderRadius: s.chipR, fontSize: s.chipF } }, "OS")), tagline && size !== "sm" && /* @__PURE__ */ React.createElement("span", { className: "pos-logo__tag", style: { fontSize: s.tag } }, "THE OPERATING LAYER")));
    return href ? /* @__PURE__ */ React.createElement("a", { className: "pos-logo", href, "aria-label": "PracticeOS home" }, inner) : /* @__PURE__ */ React.createElement("span", { className: "pos-logo" }, inner);
  }
  function Chip({ label, size = "md", state = "idle", title }) {
    return /* @__PURE__ */ React.createElement("span", { className: "pos-chip", "data-size": size, "data-state": state, title, "aria-hidden": title ? void 0 : "true" }, label);
  }
  function Button({ variant = "primary", size = "md", icon, children, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("button", { type: "button", ...rest, className: ["pos-btn", "pos-btn--" + variant, className].filter(Boolean).join(" "), "data-size": size }, icon && /* @__PURE__ */ React.createElement(Icon, { name: icon }), children);
  }
  function IconButton({ icon, label, ...rest }) {
    return /* @__PURE__ */ React.createElement("button", { type: "button", className: "pos-iconbtn", "aria-label": label, title: label, ...rest }, /* @__PURE__ */ React.createElement(Icon, { name: icon }));
  }
  function Kicker({ children, tone, pip }) {
    return /* @__PURE__ */ React.createElement("span", { className: "pos-kicker", "data-tone": tone }, pip && /* @__PURE__ */ React.createElement("span", { className: "pos-pip", style: pip === true ? void 0 : { color: `var(--${pip})` } }), children);
  }
  function Status({ tone = "live", children }) {
    return /* @__PURE__ */ React.createElement("span", { className: "pos-status", "data-tone": tone, role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "pos-pip" }), children);
  }
  function LayerGlyph({ layer = "system", size = 16 }) {
    const h = Math.round(size * 0.875);
    return /* @__PURE__ */ React.createElement("svg", { className: "pos-glyph", width: size, height: h, viewBox: "0 0 16 14", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("rect", { x: "0", y: "0", width: "16", height: "3", rx: "1.5", "data-lit": layer === "human" ? "human" : void 0 }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "5.5", width: "16", height: "3", rx: "1.5", "data-lit": layer === "system" ? "system" : void 0 }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "11", width: "16", height: "3", rx: "1.5", "data-lit": layer === "foundation" ? "foundation" : void 0 }));
  }
  function Field({ label, hint, error, id, ...rest }) {
    const fid = id || "f-" + String(label).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return /* @__PURE__ */ React.createElement("div", { className: "pos-field" }, /* @__PURE__ */ React.createElement("label", { className: "pos-field__label", htmlFor: fid }, label), /* @__PURE__ */ React.createElement("input", { id: fid, className: "pos-input", "aria-invalid": error ? "true" : void 0, "aria-describedby": hint || error ? fid + "-d" : void 0, ...rest }), error ? /* @__PURE__ */ React.createElement("span", { id: fid + "-d", className: "pos-field__error" }, error) : hint ? /* @__PURE__ */ React.createElement("span", { id: fid + "-d", className: "pos-field__hint" }, hint) : null);
  }
  function ChoiceGroup({ legend, name, options, value, onChange }) {
    const [v, setV] = React.useState(value != null ? value : null);
    const cur = value !== void 0 && onChange ? value : v;
    return /* @__PURE__ */ React.createElement("fieldset", { className: "pos-choices" }, legend && /* @__PURE__ */ React.createElement("legend", null, legend), options.map((o) => /* @__PURE__ */ React.createElement("label", { key: o, className: "pos-choice" }, /* @__PURE__ */ React.createElement("input", { type: "radio", name, value: o, checked: cur === o, onChange: () => {
      setV(o);
      onChange && onChange(o);
    } }), o)));
  }
  function usePopover() {
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef(null);
    React.useEffect(() => {
      if (!open) return;
      const onDown = (e) => {
        if (ref.current && !ref.current.contains(e.target)) setOpen(false);
      };
      const onKey = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("pointerdown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("pointerdown", onDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);
    return { open, setOpen, ref };
  }

  // components/src/shell.jsx
  var shell_exports = {};
  __export(shell_exports, {
    AccountMenu: () => AccountMenu,
    CommandLine: () => CommandLine,
    DEFAULT_COMMANDS: () => DEFAULT_COMMANDS,
    Desk: () => Desk,
    DeskContext: () => DeskContext,
    LayerBar: () => LayerBar,
    LiveDesk: () => LiveDesk,
    Meter: () => Meter,
    MinutesChip: () => MinutesChip,
    PaceMeter: () => PaceMeter,
    Stack: () => Stack,
    Tabs: () => Tabs,
    Window: () => Window,
    useDesk: () => useDesk,
    useWindows: () => useWindows
  });
  var React2 = window.React;
  function Tabs({ tabs, value, onChange, idBase = "tab" }) {
    const refs = React2.useRef([]);
    const onKey = (e, i) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (i + d + tabs.length) % tabs.length;
      onChange(tabs[n]);
      refs.current[n] && refs.current[n].focus();
    };
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-tabs", role: "tablist" }, tabs.map((t, i) => /* @__PURE__ */ React2.createElement("button", { key: t, ref: (el) => refs.current[i] = el, role: "tab", id: idBase + "-" + i, "aria-selected": value === t, tabIndex: value === t ? 0 : -1, className: "pos-tab", onClick: () => onChange(t), onKeyDown: (e) => onKey(e, i) }, t)));
  }
  function Window({
    title,
    layer = "system",
    path,
    focused = true,
    tabs,
    tab,
    defaultTab,
    onTab,
    children,
    flush,
    controls = true,
    onClose,
    onTuck,
    onFill,
    filled,
    draggable,
    resizable,
    lifted,
    onBarPointerDown,
    onCornerPointerDown,
    onBarKeyDown,
    onActivate,
    style,
    id
  }) {
    const [own, setOwn] = React2.useState(defaultTab || tabs && tabs[0]);
    const cur = tab !== void 0 ? tab : own;
    const setTab = (t) => {
      setOwn(t);
      onTab && onTab(t);
    };
    const base = id || "win-" + String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const body = typeof children === "function" ? children(cur) : children;
    return /* @__PURE__ */ React2.createElement("section", { className: "pos-win", style, "data-focused": focused ? "true" : "false", "data-draggable": draggable ? "true" : void 0, "data-resizable": resizable ? "true" : void 0, "data-lifted": lifted ? "true" : void 0, "aria-labelledby": base + "-t", onPointerDownCapture: onActivate, onFocusCapture: onActivate }, /* @__PURE__ */ React2.createElement("header", { className: "pos-win__bar", onPointerDown: onBarPointerDown, onKeyDown: onBarKeyDown, tabIndex: draggable ? 0 : void 0, "aria-label": draggable ? title + " window. Arrow keys move it." : void 0 }, /* @__PURE__ */ React2.createElement(LayerGlyph, { layer }), /* @__PURE__ */ React2.createElement("h2", { id: base + "-t", className: "pos-win__title", style: { margin: 0 } }, title), path && /* @__PURE__ */ React2.createElement("span", { className: "pos-win__path" }, path), controls && /* @__PURE__ */ React2.createElement("div", { className: "pos-win__ctrls" }, /* @__PURE__ */ React2.createElement(IconButton, { icon: "tuck", label: "Tuck " + title + " into the Stack", onClick: onTuck }), /* @__PURE__ */ React2.createElement(IconButton, { icon: filled ? "restore" : "fill", label: filled ? "Restore size" : "Fill the desk", onClick: onFill }), /* @__PURE__ */ React2.createElement(IconButton, { icon: "close", label: "Close " + title, onClick: onClose }))), tabs && /* @__PURE__ */ React2.createElement(Tabs, { tabs, value: cur, onChange: setTab, idBase: base + "-tab" }), /* @__PURE__ */ React2.createElement("div", { className: "pos-win__body", "data-flush": flush ? "true" : void 0, role: tabs ? "tabpanel" : void 0, "aria-labelledby": tabs ? base + "-tab-" + tabs.indexOf(cur) : void 0 }, body), /* @__PURE__ */ React2.createElement("span", { className: "pos-win__corner", onPointerDown: onCornerPointerDown, "aria-hidden": "true" }));
  }
  function useWindows(initial, { minW = 360, minH = 280 } = {}) {
    const areaRef = React2.useRef(null);
    const [wins, setWins] = React2.useState(() => initial.map((w, i) => ({ open: true, z: i + 1, ...w })));
    const [focused, setFocused] = React2.useState(() => {
      const open = initial.map((w, i) => ({ z: i + 1, ...w })).filter((w) => w.open !== false).sort((a, b) => b.z - a.z);
      return open.length ? open[0].id : null;
    });
    const [lifted, setLifted] = React2.useState(null);
    const winsRef = React2.useRef(wins);
    winsRef.current = wins;
    const bounds = () => {
      const el = areaRef.current;
      return el ? { W: el.clientWidth, H: el.clientHeight } : { W: 4e3, H: 4e3 };
    };
    const snap = (v) => Math.round(v / 8) * 8;
    const update = (id, fn) => setWins((ws) => ws.map((w) => w.id === id ? { ...w, ...fn(w) } : w));
    const raise = (id) => {
      setWins((ws) => {
        const top = Math.max(0, ...ws.map((w) => w.z));
        return ws.map((w) => w.id === id ? { ...w, open: true, tucked: false, z: w.z === top ? w.z : top + 1 } : w);
      });
      setFocused(id);
    };
    const clampPos = (w, x, y) => {
      const { W, H } = bounds();
      return { x: Math.min(Math.max(0, x), Math.max(0, W - w.w)), y: Math.min(Math.max(0, y), Math.max(0, H - 44)) };
    };
    const drag = (id, e, mode) => {
      if (e.button !== 0) return;
      if (mode === "move" && e.target.closest && e.target.closest("button")) return;
      e.preventDefault();
      const w0 = winsRef.current.find((x) => x.id === id);
      if (!w0) return;
      raise(id);
      const start = w0.filled && w0.prev ? { ...w0, ...w0.prev } : { ...w0 };
      const sx = e.clientX, sy = e.clientY;
      setLifted(id);
      const move = (ev) => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (mode === "move") update(id, (cur) => ({ w: start.w, h: start.h, ...clampPos({ ...cur, w: start.w }, snap(start.x + dx), snap(start.y + dy)), filled: false }));
        else {
          const { W, H } = bounds();
          update(id, (cur) => ({ w: Math.min(Math.max(minW, snap(start.w + dx)), W - cur.x), h: Math.min(Math.max(minH, snap(start.h + dy)), H - cur.y), filled: false }));
        }
      };
      const up = () => {
        setLifted(null);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    const keyMove = (id, e) => {
      const step = e.shiftKey ? 32 : 8;
      const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!d || e.target !== e.currentTarget) return;
      e.preventDefault();
      update(id, (cur) => clampPos(cur, cur.x + d[0], cur.y + d[1]));
    };
    const topOpen = (ws, except) => ws.filter((w) => w.open && !w.tucked && w.id !== except).sort((a, b) => b.z - a.z)[0];
    const hide = (id, tucked) => {
      setWins((ws) => {
        const next = ws.map((w) => w.id === id ? { ...w, open: tucked, tucked } : w);
        const t = topOpen(next, id);
        setFocused(t ? t.id : null);
        return next;
      });
    };
    const fill = (id) => {
      const { W, H } = bounds();
      update(id, (w) => w.filled ? { ...w.prev, filled: false, prev: null } : { prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: 0, y: 0, w: W, h: H, filled: true });
      raise(id);
    };
    const windowProps = (w) => ({
      focused: focused === w.id,
      lifted: lifted === w.id,
      draggable: true,
      resizable: true,
      filled: !!w.filled,
      onActivate: () => {
        if (focused !== w.id) raise(w.id);
      },
      onBarPointerDown: (e) => drag(w.id, e, "move"),
      onCornerPointerDown: (e) => drag(w.id, e, "size"),
      onBarKeyDown: (e) => keyMove(w.id, e),
      onClose: () => hide(w.id, false),
      onTuck: () => hide(w.id, true),
      onFill: () => fill(w.id),
      style: { position: "absolute", left: w.x, top: w.y, width: w.w, height: w.h, zIndex: 10 + w.z }
    });
    return { areaRef, wins, focused, raise, windowProps };
  }
  function Stack({ items, openIds = [], focusedId, onSelect, label = "Stack" }) {
    const order = ["foundation", "system", "human"];
    const groups = order.map((l) => items.filter((i) => (i.layer || "system") === l)).filter((g) => g.length);
    return /* @__PURE__ */ React2.createElement("nav", { className: "pos-stack", "aria-label": label }, groups.map((g, gi) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: gi }, gi > 0 && /* @__PURE__ */ React2.createElement("span", { className: "pos-stack__sep", "aria-hidden": "true" }), g.map((it) => {
      const isOpen = openIds.includes(it.id);
      const isFocused = focusedId === it.id;
      return /* @__PURE__ */ React2.createElement("button", { key: it.id, type: "button", className: "pos-stack__item", "aria-current": isFocused ? "true" : void 0, "aria-pressed": isOpen, onClick: () => onSelect && onSelect(it.id) }, /* @__PURE__ */ React2.createElement(Chip, { label: it.chip, state: isFocused ? "focused" : isOpen ? "open" : "idle" }), it.label);
    }))));
  }
  function Meter({ label, used, limit, unit = "" }) {
    const r = limit ? used / limit : 0;
    const level = r >= 1 ? "full" : r >= 0.8 ? "near" : "ok";
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-meter", "data-level": level }, /* @__PURE__ */ React2.createElement("div", { className: "pos-meter__head" }, /* @__PURE__ */ React2.createElement("span", null, label), /* @__PURE__ */ React2.createElement("span", { className: "pos-meter__value" }, used.toLocaleString(), " / ", limit.toLocaleString(), unit ? " " + unit : "")), /* @__PURE__ */ React2.createElement("div", { className: "pos-meter__track", role: "meter", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": limit, "aria-valuenow": used }, /* @__PURE__ */ React2.createElement("div", { className: "pos-meter__fill", style: { width: Math.min(100, r * 100) + "%" } })));
  }
  function PaceMeter({ meters, resetsIn, cooldown, defaultOpen = false, align = "right" }) {
    const pop = usePopover();
    React2.useEffect(() => {
      if (defaultOpen) pop.setOpen(true);
    }, []);
    const pct = Math.round(Math.max(...meters.map((m) => m.used / m.limit)) * 100);
    const level = pct >= 100 ? "full" : pct >= 80 ? "near" : "ok";
    const text = level === "full" ? "COOLDOWN " + (cooldown || "") : "PACE " + pct + "%";
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-anchor", ref: pop.ref }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "pos-pace", "data-level": level, "aria-expanded": pop.open, "aria-haspopup": "dialog", onClick: () => pop.setOpen(!pop.open) }, text.trim(), /* @__PURE__ */ React2.createElement("span", { className: "pos-pace__mini", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("span", { style: { width: Math.min(100, pct) + "%" } }))), pop.open && /* @__PURE__ */ React2.createElement("div", { className: "pos-pop", role: "dialog", "aria-label": "Pace", style: { top: "calc(100% + 8px)", [align]: 0, width: 340 } }, /* @__PURE__ */ React2.createElement("div", { className: "pos-col", style: { gap: 14 } }, /* @__PURE__ */ React2.createElement(Kicker, null, "Pace · rolling windows"), /* @__PURE__ */ React2.createElement("p", { style: { margin: 0, fontSize: 14, lineHeight: "22px", fontWeight: 600, color: "var(--text-muted)" } }, "Pace keeps the system quick for everyone. If you reach it, you cool down for a short while. Waiting is never charged."), meters.map((m) => /* @__PURE__ */ React2.createElement(Meter, { key: m.label, ...m })), resetsIn && /* @__PURE__ */ React2.createElement("span", { className: "pos-meter__value" }, level === "full" ? "Back to full pace in " : "Resets in ", resetsIn))));
  }
  function MinutesChip({ parts, onAdd, lowAt = 60, defaultOpen = false, align = "right" }) {
    const pop = usePopover();
    React2.useEffect(() => {
      if (defaultOpen) pop.setOpen(true);
    }, []);
    const total = parts.reduce((s, p) => s + p.value, 0);
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-anchor", ref: pop.ref }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "pos-minutes", "data-level": total <= lowAt ? "low" : "ok", "aria-expanded": pop.open, "aria-haspopup": "dialog", onClick: () => pop.setOpen(!pop.open) }, /* @__PURE__ */ React2.createElement("span", { className: "pos-pip" }), total.toLocaleString(), " MIN"), pop.open && /* @__PURE__ */ React2.createElement("div", { className: "pos-pop", role: "dialog", "aria-label": "Minutes balance", style: { top: "calc(100% + 8px)", [align]: 0, width: 320 } }, /* @__PURE__ */ React2.createElement("div", { className: "pos-col", style: { gap: 14 } }, /* @__PURE__ */ React2.createElement(Kicker, null, "Minutes left"), /* @__PURE__ */ React2.createElement("div", { style: { fontSize: 39, lineHeight: "40px", fontWeight: 800 } }, total.toLocaleString(), /* @__PURE__ */ React2.createElement("span", { className: "pos-meter__value", style: { marginLeft: 8 } }, "MIN")), /* @__PURE__ */ React2.createElement("div", { className: "pos-segbar", role: "img", "aria-label": parts.map((p) => p.label + " " + p.value).join(", ") }, parts.filter((p) => p.value > 0).map((p) => /* @__PURE__ */ React2.createElement("span", { key: p.label, style: { flex: p.value, background: `var(--${p.color})` } }))), /* @__PURE__ */ React2.createElement("ul", { className: "pos-legend" }, parts.map((p) => /* @__PURE__ */ React2.createElement("li", { key: p.label }, /* @__PURE__ */ React2.createElement("span", { className: "pos-legend__swatch", style: { background: `var(--${p.color})` } }), /* @__PURE__ */ React2.createElement("span", null, p.label, /* @__PURE__ */ React2.createElement("span", { className: "pos-legend__sub" }, p.sub)), /* @__PURE__ */ React2.createElement("span", { className: "pos-legend__num" }, p.value.toLocaleString())))), /* @__PURE__ */ React2.createElement(Button, { variant: "primary", onClick: onAdd }, "Add minutes"))));
  }
  function AccountMenu({ initials = "ME", email, items = ["My account", "Billing", "Resources", "Sign out"], onSelect }) {
    const pop = usePopover();
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-anchor", ref: pop.ref }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "pos-iconbtn", style: { width: "auto", height: "auto", padding: 2, borderRadius: "var(--radius-md)" }, "aria-label": "Account menu", "aria-expanded": pop.open, onClick: () => pop.setOpen(!pop.open) }, /* @__PURE__ */ React2.createElement(Chip, { label: initials, size: "sm", state: pop.open ? "open" : "idle" })), pop.open && /* @__PURE__ */ React2.createElement("div", { className: "pos-pop", role: "menu", style: { top: "calc(100% + 8px)", right: 0, width: 240, padding: 6 } }, email && /* @__PURE__ */ React2.createElement("div", { className: "pos-meter__value", style: { padding: "8px 10px 10px" } }, email), items.map((i) => /* @__PURE__ */ React2.createElement("button", { key: i, role: "menuitem", type: "button", className: "pos-cmd-item", onClick: () => {
      pop.setOpen(false);
      onSelect && onSelect(i);
    }, style: { display: "block", width: "100%", textAlign: "left", padding: "9px 10px", border: 0, background: "none", borderRadius: "var(--radius-sm)", color: i === "Sign out" ? "var(--text-muted)" : "var(--text)", font: "700 15px/20px var(--font-sans)", cursor: "pointer" }, onMouseEnter: (e) => e.currentTarget.style.background = "var(--hairline)", onMouseLeave: (e) => e.currentTarget.style.background = "none" }, i))));
  }
  function LayerBar({ children, logo }) {
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-layerbar" }, logo || /* @__PURE__ */ React2.createElement(Logo, { size: "sm" }), /* @__PURE__ */ React2.createElement("span", { className: "pos-layerbar__spacer" }), children);
  }
  var DEFAULT_COMMANDS = [
    { cmd: "/usage", hint: "Open usage for the focused window" },
    { cmd: "/minutes", hint: "Show your balance" },
    { cmd: "/pace", hint: "Where you are against pace" },
    { cmd: "/plans", hint: "Compare plans" },
    { cmd: "/open", hint: "Open a window by name" },
    { cmd: "/help", hint: "Everything you can type" }
  ];
  function CommandLine({ placeholder = "Ask PracticeOS, or type / for commands", commands = DEFAULT_COMMANDS, onRun, inputRef, defaultValue = "" }) {
    const [v, setV] = React2.useState(defaultValue);
    const [sel, setSel] = React2.useState(0);
    const list = v.startsWith("/") ? commands.filter((c) => c.cmd.startsWith(v.split(" ")[0]) || v.split(" ")[0] === "/") : [];
    const run = (text) => {
      onRun && onRun(text);
      setV("");
      setSel(0);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setV("");
        return;
      }
      if (!list.length) {
        if (e.key === "Enter" && v.trim()) run(v.trim());
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSel((sel + 1) % list.length);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((sel - 1 + list.length) % list.length);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const c = list[sel];
        if (c.cmd === "/open" && !v.includes(" ")) setV("/open ");
        else if (v.includes(" ")) run(v.trim());
        else run(c.cmd);
      }
    };
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-cmd", role: "search" }, /* @__PURE__ */ React2.createElement(LayerGlyph, { layer: "system" }), /* @__PURE__ */ React2.createElement("input", { ref: inputRef, value: v, onChange: (e) => {
      setV(e.target.value);
      setSel(0);
    }, onKeyDown: onKey, placeholder, "aria-label": "Command line", "aria-expanded": list.length > 0, "aria-controls": "pos-cmd-list", role: "combobox", "aria-autocomplete": "list" }), /* @__PURE__ */ React2.createElement("span", { className: "pos-kbd", "aria-hidden": "true" }, "/"), list.length > 0 && /* @__PURE__ */ React2.createElement("ul", { id: "pos-cmd-list", role: "listbox", className: "pos-cmd__list pos-pop" }, list.map((c, i) => /* @__PURE__ */ React2.createElement("li", { key: c.cmd, role: "option", "aria-selected": i === sel, onMouseDown: (e) => {
      e.preventDefault();
      c.cmd === "/open" ? setV("/open ") : run(c.cmd);
    } }, c.cmd, /* @__PURE__ */ React2.createElement("span", null, c.hint)))));
  }
  var DeskContext = React2.createContext({ open: () => {
  } });
  var useDesk = () => React2.useContext(DeskContext);
  function Desk({ windows, pace, minutes, account, onCommand, footLinks = ["Docs", "Referrals", "Terms", "Privacy"], emptyText = "Nothing open. Pick something from the Stack, or type / below." }) {
    const { areaRef, wins, focused, raise, windowProps } = useWindows(windows);
    const inputRef = React2.useRef(null);
    React2.useEffect(() => {
      const onKey = (e) => {
        const t = e.target;
        if (e.key === "/" && !(t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) {
          e.preventDefault();
          inputRef.current && inputRef.current.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, []);
    const run = (text) => {
      const m = /^\/open\s+(.+)$/i.exec(text);
      if (m) {
        const q = m[1].toLowerCase();
        const w = wins.find((x) => x.id === q || x.title.toLowerCase().startsWith(q));
        if (w) raise(w.id);
      }
      onCommand && onCommand(text);
    };
    const shown = wins.filter((w) => w.open && !w.tucked);
    return /* @__PURE__ */ React2.createElement(DeskContext.Provider, { value: { open: raise } }, /* @__PURE__ */ React2.createElement("div", { className: "pos-desk" }, /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__frame" }, /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__bar" }, /* @__PURE__ */ React2.createElement(LayerBar, null, pace && /* @__PURE__ */ React2.createElement(PaceMeter, { ...pace }), minutes && /* @__PURE__ */ React2.createElement(MinutesChip, { ...minutes }), account && /* @__PURE__ */ React2.createElement(AccountMenu, { ...account, onSelect: (item) => {
      const id = { "My account": "account", Billing: "billing", Resources: "resources" }[item];
      if (id && wins.some((w) => w.id === id)) raise(id);
      if (account.onSelect) account.onSelect(item);
    } }))), /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__stack" }, /* @__PURE__ */ React2.createElement(Stack, { items: wins.filter((w) => w.stack !== false).map((w) => ({ id: w.id, label: w.stackLabel || w.title, chip: w.chip, layer: w.layer })), openIds: wins.filter((w) => w.open).map((w) => w.id), focusedId: focused, onSelect: raise })), /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__area", ref: areaRef }, shown.length === 0 && /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__empty" }, /* @__PURE__ */ React2.createElement("p", { style: { maxWidth: 320 } }, emptyText)), shown.map((w) => /* @__PURE__ */ React2.createElement(Window, { key: w.id, id: "w-" + w.id, title: w.title, layer: w.layer, path: w.path, tabs: w.tabs, flush: w.flush, ...windowProps(w) }, w.render)), /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__foot" }, footLinks.map((l) => typeof l === "string" ? /* @__PURE__ */ React2.createElement("a", { key: l, href: "#" }, l) : /* @__PURE__ */ React2.createElement("a", { key: l.label, href: l.href || "#", onClick: (e) => {
      if (l.open) {
        e.preventDefault();
        raise(l.open);
      }
    } }, l.label))), /* @__PURE__ */ React2.createElement("div", { className: "pos-desk__cmd" }, /* @__PURE__ */ React2.createElement(CommandLine, { onRun: run, inputRef }), /* @__PURE__ */ React2.createElement(Button, { variant: "human", size: "sm", style: { height: 48, borderRadius: "var(--radius-lg)" }, onClick: () => onCommand && onCommand("talk") }, "Talk to a person"))))));
  }
  function LiveDesk({ windows, height = 520, minW = 240, minH = 160, ground }) {
    const { areaRef, wins, windowProps } = useWindows(windows, { minW, minH });
    return /* @__PURE__ */ React2.createElement("div", { className: "pos-stage", "data-ground": ground, style: { height } }, /* @__PURE__ */ React2.createElement("div", { ref: areaRef, style: { position: "absolute", inset: 24, zIndex: 1 } }, wins.filter((w) => w.open && !w.tucked).map((w) => /* @__PURE__ */ React2.createElement(Window, { key: w.id, id: "lw-" + w.id, title: w.title, layer: w.layer, path: w.path, tabs: w.tabs, flush: w.flush, ...windowProps(w), controls: false }, w.render))));
  }

  // components/src/data.jsx
  var data_exports = {};
  __export(data_exports, {
    Box: () => Box,
    CodeBox: () => CodeBox,
    KeyRow: () => KeyRow,
    Ladder: () => Ladder,
    MemberRow: () => MemberRow,
    PRODUCT_TABS: () => PRODUCT_TABS,
    PlanCard: () => PlanCard,
    PlanStrip: () => PlanStrip,
    ProductPanels: () => ProductPanels,
    Receipt: () => Receipt,
    ResourceGrid: () => ResourceGrid,
    StartHere: () => StartHere,
    StatGrid: () => StatGrid,
    StatTile: () => StatTile,
    Steps: () => Steps,
    UnitSlider: () => UnitSlider,
    UsageChart: () => UsageChart,
    maskKey: () => maskKey,
    sampleUsage: () => sampleUsage
  });
  var React3 = window.React;
  function StatTile({ label, value, unit, note, tone }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-stat" }, /* @__PURE__ */ React3.createElement(Kicker, null, label), /* @__PURE__ */ React3.createElement("div", { className: "pos-stat__value" }, value, unit && /* @__PURE__ */ React3.createElement("small", null, unit)), note && /* @__PURE__ */ React3.createElement("div", { className: "pos-stat__note", "data-tone": tone }, note));
  }
  function StatGrid({ stats }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-stats" }, stats.map((s) => /* @__PURE__ */ React3.createElement(StatTile, { key: s.label, ...s })));
  }
  function sampleUsage(n = 30, seed = 7) {
    let s = seed;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const start = new Date(Date.UTC(2026, 10, 5));
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return Array.from({ length: n }, (_, i) => {
      const d = new Date(start.getTime() + i * 864e5);
      const wk = d.getUTCDay() === 0 || d.getUTCDay() === 6;
      const charged = wk ? Math.round(rnd() * 8) : Math.round(14 + rnd() * 34 + i * 0.5);
      const free = rnd() > 0.55 ? Math.round(1 + rnd() * 6) : 0;
      return { date: M[d.getUTCMonth()] + " " + d.getUTCDate(), charged, free };
    });
  }
  function niceMax(v) {
    const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, v))));
    const half = p / 2;
    return Math.max(half * 2, Math.ceil(v / half) * half);
  }
  function topRounded(x, y, w, h, r) {
    r = Math.min(r, w / 2, h);
    return `M${x},${y + h}L${x},${y + r}Q${x},${y} ${x + r},${y}L${x + w - r},${y}Q${x + w},${y} ${x + w},${y + r}L${x + w},${y + h}Z`;
  }
  function UsageChart({ data, unit = "min", height: hProp, title = "Minutes per day · last 30 days", sample = false, compact = false }) {
    const height = hProp || (compact ? 104 : 188);
    const wrap = React3.useRef(null);
    const [W, setW] = React3.useState(560);
    const [active, setActive] = React3.useState(null);
    const [table, setTable] = React3.useState(false);
    React3.useEffect(() => {
      const el = wrap.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.floor(e.contentRect.width))));
      ro.observe(el);
      return () => ro.disconnect();
    }, [table]);
    const padL = 36, padB = 24, padT = 8;
    const plotW = W - padL, plotH = height - padB - padT;
    const max = niceMax(Math.max(1, ...data.map((d) => d.charged + d.free)));
    const base = padT + plotH;
    const band = plotW / data.length;
    const bw = Math.min(24, Math.max(3, Math.floor(band * 0.62)));
    const sy = (v) => v / max * plotH;
    const ticks = [0, max / 2, max];
    const totC = data.reduce((s, d) => s + d.charged, 0), totF = data.reduce((s, d) => s + d.free, 0);
    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActive((a2) => Math.min(data.length - 1, (a2 != null ? a2 : -1) + 1));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActive((a2) => Math.max(0, (a2 != null ? a2 : data.length) - 1));
      }
      if (e.key === "Escape") setActive(null);
    };
    const tipLeft = active == null ? 0 : Math.min(Math.max(8, padL + active * band + band / 2 + 12), W - 150);
    const a = active == null ? null : data[active];
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-chart", "data-hovering": active != null ? "true" : "false" }, /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__head", style: compact ? { marginBottom: 8 } : void 0 }, !compact && /* @__PURE__ */ React3.createElement(Kicker, { tone: "text" }, title), /* @__PURE__ */ React3.createElement("ul", { className: "pos-chart__keys" }, /* @__PURE__ */ React3.createElement("li", null, /* @__PURE__ */ React3.createElement("span", { className: "pos-legend__swatch", style: { background: "var(--chart-charged)" } }), compact ? "Charged" : "Charged · finished work"), /* @__PURE__ */ React3.createElement("li", null, /* @__PURE__ */ React3.createElement("span", { className: "pos-legend__swatch", style: { background: "var(--chart-free)" } }), compact ? "Free" : "Free · nothing made")), !compact && /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__tools" }, /* @__PURE__ */ React3.createElement(Button, { variant: "quiet", size: "sm", "aria-pressed": table, onClick: () => setTable(!table) }, table ? "Chart" : "Table"))), table ? /* @__PURE__ */ React3.createElement("div", { className: "pos-table__wrap" }, /* @__PURE__ */ React3.createElement("table", { className: "pos-table" }, /* @__PURE__ */ React3.createElement("thead", null, /* @__PURE__ */ React3.createElement("tr", null, /* @__PURE__ */ React3.createElement("th", null, "Date"), /* @__PURE__ */ React3.createElement("th", null, "Charged (", unit, ")"), /* @__PURE__ */ React3.createElement("th", null, "Free (", unit, ")"))), /* @__PURE__ */ React3.createElement("tbody", null, data.map((d) => /* @__PURE__ */ React3.createElement("tr", { key: d.date }, /* @__PURE__ */ React3.createElement("td", null, d.date), /* @__PURE__ */ React3.createElement("td", null, d.charged), /* @__PURE__ */ React3.createElement("td", null, d.free)))))) : /* @__PURE__ */ React3.createElement("div", { ref: wrap, style: { position: "relative" } }, /* @__PURE__ */ React3.createElement("svg", { height, viewBox: `0 0 ${W} ${height}`, tabIndex: 0, role: "img", "aria-label": `${title}. ${totC} ${unit} charged, ${totF} ${unit} free. Use the arrow keys to read each day.`, onKeyDown: onKey, onFocus: () => setActive((x) => x != null ? x : data.length - 1), onBlur: () => setActive(null), onPointerLeave: () => setActive(null) }, ticks.map((t) => /* @__PURE__ */ React3.createElement("g", { key: t }, /* @__PURE__ */ React3.createElement("line", { className: t === 0 ? "pos-chart__base" : "pos-chart__grid", x1: padL, x2: W, y1: Math.round(base - sy(t)) + 0.5, y2: Math.round(base - sy(t)) + 0.5 }), /* @__PURE__ */ React3.createElement("text", { className: "pos-chart__tick", x: padL - 8, y: base - sy(t) + 4, textAnchor: "end" }, t.toLocaleString()))), data.map((d, i) => {
      const x = padL + i * band + (band - bw) / 2;
      const hc = sy(d.charged), hf = sy(d.free);
      const gap = hc > 0 && hf > 0 ? 2 : 0;
      return /* @__PURE__ */ React3.createElement("g", { key: i, className: "pos-chart__col", "data-active": active === i ? "true" : "false" }, hc > 0 && (hf > 0 ? /* @__PURE__ */ React3.createElement("rect", { className: "pos-chart__charged", x, y: base - hc, width: bw, height: hc }) : /* @__PURE__ */ React3.createElement("path", { className: "pos-chart__charged", d: topRounded(x, base - hc, bw, hc, 4) })), hf > 0 && /* @__PURE__ */ React3.createElement("path", { className: "pos-chart__free", d: topRounded(x, base - hc - gap - hf, bw, hf, 4) }), /* @__PURE__ */ React3.createElement("rect", { x: padL + i * band, y: padT, width: band, height: plotH, fill: "transparent", onPointerEnter: () => setActive(i), onPointerMove: () => setActive(i) }));
    }), [0, Math.floor(data.length / 2), data.length - 1].map((i) => /* @__PURE__ */ React3.createElement("text", { key: "x" + i, className: "pos-chart__tick", x: padL + i * band + band / 2, y: height - 6, textAnchor: i === 0 ? "start" : i === data.length - 1 ? "end" : "middle" }, data[i].date))), a && /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__tip", style: { left: tipLeft, top: 0 }, "aria-live": "polite" }, /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__tip-date" }, a.date), /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__tip-row" }, /* @__PURE__ */ React3.createElement("span", { className: "pos-chart__tip-key", style: { background: "var(--chart-charged)" } }), /* @__PURE__ */ React3.createElement("b", null, a.charged, " ", unit), /* @__PURE__ */ React3.createElement("span", null, "charged")), /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__tip-row" }, /* @__PURE__ */ React3.createElement("span", { className: "pos-chart__tip-key", style: { background: "var(--chart-free)" } }), /* @__PURE__ */ React3.createElement("b", null, a.free, " ", unit), /* @__PURE__ */ React3.createElement("span", null, "free")))), !compact && /* @__PURE__ */ React3.createElement("div", { className: "pos-chart__note" }, "Charged only for finished work. Free when nothing was made.", sample ? " · SAMPLE DATA" : ""));
  }
  function PlanStrip({ plan: plan2 = "Free", note = "FREE MINUTES NEVER EXPIRE", cta = "See plans", onCta }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-planstrip" }, /* @__PURE__ */ React3.createElement(Kicker, null, "Your plan"), /* @__PURE__ */ React3.createElement("span", { className: "pos-planstrip__name" }, plan2), /* @__PURE__ */ React3.createElement("span", { className: "pos-planstrip__note" }, note), /* @__PURE__ */ React3.createElement(Button, { variant: "secondary", size: "sm", onClick: onCta }, cta));
  }
  function PlanCard({ name, price, per = "/ MO", unit, who, points = [], cta = "Choose plan", ctaVariant, featured, featuredLabel = "Most chosen", onCta }) {
    return /* @__PURE__ */ React3.createElement("article", { className: "pos-plan", "data-featured": featured ? "true" : void 0 }, featured ? /* @__PURE__ */ React3.createElement(Kicker, { tone: "text", pip: "accent" }, featuredLabel) : /* @__PURE__ */ React3.createElement(Kicker, null, " "), /* @__PURE__ */ React3.createElement("h3", { className: "pos-plan__name" }, name), /* @__PURE__ */ React3.createElement("div", { className: "pos-plan__price" }, /* @__PURE__ */ React3.createElement("b", null, price), per && /* @__PURE__ */ React3.createElement("span", null, per)), unit && /* @__PURE__ */ React3.createElement("div", { className: "pos-plan__unit" }, unit), who && /* @__PURE__ */ React3.createElement("p", { className: "pos-plan__who" }, who), /* @__PURE__ */ React3.createElement("ul", { className: "pos-plan__list" }, points.map((p) => /* @__PURE__ */ React3.createElement("li", { key: p }, p))), /* @__PURE__ */ React3.createElement(Button, { variant: ctaVariant || (featured ? "primary" : "secondary"), onClick: onCta }, cta));
  }
  function Ladder({ plans: plans2 }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-ladder" }, plans2.map((p) => /* @__PURE__ */ React3.createElement(PlanCard, { key: p.name, ...p })));
  }
  function UnitSlider({ label = "Content Engine minutes", steps = [100, 250, 500, 1e3, 2500, 5e3], defaultIndex = 2, unit = "MIN / MONTH", price = () => "$XX / MO", locked = false, lockedText = "Choose a plan first", cta = "Add to plan", onCta }) {
    const [i, setI] = React3.useState(defaultIndex);
    const p = i / (steps.length - 1) * 100;
    const id = "sl-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-slider" }, /* @__PURE__ */ React3.createElement("label", { className: "pos-field__label", htmlFor: id }, label), /* @__PURE__ */ React3.createElement("div", { className: "pos-slider__readout" }, /* @__PURE__ */ React3.createElement("b", null, steps[i].toLocaleString()), /* @__PURE__ */ React3.createElement("span", null, unit), /* @__PURE__ */ React3.createElement("span", { style: { marginLeft: "auto" } }, price(steps[i]))), /* @__PURE__ */ React3.createElement("input", { id, className: "pos-range", type: "range", min: 0, max: steps.length - 1, step: 1, value: i, disabled: locked, onChange: (e) => setI(+e.target.value), style: { "--p": p + "%" }, "aria-valuetext": steps[i].toLocaleString() + " minutes a month" }), /* @__PURE__ */ React3.createElement("div", { className: "pos-slider__ticks", "aria-hidden": "true" }, steps.map((s) => /* @__PURE__ */ React3.createElement("span", { key: s }, s >= 1e3 ? s / 1e3 + "K" : s))), /* @__PURE__ */ React3.createElement("div", { className: "pos-row" }, /* @__PURE__ */ React3.createElement(Button, { variant: "primary", disabled: locked, onClick: onCta }, locked ? lockedText : cta), locked && /* @__PURE__ */ React3.createElement("span", { className: "pos-field__hint" }, "Add-ons ride on a paid plan and bill on the same invoice.")));
  }
  function tokenize(line, li) {
    if (/^\s*(#|\/\/)/.test(line)) return /* @__PURE__ */ React3.createElement("span", { className: "tok-c" }, line);
    const out = [];
    const re = /("[^"]*"\s*:)|^(GET|POST|PUT|PATCH|DELETE)\b/g;
    let last = 0, m;
    while (m = re.exec(line)) {
      if (m.index > last) out.push(line.slice(last, m.index));
      out.push(/* @__PURE__ */ React3.createElement("span", { key: li + "-" + m.index, className: "tok-k" }, m[0]));
      last = m.index + m[0].length;
    }
    if (last < line.length) out.push(line.slice(last));
    return out;
  }
  function CodeBox({ label = "Request", code }) {
    const [copied, setCopied] = React3.useState(false);
    const copy = () => {
      try {
        navigator.clipboard && navigator.clipboard.writeText(code);
      } catch (e) {
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    };
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-code" }, /* @__PURE__ */ React3.createElement("div", { className: "pos-code__head" }, /* @__PURE__ */ React3.createElement(Kicker, null, label), /* @__PURE__ */ React3.createElement(IconButton, { icon: copied ? "check" : "copy", label: copied ? "Copied" : "Copy " + label.toLowerCase(), onClick: copy })), /* @__PURE__ */ React3.createElement("pre", null, /* @__PURE__ */ React3.createElement("code", null, code.split("\n").map((l, i) => /* @__PURE__ */ React3.createElement(React3.Fragment, { key: i }, tokenize(l, i), "\n")))));
  }
  function Steps({ steps }) {
    return /* @__PURE__ */ React3.createElement("ol", { className: "pos-steps" }, steps.map((s, i) => /* @__PURE__ */ React3.createElement("li", { key: s.title }, /* @__PURE__ */ React3.createElement(Chip, { label: String(i + 1).padStart(2, "0") }), /* @__PURE__ */ React3.createElement("h4", null, s.title), /* @__PURE__ */ React3.createElement("p", null, s.body))));
  }
  function Receipt({ rows, total }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-receipt", role: "table", "aria-label": "Plan and add-ons" }, rows.map((r) => /* @__PURE__ */ React3.createElement("div", { key: r.name, className: "pos-receipt__row", role: "row" }, /* @__PURE__ */ React3.createElement("div", { role: "cell" }, /* @__PURE__ */ React3.createElement("span", { className: "pos-receipt__name" }, r.name), r.detail && /* @__PURE__ */ React3.createElement("span", { className: "pos-receipt__detail" }, r.detail)), /* @__PURE__ */ React3.createElement("div", { role: "cell" }, r.action && /* @__PURE__ */ React3.createElement(Button, { variant: r.action.variant || "secondary", size: "sm", onClick: r.action.onClick }, r.action.label)), /* @__PURE__ */ React3.createElement("div", { role: "cell", className: "pos-receipt__amt" }, r.amount))), total && /* @__PURE__ */ React3.createElement("div", { className: "pos-receipt__row", "data-kind": "total", role: "row" }, /* @__PURE__ */ React3.createElement("div", { role: "cell" }, /* @__PURE__ */ React3.createElement("span", { className: "pos-receipt__name" }, total.name)), /* @__PURE__ */ React3.createElement("div", { role: "cell" }), /* @__PURE__ */ React3.createElement("div", { role: "cell", className: "pos-receipt__amt" }, total.amount)));
  }
  function Box({ kicker, children, action }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-box" }, kicker && /* @__PURE__ */ React3.createElement(Kicker, null, kicker), /* @__PURE__ */ React3.createElement("p", null, children), action);
  }
  function maskKey(prefix, last4) {
    return prefix + "_" + "•".repeat(10) + last4;
  }
  function KeyRow({ name, lastUsed, prefix = "pos_live", last4, onRevoke }) {
    const [copied, setCopied] = React3.useState(false);
    const masked = maskKey(prefix, last4);
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-keyrow" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("span", { className: "pos-keyrow__name" }, name), /* @__PURE__ */ React3.createElement("span", { className: "pos-keyrow__meta" }, lastUsed)), /* @__PURE__ */ React3.createElement("span", { className: "pos-keyrow__key", "aria-label": "Key ending " + last4 }, masked), /* @__PURE__ */ React3.createElement(IconButton, { icon: copied ? "check" : "copy", label: copied ? "Key ID copied" : "Copy key ID", onClick: () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } }), /* @__PURE__ */ React3.createElement(Button, { variant: "danger", size: "sm", onClick: onRevoke }, "Revoke"));
  }
  function MemberRow({ initials, name, email, role, joined, lastActive }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-member" }, /* @__PURE__ */ React3.createElement(Chip, { label: initials, size: "sm" }), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("span", { className: "pos-member__name" }, name), /* @__PURE__ */ React3.createElement("span", { className: "pos-member__meta" }, email)), /* @__PURE__ */ React3.createElement(Kicker, { tone: "text" }, role), /* @__PURE__ */ React3.createElement("span", { className: "pos-member__meta" }, "Joined ", joined, /* @__PURE__ */ React3.createElement("br", null), "Active ", lastActive), /* @__PURE__ */ React3.createElement(Button, { variant: "quiet", size: "sm" }, "Edit name"));
  }
  var PRODUCT_TABS = ["Usage", "Plans", "How it works"];
  function ProductPanels({ tab, stats, usage: usage3, plan: plan2, pricing = {}, how = {}, sample = true }) {
    if (tab === "Plans") {
      return /* @__PURE__ */ React3.createElement("div", { className: "pos-col", style: { gap: 20 } }, /* @__PURE__ */ React3.createElement("div", { className: "pos-col", style: { gap: 6 } }, /* @__PURE__ */ React3.createElement("span", { className: "heading", style: { fontWeight: 800 } }, pricing.headline || "One flat rate per minute. Pick how many."), /* @__PURE__ */ React3.createElement("span", { className: "pos-field__hint" }, pricing.sub || "The rate never changes with volume. The slider only sets how many minutes you want each month.")), /* @__PURE__ */ React3.createElement(UnitSlider, { ...pricing.slider, locked: pricing.locked }));
    }
    if (tab === "How it works") {
      return /* @__PURE__ */ React3.createElement("div", { className: "pos-col", style: { gap: 20 } }, /* @__PURE__ */ React3.createElement("span", { className: "heading", style: { fontWeight: 800 } }, how.headline || "Send it in. Get it back finished."), how.code && /* @__PURE__ */ React3.createElement(CodeBox, { label: "Request", code: how.code }), how.steps && /* @__PURE__ */ React3.createElement(Steps, { steps: how.steps }), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement(Button, { variant: "secondary", icon: "out" }, how.docsLabel || "Read the docs")));
    }
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-col" }, /* @__PURE__ */ React3.createElement(StatGrid, { stats }), /* @__PURE__ */ React3.createElement(UsageChart, { data: usage3, sample }), plan2 && /* @__PURE__ */ React3.createElement(PlanStrip, { ...plan2 }));
  }
  function StartHere({ name, options = ["A friend or client", "LinkedIn", "YouTube", "A webinar", "Search", "Something else"], onBegin }) {
    const [v, setV] = React3.useState(null);
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-start" }, /* @__PURE__ */ React3.createElement(Kicker, { pip: "accent" }, "Start here"), /* @__PURE__ */ React3.createElement("h3", { style: { marginTop: 10 } }, name ? "Welcome, " + name + "." : "Welcome to your desk."), /* @__PURE__ */ React3.createElement("p", null, "Each product opens in its own window. Drag them where you like. One question first, then we'll set you up."), /* @__PURE__ */ React3.createElement(ChoiceGroup, { legend: "How did you hear about us?", name: "heard", options, value: v, onChange: setV }), /* @__PURE__ */ React3.createElement("div", { style: { marginTop: 20 } }, /* @__PURE__ */ React3.createElement(Button, { variant: "primary", disabled: !v, onClick: onBegin }, "Let's begin")));
  }
  function ResourceGrid({ items, size }) {
    return /* @__PURE__ */ React3.createElement("div", { className: "pos-res", "data-size": size }, items.map((i) => /* @__PURE__ */ React3.createElement("a", { key: i.label, href: i.href || "#" }, /* @__PURE__ */ React3.createElement(Chip, { label: i.chip, size: size === "lg" ? "md" : "sm" }), i.label, /* @__PURE__ */ React3.createElement("span", null, i.sub))));
  }

  // components/src/site.jsx
  var site_exports = {};
  __export(site_exports, {
    ClosingBand: () => ClosingBand,
    CookieBar: () => CookieBar,
    FaqList: () => FaqList,
    NotFound: () => NotFound,
    ProofStrip: () => ProofStrip,
    Section: () => Section,
    SiteFooter: () => SiteFooter,
    SiteHero: () => SiteHero,
    SiteNav: () => SiteNav
  });
  var React4 = window.React;
  var asLink = (l) => typeof l === "string" ? { label: l, href: "#" } : l;
  function SiteNav({ links = ["Pricing", "How it works", "Use cases", "FAQ", "Docs"], current, onStart, home = "#" }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-site" }, /* @__PURE__ */ React4.createElement("nav", { className: "pos-wrap pos-sitenav", "aria-label": "Main" }, /* @__PURE__ */ React4.createElement(Logo, { size: "sm", href: home }), /* @__PURE__ */ React4.createElement("ul", { className: "pos-sitenav__links" }, links.map(asLink).map((l) => /* @__PURE__ */ React4.createElement("li", { key: l.label }, /* @__PURE__ */ React4.createElement("a", { href: l.href, "aria-current": current === l.label ? "page" : void 0 }, l.label)))), /* @__PURE__ */ React4.createElement("div", { className: "pos-sitenav__end" }, /* @__PURE__ */ React4.createElement("span", { className: "pos-sitenav__login" }, /* @__PURE__ */ React4.createElement(Button, { variant: "quiet" }, "Log in")), /* @__PURE__ */ React4.createElement(Button, { variant: "primary", onClick: onStart }, "Start free"), /* @__PURE__ */ React4.createElement("span", { className: "pos-sitenav__menu" }, /* @__PURE__ */ React4.createElement(Button, { variant: "secondary", size: "sm", "aria-haspopup": "dialog" }, "Menu")))));
  }
  function SiteHero({ kicker = "PracticeOS · the operating layer", title, lede, primary = "Start free", secondary = "See plans", fine, aside, windows, stageHeight = 520 }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-site" }, /* @__PURE__ */ React4.createElement("section", { className: "pos-wrap pos-hero" }, /* @__PURE__ */ React4.createElement("div", null, /* @__PURE__ */ React4.createElement(Kicker, { tone: "signal", pip: true }, kicker), /* @__PURE__ */ React4.createElement("h1", null, title), /* @__PURE__ */ React4.createElement("p", { className: "pos-hero__lede" }, lede), /* @__PURE__ */ React4.createElement("div", { className: "pos-row" }, /* @__PURE__ */ React4.createElement(Button, { variant: "primary", size: "lg" }, primary), /* @__PURE__ */ React4.createElement(Button, { variant: "secondary", size: "lg" }, secondary)), fine && /* @__PURE__ */ React4.createElement("div", { className: "pos-hero__fine" }, /* @__PURE__ */ React4.createElement(Kicker, null, fine)), aside && /* @__PURE__ */ React4.createElement("p", { className: "pos-hero__aside" }, aside)), windows && /* @__PURE__ */ React4.createElement(LiveDesk, { windows, height: stageHeight })));
  }
  function Section({ id, kicker, title, lede, children }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-site" }, /* @__PURE__ */ React4.createElement("section", { id, className: "pos-wrap pos-section" }, (kicker || title) && /* @__PURE__ */ React4.createElement("header", { className: "pos-section__head" }, kicker && /* @__PURE__ */ React4.createElement(Kicker, { tone: "signal" }, kicker), title && /* @__PURE__ */ React4.createElement("h2", null, title), lede && /* @__PURE__ */ React4.createElement("p", null, lede)), children));
  }
  function ProofStrip({ items }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-proof" }, items.map((i) => /* @__PURE__ */ React4.createElement("div", { key: i.label }, /* @__PURE__ */ React4.createElement(Kicker, null, i.label), /* @__PURE__ */ React4.createElement("b", null, i.value), /* @__PURE__ */ React4.createElement("span", { className: "pos-meter__value" }, i.note))));
  }
  function FaqList({ items, topics }) {
    const allTopics = topics || ["All", ...Array.from(new Set(items.map((i) => i.topic)))];
    const [q, setQ] = React4.useState("");
    const [topic, setTopic] = React4.useState("All");
    const [open, setOpen] = React4.useState(0);
    const shown = items.filter((i) => (topic === "All" || i.topic === topic) && (i.q + " " + i.a).toLowerCase().includes(q.toLowerCase()));
    return /* @__PURE__ */ React4.createElement("div", null, /* @__PURE__ */ React4.createElement("div", { className: "pos-faq__tools" }, /* @__PURE__ */ React4.createElement(Field, { label: "Search the questions", placeholder: "Try “minutes” or “cancel”", value: q, onChange: (e) => setQ(e.target.value), type: "search" }), /* @__PURE__ */ React4.createElement(ChoiceGroup, { name: "faq-topic", options: allTopics, value: topic, onChange: setTopic })), /* @__PURE__ */ React4.createElement("ul", { className: "pos-faq__list" }, shown.map((i, n) => /* @__PURE__ */ React4.createElement("li", { key: i.q, className: "pos-faq__item" }, /* @__PURE__ */ React4.createElement("button", { type: "button", className: "pos-faq__q", "aria-expanded": open === n, "aria-controls": "faq-a-" + n, onClick: () => setOpen(open === n ? -1 : n) }, i.q, /* @__PURE__ */ React4.createElement("span", { className: "pos-faq__icon", "aria-hidden": "true" })), open === n && /* @__PURE__ */ React4.createElement("p", { className: "pos-faq__a", id: "faq-a-" + n }, i.a))), shown.length === 0 && /* @__PURE__ */ React4.createElement("li", { className: "pos-faq__empty" }, "No questions match. Ask us on the weekly call, or write to support.")));
  }
  function ClosingBand({ title = "Start on the free plan.", lede = "Free minutes never expire. Add a plan when the work outgrows them.", cta = "Start free" }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-band" }, /* @__PURE__ */ React4.createElement("h2", null, title), /* @__PURE__ */ React4.createElement("p", null, lede), /* @__PURE__ */ React4.createElement(Button, { variant: "primary", size: "lg" }, cta));
  }
  function SiteFooter({ columns = { Product: ["Pricing", "How it works", "Use cases", "FAQ"], Resources: ["Docs", "API and MCP", "Referrals", "Log in"], Legal: ["Terms of Service", "Privacy Policy", "Return Policy", "License Agreement"] }, fine = "© 2026 Private Practice Collective LLC · Salt Lake City, Utah" }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-site" }, /* @__PURE__ */ React4.createElement("footer", { className: "pos-wrap pos-footer" }, /* @__PURE__ */ React4.createElement("div", { className: "pos-footer__grid" }, /* @__PURE__ */ React4.createElement("div", { className: "pos-col", style: { gap: 14 } }, /* @__PURE__ */ React4.createElement(Logo, { size: "md" }), /* @__PURE__ */ React4.createElement("p", { style: { margin: 0, maxWidth: 300, fontSize: 15, lineHeight: "24px", fontWeight: 600, color: "var(--text-muted)" } }, "Content, launches, ads and a weekly call, on one desk. Metered by the minute.")), Object.entries(columns).map(([h, ls]) => /* @__PURE__ */ React4.createElement("nav", { key: h, "aria-label": h }, /* @__PURE__ */ React4.createElement("h3", null, /* @__PURE__ */ React4.createElement(Kicker, null, h)), /* @__PURE__ */ React4.createElement("ul", null, ls.map(asLink).map((l) => /* @__PURE__ */ React4.createElement("li", { key: l.label }, /* @__PURE__ */ React4.createElement("a", { href: l.href }, l.label))))))), /* @__PURE__ */ React4.createElement("div", { className: "pos-footer__fine" }, /* @__PURE__ */ React4.createElement("span", null, fine), /* @__PURE__ */ React4.createElement("span", null, "support@practiceos.site"))));
  }
  function CookieBar({ onCustomise, onReject, onAccept }) {
    return /* @__PURE__ */ React4.createElement("div", { className: "pos-cookie", role: "region", "aria-label": "Cookie choices" }, /* @__PURE__ */ React4.createElement("p", null, "We use essential cookies to run the site. With your OK, we also measure visits so we know which pages help."), /* @__PURE__ */ React4.createElement("div", { className: "pos-cookie__actions" }, /* @__PURE__ */ React4.createElement(Button, { variant: "quiet", size: "sm", onClick: onCustomise }, "Customise"), /* @__PURE__ */ React4.createElement(Button, { variant: "secondary", size: "sm", onClick: onReject }, "Reject all"), /* @__PURE__ */ React4.createElement(Button, { variant: "secondary", size: "sm", onClick: onAccept }, "Accept all")));
  }
  function NotFound({ path = "/pricing-old", links = [{ chip: "HM", label: "Home" }, { chip: "PR", label: "Pricing" }, { chip: "DC", label: "Docs" }, { chip: "IN", label: "Log in" }] }) {
    return /* @__PURE__ */ React4.createElement(Window, { title: "Not found", layer: "human", path, controls: false, focused: true }, /* @__PURE__ */ React4.createElement("div", { className: "pos-notfound" }, /* @__PURE__ */ React4.createElement("p", { className: "pos-notfound__cmd" }, "open ", path), /* @__PURE__ */ React4.createElement("h3", null, "No window by that name."), /* @__PURE__ */ React4.createElement("p", null, "It may have moved, or the link has a typo. One of these will get you back on track."), /* @__PURE__ */ React4.createElement("div", { className: "pos-linkchips" }, links.map((l) => /* @__PURE__ */ React4.createElement("a", { key: l.label, className: "pos-linkchip", href: l.href || "#" }, /* @__PURE__ */ React4.createElement(Chip, { label: l.chip, size: "sm" }), l.label)))));
  }

  // components/src/demo.jsx
  var demo_exports = {};
  __export(demo_exports, {
    demo: () => demo
  });
  var React5 = window.React;
  var usage = sampleUsage(30, 7);
  var usage2 = sampleUsage(30, 19);
  var ceStats = [
    { label: "Used this period", value: "188", unit: "MIN", note: "+24 since Monday", tone: "signal" },
    { label: "Free runs", value: "14", note: "Nothing made, nothing charged" },
    { label: "Minutes left", value: "412", unit: "MIN", note: "Never expire" }
  ];
  var ceHow = {
    headline: "Send a recording. Get clips back.",
    code: 'POST /v1/content/clips\n{\n  "source": "https://youtube.com/watch?v=VIDEO_ID",\n  "case_label": "CASE-0142",\n  "clips": 6\n}\n# Charged per finished minute. Nothing made, nothing charged.',
    steps: [
      { title: "Send the source", body: "Paste a link or upload a recording." },
      { title: "We cut and caption", body: "Clips come back on your brand, ready to review." },
      { title: "Approve and post", body: "Approve in one click. Posting runs on your schedule." }
    ]
  };
  var plan = { plan: "Free", note: "FREE MINUTES NEVER EXPIRE · A PLAN ADDS A MONTHLY GRANT" };
  var plans = [
    { name: "Free", price: "$0", per: "", unit: "XX MIN · ONE TIME", who: "Try every window. No card.", points: ["Free minutes never expire", "Every window on your desk", "Upgrade when you need to"], cta: "Start free" },
    { name: "Starter", price: "$XX", unit: "XXX MIN / MONTH", who: "A solo practice on a budget.", points: ["Monthly minute grant", "Weekly call replays", "Add-ons by the minute"] },
    { name: "Pro", price: "$XX", unit: "X,XXX MIN / MONTH", who: "A practice that publishes every week.", points: ["Bigger grant, faster pace", "Live seat on the weekly call", "Priority edit queue"], featured: true },
    { name: "Studio", price: "$XXX", unit: "XX,XXX MIN / MONTH", who: "Content done for you, every month.", points: ["Done-for-you Content Engine", "A monthly session with us", "Team seats"] },
    { name: "Max", price: "$XXX", unit: "XX,XXX MIN / MONTH", who: "Studio with more capacity.", points: ["Everything in Studio", "Highest pace", "Longest weekly cap"] },
    { name: "Enterprise", price: "Custom", per: "", unit: "UNLIMITED · FAIR PACE", who: "Daily content and a custom setup, on contract.", points: ["Custom pace windows", "Dedicated producer", "Quoted per contract"], cta: "Talk to us" }
  ];
  var paceMeters = [
    { label: "Clips · 5-hour window", used: 6, limit: 20 },
    { label: "Edit minutes · 7-day window", used: 140, limit: 600, unit: "MIN" }
  ];
  var minutesParts = [
    { label: "Plan grant", sub: "RESETS ON BILLING DATE", value: 300, color: "chart-charged" },
    { label: "Yours to keep", sub: "62 BOUGHT · 50 FREE", value: 112, color: "chart-free" }
  ];
  var faq = [
    { topic: "Minutes", q: "What is a minute?", a: "One minute of finished work on your account: editing, writing, building or reviewing. Every window shows its minutes by day, and Practice Core adds them up." },
    { topic: "Minutes", q: "What if nothing gets made?", a: "You are not charged. Runs that produce nothing show as free in your usage chart, so you can see them." },
    { topic: "Minutes", q: "Do free minutes expire?", a: "No. Free minutes and minutes you buy never expire. Your plan adds a monthly grant that resets on your billing date." },
    { topic: "Pace", q: "Why is there a pace limit?", a: "Pace keeps the system quick for everyone. It looks at a rolling 5-hour window and a rolling 7-day window. If you reach it, you cool down for a short while. Waiting is never charged." },
    { topic: "Plans", q: "Can I cancel?", a: "Monthly plans have no contract. You can cancel from Billing at any time." },
    { topic: "Privacy", q: "Do you store client details?", a: "Work is logged against a case label or client ID, never a name with clinical detail. Demo and example data never use real client information." }
  ];
  function WeeklyCall(tab) {
    if (tab === "Replays") {
      return /* @__PURE__ */ React5.createElement("div", { className: "pos-list" }, [["Growth Call · Dec 2", "58 MIN"], ["Growth Call · Nov 25", "61 MIN"], ["Growth Call · Nov 18", "55 MIN"]].map(([t, d]) => /* @__PURE__ */ React5.createElement("div", { key: t, className: "pos-keyrow", style: { gridTemplateColumns: "1fr auto auto" } }, /* @__PURE__ */ React5.createElement("span", { className: "pos-keyrow__name" }, t), /* @__PURE__ */ React5.createElement("span", { className: "pos-keyrow__meta" }, d), /* @__PURE__ */ React5.createElement(Button, { variant: "quiet", size: "sm" }, "Watch"))), /* @__PURE__ */ React5.createElement("span", { className: "pos-chart__note" }, "SAMPLE DATA"));
    }
    return /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 12 } }, /* @__PURE__ */ React5.createElement(Kicker, { pip: "accent" }, "Next call"), /* @__PURE__ */ React5.createElement("span", { className: "heading" }, "Growth Call"), /* @__PURE__ */ React5.createElement("span", { className: "pos-meter__value" }, "WEDNESDAYS · BRING ONE QUESTION"), /* @__PURE__ */ React5.createElement("p", { style: { margin: 0, fontSize: 15, lineHeight: "24px", fontWeight: 600, color: "var(--text-muted)" } }, "We work your question live. The replay lands in this window."), /* @__PURE__ */ React5.createElement("div", { className: "pos-row" }, /* @__PURE__ */ React5.createElement(Button, { variant: "primary", disabled: true }, "Join call"), /* @__PURE__ */ React5.createElement(Button, { variant: "secondary" }, "Add to calendar")), /* @__PURE__ */ React5.createElement("span", { className: "pos-field__hint" }, "Join opens 10 minutes before the call."));
  }
  function Billing(tab) {
    if (tab === "Payment method") return /* @__PURE__ */ React5.createElement(Box, { kicker: "Payment method", action: /* @__PURE__ */ React5.createElement(Button, { variant: "secondary", size: "sm" }, "Add a card") }, "No card on file.");
    if (tab === "Invoices") return /* @__PURE__ */ React5.createElement(Box, { kicker: "Invoices" }, "No invoices yet. Your first one appears here after you choose a plan.");
    return /* @__PURE__ */ React5.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 1.7fr) minmax(0, 1fr)", gap: 20, alignItems: "start" } }, /* @__PURE__ */ React5.createElement(
      Receipt,
      {
        rows: [
          { name: "Free plan", detail: "XX FREE MINUTES · ONE TIME", amount: "$0.00", action: { label: "Choose plan", variant: "primary" } },
          { name: "Content Engine minutes", detail: "ADD-ON · NOT ADDED", amount: "—", action: { label: "Add" } },
          { name: "Paid Ads management", detail: "ADD-ON · NOT ADDED", amount: "—", action: { label: "Add" } },
          { name: "Taxes", detail: "CALCULATED AT CHECKOUT", amount: "—" }
        ],
        total: { name: "Total today", amount: "$0.00" }
      }
    ), /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 12 } }, /* @__PURE__ */ React5.createElement(Box, { kicker: "Next payment" }, "None scheduled. You're on the free plan."), /* @__PURE__ */ React5.createElement(Box, { kicker: "Payment method", action: /* @__PURE__ */ React5.createElement(Button, { variant: "secondary", size: "sm" }, "Add a card") }, "No card on file.")));
  }
  function ApiMcp(tab) {
    if (tab === "Claude connect") {
      return /* @__PURE__ */ React5.createElement("div", { className: "pos-col" }, /* @__PURE__ */ React5.createElement(Box, { kicker: "Claude connect", action: /* @__PURE__ */ React5.createElement(Button, { variant: "quiet", size: "sm", icon: "out" }, "How to connect") }, "Connect Claude to your account through MCP. Client secrets are shown once, when you create them."), /* @__PURE__ */ React5.createElement(KeyRow, { name: "Claude Desktop", lastUsed: "LAST USED TODAY", prefix: "pos_mcp", last4: "7c21" }));
    }
    if (tab === "How it works") return /* @__PURE__ */ React5.createElement(CodeBox, { label: "Request", code: "GET /v1/usage?window=content-engine\nAuthorization: Bearer pos_live_••••••••••3f9a\n# Keys are shown in full once, at creation." });
    return /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 8 } }, /* @__PURE__ */ React5.createElement("div", { className: "pos-row", style: { justifyContent: "space-between" } }, /* @__PURE__ */ React5.createElement(Button, { variant: "primary", size: "sm" }, "Create key"), /* @__PURE__ */ React5.createElement(Button, { variant: "danger", size: "sm" }, "Revoke everything")), /* @__PURE__ */ React5.createElement("div", { className: "pos-list" }, /* @__PURE__ */ React5.createElement(KeyRow, { name: "Website forms", lastUsed: "LAST USED 2 DAYS AGO", last4: "3f9a" }), /* @__PURE__ */ React5.createElement(KeyRow, { name: "Zapier", lastUsed: "NEVER USED", last4: "b04e" })), /* @__PURE__ */ React5.createElement("span", { className: "pos-field__hint" }, "A key is shown in full once, when you create it. After that, only its last four characters."));
  }
  function Account(tab) {
    if (tab === "Details") return /* @__PURE__ */ React5.createElement(Box, { kicker: "Account" }, "One account per domain. Everyone at your practice signs in to the same desk.");
    return /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 8 } }, /* @__PURE__ */ React5.createElement("div", { className: "pos-row", style: { justifyContent: "space-between" } }, /* @__PURE__ */ React5.createElement(ChoiceGroup, { name: "people", options: ["All", "Pending"], value: "All", onChange: () => {
    } }), /* @__PURE__ */ React5.createElement(Button, { variant: "primary", size: "sm" }, "Invite people")), /* @__PURE__ */ React5.createElement("div", { className: "pos-list" }, /* @__PURE__ */ React5.createElement(MemberRow, { initials: "AQ", name: "Avery Quinn", email: "avery@yourpractice.com", role: "Owner", joined: "SEP 2026", lastActive: "TODAY" }), /* @__PURE__ */ React5.createElement(MemberRow, { initials: "JR", name: "Jordan Reyes", email: "jordan@yourpractice.com", role: "Admin", joined: "OCT 2026", lastActive: "TODAY" })));
  }
  function Core(tab) {
    if (tab === "Usage") return /* @__PURE__ */ React5.createElement(UsageChart, { data: usage, sample: true });
    if (tab === "Plans") return /* @__PURE__ */ React5.createElement(Ladder, { plans: plans.slice(0, 3) });
    return /* @__PURE__ */ React5.createElement("div", { className: "pos-col" }, /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 4 } }, /* @__PURE__ */ React5.createElement("span", { className: "heading" }, "Welcome back."), /* @__PURE__ */ React5.createElement("span", { className: "pos-field__hint" }, "Here's where your minutes went this period.")), /* @__PURE__ */ React5.createElement(StatGrid, { stats: [{ label: "Minutes left", value: "412", unit: "MIN", note: "Never expire" }, { label: "Used this period", value: "252", unit: "MIN", note: "+31 since Monday", tone: "signal" }] }), /* @__PURE__ */ React5.createElement("div", { className: "pos-list" }, [["Content Engine", "188 MIN"], ["Growth System", "64 MIN"]].map(([n, m]) => /* @__PURE__ */ React5.createElement("div", { key: n, className: "pos-keyrow", style: { gridTemplateColumns: "1fr auto" } }, /* @__PURE__ */ React5.createElement("span", { className: "pos-keyrow__name" }, n), /* @__PURE__ */ React5.createElement("span", { className: "pos-meter__value" }, m)))), /* @__PURE__ */ React5.createElement(PlanStrip, { ...plan }));
  }
  var product = (over) => (tab) => /* @__PURE__ */ React5.createElement(ProductPanels, { tab, stats: ceStats, usage, plan, pricing: { locked: true, slider: { label: over.unitLabel } }, how: ceHow, ...over });
  var hero = {
    title: "Your practice’s growth, on one desk.",
    lede: "Content, launches, ads and a weekly call with us. Each one opens in its own window, and you only pay for minutes of finished work.",
    fine: "No card · free minutes never expire",
    aside: "Built for people who would rather be doing the work."
  };
  var proof = [
    { label: "One unit, every window", value: "MIN", note: "CONTENT · ADS · LAUNCH · CALLS" },
    { label: "If nothing is made", value: "$0", note: "SHOWN AS FREE IN USAGE" },
    { label: "Free minutes that expire", value: "0", note: "YOURS TO KEEP" },
    { label: "Referral commission", value: "30%", note: "ON PAID PLANS" }
  ];
  var howSteps = [
    { title: "Start free", body: "Make an account. No card. Your free minutes are waiting on the desk." },
    { title: "Open a window", body: "Pick a product from the Stack. Each one shows its usage, its plans and how it works." },
    { title: "Work with us weekly", body: "Bring questions to the weekly call. You approve the work, and you pay only for finished minutes." }
  ];
  var ways = [
    { chip: "APP", label: "The desk", sub: "APP.PRACTICEOS.SITE" },
    { chip: "API", label: "REST API", sub: "KEYS IN API AND MCP" },
    { chip: "MCP", label: "Claude, through MCP", sub: "CLAUDE CONNECT" }
  ];
  var resources = [
    { chip: "QS", label: "Quick start", sub: "5 MIN READ" },
    { chip: "TP", label: "Templates", sub: "LIBRARY" },
    { chip: "API", label: "API docs", sub: "REFERENCE" },
    { chip: "MCP", label: "MCP docs", sub: "CLAUDE CONNECT" },
    { chip: "UC", label: "Use cases", sub: "STORIES" },
    { chip: "SD", label: "Support docs", sub: "HELP DESK" }
  ];
  var demo = {
    hero,
    proof,
    howSteps,
    ways,
    resources,
    usage,
    usage2,
    ceStats,
    ceHow,
    plan,
    plans,
    paceMeters,
    minutesParts,
    faq,
    pace: { meters: paceMeters, resetsIn: "4 h 32 m" },
    minutes: { parts: minutesParts },
    account: { initials: "AQ", email: "avery@yourpractice.com" },
    renderWeeklyCall: WeeklyCall,
    renderBilling: Billing,
    renderApi: ApiMcp,
    renderAccount: Account,
    renderCore: Core,
    renderProduct: product,
    deskWindows: () => [
      { id: "core", title: "Practice Core", stackLabel: "Core", chip: "PC", layer: "foundation", path: "/desk/core", tabs: ["Overview", "Usage", "Plans"], render: Core, x: 40, y: 40, w: 560, h: 520, open: false, z: 1 },
      { id: "billing", title: "Billing", chip: "BL", layer: "foundation", path: "/desk/billing", tabs: ["Plan & add-ons", "Payment method", "Invoices"], render: Billing, x: 488, y: 232, w: 640, h: 376, z: 2 },
      { id: "account", title: "Account", chip: "AC", layer: "foundation", path: "/desk/account", tabs: ["People", "Details"], render: Account, x: 120, y: 80, w: 620, h: 380, open: false, z: 1 },
      { id: "content-engine", title: "Content Engine", stackLabel: "Content", chip: "CE", layer: "system", path: "/desk/content-engine", tabs: PRODUCT_TABS, render: product({ unitLabel: "Content Engine minutes" }), x: 24, y: 16, w: 640, h: 576, z: 4 },
      { id: "growth-system", title: "Growth System", stackLabel: "Growth", chip: "GS", layer: "system", path: "/desk/growth-system", tabs: PRODUCT_TABS, render: product({ unitLabel: "Growth System minutes", usage: usage2 }), x: 64, y: 48, w: 640, h: 560, open: false, z: 1 },
      { id: "launch", title: "Launch", chip: "LN", layer: "system", path: "/desk/launch", tabs: PRODUCT_TABS, render: product({ unitLabel: "Launch minutes" }), x: 96, y: 64, w: 640, h: 560, open: false, z: 1 },
      { id: "paid-ads", title: "Paid Ads", stackLabel: "Ads", chip: "AD", layer: "system", path: "/desk/paid-ads", tabs: PRODUCT_TABS, render: product({ unitLabel: "Paid Ads minutes", pricing: { locked: true, headline: "Pick the minutes you need.", sub: "Add-ons are sold per minute at one flat rate, on any paid plan.", slider: { label: "Paid Ads minutes" } } }), x: 128, y: 80, w: 640, h: 560, open: false, z: 1 },
      { id: "api", title: "API and MCP", stackLabel: "API & MCP", chip: "API", layer: "system", path: "/desk/api", tabs: ["Keys", "Claude connect", "How it works"], render: ApiMcp, x: 160, y: 96, w: 600, h: 420, open: false, z: 1 },
      { id: "weekly-call", title: "Weekly Call", chip: "WC", layer: "human", path: "/desk/weekly-call", tabs: ["Next call", "Replays"], render: WeeklyCall, x: 696, y: 16, w: 432, h: 360, z: 3 },
      { id: "start", title: "Start here", chip: "01", layer: "human", path: "/desk/start", render: () => /* @__PURE__ */ React5.createElement(StartHere, null), x: 200, y: 60, w: 520, h: 460, open: false, z: 1 }
    ],
    heroWindows: () => {
      const avail = typeof window !== "undefined" && window.innerWidth < 640 ? Math.max(240, window.innerWidth - 88) : 0;
      const fit = (w) => avail ? Math.min(w, avail) : w;
      return [
        { id: "ce", title: "Content Engine", layer: "system", x: 0, y: 0, w: fit(376), h: 280, z: 1, render: () => /* @__PURE__ */ React5.createElement("div", { className: "pos-col" }, /* @__PURE__ */ React5.createElement(Kicker, null, "Usage · this period"), /* @__PURE__ */ React5.createElement(UsageChart, { data: usage, compact: true, height: 80 })) },
        { id: "core", title: "Practice Core", layer: "foundation", x: avail ? Math.min(24, avail - fit(296)) : 24, y: avail ? 150 : 264, w: fit(296), h: 200, z: 2, render: () => /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 12 } }, /* @__PURE__ */ React5.createElement(Kicker, null, "Minutes left"), /* @__PURE__ */ React5.createElement("div", { className: "pos-stat__value" }, "412", /* @__PURE__ */ React5.createElement("small", null, "MIN")), /* @__PURE__ */ React5.createElement("div", { className: "pos-segbar", role: "img", "aria-label": "300 plan grant, 112 yours to keep" }, /* @__PURE__ */ React5.createElement("span", { style: { flex: 300, background: "var(--chart-charged)" } }), /* @__PURE__ */ React5.createElement("span", { style: { flex: 112, background: "var(--chart-free)" } })), /* @__PURE__ */ React5.createElement("span", { className: "pos-meter__value" }, "300 GRANT · 112 TO KEEP")) },
        { id: "wc", title: "Weekly Call", layer: "human", x: avail ? avail - fit(340) : 200, y: avail ? 236 : 136, w: fit(340), h: avail ? 228 : 232, z: 3, render: () => /* @__PURE__ */ React5.createElement("div", { className: "pos-col", style: { gap: 10 } }, /* @__PURE__ */ React5.createElement(Kicker, { pip: "accent" }, "Next call"), /* @__PURE__ */ React5.createElement("span", { className: "heading" }, "Growth Call"), /* @__PURE__ */ React5.createElement("span", { className: "pos-meter__value" }, "WEDNESDAYS · BRING ONE QUESTION"), /* @__PURE__ */ React5.createElement("div", { className: "pos-row" }, /* @__PURE__ */ React5.createElement(Button, { variant: "primary", size: "sm" }, "Join call"), /* @__PURE__ */ React5.createElement(Button, { variant: "secondary", size: "sm" }, "Add to calendar"))) }
      ];
    }
  };

  // components/src/app.jsx
  var app_exports = {};
  __export(app_exports, {
    InMemory: () => InMemory,
    ResourcesBody: () => ResourcesBody,
    TRIBUTE_URL: () => TRIBUTE_URL,
    consoleWindows: () => consoleWindows,
    plansFromConfig: () => plansFromConfig
  });
  var React6 = window.React;
  var LEARNED = [
    ["A desktop of product windows", "Windows on a framed desk, with our own chrome"],
    ["Usage you can watch burn", "Minutes, in every window and in the layer bar"],
    ["Pay for what gets made", "Charged only for finished work, free when nothing is made"],
    ["Try before you pay", "Free to explore, pay to render"],
    ["A limit that cools down", "Pace is a rolling window, never a wall"]
  ];
  var TRIBUTE_URL = "https://github.com/zackscriven/practiceos-design-system/blob/main/docs/tribute-adam-robinson.md";
  function InMemory() {
    return /* @__PURE__ */ React6.createElement("div", { className: "pos-col", style: { gap: 16 } }, /* @__PURE__ */ React6.createElement(Kicker, { pip: "accent" }, "In memory"), /* @__PURE__ */ React6.createElement("span", { className: "heading" }, "Adam Robinson"), /* @__PURE__ */ React6.createElement("p", { className: "body", style: { margin: 0 } }, "Adam founded RB2B and Retention.com, and most recently launched MoltSets, a data product for AI agents whose app is a desktop of product windows, each showing its usage and the way to get more. He built in public and shared what he learned."), /* @__PURE__ */ React6.createElement("p", { className: "body", style: { margin: 0 } }, "This console learned its window pattern and its pricing and usage model from that work. The look, the words and the pace numbers are ours."), /* @__PURE__ */ React6.createElement("div", { className: "pos-list", role: "list" }, LEARNED.map(([seen, ours]) => /* @__PURE__ */ React6.createElement("div", { key: seen, role: "listitem", className: "pos-keyrow", style: { gridTemplateColumns: "minmax(0,1fr) minmax(0,1.2fr)", alignItems: "start" } }, /* @__PURE__ */ React6.createElement("span", { className: "pos-keyrow__name" }, seen), /* @__PURE__ */ React6.createElement("span", { className: "pos-field__hint" }, ours)))), /* @__PURE__ */ React6.createElement("p", { className: "pos-hero__aside" }, "Thank you for building in the open, Adam."), /* @__PURE__ */ React6.createElement("div", { className: "pos-row", style: { justifyContent: "space-between", flexWrap: "wrap", gap: 8 } }, /* @__PURE__ */ React6.createElement("span", { className: "pos-field__hint", style: { maxWidth: 360 } }, "PracticeOS is not affiliated with or endorsed by MoltSets, RB2B, Retention.com or Adam's family."), /* @__PURE__ */ React6.createElement(Button, { variant: "secondary", size: "sm", onClick: () => window.open(TRIBUTE_URL, "_blank", "noopener") }, "Read the full note")));
  }
  function ResourcesBody() {
    const desk = useDesk();
    const items = demo.resources.map((r) => ({ ...r }));
    return /* @__PURE__ */ React6.createElement("div", { className: "pos-col", style: { gap: 16 } }, /* @__PURE__ */ React6.createElement(ResourceGrid, { items }), /* @__PURE__ */ React6.createElement("div", { className: "pos-row", style: { justifyContent: "flex-end" } }, /* @__PURE__ */ React6.createElement(Button, { variant: "quiet", size: "sm", onClick: () => desk.open("in-memory") }, "In memory")));
  }
  function consoleWindows() {
    const base = demo.deskWindows();
    return [
      ...base,
      { id: "resources", title: "Resources", chip: "RS", layer: "human", path: "/desk/resources", stack: false, render: () => /* @__PURE__ */ React6.createElement(ResourcesBody, null), x: 152, y: 72, w: 620, h: 400, open: false, z: 1 },
      { id: "in-memory", title: "In memory", chip: "IM", layer: "human", path: "/desk/in-memory", stack: false, render: () => /* @__PURE__ */ React6.createElement(InMemory, null), x: 168, y: 8, w: 620, h: 752, open: false, z: 1 }
    ];
  }
  var money = (n) => n === null || n === void 0 ? "$XX" : "$" + Number(n).toLocaleString("en-US");
  function plansFromConfig(cfg) {
    return (cfg && cfg.plans ? cfg.plans : []).map((p) => {
      const custom = p.price === "custom";
      return {
        name: p.name,
        price: custom ? "Custom" : money(p.price),
        per: custom || p.price === 0 ? "" : p.per || "/ MO",
        unit: p.unit,
        who: p.who,
        points: p.points || [],
        cta: p.cta,
        featured: !!p.featured
      };
    });
  }

  // components/src/client.jsx
  var client_exports = {};
  __export(client_exports, {
    AccountMenu: () => AccountMenu2,
    ClientSwitcher: () => ClientSwitcher,
    PickList: () => PickList,
    ReviewCard: () => ReviewCard,
    SetupForm: () => SetupForm,
    SignInPanel: () => SignInPanel
  });
  var React7 = window.React;
  var STATE_COPY = {
    sent: ["Sent. Waiting for PracticeOS to record it.", "This usually takes a minute or two."],
    applied: ["Recorded in PracticeOS", ""],
    refused: ["PracticeOS did not record this.", "Nothing was changed. You can try again."]
  };
  function ReviewCard({ title, meta = [], media, approveLabel = "Approve", changesLabel = "Request changes", state, detail, note, busy, onApprove, onRequestChanges }) {
    const [copy, extra] = state ? STATE_COPY[state] : [];
    return /* @__PURE__ */ React7.createElement("div", { className: "pos-review", "data-state": state || void 0 }, /* @__PURE__ */ React7.createElement("h3", { className: "pos-review__title" }, title), meta.length > 0 && /* @__PURE__ */ React7.createElement("div", { className: "pos-review__meta" }, meta.join(" · ")), media && /* @__PURE__ */ React7.createElement("div", { className: "pos-review__media" }, media), state ? /* @__PURE__ */ React7.createElement("div", { className: "pos-review__status", role: "status", "data-state": state }, /* @__PURE__ */ React7.createElement("b", null, copy), detail || extra) : /* @__PURE__ */ React7.createElement("div", { className: "pos-review__actions" }, /* @__PURE__ */ React7.createElement(Button, { variant: "primary", disabled: busy, onClick: onApprove }, approveLabel), /* @__PURE__ */ React7.createElement(Button, { variant: "secondary", disabled: busy, onClick: onRequestChanges }, changesLabel)), note && /* @__PURE__ */ React7.createElement("div", { className: "pos-review__note" }, note));
  }
  function PickList({ items, makeLabel = "Make this clip", dropLabel = "Drop it", empty = "No clip ideas waiting.", onMake, onDrop }) {
    if (!items || !items.length) return /* @__PURE__ */ React7.createElement("div", { className: "pos-pick__empty" }, empty);
    return /* @__PURE__ */ React7.createElement("ul", { className: "pos-pick" }, items.map((it) => /* @__PURE__ */ React7.createElement("li", { key: it.id, className: "pos-pick__item", "data-state": it.state || void 0 }, /* @__PURE__ */ React7.createElement("div", { className: "pos-pick__text" }, /* @__PURE__ */ React7.createElement("span", { className: "pos-pick__title" }, it.title), it.meta && /* @__PURE__ */ React7.createElement("span", { className: "pos-pick__meta" }, it.meta)), it.state ? /* @__PURE__ */ React7.createElement("span", { className: "pos-pick__done" }, it.state) : /* @__PURE__ */ React7.createElement("div", { className: "pos-pick__actions" }, /* @__PURE__ */ React7.createElement(Button, { variant: "primary", size: "sm", onClick: () => onMake && onMake(it.id) }, makeLabel), /* @__PURE__ */ React7.createElement(Button, { variant: "quiet", size: "sm", onClick: () => onDrop && onDrop(it.id) }, dropLabel)))));
  }
  function SignInPanel({ step = "email", email = "", error, busy, kicker = "PracticeOS private beta", invitationNote = "Access is by invitation. If your email is not recognised yet, write to us and we will add you.", onEmail, onCode, onBack }) {
    const [em, setEm] = React7.useState(email);
    const [code, setCode] = React7.useState("");
    const isCode = step === "code";
    const submit = () => isCode ? onCode && onCode(code.replace(/\D/g, "")) : onEmail && onEmail(em.trim());
    return /* @__PURE__ */ React7.createElement("div", { className: "pos-signin" }, /* @__PURE__ */ React7.createElement(Kicker, { tone: "signal" }, kicker), /* @__PURE__ */ React7.createElement("h1", { className: "pos-signin__h" }, isCode ? "Check your email" : "Sign in"), /* @__PURE__ */ React7.createElement("p", { className: "pos-signin__lead" }, isCode ? `If ${email || "that address"} has an invitation, a sign-in email is on its way. Tap the link in it, or enter the code if it shows one.` : "Use the email address your invitation was sent to."), /* @__PURE__ */ React7.createElement("div", { className: "pos-signin__card" }, isCode ? /* @__PURE__ */ React7.createElement("input", { className: "pos-input pos-signin__code", inputMode: "numeric", autoComplete: "one-time-code", maxLength: 8, placeholder: "••••••", "aria-label": "Sign-in code", value: code, onChange: (e) => setCode(e.target.value), onKeyDown: (e) => e.key === "Enter" && submit() }) : /* @__PURE__ */ React7.createElement(Field, { label: "Email", type: "email", placeholder: "name@yourpractice.com", value: em, onChange: (e) => setEm(e.target.value), onKeyDown: (e) => e.key === "Enter" && submit() }), /* @__PURE__ */ React7.createElement(Button, { variant: "primary", disabled: busy, onClick: submit }, isCode ? "Sign in" : "Email me a code"), isCode && /* @__PURE__ */ React7.createElement(Button, { variant: "quiet", onClick: onBack }, "Use a different email"), /* @__PURE__ */ React7.createElement("div", { className: "pos-signin__err", role: "alert" }, error || "")), !isCode && /* @__PURE__ */ React7.createElement("p", { className: "pos-signin__hint" }, invitationNote));
  }
  function AccountMenu2({ initial = "?", email, client, manageLabel = "Manage subscription", signOutLabel = "Sign out", onManage, onSignOut }) {
    const { open, setOpen, ref } = usePopover();
    return /* @__PURE__ */ React7.createElement("span", { className: "pos-anchor", ref }, /* @__PURE__ */ React7.createElement("button", { type: "button", className: "pos-chip pos-acct__btn", "aria-haspopup": "menu", "aria-expanded": String(open), "aria-label": "Account menu", onClick: () => setOpen(!open) }, initial), open && /* @__PURE__ */ React7.createElement("div", { className: "pos-pop pos-acct__pop", role: "menu" }, email && /* @__PURE__ */ React7.createElement("div", { className: "pos-acct__email" }, email), client && /* @__PURE__ */ React7.createElement("div", null, client), /* @__PURE__ */ React7.createElement(Button, { variant: "secondary", onClick: onManage }, manageLabel), /* @__PURE__ */ React7.createElement(Button, { variant: "quiet", onClick: onSignOut }, signOutLabel)));
  }
  function ClientSwitcher({ clients, value, onChange }) {
    if (!clients || clients.length < 2) return null;
    return /* @__PURE__ */ React7.createElement("select", { className: "pos-input pos-switch", "aria-label": "Client", value, onChange: (e) => onChange && onChange(e.target.value) }, clients.map((c) => /* @__PURE__ */ React7.createElement("option", { key: c.key, value: c.key }, c.label)));
  }
  function SetupForm({ steps, values = {}, onChange, note = "Business details only. Please leave out patient or client information.", saveLabel = "Save", saved, onSave }) {
    return /* @__PURE__ */ React7.createElement("form", { className: "pos-setup", onSubmit: (e) => {
      e.preventDefault();
      onSave && onSave();
    } }, /* @__PURE__ */ React7.createElement("p", { className: "pos-setup__note" }, note), steps.map((s, n) => /* @__PURE__ */ React7.createElement("section", { key: s.title, className: "pos-setup__card" }, /* @__PURE__ */ React7.createElement("div", { className: "pos-setup__step", "data-done": s.done ? "true" : void 0 }, `Step ${n + 1}${s.done ? " · Saved" : ""}`), /* @__PURE__ */ React7.createElement("h3", { className: "pos-setup__title" }, s.title), s.fields.map((f) => f.kind === "tick" ? /* @__PURE__ */ React7.createElement("label", { key: f.key, className: "pos-setup__tick" }, /* @__PURE__ */ React7.createElement("input", { type: "checkbox", checked: !!values[f.key], onChange: (e) => onChange && onChange(f.key, e.target.checked) }), /* @__PURE__ */ React7.createElement("span", null, f.label)) : /* @__PURE__ */ React7.createElement(Field, { key: f.key, label: f.label, placeholder: f.placeholder, value: values[f.key] || "", onChange: (e) => onChange && onChange(f.key, e.target.value) })))), /* @__PURE__ */ React7.createElement("div", { className: "pos-setup__foot" }, /* @__PURE__ */ React7.createElement(Button, { variant: "primary", type: "submit" }, saveLabel), saved && /* @__PURE__ */ React7.createElement("span", { className: "pos-setup__saved", role: "status" }, "Saved")));
  }

  // components/src/index.jsx
  window.PracticeOS = Object.assign(window.PracticeOS || {}, core_exports, shell_exports, data_exports, site_exports, demo_exports, app_exports, client_exports);
})();
