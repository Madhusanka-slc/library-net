import { useState, useRef, useCallback } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";
document.head.appendChild(fontLink);

const C = {
  bg:"#0D0C0A", bg2:"#161513", bg3:"#1E1C19", bg4:"#272420",
  surface:"#1A1816", border:"rgba(255,255,255,0.07)", border2:"rgba(255,255,255,0.13)",
  text:"#EDE8DF", text2:"#9E9488", text3:"#625D57",
  accent:"#C9A96E", accentBg:"rgba(201,169,110,0.12)", accentB:"rgba(201,169,110,0.28)",
  red:"#E06060", redBg:"rgba(224,96,96,0.11)", redB:"rgba(224,96,96,0.3)",
  green:"#6DBF7E", greenBg:"rgba(109,191,126,0.11)",
  blue:"#7AAECF", blueBg:"rgba(122,174,207,0.11)",
  amber:"#D4934A", amberBg:"rgba(212,147,74,0.11)",
};

const DEMO_ACCOUNTS = [
  {email:"admin@library.lk",pass:"admin123",role:"admin",name:"Librarian Admin",id:"ADM-001",photo:null},
  {email:"priya@mail.com",  pass:"priya123",role:"user", name:"Priya Raman",    id:"MEM-042",photo:null},
  {email:"arjun@mail.com",  pass:"arjun123",role:"user", name:"Arjun Kumar",    id:"MEM-038",photo:null},
];

const BOOKS = [
  {id:1,title:"Clean Code",              author:"Robert C. Martin",   cat:"Technology",copies:5,avail:3,emoji:"💻",color:"rgba(201,169,110,0.12)"},
  {id:2,title:"Atomic Habits",           author:"James Clear",        cat:"Self-Help",  copies:4,avail:0,emoji:"🧠",color:"rgba(122,174,207,0.11)"},
  {id:3,title:"The Great Gatsby",        author:"F. Scott Fitzgerald",cat:"Fiction",    copies:8,avail:7,emoji:"📖",color:"rgba(109,191,126,0.11)"},
  {id:4,title:"A Brief History of Time", author:"Stephen Hawking",    cat:"Science",    copies:3,avail:2,emoji:"🔭",color:"rgba(224,96,96,0.11)"},
  {id:5,title:"Deep Work",               author:"Cal Newport",        cat:"Self-Help",  copies:3,avail:1,emoji:"🎯",color:"rgba(201,169,110,0.12)"},
  {id:6,title:"Sapiens",                 author:"Y. N. Harari",       cat:"History",    copies:5,avail:4,emoji:"🌍",color:"rgba(122,174,207,0.11)"},
  {id:7,title:"The Pragmatic Programmer",author:"Hunt & Thomas",      cat:"Technology", copies:2,avail:0,emoji:"⚙️",color:"rgba(109,191,126,0.11)"},
  {id:8,title:"Thinking, Fast and Slow", author:"Daniel Kahneman",    cat:"Psychology", copies:4,avail:3,emoji:"🧩",color:"rgba(224,96,96,0.11)"},
];

const MEMBERS = [
  {id:"MEM-0042",name:"Priya Raman", email:"priya@lib.in", joined:"Jan 2024",borrowed:14,pending:0,status:"active"},
  {id:"MEM-0038",name:"Arjun Kumar", email:"arjun@lib.in", joined:"Feb 2024",borrowed:9, pending:1,status:"active"},
  {id:"MEM-0051",name:"Sunita Nair", email:"sunita@lib.in",joined:"Mar 2024",borrowed:6, pending:2,status:"overdue"},
  {id:"MEM-0029",name:"Rohit Mehta", email:"rohit@lib.in", joined:"Nov 2023",borrowed:22,pending:0,status:"active"},
  {id:"MEM-0067",name:"Kavya Singh", email:"kavya@lib.in", joined:"Apr 2024",borrowed:3, pending:0,status:"inactive"},
];

const ISSUED = [
  {id:"ISS-001",member:"Priya Raman", memberId:"MEM-0042",book:"Clean Code",              emoji:"💻",issued:"Mar 16",due:"Mar 30",daysLeft:7, status:"active"},
  {id:"ISS-002",member:"Arjun Kumar", memberId:"MEM-0038",book:"The Pragmatic Programmer",emoji:"⚙️",issued:"Mar 10",due:"Mar 24",daysLeft:1, status:"dueSoon"},
  {id:"ISS-003",member:"Sunita Nair", memberId:"MEM-0051",book:"Atomic Habits",           emoji:"🧠",issued:"Mar 05",due:"Mar 19",daysLeft:-4,status:"overdue"},
  {id:"ISS-004",member:"Rohit Mehta", memberId:"MEM-0029",book:"Deep Work",               emoji:"🎯",issued:"Mar 18",due:"Apr 01",daysLeft:9, status:"active"},
];

const BORROWED_USER = [
  {id:1,title:"The Pragmatic Programmer",author:"Hunt & Thomas",emoji:"⚙️",color:"rgba(122,174,207,0.11)",due:"Mar 25, 2025",daysLeft:2, penaltyPerDay:10,status:"dueSoon"},
  {id:2,title:"Deep Work",               author:"Cal Newport",  emoji:"🎯",color:"rgba(201,169,110,0.12)",due:"Apr 01, 2025",daysLeft:9, penaltyPerDay:10,status:"active"},
  {id:3,title:"Sapiens",                 author:"Y. N. Harari", emoji:"🌍",color:"rgba(109,191,126,0.11)",due:"Mar 19, 2025",daysLeft:-4,penaltyPerDay:10,status:"overdue"},
];

const HISTORY = [
  {title:"Clean Code",             emoji:"💻",issued:"Feb 01",returned:"Feb 14",days:13,penalty:0,  ontime:true},
  {title:"Atomic Habits",          emoji:"🧠",issued:"Jan 10",returned:"Jan 28",days:18,penalty:40, ontime:false},
  {title:"The Great Gatsby",       emoji:"📖",issued:"Dec 15",returned:"Dec 29",days:14,penalty:0,  ontime:true},
  {title:"A Brief History of Time",emoji:"🔭",issued:"Nov 20",returned:"Dec 03",days:13,penalty:0,  ontime:true},
  {title:"Thinking, Fast and Slow",emoji:"🧩",issued:"Oct 08",returned:"Oct 28",days:20,penalty:60, ontime:false},
  {title:"The Lean Startup",       emoji:"🚀",issued:"Sep 01",returned:"Sep 14",days:13,penalty:0,  ontime:true},
];

const SEED_POSTS = [
  {id:"P001",authorId:"MEM-042",authorName:"Priya Raman", bookTitle:"Clean Code",   emoji:"💻",thought:"Absolutely changed how I think about writing software. Every developer should read this!",        date:"2025-03-20",likes:["MEM-038"],comments:[{id:"C1",authorId:"MEM-038",authorName:"Arjun Kumar",text:"100% agree! The chapter on meaningful names alone is worth it.",date:"2025-03-21"}]},
  {id:"P002",authorId:"MEM-038",authorName:"Arjun Kumar", bookTitle:"Sapiens",      emoji:"🌍",thought:"Mind-blowing perspective on human history. The cognitive revolution section made me question everything.",date:"2025-03-18",likes:[],comments:[]},
  {id:"P003",authorId:"MEM-042",authorName:"Priya Raman", bookTitle:"Atomic Habits",emoji:"🧠",thought:"The 1% better every day concept is extraordinary. Already started a habit tracker!",               date:"2025-03-10",likes:["MEM-038"],comments:[{id:"C2",authorId:"MEM-038",authorName:"Arjun Kumar",text:"Which tracker are you using?",date:"2025-03-11"},{id:"C3",authorId:"MEM-042",authorName:"Priya Raman",text:"Just a notebook! Old school 📓",date:"2025-03-11"}]},
];

const initials = n => n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const uid = () => Math.random().toString(36).slice(2,7).toUpperCase();
const today = () => new Date().toISOString().slice(0,10);
const fmtDate = d => { if(!d) return "—"; return new Date(d).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}); };

// ── UI Primitives ─────────────────────────────────────────────────────────────
function Avatar({name,size=32,photo=null,style={}}) {
  const fs=size<36?11:size<56?14:22;
  return <div style={{width:size,height:size,borderRadius:"50%",background:C.accentBg,border:`1.5px solid ${C.accentB}`,
    display:"flex",alignItems:"center",justifyContent:"center",fontSize:fs,color:C.accent,fontWeight:600,
    flexShrink:0,overflow:"hidden",...style}}>
    {photo?<img src={photo} alt={name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:initials(name)}
  </div>;
}

function Badge({children,color="green"}) {
  const map={green:{bg:C.greenBg,col:C.green},red:{bg:C.redBg,col:C.red},amber:{bg:C.amberBg,col:C.amber},
             blue:{bg:C.blueBg,col:C.blue},gray:{bg:C.bg4,col:C.text3},gold:{bg:C.accentBg,col:C.accent}};
  const {bg,col}=map[color]||map.gray;
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,background:bg,color:col,
    borderRadius:5,padding:"3px 8px",fontSize:11,fontWeight:500}}>
    <span style={{width:5,height:5,borderRadius:"50%",background:col,flexShrink:0}}/>
    {children}
  </span>;
}

function StatCard({label,value,change,changeType="neutral",icon,accentColor=C.accent,accentBg=C.accentBg}) {
  return <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20,position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:0,right:0,width:80,height:80,borderRadius:"50%",background:accentColor,opacity:0.05}}/>
    <div style={{position:"absolute",top:18,right:18,width:36,height:36,borderRadius:8,background:accentBg,
      display:"flex",alignItems:"center",justifyContent:"center",color:accentColor}}>{icon}</div>
    <div style={{fontSize:10,letterSpacing:"1px",textTransform:"uppercase",color:C.text3,marginBottom:8}}>{label}</div>
    <div style={{fontFamily:"'Lora',serif",fontSize:30,color:C.text,lineHeight:1,marginBottom:4}}>{value}</div>
    {change&&<div style={{fontSize:12,color:changeType==="up"?C.green:changeType==="warn"?C.amber:C.text3}}>{change}</div>}
  </div>;
}

function Btn({children,onClick,variant="default",size="md",full=false,disabled=false,style={}}) {
  const base={display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,borderRadius:8,
    fontFamily:"'DM Sans',sans-serif",fontWeight:500,cursor:disabled?"not-allowed":"pointer",
    border:"none",transition:"all 0.18s",opacity:disabled?0.5:1,...style};
  const sizes={sm:{padding:"5px 10px",fontSize:12},md:{padding:"7px 14px",fontSize:13},lg:{padding:"10px 20px",fontSize:14}};
  const variants={
    default:{background:C.bg3,color:C.text,border:`1px solid ${C.border2}`},
    primary:{background:C.accent,color:C.bg,border:`1px solid ${C.accent}`},
    danger: {background:C.redBg,color:C.red,border:`1px solid ${C.redB}`},
    ghost:  {background:"transparent",color:C.text2,border:`1px solid ${C.border}`},
  };
  return <button onClick={onClick} disabled={disabled}
    style={{...base,...sizes[size],...variants[variant],width:full?"100%":"auto"}}
    onMouseEnter={e=>{if(!disabled)e.currentTarget.style.opacity="0.82"}}
    onMouseLeave={e=>{e.currentTarget.style.opacity="1"}}>
    {children}
  </button>;
}

function Input({label,...props}) {
  return <div style={{marginBottom:14}}>
    {label&&<label style={{display:"block",fontSize:12,color:C.text2,marginBottom:5,fontWeight:500}}>{label}</label>}
    <input {...props} style={{width:"100%",background:C.bg4,border:`1px solid ${C.border2}`,borderRadius:8,
      padding:"9px 12px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13.5,outline:"none",
      transition:"border-color 0.18s",boxSizing:"border-box",...props.style}}
      onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border2}/>
  </div>;
}

function Select({label,options,...props}) {
  return <div style={{marginBottom:14}}>
    {label&&<label style={{display:"block",fontSize:12,color:C.text2,marginBottom:5,fontWeight:500}}>{label}</label>}
    <select {...props} style={{width:"100%",background:C.bg4,border:`1px solid ${C.border2}`,borderRadius:8,
      padding:"9px 12px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13.5,outline:"none",
      appearance:"none",cursor:"pointer"}}>
      {options.map(o=><option key={o.v||o} value={o.v||o}>{o.l||o}</option>)}
    </select>
  </div>;
}

function Modal({open,onClose,title,subtitle,children,footer}) {
  if(!open) return null;
  return <div onClick={e=>e.target===e.currentTarget&&onClose()}
    style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.72)",zIndex:200,display:"flex",
      alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
    <div style={{background:C.bg2,border:`1px solid ${C.border2}`,borderRadius:16,width:480,maxHeight:"85vh",overflowY:"auto"}}>
      <div style={{padding:"24px 24px 0",display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div>
          <div style={{fontFamily:"'Lora',serif",fontSize:20,color:C.text}}>{title}</div>
          {subtitle&&<div style={{fontSize:13,color:C.text3,marginTop:4}}>{subtitle}</div>}
        </div>
        <button onClick={onClose} style={{background:"none",border:"none",color:C.text3,cursor:"pointer",
          padding:4,borderRadius:6,fontSize:18,lineHeight:1}}>✕</button>
      </div>
      <div style={{padding:"20px 24px 0"}}>{children}</div>
      {footer&&<div style={{padding:"12px 24px 24px",display:"flex",gap:10,justifyContent:"flex-end"}}>{footer}</div>}
    </div>
  </div>;
}

function Toast({msg,type,visible}) {
  if(!visible) return null;
  return <div style={{position:"fixed",top:24,right:24,zIndex:500,background:C.bg2,border:`1px solid ${C.border2}`,
    borderRadius:10,padding:"12px 16px",display:"flex",alignItems:"center",gap:10,
    boxShadow:"0 8px 32px rgba(0,0,0,0.4)",maxWidth:300,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:C.text}}>
    <span style={{width:8,height:8,borderRadius:"50%",background:type==="success"?C.green:C.red,flexShrink:0}}/>
    {msg}
  </div>;
}

function ProgressBar({pct,color}) {
  return <div style={{height:4,background:C.bg4,borderRadius:2,overflow:"hidden",marginTop:6}}>
    <div style={{height:"100%",borderRadius:2,background:color,width:`${Math.min(100,Math.max(4,pct))}%`,transition:"width 0.5s ease"}}/>
  </div>;
}

function TableCard({title,subtitle,toolbar,children}) {
  return <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",marginBottom:20}}>
    <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",
      justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
      <div>
        <div style={{fontSize:15,fontWeight:500,color:C.text}}>{title}</div>
        {subtitle&&<div style={{fontSize:12,color:C.text3,marginTop:1}}>{subtitle}</div>}
      </div>
      {toolbar&&<div style={{display:"flex",gap:8}}>{toolbar}</div>}
    </div>
    {children}
  </div>;
}

const TH=({children})=><th style={{padding:"10px 16px",textAlign:"left",fontSize:11,letterSpacing:"1px",
  textTransform:"uppercase",color:C.text3,borderBottom:`1px solid ${C.border}`,fontWeight:500,whiteSpace:"nowrap",background:"transparent"}}>{children}</th>;
const TD=({children,mono=false,muted=false,style={}})=><td style={{padding:"13px 16px",borderBottom:`1px solid ${C.border}`,
  fontSize:13.5,verticalAlign:"middle",fontFamily:mono?"'DM Mono',monospace":undefined,color:muted?C.text3:C.text,...style}}>{children}</td>;

// Icons
const BookIcon    =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><path d="M3 2h8a1 1 0 011 1v10a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke={color} strokeWidth="1.3"/><path d="M5 5h4M5 7.5h4M5 10h2" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>;
const UserIcon    =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5" r="2.5" stroke={color} strokeWidth="1.3"/><path d="M1 13c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M11.5 7v5M14 9.5h-5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>;
const IssueIcon   =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><path d="M2 8h8m0 0l-3-3m3 3l-3 3M10 4h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ClockIcon   =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3"/><path d="M8 5v3l2.5 1.5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>;
const CheckIcon   =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const GridIcon    =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" fill={color} opacity="0.9"/><rect x="9" y="1" width="6" height="6" rx="1.5" fill={color} opacity="0.6"/><rect x="1" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.6"/><rect x="9" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.4"/></svg>;
const HistoryIcon =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3"/><path d="M8 5v3l2 2" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>;
const HomeIcon    =({size=16,color="currentColor"})=><svg width={size} height={size} viewBox="0 0 16 16" fill="none"><path d="M2 7l6-5 6 5v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 15v-5h4v5" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/></svg>;

// ═══════════════════════════════════════════════════════════════════════════════
// LOGIN PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function LoginPage({onLogin}) {
  const [email,setEmail]=useState("admin@library.lk");
  const [pass,setPass]=useState("admin123");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);

  const handle=()=>{
    setErr(""); setLoading(true);
    setTimeout(()=>{
      const acc=DEMO_ACCOUNTS.find(a=>a.email===email.trim().toLowerCase()&&a.pass===pass);
      if(acc){onLogin(acc);}
      else{setErr("Invalid email or password.");setLoading(false);}
    },600);
  };

  return <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",
    fontFamily:"'DM Sans',sans-serif",backgroundImage:`radial-gradient(ellipse at 20% 50%,rgba(201,169,110,0.04) 0%,transparent 60%)`}}>
    <div style={{width:420}}>
      <div style={{textAlign:"center",marginBottom:40}}>
        <div style={{fontFamily:"'Lora',serif",fontSize:38,color:C.accent,letterSpacing:"-0.5px"}}>LibraryOS</div>
        <div style={{fontSize:11,color:C.text3,letterSpacing:"2px",textTransform:"uppercase",marginTop:4}}>Management System</div>
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:16,padding:32}}>
        <div style={{fontFamily:"'Lora',serif",fontSize:22,color:C.text,marginBottom:4}}>Welcome back</div>
        <div style={{fontSize:13,color:C.text3,marginBottom:24}}>Sign in to your library account</div>
        {err&&<div style={{background:C.redBg,border:`1px solid ${C.redB}`,borderRadius:8,padding:"10px 14px",
          fontSize:13,color:C.red,marginBottom:16}}>{err}</div>}
        <Input label="Email Address" type="email" value={email} onChange={e=>setEmail(e.target.value)}
          placeholder="your@email.com" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        <Input label="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)}
          placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        <Btn variant="primary" full onClick={handle} disabled={loading} style={{marginTop:8,marginBottom:24}}>
          {loading?"Signing in…":"Sign In →"}
        </Btn>
        <div style={{background:C.bg3,borderRadius:10,padding:14,border:`1px solid ${C.border}`}}>
          <div style={{fontSize:11,color:C.text3,letterSpacing:"0.5px",textTransform:"uppercase",marginBottom:10}}>Demo Accounts — click to fill</div>
          {DEMO_ACCOUNTS.map(a=>(
            <div key={a.email} onClick={()=>{setEmail(a.email);setPass(a.pass);setErr("");}}
              style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 8px",
                borderRadius:7,cursor:"pointer",marginBottom:4,transition:"background 0.15s"}}
              onMouseEnter={e=>e.currentTarget.style.background=C.bg4}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div>
                <span style={{fontSize:13,color:C.text}}>{a.name}</span>
                <span style={{fontSize:11,color:C.text3,marginLeft:8}}>{a.email}</span>
              </div>
              <Badge color={a.role==="admin"?"gold":"blue"}>{a.role==="admin"?"Admin":"User"}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// HOME – SOCIAL FEED
// ═══════════════════════════════════════════════════════════════════════════════
function HomeFeed({currentUser}) {
  const [posts,setPosts]=useState(SEED_POSTS);
  const [showNew,setShowNew]=useState(false);
  const [nBook,setNBook]=useState(""); const [nThought,setNThought]=useState("");
  const [commentText,setCommentText]=useState({});

  const addPost=()=>{
    if(!nBook||!nThought.trim()) return;
    const bk=BOOKS.find(b=>b.id===parseInt(nBook));
    setPosts(p=>[{id:"P"+uid(),authorId:currentUser.id,authorName:currentUser.name,
      bookTitle:bk?bk.title:nBook,emoji:bk?bk.emoji:"📚",thought:nThought,
      date:today(),likes:[],comments:[]},...p]);
    setNBook(""); setNThought(""); setShowNew(false);
  };

  const toggleLike=pid=>setPosts(ps=>ps.map(p=>{
    if(p.id!==pid) return p;
    const liked=p.likes.includes(currentUser.id);
    return {...p,likes:liked?p.likes.filter(x=>x!==currentUser.id):[...p.likes,currentUser.id]};
  }));

  const addComment=pid=>{
    const txt=(commentText[pid]||"").trim(); if(!txt) return;
    setPosts(ps=>ps.map(p=>p.id!==pid?p:{...p,comments:[...p.comments,
      {id:"C"+uid(),authorId:currentUser.id,authorName:currentUser.name,text:txt,date:today()}]}));
    setCommentText(c=>({...c,[pid]:""}));
  };

  return <div style={{maxWidth:660,margin:"0 auto",padding:"32px 24px"}}>
    {/* Compose */}
    <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:18,marginBottom:18}}>
      {showNew ? <>
        <div style={{fontFamily:"'Lora',serif",fontSize:16,color:C.text,marginBottom:14}}>Share a book you read</div>
        <Select label="Book" value={nBook} onChange={e=>setNBook(e.target.value)}
          options={[{v:"",l:"— choose a book —"},...BOOKS.map(b=>({v:String(b.id),l:`${b.emoji} ${b.title}`}))]}/>
        <div style={{marginBottom:14}}>
          <label style={{display:"block",fontSize:12,color:C.text2,marginBottom:5,fontWeight:500}}>Your thoughts</label>
          <textarea value={nThought} onChange={e=>setNThought(e.target.value)} rows={4}
            placeholder="What did you think about this book?"
            style={{width:"100%",background:C.bg4,border:`1px solid ${C.border2}`,borderRadius:8,
              padding:"9px 12px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13.5,
              outline:"none",resize:"vertical",boxSizing:"border-box"}}
            onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border2}/>
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn variant="primary" disabled={!nBook||!nThought.trim()} onClick={addPost}>Post Review</Btn>
          <Btn onClick={()=>{setShowNew(false);setNBook("");setNThought("");}}>Cancel</Btn>
        </div>
      </> : <div style={{display:"flex",alignItems:"center",gap:12,cursor:"pointer"}} onClick={()=>setShowNew(true)}>
        <Avatar name={currentUser.name} photo={currentUser.photo} size={40}/>
        <div style={{flex:1,background:C.bg3,borderRadius:20,padding:"10px 16px",fontSize:13.5,
          color:C.text3,border:`1px solid ${C.border}`,cursor:"text"}}>
          Share a book you loved, {currentUser.name.split(" ")[0]}…
        </div>
        <Btn variant="primary" size="sm" onClick={e=>{e.stopPropagation();setShowNew(true);}}>+ Post</Btn>
      </div>}
    </div>

    {posts.map(post=>(
      <div key={post.id} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",marginBottom:16}}>
        <div style={{padding:"18px 20px 14px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
            <Avatar name={post.authorName} size={36}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:500,fontSize:14,color:C.text}}>{post.authorName}</div>
              <div style={{fontSize:11,color:C.text3}}>{fmtDate(post.date)}</div>
            </div>
            <div style={{background:C.accentBg,border:`1px solid ${C.accentB}`,borderRadius:6,
              padding:"4px 10px",fontSize:12,color:C.accent}}>{post.emoji} {post.bookTitle}</div>
          </div>
          <p style={{fontSize:14.5,color:C.text,lineHeight:1.7,margin:0,fontStyle:"italic",
            borderLeft:`3px solid ${C.accentB}`,paddingLeft:14}}>"{post.thought}"</p>
        </div>
        <div style={{padding:"8px 20px",borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`,
          display:"flex",alignItems:"center",gap:16}}>
          <button onClick={()=>toggleLike(post.id)} style={{display:"flex",alignItems:"center",gap:5,
            background:"none",border:"none",cursor:"pointer",padding:"4px 8px",borderRadius:6,
            color:post.likes.includes(currentUser.id)?C.accent:C.text3,
            fontSize:13,fontFamily:"'DM Sans',sans-serif",transition:"all 0.15s"}}
            onMouseEnter={e=>e.currentTarget.style.background=C.bg3}
            onMouseLeave={e=>e.currentTarget.style.background="none"}>
            {post.likes.includes(currentUser.id)?"♥":"♡"} {post.likes.length} like{post.likes.length!==1?"s":""}
          </button>
          <span style={{fontSize:13,color:C.text3}}>💬 {post.comments.length} comment{post.comments.length!==1?"s":""}</span>
        </div>
        {post.comments.length>0&&<div style={{padding:"12px 20px 0"}}>
          {post.comments.map(c=>(
            <div key={c.id} style={{display:"flex",gap:10,marginBottom:10}}>
              <Avatar name={c.authorName} size={28}/>
              <div style={{background:C.bg3,borderRadius:"4px 12px 12px 12px",padding:"8px 12px",flex:1}}>
                <span style={{fontWeight:500,fontSize:12.5,color:C.text}}>{c.authorName}</span>
                <span style={{fontSize:11,color:C.text3,marginLeft:6}}>{fmtDate(c.date)}</span>
                <p style={{fontSize:13.5,color:C.text2,margin:"4px 0 0",lineHeight:1.5}}>{c.text}</p>
              </div>
            </div>
          ))}
        </div>}
        <div style={{padding:"10px 20px 14px",display:"flex",gap:10,alignItems:"center"}}>
          <Avatar name={currentUser.name} photo={currentUser.photo} size={28}/>
          <input value={commentText[post.id]||""} onChange={e=>setCommentText(c=>({...c,[post.id]:e.target.value}))}
            onKeyDown={e=>e.key==="Enter"&&addComment(post.id)} placeholder="Write a comment…"
            style={{flex:1,background:C.bg3,border:`1px solid ${C.border}`,borderRadius:20,
              padding:"7px 14px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13,outline:"none"}}
            onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
          <Btn size="sm" variant="primary" disabled={!(commentText[post.id]||"").trim()} onClick={()=>addComment(post.id)}>Post</Btn>
        </div>
      </div>
    ))}
  </div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN PAGES — identical to original
// ═══════════════════════════════════════════════════════════════════════════════
function AdminDashboard({toast}) {
  const bars=[45,70,55,90,65,80,38];
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const cats=[["Technology",78],["Self-Help",65],["Fiction",52],["Science",44],["History",31]];
  const catColors=[C.accent,C.blue,C.green,C.amber,C.text3];
  return <div style={{padding:32}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
      <StatCard label="Total Books"      value="2,847" change="↑ 12 added this week" changeType="up"   accentColor={C.accent} accentBg={C.accentBg} icon={<BookIcon/>}/>
      <StatCard label="Registered Users" value="384"   change="↑ 8 new this month"   changeType="up"   accentColor={C.blue}   accentBg={C.blueBg}   icon={<UserIcon/>}/>
      <StatCard label="Currently Issued" value="127"   change="94 due this week"                       accentColor={C.green}  accentBg={C.greenBg}  icon={<IssueIcon/>}/>
      <StatCard label="Overdue Books"    value="23"    change="₹ 4,600 pending"       changeType="warn" accentColor={C.red}    accentBg={C.redBg}    icon={<ClockIcon/>}/>
    </div>
    <TableCard title="Recent Issues" subtitle="Books issued in the last 7 days"
      toolbar={[<Btn key="1" size="sm" onClick={()=>toast("Issue panel opened","success")}>Issue Book</Btn>,<Btn key="2" size="sm">Export</Btn>]}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr><TH>User</TH><TH>Book</TH><TH>Issued</TH><TH>Due Date</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
        <tbody>{ISSUED.map(row=>(
          <tr key={row.id} style={{transition:"background 0.15s"}}
            onMouseEnter={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="rgba(255,255,255,0.02)")}
            onMouseLeave={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="transparent")}>
            <TD><div style={{display:"flex",alignItems:"center",gap:8}}><Avatar name={row.member} size={28}/>
              <div><div style={{fontWeight:500}}>{row.member}</div><div style={{fontSize:11,color:C.text3}}>{row.memberId}</div></div></div></TD>
            <TD><div style={{fontWeight:500}}>{row.book}</div><div style={{fontSize:11,color:C.text3}}>ISBN · {row.emoji}</div></TD>
            <TD mono muted>{row.issued}, 2025</TD><TD mono>{row.due}, 2025</TD>
            <TD>{row.status==="active"?<Badge color="green">Active</Badge>:row.status==="dueSoon"?<Badge color="amber">Due Soon</Badge>:<Badge color="red">Overdue</Badge>}</TD>
            <TD>{row.status==="overdue"
              ?<Btn size="sm" variant="danger" onClick={()=>toast(`₹${Math.abs(row.daysLeft)*10} penalty notice sent`,"error")}>₹{Math.abs(row.daysLeft)*10} Fine</Btn>
              :row.status==="dueSoon"?<Btn size="sm" onClick={()=>toast("Extension granted","success")}>Extend</Btn>
              :<Btn size="sm" onClick={()=>toast("Book returned successfully","success")}>Return</Btn>}</TD>
          </tr>
        ))}</tbody>
      </table>
    </TableCard>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <TableCard title="Weekly Borrowing" subtitle="Books issued per day">
        <div style={{padding:"20px 20px 16px"}}>
          <div style={{display:"flex",alignItems:"flex-end",gap:4,height:80}}>
            {bars.map((b,i)=>(
              <div key={i} style={{flex:1,height:`${b}%`,borderRadius:"3px 3px 0 0",background:i===3?C.accent:C.accentBg,transition:"background 0.2s",cursor:"pointer"}}
                onMouseEnter={e=>e.target.style.background=C.accent} onMouseLeave={e=>e.target.style.background=i===3?C.accent:C.accentBg}/>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
            {days.map(d=><span key={d} style={{fontSize:11,color:C.text3}}>{d}</span>)}
          </div>
        </div>
      </TableCard>
      <TableCard title="Popular Categories">
        <div style={{padding:"14px 20px"}}>
          {cats.map(([cat,val],i)=>(
            <div key={cat} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:13,color:C.text}}>{cat}</span>
                <span style={{fontSize:12,fontFamily:"'DM Mono',monospace",color:C.text3}}>{val} issues</span>
              </div>
              <ProgressBar pct={val} color={catColors[i]}/>
            </div>
          ))}
        </div>
      </TableCard>
    </div>
  </div>;
}

function AdminBooks({toast}) {
  const [tab,setTab]=useState("All"); const [search,setSearch]=useState("");
  const [showAdd,setShowAdd]=useState(false);
  const [form,setForm]=useState({title:"",author:"",isbn:"",cat:"Technology",copies:1,year:2025});
  const tabs=["All","Available","Issued","Low Stock"];
  const filtered=BOOKS.filter(b=>{
    if(tab==="Available"&&b.avail===0) return false;
    if(tab==="Issued"&&b.avail>0) return false;
    if(tab==="Low Stock"&&b.avail>1) return false;
    if(search&&!b.title.toLowerCase().includes(search.toLowerCase())&&!b.author.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  return <div style={{padding:32}}>
    <div style={{display:"flex",gap:4,background:C.bg3,borderRadius:10,padding:4,width:"fit-content",marginBottom:24}}>
      {tabs.map(t=><button key={t} onClick={()=>setTab(t)} style={{padding:"7px 16px",borderRadius:7,fontSize:13,cursor:"pointer",border:"none",fontFamily:"'DM Sans',sans-serif",fontWeight:500,transition:"all 0.18s",background:tab===t?C.bg2:"transparent",color:tab===t?C.text:C.text3,boxShadow:tab===t?`0 0 0 1px ${C.border}`:undefined}}>{t}</button>)}
    </div>
    <div style={{marginBottom:20}}>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by title or author…"
        style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 14px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13,width:280,outline:"none"}}
        onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
      {filtered.map(b=>(
        <div key={b.id} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:10,padding:16,cursor:"pointer",transition:"all 0.2s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=C.border2;e.currentTarget.style.transform="translateY(-2px)";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="translateY(0)";}}>
          <div style={{width:"100%",height:110,borderRadius:7,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,marginBottom:12}}>{b.emoji}</div>
          <div style={{fontWeight:500,fontSize:13.5,color:C.text,marginBottom:2,lineHeight:1.35}}>{b.title}</div>
          <div style={{fontSize:12,color:C.text3,marginBottom:10}}>{b.author}</div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <Badge color={b.avail===0?"red":"green"}>{b.avail===0?"Unavailable":`${b.avail} avail`}</Badge>
            <span style={{fontSize:11,color:C.text3}}>{b.copies} copies</span>
          </div>
          <div style={{display:"flex",gap:6}}>
            <Btn size="sm" full onClick={()=>toast(`"${b.title}" issued!`,"success")}>Issue</Btn>
            <Btn size="sm" onClick={()=>toast("Details opened","success")} style={{padding:"5px 8px"}}>→</Btn>
          </div>
        </div>
      ))}
    </div>
    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="Add New Book" subtitle="Add a book to the library catalog"
      footer={[<Btn key="c" onClick={()=>setShowAdd(false)}>Cancel</Btn>,<Btn key="s" variant="primary" onClick={()=>{setShowAdd(false);toast("Book added!","success");}}>Add Book</Btn>]}>
      <Input label="Book Title *" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="Enter book title…"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Author *" value={form.author} onChange={e=>setForm(f=>({...f,author:e.target.value}))} placeholder="Author name"/>
        <Input label="ISBN" value={form.isbn} onChange={e=>setForm(f=>({...f,isbn:e.target.value}))} placeholder="978-…"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Select label="Category" options={["Technology","Self-Help","Fiction","Science","History","Psychology"]} value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}/>
        <Input label="Copies" type="number" value={form.copies} onChange={e=>setForm(f=>({...f,copies:e.target.value}))}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Publisher" placeholder="Publisher name"/>
        <Input label="Year" type="number" value={form.year} onChange={e=>setForm(f=>({...f,year:e.target.value}))}/>
      </div>
      <div style={{marginBottom:14}}>
        <label style={{display:"block",fontSize:12,color:C.text2,marginBottom:5,fontWeight:500}}>Description</label>
        <textarea rows={3} placeholder="Short description…" style={{width:"100%",background:C.bg4,border:`1px solid ${C.border2}`,borderRadius:8,padding:"9px 12px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13.5,outline:"none",resize:"vertical"}}/>
      </div>
    </Modal>
  </div>;
}

function AdminIssueReturn({toast}) {
  const [memberId,setMemberId]=useState(""); const [bookQuery,setBookQuery]=useState("");
  const [issueDate,setIssueDate]=useState("2025-03-23"); const [dueDate,setDueDate]=useState("2025-04-06");
  return <div style={{padding:32}}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
      <TableCard title="Issue a Book">
        <div style={{padding:20}}>
          <Input label="Member ID / Name" value={memberId} onChange={e=>setMemberId(e.target.value)} placeholder="Search member…"/>
          <Input label="Book ISBN / Title" value={bookQuery} onChange={e=>setBookQuery(e.target.value)} placeholder="Scan or search book…"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Input label="Issue Date" type="date" value={issueDate} onChange={e=>setIssueDate(e.target.value)}/>
            <Input label="Due Date"   type="date" value={dueDate}   onChange={e=>setDueDate(e.target.value)}/>
          </div>
          <div style={{background:C.bg3,borderRadius:8,padding:12,marginBottom:16,border:`1px solid ${C.border}`}}>
            <div style={{fontSize:11,color:C.text3,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.8px"}}>Summary</div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:13}}>Borrow period</span><span style={{fontSize:13,fontFamily:"'DM Mono',monospace",color:C.accent}}>14 days</span></div>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:13}}>Penalty per day</span><span style={{fontSize:13,fontFamily:"'DM Mono',monospace",color:C.text3}}>₹ 10</span></div>
          </div>
          <Btn full variant="primary" onClick={()=>toast("Book issued successfully!","success")}><IssueIcon/> Issue Book</Btn>
        </div>
      </TableCard>
      <TableCard title="Process Return">
        <div style={{padding:20}}>
          <Input label="Issue ID / Book ISBN" placeholder="Enter issue ID…"/>
          <div style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:44,height:44,borderRadius:6,background:C.amberBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>💻</div>
              <div><div style={{fontWeight:500,fontSize:13.5}}>Clean Code</div><div style={{fontSize:12,color:C.text3}}>Issued to: Sunita Nair</div></div>
            </div>
            <div style={{height:1,background:C.border,margin:"10px 0"}}/>
            {[["Issue Date","Mar 05, 2025",false],["Due Date","Mar 19, 2025",false],["Days Overdue","4 days",true],["Penalty","₹ 40",true]].map(([lbl,val,warn])=>(
              <div key={lbl} style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:12,color:C.text3}}>{lbl}</span>
                <span style={{fontSize:warn?13:12,fontFamily:"'DM Mono',monospace",color:warn?C.red:C.text,fontWeight:warn?600:400}}>{val}</span>
              </div>
            ))}
          </div>
          <div style={{position:"relative",paddingLeft:24,marginBottom:16}}>
            <div style={{position:"absolute",left:6,top:6,bottom:6,width:1,background:C.border}}/>
            {[{label:"Book Issued",meta:"Mar 05, 2025 · Sunita Nair",done:true,active:false},
              {label:"Return Processing",meta:"Penalty: ₹ 40",done:false,active:true},
              {label:"Completed",meta:"—",done:false,active:false}].map((t,i)=>(
              <div key={i} style={{position:"relative",paddingBottom:i<2?18:0}}>
                <div style={{position:"absolute",left:-21,top:4,width:12,height:12,borderRadius:"50%",
                  background:t.done?C.accent:t.active?C.bg2:C.bg3,border:`1.5px solid ${t.done||t.active?C.accent:C.border2}`,
                  boxShadow:t.active?`0 0 0 3px ${C.accentBg}`:undefined}}/>
                <div style={{fontSize:13,fontWeight:500,color:C.text}}>{t.label}</div>
                <div style={{fontSize:12,color:C.text3,marginTop:2}}>{t.meta}</div>
              </div>
            ))}
          </div>
          <Btn full variant="primary" onClick={()=>toast("Book returned & penalty collected!","success")} style={{marginBottom:8}}>Confirm Return + Collect ₹ 40</Btn>
          <Btn full onClick={()=>toast("Book returned — penalty waived","success")}>Return (Waive Penalty)</Btn>
        </div>
      </TableCard>
    </div>
  </div>;
}

function AdminUsers({toast}) {
  const [search,setSearch]=useState(""); const [showAdd,setShowAdd]=useState(false);
  const [form,setForm]=useState({first:"",last:"",email:"",phone:"",type:"Standard",pass:""});
  const statusColor={active:"green",overdue:"red",inactive:"gray"};
  const filtered=MEMBERS.filter(m=>!search||m.name.toLowerCase().includes(search.toLowerCase())||m.id.includes(search));
  return <div style={{padding:32}}>
    <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search members…"
        style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 14px",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13,width:260,outline:"none"}}
        onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
      <Btn variant="primary" size="sm" onClick={()=>setShowAdd(true)}>+ Add Member</Btn>
    </div>
    <TableCard title="All Members" toolbar={[<Btn key="e" size="sm">Export CSV</Btn>]}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr><TH>Member</TH><TH>Member ID</TH><TH>Joined</TH><TH>Borrowed</TH><TH>Pending</TH><TH>Status</TH><TH>Action</TH></tr></thead>
        <tbody>{filtered.map(m=>(
          <tr key={m.id} onMouseEnter={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="rgba(255,255,255,0.02)")}
            onMouseLeave={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="transparent")}>
            <TD><div style={{display:"flex",alignItems:"center",gap:10}}><Avatar name={m.name} size={32}/>
              <div><div style={{fontWeight:500}}>{m.name}</div><div style={{fontSize:11,color:C.text3}}>{m.email}</div></div></div></TD>
            <TD mono muted>{m.id}</TD><TD muted>{m.joined}</TD><TD mono>{m.borrowed}</TD>
            <TD>{m.pending>0?<Badge color="amber">{m.pending} books</Badge>:<span style={{color:C.text3}}>—</span>}</TD>
            <TD><Badge color={statusColor[m.status]}>{m.status}</Badge></TD>
            <TD><Btn size="sm" onClick={()=>toast(`Opened ${m.name}'s profile`,"success")}>View</Btn></TD>
          </tr>
        ))}</tbody>
      </table>
    </TableCard>
    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="Register Member" subtitle="A default profile photo will be assigned"
      footer={[<Btn key="c" onClick={()=>setShowAdd(false)}>Cancel</Btn>,<Btn key="s" variant="primary" onClick={()=>{setShowAdd(false);toast("Member registered!","success");}}>Register Member</Btn>]}>
      <div style={{textAlign:"center",padding:"16px 0 20px",borderBottom:`1px solid ${C.border}`,marginBottom:20}}>
        <div style={{width:64,height:64,borderRadius:"50%",background:C.accentBg,border:`2px dashed ${C.accentB}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px"}}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="10" r="5" stroke={C.accent} strokeWidth="1.5"/><path d="M4 26c0-5.52 4.48-10 10-10s10 4.48 10 10" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <div style={{fontSize:12,color:C.text3}}>Default profile photo assigned automatically</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="First Name *" value={form.first} onChange={e=>setForm(f=>({...f,first:e.target.value}))} placeholder="First name"/>
        <Input label="Last Name *"  value={form.last}  onChange={e=>setForm(f=>({...f,last:e.target.value}))}  placeholder="Last name"/>
      </div>
      <Input label="Email Address *" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="user@example.com"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Phone" type="tel" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+91 …"/>
        <Select label="Membership Type" options={["Standard","Premium","Student"]} value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}/>
      </div>
      <Input label="Temporary Password *" type="password" value={form.pass} onChange={e=>setForm(f=>({...f,pass:e.target.value}))} placeholder="Set initial password…"/>
    </Modal>
  </div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// USER PAGES — identical to original
// ═══════════════════════════════════════════════════════════════════════════════
function UserDashboard({toast}) {
  const deadlineColor=s=>s==="overdue"?C.red:s==="dueSoon"?C.amber:C.green;
  return <div style={{padding:32}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:28}}>
      <StatCard label="Currently Borrowed" value="3" change="Books in hand"   accentColor={C.blue}  accentBg={C.blueBg}  icon={<BookIcon/>}/>
      <StatCard label="Due Soon"           value="1" change="In 2 days"       changeType="warn" accentColor={C.amber} accentBg={C.amberBg} icon={<ClockIcon/>}/>
      <StatCard label="Books Read (All)"   value="9" change="↑ 3 this year"   changeType="up"   accentColor={C.green} accentBg={C.greenBg} icon={<CheckIcon/>}/>
    </div>
    <div style={{fontSize:15,fontWeight:500,color:C.text,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
      Active Borrows <span style={{fontSize:12,color:C.text3,fontWeight:400}}>3 books</span>
    </div>
    {BORROWED_USER.map(b=>(
      <div key={b.id} style={{background:C.surface,border:`1px solid ${b.status==="overdue"?"rgba(224,96,96,0.3)":C.border}`,
        borderRadius:10,padding:16,display:"flex",alignItems:"center",gap:16,marginBottom:12,transition:"border-color 0.2s"}}
        onMouseEnter={e=>e.currentTarget.style.borderColor=b.status==="overdue"?"rgba(224,96,96,0.5)":C.border2}
        onMouseLeave={e=>e.currentTarget.style.borderColor=b.status==="overdue"?"rgba(224,96,96,0.3)":C.border}>
        <div style={{width:44,height:44,borderRadius:8,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{b.emoji}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:500,fontSize:14,color:C.text}}>{b.title}</div>
          <div style={{fontSize:12,color:C.text3,marginBottom:6}}>{b.author}</div>
          <div style={{fontSize:12,display:"flex",alignItems:"center",gap:5,color:deadlineColor(b.status)}}>
            <ClockIcon size={12}/>
            {b.status==="overdue"?`Overdue by ${Math.abs(b.daysLeft)} days`:b.status==="dueSoon"?`Due in ${b.daysLeft} days — return soon`:`Due ${b.due}`}
          </div>
          <ProgressBar pct={b.status==="overdue"?100:Math.max(8,100-(b.daysLeft/14)*100)} color={deadlineColor(b.status)}/>
        </div>
        {b.status==="overdue"&&<div style={{background:C.redBg,border:"1px solid rgba(224,96,96,0.25)",borderRadius:7,padding:"8px 12px",textAlign:"center",flexShrink:0}}>
          <div style={{fontSize:11,color:C.red}}>Penalty</div>
          <div style={{fontSize:16,fontFamily:"'DM Mono',monospace",fontWeight:600,color:C.red}}>₹{Math.abs(b.daysLeft)*b.penaltyPerDay}</div>
        </div>}
      </div>
    ))}
  </div>;
}

function UserBorrowed({toast}) {
  return <div style={{padding:32}}>
    <TableCard title="Current Borrows">
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr><TH>Book</TH><TH>Issue Date</TH><TH>Due Date</TH><TH>Status</TH><TH>Penalty</TH></tr></thead>
        <tbody>{BORROWED_USER.map(b=>(
          <tr key={b.id} onMouseEnter={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="rgba(255,255,255,0.02)")}
            onMouseLeave={e=>e.currentTarget.querySelectorAll("td").forEach(c=>c.style.background="transparent")}>
            <TD><div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:20}}>{b.emoji}</span>
              <div><div style={{fontWeight:500}}>{b.title}</div><div style={{fontSize:11,color:C.text3}}>{b.author}</div></div></div></TD>
            <TD mono muted>Mar 11, 2025</TD><TD mono>{b.due}</TD>
            <TD>{b.status==="active"?<Badge color="green">Active</Badge>:b.status==="dueSoon"?<Badge color="amber">Due in {b.daysLeft} days</Badge>:<Badge color="red">Overdue {Math.abs(b.daysLeft)} days</Badge>}</TD>
            <TD mono style={{color:b.status==="overdue"?C.red:C.text3,fontWeight:b.status==="overdue"?600:400}}>{b.status==="overdue"?`₹${Math.abs(b.daysLeft)*b.penaltyPerDay}`:"—"}</TD>
          </tr>
        ))}</tbody>
      </table>
    </TableCard>
    <div style={{background:C.surface,border:`1px solid rgba(224,96,96,0.25)`,borderRadius:10,padding:16,display:"flex",alignItems:"center",gap:14}}>
      <div style={{width:40,height:40,borderRadius:8,background:C.redBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><ClockIcon color={C.red}/></div>
      <div style={{flex:1}}>
        <div style={{fontSize:13.5,fontWeight:500}}>Outstanding penalty of <span style={{color:C.red,fontFamily:"'DM Mono',monospace"}}>₹ 40</span></div>
        <div style={{fontSize:12,color:C.text3,marginTop:2}}>Sapiens is 4 days overdue. ₹10 per day is charged.</div>
      </div>
      <Btn variant="danger" size="sm" onClick={()=>toast("Penalty noted","success")}>Noted</Btn>
    </div>
  </div>;
}

function UserHistory() {
  return <div style={{padding:32}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
      <StatCard label="Total Books Read"     value="9"    accentColor={C.accent} accentBg={C.accentBg} icon={<BookIcon/>}/>
      <StatCard label="On-time Returns"      value="7"    accentColor={C.green}  accentBg={C.greenBg}  icon={<CheckIcon/>}/>
      <StatCard label="Total Penalties Paid" value="₹120" accentColor={C.red}    accentBg={C.redBg}    icon={<ClockIcon/>}/>
    </div>
    <TableCard title="Transaction History">
      <div style={{padding:"8px 20px"}}>
        {HISTORY.map((h,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 0",borderBottom:i<HISTORY.length-1?`1px solid ${C.border}`:"none"}}>
            <div style={{width:36,height:36,borderRadius:8,background:h.ontime?C.greenBg:C.redBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{h.emoji}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13.5,fontWeight:500,color:C.text}}>{h.title}</div>
              <div style={{fontSize:12,color:C.text3}}>{h.issued} → {h.returned} · {h.days} days</div>
            </div>
            {h.penalty>0?<Badge color="red">₹{h.penalty} penalty</Badge>:<Badge color="green">On time</Badge>}
          </div>
        ))}
      </div>
    </TableCard>
  </div>;
}

function UserProfile({toast,currentUser,setCurrentUser}) {
  const [photo,setPhoto]=useState(currentUser.photo);
  const [form,setForm]=useState({first:currentUser.name.split(" ")[0],last:currentUser.name.split(" ").slice(1).join(" "),email:currentUser.email,phone:"+91 98765 43210",address:""});
  const [curPass,setCurPass]=useState(""); const [newPass,setNewPass]=useState("");
  const fileRef=useRef();
  const handlePhoto=e=>{
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=ev=>{setPhoto(ev.target.result);setCurrentUser(u=>({...u,photo:ev.target.result}));toast("Profile photo updated!","success");};
    r.readAsDataURL(f);
  };
  const summaryRows=[["Member Since","Feb 14, 2024",false],["Membership Type","Standard",false],["Max Books Allowed","2 at a time",false],["Total Borrowed","9 books",false],["Penalty Balance","₹ 40",true]];
  return <div style={{padding:32}}>
    <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:28,marginBottom:24,display:"flex",alignItems:"center",gap:24}}>
      <div style={{position:"relative"}}>
        <Avatar name={currentUser.name} size={80} photo={photo}/>
        <label htmlFor="photo-inp" style={{position:"absolute",bottom:0,right:0,width:26,height:26,borderRadius:"50%",background:C.accent,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",border:`2px solid ${C.bg2}`}}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1.5V8M3.5 4L6 1.5 8.5 4M2 9.5h8" stroke={C.bg} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </label>
        <input ref={fileRef} id="photo-inp" type="file" accept="image/*" style={{display:"none"}} onChange={handlePhoto}/>
      </div>
      <div>
        <div style={{fontFamily:"'Lora',serif",fontSize:22,color:C.text,marginBottom:4}}>{form.first} {form.last}</div>
        <span style={{background:C.blueBg,color:C.blue,borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:500,letterSpacing:"0.5px",textTransform:"uppercase",display:"inline-block",marginBottom:8}}>Member</span>
        <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
          {[["👤",`Member ID: ${currentUser.id}`],["📅","Joined Feb 2024"],["✉️",form.email]].map(([ic,txt])=>(
            <div key={txt} style={{display:"flex",alignItems:"center",gap:5,fontSize:12.5,color:C.text3}}><span style={{fontSize:13}}>{ic}</span>{txt}</div>
          ))}
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
      <TableCard title="Personal Information">
        <div style={{padding:20}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Input label="First Name" value={form.first} onChange={e=>setForm(f=>({...f,first:e.target.value}))}/>
            <Input label="Last Name"  value={form.last}  onChange={e=>setForm(f=>({...f,last:e.target.value}))}/>
          </div>
          <Input label="Email Address" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/>
          <Input label="Phone Number"  type="tel"   value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/>
          <Input label="Address" value={form.address} onChange={e=>setForm(f=>({...f,address:e.target.value}))} placeholder="Your address…"/>
          <Btn full variant="primary" onClick={()=>toast("Profile updated!","success")}>Save Changes</Btn>
        </div>
      </TableCard>
      <div>
        <TableCard title="Membership Summary">
          <div style={{padding:"0 20px 4px"}}>
            {summaryRows.map(([lbl,val,warn])=>(
              <div key={lbl} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{fontSize:13,color:C.text3}}>{lbl}</span>
                <span style={{fontSize:13,fontWeight:500,color:warn?C.red:C.text,fontFamily:warn?"'DM Mono',monospace":undefined}}>{val}</span>
              </div>
            ))}
          </div>
        </TableCard>
        <TableCard title="Security" style={{marginTop:16}}>
          <div style={{padding:20}}>
            <Input label="Current Password" type="password" value={curPass} onChange={e=>setCurPass(e.target.value)} placeholder="••••••••"/>
            <Input label="New Password"     type="password" value={newPass} onChange={e=>setNewPass(e.target.value)} placeholder="••••••••"/>
            <Btn full onClick={()=>toast("Password updated!","success")}>Update Password</Btn>
          </div>
        </TableCard>
      </div>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [currentUser,setCurrentUser]=useState(null);
  const [page,setPage]=useState("home");
  const [toastState,setToastState]=useState({visible:false,msg:"",type:"success"});
  const timerRef=useRef(null);

  const toast=useCallback((msg,type="success")=>{
    setToastState({visible:true,msg,type});
    clearTimeout(timerRef.current);
    timerRef.current=setTimeout(()=>setToastState(s=>({...s,visible:false})),3000);
  },[]);

  const handleLogin=acc=>{setCurrentUser(acc);setPage("home");};
  const handleLogout=()=>{setCurrentUser(null);setPage("home");};

  // Show login when not authenticated
  if(!currentUser) return <>
    <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#272420;border-radius:3px}`}</style>
    <LoginPage onLogin={handleLogin}/>
  </>;

  const isAdmin=currentUser.role==="admin";

  // Nav — Home tab first, then role-specific tabs
  const adminNav=[
    {id:"home",           label:"Home",          icon:<HomeIcon/>},
    {id:"admin-dashboard",label:"Dashboard",     icon:<GridIcon/>},
    {id:"admin-books",    label:"Books",          icon:<BookIcon/>},
    {id:"admin-issue",    label:"Issue / Return", icon:<IssueIcon/>},
    {id:"admin-users",    label:"Members",        icon:<UserIcon/>},
  ];
  const userNav=[
    {id:"home",          label:"Home",     icon:<HomeIcon/>},
    {id:"user-dashboard",label:"Dashboard",icon:<GridIcon/>},
    {id:"user-borrowed", label:"Borrowed", icon:<BookIcon/>},
    {id:"user-history",  label:"History",  icon:<HistoryIcon/>},
    {id:"user-profile",  label:"Profile",  icon:<UserIcon/>},
  ];
  const nav=isAdmin?adminNav:userNav;

  const pageTitles={
    "home":"Home",
    "admin-dashboard":"Dashboard","admin-books":"Books Catalog","admin-issue":"Issue & Return","admin-users":"Members",
    "user-dashboard":"My Dashboard","user-borrowed":"Borrowed Books","user-history":"Borrow History","user-profile":"My Profile",
  };
  const pageSubs={
    "home":"Library community — share books you love",
    "admin-dashboard":"Library overview","admin-books":"2,847 books in library","admin-issue":"Manage book transactions","admin-users":"384 registered users",
    "user-dashboard":`Welcome back, ${currentUser.name.split(" ")[0]}`,"user-borrowed":"Active & overdue","user-history":"All past transactions","user-profile":"Account settings",
  };

  return <div style={{fontFamily:"'DM Sans',sans-serif",background:C.bg,color:C.text,minHeight:"100vh",display:"flex"}}>
    <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#272420;border-radius:3px}`}</style>
    <Toast msg={toastState.msg} type={toastState.type} visible={toastState.visible}/>

    {/* ── SIDEBAR — same as original ── */}
    <aside style={{width:240,background:C.surface,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",position:"fixed",top:0,left:0,height:"100vh",zIndex:100}}>
      <div style={{padding:"24px 20px 18px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{fontFamily:"'Lora',serif",fontSize:20,color:C.accent,letterSpacing:"-0.3px"}}>LibraryOS</div>
        <div style={{fontSize:10,color:C.text3,letterSpacing:"2px",textTransform:"uppercase",marginTop:2}}>Management System</div>
      </div>

      <nav style={{flex:1,padding:"16px 12px",overflowY:"auto"}}>
        <div style={{fontSize:10,letterSpacing:"1.5px",textTransform:"uppercase",color:C.text3,padding:"0 8px",marginBottom:8}}>
          {isAdmin?"Admin":"My Library"}
        </div>
        {nav.map(item=>{
          const active=page===item.id;
          return <button key={item.id} onClick={()=>setPage(item.id)} style={{
            display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:8,
            color:active?C.accent:C.text2,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
            fontWeight:400,fontSize:13.5,border:active?`1px solid ${C.accentB}`:"1px solid transparent",
            background:active?C.accentBg:"transparent",width:"100%",textAlign:"left",marginBottom:2,transition:"all 0.18s"}}
            onMouseEnter={e=>{if(!active){e.currentTarget.style.background=C.bg4;e.currentTarget.style.color=C.text;}}}
            onMouseLeave={e=>{if(!active){e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.text2;}}}>
            <span style={{opacity:active?1:0.7,flexShrink:0,display:"flex"}}>{item.icon}</span>
            {item.label}
          </button>;
        })}
      </nav>

      {/* User card + sign out */}
      <div style={{padding:"14px 12px",borderTop:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,background:C.bg3,borderRadius:8,padding:8,marginBottom:8}}>
          <Avatar name={currentUser.name} size={32} photo={currentUser.photo}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:500,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{currentUser.name}</div>
            <span style={{background:isAdmin?C.accentBg:C.blueBg,color:isAdmin?C.accent:C.blue,borderRadius:4,padding:"1px 6px",fontSize:10,fontWeight:500,letterSpacing:"0.5px",textTransform:"uppercase"}}>
              {isAdmin?"Admin":"Member"}
            </span>
          </div>
        </div>
        <button onClick={handleLogout} style={{width:"100%",padding:"7px",borderRadius:8,fontSize:12,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",background:"transparent",border:`1px solid ${C.border}`,color:C.text3,transition:"all 0.15s"}}
          onMouseEnter={e=>{e.currentTarget.style.background=C.bg4;e.currentTarget.style.color=C.text;}}
          onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.text3;}}>
          Sign out
        </button>
      </div>
    </aside>

    {/* ── MAIN — same as original ── */}
    <main style={{marginLeft:240,flex:1,minHeight:"100vh"}}>
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"0 32px",height:56,
        display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:50}}>
        <div>
          <div style={{fontFamily:"'Lora',serif",fontSize:18,color:C.text,lineHeight:1.2}}>{pageTitles[page]}</div>
          <div style={{fontSize:12,color:C.text3}}>{pageSubs[page]}</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          {(page==="admin-books"||page==="admin-dashboard")&&(
            <div style={{display:"flex",alignItems:"center",gap:8,background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:"0 12px",height:34}}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke={C.text3} strokeWidth="1.3"/><path d="M9.5 9.5l2.5 2.5" stroke={C.text3} strokeWidth="1.3" strokeLinecap="round"/></svg>
              <input placeholder="Search books, users…" style={{background:"none",border:"none",outline:"none",color:C.text,fontFamily:"'DM Sans',sans-serif",fontSize:13,width:200}}/>
            </div>
          )}
          {page==="admin-books"  &&<Btn size="sm" variant="primary">+ Add Book</Btn>}
          {page==="admin-users"  &&<Btn size="sm" variant="primary">+ Add Member</Btn>}
          {page==="user-profile" &&<Btn size="sm" variant="primary" onClick={()=>toast("Profile saved!","success")}>Save Changes</Btn>}
        </div>
      </div>

      {page==="home"            && <HomeFeed currentUser={currentUser}/>}
      {page==="admin-dashboard" && <AdminDashboard toast={toast}/>}
      {page==="admin-books"     && <AdminBooks     toast={toast}/>}
      {page==="admin-issue"     && <AdminIssueReturn toast={toast}/>}
      {page==="admin-users"     && <AdminUsers     toast={toast}/>}
      {page==="user-dashboard"  && <UserDashboard  toast={toast}/>}
      {page==="user-borrowed"   && <UserBorrowed   toast={toast}/>}
      {page==="user-history"    && <UserHistory/>}
      {page==="user-profile"    && <UserProfile toast={toast} currentUser={currentUser} setCurrentUser={setCurrentUser}/>}
    </main>
  </div>;
}
