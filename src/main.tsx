import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Bot, Plus, MessageSquare, Settings, Send, Menu, Sparkles, ChevronDown, CircleUserRound, PanelLeftClose} from 'lucide-react';
import './style.css';

type Msg={role:'user'|'assistant';content:string};
type Chat={id:string;title:string;messages:Msg[]};
const models=['GLM-5.4 Max','GLM-5.4','GLM-4.7','GLM-4.6','GLM-4.5'];
function App(){
 const [chats,setChats]=useState<Chat[]>(()=>{try{return JSON.parse(localStorage.getItem('glm-chats')||'[]')}catch{return []}});
 const [active,setActive]=useState(''); const [model,setModel]=useState(models[0]); const [text,setText]=useState(''); const [sidebar,setSidebar]=useState(true);
 useEffect(()=>{localStorage.setItem('glm-chats',JSON.stringify(chats))},[chats]);
 const current=chats.find(c=>c.id===active);
 function fresh(){const c={id:Date.now().toString(),title:'New chat',messages:[]};setChats(p=>[c,...p]);setActive(c.id)}
 function send(){if(!text.trim())return;let id=active;if(!id){id=Date.now().toString();setActive(id)}const userText=text.trim();setText('');setChats(p=>{const exists=p.some(c=>c.id===id);const next=p.map(c=>c.id===id?{...c,title:c.messages.length?c.title:userText.slice(0,32),messages:[...c.messages,{role:'user' as const,content:userText}]}:c);return exists?next:[{id,title:userText.slice(0,32),messages:[{role:'user',content:userText}]} ,...p]})}
 return <div className="app">{sidebar&&<aside><div className="brand"><div className="logo"><Bot size={21}/></div><b>GLM Unified</b><button className="icon" onClick={()=>setSidebar(false)}><PanelLeftClose size={18}/></button></div><button className="new" onClick={fresh}><Plus size={17}/> New chat</button><div className="side-label">YOUR CHATS</div><div className="history">{chats.map(c=><button key={c.id} className={'history-item '+(active===c.id?'selected':'')} onClick={()=>setActive(c.id)}><MessageSquare size={15}/><span>{c.title}</span></button>)}</div><div className="side-bottom"><button className="history-item"><Settings size={16}/> Settings</button><div className="profile"><CircleUserRound size={22}/><span>My workspace</span></div></div></aside>}
 <main><header>{!sidebar&&<button className="icon" onClick={()=>setSidebar(true)}><Menu/></button>}<div className="model-wrap"><Sparkles size={16}/><select value={model} onChange={e=>setModel(e.target.value)}>{models.map(m=><option key={m}>{m}</option>)}</select><ChevronDown size={14}/></div><span className="top-note">Prototype interface</span></header>
 <section className="content">{!current||current.messages.length===0?<div className="welcome"><div className="welcome-icon"><Sparkles size={27}/></div><h1>One place for your AI conversations.</h1><p>A unified chat workspace prototype.</p><div className="notice"><b>Connection not active</b><br/>This prototype does not yet connect to Z.ai Chat or run GLM models. Model names are interface placeholders; no API key or inference connection is configured.</div></div>:<div className="messages">{current.messages.map((m,i)=><div className={'message '+m.role} key={i}><div className="avatar">{m.role==='user'?<CircleUserRound size={18}/>:<Bot size={18}/>}</div><div><b>{m.role==='user'?'You':'GLM Unified'}</b><p>{m.content}</p>{m.role==='user'&&<small>Saved in this browser</small>}</div></div>)}</div>}
 <div className="composer"><textarea value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}} placeholder="Message GLM Unified..." rows={2}/><button className="send" onClick={send} disabled={!text.trim()}><Send size={17}/></button><div className="composer-foot">Your chats are saved locally in this browser · Live model connection is not enabled</div></div></section></main></div>
}

createRoot(document.getElementById('root')!).render(<App/>);
