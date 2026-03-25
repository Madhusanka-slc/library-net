import { C, BORROWED_USER } from "../../constants/data";
import { TableCard, TH, TD, Badge, Btn } from "../ui";
import { ClockIcon } from "../icons";

export default function UserBorrowed({ toast }) {
  return (
    <div style={{ padding: 32 }}>
      <TableCard title="Current Borrows">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>Book</TH><TH>Issue Date</TH><TH>Due Date</TH><TH>Status</TH><TH>Penalty</TH>
            </tr>
          </thead>
          <tbody>
            {BORROWED_USER.map(b => (
              <tr key={b.id} onMouseEnter={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "transparent")}>
                <TD>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{b.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>{b.title}</div>
                      <div style={{ fontSize: 11, color: C.text3 }}>{b.author}</div>
                    </div>
                  </div>
                </TD>
                <TD mono muted>Mar 11, 2025</TD>
                <TD mono>{b.due}</TD>
                <TD>
                  {b.status === "active" ? <Badge color="green">Active</Badge> :
                    b.status === "dueSoon" ? <Badge color="amber">Due in {b.daysLeft} days</Badge> :
                      <Badge color="red">Overdue {Math.abs(b.daysLeft)} days</Badge>}
                </TD>
                <TD mono style={{ color: b.status === "overdue" ? C.red : C.text3, fontWeight: b.status === "overdue" ? 600 : 400 }}>
                  {b.status === "overdue" ? `₹${Math.abs(b.daysLeft) * b.penaltyPerDay}` : "—"}
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <div style={{ background: C.surface, border: `1px solid rgba(224,96,96,0.25)`, borderRadius: 10, padding: 16, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 8, background: C.redBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <ClockIcon color={C.red} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500 }}>Outstanding penalty of <span style={{ color: C.red, fontFamily: "'DM Mono',monospace" }}>₹ 40</span></div>
          <div style={{ fontSize: 12, color: C.text3, marginTop: 2 }}>Sapiens is 4 days overdue. ₹10 per day is charged.</div>
        </div>
        <Btn variant="danger" size="sm" onClick={() => toast("Penalty noted", "success")}>Noted</Btn>
      </div>
    </div>
  );
}