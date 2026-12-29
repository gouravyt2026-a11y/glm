import { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowUpRight, Bot, Check, ChevronDown, CircleHelp, ExternalLink, Gauge, Globe2, LayoutDashboard, Menu, MessageSquare, Moon, Plus, Settings, ShieldCheck, Sparkles, Trash2, UserRound, X } from 'lucide-react';
import './style.css';

type Account = { id: string; name: string; url: string; note: string; status: 'Available' | 'Busy' | 'Exhausted' };
type ChatNote = { id: string; title: string; accountId: string; updated: string; note: string };
const KEY = 'glm-unified-v2';
const defaultAccount: Account = { id: 'zai-main', name: 'Z.ai account 1', url: 'https://chat.z.ai/', note: 'Primary account', status: 'Available' };
function readStore() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch {}
  return { accounts: [defaultAccount], notes: [], theme: 'dark' };
}
function App() {
  const initial = useMemo(readStore, []);
  const [accounts, setAccounts] = useState<Account[]>(initial.accounts?.length ? initial.accounts : [defaultAccount]);
  const [notes, setNotes] = useState<ChatNote[]>(initial.notes || []);
  const [theme, setTheme] = useState<'dark'|'light'>(initial.theme === 'light' ? 'light' : 'dark');
  const [page, setPage] = useState('Overview');
  const [active, setActive] = useState(accounts[0]?.id || defaultAccount.id);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Account | null>(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('https://chat.z.ai/');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<Account['status']>('Available');
  const [search, setSearch] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify({ accounts, notes, theme })); }, [accounts, notes, theme]);
  const selected = accounts.find(a => a.id === active) || accounts[0];
  const available = accounts.filter(a => a.status === 'Available').length;
  function openForm(account?: Account) {
    setEditing(account || null); setName(account?.name || ''); setUrl(account?.url || 'https://chat.z.ai/'); setNote(account?.note || ''); setStatus(account?.status || 'Available'); setShowForm(true);
  }
  function saveAccount() {
    let parsed: URL;
    try { parsed = new URL(url); } catch { setNotice('Enter a valid full URL, including https://'); return; }
    if (!['https:', 'http:'].includes(parsed.protocol)) { setNotice('Only http:// or https:// URLs are supported.'); return; }
    if (!name.trim()) { setNotice('Give this account a name.'); return; }
    const item: Account = { id: editing?.id || crypto.randomUUID(), name: name.trim(), url: parsed.toString(), note: note.trim(), status };
    setAccounts(prev => editing ? prev.map(a => a.id === editing.id ? item : a) : [...prev, item]);
    setActive(item.id); setShowForm(false); setNotice('Account shortcut saved on this device.');
  }
  function removeAccount(id: string) {
    if (!confirm('Remove this saved shortcut? This does not delete or sign out of the Z.ai account.')) return;
    const next = accounts.filter(a => a.id !== id); setAccounts(next); if (active === id && next[0]) setActive(next[0].id);
  }
  function saveNote() {
    if (!noteTitle.trim() && !noteBody.trim()) return;
    setNotes(prev => [{ id: crypto.randomUUID(), title: noteTitle.trim() || 'Untitled conversation', accountId: active, updated: new Date().toLocaleString(), note: noteBody.trim() }, ...prev]);
    setNoteTitle(''); setNoteBody(''); setNotice('Conversation note saved locally.');
  }
  const filteredNotes = notes.filter(n => (n.title + ' ' + n.note).toLowerCase().includes(search.toLowerCase()));
  function launch(account = selected) { if (!account) return; window.open(account.url, '_blank', 'noopener,noreferrer'); }
  return <div className={theme === 'dark' ? 'app dark' : 'app light'}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Bot size={21}/></div><div><b>GLM Unified</b><small>AI workspace</small></div></div>
      <button className="primary wide" onClick={() => launch()}><ExternalLink size={16}/> Open Z.ai chat <ArrowUpRight size={15}/></button>
      <div className="nav-label">WORKSPACE</div>
      {([{label:'Overview',icon:LayoutDashboard},{label:'Accounts',icon:UserRound},{label:'Conversation notes',icon:MessageSquare},{label:'Usage tracker',icon:Gauge},{label:'Settings',icon:Settings}] as const).map(item => <button key={item.label} className={'nav-item '+(page===item.label?'active':'')} onClick={()=>setPage(item.label)}><item.icon size={17}/>{item.label}</button>)}
      <div className="side-spacer"/>
      <div className="sidebar-tip"><ShieldCheck size={17}/><div><b>Privacy first</b><small>Account shortcuts stay in this browser. No passwords or session tokens are stored.</small></div></div>
      <div className="profile"><div className="avatar"><UserRound size={17}/></div><div><b>My workspace</b><small>Local profile</small></div></div>
    </aside>
    <main>
      <header><div className="crumb"><span>Workspace</span><b>/</b>{page}</div><div className="header-actions"><span className="live-dot"/> <span className="header-status">No API connected</span><button className="icon-btn" title="Toggle theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}><Moon size={17}/></button></div></header>
      <div className="main-content">
        {page==='Overview' && <>
          <div className="hero"><div><div className="eyebrow"><Sparkles size={14}/> YOUR AI COMMAND CENTRE</div><h1>All your AI accounts.<br/><span>One organised workspace.</span></h1><p>Manage Z.ai account shortcuts, keep track of your own usage estimates, and jump into the real chat whenever you need it.</p><button className="primary" onClick={()=>launch()}><ExternalLink size={16}/> Continue to Z.ai <ArrowUpRight size={15}/></button></div><div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="orbit-card"><Bot size={32}/><b>GLM</b><small>Connected by shortcut</small></div><div className="float-chip"><span className="live-dot"/> Workspace ready</div></div></div>
          <div className="stats"><div className="stat"><div className="stat-icon purple"><UserRound size={18}/></div><small>Saved accounts</small><strong>{accounts.length}</strong><span>Browser shortcuts</span></div><div className="stat"><div className="stat-icon green"><Activity size={18}/></div><small>Marked available</small><strong>{available}</strong><span>Set manually by you</span></div><div className="stat"><div className="stat-icon blue"><MessageSquare size={18}/></div><small>Saved notes</small><strong>{notes.length}</strong><span>Local conversation notes</span></div></div>
          <section className="section"><div className="section-head"><div><h2>Your accounts</h2><p>Choose an account shortcut to open its Z.ai chat.</p></div><button className="secondary" onClick={()=>openForm()}><Plus size={16}/> Add account</button></div><div className="account-grid">{accounts.slice(0,4).map(a=><AccountCard key={a.id} account={a} active={active===a.id} onSelect={()=>setActive(a.id)} onOpen={()=>launch(a)} onEdit={()=>openForm(a)} onDelete={()=>removeAccount(a.id)}/>)}</div></section>
          <div className="info-banner"><CircleHelp size={19}/><div><b>What this workspace can and cannot do</b><p>Z.ai runs the actual AI chat. This dashboard does not use an API, read Z.ai quotas, or merge conversations between accounts. It saves shortcuts and notes only.</p></div></div>
        </>}
        {page==='Accounts' && <><PageHeading eyebrow="ACCOUNT MANAGEMENT" title="Your Z.ai accounts" subtitle="Save a shortcut for each account. Sign in on Z.ai itself; this dashboard never handles your credentials." action={<button className="primary" onClick={()=>openForm()}><Plus size={16}/> Add account</button>}/><div className="account-grid">{accounts.map(a=><AccountCard key={a.id} account={a} active={active===a.id} onSelect={()=>setActive(a.id)} onOpen={()=>launch(a)} onEdit={()=>openForm(a)} onDelete={()=>removeAccount(a.id)}/>)}</div>{!accounts.length&&<Empty title="No accounts saved" text="Add a shortcut to get started."/>}</>}
        {page==='Conversation notes' && <><PageHeading eyebrow="YOUR PERSONAL ARCHIVE" title="Conversation notes" subtitle="Save prompts, summaries, or links you want to keep. Notes are stored in this browser."/><div className="notes-layout"><div className="panel note-editor"><h3>New note</h3><label>Title</label><input value={noteTitle} onChange={e=>setNoteTitle(e.target.value)} placeholder="e.g. Researching a project"/><label>Notes</label><textarea value={noteBody} onChange={e=>setNoteBody(e.target.value)} rows={6} placeholder="Paste a useful summary, prompt, or conversation link..."/><button className="primary" onClick={saveNote} disabled={!noteTitle.trim()&&!noteBody.trim()}>Save note</button></div><div className="notes-list"><div className="search"><MessageSquare size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search notes"/></div>{filteredNotes.map(n=><article className="panel saved-note" key={n.id}><div><b>{n.title}</b><small>{n.updated} · {accounts.find(a=>a.id===n.accountId)?.name || 'Account removed'}</small></div><button className="icon-btn danger-text" onClick={()=>setNotes(p=>p.filter(x=>x.id!==n.id))}><Trash2 size={16}/></button><p>{n.note}</p></article>)}{!filteredNotes.length&&<Empty title="No notes yet" text="Create a note to keep useful information close."/>}</div></div></>}
        {page==='Usage tracker' && <><PageHeading eyebrow="MANUAL TRACKING" title="Usage tracker" subtitle="A personal checklist only. Z.ai does not expose account quota data to this dashboard."/><div className="usage-grid">{accounts.map(a=><div className="panel usage-card" key={a.id}><div className="usage-top"><div className="account-symbol"><Bot size={19}/></div><div><b>{a.name}</b><small>{a.note || 'Z.ai account shortcut'}</small></div><span className={'status '+a.status.toLowerCase()}>{a.status}</span></div><p>Set the status based on what you see in your Z.ai account.</p><select value={a.status} onChange={e=>setAccounts(p=>p.map(x=>x.id===a.id?{...x,status:e.target.value as Account['status']}:x))}><option>Available</option><option>Busy</option><option>Exhausted</option></select><button className="text-btn" onClick={()=>launch(a)}>Open this account <ArrowUpRight size={14}/></button></div>)}</div><div className="info-banner"><Gauge size={19}/><div><b>No automatic quota detection</b><p>Percentages and remaining limits are not available without an official Z.ai integration. This tracker intentionally avoids guessing or scraping private account data.</p></div></div></>}
        {page==='Settings' && <><PageHeading eyebrow="PREFERENCES" title="Workspace settings" subtitle="Control this browser's GLM Unified experience."/><div className="panel settings-panel"><div className="setting-row"><div><b>Appearance</b><small>Switch between dark and light themes.</small></div><button className="secondary" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'Dark mode':'Light mode'}</button></div><div className="setting-row"><div><b>Default account</b><small>Choose which shortcut the main chat button opens.</small></div><select value={active} onChange={e=>setActive(e.target.value)}>{accounts.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></div><div className="setting-row"><div><b>Clear local workspace data</b><small>Remove saved accounts and conversation notes from this browser.</small></div><button className="secondary danger" onClick={()=>{if(confirm('Delete all saved shortcuts and notes from this browser?')){setAccounts([defaultAccount]);setNotes([]);setActive(defaultAccount.id);setNotice('Local workspace reset.')}}}>Reset data</button></div></div><div className="info-banner"><ShieldCheck size={19}/><div><b>Your Z.ai login is separate</b><p>Use the official Z.ai website to sign in. This public dashboard stores only the account labels, URLs, status selections, and notes you enter in this browser.</p></div></div></>}
      </div>
      <footer><span>GLM UNIFIED <i>•</i> ZERO API COST DESIGN</span><span>Independent dashboard · Not affiliated with Z.ai</span></footer>
    </main>
    {showForm&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><div className="modal"><div className="modal-head"><div><small>ACCOUNT SHORTCUT</small><h2>{editing?'Edit account':'Add an account'}</h2></div><button className="icon-btn" onClick={()=>setShowForm(false)}><X size={18}/></button></div><label>Account name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Personal Z.ai"/><label>Z.ai chat URL</label><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://chat.z.ai/"/><label>Note (optional)</label><input value={note} onChange={e=>setNote(e.target.value)} placeholder="Primary / backup / work"/><label>Availability (manual)</label><select value={status} onChange={e=>setStatus(e.target.value as Account['status'])}><option>Available</option><option>Busy</option><option>Exhausted</option></select><p className="form-hint">Do not paste passwords, cookies, or session tokens here.</p><div className="modal-actions"><button className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary" onClick={saveAccount}><Check size={16}/> Save account</button></div></div></div>}
    {notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}<X size={14}/></button>}
  </div>;
}
function AccountCard({account,active,onSelect,onOpen,onEdit,onDelete}:{account:Account;active:boolean;onSelect:()=>void;onOpen:()=>void;onEdit:()=>void;onDelete:()=>void}) {
 return <article className={'account-card '+(active?'chosen':'')}><div className="card-top"><div className="account-symbol"><Bot size={20}/></div><span className={'status '+account.status.toLowerCase()}>{account.status}</span></div><h3>{account.name}</h3><p>{account.note||'Z.ai account shortcut'}</p><div className="card-url"><Globe2 size={13}/>{new URL(account.url).hostname}</div><div className="card-actions"><button className="primary small" onClick={onOpen}>Open chat <ArrowUpRight size={14}/></button><button className="secondary small" onClick={onSelect}>{active?'Selected':'Select'}</button><button className="icon-btn" title="Edit account" onClick={onEdit}><Settings size={15}/></button><button className="icon-btn danger-text" title="Remove shortcut" onClick={onDelete}><Trash2 size={15}/></button></div></article>;
}
function PageHeading({eyebrow,title,subtitle,action}:{eyebrow:string;title:string;subtitle:string;action?:React.ReactNode}) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>; }
function Empty({title,text}:{title:string;text:string}) { return <div className="empty"><MessageSquare size={25}/><b>{title}</b><p>{text}</p></div>; }
createRoot(document.getElementById('root')!).render(<App/>);
