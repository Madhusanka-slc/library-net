import { useState } from "react";
import { C, MEMBERS } from "../../constants/data";
import { TableCard, TH, TD, Btn, Input, Select, Modal, Avatar, Badge } from "../ui";

export default function AdminUsers({ toast }) {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ first: "", last: "", email: "", phone: "", type: "Standard", pass: "" });
  const statusColor = { active: "green", overdue: "red", inactive: "gray" };
  const filtered = MEMBERS.filter(m => !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.id.includes(search));

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members…"
          style={{
            background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 14px",
            color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13, width: 260, outline: "none"
          }}
          onFocus={e => e.target.style.borderColor = C.accent}
          onBlur={e => e.target.style.borderColor = C.border} />
        <Btn variant="primary" size="sm" onClick={() => setShowAdd(true)}>+ Add Member</Btn>
      </div>
      <TableCard title="All Members" toolbar={[<Btn key="e" size="sm">Export CSV</Btn>]}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>Member</TH><TH>Member ID</TH><TH>Joined</TH><TH>Borrowed</TH><TH>Pending</TH><TH>Status</TH><TH>Action</TH>
            </tr>
          </thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id} onMouseEnter={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "transparent")}>
                <TD>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar name={m.name} size={32} />
                    <div>
                      <div style={{ fontWeight: 500 }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: C.text3 }}>{m.email}</div>
                    </div>
                  </div>
                </TD>
                <TD mono muted>{m.id}</TD>
                <TD muted>{m.joined}</TD>
                <TD mono>{m.borrowed}</TD>
                <TD>{m.pending > 0 ? <Badge color="amber">{m.pending} books</Badge> : <span style={{ color: C.text3 }}>—</span>}</TD>
                <TD><Badge color={statusColor[m.status]}>{m.status}</Badge></TD>
                <TD><Btn size="sm" onClick={() => toast(`Opened ${m.name}'s profile`, "success")}>View</Btn></TD>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Register Member" subtitle="A default profile photo will be assigned"
        footer={[<Btn key="c" onClick={() => setShowAdd(false)}>Cancel</Btn>, <Btn key="s" variant="primary" onClick={() => { setShowAdd(false); toast("Member registered!", "success"); }}>Register Member</Btn>]}>
        <div style={{ textAlign: "center", padding: "16px 0 20px", borderBottom: `1px solid ${C.border}`, marginBottom: 20 }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", background: C.accentBg, border: `2px dashed ${C.accentB}`,
            display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px"
          }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="10" r="5" stroke={C.accent} strokeWidth="1.5" />
              <path d="M4 26c0-5.52 4.48-10 10-10s10 4.48 10 10" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ fontSize: 12, color: C.text3 }}>Default profile photo assigned automatically</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="First Name *" value={form.first} onChange={e => setForm(f => ({ ...f, first: e.target.value }))} placeholder="First name" />
          <Input label="Last Name *" value={form.last} onChange={e => setForm(f => ({ ...f, last: e.target.value }))} placeholder="Last name" />
        </div>
        <Input label="Email Address *" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="user@example.com" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="Phone" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 …" />
          <Select label="Membership Type" options={["Standard", "Premium", "Student"]} value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} />
        </div>
        <Input label="Temporary Password *" type="password" value={form.pass} onChange={e => setForm(f => ({ ...f, pass: e.target.value }))} placeholder="Set initial password…" />
      </Modal>
    </div>
  );
}