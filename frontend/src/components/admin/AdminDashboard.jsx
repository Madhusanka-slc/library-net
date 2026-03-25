import { C, ISSUED } from "../../constants/data";
import { StatCard, TableCard, TH, TD, Btn, ProgressBar, Badge } from "../ui";
import { BookIcon, UserIcon, IssueIcon, ClockIcon } from "../icons";

export default function AdminDashboard({ toast }) {
  const bars = [45, 70, 55, 90, 65, 80, 38];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const cats = [["Technology", 78], ["Self-Help", 65], ["Fiction", 52], ["Science", 44], ["History", 31]];
  const catColors = [C.accent, C.blue, C.green, C.amber, C.text3];

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Books" value="2,847" change="↑ 12 added this week" changeType="up" accentColor={C.accent} accentBg={C.accentBg} icon={<BookIcon />} />
        <StatCard label="Registered Users" value="384" change="↑ 8 new this month" changeType="up" accentColor={C.blue} accentBg={C.blueBg} icon={<UserIcon />} />
        <StatCard label="Currently Issued" value="127" change="94 due this week" accentColor={C.green} accentBg={C.greenBg} icon={<IssueIcon />} />
        <StatCard label="Overdue Books" value="23" change="₹ 4,600 pending" changeType="warn" accentColor={C.red} accentBg={C.redBg} icon={<ClockIcon />} />
      </div>
      <TableCard title="Recent Issues" subtitle="Books issued in the last 7 days"
        toolbar={[<Btn key="1" size="sm" onClick={() => toast("Issue panel opened", "success")}>Issue Book</Btn>, <Btn key="2" size="sm">Export</Btn>]}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>User</TH><TH>Book</TH><TH>Issued</TH><TH>Due Date</TH><TH>Status</TH><TH>Actions</TH>
            </tr>
          </thead>
          <tbody>
            {ISSUED.map(row => (
              <tr key={row.id} style={{ transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => e.currentTarget.querySelectorAll("td").forEach(c => c.style.background = "transparent")}>
                <TD>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div><div style={{ fontWeight: 500 }}>{row.member}</div><div style={{ fontSize: 11, color: C.text3 }}>{row.memberId}</div></div>
                  </div>
                </TD>
                <TD><div style={{ fontWeight: 500 }}>{row.book}</div><div style={{ fontSize: 11, color: C.text3 }}>ISBN · {row.emoji}</div></TD>
                <TD mono muted>{row.issued}, 2025</TD>
                <TD mono>{row.due}, 2025</TD>
                <TD>{row.status === "active" ? <Badge color="green">Active</Badge> : row.status === "dueSoon" ? <Badge color="amber">Due Soon</Badge> : <Badge color="red">Overdue</Badge>}</TD>
                <TD>{row.status === "overdue"
                  ? <Btn size="sm" variant="danger" onClick={() => toast(`₹${Math.abs(row.daysLeft) * 10} penalty notice sent`, "error")}>₹{Math.abs(row.daysLeft) * 10} Fine</Btn>
                  : row.status === "dueSoon" ? <Btn size="sm" onClick={() => toast("Extension granted", "success")}>Extend</Btn>
                    : <Btn size="sm" onClick={() => toast("Book returned successfully", "success")}>Return</Btn>}</TD>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <TableCard title="Weekly Borrowing" subtitle="Books issued per day">
          <div style={{ padding: "20px 20px 16px" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 80 }}>
              {bars.map((b, i) => (
                <div key={i} style={{
                  flex: 1, height: `${b}%`, borderRadius: "3px 3px 0 0",
                  background: i === 3 ? C.accent : C.accentBg, transition: "background 0.2s", cursor: "pointer"
                }}
                  onMouseEnter={e => e.target.style.background = C.accent}
                  onMouseLeave={e => e.target.style.background = i === 3 ? C.accent : C.accentBg} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              {days.map(d => <span key={d} style={{ fontSize: 11, color: C.text3 }}>{d}</span>)}
            </div>
          </div>
        </TableCard>
        <TableCard title="Popular Categories">
          <div style={{ padding: "14px 20px" }}>
            {cats.map(([cat, val], i) => (
              <div key={cat} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: C.text }}>{cat}</span>
                  <span style={{ fontSize: 12, fontFamily: "'DM Mono',monospace", color: C.text3 }}>{val} issues</span>
                </div>
                <ProgressBar pct={val} color={catColors[i]} />
              </div>
            ))}
          </div>
        </TableCard>
      </div>
    </div>
  );
}