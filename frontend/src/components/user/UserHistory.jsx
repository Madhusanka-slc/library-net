import { C, HISTORY } from "../../constants/data";
import { StatCard, TableCard, Badge } from "../ui";
import { BookIcon, CheckIcon, ClockIcon } from "../icons";

export default function UserHistory() {
  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Books Read" value="9" accentColor={C.accent} accentBg={C.accentBg} icon={<BookIcon />} />
        <StatCard label="On-time Returns" value="7" accentColor={C.green} accentBg={C.greenBg} icon={<CheckIcon />} />
        <StatCard label="Total Penalties Paid" value="₹120" accentColor={C.red} accentBg={C.redBg} icon={<ClockIcon />} />
      </div>
      <TableCard title="Transaction History">
        <div style={{ padding: "8px 20px" }}>
          {HISTORY.map((h, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < HISTORY.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: h.ontime ? C.greenBg : C.redBg,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0
              }}>{h.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: C.text }}>{h.title}</div>
                <div style={{ fontSize: 12, color: C.text3 }}>{h.issued} → {h.returned} · {h.days} days</div>
              </div>
              {h.penalty > 0 ? <Badge color="red">₹{h.penalty} penalty</Badge> : <Badge color="green">On time</Badge>}
            </div>
          ))}
        </div>
      </TableCard>
    </div>
  );
}