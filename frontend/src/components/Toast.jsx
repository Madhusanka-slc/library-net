import { C } from "../constants/data";

export default function Toast({ msg, type, visible }) {
  if (!visible) return null;
  return (
    <div style={{
      position: "fixed", top: 24, right: 24, zIndex: 500, background: C.bg2, border: `1px solid ${C.border2}`,
      borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 8px 32px rgba(0,0,0,0.4)", maxWidth: 300, fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: C.text
    }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: type === "success" ? C.green : C.red, flexShrink: 0 }} />
      {msg}
    </div>
  );
}