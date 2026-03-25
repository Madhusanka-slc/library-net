import { useState } from "react";
import { C, DEMO_ACCOUNTS } from "../constants/data";
import { Input, Btn, Badge } from "./ui";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("admin@library.lk");
  const [pass, setPass] = useState("admin123");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setErr("");
    setLoading(true);
    setTimeout(() => {
      const acc = DEMO_ACCOUNTS.find(a => a.email === email.trim().toLowerCase() && a.pass === pass);
      if (acc) {
        onLogin(acc);
      } else {
        setErr("Invalid email or password.");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div style={{
      minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans',sans-serif", backgroundImage: `radial-gradient(ellipse at 20% 50%,rgba(201,169,110,0.04) 0%,transparent 60%)`
    }}>
      <div style={{ width: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 38, color: C.accent, letterSpacing: "-0.5px" }}>LibraryOS</div>
          <div style={{ fontSize: 11, color: C.text3, letterSpacing: "2px", textTransform: "uppercase", marginTop: 4 }}>Management System</div>
        </div>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 32 }}>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 22, color: C.text, marginBottom: 4 }}>Welcome back</div>
          <div style={{ fontSize: 13, color: C.text3, marginBottom: 24 }}>Sign in to your library account</div>
          {err && <div style={{
            background: C.redBg, border: `1px solid ${C.redB}`, borderRadius: 8, padding: "10px 14px",
            fontSize: 13, color: C.red, marginBottom: 16
          }}>{err}</div>}
          <Input label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com" onKeyDown={e => e.key === "Enter" && handle()} />
          <Input label="Password" type="password" value={pass} onChange={e => setPass(e.target.value)}
            placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handle()} />
          <Btn variant="primary" full onClick={handle} disabled={loading} style={{ marginTop: 8, marginBottom: 24 }}>
            {loading ? "Signing in…" : "Sign In →"}
          </Btn>
          <div style={{ background: C.bg3, borderRadius: 10, padding: 14, border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 11, color: C.text3, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 10 }}>Demo Accounts — click to fill</div>
            {DEMO_ACCOUNTS.map(a => (
              <div key={a.email} onClick={() => { setEmail(a.email); setPass(a.pass); setErr(""); }}
                style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 8px",
                  borderRadius: 7, cursor: "pointer", marginBottom: 4, transition: "background 0.15s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = C.bg4}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div>
                  <span style={{ fontSize: 13, color: C.text }}>{a.name}</span>
                  <span style={{ fontSize: 11, color: C.text3, marginLeft: 8 }}>{a.email}</span>
                </div>
                <Badge color={a.role === "admin" ? "gold" : "blue"}>{a.role === "admin" ? "Admin" : "User"}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}