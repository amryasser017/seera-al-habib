
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const norm=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
document.documentElement.dataset.theme=store.get('theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function toggleTheme(){const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t)}
let cat='';
function filter(){const q=norm(($('.search')||{}).value||'');$$('[data-f]').forEach(e=>{e.classList.toggle('hide',!((!cat||e.dataset.c===cat)&&(!q||norm(e.textContent).includes(q))))});const n=$('#count');if(n)n.textContent=$$('[data-f]:not(.hide)').length}
addEventListener('DOMContentLoaded',()=>{
 $$('.chips [data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('.chips [data-cat]').forEach(x=>x.classList.toggle('on',x===b));filter()});
 const s=$('.search'); if(s){s.oninput=filter}
 const done=store.get('done',{});$$('input[data-k]').forEach(i=>{i.checked=!!done[i.dataset.k];i.onchange=()=>{const d=store.get('done',{});d[i.dataset.k]=i.checked;store.set('done',d)}});
 if($('.search')||$('#count'))filter();
});

const ROOT=new URL('../',document.currentScript.src).href;
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register(ROOT+'sw.js').catch(()=>{});
let prompt_;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e;const d=document.getElementById('install');if(d){d.innerHTML='<p style="text-align:center"><button class="btn">📲 ضيف الموقع على موبايلك</button></p>';d.querySelector('button').onclick=()=>{prompt_.prompt();d.innerHTML=''}}});
addEventListener('DOMContentLoaded',()=>{
 const path=location.href.slice(ROOT.length).split(/[?#]/)[0];
 if(/^(episodes|family)\/\d+/.test(path)){
   const q=new URLSearchParams(location.search),last=store.get('last',null);
   if(q.has('r')&&last&&last.p===path)setTimeout(()=>scrollTo({top:last.y,behavior:'instant'}),150);
   const save=()=>store.set('last',{p:path,t:document.querySelector('h1').textContent,y:Math.round(scrollY)});
   let t;addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(save,300)},{passive:true});if(!q.has('r'))save();
 }
 const r=$('#resume'),l=store.get('last',null);
 if(r&&l){const a=document.createElement('a');a.className='btn alt';a.href=ROOT+l.p+'?r=1';const s=document.createElement('b'),m=document.createElement('small');s.textContent='كمّل من مكانك';m.textContent=l.t;a.append(s,m);r.append(a);r.querySelector('a').textContent='ابدأ من الأول'}
 const openHash=()=>{const e=location.hash&&document.getElementById(location.hash.slice(1));if(e){if(e.tagName==='DETAILS')e.open=true;setTimeout(()=>e.scrollIntoView(),100)}};openHash();addEventListener('hashchange',openHash);
 $$('.sh').forEach(b=>b.onclick=()=>{const box=b.closest('[data-u]'),c=box.cloneNode(true);$$('.sh,.t,.tag',c).forEach(x=>x.remove());
   const hold=document.createElement('div');hold.style.cssText='position:absolute;left:-9999px;width:600px';if(c.tagName==='DETAILS')c.open=true;hold.append(c);document.body.append(hold);
   const text=c.innerText.replace(/[＋－]/g,'').replace(/\n{3,}/g,'\n\n').trim();hold.remove();
   const url=ROOT+box.dataset.u;
   if(navigator.share)navigator.share({text,url}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(text+'\n'+url),'_blank','noopener')});
});

const SIZES=[100,115,130,90];
function applySize(){document.documentElement.style.fontSize=store.get('size',100)+'%'}
function cycleSize(){store.set('size',SIZES[(SIZES.indexOf(store.get('size',100))+1)%SIZES.length]);applySize()}
applySize();
function goBack(home){if(document.referrer.startsWith(location.origin)&&history.length>1)history.back();else location.href=home}
