import { C, BORROWED_USER } from "../../constants/data";
import { StatCard, ProgressBar, Btn } from "../ui";
import { BookIcon, ClockIcon, CheckIcon } from "../icons";

export default function UserDashboard({ toast }) {
  const deadlineColor = s => s === "overdue" ? C.red : s === "dueSoon" ? C.amber : C.green;

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Currently Borrowed" value="3" change="Books in hand" accentColor={C.blue} accentBg={C.blueBg} icon={<BookIcon />} />
        <StatCard label="Due Soon" value="1" change="In 2 days" changeType="warn" accentColor={C.amber} accentBg={C.amberBg} icon={<ClockIcon />} />
        <StatCard label="Books Read (All)" value="9" change="↑ 3 this year" changeType="up" accentColor={C.green} accentBg={C.greenBg} icon={<CheckIcon />} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 500, color: C.text, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        Active Borrows <span style={{ fontSize: 12, color: C.text3, fontWeight: 400 }}>3 books</span>
      </div>
      {BORROWED_USER.map(b => (
        <div key={b.id} style={{
          background: C.surface, border: `1px solid ${b.status === "overdue" ? "rgba(224,96,96,0.3)" : C.border}`,
          borderRadius: 10, padding: 16, display: "flex", alignItems: "center", gap: 16, marginBottom: 12, transition: "border-color 0.2s"
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = b.status === "overdue" ? "rgba(224,96,96,0.5)" : C.border2}
          onMouseLeave={e => e.currentTarget.style.borderColor = b.status === "overdue" ? "rgba(224,96,96,0.3)" : C.border}>
          <div style={{
            width: 44, height: 44, borderRadius: 8, background: b.color,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0
          }}>{b.emoji}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: C.text }}>{b.title}</div>
            <div style={{ fontSize: 12, color: C.text3, marginBottom: 6 }}>{b.author}</div>
            <div style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 5, color: deadlineColor(b.status) }}>
              <ClockIcon size={12} />
              {b.status === "overdue" ? `Overdue by ${Math.abs(b.daysLeft)} days` : b.status === "dueSoon" ? `Due in ${b.daysLeft} days — return soon` : `Due ${b.due}`}
            </div>
            <ProgressBar pct={b.status === "overdue" ? 100 : Math.max(8, 100 - (b.daysLeft / 14) * 100)} color={deadlineColor(b.status)} />
          </div>
          {b.status === "overdue" && (
            <div style={{ background: C.redBg, border: "1px solid rgba(224,96,96,0.25)", borderRadius: 7, padding: "8px 12px", textAlign: "center", flexShrink: 0 }}>
              <div style={{ fontSize: 11, color: C.red }}>Penalty</div>
              <div style={{ fontSize: 16, fontFamily: "'DM Mono',monospace", fontWeight: 600, color: C.red }}>₹{Math.abs(b.daysLeft) * b.penaltyPerDay}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}