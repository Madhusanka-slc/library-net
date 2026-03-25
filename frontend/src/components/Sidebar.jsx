import { Avatar } from "./ui";
import { C } from "../constants/data";
import { HomeIcon, GridIcon, BookIcon, IssueIcon, UserIcon, HistoryIcon } from "./icons";

const iconMap = {
  Home: HomeIcon,
  Grid: GridIcon,
  Book: BookIcon,
  Issue: IssueIcon,
  User: UserIcon,
  History: HistoryIcon,
};

export default function Sidebar({ currentUser, nav, page, setPage, isAdmin, handleLogout }) {
  return (
    <aside style={{
      width: 240, background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column",
      position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 100
    }}>
      <div style={{ padding: "24px 20px 18px", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontFamily: "'Lora',serif", fontSize: 20, color: C.accent, letterSpacing: "-0.3px" }}>LibraryOS</div>
        <div style={{ fontSize: 10, color: C.text3, letterSpacing: "2px", textTransform: "uppercase", marginTop: 2 }}>Management System</div>
      </div>

      <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
        <div style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: C.text3, padding: "0 8px", marginBottom: 8 }}>
          {isAdmin ? "Admin" : "My Library"}
        </div>
        {nav.map(item => {
          const active = page === item.id;
          const IconComponent = iconMap[item.icon];
          return (
            <button key={item.id} onClick={() => setPage(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8,
              color: active ? C.accent : C.text2, cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
              fontWeight: 400, fontSize: 13.5, border: active ? `1px solid ${C.accentB}` : "1px solid transparent",
              background: active ? C.accentBg : "transparent", width: "100%", textAlign: "left", marginBottom: 2, transition: "all 0.18s"
            }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.background = C.bg4; e.currentTarget.style.color = C.text; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.text2; } }}>
              <span style={{ opacity: active ? 1 : 0.7, flexShrink: 0, display: "flex" }}>
                <IconComponent size={16} color="currentColor" />
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: "14px 12px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.bg3, borderRadius: 8, padding: 8, marginBottom: 8 }}>
          <Avatar name={currentUser.name} size={32} photo={currentUser.photo} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.name}</div>
            <span style={{
              background: isAdmin ? C.accentBg : C.blueBg, color: isAdmin ? C.accent : C.blue, borderRadius: 4, padding: "1px 6px",
              fontSize: 10, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase"
            }}>
              {isAdmin ? "Admin" : "Member"}
            </span>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          width: "100%", padding: "7px", borderRadius: 8, fontSize: 12, fontFamily: "'DM Sans',sans-serif",
          cursor: "pointer", background: "transparent", border: `1px solid ${C.border}`, color: C.text3, transition: "all 0.15s"
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.bg4; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.text3; }}>
          Sign out
        </button>
      </div>
    </aside>
  );
}