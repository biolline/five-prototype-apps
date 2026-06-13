
const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];
function store(key, fallback){return{get(){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},set(v){localStorage.setItem(key,JSON.stringify(v));return v}}}
function uid(){return crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())}
function today(){return new Date().toISOString().slice(0,10)}
function money(n){return new Intl.NumberFormat(undefined,{style:'currency',currency:'USD'}).format(Number(n)||0)}
function wireTheme(){const root=document.documentElement;root.dataset.theme=localStorage.theme||'dark';$('#theme')?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.theme=root.dataset.theme})}
function toast(msg){const el=document.createElement('div');el.textContent=msg;el.style.cssText='position:fixed;right:16px;bottom:16px;padding:12px 16px;border-radius:14px;background:#111827;color:white;z-index:20;box-shadow:0 12px 40px #0008';document.body.appendChild(el);setTimeout(()=>el.remove(),1800)}
wireTheme();
