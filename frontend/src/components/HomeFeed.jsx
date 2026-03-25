import { useState } from "react";
import { C, BOOKS, SEED_POSTS, today, uid, fmtDate } from "../constants/data";
import { Avatar, Btn, Select } from "./ui";
import BookCover from "./BookCover";

export default function HomeFeed({ currentUser }) {
  const [posts, setPosts] = useState(SEED_POSTS);
  const [showNew, setShowNew] = useState(false);
  const [nBook, setNBook] = useState("");
  const [nThought, setNThought] = useState("");
  const [commentText, setCommentText] = useState({});

  const addPost = () => {
    if (!nBook || !nThought.trim()) return;
    const bk = BOOKS.find(b => b.id === parseInt(nBook));
    setPosts(p => [{
      id: "P" + uid(), 
      authorId: currentUser.id, 
      authorName: currentUser.name,
      bookTitle: bk ? bk.title : nBook, 
      emoji: bk ? bk.emoji : "📚", 
      thought: nThought,
      date: today(), 
      likes: [], 
      comments: [],
      coverImage: bk ? bk.coverImage : null,
      bookId: bk ? bk.id : null
    }, ...p]);
    setNBook("");
    setNThought("");
    setShowNew(false);
  };

  const toggleLike = pid => setPosts(ps => ps.map(p => {
    if (p.id !== pid) return p;
    const liked = p.likes.includes(currentUser.id);
    return { ...p, likes: liked ? p.likes.filter(x => x !== currentUser.id) : [...p.likes, currentUser.id] };
  }));

  const addComment = pid => {
    const txt = (commentText[pid] || "").trim();
    if (!txt) return;
    setPosts(ps => ps.map(p => p.id !== pid ? p : {
      ...p, comments: [...p.comments,
        { id: "C" + uid(), authorId: currentUser.id, authorName: currentUser.name, text: txt, date: today() }]
    }));
    setCommentText(c => ({ ...c, [pid]: "" }));
  };

  // Get book object from bookId
  const getBookById = (bookId) => {
    return BOOKS.find(b => b.id === bookId);
  };

  return (
    <div style={{ maxWidth: 660, margin: "0 auto", padding: "32px 24px" }}>
      {/* Compose Post Section */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 18, marginBottom: 18 }}>
        {showNew ? (
          <>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 16, color: C.text, marginBottom: 14 }}>Share a book you read</div>
            <Select label="Book" value={nBook} onChange={e => setNBook(e.target.value)}
              options={[{ v: "", l: "— choose a book —" }, ...BOOKS.map(b => ({ v: String(b.id), l: `${b.emoji} ${b.title}` }))]} />
            
            {/* Show book cover preview when book is selected */}
            {nBook && (
              <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
                {(() => {
                  const selectedBook = BOOKS.find(b => b.id === parseInt(nBook));
                  return selectedBook && (
                    <>
                      <BookCover book={selectedBook} size="small" />
                      <div style={{ fontSize: 12, color: C.text3 }}>
                        Cover will appear with your post
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
            
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 12, color: C.text2, marginBottom: 5, fontWeight: 500 }}>Your thoughts</label>
              <textarea value={nThought} onChange={e => setNThought(e.target.value)} rows={4}
                placeholder="What did you think about this book?"
                style={{
                  width: "100%", background: C.bg4, border: `1px solid ${C.border2}`, borderRadius: 8,
                  padding: "9px 12px", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13.5,
                  outline: "none", resize: "vertical", boxSizing: "border-box"
                }}
                onFocus={e => e.target.style.borderColor = C.accent}
                onBlur={e => e.target.style.borderColor = C.border2} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn variant="primary" disabled={!nBook || !nThought.trim()} onClick={addPost}>Post Review</Btn>
              <Btn onClick={() => { setShowNew(false); setNBook(""); setNThought(""); }}>Cancel</Btn>
            </div>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setShowNew(true)}>
            <Avatar name={currentUser.name} photo={currentUser.photo} size={40} />
            <div style={{
              flex: 1, background: C.bg3, borderRadius: 20, padding: "10px 16px", fontSize: 13.5,
              color: C.text3, border: `1px solid ${C.border}`, cursor: "text"
            }}>
              Share a book you loved, {currentUser.name.split(" ")[0]}…
            </div>
            <Btn variant="primary" size="sm" onClick={e => { e.stopPropagation(); setShowNew(true); }}>+ Post</Btn>
          </div>
        )}
      </div>

      {/* Posts List */}
      {posts.map(post => {
        const book = post.bookId ? getBookById(post.bookId) : null;
        const displayCover = post.coverImage || (book?.coverImage);
        const displayEmoji = post.emoji || book?.emoji || "📚";
        const displayTitle = post.bookTitle || book?.title;
        
        return (
          <div key={post.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden", marginBottom: 16 }}>
            <div style={{ padding: "18px 20px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <Avatar name={post.authorName} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, color: C.text }}>{post.authorName}</div>
                  <div style={{ fontSize: 11, color: C.text3 }}>{fmtDate(post.date)}</div>
                </div>
                <div style={{
                  background: C.accentBg, border: `1px solid ${C.accentB}`, borderRadius: 6,
                  padding: "4px 10px", fontSize: 12, color: C.accent
                }}>{displayEmoji} {displayTitle}</div>
              </div>
              
              {/* Book Cover and Thought Section */}
              <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                {displayCover && (
                  <BookCover 
                    book={{ coverImage: displayCover, emoji: displayEmoji, color: book?.color, title: displayTitle }} 
                    size="medium" 
                  />
                )}
                <p style={{
                  fontSize: 14.5, 
                  color: C.text, 
                  lineHeight: 1.7, 
                  margin: 0, 
                  fontStyle: "italic",
                  borderLeft: displayCover ? "none" : `3px solid ${C.accentB}`,
                  paddingLeft: displayCover ? 0 : 14,
                  flex: 1
                }}>"{post.thought}"</p>
              </div>
            </div>
            
            {/* Like and Comment Section */}
            <div style={{
              padding: "8px 20px", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
              display: "flex", alignItems: "center", gap: 16
            }}>
              <button onClick={() => toggleLike(post.id)} style={{
                display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                cursor: "pointer", padding: "4px 8px", borderRadius: 6, color: post.likes.includes(currentUser.id) ? C.accent : C.text3,
                fontSize: 13, fontFamily: "'DM Sans',sans-serif", transition: "all 0.15s"
              }}
                onMouseEnter={e => e.currentTarget.style.background = C.bg3}
                onMouseLeave={e => e.currentTarget.style.background = "none"}>
                {post.likes.includes(currentUser.id) ? "♥" : "♡"} {post.likes.length} like{post.likes.length !== 1 ? "s" : ""}
              </button>
              <span style={{ fontSize: 13, color: C.text3 }}>💬 {post.comments.length} comment{post.comments.length !== 1 ? "s" : ""}</span>
            </div>
            
            {/* Comments Section */}
            {post.comments.length > 0 && (
              <div style={{ padding: "12px 20px 0" }}>
                {post.comments.map(c => (
                  <div key={c.id} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <Avatar name={c.authorName} size={28} />
                    <div style={{ background: C.bg3, borderRadius: "4px 12px 12px 12px", padding: "8px 12px", flex: 1 }}>
                      <span style={{ fontWeight: 500, fontSize: 12.5, color: C.text }}>{c.authorName}</span>
                      <span style={{ fontSize: 11, color: C.text3, marginLeft: 6 }}>{fmtDate(c.date)}</span>
                      <p style={{ fontSize: 13.5, color: C.text2, margin: "4px 0 0", lineHeight: 1.5 }}>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Add Comment Section */}
            <div style={{ padding: "10px 20px 14px", display: "flex", gap: 10, alignItems: "center" }}>
              <Avatar name={currentUser.name} photo={currentUser.photo} size={28} />
              <input value={commentText[post.id] || ""} onChange={e => setCommentText(c => ({ ...c, [post.id]: e.target.value }))}
                onKeyDown={e => e.key === "Enter" && addComment(post.id)} placeholder="Write a comment…"
                style={{
                  flex: 1, background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 20,
                  padding: "7px 14px", color: C.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13, outline: "none"
                }}
                onFocus={e => e.target.style.borderColor = C.accent}
                onBlur={e => e.target.style.borderColor = C.border} />
              <Btn size="sm" variant="primary" disabled={!(commentText[post.id] || "").trim()} onClick={() => addComment(post.id)}>Post</Btn>
            </div>
          </div>
        );
      })}
    </div>
  );
}