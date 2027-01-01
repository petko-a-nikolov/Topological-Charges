/* PN-GFT, PN-CC, PN-PDE: избор на изложение (по изнесени лекции / по теми; по модела на MSQF26), достъпност, печат, таблици, допълнения за формулите.
   Зарежда се след site.js и ползва мястото на екрана от него (window.PN). */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],q1=(s,e=document)=>e.querySelector(s),B=document.body,id=x=>document.getElementById(x),M=window.PN,EN=document.documentElement.lang==='en';
const LS={g(k){try{return localStorage.getItem('pn.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('pn.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null;
/* началната страница в предишната версия имаше места #lec-l07 и #part-3: водят към лекцията (темата) */
if(!here){const h=/^#(?:lec-(l\d+)|part-(\d+))$/.exec(location.hash);if(h)location.replace((h[1]||'t'+h[2])+'.html')}
/* страницата на лекция е изложение по лекции, страницата на тема – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where();M.near()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение: блокът под лентата (абзац или формула), иначе разделът, в който сме -> [страница, място]; от началото и от съдържанието – началото на другия списък */
function other(o=M.spot()){const T=window.PN_TMAP,home=['index'],p=o.p,n=(/^t(\d+)$/.exec(p||'')||[])[1];if(!T||!p)return home;const c=[],x=M.el(p,o.i);
 let F;if(n){const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===n&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}else{const m=T[p]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 if(x&&!x.matches('.s0')){for(let e=x;e;e=e.parentElement&&e.parentElement.closest('section[id]'))c.push([M.ref(e).i,e===x?o:{d:4}])}
 for(const[k,q]of c){const f=F(k);if(f)return[f[0],{...q,p:f[0],i:f[1],r:1}]}
 const b=M.box(p),f=M.rows(M.MN()).filter(r=>r[0]===p).map(r=>F(r[1])).find(Boolean);return b&&f?[f[0],{p:f[0],i:f[1],d:4,h:1,r:1}]:home}
/* отвореното меню за търсене се отваря и в другото изложение, със същата дума */
function go(v){const[p,o]=other(),s=M.sps(1),a=o||s.sp?{...(o||{y:0}),...s}:null;LS.s('expo',v);const ok=a&&M.pass(p,a);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
const hd=()=>{const o=M.spot();return o.p?o:null};
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here||hd()){go(v);return}
 const a=id('tf')&&M.spot();set(v);M.again();if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
apply();
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply();M.again()}}});

/* ---- достъпност ---- */
const lab=(x,t)=>x&&x.setAttribute('aria-label',t);
/* чекмеджето със съдържанието е диалог: останалата страница не приема фокус, докато е отворено */
{const d=id('toc'),b=q1('.mb[data-toc]');if(d&&b){d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');const rest=[...d.parentNode.children].filter(x=>x!==d&&!x.classList.contains('dim'));let was=false,link=false;d.addEventListener('click',e=>{link=!!e.target.closest('a');if(link){/* полето за търсене приема фокус веднага */rest.forEach(x=>{x.inert=false});setTimeout(()=>{if(!d.hidden)rest.forEach(x=>{x.inert=true})})}},true);
 new MutationObserver(()=>{const o=!d.hidden;if(o===was)return;was=o;rest.forEach(x=>{x.inert=o});if(o)link=false;else if(!link)b.focus({preventScroll:true})}).observe(d,{attributes:true,attributeFilter:['hidden']})}}
/* първа спирка с Tab: направо към текста */
if(q1('main.card')&&!id('q')&&!id('tf')){const k=document.createElement('a');k.className='skip';k.href='#';k.dataset.out='';k.textContent=EN?'Skip to the text':'Към текста';k.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const t=$$('main').find(x=>x.offsetParent);t.tabIndex=-1;t.scrollIntoView();t.focus({preventScroll:true})});B.prepend(k)}
/* адрес, записан с кодове (%C3%A0), се показва с буквите си */
const urls=r=>$$('a[href^="http"]',r).forEach(a=>{if(!a.children.length&&/%[0-9a-f]{2}/i.test(a.textContent))try{a.textContent=decodeURI(a.textContent)}catch(_){}});
/* намалено движение: без плавно превъртане */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)for(const o of[window,Element.prototype]){const f=o.scrollBy;o.scrollBy=function(a,...r){return f.call(this,a&&a.behavior?{...a,behavior:'auto'}:a,...r)}}
/* печат: при “по точки” се печата целият текст на показаните лекции (теми) */
{let o=false;addEventListener('beforeprint',()=>{o=B.classList.contains('outline');B.classList.remove('outline')});addEventListener('afterprint',()=>{if(o)B.classList.add('outline')})}
/* широка таблица: сянка в края, докато има още, и превъртане с клавиатура */
function tabs(){$$('.tw').forEach(t=>{const w=t.scrollWidth>t.clientWidth+1;t.classList.toggle('ov',w);if(w){t.tabIndex=0;t.setAttribute('role','group');lab(t,EN?'Table; scrolls sideways':'Таблица; плъзга се настрани');t.onscroll=()=>t.classList.toggle('end',t.scrollLeft+t.clientWidth>t.scrollWidth-3);t.onscroll()}else['tabindex','role','aria-label'].forEach(k=>t.removeAttribute(k))})}
{const m=q1('main');if(m)urls(m);tabs()}addEventListener('resize',()=>{clearTimeout(tabs.t);tabs.t=setTimeout(tabs,250)});document.addEventListener('click',e=>{if(e.target.closest('[data-fs],[data-set],[data-all],main h2,main h3,main h4'))setTimeout(tabs,60)});
document.addEventListener('pn-text',e=>{urls(e.detail);tabs()});

/* ---- формули (допълнение към site.js) ---- */
if(M.IT){const IT=M.IT,S=IT.set.bind(IT);
 /* редове със скоба отдясно (… } ⇒ …) не се разделят: скобата трябва да ги обхваща; запетая между две равенства е граница между формули */
 const seq=r=>{if(r.some(x=>x.c===3&&!x.D&&('⟺⟹⟸⇔⇒'.includes(x.t||' ')||!x.t&&x.w>1.4)))return;const eq=(a,b)=>{for(let k=a;k<b;k++)if(r[k].c===3&&!r[k].D&&r[k].t==='=')return 1;return 0},Z=[0];r.forEach((x,i)=>{if(i&&r[i-1].c===6&&r[i-1].t===','&&!x.D)Z.push(i)});Z.push(r.length);for(let k=1;k<Z.length-1;k++){const x=r[Z[k]];if(x.sp>.2&&x.sp<.9&&eq(Z[k-1],Z[k])&&eq(Z[k],Z[k+1]))x.sp=.9}};
 IT.set=(k,v)=>{if(v&&v.rows){if(v.rows.some((r,n)=>n&&r[0]&&r[0].c===5)){v.rows=null;v.tb=1}else if(k.getAttribute('display')==='true')v.rows.forEach(seq)}return S(k,v)};
 /* препинателен знак в отбелязване (<ins>; тогава</ins>) остава на реда на формулата преди него */
 const punct=c=>{const o=IT.get(c);if(!o||!o.g||o.b||o.pz||c.closest('.eqs'))return;o.pz=1;let t=c;while(!t.nextSibling&&/^(INS|EM|STRONG|B|I)$/.test(t.parentElement.tagName))t=t.parentElement;t=t.nextSibling;if(!t||t.nodeType!==1||!/^(INS|SMALL)$/.test(t.tagName))return;
  const f=t.firstChild,m=f&&f.nodeType===3&&/^[,.;:!?)\]”’…]+/.exec(f.data);if(!m)return;f.data=f.data.slice(m[0].length);const s=t.cloneNode(false);s.textContent=m[0];o.b=s;const l=[...c.children].filter(x=>x.localName!=='mjx-assistive-mml').pop();if(!l)return;if(l.matches('.nb'))l.append(s);else{const w=document.createElement('span');w.className='nb';l.replaceWith(w);w.append(l,s)}};
 new MutationObserver(R=>{for(const r of R){const c=r.target;if(c.localName==='mjx-container')punct(c);
  else for(const n of r.addedNodes)if(n.className==='sld'){const m=q1('mjx-container',c),o=m&&IT.get(m),v=m&&q1('svg',m);if(o&&o.tb&&v){const k=.88*q1('.eqs',c).clientWidth/v.getBoundingClientRect().width;if(k>=.58){n.remove();m.style.fontSize='calc(var(--ms,1)*'+(k*99).toFixed(1)+'%)'}}}}}).observe(B,{childList:true,subtree:true})}
})();
