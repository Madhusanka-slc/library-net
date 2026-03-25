import { C } from "../constants/data";
import { Btn } from "./ui";
import HomeFeed from "./HomeFeed";
import AdminDashboard from "./admin/AdminDashboard";
import AdminBooks from "./admin/AdminBooks";
import AdminIssueReturn from "./admin/AdminIssueReturn";
import AdminUsers from "./admin/AdminUsers";
import UserDashboard from "./user/UserDashboard";
import UserBorrowed from "./user/UserBorrowed";
import UserHistory from "./user/UserHistory";
import UserProfile from "./user/UserProfile";

export default function MainContent({ page, pageTitles, pageSubs, currentUser, toast, setCurrentUser }) {
  const isAdmin = currentUser.role === "admin";

  return (
    <main style={{ marginLeft: 240, flex: 1, minHeight: "100vh" }}>
      <div style={{
        background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "0 32px", height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50
      }}>
        <div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 18, color: C.text, lineHeight: 1.2 }}>{pageTitles[page]}</div>
          <div style={{ fontSize: 12, color: C.text3 }}>{pageSubs[page]}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {(page === "admin-books" || page === "admin-dashboard") && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0 12px", height: 34 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke={C.text3} strokeWidth="1.3" /><path d="M9.5 9.5l2.5 2.5" stroke={C.text3} strokeWidth="1.3" strokeLinecap="round" /></svg>
              <input placeholder="Search books, users…" style={{ background: "none", border: "none", outline: "none", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13, width: 200 }} />
            </div>
          )}
          {page === "admin-books" && <Btn size="sm" variant="primary">+ Add Book</Btn>}
          {page === "admin-users" && <Btn size="sm" variant="primary">+ Add Member</Btn>}
          {page === "user-profile" && <Btn size="sm" variant="primary" onClick={() => toast("Profile saved!", "success")}>Save Changes</Btn>}
        </div>
      </div>

      {page === "home" && <HomeFeed currentUser={currentUser} />}
      {isAdmin && page === "admin-dashboard" && <AdminDashboard toast={toast} />}
      {isAdmin && page === "admin-books" && <AdminBooks toast={toast} />}
      {isAdmin && page === "admin-issue" && <AdminIssueReturn toast={toast} />}
      {isAdmin && page === "admin-users" && <AdminUsers toast={toast} />}
      {!isAdmin && page === "user-dashboard" && <UserDashboard toast={toast} />}
      {!isAdmin && page === "user-borrowed" && <UserBorrowed toast={toast} />}
      {!isAdmin && page === "user-history" && <UserHistory />}
      {!isAdmin && page === "user-profile" && <UserProfile toast={toast} currentUser={currentUser} setCurrentUser={setCurrentUser} />}
    </main>
  );
}