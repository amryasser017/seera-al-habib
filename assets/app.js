
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const norm=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
document.documentElement.dataset.theme=store.get('theme','light');
function toggleTheme(){const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t)}
let cat='';
function filter(){const q=norm(($('.search')||{}).value||'');$$('[data-f]').forEach(e=>{e.classList.toggle('hide',!((!cat||e.dataset.c===cat)&&(!q||norm(e.textContent).includes(q))))});const n=$('#count');if(n)n.textContent=$$('[data-f]:not(.hide)').length}
addEventListener('DOMContentLoaded',()=>{
 $$('.chips [data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('.chips [data-cat]').forEach(x=>x.classList.toggle('on',x===b));filter()});
 const s=$('.search'); if(s){s.oninput=filter}
 const done=store.get('done',{});$$('input[data-k]').forEach(i=>{i.checked=!!done[i.dataset.k];i.onchange=()=>{const d=store.get('done',{});d[i.dataset.k]=i.checked;store.set('done',d)}});
 if($('.search')||$('#count'))filter();
});
