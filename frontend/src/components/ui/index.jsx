import { useState, useRef } from "react";
import { C } from "../../constants/data";

export const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

export function Avatar({ name, size = 32, photo = null, style = {} }) {
  const fs = size < 36 ? 11 : size < 56 ? 14 : 22;
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: C.accentBg, border: `1.5px solid ${C.accentB}`,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: fs, color: C.accent, fontWeight: 600,
      flexShrink: 0, overflow: "hidden", ...style
    }}>
      {photo ? <img src={photo} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials(name)}
    </div>
  );
}

export function Badge({ children, color = "green" }) {
  const map = {
    green: { bg: C.greenBg, col: C.green }, red: { bg: C.redBg, col: C.red },
    amber: { bg: C.amberBg, col: C.amber }, blue: { bg: C.blueBg, col: C.blue },
    gray: { bg: C.bg4, col: C.text3 }, gold: { bg: C.accentBg, col: C.accent }
  };
  const { bg, col } = map[color] || map.gray;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4, background: bg, color: col,
      borderRadius: 5, padding: "3px 8px", fontSize: 11, fontWeight: 500
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: col, flexShrink: 0 }} />
      {children}
    </span>
  );
}

export function StatCard({ label, value, change, changeType = "neutral", icon, accentColor = C.accent, accentBg = C.accentBg }) {
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, borderRadius: "50%", background: accentColor, opacity: 0.05 }} />
      <div style={{
        position: "absolute", top: 18, right: 18, width: 36, height: 36, borderRadius: 8, background: accentBg,
        display: "flex", alignItems: "center", justifyContent: "center", color: accentColor
      }}>{icon}</div>
      <div style={{ fontSize: 10, letterSpacing: "1px", textTransform: "uppercase", color: C.text3, marginBottom: 8 }}>{label}</div>
      <div style={{ fontFamily: "'Lora',serif", fontSize: 30, color: C.text, lineHeight: 1, marginBottom: 4 }}>{value}</div>
      {change && <div style={{ fontSize: 12, color: changeType === "up" ? C.green : changeType === "warn" ? C.amber : C.text3 }}>{change}</div>}
    </div>
  );
}

export function Btn({ children, onClick, variant = "default", size = "md", full = false, disabled = false, style = {} }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, borderRadius: 8,
    fontFamily: "'DM Sans',sans-serif", fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer",
    border: "none", transition: "all 0.18s", opacity: disabled ? 0.5 : 1, ...style
  };
  const sizes = { sm: { padding: "5px 10px", fontSize: 12 }, md: { padding: "7px 14px", fontSize: 13 }, lg: { padding: "10px 20px", fontSize: 14 } };
  const variants = {
    default: { background: C.bg3, color: C.text, border: `1px solid ${C.border2}` },
    primary: { background: C.accent, color: C.bg, border: `1px solid ${C.accent}` },
    danger: { background: C.redBg, color: C.red, border: `1px solid ${C.redB}` },
    ghost: { background: "transparent", color: C.text2, border: `1px solid ${C.border}` },
  };
  return (
    <button onClick={onClick} disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], width: full ? "100%" : "auto" }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.opacity = "0.82"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}>
      {children}
    </button>
  );
}

export function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, color: C.text2, marginBottom: 5, fontWeight: 500 }}>{label}</label>}
      <input {...props} style={{
        width: "100%", background: C.bg4, border: `1px solid ${C.border2}`, borderRadius: 8,
        padding: "9px 12px", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, outline: "none",
        transition: "border-color 0.18s", boxSizing: "border-box", ...props.style
      }}
        onFocus={e => e.target.style.borderColor = C.accent}
        onBlur={e => e.target.style.borderColor = C.border2} />
    </div>
  );
}

export function Select({ label, options, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, color: C.text2, marginBottom: 5, fontWeight: 500 }}>{label}</label>}
      <select {...props} style={{
        width: "100%", background: C.bg4, border: `1px solid ${C.border2}`, borderRadius: 8,
        padding: "9px 12px", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, outline: "none",
        appearance: "none", cursor: "pointer"
      }}>
        {options.map(o => <option key={o.v || o} value={o.v || o}>{o.l || o}</option>)}
      </select>
    </div>
  );
}

export function Modal({ open, onClose, title, subtitle, children, footer }) {
  if (!open) return null;
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", zIndex: 200, display: "flex",
        alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)"
      }}>
      <div style={{ background: C.bg2, border: `1px solid ${C.border2}`, borderRadius: 16, width: 480, maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ padding: "24px 24px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 20, color: C.text }}>{title}</div>
            {subtitle && <div style={{ fontSize: 13, color: C.text3, marginTop: 4 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{
            background: "none", border: "none", color: C.text3, cursor: "pointer",
            padding: 4, borderRadius: 6, fontSize: 18, lineHeight: 1
          }}>✕</button>
        </div>
        <div style={{ padding: "20px 24px 0" }}>{children}</div>
        {footer && <div style={{ padding: "12px 24px 24px", display: "flex", gap: 10, justifyContent: "flex-end" }}>{footer}</div>}
      </div>
    </div>
  );
}

export function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 4, background: C.bg4, borderRadius: 2, overflow: "hidden", marginTop: 6 }}>
      <div style={{ height: "100%", borderRadius: 2, background: color, width: `${Math.min(100, Math.max(4, pct))}%`, transition: "width 0.5s ease" }} />
    </div>
  );
}

export function TableCard({ title, subtitle, toolbar, children }) {
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
      <div style={{
        padding: "14px 20px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: 8
      }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: C.text }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: C.text3, marginTop: 1 }}>{subtitle}</div>}
        </div>
        {toolbar && <div style={{ display: "flex", gap: 8 }}>{toolbar}</div>}
      </div>
      {children}
    </div>
  );
}

export function TH({ children }) {
  return (
    <th style={{
      padding: "10px 16px", textAlign: "left", fontSize: 11, letterSpacing: "1px",
      textTransform: "uppercase", color: C.text3, borderBottom: `1px solid ${C.border}`, fontWeight: 500,
      whiteSpace: "nowrap", background: "transparent"
    }}>{children}</th>
  );
}

export function TD({ children, mono = false, muted = false, style = {} }) {
  return (
    <td style={{
      padding: "13px 16px", borderBottom: `1px solid ${C.border}`, fontSize: 13.5,
      verticalAlign: "middle", fontFamily: mono ? "'DM Mono',monospace" : undefined,
      color: muted ? C.text3 : C.text, ...style
    }}>{children}</td>
  );
}