export const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";
document.head.appendChild(fontLink);

export const C = {
  bg: "#0D0C0A", bg2: "#161513", bg3: "#1E1C19", bg4: "#272420",
  surface: "#1A1816", border: "rgba(255,255,255,0.07)", border2: "rgba(255,255,255,0.13)",
  text: "#EDE8DF", text2: "#9E9488", text3: "#625D57",
  accent: "#C9A96E", accentBg: "rgba(201,169,110,0.12)", accentB: "rgba(201,169,110,0.28)",
  red: "#E06060", redBg: "rgba(224,96,96,0.11)", redB: "rgba(224,96,96,0.3)",
  green: "#6DBF7E", greenBg: "rgba(109,191,126,0.11)",
  blue: "#7AAECF", blueBg: "rgba(122,174,207,0.11)",
  amber: "#D4934A", amberBg: "rgba(212,147,74,0.11)",
};

export const DEMO_ACCOUNTS = [
  { email: "admin@library.lk", pass: "admin123", role: "admin", name: "Librarian Admin", id: "ADM-001", photo: null },
  { email: "priya@mail.com", pass: "priya123", role: "user", name: "Priya Raman", id: "MEM-042", photo: null },
  { email: "arjun@mail.com", pass: "arjun123", role: "user", name: "Arjun Kumar", id: "MEM-038", photo: null },
];

export const BOOKS = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", cat: "Technology", copies: 5, avail: 3, emoji: "💻", color: "rgba(201,169,110,0.12)",coverImage: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg" },
  { id: 2, title: "Atomic Habits", author: "James Clear", cat: "Self-Help", copies: 4, avail: 0, emoji: "🧠", color: "rgba(122,174,207,0.11)",    coverImage: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", cat: "Fiction", copies: 8, avail: 7, emoji: "📖", color: "rgba(109,191,126,0.11)",coverImage: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg" },
  { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", cat: "Science", copies: 3, avail: 2, emoji: "🔭", color: "rgba(224,96,96,0.11)" ,coverImage: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"},
  { id: 5, title: "Deep Work", author: "Cal Newport", cat: "Self-Help", copies: 3, avail: 1, emoji: "🎯", color: "rgba(201,169,110,0.12)",coverImage: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg" },
  { id: 6, title: "Sapiens", author: "Y. N. Harari", cat: "History", copies: 5, avail: 4, emoji: "🌍", color: "rgba(122,174,207,0.11)" ,coverImage: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg"},
  { id: 7, title: "The Pragmatic Programmer", author: "Hunt & Thomas", cat: "Technology", copies: 2, avail: 0, emoji: "⚙️", color: "rgba(109,191,126,0.11)" ,coverImage: "https://covers.openlibrary.org/b/isbn/9780201616224-L.jpg"},
  { id: 8, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", cat: "Psychology", copies: 4, avail: 3, emoji: "🧩", color: "rgba(224,96,96,0.11)",coverImage: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg" },
];

export const MEMBERS = [
  { id: "MEM-0042", name: "Priya Raman", email: "priya@lib.in", joined: "Jan 2024", borrowed: 14, pending: 0, status: "active" },
  { id: "MEM-0038", name: "Arjun Kumar", email: "arjun@lib.in", joined: "Feb 2024", borrowed: 9, pending: 1, status: "active" },
  { id: "MEM-0051", name: "Sunita Nair", email: "sunita@lib.in", joined: "Mar 2024", borrowed: 6, pending: 2, status: "overdue" },
  { id: "MEM-0029", name: "Rohit Mehta", email: "rohit@lib.in", joined: "Nov 2023", borrowed: 22, pending: 0, status: "active" },
  { id: "MEM-0067", name: "Kavya Singh", email: "kavya@lib.in", joined: "Apr 2024", borrowed: 3, pending: 0, status: "inactive" },
];

export const ISSUED = [
  { id: "ISS-001", member: "Priya Raman", memberId: "MEM-0042", book: "Clean Code", emoji: "💻", issued: "Mar 16", due: "Mar 30", daysLeft: 7, status: "active" },
  { id: "ISS-002", member: "Arjun Kumar", memberId: "MEM-0038", book: "The Pragmatic Programmer", emoji: "⚙️", issued: "Mar 10", due: "Mar 24", daysLeft: 1, status: "dueSoon" },
  { id: "ISS-003", member: "Sunita Nair", memberId: "MEM-0051", book: "Atomic Habits", emoji: "🧠", issued: "Mar 05", due: "Mar 19", daysLeft: -4, status: "overdue" },
  { id: "ISS-004", member: "Rohit Mehta", memberId: "MEM-0029", book: "Deep Work", emoji: "🎯", issued: "Mar 18", due: "Apr 01", daysLeft: 9, status: "active" },
];

export const BORROWED_USER = [
  { id: 1, title: "The Pragmatic Programmer", author: "Hunt & Thomas", emoji: "⚙️", color: "rgba(122,174,207,0.11)", due: "Mar 25, 2025", daysLeft: 2, penaltyPerDay: 10, status: "dueSoon" },
  { id: 2, title: "Deep Work", author: "Cal Newport", emoji: "🎯", color: "rgba(201,169,110,0.12)", due: "Apr 01, 2025", daysLeft: 9, penaltyPerDay: 10, status: "active" },
  { id: 3, title: "Sapiens", author: "Y. N. Harari", emoji: "🌍", color: "rgba(109,191,126,0.11)", due: "Mar 19, 2025", daysLeft: -4, penaltyPerDay: 10, status: "overdue" },
];

export const HISTORY = [
  { title: "Clean Code", emoji: "💻", issued: "Feb 01", returned: "Feb 14", days: 13, penalty: 0, ontime: true },
  { title: "Atomic Habits", emoji: "🧠", issued: "Jan 10", returned: "Jan 28", days: 18, penalty: 40, ontime: false },
  { title: "The Great Gatsby", emoji: "📖", issued: "Dec 15", returned: "Dec 29", days: 14, penalty: 0, ontime: true },
  { title: "A Brief History of Time", emoji: "🔭", issued: "Nov 20", returned: "Dec 03", days: 13, penalty: 0, ontime: true },
  { title: "Thinking, Fast and Slow", emoji: "🧩", issued: "Oct 08", returned: "Oct 28", days: 20, penalty: 60, ontime: false },
  { title: "The Lean Startup", emoji: "🚀", issued: "Sep 01", returned: "Sep 14", days: 13, penalty: 0, ontime: true },
];

export const SEED_POSTS = [
  { id: "P001", authorId: "MEM-042", authorName: "Priya Raman", bookTitle: "Clean Code", emoji: "💻", thought: "Absolutely changed how I think about writing software. Every developer should read this!", date: "2025-03-20", likes: ["MEM-038"], comments: [{ id: "C1", authorId: "MEM-038", authorName: "Arjun Kumar", text: "100% agree! The chapter on meaningful names alone is worth it.", date: "2025-03-21" }],coverImage: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg" },
  { id: "P002", authorId: "MEM-038", authorName: "Arjun Kumar", bookTitle: "Sapiens", emoji: "🌍", thought: "Mind-blowing perspective on human history. The cognitive revolution section made me question everything.", date: "2025-03-18", likes: [], comments: [],coverImage: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg" },
  { id: "P003", authorId: "MEM-042", authorName: "Priya Raman", bookTitle: "Atomic Habits", emoji: "🧠", thought: "The 1% better every day concept is extraordinary. Already started a habit tracker!", date: "2025-03-10", likes: ["MEM-038"], comments: [{ id: "C2", authorId: "MEM-038", authorName: "Arjun Kumar", text: "Which tracker are you using?", date: "2025-03-11" }, { id: "C3", authorId: "MEM-042", authorName: "Priya Raman", text: "Just a notebook! Old school 📓", date: "2025-03-11" }],coverImage: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
];

export const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
export const uid = () => Math.random().toString(36).slice(2, 7).toUpperCase();
export const today = () => new Date().toISOString().slice(0, 10);
export const fmtDate = d => { if (!d) return "—"; return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }); };