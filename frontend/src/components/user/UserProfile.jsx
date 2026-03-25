import { useState, useRef } from "react";
import { C } from "../../constants/data";
import { TableCard, Input, Btn, Avatar } from "../ui";

export default function UserProfile({ toast, currentUser, setCurrentUser }) {
  const [photo, setPhoto] = useState(currentUser.photo);
  const [form, setForm] = useState({
    first: currentUser.name.split(" ")[0],
    last: currentUser.name.split(" ").slice(1).join(" "),
    email: currentUser.email,
    phone: "+91 98765 43210",
    address: ""
  });
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const fileRef = useRef();

  const handlePhoto = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      setPhoto(ev.target.result);
      setCurrentUser(u => ({ ...u, photo: ev.target.result }));
      toast("Profile photo updated!", "success");
    };
    r.readAsDataURL(f);
  };

  const summaryRows = [
    ["Member Since", "Feb 14, 2024", false],
    ["Membership Type", "Standard", false],
    ["Max Books Allowed", "2 at a time", false],
    ["Total Borrowed", "9 books", false],
    ["Penalty Balance", "₹ 40", true]
  ];

  return (
    <div style={{ padding: 32 }}>
      <div style={{
        background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14,
        padding: 28, marginBottom: 24, display: "flex", alignItems: "center", gap: 24
      }}>
        <div style={{ position: "relative" }}>
          <Avatar name={currentUser.name} size={80} photo={photo} />
          <label htmlFor="photo-inp" style={{
            position: "absolute", bottom: 0, right: 0, width: 26, height: 26, borderRadius: "50%",
            background: C.accent, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", border: `2px solid ${C.bg2}`
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1.5V8M3.5 4L6 1.5 8.5 4M2 9.5h8" stroke={C.bg} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </label>
          <input ref={fileRef} id="photo-inp" type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
        </div>
        <div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 22, color: C.text, marginBottom: 4 }}>{form.first} {form.last}</div>
          <span style={{
            background: C.blueBg, color: C.blue, borderRadius: 4, padding: "2px 7px",
            fontSize: 10, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase",
            display: "inline-block", marginBottom: 8
          }}>Member</span>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {[["👤", `Member ID: ${currentUser.id}`], ["📅", "Joined Feb 2024"], ["✉️", form.email]].map(([ic, txt]) => (
              <div key={txt} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, color: C.text3 }}>
                <span style={{ fontSize: 13 }}>{ic}</span>{txt}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <TableCard title="Personal Information">
          <div style={{ padding: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="First Name" value={form.first} onChange={e => setForm(f => ({ ...f, first: e.target.value }))} />
              <Input label="Last Name" value={form.last} onChange={e => setForm(f => ({ ...f, last: e.target.value }))} />
            </div>
            <Input label="Email Address" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            <Input label="Phone Number" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            <Input label="Address" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Your address…" />
            <Btn full variant="primary" onClick={() => toast("Profile updated!", "success")}>Save Changes</Btn>
          </div>
        </TableCard>
        <div>
          <TableCard title="Membership Summary">
            <div style={{ padding: "0 20px 4px" }}>
              {summaryRows.map(([lbl, val, warn]) => (
                <div key={lbl} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 13, color: C.text3 }}>{lbl}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: warn ? C.red : C.text, fontFamily: warn ? "'DM Mono',monospace" : undefined }}>{val}</span>
                </div>
              ))}
            </div>
          </TableCard>
          <TableCard title="Security" style={{ marginTop: 16 }}>
            <div style={{ padding: 20 }}>
              <Input label="Current Password" type="password" value={curPass} onChange={e => setCurPass(e.target.value)} placeholder="••••••••" />
              <Input label="New Password" type="password" value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="••••••••" />
              <Btn full onClick={() => toast("Password updated!", "success")}>Update Password</Btn>
            </div>
          </TableCard>
        </div>
      </div>
    </div>
  );
}