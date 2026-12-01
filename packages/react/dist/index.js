// packages/react/src/cx.ts
var cx = (...c) => c.filter((x) => typeof x === "string" && x).join(" ");

// packages/react/src/theme.ts
function setTheme(theme, { persist = true } = {}) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
  if (persist) try {
    localStorage.setItem("we-theme", theme);
  } catch {
  }
}
function getTheme() {
  if (typeof document === "undefined") return "system";
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : "system";
}
function restoreTheme() {
  try {
    const t = localStorage.getItem("we-theme");
    if (t) setTheme(t, { persist: false });
  } catch {
  }
}

// packages/react/src/Button.tsx
import * as React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var Button = React.forwardRef(function Button2({ variant = "primary", size = "md", block, icon: icon2, loading, className, children, disabled, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      type,
      "aria-busy": loading || void 0,
      disabled,
      className: cx("we-btn", variant !== "primary" && `we-btn--${variant}`, size !== "md" && `we-btn--${size}`, block && "we-btn--block", icon2 && "we-btn--icon", className),
      ...rest,
      children: [
        loading && /* @__PURE__ */ jsx("span", { className: "we-spinner", "aria-hidden": "true" }),
        children
      ]
    }
  );
});

// packages/react/src/Field.tsx
import * as React2 from "react";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Field({ label, help, error, className, children }) {
  const child = error ? React2.cloneElement(children, { "aria-invalid": true }) : children;
  return /* @__PURE__ */ jsxs2("label", { className: cx("we-field", error && "we-field--error", className), children: [
    /* @__PURE__ */ jsx2("span", { className: "we-label", children: label }),
    child,
    (error || help) && /* @__PURE__ */ jsx2("span", { className: "we-help", children: error || help })
  ] });
}
var Input = React2.forwardRef(function Input2({ className, ...p }, ref) {
  return /* @__PURE__ */ jsx2("input", { ref, className: cx("we-input", className), ...p });
});
var Select = React2.forwardRef(function Select2({ className, ...p }, ref) {
  return /* @__PURE__ */ jsx2("select", { ref, className: cx("we-select", className), ...p });
});
var Textarea = React2.forwardRef(function Textarea2({ className, ...p }, ref) {
  return /* @__PURE__ */ jsx2("textarea", { ref, className: cx("we-textarea", className), ...p });
});
function InputGroup({ icon: icon2, className, children }) {
  return /* @__PURE__ */ jsxs2("div", { className: cx("we-input-group", className), children: [
    icon2,
    children
  ] });
}
var Check = React2.forwardRef(function Check2({ label, switch: sw, className, style, ...p }, ref) {
  return /* @__PURE__ */ jsx2("label", { className: cx("we-check", className), style: sw ? { justifyContent: "space-between", ...style } : style, children: sw ? /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx2("span", { children: label }),
    /* @__PURE__ */ jsx2("input", { ref, type: "checkbox", className: "we-switch", ...p })
  ] }) : /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx2("input", { ref, type: "checkbox", ...p }),
    label
  ] }) });
});

// packages/react/src/Card.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function Card({ variant = "default", interactive, eyebrow, title, footer, as: As = "article", className, children, ...rest }) {
  return /* @__PURE__ */ jsxs3(As, { className: cx("we-card", variant !== "default" && `we-card--${variant}`, interactive && "we-card--interactive", className), ...rest, children: [
    eyebrow && /* @__PURE__ */ jsx3("div", { className: "we-eyebrow we-card__eyebrow", children: eyebrow }),
    title && /* @__PURE__ */ jsx3("h3", { className: "we-card__title", children: title }),
    children && /* @__PURE__ */ jsx3("div", { className: "we-card__body", children }),
    footer && /* @__PURE__ */ jsx3("div", { className: "we-card__footer", children: footer })
  ] });
}

// packages/react/src/ListRow.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function List({ plain, className, ...p }) {
  return /* @__PURE__ */ jsx4("ul", { className: cx("we-list", plain && "we-list--plain", className), ...p });
}
function ListRow({ title, meta, lead, trail, serif, selected, disabled, chevron, href, as, className, onClick, ...rest }) {
  const As = as || (href ? "a" : onClick ? "button" : "div");
  return /* @__PURE__ */ jsx4("li", { children: /* @__PURE__ */ jsxs4(
    As,
    {
      className: cx("we-row", className),
      href,
      onClick,
      "aria-selected": selected || void 0,
      "aria-disabled": disabled || void 0,
      ...As === "button" ? { type: "button", disabled } : {},
      ...rest,
      children: [
        lead && /* @__PURE__ */ jsx4("span", { className: "we-row__lead", children: lead }),
        /* @__PURE__ */ jsxs4("span", { className: "we-row__main", children: [
          /* @__PURE__ */ jsx4("span", { className: cx("we-row__title", serif && "we-row__title--serif"), children: title }),
          meta && /* @__PURE__ */ jsx4("span", { className: "we-row__meta", children: meta })
        ] }),
        trail && /* @__PURE__ */ jsx4("span", { className: "we-row__trail", children: trail }),
        chevron && /* @__PURE__ */ jsx4("svg", { className: "we-row__chev", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx4("path", { d: "m9 6 6 6-6 6" }) })
      ]
    }
  ) });
}

// packages/react/src/Nav.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function TopBar({ title, wordmark, leading, actions, scrolled, className, ...rest }) {
  return /* @__PURE__ */ jsxs5("header", { className: cx("we-topbar", scrolled && "is-scrolled", className), ...rest, children: [
    leading,
    wordmark && /* @__PURE__ */ jsx5("span", { className: "we-wordmark", style: { flex: 1 }, children: wordmark }),
    title && /* @__PURE__ */ jsx5("span", { className: cx("we-topbar__title", !wordmark && "we-topbar__title--center"), children: title }),
    actions && /* @__PURE__ */ jsx5("div", { className: "we-topbar__actions", children: actions })
  ] });
}
function TabBar({ tabs, current, className, ...rest }) {
  return /* @__PURE__ */ jsx5("nav", { className: cx("we-tabbar", className), ...rest, children: tabs.map((t) => /* @__PURE__ */ jsxs5(
    "a",
    {
      className: "we-tab",
      href: t.href,
      onClick: t.onClick,
      "aria-current": t.key === current ? "page" : void 0,
      "aria-label": t.unread ? t.unreadLabel : void 0,
      children: [
        t.icon,
        /* @__PURE__ */ jsx5("span", { children: t.label }),
        t.unread && /* @__PURE__ */ jsx5("span", { className: "we-tab__dot" })
      ]
    },
    t.key
  )) });
}
function SideNav({ items, current, className, ...rest }) {
  return /* @__PURE__ */ jsx5("nav", { className: cx("we-sidenav", className), ...rest, children: items.map((it, i) => "section" in it ? /* @__PURE__ */ jsx5("span", { className: "we-eyebrow we-sidenav__label", children: it.section }, i) : /* @__PURE__ */ jsxs5("a", { className: "we-sidenav__item", href: it.href, onClick: it.onClick, "aria-current": it.key === current ? "page" : void 0, children: [
    it.icon,
    it.label
  ] }, it.key)) });
}
function Segmented({ options, value, onChange, label, className }) {
  return /* @__PURE__ */ jsx5("div", { className: cx("we-segmented", className), role: "tablist", "aria-label": label, children: options.map((o) => /* @__PURE__ */ jsx5("button", { type: "button", role: "tab", "aria-selected": o.value === value, onClick: () => onChange(o.value), children: o.label }, o.value)) });
}
function Chip({ pressed, className, ...p }) {
  return /* @__PURE__ */ jsx5("button", { type: "button", className: cx("we-chip", className), "aria-pressed": pressed, ...p });
}

// packages/react/src/Sheet.tsx
import * as React3 from "react";
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function useEscape(open, onClose) {
  React3.useEffect(() => {
    if (!open) return;
    const h = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, onClose]);
}
function Sheet({ open, onClose, title, actions, children, className, ...a }) {
  useEscape(open, onClose);
  if (!open) return null;
  return /* @__PURE__ */ jsxs6(Fragment2, { children: [
    /* @__PURE__ */ jsx6("div", { className: "we-scrim", onClick: onClose }),
    /* @__PURE__ */ jsxs6("div", { className: cx("we-sheet", className), role: "dialog", "aria-modal": "true", "aria-label": a["aria-label"], children: [
      /* @__PURE__ */ jsx6("div", { className: "we-sheet__grabber" }),
      title && /* @__PURE__ */ jsx6("h3", { className: "we-sheet__title", children: title }),
      children,
      actions && /* @__PURE__ */ jsx6("div", { className: "we-sheet__actions", children: actions })
    ] })
  ] });
}
function Modal({ open, onClose, title, actions, children, className, ...a }) {
  useEscape(open, onClose);
  if (!open) return null;
  return /* @__PURE__ */ jsxs6(Fragment2, { children: [
    /* @__PURE__ */ jsx6("div", { className: "we-scrim", onClick: onClose }),
    /* @__PURE__ */ jsxs6("div", { className: cx("we-modal", className), role: "dialog", "aria-modal": "true", "aria-label": a["aria-label"], children: [
      title && /* @__PURE__ */ jsx6("h3", { className: "we-sheet__title", children: title }),
      children,
      actions && /* @__PURE__ */ jsx6("div", { className: "we-sheet__actions", children: actions })
    ] })
  ] });
}

// packages/react/src/Toast.tsx
import * as React4 from "react";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var TOAST_DURATION = 4e3;
var toastAutoDismisses = (variant = "neutral", duration = TOAST_DURATION) => variant !== "error" && variant !== "loading" && duration > 0 && duration !== Infinity;
var Ctx = React4.createContext(null);
function useToast() {
  const c = React4.useContext(Ctx);
  if (!c) throw new Error("useToast() needs <ToastProvider> above it");
  return c;
}
function ToastProvider({ children, noTabbar }) {
  const [items, setItems] = React4.useState([]);
  const seq = React4.useRef(0);
  const dismiss = React4.useCallback((id) => setItems((xs) => {
    xs.find((x) => x.id === id)?.onDismiss?.();
    return xs.filter((x) => x.id !== id);
  }), []);
  const api = React4.useMemo(() => ({
    show: (o) => {
      const id = ++seq.current;
      setItems((xs) => [...xs, { ...o, id }]);
      return id;
    },
    update: (id, o) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, ...o } : x)),
    dismiss
  }), [dismiss]);
  React4.useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("has-toast", items.length > 0);
    return () => document.body.classList.remove("has-toast");
  }, [items.length]);
  return /* @__PURE__ */ jsxs7(Ctx.Provider, { value: api, children: [
    children,
    /* @__PURE__ */ jsx7("div", { className: cx("we-toast-region", noTabbar && "we-toast-region--no-tabbar"), "aria-live": "polite", children: items.map((t) => /* @__PURE__ */ jsx7(Toast, { ...t, onClose: () => dismiss(t.id) }, t.id)) })
  ] });
}
var icon = (v) => v === "success" ? /* @__PURE__ */ jsx7("svg", { className: "we-toast__icon we-toast__icon--success", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx7("path", { d: "m5 12.5 4.5 4.5L19 7.5" }) }) : v === "error" ? /* @__PURE__ */ jsxs7("svg", { className: "we-toast__icon we-toast__icon--error", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx7("circle", { cx: "12", cy: "12", r: "8.5" }),
  /* @__PURE__ */ jsx7("path", { d: "M12 7.5v5.5M12 16.2v.3" })
] }) : v === "loading" ? /* @__PURE__ */ jsx7("span", { className: "we-spinner", "aria-hidden": "true" }) : null;
function Toast({ message, variant = "neutral", action, duration = TOAST_DURATION, onClose, className }) {
  const [paused, setPaused] = React4.useState({ focus: false, hover: false });
  const remaining = React4.useRef(duration);
  React4.useEffect(() => {
    remaining.current = duration;
  }, [duration, variant, message]);
  React4.useEffect(() => {
    if (!onClose || !toastAutoDismisses(variant, duration) || paused.focus || paused.hover) return;
    const started = Date.now();
    const t = setTimeout(onClose, remaining.current);
    return () => {
      clearTimeout(t);
      remaining.current -= Date.now() - started;
    };
  }, [variant, duration, message, paused.focus, paused.hover, onClose]);
  const ref = React4.useRef(null);
  return /* @__PURE__ */ jsxs7(
    "div",
    {
      ref,
      className: cx("we-toast", className),
      role: variant === "error" ? "alert" : "status",
      "aria-live": variant === "error" ? "assertive" : "polite",
      onFocus: () => setPaused((p) => ({ ...p, focus: true })),
      onBlur: (e) => {
        if (!ref.current?.contains(e.relatedTarget)) setPaused((p) => ({ ...p, focus: false }));
      },
      onMouseEnter: () => setPaused((p) => ({ ...p, hover: true })),
      onMouseLeave: () => setPaused((p) => ({ ...p, hover: false })),
      children: [
        icon(variant),
        /* @__PURE__ */ jsx7("span", { className: "we-toast__msg", children: message }),
        action && /* @__PURE__ */ jsx7("button", { type: "button", className: "we-toast__action", onClick: () => {
          action.onClick();
          onClose?.();
        }, children: action.label })
      ]
    }
  );
}

// packages/react/src/Misc.tsx
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function Badge({ variant = "neutral", dot, className, children, ...p }) {
  return /* @__PURE__ */ jsxs8("span", { className: cx("we-badge", variant !== "neutral" && `we-badge--${variant}`, className), ...p, children: [
    dot && /* @__PURE__ */ jsx8("span", { className: "we-dot" }),
    children
  ] });
}
function Alert({ variant = "info", icon: icon2, className, children, ...p }) {
  return /* @__PURE__ */ jsxs8("div", { className: cx("we-alert", `we-alert--${variant}`, className), role: variant === "error" ? "alert" : void 0, ...p, children: [
    icon2,
    /* @__PURE__ */ jsx8("span", { children })
  ] });
}
function Spinner({ large, className }) {
  return /* @__PURE__ */ jsx8("span", { className: cx("we-spinner", large && "we-spinner--lg", className), "aria-hidden": "true" });
}
function Skeleton({ className, ...p }) {
  return /* @__PURE__ */ jsx8("div", { className: cx("we-skeleton", className), "aria-hidden": "true", ...p });
}
function Progress({ value, className, label }) {
  const v = Math.max(0, Math.min(100, value));
  return /* @__PURE__ */ jsx8("div", { className: cx("we-progress", className), role: "progressbar", "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": label, children: /* @__PURE__ */ jsx8("span", { style: { width: `${v}%` } }) });
}
function Avatar({ small, className, ...p }) {
  return /* @__PURE__ */ jsx8("span", { className: cx("we-avatar", small && "we-avatar--sm", className), ...p });
}
function State({ kind = "empty", art, icon: icon2, title, body, actions, className }) {
  return /* @__PURE__ */ jsxs8("div", { className: cx("we-state", className), "aria-busy": kind === "loading" || void 0, children: [
    art && /* @__PURE__ */ jsx8("div", { className: "we-state__art", children: art }),
    icon2 && /* @__PURE__ */ jsx8("div", { className: cx("we-state__icon", (kind === "error" || kind === "success") && `we-state__icon--${kind}`), children: icon2 }),
    kind === "loading" && !icon2 && !art && /* @__PURE__ */ jsx8("span", { className: "we-spinner we-spinner--lg", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx8("h3", { className: "we-state__title", children: title }),
    body && /* @__PURE__ */ jsx8("p", { className: "we-state__body", children: body }),
    actions && /* @__PURE__ */ jsx8("div", { className: "we-state__actions", children: actions })
  ] });
}
export {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Check,
  Chip,
  Field,
  Input,
  InputGroup,
  List,
  ListRow,
  Modal,
  Progress,
  Segmented,
  Select,
  Sheet,
  SideNav,
  Skeleton,
  Spinner,
  State,
  TOAST_DURATION,
  TabBar,
  Textarea,
  Toast,
  ToastProvider,
  TopBar,
  cx,
  getTheme,
  restoreTheme,
  setTheme,
  toastAutoDismisses,
  useToast
};
