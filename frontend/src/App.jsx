import { useState, useRef, useCallback } from "react";
import LoginPage from "./components/LoginPage";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Toast from "./components/Toast";
import { C, DEMO_ACCOUNTS, BOOKS, MEMBERS, ISSUED, BORROWED_USER, HISTORY, SEED_POSTS } from "./constants/data";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("home");
  const [toastState, setToastState] = useState({ visible: false, msg: "", type: "success" });
  const timerRef = useRef(null);

  const toast = useCallback((msg, type = "success") => {
    setToastState({ visible: true, msg, type });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastState(s => ({ ...s, visible: false })), 3000);
  }, []);

  const handleLogin = acc => { setCurrentUser(acc); setPage("home"); };
  const handleLogout = () => { setCurrentUser(null); setPage("home"); };

  if (!currentUser) {
    return (
      <>
        <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#272420;border-radius:3px}`}</style>
        <LoginPage onLogin={handleLogin} />
      </>
    );
  }

  const isAdmin = currentUser.role === "admin";

  const adminNav = [
    { id: "home", label: "Home", icon: "Home" },
    { id: "admin-dashboard", label: "Dashboard", icon: "Grid" },
    { id: "admin-books", label: "Books", icon: "Book" },
    { id: "admin-issue", label: "Issue / Return", icon: "Issue" },
    { id: "admin-users", label: "Members", icon: "User" },
  ];

  const userNav = [
    { id: "home", label: "Home", icon: "Home" },
    { id: "user-dashboard", label: "Dashboard", icon: "Grid" },
    { id: "user-borrowed", label: "Borrowed", icon: "Book" },
    { id: "user-history", label: "History", icon: "History" },
    { id: "user-profile", label: "Profile", icon: "User" },
  ];

  const nav = isAdmin ? adminNav : userNav;

  const pageTitles = {
    "home": "Home",
    "admin-dashboard": "Dashboard", "admin-books": "Books Catalog", "admin-issue": "Issue & Return", "admin-users": "Members",
    "user-dashboard": "My Dashboard", "user-borrowed": "Borrowed Books", "user-history": "Borrow History", "user-profile": "My Profile",
  };

  const pageSubs = {
    "home": "Library community — share books you love",
    "admin-dashboard": "Library overview", "admin-books": "2,847 books in library", "admin-issue": "Manage book transactions", "admin-users": "384 registered users",
    "user-dashboard": `Welcome back, ${currentUser.name.split(" ")[0]}`, "user-borrowed": "Active & overdue", "user-history": "All past transactions", "user-profile": "Account settings",
  };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: C.bg, color: C.text, minHeight: "100vh", display: "flex" }}>
      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#272420;border-radius:3px}`}</style>
      <Toast msg={toastState.msg} type={toastState.type} visible={toastState.visible} />

      <Sidebar
        currentUser={currentUser}
        nav={nav}
        page={page}
        setPage={setPage}
        isAdmin={isAdmin}
        handleLogout={handleLogout}
      />

      <MainContent
        page={page}
        pageTitles={pageTitles}
        pageSubs={pageSubs}
        currentUser={currentUser}
        toast={toast}
        setCurrentUser={setCurrentUser}
      />
    </div>
  );
}