import { useState } from "react";
import { C } from "../../constants/data";
import { TableCard, Input, Btn } from "../ui";
import { IssueIcon } from "../icons";

export default function AdminIssueReturn({ toast }) {
  const [memberId, setMemberId] = useState("");
  const [bookQuery, setBookQuery] = useState("");
  const [issueDate, setIssueDate] = useState("2025-03-23");
  const [dueDate, setDueDate] = useState("2025-04-06");

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <TableCard title="Issue a Book">
          <div style={{ padding: 20 }}>
            <Input label="Member ID / Name" value={memberId} onChange={e => setMemberId(e.target.value)} placeholder="Search member…" />
            <Input label="Book ISBN / Title" value={bookQuery} onChange={e => setBookQuery(e.target.value)} placeholder="Scan or search book…" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="Issue Date" type="date" value={issueDate} onChange={e => setIssueDate(e.target.value)} />
              <Input label="Due Date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
            </div>
            <div style={{ background: C.bg3, borderRadius: 8, padding: 12, marginBottom: 16, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 11, color: C.text3, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.8px" }}>Summary</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13 }}>Borrow period</span>
                <span style={{ fontSize: 13, fontFamily: "'DM Mono',monospace", color: C.accent }}>14 days</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13 }}>Penalty per day</span>
                <span style={{ fontSize: 13, fontFamily: "'DM Mono',monospace", color: C.text3 }}>₹ 10</span>
              </div>
            </div>
            <Btn full variant="primary" onClick={() => toast("Book issued successfully!", "success")}>
              <IssueIcon /> Issue Book
            </Btn>
          </div>
        </TableCard>
        <TableCard title="Process Return">
          <div style={{ padding: 20 }}>
            <Input label="Issue ID / Book ISBN" placeholder="Enter issue ID…" />
            <div style={{ background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 10, padding: 14, marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 6, background: C.amberBg,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0
                }}>💻</div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 13.5 }}>Clean Code</div>
                  <div style={{ fontSize: 12, color: C.text3 }}>Issued to: Sunita Nair</div>
                </div>
              </div>
              <div style={{ height: 1, background: C.border, margin: "10px 0" }} />
              {[["Issue Date", "Mar 05, 2025", false], ["Due Date", "Mar 19, 2025", false], ["Days Overdue", "4 days", true], ["Penalty", "₹ 40", true]].map(([lbl, val, warn]) => (
                <div key={lbl} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: C.text3 }}>{lbl}</span>
                  <span style={{ fontSize: warn ? 13 : 12, fontFamily: "'DM Mono',monospace", color: warn ? C.red : C.text, fontWeight: warn ? 600 : 400 }}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{ position: "relative", paddingLeft: 24, marginBottom: 16 }}>
              <div style={{ position: "absolute", left: 6, top: 6, bottom: 6, width: 1, background: C.border }} />
              {[
                { label: "Book Issued", meta: "Mar 05, 2025 · Sunita Nair", done: true, active: false },
                { label: "Return Processing", meta: "Penalty: ₹ 40", done: false, active: true },
                { label: "Completed", meta: "—", done: false, active: false }
              ].map((t, i) => (
                <div key={i} style={{ position: "relative", paddingBottom: i < 2 ? 18 : 0 }}>
                  <div style={{
                    position: "absolute", left: -21, top: 4, width: 12, height: 12, borderRadius: "50%",
                    background: t.done ? C.accent : t.active ? C.bg2 : C.bg3,
                    border: `1.5px solid ${t.done || t.active ? C.accent : C.border2}`,
                    boxShadow: t.active ? `0 0 0 3px ${C.accentBg}` : undefined
                  }} />
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{t.label}</div>
                  <div style={{ fontSize: 12, color: C.text3, marginTop: 2 }}>{t.meta}</div>
                </div>
              ))}
            </div>
            <Btn full variant="primary" onClick={() => toast("Book returned & penalty collected!", "success")} style={{ marginBottom: 8 }}>Confirm Return + Collect ₹ 40</Btn>
            <Btn full onClick={() => toast("Book returned — penalty waived", "success")}>Return (Waive Penalty)</Btn>
          </div>
        </TableCard>
      </div>
    </div>
  );
}