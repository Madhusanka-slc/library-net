import { useState } from "react";
import { C, BOOKS } from "../../constants/data";
import { Btn, Input, Select, Modal } from "../ui";
import { Badge } from "../ui";

export default function AdminBooks({ toast }) {
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", author: "", isbn: "", cat: "Technology", copies: 1, year: 2025 });
  const tabs = ["All", "Available", "Issued", "Low Stock"];

  const filtered = BOOKS.filter(b => {
    if (tab === "Available" && b.avail === 0) return false;
    if (tab === "Issued" && b.avail > 0) return false;
    if (tab === "Low Stock" && b.avail > 1) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase()) && !b.author.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", gap: 4, background: C.bg3, borderRadius: 10, padding: 4, width: "fit-content", marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "7px 16px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "none",
            fontFamily: "'DM Sans',sans-serif", fontWeight: 500, transition: "all 0.18s",
            background: tab === t ? C.bg2 : "transparent", color: tab === t ? C.text : C.text3,
            boxShadow: tab === t ? `0 0 0 1px ${C.border}` : undefined
          }}>{t}</button>
        ))}
      </div>
      <div style={{ marginBottom: 20 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or author…"
          style={{
            background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 14px",
            color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13, width: 280, outline: "none"
          }}
          onFocus={e => e.target.style.borderColor = C.accent}
          onBlur={e => e.target.style.borderColor = C.border} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16 }}>
        {filtered.map(b => (
          <div key={b.id} style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: 16,
            cursor: "pointer", transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.border2; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{
              width: "100%", height: 110, borderRadius: 7, background: b.color,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, marginBottom: 12
            }}>{b.emoji}</div>
            <div style={{ fontWeight: 500, fontSize: 13.5, color: C.text, marginBottom: 2, lineHeight: 1.35 }}>{b.title}</div>
            <div style={{ fontSize: 12, color: C.text3, marginBottom: 10 }}>{b.author}</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <Badge color={b.avail === 0 ? "red" : "green"}>{b.avail === 0 ? "Unavailable" : `${b.avail} avail`}</Badge>
              <span style={{ fontSize: 11, color: C.text3 }}>{b.copies} copies</span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <Btn size="sm" full onClick={() => toast(`"${b.title}" issued!`, "success")}>Issue</Btn>
              <Btn size="sm" onClick={() => toast("Details opened", "success")} style={{ padding: "5px 8px" }}>→</Btn>
            </div>
          </div>
        ))}
      </div>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Book" subtitle="Add a book to the library catalog"
        footer={[<Btn key="c" onClick={() => setShowAdd(false)}>Cancel</Btn>, <Btn key="s" variant="primary" onClick={() => { setShowAdd(false); toast("Book added!", "success"); }}>Add Book</Btn>]}>
        <Input label="Book Title *" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Enter book title…" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="Author *" value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} placeholder="Author name" />
          <Input label="ISBN" value={form.isbn} onChange={e => setForm(f => ({ ...f, isbn: e.target.value }))} placeholder="978-…" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Select label="Category" options={["Technology", "Self-Help", "Fiction", "Science", "History", "Psychology"]} value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))} />
          <Input label="Copies" type="number" value={form.copies} onChange={e => setForm(f => ({ ...f, copies: e.target.value }))} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="Publisher" placeholder="Publisher name" />
          <Input label="Year" type="number" value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 12, color: C.text2, marginBottom: 5, fontWeight: 500 }}>Description</label>
          <textarea rows={3} placeholder="Short description…" style={{
            width: "100%", background: C.bg4, border: `1px solid ${C.border2}`, borderRadius: 8,
            padding: "9px 12px", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13.5,
            outline: "none", resize: "vertical"
          }} />
        </div>
      </Modal>
    </div>
  );
}