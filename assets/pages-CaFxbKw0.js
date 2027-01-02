const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./studio-B8mEodpc.js","./index-sDEPm1X9.js","./index-3ycCq-Q5.css","./czech-BkfcEef5.js","./review-ClsXAvqu.js","./data-Co-1ZFWq.js","./catalog-Bhv4E6gK.js","./live-CEUK6aZ4.js","./saved-DM2GiaZi.js","./catalog-CzTpFf0I.css","./repository-DsV53a_8.js","./links-CyhsRs5J.js","./links-klWj29Fl.css","./studio-CrH6NpaJ.css"])))=>i.map(i=>d[i]);
import{$ as v,i as w,e as A,d as Ac,n as fe,s as qn,a as Ha,m as Ma,b as Ct,c as ds,t as Tc,p as Cc,l as Nc,f as An,r as He,g as Ec,h as Mc,j as Ic,k as _c,o as Rc,q as x0,u as ho,v as k0,w as $0,x as qc,y as ha,z as Lc,A as zc,B as us,C as Zr,D as Oc,E as Bc,F as Dc,G as Fc,H as Hc,I as Pc,J as jc,K as Wc,L as Uc,M as Ai,_ as Gc,N as Qc,O as Yc}from"./index-sDEPm1X9.js";import{saveButton as at,changeSaved as Vc}from"./saved-DM2GiaZi.js";import{b as S0,e as ot,f as Ue,n as Ia,c as hs,a as Xc,i as A0,o as Kc}from"./data-Co-1ZFWq.js";import{t as lt,c as Ln,a as zn,b as sn,e as ps,d as Zc,s as ms,f as ga,g as fs,h as T0,i as $r,j as C0,k as Sr,l as _a,m as N0,r as vs,n as dn,o as tt,p as E0,q as gs,u as bs,v as Jc,w as M0,x as Ar,y as I0,z as ed,A as td,B as Pe,C as ys,D as sr,E as nd,F as ws,G as ad,H as rd,I as id,J as Tr,K as _0,L as Ra,M as sd,N as tn,O as R0,P as q0,Q as pa,R as or,S as mn,T as od,U as L0,V as z0,W as xs,X as ba,Y as ld}from"./catalog-Bhv4E6gK.js";import{t as Un,v as O0,r as ya,f as ks,a as B0,b as po,i as cd,s as dd,c as D0,d as Ti,e as ud,p as Jr}from"./review-ClsXAvqu.js";import{d as wa,n as hd,f as F0,t as H0,a as Zt,r as ei,b as mo,c as Kn,e as pd}from"./live-CEUK6aZ4.js";import"./links-CyhsRs5J.js";const md={"orchard-sale":[0],"gallery-gifts":[1],"award-limit":[0],"wage-bargain":[0]},Ze=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," "),fd=t=>(t>0?"+":"")+Ze(t),yt=(t,e)=>{const n=v("#"+t);n.textContent!==e&&(n.textContent=e)};function Ci(t,e){if(e.length!==t.axes.length)return;let n=0;for(const[a,r]of t.axes.entries()){const i=r.indexOf(e[a]);if(i<0)return;n=n*r.length+i}return t.rows[n]}function vd(t){const e=Ln[t];return`<div class="investigation-totals" aria-live="polite">
    <div><span>${e.results[2]}</span><strong id="case-difference" translate="no"></strong></div>
    <div><span>${e.results[3]}</span><strong id="case-extra" translate="no"></strong></div>
    </div>
    <div class="investigation-key">${e.results.slice(0,2).map((n,a)=>`<span>${n} <b id="case-value-${a}" translate="no"></b></span>`).join("")}</div>
    <svg id="case-plot" viewBox="0 0 540 192" aria-hidden="true" translate="no"></svg>
    <label class="investigation-axis"><span>Plot against</span><select id="case-axis">${e.labels.map((n,a)=>`<option value="${a}">${n}</option>`).join("")}</select></label>`}function gd(t,e,n){const a=t.axes[n],r=a.map(S=>{const C=e.slice();return C[n]=S,Ci(t,C)}),i=r.flatMap(S=>S.slice(0,2)),s=Math.min(0,...i),l=Math.max(0,...i),c=Math.max(1,Math.ceil((l-s)/4)),h=Math.floor(s/c)*c,m=Math.max(h+c,Math.ceil(l/c)*c),f=S=>45+469*S/(a.length-1),b=S=>158-145*(S-h)/(m-h),g=a.indexOf(e[n]),k=Array.from({length:1+(m-h)/c},(S,C)=>h+C*c),T=new Set(Array.from({length:5},(S,C)=>Math.round(C*(a.length-1)/4)));v("#case-plot").innerHTML=`<g fill="currentColor">
    ${k.map(S=>`<path d="M45 ${b(S)}h469" stroke="${S===0?"#b9af97":"var(--line)"}"/><text x="37" y="${b(S)+4}" text-anchor="end">${Ze(S)}</text>`).join("")}
    ${[...T].map(S=>`<text x="${f(S)}" y="181" text-anchor="middle">${Ze(a[S])}</text>`).join("")}</g>
    <path d="M${f(g)} 6V159" stroke="currentColor" stroke-dasharray="3 4"/>
    ${[1,0].map(S=>`<polyline fill="none" stroke="${S?"var(--ink)":"#b37a0c"}" stroke-width="${S?3:2.6}" points="${r.map((C,N)=>`${f(N)},${b(C[S])}`).join(" ")}"/>
      <circle cx="${f(g)}" cy="${b(r[g][S])}" r="${S?6:4.5}" stroke="var(--white)" fill="${S?"var(--ink)":"#b37a0c"}"/>`).join("")}`}function bd(t){const{results:e}=Ln[t];return t==="reading-rights"?`<div class="rank-count"><span>Compatible rankings</span><strong id="case-count"></strong></div>
  <svg class="case-cycle" viewBox="0 0 360 176" aria-hidden="true">
    <defs><marker id="case-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#aa7214"/></marker></defs>
    <path class="cycle-edge" d="M145 48 94 118"/><path class="cycle-edge" d="M266 118 215 48"/><path class="cycle-edge" d="M116 142H244"/>
    ${["Nobody","Ada","Ben"].map((n,a)=>`<g transform="translate(${[180,65,295][a]} ${[26,142,142][a]})"><rect x="-47" y="-22" width="94" height="44" rx="22"/><text y="6" text-anchor="middle">${n}</text></g>`).join("")}
  </svg>
  <div class="rank-title">Best to worst</div>
  <div id="case-orders" aria-live="polite"></div>`:`<h2>In this example</h2><dl class="logic-findings" aria-live="polite">${e.map((n,a)=>`<div><dt>${n}</dt><dd id="case-rule-${a}"></dd></div>`).join("")}</dl>`}const yd=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function wd(t,e,n){return t==="reading-rights"?(yt("case-count",Ze(n[0])+" / 6"),document.querySelectorAll(".cycle-edge").forEach((a,r)=>a.classList.toggle("on",!!e[r])),v("#case-orders").innerHTML=yd.map((a,r)=>n[r+1]?`<div>${a.map(i=>`<span>${Ln[t].results[i]}</span>`).join(" › ")}</div>`:"").join("")||"<span>No consistent ranking</span>",Math.min(2,n[0])):(n.forEach((a,r)=>{const i=v("#case-rule-"+r);i.classList.toggle("yes",!!a),i.innerHTML=w(a?"Check":"Minus",15)+`<span>${a?"Applies":"Does not apply"}</span>`}),t==="invited-route"?n[2]?2:n[1]?1:0:t==="repair-invoice"?n[1]?2:n[2]?1:0:n[1]?2:n[3]?1:0)}function xd(t,e=""){const{id:n,note:a,article:r,proof:i}=t,s=lt.investigations[n],l=Ln[n],c=s.axes.every(E=>E.length===2),h=S0.find(E=>E.id===a),m=ot.find(E=>E.notes.includes(a)&&E.notes[0]===a),f=e.match(/^(-?\d{1,3})-(-?\d{1,3})-(-?\d{1,3})(?:-(-?\d{1,3}))?$/)?.slice(1).filter(E=>E!=null).map(Number),b=f&&Ci(s,f)?f:l.presets[0][1];v("#main").innerHTML=`<div class="page wrap lab investigation">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${h.topic} ${at(n)}</div>
    <h1>${l.title}</h1>
    <p class="lab-intro">${l.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">
        ${c?bd(n):vd(n)}
        <p id="case-verdict" role="status"></p>
      </section>
      <section class="lab-inputs">
        <h2>Change assumptions</h2>
        <div class="lab-cases">${l.presets.map(([E],B)=>`<button data-example="${B}">${E}</button>`).join("")}</div>
        ${l.labels.map((E,B)=>{const P=s.axes[B];return c?`<label class="case-toggle"><span>${E}</span><input type="checkbox" id="case-${B}"></label>`:`<label for="case-${B}"><span>${E}</span><output for="case-${B}" id="case-n-${B}" translate="no"></output></label>
             <input id="case-${B}" type="range" min="${P[0]}" step="${P[1]-P[0]}" max="${P[P.length-1]}">`}).join("")}
        <div class="case-share"><span>${c?"Stated assumptions":"Hypothetical figures"}</span>
        <button id="case-copy">${w("Link",14)} <span>Copy scenario</span></button></div>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${l.method}</p>
        ${c?"":'<div id="case-equation" translate="no"></div>'}
        <h3>What remains open</h3><p>${l.limit}</p>
      </details>
      <button data-theorem-id="${i}">${w("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">
      <a href="#note/${a}">The original question ${w("ArrowRight",15)}</a>
      <a href="#read/${r}">Read the analysis ${w("ArrowRight",15)}</a>
      ${m?`<a href="#archive/${A(m.id)}">Evidence behind the article ${w("ArrowRight",15)}</a>`:""}
    </nav>
  </div>`;const g=l.labels.map((E,B)=>v("#case-"+B)),k=document.querySelectorAll(".investigation [data-example]"),T=v("#case-copy span"),S=()=>g.map(E=>c?Number(E.checked):E.valueAsNumber),C=()=>Number(v("#case-axis").value);function N(){const E=S(),B=Ci(s,E);if(k.forEach((Y,W)=>Y.setAttribute("aria-pressed",String(l.presets[W][1].every((j,ge)=>j===E[ge])))),T.textContent="Copy scenario",c){yt("case-verdict",l.explain[wd(n,E,B)]);return}g.forEach((Y,W)=>{const[j,ge]=[Number(Y.min),Number(Y.max)],ce=Ze(E[W])+(md[n]?.includes(W)?"%":"");Y.style.setProperty("--pos",(E[W]-j)*100/(ge-j)+"%"),Y.setAttribute("aria-valuetext",ce),yt("case-n-"+W,ce)});const[P,M,R]=B,D=P-M;yt("case-value-0",Ze(P)),yt("case-value-1",Ze(M)),yt("case-difference",fd(D)),yt("case-extra",Ze(R)),yt("case-verdict",l.explain[1+Math.sign(D)]),yt("case-equation",`${Ze(P)} − ${M<0?"("+Ze(M)+")":Ze(M)} = ${Ze(D)}`),gd(s,E,C())}function O(E){g.forEach((B,P)=>{c?B.checked=!!E[P]:B.valueAsNumber=E[P]}),N()}if(g.forEach(E=>E.oninput=N),k.forEach((E,B)=>E.onclick=()=>O(l.presets[B][1])),!c){v("#case-axis").onchange=N;const E=document.querySelector("#case-plot");E.onclick=B=>{const P=E.getBoundingClientRect(),M=((B.clientX-P.left)*540/P.width-45)/469,R=C(),D=s.axes[R];g[R].valueAsNumber=D[Math.round(Math.max(0,Math.min(1,M))*(D.length-1))],N()}}v("#case-copy").onclick=async()=>{const E=new URL(location.href);E.hash="simulator/"+n+"/"+S().join("-");try{await navigator.clipboard.writeText(E.href),T.textContent="Copied"}catch{window.prompt(T.textContent||"",E.href)}},O(b)}const P0=Ac,xa={book:["Book","Kniha"],paper:["Paper","Odborný článek"],study:["Study","Studie"],document:["Document","Dokument"]},Cr=t=>"#collection/"+t.id,kd=sn.map(t=>{const e=t.notes.flatMap(a=>[a,P0[a],Ue(a)?.title]),n=[t.author,t.publisher,Un.get(t.id)?.doi,t.year,t.lang,t.lang==="cs"?"česky české Czech čeština":"anglicky English angličtina",...xa[t.kind],zn(t)?.title,t.alternate?.title,...e].join(" ");return{title:t.title,url:Cr(t),kind:xa[t.kind][0],tags:n,body:t.en+" "+t.cs}}),$d=sn.map((t,e)=>{const{title:n,tags:a,body:r}=kd[e];return{w:t,title:fe(n),author:fe(t.author),other:fe(a+" "+r)}});function Sd({q:t,kind:e="",lang:n="",open:a=!1}){const r=[...new Set(fe(t||"").split(" ").filter(Boolean))],i=[];for(const{w:s,title:l,author:c,other:h}of $d){if(e&&e!==s.kind||a&&s.access==="record"&&!Un.has(s.id)||(n==="both"?!zn(s)&&!s.alternate:n&&n!==s.lang&&!(s.alternate&&!zn(s))))continue;let m=0;const f=(b,g)=>g.length>2?b.includes(g):(" "+b+" ").includes(" "+g+" ");for(const b of r){const g=f(l,b)?8:f(c,b)?6:f(h,b)?1:0;if(!g){m=-1;break}m+=g}m>=0&&i.push({w:s,score:m})}return i.sort((s,l)=>l.score-s.score).map(s=>s.w)}const ra=w("ArrowRight",17),j0=w("ArrowLeft",16),Ad=w("ArrowUpRight",17),$s={book:"BookOpen",paper:"ScrollText",study:"ChartNoAxesColumn",document:"Landmark"},Td=Object.keys($s),Cd={book:"Books",paper:"Papers",study:"Studies",document:"Documents"},lr=()=>({q:"",kind:"",lang:"",open:!1});let Ce=lr();const Ss=()=>document.documentElement.lang==="cs"?"cs":"en";function ma(t,e){const n=a=>A(a).replaceAll('"',"&quot;");return`<span translate="no" data-library-en="${n(t)}" data-library-cs="${n(e)}">${A(Ss()==="cs"?e:t)}</span>`}window.addEventListener("praxeum-language",()=>{const t=Ss()==="cs"?"libraryCs":"libraryEn";document.querySelectorAll("[data-library-en]").forEach(e=>{e.textContent=e.dataset[t]})});const cr=t=>t==="en"?"English":"Czech",Nd=t=>{const e=Un.get(t.id)?.format??t.access;return e==="pdf"?"PDF":e==="text"?"Full text":"Record"},Ni=t=>`<a href="${Cr(t)}"><span translate="no" lang="${t.lang}">${A(t.title)}</span>${ra}</a>`,Pa=(t,e)=>`<a class="source-action" href="${A(t.url)}" target="_blank" rel="noopener noreferrer">${t.access==="record"?"View record":t.access==="pdf"?"Open PDF":"Read source"} · ${cr(e)} ${Ad}</a>`;function Ed(t){const e=Zc.get(t);return e?.length?`<section class="source-links"><h3>From the library</h3><div class="node-links">${e.slice(0,3).map(Ni).join("")}</div>
    ${e.length>3?`<details><summary>${ma(e.length-3+" more sources","Další zdroje · "+(e.length-3))}</summary><div class="node-links">${e.slice(3).map(Ni).join("")}</div></details>`:""}</section>`:""}function Md(){v("#main").innerHTML=`<div class="wrap collection">
    <nav class="work-navigation"><a href="#library">${j0} Library</a></nav>
    <div class="collection-heading"><h1>Books &amp; <em>sources</em></h1>
    <p>Explore original works, research and historical documents. Each guide connects a source to questions in the Brain.</p></div>
    <div class="collection-grid"><aside><nav class="format-list" aria-label="Format">
    <button data-format="">${w("LibraryBig",19)} All formats <small>${sn.length}</small></button>
    ${Td.map(i=>`<button data-format="${i}">${w($s[i],19)} ${Cd[i]} <small>${sn.filter(s=>s.kind===i).length}</small></button>`).join("")}
    </nav>
    <label class="text-only"><input type="checkbox" id="open-only"> Full text available</label>
    <details class="collection-help"><summary>About the catalog</summary>
     <p>Each guide is available in English and Czech. Use the language filter to choose the source itself. The same work can have separate entries for different editions.</p>
     <p>Texts open at the publisher or archive. A record may require a subscription. Some research guides draw on published abstracts. A link can support, qualify or challenge the argument.</p>
    </details></aside>
    <section>
      <div class="work-filters"><label>${w("Search",19)}<input type="search" id="query" autocomplete="off" placeholder="Search titles, authors or ideas…" aria-label="Search sources"></label>
      <select id="work-language" aria-label="Source language"><option value="">All languages</option><option value="cs">Czech texts</option><option value="en">English texts</option><option value="both">In both languages</option></select></div>
      <div class="work-count"><span id="work-count" role="status"></span><button id="reset-works">Reset ${w("X",14)}</button></div>
      <div id="work-list"></div>
    </section>
   </div></div>`;const t=v("#query"),e=v("#work-language"),n=v("#open-only"),a=document.querySelectorAll("[data-format]");function r(){const i=Sd(Ce);a.forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.format===Ce.kind))),v("#work-count").innerHTML=ma(i.length+" "+(i.length===1?"edition":"editions"),"Počet vydání · "+i.length),v("#reset-works").hidden=!(Ce.q||Ce.kind||Ce.lang||Ce.open),v("#work-list").innerHTML=i.map(s=>`<div class="work-row">
      <a href="${Cr(s)}">
       <div><small>${xa[s.kind][0]} <i>·</i> ${cr(s.lang)} <i>·</i> ${Nd(s)}${zn(s)||s.alternate?`<b translate="no">${w("Languages",15)} EN / CS</b>`:""}</small>
       <strong translate="no" lang="${s.lang}">${A(s.title)}</strong><span translate="no">${A(s.author)} · ${A(s.year)}</span></div></a>
       ${at("collection/"+s.id)}</div>`).join("")||'<p class="works-empty">No matching sources. Try clearing a filter.</p>'}t.value=Ce.q,n.checked=Ce.open,e.value=Ce.lang,t.oninput=()=>{Ce.q=t.value,r()},e.onchange=()=>{Ce.lang=e.value,r()},n.onchange=()=>{Ce.open=n.checked,r()},a.forEach(i=>i.onclick=()=>{Ce.kind=i.dataset.format,r()}),v("#reset-works").onclick=()=>{Ce=lr(),t.value=e.value="",n.checked=!1,r(),t.focus()},r()}function Id(t){const e=Un.get(t.id),n=zn(t),a=n||t.alternate,r=t.lang==="cs"?"en":"cs",i=t.notes.map(c=>`<a href="#note/${c}">${ma(Ue(c).title,P0[c])}${ra}</a>`).join(""),s=Ss(),l=sn.filter(c=>c!==t&&c!==n&&c.notes.some(h=>t.notes.includes(h))).sort((c,h)=>+(h.lang===s)-+(c.lang===s)).slice(0,4);v("#main").innerHTML=`<div class="wrap collection work-detail">
   <nav class="work-navigation"><a href="#collection">${j0} All sources</a></nav>
   <div class="edition-grid">
   <article><div class="work-meta">${w($s[t.kind],18)} ${ma(`${xa[t.kind][0]} · ${cr(t.lang)} · ${t.year}`,`${xa[t.kind][1]} · ${t.lang==="en"?"anglicky":"česky"} · ${t.year}`)} ${at("collection/"+t.id)}</div>
   <h1 translate="no" lang="${t.lang}">${A(t.title)}</h1>
   <p class="writer" translate="no">${A(t.author)}</p>
   <p class="edition" translate="no">${A(t.publisher)}</p>
   ${e&&e.url!==t.url?Pa({...t,url:e.url,access:e.format},t.lang):Pa(t,t.lang)}
   ${e?`<p class="source-note"><span>${O0[e.version]}</span> · <span>${A(e.locator[0])}</span></p>
   <a class="sections-link" href="#claims/review/${e.id}">${A(e.heading[0])} ${ra}</a>`:""}
   <h2>Reading guide</h2>
   <p class="annotation">${ma(t.en,t.cs)}</p>
   ${t.id==="cz-urza-anarchokapitalismus"||t.id==="en-rothbard-az"?`<a class="sections-link" href="#books/${t.id==="en-rothbard-az"?"RPref":"U17"}">${w("BookOpen",17)} Explore individual sections ${ra}</a>`:""}
   ${a?`<section class="other-edition"><h2>Also available in ${cr(r)}</h2>
    <strong translate="no" lang="${r}">${A(a.title)}</strong><p translate="no">${A(a.publisher)}${n?" · "+A(n.year):""}</p>
    <div>${Pa(a,r)}${n?`<a href="${Cr(n)}">Edition details ${ra}</a>`:""}</div></section>`:""}
    ${e&&e.url!==t.url?Pa(t,t.lang):""}
    <p class="source-note">${t.access==="record"?"This link opens a catalog record or abstract. The full text may require a subscription.":"The text opens on the publisher’s or archive’s site."}</p>
   </article>
   <aside><h2>In the Brain</h2><div class="edition-questions">${i}</div>
    ${l.length?`<h2>Related reading</h2><div class="other-works">${l.map(Ni).join("")}</div>`:""}
   </aside></div></div>`}function As(t,e){if(t==="find"&&e){try{Ce={...lr(),q:decodeURIComponent(e)}}catch{Ce=lr()}history.replaceState(history.state,"","#collection")}const n=t&&ps.get(t);n?Id(n):Md()}const zt=w("ArrowRight",16),Ei=w("ArrowLeft",16),Ts=t=>t.startsWith("R")?"Rothbard":"Urza",ka=t=>"#studies/"+t,W0=t=>`<span class="engraved-seal" aria-hidden="true"><span class="seal-print">${dn(t)}</span></span>`,ti=["U75","R170","R6","R10","R58","R278","U202","R139","R219","R111","U185","R64"],fo=t=>ti.includes(t)?ti.indexOf(t):ti.length,U0=[..._a].sort((t,e)=>fo(t[0])-fo(e[0])),_d=_a.filter(t=>t[7]).length,Rd=_a.map(t=>{const[e,n,a,r,i,s,l,c]=t,h=ga.get(e),m=l.map(vs);return{id:e,title:n,url:ka(e),kind:"Study",tags:[h.title,h.original,Ts(e),fs.get(e).title,c,...m.map(f=>f.author+" "+f.title)].join(" "),body:[a,r,i,s].join(" ")}}),qd=new Map(Rd.map(t=>[t.id,fe([t.id,t.title,t.tags,t.body].join(" "))]));let gn=-1,bn="",ia="",sa=!1;const Mi=([t,e])=>`<a href="${ka(t)}"><span>${A(e)}</span>${zt}</a>`;function Ld(t){const e=T0.get(t);return e?`<section class="study-follow"><h3>In depth</h3><div class="node-links">${e.slice(0,3).map(Mi).join("")}</div>
    ${e.length>3?`<details><summary>${e.length-3} more studies</summary><div class="node-links">${e.slice(3).map(Mi).join("")}</div></details>`:""}</section>`:""}function G0(){const t=fe(ia).split(" ").filter(Boolean);return U0.filter(([e,n,,,,,,a])=>(gn<0||fs.get(e)===N0[gn])&&(!bn||e.startsWith(bn))&&(!sa||a)&&t.every(r=>qd.get(e).includes(r)||fe(qn(n)).includes(r)))}function zd(){v("#main").innerHTML=`<div class="wrap cortex study-index">
  <a href="#brain/questions" class="up-link">${Ei} All questions</a>
  <div class="folio-heading"><h1 data-cs="Rozbory">Argument <em>studies</em></h1>
   <p>Start with a claim from either book. Examine the strongest challenge, check the evidence and see which conclusions follow.</p></div>
  <div class="study-grid">
  <aside>
    <div class="critique-topics" role="group" aria-label="Select a subject">
    <button data-field="-1"><span class="collection-all">${w("LibraryBig",20)}</span> All subjects <small>${_a.length}</small></button>
    ${N0.map((i,s)=>`<button data-field="${s}">${W0(i.art)}${A(i.title)}<small>${i.items.length}</small></button>`).join("")}
    </div>
    <label class="study-toggle"><input type="checkbox" id="proofs-only">With a Lean proof <span>${_d}</span></label>
    <details class="study-method"><summary>Scope and sources</summary><p>These studies expand the 137 partial and 140 previously missing sections in the original book audit. Each presents an editorial argument, an objection and a way to test or qualify the reply.</p>
    <p>Source notes distinguish journal articles, theory, historical cases, surveys and primary documents. Some summarize published abstracts. A Lean proof checks a stated model. Its premises and the ethical conclusions still require argument.</p><a href="#books">Open the book index ${zt}</a></details>
  </aside>
  <section>
    <div class="critique-controls">
    <label>${w("Search",18)}<input autocomplete="off" type="search" id="query" placeholder="Search by topic, author or study…" aria-label="Search studies"></label>
    <div class="brain-picker"><select id="book-filter" aria-label="Source book"><option value="">Both books</option><option value="U">Urza</option><option value="R">Rothbard</option></select>${w("ChevronDown",15)}</div>
    </div>
    <div class="study-count"><span id="study-count" role="status"></span><button id="reset-studies">Clear filters ${w("X",14)}</button></div>
    <div id="study-list"></div>
  </section>
  </div></div>`;const t=v("#query"),e=v("#book-filter"),n=v("#proofs-only"),a=document.querySelectorAll("[data-field]");function r(){const i=G0();v("#study-count").textContent=i.length+" "+(i.length===1?"study":"studies"),v("#reset-studies").hidden=!(gn!==-1||bn||ia||sa),a.forEach(s=>s.setAttribute("aria-pressed",String(Number(s.dataset.field)===gn))),v("#study-list").innerHTML=i.map(([s,l,,,,,c,h])=>{const m=ga.get(s);return`<a class="study-result" href="${ka(s)}"><div><small>${Ts(s)} · ${A(m.title)} <span>· ${c.length} ${c.length===1?"source":"sources"}</span>${h?`<b>${w("ShieldCheck",14)} Lean</b>`:""}</small>
        <strong>${A(l)}</strong></div>${zt}</a>`}).join("")||'<p class="critique-empty">No studies match. Try a shorter search or clear the filters.</p>'}t.value=ia,e.value=bn,n.checked=sa,a.forEach(i=>i.onclick=()=>{gn=Number(i.dataset.field),r()}),t.oninput=()=>{ia=t.value,r()},e.onchange=()=>{bn=e.value,r()},n.onchange=()=>{sa=n.checked,r()},v("#reset-studies").onclick=()=>{gn=-1,e.value=t.value=ia=bn="",sa=n.checked=!1,r(),t.focus()},r()}function Od(t,e){const n=vs(t);return`<details class="study-source" ${e===0?"open":""}>
    <summary><span><small>${A(n.kind)} · ${A(n.year)}</small>${A(n.title)}</span>${w("ChevronDown",16)}</summary>
    <div><p class="source-byline">${A(n.author)}</p>
    <p>${A(n.finding)}</p><p><strong>Limit</strong> ${A(n.limit)}</p>
    <p class="source-locator">${A(n.locator)}</p>
    <div><a href="${A(n.url)}" target="_blank" rel="noopener noreferrer">Open source ${w("ArrowUpRight",15)}</a>
      ${n.archive?`<a href="#archive/${n.archive}">Evidence record ${zt}</a>`:""}</div></div>
  </details>`}function Bd(t){const[e,n,a,r,i,s,l,c]=t,h=ga.get(e),m=fs.get(e),f=Ue(h.question),b=G0(),g=b.includes(t)?b:U0,k=g.indexOf(t),T=[...new Set([...T0.get(h.question)??[],...l.flatMap(C=>$r.get(C)??[])])].filter(C=>C!==t).slice(0,4);v("#main").innerHTML=`<div class="cortex wrap study-page">
   <nav class="study-nav" aria-label="Study navigation"><a href="#studies">${Ei} All studies</a>
     <div><button id="share-study" aria-label="Copy study link" title="Copy study link">${w("Link",17)}</button>${at("studies/"+e)}</div></nav>
   <div class="study-columns">
    <article>
      <a class="study-origin" href="#books/${e}">${w("BookOpen",16)} <span>${Ts(e)} · ${A(h.title)} · ${h.locator}</span> ${w("ArrowUpRight",14)}</a>
      <h1>${A(n)}</h1>
      <a class="reading-link" href="#read/study-${e.toLowerCase()}">${w("BookOpen",16)} Read as article</a>
      <p class="study-intro">${A(a)}</p>
      <section class="study-challenge"><h2>The strongest objection</h2><p>${A(r)}</p></section>
      <section><h2>The reply</h2><p>${A(i)}</p></section>
      <section><h2>How to test it</h2><p>${A(s)}</p></section>
      ${c?`<section class="study-proof"><h2>Worked example</h2><p class="study-example">${A(C0[c])}</p><button data-theorem-id="${c}">${w("ShieldCheck",19)} Inspect the Lean proof ${zt}</button><code>${c}</code><p>Lean verifies the stated model. The example illustrates how to apply it.</p></section>`:""}
      <section class="study-sources"><h2>Sources and limits <small>${l.length}</small></h2>
        ${l.map(Od).join("")}
      </section>
    </article>
    <aside>
      <div class="study-passage">
        ${W0(m.art)}<h2>${Sr(e)}</h2>
        <span>${A(h.original||h.title)}</span>
        <p>${A(h.argument)}</p>
        <a href="#books/${e}">${h.references?"Original works and pages":"Book entry"} ${zt}</a>
      </div>
      <h3>In the Brain</h3><div class="node-links"><a href="#note/${f.id}">${A(f.title)} ${zt}</a></div>
      ${T.length?`<h3>Related studies</h3><div class="node-links">${T.map(Mi).join("")}</div>`:""}
    </aside>
   </div>
   <nav class="study-step" aria-label="Other studies">${k>0?`<a href="${ka(g[k-1][0])}">${Ei} Previous</a>`:"<span></span>"}
    <span>${k+1} of ${g.length}</span>
    ${k+1<g.length?`<a href="${ka(g[k+1][0])}">Next ${zt}</a>`:"<span></span>"}</nav>
   </div>`;const S=v("#share-study");S.onclick=async()=>{try{await navigator.clipboard.writeText(location.href),S.innerHTML=w("Check",16)+" Copied"}catch{window.prompt("Copy study link",location.href)}}}function Cs(t){const e=t&&ms.get(t);e?Bd(e):zd()}const Ne=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," ");function Ee(t,e){const n=v("#"+t);n.textContent!==e&&(n.textContent=e)}const Dd={title:"Should the workshop expand?",intro:"A small workshop can earn a sure 4,000 Kč or expand. Set its profit in each demand scenario and see when three ways of deciding disagree.",controlsTitle:"Your forecast",steps:["Expected profit after expansion","Perfect forecast minus best fixed decision"],cases:[["Cautious",[1,10,20]],["Optimistic",[1,10,60]],["Break-even",[2,6,50]]],controls:[["Weak demand",0,4,1,"Kč"],["Strong demand",5,14,1,"Kč"],["Chance of strong demand",0,100,5,"%"]],figure:`<div class="decision-totals" aria-live="polite">
      <div><span>Expected profit after expansion</span><strong id="exp-profit"></strong></div>
      <div><span>Value of a perfect forecast</span><strong id="exp-info"></strong></div>
    </div>
    <div class="decision-key"><span>Expand</span><span>Stay small</span></div>
    <svg id="decision-plot" viewBox="0 0 510 192" aria-hidden="true" translate="no"></svg>
    <div class="decision-caption">Chance of strong demand</div>
    <div class="decision-rules" aria-live="polite">
      <div><span>Expected profit</span><strong id="exp-rule"></strong></div>
      <div><span>Maximin profit</span><strong id="exp-floor"></strong></div>
      <div><span>Minimax regret</span><strong id="exp-regret"></strong></div>
    </div>`,draw([t,e,n]){const a=lt.ambiguity[t][e-5],[r,i,s,l]=a[n/5],c=(b,g)=>b>g?"Expand":b<g?"Stay small":"Tie";Ee("exp-profit",Ne(r*10)+" Kč"),Ee("exp-info",Ne(i*10)+" Kč"),Ee("dec-first",`${100-n}% × ${Ne(t*1e3)} + ${n}% × ${Ne(e*1e3)} = ${Ne(r*10)} Kč`);const h=(100-n)*4+n*e;Ee("dec-second",`${Ne(h*10)} − ${Ne(Math.max(400,r)*10)} = ${Ne(i*10)} Kč`),Ee("exp-rule",c(r,400)),Ee("exp-floor",c(t,4)),Ee("exp-regret",c(s,l)),Ee("max-regret",Ne(l*1e3)+" / "+Ne(s*1e3)+" Kč");const m=b=>51+4.4*b,f=b=>157-b/10;v("#decision-plot").innerHTML=`<g fill="currentColor">
      ${[0,400,800,1200,1400].map(b=>`<path d="M51 ${f(b)}h440" stroke="var(--line)"/><text x="43" y="${f(b)+4}" text-anchor="end">${Ne(b*10)}</text>`).join("")}
      ${[0,25,50,75,100].map(b=>`<text x="${m(b)}" y="179" text-anchor="middle">${b}%</text>`).join("")}</g>
      <path d="M${m(n)} 10V157" stroke="currentColor" stroke-dasharray="3 4"/>
      <path d="M51 ${f(400)}h440" stroke="var(--ink)" stroke-width="2"/>
      <polyline stroke="#ad7916" fill="none" stroke-width="2.6" points="${a.map(([b],g)=>`${m(g*5)},${f(b)}`).join(" ")}"/>
      <circle cx="${m(n)}" cy="${f(400)}" r="6" fill="var(--ink)"/>
      <circle cx="${m(n)}" cy="${f(r)}" r="4.5" stroke="var(--white)" fill="#ad7916"/>`},notes:["These are hypothetical profits in Kč. Expected profit weights each outcome by your stated chance. It assumes a risk-neutral owner. The graph varies that chance while holding both payoffs fixed.","The second rule chooses the higher guaranteed profit. The third minimizes the largest missed gain relative to the better decision in each state. Both rules retain both scenarios even at a forecast of 0% or 100%. Only pure choices are allowed.","A perfect forecast lets you expand only in strong demand. Its value is the most a risk-neutral owner would pay before learning the outcome. The calculation cannot supply a probability, measure the value of basic science or choose your decision rule."],proof:"Ambiguity.weighted_tradeoff",extraProofs:[["Ambiguity.minimax_choice","Compare regrets"],["Ambiguity.fee_limit","Maximum forecast fee"],["Ambiguity.disagreement","When rules disagree"]],reading:[["read/robust-choice","Choosing under uncertainty"],["note/uncertainty","One-off events"],["read/science-funding","Funding discovery"]]};function Fd(){return`<svg class="districts" viewBox="0 0 539 46" aria-hidden="true">
    ${Array.from({length:12},(t,e)=>`<g transform="translate(${e*45} 0)" stroke="currentColor" fill="currentColor">
      <path d="M2 41h40M4 38h36M5 18h34L22 6Z" stroke-width="1.7"/>
      <path d="M9 35V21m9 14V21m8 14V21m9 14V21" stroke-width="5"/>
      <path d="M13 16 22 10 31 16Z" stroke="var(--white)" stroke-width=".8" fill="none"/>
    </g>`).join("")}
  </svg>`}const Hd={title:"Who pays when a region leaves?",intro:"Twelve equally populated districts share assets worth 120 million Kč and debt of 72 million Kč. Can each side keep the same net wealth per person?",controlsTitle:"Departing region",steps:["Transfer from the departing region in millions of Kč. A negative result reverses the payment.","Cash needed beyond the limit, in millions of Kč"],cases:[["Asset rich",[4,60,24]],["Proportional",[4,40,24]],["Debt heavy",[4,20,36]]],controls:[["Districts leaving",1,11,1," / 12"],["Assets assigned",0,120,10,""],["Debt assigned",0,72,6,""]],figure:`<div class="decision-totals" aria-live="polite">
      <div><span id="pay-direction"></span><strong id="pay-amount"></strong></div>
      <div><span>Cash shortfall</span><strong id="pay-short"></strong></div>
    </div>
    <div class="decision-key"><span>Departing</span><span>Remaining</span></div>
    ${Fd()}
    <div class="share"><span>Assets</span><div><i id="share-assets"></i></div></div>
    <div class="share"><span>Debt</span><div><i id="share-debt"></i></div></div>
    <table class="decision-ledger">
      <thead><tr><th>Millions of Kč</th><th scope="col">Departing</th><th scope="col">Remaining</th></tr></thead>
      <tbody>${["Opening net assets","Required change","Target net assets"].map((t,e)=>`<tr><th scope="row">${t}</th><td id="net-${e}-a"></td><td id="net-${e}-b"></td></tr>`).join("")}</tbody>
    </table>
    <p id="pay-status" role="status"></p>`,draw([t,e,n]){const[a,r,i,s,l]=lt.division[t-1][e/10][n/6],c=Math.max(0,Math.abs(i)-12);Ee("pay-direction",i>0?"Departing region pays":i<0?"Remaining region pays":"No payment required"),Ee("pay-amount",Ne(Math.abs(i))),Ee("pay-short",Ne(c)),Ee("dec-first",`${e} − ${n} − (4 × ${t}) = ${Ne(i)}`),Ee("dec-second",`max(0, ${Math.abs(i)} − 12) = ${c}`),Ee("pay-status",c?"The payer needs more cash or a different division of assets.":"The payment fits the cash limit."),document.querySelectorAll(".districts g").forEach((h,m)=>h.classList.toggle("leaving",m<t)),v("#share-assets").style.width=100*e/120+"%",v("#share-debt").style.width=100*n/72+"%",[[a,r],[-i,i],[s,l]].forEach((h,m)=>h.forEach((f,b)=>Ee(`net-${m}-${b?"b":"a"}`,(m===1&&f>0?"+":"")+Ne(f))))},notes:["All values are in millions of Kč. Each district gets a target of four, its share of total net assets. Take the assets assigned to the departing region, subtract its debt, then subtract its target. A positive remainder goes to the remaining region. A negative one reverses the payment.","Each side can pay at most 12 in cash. This is a separate liquidity constraint. The last row shows the target even if the transfer cannot be made. A different asset split may remove the need for cash.","This hypothetical settlement assumes agreed valuations, transferable claims and no transaction costs. It leaves creditor consent, restitution, minority rights and the justice of equal shares open. It does not reconstruct the Czech and Slovak settlement."],proof:"Division.unique_payment",extraProofs:[["Division.cash_constraint","Cash constraint"],["Division.swap_sides","Reverse the split"],["Division.conservation","Conservation of net assets"]],reading:[["read/dividing-assets","The Czechoslovak split"],["note/secession","Secession and dissent"],["read/orderly-exit","Transition and restitution"]]};function Pd(t,e=""){const n=t==="uncertain-choice",a=n?Dd:Hd;v("#main").innerHTML=`<div class="page wrap lab decision">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${n?"Economics":"Law"} ${at(t)}</div>
    <h1>${a.title}</h1>
    <p class="lab-intro">${a.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">${a.figure}</section>
      <section class="lab-inputs">
        <h2>${a.controlsTitle}</h2>
        <div class="lab-cases">${a.cases.map(([b],g)=>`<button data-decision-case="${g}">${b}</button>`).join("")}</div>
        ${a.controls.map(([b,g,k,T],S)=>`<label for="dec-${S}"><span>${b}</span><output id="dec-${S}-value" for="dec-${S}" translate="no"></output></label>
          <input type="range" min="${g}" max="${k}" step="${T}" id="dec-${S}">`).join("")}
        <div class="decision-limit">${n?'<span>Maximum regret, expand / stay small</span><b translate="no" id="max-regret"></b>':"<span>Cash limit per side</span><b>12</b><span>Millions of Kč</span>"}</div>
        <button id="decision-copy">${w("Link",15)} <span>Copy scenario</span></button>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${a.notes[0]}</p>
        <dl class="dec-steps">
          <dt>${a.steps[0]}</dt><dd id="dec-first" translate="no"></dd>
          <dt>${a.steps[1]}</dt><dd id="dec-second" translate="no"></dd>
        </dl>
        ${a.notes.slice(1).map(b=>`<p>${b}</p>`).join("")}
        <div class="decision-proofs">${a.extraProofs.map(([b,g])=>`<button data-theorem-id="${b}">${w("CodeXml",16)} ${g}</button>`).join("")}</div>
      </details>
      <button data-theorem-id="${a.proof}">${w("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">${a.reading.map(([b,g])=>`<a href="#${b}">${g} ${w("ArrowRight",15)}</a>`).join("")}</nav>
  </div>`;const r=a.controls.map((b,g)=>v("#dec-"+g)),i=document.querySelectorAll("[data-decision-case]"),s=()=>r.map(b=>b.valueAsNumber),l=v("#decision-copy span");function c(){const b=s();r.forEach((g,k)=>{const[,T,S,,C]=a.controls[k];g.style.setProperty("--pos",(b[k]-T)*100/(S-T)+"%");const N=C==="Kč"?Ne(b[k]*1e3)+" Kč":b[k]+C;Ee(g.id+"-value",N),g.setAttribute("aria-valuetext",N)}),i.forEach((g,k)=>g.setAttribute("aria-pressed",String(a.cases[k][1].every((T,S)=>T===b[S])))),l.textContent="Copy scenario",a.draw(b)}function h(b){r.forEach((g,k)=>g.valueAsNumber=b[k]),c()}r.forEach(b=>b.oninput=c),i.forEach((b,g)=>b.onclick=()=>h(a.cases[g][1])),v("#decision-copy").onclick=async()=>{const b=new URL(location.href);b.hash="simulator/"+t+"/"+s().join("-");try{await navigator.clipboard.writeText(b.href),l.textContent="Copied"}catch{window.prompt(l.textContent||"",b.href)}};const m=e.split("-").map(Number),f=/^\d{1,3}-\d{1,3}-\d{1,3}$/.test(e)&&a.controls.every(([,b,g,k],T)=>m[T]>=b&&m[T]<=g&&(m[T]-b)%k===0);h(f?m:a.cases[0][1])}const fn=[["Fewer openings",12,4,9],["Same access",12,4,16],["More openings",6,3,21]],Ii=[["renewals","Extra renewals",20],["withdrawals","Homes leaving the rental pool",10],["additions","New rental homes",30]];function jd(){return`<svg class="rental-street" aria-hidden="true" viewBox="0 0 688 174" fill="none" stroke="#92876e" stroke-width=".75">
    <defs><pattern id="rent-hatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0"/></pattern></defs>
    ${Array.from({length:13},(e,n)=>{const a=[134,147,139,145,131,141,148][n%7],r=n%3!==1,i=Array.from({length:10},(s,l)=>{const c=l%2?31:9,h=a-39-Math.floor(l/2)*22;return`<g transform="translate(${c} ${h})"><rect class="pane" width="12" height="15" rx=".7"/><path d="M-1 16h14M6 0v15M0 5H12" /></g>`}).join("");return`<g transform="translate(${6+52*n} ${166-a})">
      <path fill="#f3ecdc" d="M0 0h52v${a}H0Z"/>
      <path fill="url(#rent-hatch)" d="${r?"M0 0L26 -16L52 0Z":"M0 0L5 -12H47L52 0Z"}"/>
      ${r?'<circle cx="26" cy="-6" r="2.9" fill="#fdf9f1"/>':'<path d="M13 -12v12m26 -12v12M14 -9h24"/>'}
      <path d="M0 3H52M0 ${a-21}h52M4 4V${a}M48 4V${a}"/>
      <path fill="#d2c4a8" d="M19 ${a}v-11a7 7 0 0 1 14 0v11M26 ${a}v-17" />
      ${i}
    </g>`}).join("")}<path d="M0 166H688M4 169H684"/>
  </svg>`}function Wd(t){const e=t.split("-").map(Number);return/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(t)&&Ii.every(([,,n],a)=>e[a]<=n)?e:fn[0].slice(1).map(Number)}function Ud(t=""){v("#main").innerHTML=`<div class="page wrap rental lab">
    <div class="crumb"><a href="#simulators">Simulators</a> / Housing ${at("rental-access")}</div>
    <h1>Who can move in?</h1>
    <p class="lab-intro">Start with 100 rental homes. Normally 70 households renew their leases and 30 homes open up. What happens if more tenants stay?</p>
    <div class="lab-grid">
      <section class="lab-figure">
        <div class="rental-result" aria-live="polite" aria-atomic="true">
          <div><h2>Openings for newcomers</h2><strong id="rent-open"></strong><span>30 at baseline</span></div>
          <div><b id="rent-change"></b><span>Change from baseline</span></div>
        </div>
        ${jd()}
        <div class="rental-key">
          <span><i></i><span>Renewed</span> <b id="rent-stay"></b></span>
          <span><i></i><span>Available</span> <b id="rent-free"></b></span>
          <span><i></i>Outside the rental pool</span>
        </div>
        <div class="rental-tally">
          <div><span>Rental homes</span><strong id="rent-stock"></strong></div>
          <div><span>New homes needed to keep 30 openings</span><strong id="rent-threshold"></strong></div>
        </div>
        <p id="rent-interpret"></p>
      </section>
      <section class="lab-inputs" aria-label="Rental assumptions">
        <h2>Change the block</h2>
        <div class="lab-cases">${fn.map(([l],c)=>`<button data-rent-case="${c}">${l}</button>`).join("")}</div>
        ${Ii.map(([l,c,h])=>`<label for="rent-${l}"><span>${c}</span><output id="rent-${l}-value" for="rent-${l}"></output></label>
          <input type="range" min="0" max="${h}" id="rent-${l}">`).join("")}
        <button class="action" id="rent-match">Restore 30 openings</button>
        <button id="rent-reset">${w("RotateCcw",14)} Reset to baseline</button>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>Each window represents one potential rental home. Read from left to right, starting at the bottom of each building. Empty outlines are outside the rental pool. The picture counts units, without tracking individual addresses.</p>
        <p>One household occupies one home. Withdrawals come from homes without a renewal. All additions are ready this period and all remaining units are offered. The sliders describe a hypothetical scenario. They do not estimate how tenants or landlords respond to rent control.</p>
        <p>Openings equal 30 plus new homes, minus withdrawals and extra renewals. Maintaining 30 openings takes exactly one additional rental for each extra renewal and each withdrawal. A larger stock and fewer openings coexist when net additions are positive but smaller than extra renewals.</p>
        <p>The model leaves rents, affordability, displacement and the value of a stable lease open. Compare them in the linked research.</p>
        <button data-theorem-id="Housing.break_even">${w("CodeXml",16)} Construction threshold</button>
      </details>
      <button data-theorem-id="Housing.more_stock_fewer_openings">${w("ShieldCheck",16)} View Lean proof</button>
      <button id="rent-copy">${w("Link",15)} <span>Copy scenario</span></button>
    </div>
    <nav class="rental-reading lab-reading" aria-label="Housing research">
      <a href="#read/rent-control">Who gains from rent control? ${w("ArrowRight",15)}</a>
      <a href="#read/housing-supply">Follow a moving chain ${w("ArrowRight",15)}</a>
      <a href="#read/czech-housing">Czech housing data ${w("ArrowRight",15)}</a>
      <a href="#read/private-zoning">Private zoning ${w("ArrowRight",15)}</a>
    </nav>
  </div>`;const e=Ii.map(([l])=>v("#rent-"+l)),n=document.querySelectorAll(".rental-street .pane"),a=document.querySelectorAll("[data-rent-case]"),r=()=>e.map(l=>l.valueAsNumber);function i(){const[l,c,h]=r(),[m,f,b,g]=lt.housing[l][c][h];for(const k of e)k.style.setProperty("--pos",100*k.valueAsNumber/Number(k.max)+"%"),v("#"+k.id+"-value").textContent=k.value;a.forEach((k,T)=>k.setAttribute("aria-pressed",String(fn[T][1]===l&&fn[T][2]===c&&fn[T][3]===h))),n.forEach((k,T)=>k.setAttribute("data-home",T<f?"stay":T<m?"open":"out")),v("#rent-open").textContent=String(b),v("#rent-change").textContent=(b>30?"+":"")+(b-30),v("#rent-stay").textContent=String(f),v("#rent-free").textContent=String(b),v("#rent-stock").textContent=String(m),v("#rent-threshold").textContent=String(g),v("#rent-interpret").textContent=h===g?g===0?"The block matches the baseline.":"Construction exactly offsets withdrawals and extra renewals.":h>g?"New homes more than offset withdrawals and extra renewals.":m>100?"The block has more rental homes, yet fewer are available to newcomers.":m===100?"The block has the same number of rental homes, but more households stay.":"The rental pool shrinks and fewer homes become available.",v("#rent-copy span").textContent="Copy scenario"}function s(l){e.forEach((c,h)=>c.valueAsNumber=l[h]),i()}e.forEach(l=>l.oninput=i),a.forEach((l,c)=>l.onclick=()=>s(fn[c].slice(1).map(Number))),v("#rent-reset").onclick=()=>s([0,0,0]),v("#rent-match").onclick=()=>{const[l,c]=r();s([l,c,lt.housing[l][c][0][3]])},v("#rent-copy").onclick=async()=>{const l=new URL(location.href);l.hash="simulator/rental-access/"+r().join("-");const c=v("#rent-copy span");try{await navigator.clipboard.writeText(l.href),c.textContent="Copied"}catch{window.prompt(c.textContent||"",l.href)}},s(Wd(t))}const Gd=`import Std

set_option autoImplicit false

/-! Hypothetical comparisons. All money is in integer units, in a common
numeraire and at a common date unless the model explicitly prices carry.
No market-clearing or causal assumption follows from these accounts. -/
namespace Allocation

/-- A gold coin settles a 15 silver bill or can be sold, net of both costs. -/
def sale (bid fee trip : Int) := bid - fee - trip

theorem coin_band (bid fee trip : Int) :
    15 < sale bid fee trip ↔ 15 + fee + trip < bid := by
  unfold sale
  omega

theorem coin_friction (bid fee trip extra : Int) (h : 0 ≤ extra)
    (stop : sale bid fee trip ≤ 15) : sale bid (fee + extra) trip ≤ 15 := by
  unfold sale at *
  omega

/-- In real units, an early buyer saves an amount but then incurs
a higher unhedged input cost. A later debtor gains from debt erosion. -/
def early (saving cost : Int) := saving - cost

theorem timing_reversal (saving cost relief : Int) :
    early saving cost < relief ↔ saving < cost + relief := by
  unfold early
  omega

theorem timing_both (saving cost relief : Int) (hc : cost < saving)
    (hr : saving < cost + relief) : 0 < early saving cost ∧ early saving cost < relief := by
  unfold early
  omega

/-- Each lot has ten units at harvest. The outlay is 40 plus 5 carrying cost. -/
def delivered (lots loss : Int) := lots * (10 - loss)
def receipts (lots loss price : Int) := delivered lots loss * price
def outlay (lots : Int) := lots * 45

theorem carry_threshold (lots loss price : Int) (hl : 0 < lots) :
    outlay lots < receipts lots loss price ↔ 45 < (10 - loss) * price := by
  unfold receipts delivered outlay
  rw [Int.mul_assoc]
  exact ⟨fun h => Int.lt_of_mul_lt_mul_left h (by omega), fun h => Int.mul_lt_mul_of_pos_left h hl⟩

theorem carry_supply (lots loss price : Int) (hl : 0 < lots) (hp : 0 ≤ price)
    (profit : outlay lots < receipts lots loss price) : 0 < delivered lots loss := by
  apply Classical.byContradiction
  intro h
  have a := Int.mul_nonpos_of_nonpos_of_nonneg (Int.le_of_not_gt h) hp
  unfold outlay receipts at profit
  omega

theorem carry_unprofitable : delivered 2 1 = 18 ∧ receipts 2 1 4 < outlay 2 := by decide

/-- Ten plots initially withdraw ten units apiece. Additional plots all
use the improved technology. Return flows are held fixed. -/
def draw (extra saved : Int) := (10 + extra) * (10 - saved)
def balance (extra saved recharge : Int) := recharge - draw extra saved

theorem water_rebound (extra saved recharge : Int) :
    balance extra saved recharge < recharge - 100 ↔
      10 * saved < extra * (10 - saved) := by
  unfold balance draw
  rw [Int.add_mul, Int.mul_sub]
  omega

theorem water_deficit (extra saved recharge : Int) :
    balance extra saved recharge < 0 ↔ recharge < draw extra saved := by
  unfold balance
  omega

/-- Yield is already discounted. A transferable share of s tenths can be
sold today. Yield is entered in tens of currency units. -/
def premium (share yieldTens : Int) := share * yieldTens

theorem horizon_wedge (share yieldTens cost : Int) :
    premium share yieldTens < cost ∧ cost ≤ 10 * yieldTens ↔
      0 < cost - premium share yieldTens ∧
      cost - premium share yieldTens ≤ (10 - share) * yieldTens := by
  unfold premium
  rw [Int.sub_mul]
  omega

theorem horizon_resale (yieldTens cost : Int) :
    cost ≤ premium 10 yieldTens ↔ cost ≤ 10 * yieldTens := by rfl

/-- Gross learning rents and spillovers are discounted. Support has a
real resource cost of three beyond the start-up loss. Transfers cancel. -/
def privateReturn (rents loss : Int) := rents - loss
def supported (rents outside loss : Int) := rents + outside - loss - 3

theorem learning_window (rents outside loss : Int) :
    privateReturn rents loss < 0 ∧ 0 < supported rents outside loss ↔
    0 < loss - rents ∧ loss - rents < outside - 3 := by
  unfold privateReturn supported
  omega

theorem learning_limit (rents outside loss : Int) (h : outside ≤ 3) :
    supported rents outside loss ≤ privateReturn rents loss := by
  unfold privateReturn supported
  omega

end Allocation
`,Qd=`import Std

set_option autoImplicit false

/-!
Two possible orders for a workshop. Keeping existing capacity earns 4 in
either state. Expansion earns lo ≤ 4 ≤ hi. A prior p is measured out of 100.
Payoffs are money. No interpersonal comparison or utility weights are used.
-/
namespace Ambiguity

def expected (lo hi p : Nat) : Nat := p * hi + (100 - p) * lo

def informed (hi p : Nat) : Nat := p * hi + (100 - p) * 4

def information (lo hi p : Nat) : Nat := informed hi p - max 400 (expected lo hi p)

/-- Worst shortfall relative to the better decision after each state is seen. -/
def regret (lo hi x y : Nat) : Nat :=
  max (max 4 lo - x) (max 4 hi - y)

/-- Expand exactly when the weighted upside covers the weighted downside.
Equality permits both actions. This requires a specified prior. -/
theorem weighted_tradeoff (lo hi p : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    400 ≤ expected lo hi p ↔ (100 - p) * (4 - lo) ≤ p * (hi - 4) := by
  have a := Nat.mul_le_mul_left (100 - p) hl
  have b := Nat.mul_le_mul_left p hh
  unfold expected
  rw [Nat.mul_sub, Nat.mul_sub]
  omega

/-- Under maximin the safe project weakly wins, strictly when lo < 4. -/
theorem floor_comparison (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    min lo hi ≤ 4 ∧ (min lo hi = 4 ↔ lo = 4) := by
  omega

/-- The two regrets reduce to the upside missed and the loss avoided. -/
theorem regrets (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    regret lo hi 4 4 = hi - 4 ∧ regret lo hi lo hi = 4 - lo := by
  unfold regret
  omega

/-- Minimax regret weakly prefers expansion precisely when the payoffs
sum to at least twice the safe payoff. No probabilities enter this claim. -/
theorem minimax_choice (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    regret lo hi lo hi ≤ regret lo hi 4 4 ↔ 8 ≤ lo + hi := by
  obtain ⟨a,b⟩ := regrets lo hi hl hh
  omega

/-- State-contingent choice never lowers expected receipts before its cost. -/
theorem information_bound (lo hi p : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    max 400 (expected lo hi p) ≤ informed hi p := by
  have a := Nat.mul_le_mul_left (100 - p) hl
  have b := Nat.mul_le_mul_left p hh
  unfold expected informed
  omega

/-- A perfect forecast pays for itself precisely up to this fee, expressed
in the same hundredths as the expected sums. -/
theorem fee_limit (lo hi p fee : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    max 400 (expected lo hi p) + fee ≤ informed hi p ↔ fee ≤ information lo hi p := by
  have h := information_bound lo hi p hl hh hp
  unfold information
  omega

/-- The three criteria can strictly disagree on the same pair of actions. -/
theorem disagreement :
    expected 1 10 20 < 400 ∧ min 1 10 < 4 ∧ regret 1 10 1 10 < regret 1 10 4 4 ∧
    400 < expected 1 10 60 := by
  decide

end Ambiguity
`,Yd=`import Std

set_option autoImplicit false

/-! Accounting with a specified payment rule. The comparative statics
condition on the contracts, obligations and matching rules shown. -/
namespace Bargaining

/-- Each incumbent earns 10. Under uniform pay, matching a recruit's
reservation wage requires a simultaneous raise for every incumbent. -/
def marginalBill (wage staff : Int) := wage + staff * (wage - 10)

theorem vacancy_gap (product wage staff : Int) :
    wage < product ∧ product < marginalBill wage staff ↔
      0 < product - wage ∧ product - wage < staff * (wage - 10) := by
  unfold marginalBill
  omega

theorem vacancy_staff (wage staff : Int) :
    marginalBill wage (staff + 1) = marginalBill wage staff + (wage - 10) := by
  unfold marginalBill
  rw [Int.add_mul, Int.one_mul]
  omega

/-- Ten expected separations, some prevented by a new agreement.
New positions are in addition to replacement demand. -/
def hires (retained expansion cap : Int) := min cap (10 - retained + expansion)
def jobs (retained expansion cap : Int) := 90 + retained + hires retained expansion cap

theorem union_fewer_hires (retained expansion cap : Int) :
    hires retained expansion cap < 10 ∧ 100 < jobs retained expansion cap ↔
      10 - retained < cap ∧ 0 < expansion ∧ (cap < 10 ∨ expansion < retained) := by
  unfold jobs hires
  omega

theorem union_bottleneck (retained expansion cap : Int) :
    jobs retained expansion cap < 100 + expansion ↔ cap < 10 - retained + expansion := by
  unfold jobs hires
  omega

/-- The levy and decline in the fallback wage are entered in tens.
Workers take s tenths of the bargaining surplus. Pre-tax revenue is 200
and the worker's initial outside option is 100. -/
def laborLoss (levy fallback s : Int) := s * levy + (10 - s) * fallback
def ownerLoss (levy fallback s : Int) := 10 * levy - laborLoss levy fallback s

theorem tax_bargain (levy fallback s : Int) :
    (100 + s * 10) - ((100 - 10 * fallback) + s * (10 - levy + fallback)) =
      laborLoss levy fallback s := by
  unfold laborLoss
  rw [Int.mul_add, Int.mul_sub, Int.sub_mul]
  omega

theorem tax_overshift (levy fallback s : Int) (hs : s < 10) :
    10 * levy < laborLoss levy fallback s ↔ levy < fallback := by
  have pos : 0 < 10 - s := by omega
  have e : (10 - s) * levy < (10 - s) * fallback ↔ levy < fallback :=
    ⟨fun h => Int.lt_of_mul_lt_mul_left h (by omega), fun h => Int.mul_lt_mul_of_pos_left h pos⟩
  rw [Int.sub_mul (10 : Int) s levy] at e
  unfold laborLoss
  omega

theorem tax_split (levy fallback s : Int) :
    laborLoss levy fallback s + ownerLoss levy fallback s = 10 * levy := by
  unfold ownerLoss
  omega

/-- Current obligations are 60. Each worker contributes 20, of which
some amount is diverted to a new account. Reserves are a one-off draw. -/
def cash (workers divert reserves : Int) := workers * (20 - divert) + reserves
def gap (workers divert reserves : Int) := max 0 (60 - cash workers divert reserves)

theorem pension_buffer (workers divert reserves : Int) :
    gap workers divert reserves = 0 ↔
      workers * divert ≤ workers * 20 + reserves - 60 := by
  unfold gap cash
  rw [Int.mul_sub]
  omega

theorem pension_transition (workers divert reserves : Int)
    (hw : 0 ≤ workers) (hd : 0 ≤ divert) (short : cash workers 0 reserves ≤ 60) :
    gap workers divert reserves = gap workers 0 reserves + workers * divert := by
  have := Int.mul_nonneg hw hd
  unfold gap cash
  unfold cash at short
  rw [Int.mul_sub]
  omega

/-- A grant in tens replaces d tenths of its value in existing gifts.
Any newly attracted donations are accounted for separately. -/
def gifts (grant displaced signal : Int) := 100 - grant * displaced + signal
def resources (grant displaced signal : Int) := gifts grant displaced signal + 10 * grant

theorem art_crowding (grant displaced signal : Int) :
    gifts grant displaced signal < 100 ∧ 100 < resources grant displaced signal ↔
      signal < grant * displaced ∧ grant * displaced < signal + 10 * grant := by
  unfold resources gifts
  omega

theorem art_full_offset (grant : Int) : resources grant 10 0 = 100 := by
  unfold resources gifts
  omega

end Bargaining
`,Vd=`import Std

set_option autoImplicit false

/-!
Eight interchangeable lots go to rail or bridges. A feasible rail quantity
x satisfies x ≤ c and x ≤ 8. Both schedules use the same accounting unit.
The market index is t. An assumed extra rail benefit of 4 * e per lot is
represented by evaluating the same score at t + e.
-/
namespace Calculation

/-- Lot indices start at zero. -/
def railBid (t i : Nat) : Int := 16 + 4 * (t : Int) - 2 * (i : Int)

def bridgeBid (i : Nat) : Int := 32 - 2 * (i : Int)

def total (bid : Nat → Int) : Nat → Int
  | 0 => 0
  | q + 1 => total bid q + bid q

def score (t x : Nat) : Int := total (railBid t) x + total bridgeBid (8 - x)

def best (t c : Nat) : Nat := min t (min c 8)

def gap (t c x : Nat) : Int := score t (best t c) - score t x

def quote (t c : Nat) : Nat := 16 + 2 * best t c

/-- One extra rail lot replaces the last bridge lot. -/
theorem marginal_change (t x : Nat) (h : x < 8) :
    score t (x + 1) - score t x = 4 * ((t : Int) - x) - 2 := by
  have remaining : 8 - x = (8 - (x + 1)) + 1 := by omega
  unfold score
  rw [remaining, total, total]
  unfold railBid bridgeBid
  omega

/-- Each step toward t raises the score by at least two, even at the last step. -/
theorem score_order (t x y : Nat) (hxy : x ≤ y) (hy : y ≤ 8) :
    (y ≤ t → score t x + 2 * ((y : Int) - x) ≤ score t y) ∧
    (t ≤ x → score t y + 2 * ((y : Int) - x) ≤ score t x) := by
  induction y with
  | zero =>
    have hx : x = 0 := by omega
    subst x
    omega
  | succ y ih =>
    by_cases same : x = y + 1
    · subst x
      omega
    obtain ⟨up, down⟩ := ih (by omega) (by omega)
    have step := marginal_change t y (by omega)
    constructor
    · intro h
      have prev := up (by omega)
      omega
    · intro h
      have prev := down h
      omega

theorem best_feasible (t c : Nat) : best t c ≤ c ∧ best t c ≤ 8 := by
  unfold best
  omega

/-- Every other feasible allocation has strictly lower value. -/
theorem unique_best (t c x : Nat) (hc : x ≤ c) (hs : x ≤ 8) (hne : x ≠ best t c) :
    score t x < score t (best t c) := by
  rcases Nat.lt_or_gt_of_ne hne with below | above
  · have gain := (score_order t x (best t c) (by omega) (best_feasible t c).2).1
      (Nat.min_le_left _ _)
    omega
  · have uncapped : t ≤ best t c := by
      unfold best at *
      omega
    have loss := (score_order t (best t c) x (by omega) hs).2 uncapped
    omega

theorem optimal (t c x : Nat) (hc : x ≤ c) (hs : x ≤ 8) :
    score t x ≤ score t (best t c) := by
  by_cases same : x = best t c
  · rw [same]
    exact Int.le_refl _
  exact Int.le_of_lt (unique_best t c x hc hs same)

/-- The planner receives exactly the same report in both states. With c = 8,
the optimum is 2 in one state and 6 in the other. Any common choice loses at
least eight points somewhere. This concerns only the stated information limit. -/
theorem indistinguishable_reports {Report : Type} (plan : Report → Nat) (report : Report)
    (h : plan report ≤ 8) :
    8 ≤ gap 2 8 (plan report) ∨ 8 ≤ gap 6 8 (plan report) := by
  rcases Nat.le_total (plan report) 4 with low | high
  · right
    have atFour : gap 6 8 4 = 8 := by decide
    have up := (score_order 6 (plan report) 4 low (by decide)).1 (by decide)
    unfold gap at *
    omega
  · left
    have atFour : gap 2 8 4 = 8 := by decide
    have down := (score_order 2 4 (plan report) high h).2 (by decide)
    unfold gap at *
    omega

/-- At the common quote every chosen lot covers its price. No unchosen
available lot bids more. A tied buyer can decline the extra lot. -/
theorem market_clears (t c : Nat) :
    (∀ i, i < best t c → (quote t c : Int) ≤ railBid t i) ∧
    (∀ i, best t c ≤ i → i < min c 8 → railBid t i ≤ (quote t c : Int)) ∧
    (∀ i, i < 8 - best t c → (quote t c : Int) ≤ bridgeBid i) ∧
    (∀ i, 8 - best t c ≤ i → i < 8 → bridgeBid i ≤ (quote t c : Int)) := by
  unfold quote best railBid bridgeBid
  refine ⟨?_, ?_, ?_, ?_⟩
  · intro i chosen
    omega
  · intro i unchosen available
    omega
  · intro i chosen
    omega
  · intro i unchosen available
    omega

end Calculation
`,Xd=`import Std

set_option autoImplicit false

/-!
Discount a fixed future amount by a constant annual premium r percent.
Values are exact fractions. Only the display rounds down to cents.
-/
namespace Capital

/-- Numerator of the present value in whole currency units. -/
def num (amount t : Nat) : Nat := amount * 100 ^ t

/-- Denominator of the present value after t years. -/
def den (r t : Nat) : Nat := (100 + r) ^ t

theorem den_pos (r t : Nat) : 0 < den r t :=
  Nat.pow_pos (by omega)

def cents (amount r t : Nat) : Nat := 100 * num amount t / den r t

/-- Positive denominators allow exact comparison by cross multiplication. -/
theorem presentValue_strict (amount r t u : Nat)
    (ha : 0 < amount) (hr : 0 < r) (ht : t < u) :
    num amount u * den r t < num amount t * den r u := by
  obtain ⟨k, rfl⟩ := Nat.exists_eq_add_of_le (Nat.le_of_lt ht)
  have growth : 100 ^ k < (100 + r) ^ k :=
    Nat.pow_lt_pow_left (by omega) (by omega)
  have common : 0 < num amount t * den r t :=
    Nat.mul_pos (Nat.mul_pos ha (Nat.pow_pos (by decide))) (den_pos r t)
  calc
    num amount (t + k) * den r t
        = num amount t * den r t * 100 ^ k := by
          unfold num
          rw [Nat.pow_add]
          ac_rfl
    _ < num amount t * den r t * (100 + r) ^ k :=
          Nat.mul_lt_mul_of_pos_left growth common
    _ = num amount t * den r (t + k) := by
          unfold den
          rw [Nat.pow_add, Nat.mul_assoc]

/-- Discarding fractional cents can turn a strict decrease into a tie. -/
theorem cents_nonincreasing (amount r t u : Nat)
    (ha : 0 < amount) (hr : 0 < r) (ht : t < u) :
    cents amount r u ≤ cents amount r t := by
  have h := presentValue_strict amount r t u ha hr ht
  apply (Nat.le_div_iff_mul_le (den_pos r t)).mpr
  apply Nat.le_of_mul_le_mul_right _ (den_pos r u)
  calc
    cents amount r u * den r t * den r u
        = cents amount r u * den r u * den r t := by ac_rfl
    _ ≤ 100 * num amount u * den r t :=
          Nat.mul_le_mul_right _ (Nat.div_mul_le_self _ _)
    _ ≤ 100 * num amount t * den r u := by
          rw [Nat.mul_assoc, Nat.mul_assoc]
          exact Nat.mul_le_mul_left _ (Nat.le_of_lt h)

/-- Cross-multiplying shows that the exact fraction equals the face amount. -/
theorem zero_premium_exact (amount t : Nat) :
    num amount t = amount * den 0 t := by
  simp [num, den]

/-- With a zero premium, the cents display is independent of the payment date. -/
theorem zero_premium (amount t : Nat) : cents amount 0 t = 100 * amount := by
  have pos : 0 < 100 ^ t := Nat.pow_pos (by decide)
  unfold cents num den
  rw [← Nat.mul_assoc, Nat.add_zero, Nat.mul_div_cancel _ pos]

end Capital
`,Kd=`import Std

set_option autoImplicit false

/-!
A single market has linear supply and downward-sloping demand floored
at zero. Both schedules stay fixed. The posted price follows a binding
ceiling and otherwise stays at the market-clearing price.
-/
namespace Ceiling

def demand (e p : Nat) : Nat := 2 * e - p

def supply (p : Nat) : Nat := p

def price (e cap : Nat) : Nat := min e cap

def shortage (e cap : Nat) : Nat :=
  demand e (price e cap) - supply (price e cap)

/-- The parameter e is precisely the unique clearing price of the two schedules. -/
theorem clearing_price_iff (e p : Nat) :
    demand e p = supply p ↔ p = e := by
  unfold demand supply
  omega

/-- Each tick below equilibrium raises quantity demanded by one and cuts supply by one. -/
theorem binding_shortage (e cap : Nat) (h : cap < e) :
    shortage e cap = 2 * (e - cap) ∧ 0 < shortage e cap := by
  have posted : price e cap = cap := Nat.min_eq_right (Nat.le_of_lt h)
  unfold shortage
  rw [posted]
  unfold demand supply
  omega

/-- A ceiling at or above the clearing price leaves both sides in balance. -/
theorem nonbinding_clears (e cap : Nat) (h : e ≤ cap) :
    price e cap = e ∧ demand e (price e cap) = supply (price e cap) ∧
      shortage e cap = 0 := by
  have posted : price e cap = e := Nat.min_eq_left h
  have clears := (clearing_price_iff e (price e cap)).mpr posted
  refine ⟨posted, clears, ?_⟩
  unfold shortage
  rw [clears, Nat.sub_self]

end Ceiling
`,Zd=`import Std

set_option autoImplicit false

/-!
A finite project ladder, illustrating one Mises–Hayek refinancing channel.
There is one project for each integer annual yield in 1,...,n. Each needs
one rolling loan. A project starts iff its yield strictly exceeds the quote.
Projects with the highest yields get priority. Borrowers extrapolate the
boom rate. Every open project must requalify as loans roll over.

The quote schedule and rollover rule are premises. No theorem identifies
the natural rate in data or predicts output or employment.
-/
namespace Cycle

/-- Count actual qualifying yields, including none when the quote is too high. -/
def eligible (n quote : Nat) : List Nat :=
  ((List.range n).map Nat.succ).filter (fun y => quote < y)

theorem eligible_count (n quote : Nat) :
    (eligible n quote).length = n - quote := by
  induction n with
  | zero => simp [eligible]
  | succ n ih =>
    unfold eligible at *
    rw [List.range_succ, List.map_append, List.filter_append, List.length_append, ih]
    by_cases h : quote < n + 1
    · simp [h]
      omega
    · simp [h]
      omega

/-- Choose the lowest nonnegative integer quote that clears the funding
constraint. Unused funds are possible when every project qualifies. -/
def rate (n funds : Nat) := n - funds

def financed (n funds : Nat) := n - rate n funds

theorem market_clears (n funds : Nat) :
    (eligible n (rate n funds)).length = min n funds ∧
    ∀ q, q < rate n funds → funds < (eligible n q).length := by
  rw [eligible_count]
  unfold rate
  constructor
  · omega
  · intro q h
    rw [eligible_count]
    omega

/-- At the peak, b units are backed by saving and c are temporary credit. -/
def excess (n b c : Nat) := financed n (b + c) - financed n b

theorem rate_wedge (n b c : Nat) :
    rate n (b + c) ≤ rate n b ∧
    excess n b c = rate n b - rate n (b + c) ∧
    excess n b c = min c (n - b) := by
  unfold excess financed rate
  omega

/-- Exactly the projects in this yield interval qualify solely at the lower rate. -/
theorem marginal_project (n b c y : Nat) :
    (y ∈ eligible n (rate n (b + c)) ∧ y ∉ eligible n (rate n b)) ↔
      rate n (b + c) < y ∧ y ≤ rate n b := by
  have membership (q : Nat) :
      y ∈ eligible n q ↔ 0 < y ∧ y ≤ n ∧ q < y := by
    simp only [eligible, List.mem_filter, List.mem_map, List.mem_range, decide_eq_true_eq]
    constructor
    · rintro ⟨⟨j, hj, hjy⟩, h⟩
      omega
    · rintro ⟨hy, hn, h⟩
      exact ⟨⟨y - 1, by omega, by omega⟩, h⟩
  rw [membership, membership]
  unfold rate
  omega

/-- k units of new saving are available when temporary funding expires.
No new projects enter this cohort after the peak. -/
def survive (n b c k : Nat) := min (financed n (b + c)) (financed n (b + k))

def bust (n b c k : Nat) := financed n (b + c) - survive n b c k

theorem bust_size (n b c k : Nat) :
    bust n b c k = excess n b c - k := by
  unfold bust survive excess financed rate
  omega

theorem bust_iff (n b c k : Nat) :
    0 < bust n b c k ↔ k < c ∧ b + k < n := by
  rw [bust_size, (rate_wedge n b c).2.2]
  omega

/-- An equal expansion financed entirely by durable saving produces the
same boom quote, but it does not force any of these projects to close. -/
theorem savings_comparison (n b c : Nat) :
    rate n (b + c) = rate n ((b + c) + 0) ∧
    bust n (b + c) 0 0 = 0 ∧ bust n b c 0 = excess n b c := by
  rw [bust_size, bust_size]
  simp [excess]

/- Quarter path. Q0 is the baseline. Saving and credit enter in Q1–4.
The portfolio is unchanged in Q5–8. Credit is replaced by k units of
saving over Q9–12. Integer division rounds down to whole funding lots. -/
def phaseIn (q : Nat) := min q 4
def exitStep (q : Nat) := min (q - 8) 4

def backed (s a k q : Nat) :=
  s + a * phaseIn q / 4 + k * exitStep q / 4

def funds (s a c k q : Nat) :=
  s + a * phaseIn q / 4 +
    (c * (phaseIn q - exitStep q) + k * exitStep q) / 4

def started (n s a c q : Nat) := financed n (funds s a c 0 (min q 4))

def active (n s a c k q : Nat) :=
  min (started n s a c q) (financed n (funds s a c k q))

def closed (n s a c k q : Nat) := started n s a c q - active n s a c k q

theorem boom_endpoint (n s a c k : Nat) :
    active n s a c k 4 = financed n (s + a + c) ∧
    rate n (funds s a c k 4) = rate n (s + a + c) := by
  simp [active, started, funds, phaseIn, exitStep]

theorem rollover_endpoint (n s a c k : Nat) :
    closed n s a c k 12 = bust n (s + a) c k := by
  simp [closed, active, started, funds, phaseIn, exitStep, bust, survive, show min 12 4 = 4 by decide]

end Cycle
`,Jd=`import Std

set_option autoImplicit false

namespace Debate

/- Each pair compares two specified amounts. These examples do not infer
   empirical probabilities, welfare weights or any moral duty. -/

/-- Additional profit before re-entry versus the incremental sacrifice.
No interest, other feedback or profit after re-entry. -/
def recovery (quarters : Nat) : Nat × Nat := (30 * quarters, 120)

theorem recoupment (q : Nat) :
    (recovery q).2 ≤ (recovery q).1 ↔ 4 ≤ q := by
  unfold recovery
  omega

/-- Discounted average payoffs in cents with continuation weight p/100.
Honouring the agreement pays $6 each round. Undercutting pays $10 once,
then $2 per round if detected immediately and punished forever. -/
def collusion (p : Nat) : Nat × Nat :=
  (600, 10 * (100 - p) + 2 * p)

theorem patience (p : Nat) (valid : p < 100) :
    ((collusion p).1 < (collusion p).2 ↔ p < 50) ∧
    ((collusion p).1 = (collusion p).2 ↔ p = 50) ∧
    ((collusion p).2 < (collusion p).1 ↔ 50 < p) := by
  unfold collusion
  omega

/-- Net additional private dollars generated after a $100 withdrawal.
The pre-existing level of private gifts is held fixed across the comparison. -/
def aid (additional : Nat) : Nat × Nat := (additional, 100)

theorem replacement (base additional : Nat) :
    base + (aid additional).2 ≤ base + (aid additional).1 ↔ 100 ≤ additional := by
  unfold aid
  omega

/-- Premium revenue vs expected claims. 100 high-risk members expect $900
each and n lower-risk members expect $100 each. All pay $600. -/
def pool (n : Nat) : Nat × Nat :=
  (600 * (100 + n), 900 * 100 + 100 * n)

theorem enrollment (n : Nat) :
    (pool n).2 ≤ (pool n).1 ↔ 60 ≤ n := by
  unfold pool
  omega

/-- A district pays $90,000 for standby crews and $1,000 per unpaid call.
900 subscribers each pay $100 and a donor guarantees $20,000.
All other calls pay for their own variable costs. -/
def dispatch (unpaid : Nat) : Nat × Nat :=
  (90000 + 1000 * unpaid, 900 * 100 + 20000)

theorem dispatch_cover (unpaid : Nat) :
    (dispatch unpaid).1 ≤ (dispatch unpaid).2 ↔ unpaid ≤ 20 := by
  unfold dispatch
  omega

/-- Anna ranks A above B with scores (2, 0). Ben ranks B above A with
scores (0, 1). Scale only Ben's scores by a positive integer k.
The pair gives the resulting sum for A and the resulting sum for B. -/
def totals (k : Nat) : Nat × Nat := (2 + 0 * k, 0 + 1 * k)

theorem ranking_switch (k : Nat) (positive : 0 < k) :
    ((totals k).2 < (totals k).1 ↔ k = 1) ∧
    ((totals k).1 = (totals k).2 ↔ k = 2) ∧
    ((totals k).1 < (totals k).2 ↔ 2 < k) := by
  simp only [totals, Nat.one_mul, Nat.zero_mul, Nat.zero_add, Nat.add_zero]
  exact ⟨by omega, eq_comm, trivial⟩

/-- Two alternatives A and B have utility profiles (a, 0) and (0, b).
A rule reports true exactly when it ranks A strictly above B.
If changing Ben's unit preserves its choice, even just for positive
integer factors, the rule cannot agree with sums on every such profile.
No assumption about the correct ethical weights is made. -/
theorem ordinal_conflict (rule : Nat → Nat → Bool)
    (invariant : ∀ a b k : Nat, 0 < a → 0 < b → 0 < k →
      rule a (b * k) = rule a b) :
    ¬ (∀ a b : Nat, 0 < a → 0 < b → (rule a b = true ↔ b < a)) := by
  intro agrees
  have first : rule 2 1 = true := (agrees 2 1 (by decide) (by decide)).mpr (by decide)
  have same : rule 2 3 = rule 2 1 := invariant 2 1 3 (by decide) (by decide) (by decide)
  have impossible : 3 < 2 := (agrees 2 3 (by decide) (by decide)).mp (same.trans first)
  exact (by decide : ¬ 3 < 2) impossible

end Debate
`,eu=`import Std

set_option autoImplicit false

/-!
Twelve equally populated districts divide 120 monetary units of assets
and 72 of debt. Each district's proportional share of net assets is 4.
The split of assets and debt can differ. A signed transfer goes from A
to B when positive. Values are agreed, transferable and additive.
This is a stipulated division rule, not a theory of legitimate title.
-/
namespace Division

def sideA (assets debt : Int) : Int := assets - debt
def sideB (assets debt : Int) : Int := (120 - assets) - (72 - debt)
def quota (districts : Int) : Int := 4 * districts
def payment (districts assets debt : Int) : Int := sideA assets debt - quota districts

/-- An internal transfer cannot create net assets or discharge outside debt. -/
theorem conservation (assets debt transfer : Int) :
    (sideA assets debt - transfer) + (sideB assets debt + transfer) = 48 := by
  unfold sideA sideB
  omega

/-- One and only one net payment implements both proportional targets. -/
theorem unique_payment (districts assets debt transfer : Int) :
    (sideA assets debt - transfer = quota districts ∧
      sideB assets debt + transfer = quota (12 - districts)) ↔
      transfer = payment districts assets debt := by
  unfold payment quota sideA sideB
  omega

/-- Only net allocation matters for this rule. Equal additions to both
gross positions leave the payment unchanged. -/
theorem paired_shift (districts assets debt delta : Int) :
    payment districts (assets + delta) (debt + delta) = payment districts assets debt := by
  unfold payment sideA
  omega

/-- Swapping the labels reverses the direction of payment exactly. -/
theorem swap_sides (districts assets debt : Int) :
    payment (12 - districts) (120 - assets) (72 - debt) =
      -payment districts assets debt := by
  unfold payment quota sideA
  omega

/-- If each side can pay at most its own cash limit, a settlement exists
precisely when the required payment lies between the two bounds. -/
theorem cash_constraint (districts assets debt cashA cashB : Int) :
    (∃ t : Int, -cashB ≤ t ∧ t ≤ cashA ∧
      sideA assets debt - t = quota districts ∧
      sideB assets debt + t = quota (12 - districts)) ↔
    -cashB ≤ payment districts assets debt ∧ payment districts assets debt ≤ cashA := by
  constructor
  · rintro ⟨t, hB, hA, h⟩
    rw [(unique_payment districts assets debt t).mp h] at hB hA
    exact ⟨hB,hA⟩
  · rintro ⟨hB,hA⟩
    exact ⟨_,hB,hA,(unique_payment districts assets debt _).mpr rfl⟩

/-- One million of debt moved to A reduces its balancing payment by one. -/
theorem debt_shift (districts assets debt amount : Int) :
    payment districts assets (debt + amount) = payment districts assets debt - amount := by
  unfold payment sideA
  omega

end Division
`,tu=`import Economics.Marginal

set_option autoImplicit false

/-!
Illustrative rankings of ten uses for each good, attributed to one
hypothetical household. These examples are not historical measurements.
-/
namespace Examples

abbrev Uses := List (String × Nat)

def water : Uses := [
  ("drinking", 100), ("cooking", 74), ("washing", 54), ("laundry", 39),
  ("watering vegetables", 28), ("cleaning floors", 20), ("watering flowers", 14),
  ("washing the car", 10), ("filling a fountain", 7), ("sprinkling the lawn", 5)]

def grain : Uses := [
  ("bread", 100), ("porridge", 90), ("seed for planting", 78), ("feeding hens", 65),
  ("winter reserves", 53), ("feeding goats", 42), ("baking cakes", 32),
  ("brewing", 23), ("feeding wild birds", 15), ("crafts", 8)]

def firewood : Uses := [
  ("heating the home", 100), ("cooking", 85), ("heating water", 70),
  ("drying clothes", 60), ("warming the workshop", 60), ("smoking food", 45),
  ("heating a guest room", 30), ("baking", 30), ("a campfire", 15), ("decoration", 5)]

def score (uses : Uses) (i : Nat) : Nat := (uses[i]?.map Prod.snd).getD 0

def ranked (uses : Uses) : Bool :=
  (List.range uses.length).all fun i => Marginal.mu (score uses) i == score uses i

/-- All three examples allocate in weak priority order, including ties. -/
theorem examples_ranked : ranked water ∧ ranked grain ∧ ranked firewood := by decide

end Examples
`,nu=`import Std

set_option autoImplicit false

/-!
One indivisible good changes hands at a whole-number price. Each party
prefers a trade strictly on their own side of their reservation price.
The signed margins measure money relative to those thresholds. Adding
the margins is an accounting identity and does not add people's utilities.
-/
namespace Exchange

def buyerGain (buyer offer : Nat) : Int := (buyer : Int) - offer

def sellerGain (seller offer : Nat) : Int := (offer : Int) - seller

def mutualGain (buyer seller offer : Nat) : Prop :=
  0 < buyerGain buyer offer ∧ 0 < sellerGain seller offer

instance (buyer seller offer : Nat) : Decidable (mutualGain buyer seller offer) := by
  unfold mutualGain
  infer_instance

/-- At either endpoint one party is indifferent. Both margins must be positive. -/
theorem mutualGain_iff (buyer seller offer : Nat) :
    mutualGain buyer seller offer ↔ seller < offer ∧ offer < buyer := by
  unfold mutualGain buyerGain sellerGain
  omega

/-- The payment cancels when the two signed margins are added. -/
theorem gain_sum (buyer seller offer : Nat) :
    buyerGain buyer offer + sellerGain seller offer = (buyer : Int) - seller := by
  unfold buyerGain sellerGain
  omega

/-- A price one tick above the seller's threshold is the first possible deal. -/
theorem exists_mutualGain_iff (buyer seller : Nat) :
    (∃ offer, mutualGain buyer seller offer) ↔ seller + 1 < buyer := by
  constructor
  · rintro ⟨offer, h⟩
    obtain ⟨hs, hb⟩ := (mutualGain_iff buyer seller offer).mp h
    exact Nat.lt_of_le_of_lt hs hb
  · intro h
    exact ⟨seller + 1, (mutualGain_iff buyer seller _).mpr ⟨Nat.lt_succ_self _, h⟩⟩

end Exchange
`,au=`import Economics.Calculation

set_option autoImplicit false

/-!
Signals and responses for one stock of eight lots. These are decision
rules, not historical reconstructions. The evaluator adds four dollars
per unit of e to the rail return. This is a chosen objective.
-/
namespace Feedback

open Calculation

/-- An equal quota with immediate rerouting when the rail works hit capacity. -/
def quota (c : Nat) : Nat := min 4 c

/-- A board asks whether one reassignment in either direction would help.
It observes feasibility and the signs of two local comparisons only. -/
def step (t c x : Nat) : Nat :=
  if x < min c 8 ∧ score t x < score t (x + 1) then x + 1
  else if 0 < x ∧ score t x < score t (x - 1) then x - 1
  else x

def rounds (t c : Nat) : Nat → Nat
  | 0 => quota c
  | n + 1 => step t c (rounds t c n)

/-- Correct local reports move the split one unit toward the global optimum
for this particular pair of diminishing schedules. -/
theorem local_direction (t c x : Nat) (hc : x ≤ c) (hx : x ≤ 8) :
    step t c x = if x < best t c then x + 1 else if best t c < x then x - 1 else x := by
  have up : x < min c 8 ∧ score t x < score t (x + 1) ↔ x < best t c := by
    unfold best
    by_cases h : x < 8
    · have hgain := marginal_change t x h
      omega
    · omega
  have down : 0 < x ∧ score t x < score t (x - 1) ↔ best t c < x := by
    unfold best
    by_cases h : 0 < x
    · have hgain := marginal_change t (x - 1) (by omega)
      rw [show x - 1 + 1 = x by omega] at hgain
      omega
    · omega
  simp only [step, up, down]

theorem improving (t c n : Nat) :
    score t (rounds t c n) ≤ score t (rounds t c (n + 1)) := by
  rw [rounds]
  unfold step
  split
  · omega
  · split <;> omega

/-- Starting at the feasible quota, four rounds suffice. The bound also
covers capacity zero, a binding cap, and reports above the last lot. -/
theorem distance_bound (t c n : Nat) :
    rounds t c n ≤ c ∧ rounds t c n ≤ 8 ∧
    rounds t c n ≤ best t c + (4 - n) ∧ best t c ≤ rounds t c n + (4 - n) := by
  induction n with
  | zero =>
    simp only [rounds, quota, best]
    omega
  | succ n ih =>
    have h := best_feasible t c
    rw [rounds, local_direction t c _ ih.1 ih.2.1]
    split
    · omega
    · split <;> omega

theorem convergence (t c n : Nat) (h : 4 ≤ n) :
    rounds t c n = best t c := by
  have d := distance_bound t c n
  omega

/-- External prices need not include the rail benefit. This exact condition
states when the private optimum misses the stipulated social objective. -/
theorem omitted_benefit (t e c : Nat) :
    0 < gap (t + e) c (best t c) ↔ 0 < e ∧ t < min c 8 := by
  have hb := best_feasible t c
  unfold gap
  by_cases h : best t c = best (t + e) c
  · rw [h]
    unfold best at h
    omega
  · have worse := unique_best (t + e) c (best t c) hb.1 hb.2 h
    unfold best at h
    omega

/-- Model an enterprise with a fixed stock and a public outside quote.
The bridge division gets lots with marginal returns strictly above p.
Rail takes the residual up to its cap. Any excess goes back to bridges. -/
def internal (p c : Nat) : Nat := min ((p - 16) / 2) (min c 8)

/-- For supported (even) quotes, the cutoff in the internal rule is exactly
the marginal comparison for every bridge lot before capacity rerouting. -/
theorem transfer_cutoff (k j : Nat) (hk : k ≤ 8) :
    (16 + 2 * k : Nat) < bridgeBid j ↔ j < 8 - k := by
  unfold bridgeBid
  omega

theorem external_quote (t c : Nat) : internal (quote t c) c = best t c := by
  unfold internal quote best
  omega

/-- At the old balanced quote the internal allocation reacts only to capacity. -/
theorem frozen_quote (c : Nat) : internal 24 c = quota c := by
  unfold internal quota
  omega

end Feedback
`,ru=`import Std

set_option autoImplicit false

/-!
One letting period, one household per home. A fixed cohort renews in the
baseline. Extra renewals use units that otherwise could be let to newcomers.
Only homes outside the renewing cohort can leave the rental pool. New units
are ready by the letting date. No behavioral response is assumed.
-/
namespace Housing

def stock (units added removed : Nat) : Nat := units + added - removed

def openings (units renewed extra added removed : Nat) : Nat :=
  stock units added removed - (renewed + extra)

/-- Every remaining unit either houses a renewing household or is available. -/
theorem partition (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    renewed + extra + openings units renewed extra added removed =
      stock units added removed := by
  unfold openings stock
  omega

/-- The accounting identity is valid without truncating a negative change to zero. -/
theorem flow_balance (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    openings units renewed extra added removed + removed + extra =
      (units - renewed) + added := by
  unfold openings stock
  omega

/-- The number of openings is unchanged precisely at this construction threshold. -/
theorem break_even (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    openings units renewed extra added removed = units - renewed ↔
      added = removed + extra := by
  have h := flow_balance units renewed extra added removed feasible
  omega

/-- More rental homes and fewer openings can occur together. -/
theorem more_stock_fewer_openings (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    (units < stock units added removed ∧
      openings units renewed extra added removed < units - renewed) ↔
      removed < added ∧ added < removed + extra := by
  have h := flow_balance units renewed extra added removed feasible
  unfold stock
  omega

/-- The slider ranges keep the hypothetical block feasible even without new builds. -/
theorem controls_feasible (extra removed : Nat)
    (he : extra ≤ 20) (hr : removed ≤ 10) : 70 + extra + removed ≤ 100 := by
  omega

end Housing
`,iu=`import Std

set_option autoImplicit false

namespace Institutions

/- A fixed annual bill is paid solely from one toll per paid crossing.
   The toll and the bill use the same whole currency unit. -/
def minCrossings (cost toll : Nat) : Nat := (cost + toll - 1) / toll

/-- For a positive toll, rounding the cost-to-toll ratio up gives the
exact threshold. Actual traffic is an input to the test. -/
theorem toll_break_even (cost toll crossings : Nat) (ht : 0 < toll) :
    cost ≤ crossings * toll ↔ minCrossings cost toll ≤ crossings := by
  unfold minCrossings
  rw [Nat.div_le_iff_le_mul ht]
  omega

/- Each design delivers the same service. Only beam and labor expenses
   differ. The two prices are per beam and per hour respectively. -/
def planA (steel labor : Nat) : Nat := 4 * steel + 3 * labor

def planB (steel labor : Nat) : Nat := 2 * steel + 5 * labor

/-- The two extra beams in A replace two hours of labor in B. -/
theorem bridge_comparison (steel labor : Nat) :
    (planA steel labor < planB steel labor ↔ steel < labor) ∧
    (planA steel labor = planB steel labor ↔ steel = labor) ∧
    (planB steel labor < planA steel labor ↔ labor < steel) := by
  unfold planA planB
  omega

/-- Holding the wage fixed, a rise across it reverses the cheaper design. -/
theorem bridge_reversal (low labor high : Nat) (hl : low < labor) (hh : labor < high) :
    planA low labor < planB low labor ∧ planB high labor < planA high labor := by
  exact ⟨(bridge_comparison low labor).1.mpr hl, (bridge_comparison high labor).2.2.mpr hh⟩

/- A two-person interpretation of the promise about commercial copying.
   These predicates describe a possible rule. They say nothing about
   additional obligations imposed by statute or any other source. -/
inductive Reader where
  | ben
  | listener

def accepted (person : Reader) : Prop := person = .ben

def restricted (person : Reader) : Prop := person ≠ .listener

/-- The signatory rule can be true with a real signatory even when
the universal exclusion rule is false. The listener is a witness. -/
theorem contract_counterexample :
    accepted .ben ∧ ¬ accepted .listener ∧
    (∀ person, accepted person → restricted person) ∧
    ¬ (∀ person, restricted person) := by
  refine ⟨rfl, ?_, ?_, ?_⟩
  · intro h
    cases h
  · intro person signed
    cases signed
    intro h
    cases h
  · intro everyone
    exact everyone .listener rfl

end Institutions
`,su=`import Std

set_option autoImplicit false

/-!
Small conditional arguments about incidence, authority and risk. Payoffs are in
the stated common units within each example. No moral or empirical premise is
inferred from the arithmetic.
-/
namespace Liberties

/-- Enough surplus to meet an emergency without cutting the keeper's reserve. -/
theorem surplus_rescue (stock reserve need : Nat) :
    (need ≤ stock ∧ reserve ≤ stock - need) ↔ reserve + need ≤ stock := by
  omega

/-- A common project has value v to the buyer and costs c to supply.
Two strictly interior prices benefit both sides but split the gain differently. -/
theorem contested_split (v c low high : Int)
    (a : c < low) (b : low < high) (d : high < v) :
    0 < low - c ∧ 0 < v - high ∧
    low - c < high - c ∧ v - high < v - low ∧
    low - c + (v - low) = high - c + (v - high) := by
  omega

/-- Underpaying a recruit changes who bears a fixed opportunity cost.
The saving and shortfall are both relative to the same voluntary wage. -/
theorem draft_incidence (civil wage stipend : Int) (underpaid : stipend < wage) :
    0 < wage - stipend ∧ (civil - stipend) - (civil - wage) = wage - stipend := by
  omega

/-- With one detection per ten attempts in expectation, even the maximum
collectible assessment fails to remove expected monetary gain below this bound. -/
theorem sanction_ceiling (gain assessment cap : Nat)
    (bound : assessment ≤ cap) (tooLow : cap < 10 * gain) :
    0 < 10 * gain - assessment := by
  omega

/-- A fixed cost to entering a rival labor market can absorb an apparent wage gap. -/
theorem entry_cost (product wage cost : Int) :
    (0 < product - wage - cost) ↔ wage + cost < product := by
  omega

/-- Two states generate the same public report. No classifier using only
that report can always identify the dishonest state and clear the honest one. -/
theorem hidden_action {Report : Type} (decision : Report → Bool)
    (honest dishonest : Report) (same : honest = dishonest) :
    ¬ (decision honest = false ∧ decision dishonest = true) := by
  intro verdicts
  have clean := verdicts.1
  rw [same, verdicts.2] at clean
  cases clean

/-- Along a route with no substitutes, one denial blocks an invitation. -/
theorem route_veto {Gate : Type} (permit : Gate → Prop) (g : Gate)
    (veto : ¬ permit g) : ¬ (∀ site, permit site) :=
  fun access => veto (access g)

/-- A fixed site levy cancels in a comparison of uses of an already retained
parcel. A levy on improvements can reverse the ranking. -/
theorem tax_margin (before after site improvement : Int) (benefit : before < after)
    (costly : after - before < improvement) :
    before - site < after - site ∧ after - site - improvement < before - site := by
  omega

/-- A buyer can wait until the competing offer appears while the worker
cannot pay a necessary bill, even when both may legally decline. -/
theorem waiting_threshold (cash bridge bill : Nat) (short : cash < bill) :
    (cash + bridge ≥ bill) ↔ (bridge ≥ bill - cash ∧ 0 < bridge) := by
  omega

/-- A drop from three currency units per purchase to two permits some
growth in purchases while still lowering aggregate outlay. -/
theorem spending_break_even (old extra : Nat) :
    (2 * (old + extra) < 3 * old) ↔ 2 * extra < old := by
  omega

/-- The debt left after collection differs when equally liable offenders
have unequal resources. No payment schedule is assumed. -/
theorem unpaid_balance (claim cash rich : Nat) (poor : cash < claim)
    (solvent : claim ≤ rich) : claim - rich = 0 ∧ 0 < claim - cash := by
  omega

/-- Symmetric requirements for local exit conflict with territorial finality
when a majority within the region is a minority in one district. -/
theorem nested_majorities (outerYes outerNo innerYes innerNo : Nat)
    (localVote : innerYes < innerNo)
    (margin : innerNo - innerYes < outerYes - outerNo) :
    outerNo + innerNo < outerYes + innerYes ∧ innerYes < innerNo := by
  omega

/-- For access policies, a method-specific change need not equal a change
in total incidents. The two categories must be disjoint and exhaustive. -/
theorem substitution_threshold (a b prevented displaced : Nat) (valid : prevented ≤ a) :
    a - prevented + (b + displaced) < a + b ↔ displaced < prevented := by
  omega

/-- A roster assigns one pool of medics to either of two simultaneous shifts.
Adequacy of the pool for each shift separately does not imply a joint assignment. -/
theorem double_booking (pool day night : Nat) (short : pool < day + night) :
    ¬ ∃ assigned : Nat, day ≤ assigned ∧ assigned ≤ pool ∧ night ≤ pool - assigned := by
  omega

/-- A rights violation confined to one essential gate denies a journey even
with an arbitrarily large number of compliant gates before it. -/
theorem last_gate (prior : Nat) :
    (∀ i : Nat, i < prior → i ≠ prior) ∧ ¬ (∀ i : Nat, i ≤ prior → i ≠ prior) := by
  exact ⟨fun _ h => Nat.ne_of_lt h, fun h => h prior (Nat.le_refl prior) rfl⟩

/-- Owner and applicant identify two possible persons. A name swap is
Boolean negation for both. In an emergency, the second rule widens access. -/
def strictTitle (owner applicant _emergency : Bool) : Bool := owner == applicant
def necessityTitle (owner applicant emergency : Bool) : Bool := owner == applicant || emergency

def symmetricRule (r : Bool → Bool → Bool → Bool) : Prop :=
  ∀ owner applicant emergency : Bool,
    r owner applicant emergency = r (!owner) (!applicant) emergency

/-- Two name-invariant rules agree outside emergencies but yield opposite
decisions for the other person's request in an emergency. -/
theorem emergency_exception :
    symmetricRule strictTitle ∧ symmetricRule necessityTitle ∧
    (∀ i j : Bool, strictTitle i j false = necessityTitle i j false) ∧
    strictTitle true false true ≠ necessityTitle true false true := by
  unfold symmetricRule
  decide

/-- Three possible social states in Sen's reading example. -/
inductive Reader where
  | nobody
  | ada
  | ben

/-- Personal decisions select nobody over Ada and Ben over nobody.
Unanimity selects Ada over Ben. A transitive irreflexive order is impossible. -/
theorem rights_cycle (above : Reader → Reader → Prop)
    (transitive : ∀ a b c, above a b → above b c → above a c)
    (irreflexive : ∀ a, ¬ above a a)
    (ada : above .nobody .ada) (ben : above .ben .nobody)
    (agreement : above .ada .ben) : False :=
  irreflexive .nobody (transitive _ _ _ (transitive _ _ _ ada agreement) ben)

/-- Authority to bear a duty and eligibility to benefit from it are
logically distinct predicates. Here a keeper alone can bear a duty. -/
inductive Party where
  | keeper
  | dependent

def capable (p : Party) : Prop := p = .keeper
def owesCare (p q : Party) : Prop := capable p ∧ q = .dependent

/-- This countermodel refutes a proposed implication, without assuming
that any actual animal possesses a specific legal right. -/
theorem dependent_claim :
    (∀ p q, owesCare p q → capable p) ∧
    ¬ (∀ p q, owesCare p q → capable q) := by
  refine ⟨fun _ _ h => h.1, ?_⟩
  intro all
  have wrong := all .keeper .dependent ⟨rfl, rfl⟩
  cases wrong

/-- Two families each gain b from one cleaning costing c. If one does it
and the other pays a whole-unit transfer, when can both strictly gain?
With zero outside payoffs, one unit must be left on each side. -/
theorem cleaning_transfer (b c : Nat) :
    (∃ transfer : Nat, c < b + transfer ∧ transfer < b) ↔
    c + 2 ≤ 2 * b := by
  constructor
  · rintro ⟨t, h, k⟩
    omega
  · intro h
    exact ⟨b - 1, by omega, by omega⟩

/-- Comparing two periods, reported harm may fall while hidden harm
rises. If the second-period hidden count is known only up to a cap,
this is the exact condition for a robust strict improvement. -/
theorem reporting_bound (oldReported oldHidden newReported cap : Nat) :
    (∀ h : Nat, h ≤ cap → newReported + h < oldReported + oldHidden) ↔
    newReported + cap < oldReported + oldHidden := by
  constructor
  · exact fun h => h cap (Nat.le_refl cap)
  · intro upper h allowed
    omega

/-- A monetary lottery has ten equally likely outcomes, one paying 60,
nine paying zero. Each ticket costs 10. Assign a fixed money-equivalent
enjoyment e and assume additive payoffs within the same person's choice. -/
def ticketSum (e : Int) : Int := (60 - 10 + e) + 9 * (0 - 10 + e)

theorem entertainment_threshold (e : Int) :
    (0 < ticketSum e ↔ 4 < e) ∧ (ticketSum e = 0 ↔ e = 4) := by
  unfold ticketSum
  omega

/-- In a subscription school each family would strictly prefer a
place at the posted fee to no place. Only signers get seats. A project
below threshold refunds everyone and leaves them indifferent. -/
def seatValue (threshold signed : Nat) : Nat := if threshold ≤ signed then 1 else 0

def enrollmentStable (population threshold signed : Nat) : Prop :=
  signed ≤ population ∧ (0 < signed → 0 ≤ seatValue threshold signed) ∧
  (signed < population → seatValue threshold (signed + 1) ≤ 0)

/-- A family outside the project can improve if signing secures a place.
All smaller stable counts are stalled coordination outcomes. -/
theorem school_stability (population threshold signed : Nat) (valid : signed ≤ population) :
    enrollmentStable population threshold signed ↔
    signed = population ∨ signed + 1 < threshold := by
  simp [enrollmentStable, seatValue]
  omega

/-- One farmer's extra pumping yields a private benefit of three and
imposes two units of cost on each of the two farmers, including the pumper. -/
def waterPay (own other : Nat) : Int :=
  3 * (own : Int) - 2 * ((own : Int) + other)

/-- Each farmer gains from a unilateral increase. If both raise use by
one unit, each loses relative to the starting profile. -/
theorem pumping_dilemma (a b : Nat) :
    waterPay a b < waterPay (a + 1) b ∧ waterPay b a < waterPay (b + 1) a ∧
    waterPay (a + 1) (b + 1) < waterPay a b ∧
    waterPay (b + 1) (a + 1) < waterPay b a := by
  unfold waterPay
  omega

/-- A measured loss decomposes into persuasion and obstruction with
no overlap. Only bounds on the persuasion part are known. -/
theorem loss_interval (total lower upper harm : Nat)
    (bounds : lower ≤ upper) (fits : upper ≤ total) :
    (∃ peaceful : Nat, lower ≤ peaceful ∧ peaceful ≤ upper ∧ total = peaceful + harm) ↔
    total - upper ≤ harm ∧ harm ≤ total - lower := by
  constructor
  · rintro ⟨p, h, k, e⟩
    omega
  · intro h
    exact ⟨total - harm, by omega, by omega, by omega⟩

/-- Distinct audiences under two overlapping announcements of sizes a and b.
The third option has a single audience of size c. -/
theorem audience_threshold (a b overlap c : Nat) (one : overlap ≤ a) (two : overlap ≤ b) :
    a ≤ a + b - overlap ∧ b ≤ a + b - overlap ∧
    ((c < a + b - overlap) ↔ c + overlap < a + b) := by
  omega

/-- Two tribunals choose whether to include a support duty. Both earn
a compatibility premium c for agreement. A positive d models a shared
intrinsic gain from omitting the duty. -/
def courtPay (c d : Nat) (duty other : Bool) : Nat :=
  (if duty = other then c else 0) + (if duty then 0 else d)

def strictStandard (c d : Nat) (duty : Bool) : Prop :=
  courtPay c d (!duty) duty < courtPay c d duty duty

/-- When compatibility matters more than the gain from omission,
both common standards resist a unilateral switch. -/
theorem rival_standards (c d : Nat) :
    (strictStandard c d true ∧ strictStandard c d false) ↔ d < c := by
  simp [strictStandard, courtPay]
  omega

end Liberties
`,ou=`import Std

set_option autoImplicit false

/-!
One interchangeable unit serves one use. For q + 1 units, uses 0 to q
are served. Losing one unit permits reassignment, so the owner can
give up the lowest-priority served use. Scores represent order alone.
-/
namespace Marginal

def mu (score : Nat → Nat) : Nat → Nat
  | 0 => score 0
  | i + 1 => min (mu score i) (score (i + 1))

/-- The marginal score is actually attained, and losing any other
served use would sacrifice a weakly higher priority. -/
theorem least_served (score : Nat → Nat) (i : Nat) :
    (∃ j, j ≤ i ∧ mu score i = score j) ∧
    (∀ j, j ≤ i → mu score i ≤ score j) := by
  induction i with
  | zero =>
    exact ⟨⟨0, Nat.le_refl _, rfl⟩, fun j h => by simp [Nat.eq_zero_of_le_zero h, mu]⟩
  | succ i ih =>
    obtain ⟨⟨k, hk, hval⟩, hall⟩ := ih
    rw [mu]
    constructor
    · by_cases h : mu score i ≤ score (i + 1)
      · exact ⟨k, Nat.le_succ_of_le hk, (Nat.min_eq_left h).trans hval⟩
      · exact ⟨i + 1, Nat.le_refl _, Nat.min_eq_right (by omega)⟩
    · intro j hj
      by_cases h : j = i + 1
      · rw [h]
        exact Nat.min_le_right _ _
      · exact Nat.le_trans (Nat.min_le_left _ _) (hall j (by omega))

/-- Extending the set of served uses cannot raise its minimum. -/
theorem diminishing (score : Nat → Nat) (i : Nat) :
    mu score (i + 1) ≤ mu score i := by
  rw [mu]
  exact Nat.min_le_left _ _

/-- A strict drop occurs precisely when the extra use ranks below
every use already served. -/
theorem strict_iff (score : Nat → Nat) (i : Nat) :
    mu score (i + 1) < mu score i ↔
    ∀ j, j ≤ i → score (i + 1) < score j := by
  obtain ⟨⟨k, hk, hval⟩, hall⟩ := least_served score i
  rw [mu]
  constructor
  · intro h j hj
    have := hall j hj
    omega
  · intro h
    have := h k hk
    omega

end Marginal
`,lu=`import Std

set_option autoImplicit false

/-!
Each statement is conditional on the small accounting model beside it.
Prices, demands and feasible alternatives are stipulated. None of the
statements estimates behavioral responses or compares personal welfare.
-/
namespace Markets

/-- A repair takes priority over planned production. Idle hours are interchangeable
with already occupied hours. Repairs cannot use more than the whole workforce. -/
theorem repair_displacement (planned idle repair : Nat) (fits : repair ≤ planned + idle) :
    let remaining := min planned (planned + idle - repair)
    planned - remaining = repair - idle ∧
    (remaining = planned ↔ repair ≤ idle) ∧
    remaining + repair = planned + min idle repair := by
  dsimp
  omega

/-- Two producers each need one indivisible lot. They bid up to receipts
less other outlays. A higher receipt alone need not win the lot. -/
theorem derived_bids (a b costA costB : Nat) (viableA : costA ≤ a) (viableB : costB ≤ b) :
    (b - costB < a - costA ↔ b + costA < a + costB) ∧
    (∀ p : Nat, costA + p ≤ a ↔ p ≤ a - costA) := by
  constructor
  · omega
  · intro p
    omega

/-- Each unit takes five hours in a general shop. A specialized line needs
a setup and two hours per unit. Count only strictly cheaper production. -/
theorem specialist_threshold (setup volume : Nat) :
    setup + 2 * volume < 5 * volume ↔ setup / 3 < volume := by
  omega

/-- A poorer person pays a fee to cut the richer person’s income.
The first comparison uses income alone. The second subtracts the income
gap from own income, with a weight of one. -/
theorem destructive_transfer (poor rich fee cut : Nat)
    (canPay : fee ≤ poor) (keepsOrder : poor + cut ≤ rich) :
    poor - fee ≤ poor ∧ poor - fee ≤ rich - cut ∧
    (((poor : Int) - fee - ((rich : Int) - cut - ((poor : Int) - fee))) >
      (poor : Int) - ((rich : Int) - poor) ↔ 2 * fee < cut) := by
  omega

/-- Two sources sell a physically identical aid package. A restricted
grant buys fewer complete packages exactly when the dearer quote exceeds
the budget at the unrestricted quantity. Quantities are indivisible. -/
theorem tied_packages (budget openPrice tiedPrice : Nat) (ht : 0 < tiedPrice) :
    budget / tiedPrice < budget / openPrice ↔ budget < (budget / openPrice) * tiedPrice := by
  exact Nat.div_lt_iff_lt_mul ht

/-- A pioneer incurs a fixed training loss. Benefits accrue to the pioneer
and to other workshops. With sums in present dollars, characterize when
the pioneer loses but their combined saving exceeds the loss. -/
theorem learning_gap (loss retained shared : Nat) :
    retained < loss ∧ loss < retained + shared ↔
      0 < loss - retained ∧ loss - retained < shared := by
  omega

/-- Domestic unit costs in hours are (2 cloth, 1 wine), foreign costs
(6 cloth, 2 wine). Home supplies cloth and receives wine. Both parties
compare with producing the same bundle locally and pay their own freight.
A strict improvement for both must be feasible in whole units of wine. -/
theorem comparative_advantage (cloth homeFreight foreignFreight : Nat) :
    (∃ wine : Nat, 2 * cloth + homeFreight < wine ∧
        2 * wine + foreignFreight < 6 * cloth) ↔
      2 * homeFreight + foreignFreight + 2 < 2 * cloth := by
  constructor
  · rintro ⟨wine, hHome, hForeign⟩
    omega
  · intro h
    exact ⟨2 * cloth + homeFreight + 1, by omega, by omega⟩

/-- Equal capital advanced, equal surplus per unit of wages and one turnover.
Each surplus equals the sector's wage bill. Splitting pooled surplus equally
preserves the total but disagrees with each local surplus if wages differ.
Use doubled amounts to allow half units. -/
theorem pooled_profit (wageA wageB : Nat) (different : wageA < wageB) :
    let twiceProfit := wageA + wageB
    2 * wageA < twiceProfit ∧ twiceProfit < 2 * wageB ∧
      twiceProfit + twiceProfit = 2 * wageA + 2 * wageB := by
  dsimp
  omega

/-- Each of two applicants adds value v and requires at least a or b.
A single posted wage applies to both. The cheapest feasible wage for
one worker is max a floor and for both is max b floor. -/
def one (v a floor : Nat) : Int := (v : Int) - max a floor
def both (v b floor : Nat) : Int := 2 * (v : Int) - 2 * (max b floor : Nat)

/-- Initially a single worker uniquely maximizes profit. At a floor equal
to the higher reservation wage, two uniquely maximize. Above value neither
hire pays. Choosing no hires earns zero throughout. -/
theorem hiring_reversal (v a b high : Nat) (order : a < b) (pays : b < v)
    (costly : v + a < 2 * b) (tooHigh : v < high) :
    (0 < one v a 0 ∧ both v b 0 < one v a 0) ∧
    (0 < both v b b ∧ one v a b < both v b b) ∧
    (one v a high < 0 ∧ both v b high < 0) := by
  unfold one both
  omega

/-- A shift earns gross pay, incurs travel costs and reduces a benefit.
The reduction is capped at the benefit on hand. -/
theorem benefit_cutoff (gross travel benefit clawback : Nat) :
    gross + (benefit - clawback) < travel + benefit ↔
      gross < travel + min benefit clawback := by
  omega

/-- For a fixed number
of imported units, split a specific duty between buyer and exporter.
Exporter concession is measured as the change from the old quote. -/
theorem tariff_incidence (units oldPrice newPrice duty : Nat)
    (concession : newPrice ≤ oldPrice) (passed : oldPrice ≤ newPrice + duty) :
    units * (newPrice + duty - oldPrice) + units * (oldPrice - newPrice) =
      units * duty := by
  rw [← Nat.mul_add]
  have h : (newPrice + duty - oldPrice) + (oldPrice - newPrice) = duty := by omega
  rw [h]

/-- At a given workplace a worker compares today's wage with a certain
future offer less search cost. The lump sum is kept under either choice.
A conditional payment alone reverses the strict ranking exactly in this band. -/
theorem search_incentive (now later cost lump benefit : Nat) :
    later + lump < now + cost + lump ∧
      now + cost + lump < later + benefit + lump ↔
      later < now + cost ∧ now + cost < later + benefit := by
  omega

/-- One hire adds value v. A rival must leave a worker strictly better off
after moving costs and retain strictly positive margin. Offers use whole units. -/
theorem poaching_offer (v wage move : Nat) :
    (∃ offer : Nat, wage + move < offer ∧ offer < v) ↔ wage + move + 1 < v := by
  constructor
  · rintro ⟨offer, worker, firm⟩
    omega
  · intro h
    exact ⟨wage + move + 1, by omega, h⟩

/-- A balanced plan supports retirees at fixed payments. Diverting a
contribution to personal accounts creates an equal funding gap at unchanged
numbers of contributors and beneficiaries. -/
theorem pension_transition (workers retirees payment diversion pension : Nat)
    (bounded : diversion ≤ payment) (balanced : workers * payment = retirees * pension) :
    retirees * pension - workers * (payment - diversion) = workers * diversion := by
  rw [← balanced, Nat.mul_sub]
  have := Nat.mul_le_mul_left workers bounded
  omega

/-- A water utility has two households whose first use is essential and
whose later uses have lower bids. Under willingness-to-pay rationing alone,
serving the lower bid and excluding a higher one is impossible. -/
theorem priority_conflict (essential luxury : Nat) (rank : essential ≤ luxury) :
    ¬ ∃ quote : Nat, quote ≤ essential ∧ luxury < quote := by
  omega

/-- Compare the cost of recycling with discarding plus sourcing fresh material.
All terms account for the same amount of recovered input. -/
theorem recycling_reversal (recycle discard virgin extraDamage : Nat)
    (privateChoice : discard + virgin < recycle) :
    recycle < discard + virgin + extraDamage ↔ recycle - (discard + virgin) < extraDamage := by
  omega

/-- A default contribution is partly offset by lower saving elsewhere.
If liquid saving cannot go below zero, the offset has an upper bound. -/
theorem automatic_saving (deposit liquid offset : Nat) (affordable : offset ≤ liquid) :
    (liquid < deposit + (liquid - offset) ↔ offset < deposit) ∧
      deposit - liquid ≤ deposit + (liquid - offset) - liquid := by
  omega

/-- A crew chooses between two destinations in two equally likely states.
Each letter is the catch revenue net of route costs. A signal reveals the
state before departure. Work with twice expected receipts to avoid division. -/
theorem information_value (a b c d : Int) :
    max (a + c) (b + d) ≤ max a b + max c d ∧
    (max (a + c) (b + d) < max a b + max c d ↔
      (a < b ∧ d < c) ∨ (b < a ∧ c < d)) := by
  omega

/-- Two ferry lines can hire one shared repair team costing fee. An agreement
needs a whole-unit cost allocation leaving both strictly better off than
their separate repair bills. Ticket sales and quality are fixed. -/
theorem shared_repairs (first second fee : Nat) (a : 0 < first) (b : 0 < second) :
    (∃ x y : Nat, x + y = fee ∧ x < first ∧ y < second) ↔ fee + 2 ≤ first + second := by
  constructor
  · rintro ⟨x, y, sum, oneBetter, twoBetter⟩
    omega
  · intro h
    exact ⟨min fee (first - 1), fee - min fee (first - 1), by omega, by omega, by omega⟩

/-- Five equal-probability repayment states. At the low quote safe and risky
borrowers apply in equal numbers. Safe borrowers repay in all five states.
Risky borrowers repay in four. Above the low quote only risky applicants
remain. Compare receipts per loan in tenths of a currency unit. -/
theorem credit_selection (low high : Nat) (higher : low < high) :
    (8 * high < 5 * low + 4 * low ↔ 8 * (high - low) < low) ∧
    (5 * low + 4 * low < 8 * high ↔ low < 8 * (high - low)) := by
  omega

/-- Cooks and drivers can work only within their occupation. There are as
many jobs as applicants in total. The number without a match after all
possible hires equals the absolute discrepancy in just the cooking market. -/
theorem occupation_gap (cooks drivers kitchens routes : Nat)
    (balanced : cooks + drivers = kitchens + routes) :
    cooks + drivers - (min cooks kitchens + min drivers routes) =
      (cooks - kitchens) + (kitchens - cooks) ∧
    (min cooks kitchens + min drivers routes = cooks + drivers ↔ cooks = kitchens) := by
  omega

/-- A person sells a claim to another resident for cash. Their balance
sheets contain no other items. The buyer then marks the claim at a new
market value. Separate the transfer price from the revaluation. -/
theorem transfer_wealth (cashA cashB price before after : Nat) (funded : price ≤ cashB) :
    let opening := cashA + before + cashB
    let closing := cashA + price + (cashB - price + after)
    (closing = opening ↔ before = after) ∧
    (opening < closing ↔ before < after) ∧ closing + before = opening + after := by
  dsimp
  omega

end Markets
`,cu=`import Std

set_option autoImplicit false

/-!
Each result isolates one claim about dated payments, reserves, or relative
prices. Amounts use natural numbers in the smallest accounting unit. Sums
on opposite sides of an inequality avoid truncating a negative net payoff.
-/
namespace Money

/-- An equal loan and deposit increase leaves the bank's book equity intact.
    Both book balances refer to the instant before withdrawals or defaults. -/
theorem deposit_creation (assets debts equity loan : Nat)
    (balanced : assets = debts + equity) :
    assets + loan = (debts + loan) + equity := by omega

/-- A seller exports one gold coin only if the foreign bid in silver exceeds
    the domestic parity plus shipment cost. This compares the two net receipts. -/
theorem export_threshold (bid parity freight : Nat) :
    parity < bid - freight ↔ parity + freight < bid := by omega

/-- After a cash withdrawal that can be honored, the uncovered face value
    of remaining deposits is unchanged, assuming no offsetting transaction. -/
theorem withdrawal_gap (claims cash paid : Nat) (liquid : paid ≤ cash) :
    (claims - paid) - (cash - paid) = claims - cash := by omega

/-- Every demand up to total claims can be paid from the vault iff all
    claims are covered. This excludes borrowing and sales of other assets. -/
theorem vault_coverage (cash claims : Nat) :
    (∀ demand : Nat, demand ≤ claims → demand ≤ cash) ↔ claims ≤ cash := by
  constructor
  · intro h
    exact h claims (Nat.le_refl _)
  · intro h demand allowed
    exact Nat.le_trans allowed h

/-- Pooling balances offsets unmatched interbank payments. At least one
    direction clears to zero under bilateral net settlement. -/
theorem clearing (outgoing incoming : Nat) :
    outgoing - incoming = 0 ∨ incoming - outgoing = 0 := by omega

/-- Which joint runs can a common reserve facility pay if either bank's
    surplus is transferable instantly and without cost? -/
theorem pooling (a b x y : Nat) :
    x + y ≤ a + b ↔ ∃ r s : Nat, r + s = a + b ∧ x ≤ r ∧ y ≤ s := by
  constructor
  · intro enough
    exact ⟨x, a + b - x, by omega, by omega, by omega⟩
  · rintro ⟨r, s, h, hx, hy⟩
    omega

/-- Selling a fixed nominal claim for real goods at a higher price buys
    strictly less in exact fractions. The comparison uses cross products. -/
theorem nominal_loss (claim oldPrice newPrice : Nat)
    (positive : 0 < claim) (base : 0 < oldPrice) (rise : oldPrice < newPrice) :
    0 < newPrice ∧ claim * oldPrice < claim * newPrice := by
  exact ⟨Nat.lt_trans base rise, Nat.mul_lt_mul_of_pos_left rise positive⟩

/-- Two parties owe fixed nominal amounts to each other. Which side
    gains from a higher price level depends on the larger nominal exposure.
    Compare the decline in debts with the decline in assets, after scaling
    both by the product of the old and new positive price levels. -/
theorem debtor_gain (debts assets oldPrice newPrice : Nat)
    (rise : oldPrice < newPrice) :
    assets * (newPrice - oldPrice) < debts * (newPrice - oldPrice) ↔ assets < debts := by
  have pos : 0 < newPrice - oldPrice := by omega
  constructor
  · intro h
    apply Nat.lt_of_not_ge
    intro h'
    exact (Nat.not_lt_of_ge (Nat.mul_le_mul_right _ h')) h
  · exact fun h => Nat.mul_lt_mul_of_pos_right h pos

/-- In a two-good basket, common changes in unit prices have opposite
    effects on expenditure. The basket grows dearer iff its rent increase
    outweighs its fuel savings. -/
theorem basket (rent fuel rentRise fuelFall homes litres : Nat) :
    rent * homes + (fuel + fuelFall) * litres <
        (rent + rentRise) * homes + fuel * litres ↔
    fuelFall * litres < rentRise * homes := by
  simp only [Nat.add_mul]
  omega

/-- Rescaling both income and all prices by the same positive factor
    preserves the affordable set, for every whole-number bundle. -/
theorem unit_change (income price quantity factor : Nat) (pos : 0 < factor) :
    (factor * price) * quantity ≤ factor * income ↔ price * quantity ≤ income := by
  rw [Nat.mul_assoc]
  exact ⟨fun h => Nat.le_of_mul_le_mul_left h pos, Nat.mul_le_mul_left _⟩

/-- For a fixed rent each year and constant discount factor, a perpetuity
    valued at V satisfies 100 * rent = rate * V. Positive rate makes this
    valuation unique whenever an integer solution exists. -/
theorem rent_unique (rent rate v w : Nat) (pos : 0 < rate)
    (a : rate * v = 100 * rent) (b : rate * w = 100 * rent) : v = w := by
  exact Nat.eq_of_mul_eq_mul_left pos (a.trans b.symm)

/-- With full reinvestment, a promised nominal gross factor splits
    into the real return and inflation only with the interaction term. -/
theorem gross_return (real inflation : Nat) :
    (100 + real) * (100 + inflation) =
      10000 + 100 * real + 100 * inflation + real * inflation := by
  simp only [Nat.add_mul, Nat.mul_add, Nat.mul_comm real 100]
  omega

/-- Compare A paying 100 now and 168 in two years with B paying 260 at
    year one. Gross factors in tenths convert all receipts into final units.
    The ranking reverses twice as the annual interest rate rises. -/
def terminalA (gross : Nat) := gross * gross + 168
def terminalB (gross : Nat) := 26 * gross

/-- A wins at 10 and 50 percent, B at 30 percent. -/
theorem technique_reversal :
    terminalB 11 < terminalA 11 ∧ terminalA 13 < terminalB 13 ∧
    terminalB 15 < terminalA 15 := by decide

/-- A fixed cost paid for storage and a physical loss both enter the
    break-even test. Prices are per unit and spoilage cannot exceed stock. -/
theorem carry_cost (stock loss now later fee : Nat) (h : loss ≤ stock) :
    stock * now + fee < (stock - loss) * later ↔
    stock * now + fee + loss * later < stock * later := by
  have account : (stock - loss) * later + loss * later = stock * later := by
    rw [← Nat.add_mul, Nat.sub_add_cancel h]
  omega

/-- At fixed supply, one more unit carried into winter removes exactly
    one unit from summer sales. Only the surviving stock reaches winter. -/
theorem storage_balance (harvest carry loss : Nat)
    (available : carry ≤ harvest) (spoiled : loss ≤ carry) :
    (harvest - carry) + (carry - loss) + loss = harvest := by omega

/-- With one flat rate applied to the whole base, a cut from 40 to 30
    percent funds itself iff the base grows by at least one third. -/
theorem tax_cut (before after : Nat) :
    40 * before ≤ 30 * after ↔ 4 * before ≤ 3 * after := by omega

/-- In a closed stock account, real investment must cover depreciation
    just to preserve the installed stock. -/
theorem replacement (initial worn built : Nat) (h : worn ≤ initial) :
    initial ≤ (initial - worn) + built ↔ worn ≤ built := by omega

/-- Given an input budget, public and private projects fit simultaneously
    iff the public use fits what the private use leaves unoccupied. -/
theorem spare_capacity (capacity privateUse publicUse : Nat)
    (feasible : privateUse ≤ capacity) :
    privateUse + publicUse ≤ capacity ↔ publicUse ≤ capacity - privateUse := by omega

/-- A lender with priority receives the smaller of the debt and proceeds.
    The residual owner obtains the rest, with no outside guarantee. -/
theorem seniority (proceeds face : Nat) :
    min proceeds face + (proceeds - face) = proceeds := by omega

/-- For two consecutive production stages whose work cannot overlap,
    the first stage must finish within the time left by the second. -/
theorem deadline (first second available : Nat) (h : second ≤ available) :
    first + second ≤ available ↔ first ≤ available - second := by omega

/-- Paying in stages is feasible when each earlier payment can be retained
    at no loss. Receiving the same amount early adds the option of consuming
    some now. Strict preference for this option is a separate premise. -/
theorem early_options (endowment later : Nat) (h : later ≤ endowment) :
    ∃ now : Nat, now + later = endowment := by exact ⟨endowment - later, by omega⟩

end Money
`,du=`import Std

set_option autoImplicit false

/-!
Two users of one input observe a common price. Each user has a private
integer cutoff and a demand schedule with unit slope until demand hits zero.
This is a conditional comparative static. It assumes the price change and
does not model how the market discovers it.
-/
namespace Prices

/-- Natural subtraction implements max(0, v - p). -/
def demand (v p : Nat) : Nat := v - p

def total (a b p : Nat) : Nat := demand a p + demand b p

/-- A user can economize by at most their original input use. -/
theorem local_cut (v p q : Nat) (h : p ≤ q) :
    demand v q + min (q - p) (demand v p) = demand v p := by
  unfold demand
  omega

/-- The response to a higher price can be computed locally at either site. -/
theorem total_nonincreasing (a b p q : Nat) (h : p ≤ q) :
    total a b q ≤ total a b p := by
  have ha := local_cut a p q h
  have hb := local_cut b p q h
  unfold total
  omega

/-- Up to both cutoffs, every one-unit increase saves two units in total. -/
theorem aggregate_cut (a b p q : Nat) (h : p ≤ q) (ha : q ≤ a) (hb : q ≤ b) :
    total a b q + 2 * (q - p) = total a b p := by
  unfold total demand
  omega

end Prices
`,uu=`import Std

set_option autoImplicit false

namespace Reasoning

/-- Two districts. Each has scores without and with a grant.
Only the first receives the grant. No spillovers. -/
structure World where
  firstOff : Nat
  firstOn : Nat
  secondOff : Nat
  secondOn : Nat

def observed (w : World) := (w.firstOn, w.secondOff)
def netEffect (w : World) : Int :=
  (w.firstOn : Int) + w.secondOn - w.firstOff - w.secondOff

/-- For every pair of positive observed scores there are nonnegative
counterfactual outcomes giving strictly opposite aggregate effects. -/
theorem missing_outcomes (x y : Nat) (hx : 0 < x) (hy : 0 < y) :
    ∃ a b : World, observed a = (x,y) ∧ observed b = (x,y) ∧
      0 < netEffect a ∧ netEffect b < 0 := by
  refine ⟨⟨0,x,y,y⟩, ⟨x,x,y,0⟩, rfl, rfl, ?_, ?_⟩ <;> unfold netEffect <;> simp_all

/-- Without a restriction relating future behavior to recorded cases,
even an exact history fits mutually inconsistent predictions. -/
theorem unseen_regime (history : Nat → Nat) (cutoff : Nat) :
    ∃ f g : Nat → Nat, (∀ t, t < cutoff → f t = history t ∧ g t = history t) ∧
      f cutoff ≠ g cutoff := by
  refine ⟨history, fun t => if t < cutoff then history t else history t + 1, ?_, ?_⟩
  · intro t h
    simp [h]
  · simp

/-- Savings go to the operator. A contractual penalty is a transfer.
External harm is a real loss. All three are in a chosen money metric.
The operator prefers a shortcut exactly when the saving exceeds the
penalty. The joint account loses exactly when harm exceeds the saving. -/
theorem hidden_quality (cost saving penalty harm : Nat) (feasible : saving ≤ cost) :
    (cost - saving + penalty < cost ∧ cost < cost - saving + harm) ↔
      penalty < saving ∧ saving < harm := by omega

/-- With freely transferable money and no other effects, a payment
leaving the loser whole and a strict gain after costs is feasible
exactly at this threshold. Actual payment is a separate premise. -/
theorem compensation_gap (gain loss expense : Nat) :
    (∃ transfer : Nat, loss ≤ transfer ∧ transfer + expense < gain) ↔
    loss + expense < gain := by
  constructor
  · rintro ⟨p,h,k⟩
    omega
  · intro h
    exact ⟨loss, Nat.le_refl _, h⟩

/-- A completed expenditure is common to the net payoffs from
finishing and abandoning. Salvage may differ from future resale value. -/
theorem sunk_cost (paid remaining resale salvage : Int) :
    salvage - paid < resale - remaining - paid ↔ remaining + salvage < resale := by omega

/-- There are three voters and three policies. Each policy triple gives the
scores assigned by the voters. The cyclic strict majorities hold even though
each voter compares ordinary integer scores. -/
def majority (a b : Nat × Nat × Nat) : Prop :=
  (b.1 < a.1 ∧ b.2.1 < a.2.1) ∨ (b.1 < a.1 ∧ b.2.2 < a.2.2) ∨
    (b.2.1 < a.2.1 ∧ b.2.2 < a.2.2)

theorem majority_cycle :
    ∃ a b c, majority a b ∧ majority b c ∧ majority c a := by
  refine ⟨(3,1,2), (2,3,1), (1,2,3), ?_⟩
  unfold majority
  decide

/-- Two legislators each get benefit b from their local project.
Each pays c for each project, including the other district's.
Both prefer the pair to nothing exactly when b exceeds twice c.
A third district facing both bills but no benefit still loses. -/
theorem vote_trade (b c : Nat) (hc : 0 < c) :
    (0 < (b : Int) - c - c ∧ (0 : Int) - c - c < 0) ↔ 2*c < b := by omega

/-- A service needs a threshold of identically sized unconditional
pledges. The largest number who can stay out while it succeeds is
bounded by the excess capacity of the full group. -/
theorem missing_pledges (members absent ticket cost : Nat) (h : absent ≤ members) :
    cost ≤ (members - absent) * ticket ↔ cost + absent * ticket ≤ members * ticket := by
  have he : (members - absent) * ticket + absent * ticket = members * ticket := by
    rw [← Nat.add_mul, Nat.sub_add_cancel h]
  omega

/-- The probability of a decisive vote is 1 in d. An individual values
the outcome at b and pays c for perfect information. The second account
also includes fixed expressive benefits e. All inputs are whole units. -/
theorem informed_vote (d b c e : Nat) (hd : 0 < d) :
    (b ≤ d*c ∧ d*c < b + d*e) ↔
    (b ≤ d*c ∧ d*c - b < d*e ∧ 0 < e) := by
  have h : 0 < d*e ↔ 0 < e := by
    constructor
    · intro he
      apply Classical.byContradiction
      intro hneg
      have hz : e = 0 := by omega
      simp [hz] at he
    · exact Nat.mul_pos hd
  omega

/-- Two insurers can each save b from immediate suppression. If one
provider must pay the entire dispatch cost c, neither has a strict
unilateral incentive although their combined saving covers the cost. -/
theorem dispatch_coordination (b c : Nat) :
    (b ≤ c ∧ ∃ x y : Nat, x ≤ b ∧ y ≤ b ∧ x + y = c) ↔
      b ≤ c ∧ c ≤ 2*b := by
  constructor
  · rintro ⟨h,x,y,hx,hy,hc⟩
    omega
  · rintro ⟨h,k⟩
    exact ⟨h, b, c - b, by omega⟩

/-- A driver changes sides at a boundary if one operator deviates.
The operator gains g from a local standard but loses k on each
of n journeys that must change. Only internalized costs enter. -/
theorem common_rule (gain journeys switching : Nat) :
    (∀ n, journeys ≤ n → gain ≤ n * switching) ↔ gain ≤ journeys * switching := by
  constructor
  · exact fun h => h journeys (Nat.le_refl _)
  · exact fun h _ hn => Nat.le_trans h (Nat.mul_le_mul_right switching hn)

/-- Two investments A and B have identical receipts apart from a
future benefit of B. Only a fraction k/d of that benefit is privately
saleable. Compare increments after multiplying by the positive d. -/
theorem resale_wedge (cost benefit k d : Nat) (hd : 0 < d) :
    (k * benefit < d * cost ∧ d * cost < d * benefit) ↔
      (k * benefit < d * cost ∧ cost < benefit) := by
  rw [Nat.mul_lt_mul_left hd]

/-- At a common price, sellers' reservation prices
bound the bids of buyers in opposite directions. A single price can
support exchange exactly when the two closed intervals overlap. -/
theorem common_quote (seller buyer nextSeller nextBuyer : Nat) :
    (∃ p : Nat, seller ≤ p ∧ p ≤ buyer ∧ p ≤ nextSeller ∧ nextBuyer ≤ p) ↔
      max seller nextBuyer ≤ min buyer nextSeller := by
  constructor
  · rintro ⟨p,h1,h2,h3,h4⟩
    omega
  · intro h
    exact ⟨max seller nextBuyer, by omega⟩

/-- If a two-input production technique needs l units of labor and
m of material, profitable use does not imply up-front feasibility. -/
theorem profitable_but_unfunded (labor materials : Nat) (h : 0 < labor + materials) :
    ∃ cash receipts : Nat, cash < labor + materials ∧ labor + materials < receipts := by
  exact ⟨0, labor + materials + 1, h, by omega⟩

/-- Error decomposition for a proxy measure. The recorded ranking can
reverse exactly when the advantage in measurement error beats the real gap. -/
theorem proxy_reversal (a b errorA errorB : Int) :
    b + errorB < a + errorA ↔ b - a < errorA - errorB := by omega

/-- Starting from an accepted fallback, a one-step departure that
preserves the fallback adds a choice without lowering the best
attainable score. If it destroys the fallback the conclusion need not hold. -/
theorem retained_exit (old trial : Nat) :
    old ≤ max old trial ∧ (max old trial = old ↔ trial ≤ old) ∧
      (trial < old → trial < max old trial) := by omega

/-- For two candidate arrangements with rectangular ranges of losses,
A has strictly lower loss under every combination exactly when its
upper bound is below B's lower bound. Correlated possibilities may
permit stronger conclusions than this rectangular uncertainty set. -/
theorem robust_comparison (a b c d : Nat) (h : a ≤ b) (k : c ≤ d) :
    (∀ x y : Nat, a ≤ x → x ≤ b → c ≤ y → y ≤ d → x < y) ↔ b < c := by
  constructor
  · intro f
    exact f b c h (Nat.le_refl _) (Nat.le_refl _) k
  · intro f x y h1 h2 h3 h4
    omega

/-- A productive stock loses wear each year and receives a replacement.
At constant rates a flat inventory requires replacement equal to wear.
Allowing negative stocks in the accounting identity avoids truncation. -/
def stock (start wear replacement : Int) : Nat → Int
  | 0 => start
  | t + 1 => stock start wear replacement t - wear + replacement

theorem capital_upkeep (start wear replacement : Int) :
    (∀ n, stock start wear replacement n = start) ↔ replacement = wear := by
  constructor
  · intro steady
    have h := steady 1
    simp [stock] at h
    omega
  · intro equal n
    induction n with
    | zero => rfl
    | succ n ih => rw [stock, ih]; omega

/-- Two participants who all prefer a shared convention
only when others use it. If each unilateral deviation costs x while
success would pay y, both uniform choices can resist unilateral changes. -/
def matching (x y : Nat) (me other : Bool) : Int :=
  if me then (if other then y else -(x : Int)) else 0

theorem coordination_trap (x y : Nat) (cost : 0 < x) (benefit : 0 < y) :
    matching x y true false < matching x y false false ∧
    matching x y false true < matching x y true true ∧
    matching x y false false < matching x y true true := by
  simp [matching, cost, benefit]

/-- A publicized forecast of a binary action cannot be correct in every
case if a particular recipient always chooses the opposite action. -/
theorem reflexive_forecast (respond : Bool → Bool)
    (contrary : ∀ predicted, respond predicted = !predicted) :
    ¬ ∃ p, respond p = p := by
  rintro ⟨p,h⟩
  rw [contrary] at h
  cases p <;> contradiction

end Reasoning
`,hu=`import Std

set_option autoImplicit false

/-!
A one-shot assurance contract for a shared road. All parties know the
other pledges, including the sponsor's seed. Everyone may use the road.
The option is to pledge a fixed amount or pass. All pledges are collected
in full at the threshold. Below it they are returned without cost.
Any surplus is set aside and gives no extra benefit in this period.
-/
namespace Roads

/-- An escrow releases a given amount exactly when total promises suffice. -/
def release (cost total amount : Nat) : Nat :=
  if cost ≤ total then amount else 0

/-- The household values a completed repair in dollars and pays its pledge. -/
def net (cost others value pledge : Nat) : Int :=
  (release cost (others + pledge) value : Int) - release cost (others + pledge) pledge

/-- The change in this household's payoff from pledging instead of passing. -/
def gain (cost others value pledge : Nat) : Int :=
  net cost others value pledge - net cost others value 0

/-- Even a valuable project collects nothing when this pledge cannot close the gap. -/
theorem refund_if_short (cost others value pledge : Nat)
    (short : others + pledge < cost) :
    release cost (others + pledge) (others + pledge) = 0 ∧
    release cost (others + pledge) pledge = 0 ∧
    gain cost others value pledge = 0 := by
  have alone : others < cost := by omega
  simp [gain, net, release, Nat.not_le.mpr short, Nat.not_le.mpr alone]

/-- A pledge helps its maker strictly exactly when it changes the outcome
and the value of the repair exceeds the payment. -/
theorem pivotal_gain (cost others value pledge : Nat) :
    0 < gain cost others value pledge ↔
    others < cost ∧ cost ≤ others + pledge ∧ pledge < value := by
  unfold gain net release
  split <;> split <;> omega

/-- Once others cover the cost, the household gets the same benefit either way.
Paying a positive pledge sacrifices exactly its amount. -/
theorem free_rider (cost others value pledge : Nat) (covered : cost ≤ others) :
    gain cost others value pledge = -(pledge : Int) := by
  have enough : cost ≤ others + pledge := by omega
  simp [gain, net, release, enough, covered]
  omega

/-- A larger seed cannot undo funding with the same household pledges.
This says nothing about changes in the pledges people choose to make. -/
theorem seed_monotone (cost households seed larger : Nat)
    (increase : seed ≤ larger) (covered : cost ≤ households + seed) :
    cost ≤ households + larger := by
  omega

/- Ten households decide simultaneously without a sponsor. All value the
repair at $150. Each can pledge $100 or pass. For a unilateral deviation,
hold the other nine choices fixed. Only the number of other signers matters. -/
def signGain (others : Nat) : Int := gain 800 (others * 100) 150 100

/-- At k signatures a signer faces k − 1 other signatures and a passer faces k.
Check each type only if present. No one can profit by switching actions. -/
def nash (k : Nat) : Prop :=
  k ≤ 10 ∧
  (0 < k → 0 ≤ signGain (k - 1)) ∧
  (k < 10 → signGain k ≤ 0)

/-- Every household would strictly lose by switching its own action. -/
def strictNash (k : Nat) : Prop :=
  k ≤ 10 ∧
  (0 < k → 0 < signGain (k - 1)) ∧
  (k < 10 → signGain k < 0)

private theorem incentive (others : Nat) :
    (0 < signGain others ↔ others = 7) ∧ (signGain others < 0 ↔ 8 ≤ others) := by
  unfold signGain gain net release
  split <;> split <;> omega

/-- With at most six signatures, even the next signature triggers a refund.
At seven a passer wants to join. Above eight a signer wants to withdraw. -/
theorem nash_iff (k : Nat) : nash k ↔ k ≤ 6 ∨ k = 8 := by
  have signer := incentive (k - 1)
  have passer := incentive k
  unfold nash
  omega

/-- With exactly eight signatures, every signer is pivotal and both passers
already receive the benefit. The identities of the eight signers can vary. -/
theorem strict_nash_iff (k : Nat) : strictNash k ↔ k = 8 := by
  have signer := incentive (k - 1)
  have passer := incentive k
  unfold strictNash
  omega

end Roads
`,pu=`import Std

set_option autoImplicit false

/-! Legal and ethical tests are conditional rules. The predicates do not
establish who ought to have authority, legal title or moral standing. -/
namespace Standing

/-- Only one lane reaches the home. A permanent easement can replace
ad hoc permission. The external veto is a distinct constraint. -/
def privateRoute (invite permit easement : Bool) := invite && (permit || easement)
def entry (invite permit easement veto : Bool) :=
  privateRoute invite permit easement && !veto

theorem route_veto (i p e v : Bool) :
    privateRoute i p e = true ∧ entry i p e v = false ↔
    i = true ∧ (p = true ∨ e = true) ∧ v = true := by
  cases i <;> cases p <;> cases e <;> cases v <;> decide

theorem route_easement (p : Bool) : entry true p true false = true := by
  cases p <;> rfl

/-- A risk-neutral model of monetary deterrence. Recovery and the award
are in tens of crowns, p in tenths. The illicit gain is 100 crowns. -/
def expected (p award available : Int) := p * min award available

theorem remedy_threshold (p award available : Int) (hp : 0 ≤ p) :
    100 ≤ expected p award available ↔ 100 ≤ p * award ∧ 100 ≤ p * available := by
  unfold expected
  by_cases h : award ≤ available
  · rw [Int.min_eq_left h]
    have := Int.mul_le_mul_of_nonneg_left h hp
    omega
  · have hl : available ≤ award := by omega
    rw [Int.min_eq_right hl]
    have := Int.mul_le_mul_of_nonneg_left hl hp
    omega

theorem remedy_ceiling (p award available more : Int)
    (h : available ≤ award) (hm : 0 ≤ more) :
    expected p (award + more) available = expected p award available := by
  unfold expected
  rw [Int.min_eq_right (by omega : available ≤ award + more), Int.min_eq_right h]

/-- A replacement invoice is always presented. A separate service warranty
covers a later failure. The narrow deception rule requires nonperformance,
knowledge of falsity and reliance, with all other elements assumed. -/
def deception (installed knowing reliance : Bool) :=
  !installed && knowing && reliance

theorem invoice_test (i k r : Bool) :
    deception i k r = true ↔ i = false ∧ k = true ∧ r = true := by
  simp [deception, and_assoc]

theorem invoice_independent (failed : Bool) :
    ∃ i k r : Bool, deception i k r ≠ failed := by
  cases failed
  · exact ⟨false, true, true, by decide⟩
  · exact ⟨true, false, false, by decide⟩

/-- Equal exposures. Before counts of the chosen outcome were 50 and
40. The untreated change can differ by an unknown signed deviation. -/
def untreated (control deviation : Int) := 50 + (control - 40) + deviation
def effect (observed control deviation : Int) := observed - untreated control deviation

theorem trend_sign (observed control deviation : Int) :
    effect observed control deviation < 0 ↔
      (observed - 50) - (control - 40) < deviation := by
  unfold effect untreated
  omega

theorem trend_ambiguity (observed control bound : Int) :
    effect observed control bound < 0 ∧ 0 < effect observed control (-bound) ↔
      -bound < effect observed control 0 ∧ effect observed control 0 < bound := by
  unfold effect untreated
  omega

/-- Three distinct proposed grounds for protection. A ground and the
ability to bear duties need not apply to the same individuals. -/
def hybrid (sentient agent human : Bool) := sentient || agent || human

theorem standing_separation (s a h : Bool) :
    hybrid s a h = true ∧ a = false ↔
      (s = true ∨ h = true) ∧ a = false := by
  cases a <;> simp [hybrid]

theorem standing_counterexample :
    ¬ (∀ s a h : Bool, hybrid s a h = true → a = true) := by
  intro rule
  have contra := rule true false false rfl
  contradiction

/-- Sen's profile. Scores for nobody, Ada and Ben reading must differ.
The three switches impose N > A, B > N and A > B respectively. -/
def admissible (ada ben unanimous : Bool) (n a b : Nat) : Bool :=
  (!ada || decide (a < n)) && (!ben || decide (n < b)) && (!unanimous || decide (b < a))

def orders : List (Nat × Nat × Nat) :=
  [(3,2,1), (3,1,2), (2,3,1), (1,3,2), (2,1,3), (1,2,3)]

def accepted (ada ben unanimous : Bool) : Nat :=
  (orders.filter fun (n,a,b) => admissible ada ben unanimous n a b).length

theorem liberty_cycle (n a b : Nat) : admissible true true true n a b = false := by
  simp [admissible]
  omega

theorem liberty_orders (x y z : Bool) :
    accepted x y z = 0 ↔ x = true ∧ y = true ∧ z = true := by
  cases x <;> cases y <;> cases z <;> decide

theorem liberty_relax :
    accepted false true true = 1 ∧ accepted true false true = 1 ∧
    accepted true true false = 1 := by decide

end Standing
`;class q extends Error{constructor(e,n){var a="KaTeX parse error: "+e,r,i,s=n&&n.loc;if(s&&s.start<=s.end){var l=s.lexer.input;r=s.start,i=s.end,r===l.length?a+=" at end of input: ":a+=" at position "+(r+1)+": ";var c=l.slice(r,i).replace(/[^]/g,"$&̲"),h;r>15?h="…"+l.slice(r-15,r):h=l.slice(0,r);var m;i+15<l.length?m=l.slice(i,i+15)+"…":m=l.slice(i),a+=h+c+m}super(a),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,q.prototype),this.position=r,r!=null&&i!=null&&(this.length=i-r),this.rawMessage=e}}var mu=/([A-Z])/g,fu=t=>t.replace(mu,"-$1").toLowerCase(),vu={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},gu=/[&><"']/g,Ie=t=>String(t).replace(gu,e=>vu[e]),ar=t=>t.type==="ordgroup"||t.type==="color"?t.body.length===1?ar(t.body[0]):t:t.type==="font"?ar(t.body):t,bu=new Set(["mathord","textord","atom"]),Nt=t=>bu.has(ar(t).type),yu=t=>{var e=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);return e?e[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1])?null:e[1].toLowerCase():"_relative"},_i={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:t=>"#"+t},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(t,e)=>(e.push(t),e)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:t=>Math.max(0,t),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:t=>Math.max(0,t),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:t=>Math.max(0,t),cli:"-e, --max-expand <n>",cliProcessor:t=>t==="Infinity"?1/0:parseInt(t)},globalGroup:{type:"boolean",cli:!1}};function wu(t){if(typeof t!="string")return t.enum[0];switch(t){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function xu(t){if(t.default!==void 0)return t.default;var e=Array.isArray(t.type)?t.type[0]:t.type;return wu(e)}function ku(t,e,n,a){var r=n[e];t[e]=r!==void 0?a.processor?a.processor(r):r:xu(a)}class Ns{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var n of Object.keys(_i)){var a=_i[n];a&&ku(this,n,e,a)}}reportNonstrict(e,n,a){var r=this.strict;if(typeof r=="function"&&(r=r(e,n,a)),!(!r||r==="ignore")){if(r===!0||r==="error")throw new q("LaTeX-incompatible input and strict mode is set to 'error': "+(n+" ["+e+"]"),a);r==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]"))}}useStrictBehavior(e,n,a){var r=this.strict;if(typeof r=="function")try{r=r(e,n,a)}catch{r="error"}return!r||r==="ignore"?!1:r===!0||r==="error"?!0:r==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]")),!1)}isTrusted(e){if("url"in e&&e.url&&!e.protocol){var n=yu(e.url);if(n==null)return!1;e.protocol=n}var a=typeof this.trust=="function"?this.trust(e):this.trust;return!!a}}class Rt{constructor(e,n,a){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=n,this.cramped=a}sup(){return ct[$u[this.id]]}sub(){return ct[Su[this.id]]}fracNum(){return ct[Au[this.id]]}fracDen(){return ct[Tu[this.id]]}cramp(){return ct[Cu[this.id]]}text(){return ct[Nu[this.id]]}isTight(){return this.size>=2}}var Es=0,dr=1,Tn=2,$t=3,$a=4,Je=5,On=6,ze=7,ct=[new Rt(Es,0,!1),new Rt(dr,0,!0),new Rt(Tn,1,!1),new Rt($t,1,!0),new Rt($a,2,!1),new Rt(Je,2,!0),new Rt(On,3,!1),new Rt(ze,3,!0)],$u=[$a,Je,$a,Je,On,ze,On,ze],Su=[Je,Je,Je,Je,ze,ze,ze,ze],Au=[Tn,$t,$a,Je,On,ze,On,ze],Tu=[$t,$t,Je,Je,ze,ze,ze,ze],Cu=[dr,dr,$t,$t,Je,Je,ze,ze],Nu=[Es,dr,Tn,$t,Tn,$t,Tn,$t],Q={DISPLAY:ct[Es],TEXT:ct[Tn],SCRIPT:ct[$a],SCRIPTSCRIPT:ct[On]},Ri=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function Eu(t){for(var e=0;e<Ri.length;e++)for(var n=Ri[e],a=0;a<n.blocks.length;a++){var r=n.blocks[a];if(t>=r[0]&&t<=r[1])return n.name}return null}var rr=[];Ri.forEach(t=>t.blocks.forEach(e=>rr.push(...e)));function Q0(t){for(var e=0;e<rr.length;e+=2)if(t>=rr[e]&&t<=rr[e+1])return!0;return!1}var ye=t=>t+" "+t,hn=80,Mu=function(e,n){return"M95,"+(622+e+n)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+" -"+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},Iu=function(e,n){return"M263,"+(601+e+n)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},_u=function(e,n){return"M983 "+(10+e+n)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},Ru=function(e,n){return"M424,"+(2398+e+n)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+n+`
h400000v`+(40+e)+"h-400000z"},qu=function(e,n){return"M473,"+(2713+e+n)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+n+"h400000v"+(40+e)+"H1017.7z"},Lu=function(e){var n=e/2;return"M400000 "+e+" H0 L"+n+" 0 l65 45 L145 "+(e-80)+" H400000z"},zu=function(e,n,a){var r=a-54-n-e;return"M702 "+(e+n)+"H400000"+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+n+"H400000v"+(40+e)+"H742z"},Ou=function(e,n,a){n=1e3*n;var r="";switch(e){case"sqrtMain":r=Mu(n,hn);break;case"sqrtSize1":r=Iu(n,hn);break;case"sqrtSize2":r=_u(n,hn);break;case"sqrtSize3":r=Ru(n,hn);break;case"sqrtSize4":r=qu(n,hn);break;case"sqrtTall":r=zu(n,hn,a)}return r},Bu=function(e,n){switch(e){case"⎜":return ye("M291 0 H417 V"+n+" H291z");case"∣":return ye("M145 0 H188 V"+n+" H145z");case"∥":return ye("M145 0 H188 V"+n+" H145z")+ye("M367 0 H410 V"+n+" H367z");case"⎟":return ye("M457 0 H583 V"+n+" H457z");case"⎢":return ye("M319 0 H403 V"+n+" H319z");case"⎥":return ye("M263 0 H347 V"+n+" H263z");case"⎪":return ye("M384 0 H504 V"+n+" H384z");case"⏐":return ye("M312 0 H355 V"+n+" H312z");case"‖":return ye("M257 0 H300 V"+n+" H257z")+ye("M478 0 H521 V"+n+" H478z");default:return""}},vo={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:ye("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:ye("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:ye("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:ye("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:ye("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:ye("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:ye("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:ye("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Du=function(e,n){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+n+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+n+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+n+" v1759 h84z";case"vert":return"M145 15 v585 v"+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+n+" v585 h43z";case"doublevert":return"M145 15 v585 v"+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+n+` v585 h43z
M367 15 v585 v`+n+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-n+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+n+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+n+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+n+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+n+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+n+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v602 h84z
M403 1759 V0 H319 V1759 v`+n+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+n+` v602 h84z
M347 1759 V0 h-84 V1759 v`+n+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(n+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(n+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(n+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(n+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function Fu(t){return"toText"in t}class Gn{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){for(var e="",n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e}toText(){return this.children.map(e=>{if(Fu(e))return e.toText();throw new Error("Expected MathDomNode with toText, got "+e.constructor.name)}).join("")}}var qi={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},Hu={ex:!0,em:!0,mu:!0},Y0=function(e){return typeof e!="string"&&(e=e.unit),e in qi||e in Hu||e==="ex"},se=function(e,n){var a;if(e.unit in qi)a=qi[e.unit]/n.fontMetrics().ptPerEm/n.sizeMultiplier;else if(e.unit==="mu")a=n.fontMetrics().cssEmPerMu;else{var r;if(n.style.isTight()?r=n.havingStyle(n.style.text()):r=n,e.unit==="ex")a=r.fontMetrics().xHeight;else if(e.unit==="em")a=r.fontMetrics().quad;else throw new q("Invalid unit: '"+e.unit+"'");r!==n&&(a*=r.sizeMultiplier/n.sizeMultiplier)}return Math.min(e.number*a,n.maxSize)},z=function(e){return+e.toFixed(4)+"em"},Ht=function(e){return e.filter(n=>n).join(" ")},Ms=function(e){var n="";for(var a of Object.keys(e)){var r=e[a];r!==void 0&&(n+=fu(a)+":"+r+";")}return n},V0=function(e,n,a){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=a||{},n){n.style.isTight()&&this.classes.push("mtight");var r=n.getColor();r&&(this.style.color=r)}},X0=function(e){var n=document.createElement(e);n.className=Ht(this.classes),Object.assign(n.style,this.style);for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n},Pu=/[\s"'>/=\x00-\x1f]/,K0=function(e){var n="<"+e;this.classes.length&&(n+=' class="'+Ie(Ht(this.classes))+'"');var a=Ms(this.style);a&&(n+=' style="'+Ie(a)+'"');for(var r of Object.keys(this.attributes)){if(Pu.test(r))throw new q("Invalid attribute name '"+r+"'");n+=" "+r+'="'+Ie(this.attributes[r])+'"'}n+=">";for(var i=0;i<this.children.length;i++)n+=this.children[i].toMarkup();return n+="</"+e+">",n};class Qn{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,V0.call(this,e,a,r),this.children=n||[]}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return X0.call(this,"span")}toMarkup(){return K0.call(this,"span")}}class Nr{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,V0.call(this,n,r),this.children=a||[],this.setAttribute("href",e)}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return X0.call(this,"a")}toMarkup(){return K0.call(this,"a")}}class ju{constructor(e,n,a){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=n,this.src=e,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=a}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement("img");return e.src=this.src,e.alt=this.alt,e.className="mord",Object.assign(e.style,this.style),e}toMarkup(){var e='<img src="'+Ie(this.src)+'"'+(' alt="'+Ie(this.alt)+'"'),n=Ms(this.style);return n&&(e+=' style="'+Ie(n)+'"'),e+="'/>",e}}var Wu={î:"ı̂",ï:"ı̈",í:"ı́",ì:"ı̀"};class We{constructor(e,n,a,r,i,s,l,c){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=n||0,this.depth=a||0,this.italic=r||0,this.skew=i||0,this.width=s||0,this.classes=l||[],this.style=c||{},this.maxFontSize=0;var h=Eu(this.text.charCodeAt(0));h&&this.classes.push(h+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=Wu[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),n=null;return this.italic>0&&(n=document.createElement("span"),n.style.marginRight=z(this.italic)),this.classes.length>0&&(n=n||document.createElement("span"),n.className=Ht(this.classes)),Object.keys(this.style).length>0&&(n=n||document.createElement("span"),Object.assign(n.style,this.style)),n?(n.appendChild(e),n):e}toMarkup(){var e=!1,n="<span";this.classes.length&&(e=!0,n+=' class="',n+=Ie(Ht(this.classes)),n+='"');var a="";this.italic>0&&(a+="margin-right:"+z(this.italic)+";"),a+=Ms(this.style),a&&(e=!0,n+=' style="'+Ie(a)+'"');var r=Ie(this.text);return e?(n+=">",n+=r,n+="</span>",n):r}}class St{constructor(e,n){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=n||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var n of Object.keys(this.attributes))e+=" "+n+'="'+Ie(this.attributes[n])+'"';e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</svg>",e}}class Pt{constructor(e,n){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=n}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"path");return this.alternate?n.setAttribute("d",this.alternate):n.setAttribute("d",vo[this.pathName]),n}toMarkup(){return this.alternate?'<path d="'+Ie(this.alternate)+'"/>':'<path d="'+Ie(vo[this.pathName])+'"/>'}}class Li{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"line");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);return n}toMarkup(){var e="<line";for(var n of Object.keys(this.attributes))e+=" "+n+'="'+Ie(this.attributes[n])+'"';return e+="/>",e}}function Uu(t){if(t instanceof We)return t;throw new Error("Expected symbolNode but got "+String(t)+".")}function Gu(t){if(t instanceof Qn)return t;throw new Error("Expected span<HtmlDomNode> but got "+String(t)+".")}var Qu=t=>t instanceof Qn||t instanceof Nr||t instanceof Gn,dt={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},ja={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},go={Å:"A",Ð:"D",Þ:"o",å:"a",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};function Yu(t,e){dt[t]=e}function Is(t,e,n){if(!dt[e])throw new Error("Font metrics not found for font: "+e+".");var a=t.charCodeAt(0),r=dt[e][a];if(!r&&t[0]in go&&(a=go[t[0]].charCodeAt(0),r=dt[e][a]),!r&&n==="text"&&Q0(a)&&(r=dt[e][77]),r)return{depth:r[0],height:r[1],italic:r[2],skew:r[3],width:r[4]}}var ni={};function Vu(t){var e;if(t>=5?e=0:t>=3?e=1:e=2,!ni[e]){var n=ni[e]={cssEmPerMu:ja.quad[e]/18};for(var a in ja)ja.hasOwnProperty(a)&&(n[a]=ja[a][e])}return ni[e]}var ne={math:{},text:{}};function o(t,e,n,a,r,i){ne[t][r]={font:e,group:n,replace:a},i&&a&&(ne[t][a]=ne[t][r])}var d="math",I="text",u="main",y="ams",ae="accent-token",H="bin",Oe="close",Yn="inner",U="mathord",ve="op-token",Ge="open",qa="punct",x="rel",Et="spacing",$="textord";o(d,u,x,"≡","\\equiv",!0);o(d,u,x,"≺","\\prec",!0);o(d,u,x,"≻","\\succ",!0);o(d,u,x,"∼","\\sim",!0);o(d,u,x,"⊥","\\perp");o(d,u,x,"⪯","\\preceq",!0);o(d,u,x,"⪰","\\succeq",!0);o(d,u,x,"≃","\\simeq",!0);o(d,u,x,"∣","\\mid",!0);o(d,u,x,"≪","\\ll",!0);o(d,u,x,"≫","\\gg",!0);o(d,u,x,"≍","\\asymp",!0);o(d,u,x,"∥","\\parallel");o(d,u,x,"⋈","\\bowtie",!0);o(d,u,x,"⌣","\\smile",!0);o(d,u,x,"⊑","\\sqsubseteq",!0);o(d,u,x,"⊒","\\sqsupseteq",!0);o(d,u,x,"≐","\\doteq",!0);o(d,u,x,"⌢","\\frown",!0);o(d,u,x,"∋","\\ni",!0);o(d,u,x,"∝","\\propto",!0);o(d,u,x,"⊢","\\vdash",!0);o(d,u,x,"⊣","\\dashv",!0);o(d,u,x,"∋","\\owns");o(d,u,qa,".","\\ldotp");o(d,u,qa,"⋅","\\cdotp");o(d,u,qa,"⋅","·");o(I,u,$,"⋅","·");o(d,u,$,"#","\\#");o(I,u,$,"#","\\#");o(d,u,$,"&","\\&");o(I,u,$,"&","\\&");o(d,u,$,"ℵ","\\aleph",!0);o(d,u,$,"∀","\\forall",!0);o(d,u,$,"ℏ","\\hbar",!0);o(d,u,$,"∃","\\exists",!0);o(d,u,$,"∇","\\nabla",!0);o(d,u,$,"♭","\\flat",!0);o(d,u,$,"ℓ","\\ell",!0);o(d,u,$,"♮","\\natural",!0);o(d,u,$,"♣","\\clubsuit",!0);o(d,u,$,"℘","\\wp",!0);o(d,u,$,"♯","\\sharp",!0);o(d,u,$,"♢","\\diamondsuit",!0);o(d,u,$,"ℜ","\\Re",!0);o(d,u,$,"♡","\\heartsuit",!0);o(d,u,$,"ℑ","\\Im",!0);o(d,u,$,"♠","\\spadesuit",!0);o(d,u,$,"§","\\S",!0);o(I,u,$,"§","\\S");o(d,u,$,"¶","\\P",!0);o(I,u,$,"¶","\\P");o(d,u,$,"†","\\dag");o(I,u,$,"†","\\dag");o(I,u,$,"†","\\textdagger");o(d,u,$,"‡","\\ddag");o(I,u,$,"‡","\\ddag");o(I,u,$,"‡","\\textdaggerdbl");o(d,u,Oe,"⎱","\\rmoustache",!0);o(d,u,Ge,"⎰","\\lmoustache",!0);o(d,u,Oe,"⟯","\\rgroup",!0);o(d,u,Ge,"⟮","\\lgroup",!0);o(d,u,H,"∓","\\mp",!0);o(d,u,H,"⊖","\\ominus",!0);o(d,u,H,"⊎","\\uplus",!0);o(d,u,H,"⊓","\\sqcap",!0);o(d,u,H,"∗","\\ast");o(d,u,H,"⊔","\\sqcup",!0);o(d,u,H,"◯","\\bigcirc",!0);o(d,u,H,"∙","\\bullet",!0);o(d,u,H,"‡","\\ddagger");o(d,u,H,"≀","\\wr",!0);o(d,u,H,"⨿","\\amalg");o(d,u,H,"&","\\And");o(d,u,x,"⟵","\\longleftarrow",!0);o(d,u,x,"⇐","\\Leftarrow",!0);o(d,u,x,"⟸","\\Longleftarrow",!0);o(d,u,x,"⟶","\\longrightarrow",!0);o(d,u,x,"⇒","\\Rightarrow",!0);o(d,u,x,"⟹","\\Longrightarrow",!0);o(d,u,x,"↔","\\leftrightarrow",!0);o(d,u,x,"⟷","\\longleftrightarrow",!0);o(d,u,x,"⇔","\\Leftrightarrow",!0);o(d,u,x,"⟺","\\Longleftrightarrow",!0);o(d,u,x,"↦","\\mapsto",!0);o(d,u,x,"⟼","\\longmapsto",!0);o(d,u,x,"↗","\\nearrow",!0);o(d,u,x,"↩","\\hookleftarrow",!0);o(d,u,x,"↪","\\hookrightarrow",!0);o(d,u,x,"↘","\\searrow",!0);o(d,u,x,"↼","\\leftharpoonup",!0);o(d,u,x,"⇀","\\rightharpoonup",!0);o(d,u,x,"↙","\\swarrow",!0);o(d,u,x,"↽","\\leftharpoondown",!0);o(d,u,x,"⇁","\\rightharpoondown",!0);o(d,u,x,"↖","\\nwarrow",!0);o(d,u,x,"⇌","\\rightleftharpoons",!0);o(d,y,x,"≮","\\nless",!0);o(d,y,x,"","\\@nleqslant");o(d,y,x,"","\\@nleqq");o(d,y,x,"⪇","\\lneq",!0);o(d,y,x,"≨","\\lneqq",!0);o(d,y,x,"","\\@lvertneqq");o(d,y,x,"⋦","\\lnsim",!0);o(d,y,x,"⪉","\\lnapprox",!0);o(d,y,x,"⊀","\\nprec",!0);o(d,y,x,"⋠","\\npreceq",!0);o(d,y,x,"⋨","\\precnsim",!0);o(d,y,x,"⪹","\\precnapprox",!0);o(d,y,x,"≁","\\nsim",!0);o(d,y,x,"","\\@nshortmid");o(d,y,x,"∤","\\nmid",!0);o(d,y,x,"⊬","\\nvdash",!0);o(d,y,x,"⊭","\\nvDash",!0);o(d,y,x,"⋪","\\ntriangleleft");o(d,y,x,"⋬","\\ntrianglelefteq",!0);o(d,y,x,"⊊","\\subsetneq",!0);o(d,y,x,"","\\@varsubsetneq");o(d,y,x,"⫋","\\subsetneqq",!0);o(d,y,x,"","\\@varsubsetneqq");o(d,y,x,"≯","\\ngtr",!0);o(d,y,x,"","\\@ngeqslant");o(d,y,x,"","\\@ngeqq");o(d,y,x,"⪈","\\gneq",!0);o(d,y,x,"≩","\\gneqq",!0);o(d,y,x,"","\\@gvertneqq");o(d,y,x,"⋧","\\gnsim",!0);o(d,y,x,"⪊","\\gnapprox",!0);o(d,y,x,"⊁","\\nsucc",!0);o(d,y,x,"⋡","\\nsucceq",!0);o(d,y,x,"⋩","\\succnsim",!0);o(d,y,x,"⪺","\\succnapprox",!0);o(d,y,x,"≆","\\ncong",!0);o(d,y,x,"","\\@nshortparallel");o(d,y,x,"∦","\\nparallel",!0);o(d,y,x,"⊯","\\nVDash",!0);o(d,y,x,"⋫","\\ntriangleright");o(d,y,x,"⋭","\\ntrianglerighteq",!0);o(d,y,x,"","\\@nsupseteqq");o(d,y,x,"⊋","\\supsetneq",!0);o(d,y,x,"","\\@varsupsetneq");o(d,y,x,"⫌","\\supsetneqq",!0);o(d,y,x,"","\\@varsupsetneqq");o(d,y,x,"⊮","\\nVdash",!0);o(d,y,x,"⪵","\\precneqq",!0);o(d,y,x,"⪶","\\succneqq",!0);o(d,y,x,"","\\@nsubseteqq");o(d,y,H,"⊴","\\unlhd");o(d,y,H,"⊵","\\unrhd");o(d,y,x,"↚","\\nleftarrow",!0);o(d,y,x,"↛","\\nrightarrow",!0);o(d,y,x,"⇍","\\nLeftarrow",!0);o(d,y,x,"⇏","\\nRightarrow",!0);o(d,y,x,"↮","\\nleftrightarrow",!0);o(d,y,x,"⇎","\\nLeftrightarrow",!0);o(d,y,x,"△","\\vartriangle");o(d,y,$,"ℏ","\\hslash");o(d,y,$,"▽","\\triangledown");o(d,y,$,"◊","\\lozenge");o(d,y,$,"Ⓢ","\\circledS");o(d,y,$,"®","\\circledR");o(I,y,$,"®","\\circledR");o(d,y,$,"∡","\\measuredangle",!0);o(d,y,$,"∄","\\nexists");o(d,y,$,"℧","\\mho");o(d,y,$,"Ⅎ","\\Finv",!0);o(d,y,$,"⅁","\\Game",!0);o(d,y,$,"‵","\\backprime");o(d,y,$,"▲","\\blacktriangle");o(d,y,$,"▼","\\blacktriangledown");o(d,y,$,"■","\\blacksquare");o(d,y,$,"⧫","\\blacklozenge");o(d,y,$,"★","\\bigstar");o(d,y,$,"∢","\\sphericalangle",!0);o(d,y,$,"∁","\\complement",!0);o(d,y,$,"ð","\\eth",!0);o(I,u,$,"ð","ð");o(d,y,$,"╱","\\diagup");o(d,y,$,"╲","\\diagdown");o(d,y,$,"□","\\square");o(d,y,$,"□","\\Box");o(d,y,$,"◊","\\Diamond");o(d,y,$,"¥","\\yen",!0);o(I,y,$,"¥","\\yen",!0);o(d,y,$,"✓","\\checkmark",!0);o(I,y,$,"✓","\\checkmark");o(d,y,$,"ℶ","\\beth",!0);o(d,y,$,"ℸ","\\daleth",!0);o(d,y,$,"ℷ","\\gimel",!0);o(d,y,$,"ϝ","\\digamma",!0);o(d,y,$,"ϰ","\\varkappa");o(d,y,Ge,"┌","\\@ulcorner",!0);o(d,y,Oe,"┐","\\@urcorner",!0);o(d,y,Ge,"└","\\@llcorner",!0);o(d,y,Oe,"┘","\\@lrcorner",!0);o(d,y,x,"≦","\\leqq",!0);o(d,y,x,"⩽","\\leqslant",!0);o(d,y,x,"⪕","\\eqslantless",!0);o(d,y,x,"≲","\\lesssim",!0);o(d,y,x,"⪅","\\lessapprox",!0);o(d,y,x,"≊","\\approxeq",!0);o(d,y,H,"⋖","\\lessdot");o(d,y,x,"⋘","\\lll",!0);o(d,y,x,"≶","\\lessgtr",!0);o(d,y,x,"⋚","\\lesseqgtr",!0);o(d,y,x,"⪋","\\lesseqqgtr",!0);o(d,y,x,"≑","\\doteqdot");o(d,y,x,"≓","\\risingdotseq",!0);o(d,y,x,"≒","\\fallingdotseq",!0);o(d,y,x,"∽","\\backsim",!0);o(d,y,x,"⋍","\\backsimeq",!0);o(d,y,x,"⫅","\\subseteqq",!0);o(d,y,x,"⋐","\\Subset",!0);o(d,y,x,"⊏","\\sqsubset",!0);o(d,y,x,"≼","\\preccurlyeq",!0);o(d,y,x,"⋞","\\curlyeqprec",!0);o(d,y,x,"≾","\\precsim",!0);o(d,y,x,"⪷","\\precapprox",!0);o(d,y,x,"⊲","\\vartriangleleft");o(d,y,x,"⊴","\\trianglelefteq");o(d,y,x,"⊨","\\vDash",!0);o(d,y,x,"⊪","\\Vvdash",!0);o(d,y,x,"⌣","\\smallsmile");o(d,y,x,"⌢","\\smallfrown");o(d,y,x,"≏","\\bumpeq",!0);o(d,y,x,"≎","\\Bumpeq",!0);o(d,y,x,"≧","\\geqq",!0);o(d,y,x,"⩾","\\geqslant",!0);o(d,y,x,"⪖","\\eqslantgtr",!0);o(d,y,x,"≳","\\gtrsim",!0);o(d,y,x,"⪆","\\gtrapprox",!0);o(d,y,H,"⋗","\\gtrdot");o(d,y,x,"⋙","\\ggg",!0);o(d,y,x,"≷","\\gtrless",!0);o(d,y,x,"⋛","\\gtreqless",!0);o(d,y,x,"⪌","\\gtreqqless",!0);o(d,y,x,"≖","\\eqcirc",!0);o(d,y,x,"≗","\\circeq",!0);o(d,y,x,"≜","\\triangleq",!0);o(d,y,x,"∼","\\thicksim");o(d,y,x,"≈","\\thickapprox");o(d,y,x,"⫆","\\supseteqq",!0);o(d,y,x,"⋑","\\Supset",!0);o(d,y,x,"⊐","\\sqsupset",!0);o(d,y,x,"≽","\\succcurlyeq",!0);o(d,y,x,"⋟","\\curlyeqsucc",!0);o(d,y,x,"≿","\\succsim",!0);o(d,y,x,"⪸","\\succapprox",!0);o(d,y,x,"⊳","\\vartriangleright");o(d,y,x,"⊵","\\trianglerighteq");o(d,y,x,"⊩","\\Vdash",!0);o(d,y,x,"∣","\\shortmid");o(d,y,x,"∥","\\shortparallel");o(d,y,x,"≬","\\between",!0);o(d,y,x,"⋔","\\pitchfork",!0);o(d,y,x,"∝","\\varpropto");o(d,y,x,"◀","\\blacktriangleleft");o(d,y,x,"∴","\\therefore",!0);o(d,y,x,"∍","\\backepsilon");o(d,y,x,"▶","\\blacktriangleright");o(d,y,x,"∵","\\because",!0);o(d,y,x,"⋘","\\llless");o(d,y,x,"⋙","\\gggtr");o(d,y,H,"⊲","\\lhd");o(d,y,H,"⊳","\\rhd");o(d,y,x,"≂","\\eqsim",!0);o(d,u,x,"⋈","\\Join");o(d,y,x,"≑","\\Doteq",!0);o(d,y,H,"∔","\\dotplus",!0);o(d,y,H,"∖","\\smallsetminus");o(d,y,H,"⋒","\\Cap",!0);o(d,y,H,"⋓","\\Cup",!0);o(d,y,H,"⩞","\\doublebarwedge",!0);o(d,y,H,"⊟","\\boxminus",!0);o(d,y,H,"⊞","\\boxplus",!0);o(d,y,H,"⋇","\\divideontimes",!0);o(d,y,H,"⋉","\\ltimes",!0);o(d,y,H,"⋊","\\rtimes",!0);o(d,y,H,"⋋","\\leftthreetimes",!0);o(d,y,H,"⋌","\\rightthreetimes",!0);o(d,y,H,"⋏","\\curlywedge",!0);o(d,y,H,"⋎","\\curlyvee",!0);o(d,y,H,"⊝","\\circleddash",!0);o(d,y,H,"⊛","\\circledast",!0);o(d,y,H,"⋅","\\centerdot");o(d,y,H,"⊺","\\intercal",!0);o(d,y,H,"⋒","\\doublecap");o(d,y,H,"⋓","\\doublecup");o(d,y,H,"⊠","\\boxtimes",!0);o(d,y,x,"⇢","\\dashrightarrow",!0);o(d,y,x,"⇠","\\dashleftarrow",!0);o(d,y,x,"⇇","\\leftleftarrows",!0);o(d,y,x,"⇆","\\leftrightarrows",!0);o(d,y,x,"⇚","\\Lleftarrow",!0);o(d,y,x,"↞","\\twoheadleftarrow",!0);o(d,y,x,"↢","\\leftarrowtail",!0);o(d,y,x,"↫","\\looparrowleft",!0);o(d,y,x,"⇋","\\leftrightharpoons",!0);o(d,y,x,"↶","\\curvearrowleft",!0);o(d,y,x,"↺","\\circlearrowleft",!0);o(d,y,x,"↰","\\Lsh",!0);o(d,y,x,"⇈","\\upuparrows",!0);o(d,y,x,"↿","\\upharpoonleft",!0);o(d,y,x,"⇃","\\downharpoonleft",!0);o(d,u,x,"⊶","\\origof",!0);o(d,u,x,"⊷","\\imageof",!0);o(d,y,x,"⊸","\\multimap",!0);o(d,y,x,"↭","\\leftrightsquigarrow",!0);o(d,y,x,"⇉","\\rightrightarrows",!0);o(d,y,x,"⇄","\\rightleftarrows",!0);o(d,y,x,"↠","\\twoheadrightarrow",!0);o(d,y,x,"↣","\\rightarrowtail",!0);o(d,y,x,"↬","\\looparrowright",!0);o(d,y,x,"↷","\\curvearrowright",!0);o(d,y,x,"↻","\\circlearrowright",!0);o(d,y,x,"↱","\\Rsh",!0);o(d,y,x,"⇊","\\downdownarrows",!0);o(d,y,x,"↾","\\upharpoonright",!0);o(d,y,x,"⇂","\\downharpoonright",!0);o(d,y,x,"⇝","\\rightsquigarrow",!0);o(d,y,x,"⇝","\\leadsto");o(d,y,x,"⇛","\\Rrightarrow",!0);o(d,y,x,"↾","\\restriction");o(d,u,$,"‘","`");o(d,u,$,"$","\\$");o(I,u,$,"$","\\$");o(I,u,$,"$","\\textdollar");o(d,u,$,"%","\\%");o(I,u,$,"%","\\%");o(d,u,$,"_","\\_");o(I,u,$,"_","\\_");o(I,u,$,"_","\\textunderscore");o(d,u,$,"∠","\\angle",!0);o(d,u,$,"∞","\\infty",!0);o(d,u,$,"′","\\prime");o(d,u,$,"△","\\triangle");o(d,u,$,"Γ","\\Gamma",!0);o(d,u,$,"Δ","\\Delta",!0);o(d,u,$,"Θ","\\Theta",!0);o(d,u,$,"Λ","\\Lambda",!0);o(d,u,$,"Ξ","\\Xi",!0);o(d,u,$,"Π","\\Pi",!0);o(d,u,$,"Σ","\\Sigma",!0);o(d,u,$,"Υ","\\Upsilon",!0);o(d,u,$,"Φ","\\Phi",!0);o(d,u,$,"Ψ","\\Psi",!0);o(d,u,$,"Ω","\\Omega",!0);o(d,u,$,"A","Α");o(d,u,$,"B","Β");o(d,u,$,"E","Ε");o(d,u,$,"Z","Ζ");o(d,u,$,"H","Η");o(d,u,$,"I","Ι");o(d,u,$,"K","Κ");o(d,u,$,"M","Μ");o(d,u,$,"N","Ν");o(d,u,$,"O","Ο");o(d,u,$,"P","Ρ");o(d,u,$,"T","Τ");o(d,u,$,"X","Χ");o(d,u,$,"¬","\\neg",!0);o(d,u,$,"¬","\\lnot");o(d,u,$,"⊤","\\top");o(d,u,$,"⊥","\\bot");o(d,u,$,"∅","\\emptyset");o(d,y,$,"∅","\\varnothing");o(d,u,U,"α","\\alpha",!0);o(d,u,U,"β","\\beta",!0);o(d,u,U,"γ","\\gamma",!0);o(d,u,U,"δ","\\delta",!0);o(d,u,U,"ϵ","\\epsilon",!0);o(d,u,U,"ζ","\\zeta",!0);o(d,u,U,"η","\\eta",!0);o(d,u,U,"θ","\\theta",!0);o(d,u,U,"ι","\\iota",!0);o(d,u,U,"κ","\\kappa",!0);o(d,u,U,"λ","\\lambda",!0);o(d,u,U,"μ","\\mu",!0);o(d,u,U,"ν","\\nu",!0);o(d,u,U,"ξ","\\xi",!0);o(d,u,U,"ο","\\omicron",!0);o(d,u,U,"π","\\pi",!0);o(d,u,U,"ρ","\\rho",!0);o(d,u,U,"σ","\\sigma",!0);o(d,u,U,"τ","\\tau",!0);o(d,u,U,"υ","\\upsilon",!0);o(d,u,U,"ϕ","\\phi",!0);o(d,u,U,"χ","\\chi",!0);o(d,u,U,"ψ","\\psi",!0);o(d,u,U,"ω","\\omega",!0);o(d,u,U,"ε","\\varepsilon",!0);o(d,u,U,"ϑ","\\vartheta",!0);o(d,u,U,"ϖ","\\varpi",!0);o(d,u,U,"ϱ","\\varrho",!0);o(d,u,U,"ς","\\varsigma",!0);o(d,u,U,"φ","\\varphi",!0);o(d,u,H,"∗","*",!0);o(d,u,H,"+","+");o(d,u,H,"−","-",!0);o(d,u,H,"⋅","\\cdot",!0);o(d,u,H,"∘","\\circ",!0);o(d,u,H,"÷","\\div",!0);o(d,u,H,"±","\\pm",!0);o(d,u,H,"×","\\times",!0);o(d,u,H,"∩","\\cap",!0);o(d,u,H,"∪","\\cup",!0);o(d,u,H,"∖","\\setminus",!0);o(d,u,H,"∧","\\land");o(d,u,H,"∨","\\lor");o(d,u,H,"∧","\\wedge",!0);o(d,u,H,"∨","\\vee",!0);o(d,u,$,"√","\\surd");o(d,u,Ge,"⟨","\\langle",!0);o(d,u,Ge,"∣","\\lvert");o(d,u,Ge,"∥","\\lVert");o(d,u,Oe,"?","?");o(d,u,Oe,"!","!");o(d,u,Oe,"⟩","\\rangle",!0);o(d,u,Oe,"∣","\\rvert");o(d,u,Oe,"∥","\\rVert");o(d,u,x,"=","=");o(d,u,x,":",":");o(d,u,x,"≈","\\approx",!0);o(d,u,x,"≅","\\cong",!0);o(d,u,x,"≥","\\ge");o(d,u,x,"≥","\\geq",!0);o(d,u,x,"←","\\gets");o(d,u,x,">","\\gt",!0);o(d,u,x,"∈","\\in",!0);o(d,u,x,"","\\@not");o(d,u,x,"⊂","\\subset",!0);o(d,u,x,"⊃","\\supset",!0);o(d,u,x,"⊆","\\subseteq",!0);o(d,u,x,"⊇","\\supseteq",!0);o(d,y,x,"⊈","\\nsubseteq",!0);o(d,y,x,"⊉","\\nsupseteq",!0);o(d,u,x,"⊨","\\models");o(d,u,x,"←","\\leftarrow",!0);o(d,u,x,"≤","\\le");o(d,u,x,"≤","\\leq",!0);o(d,u,x,"<","\\lt",!0);o(d,u,x,"→","\\rightarrow",!0);o(d,u,x,"→","\\to");o(d,y,x,"≱","\\ngeq",!0);o(d,y,x,"≰","\\nleq",!0);o(d,u,Et," ","\\ ");o(d,u,Et," ","\\space");o(d,u,Et," ","\\nobreakspace");o(I,u,Et," ","\\ ");o(I,u,Et," "," ");o(I,u,Et," ","\\space");o(I,u,Et," ","\\nobreakspace");o(d,u,Et,"","\\nobreak");o(d,u,Et,"","\\allowbreak");o(d,u,qa,",",",");o(d,u,qa,";",";");o(d,y,H,"⊼","\\barwedge",!0);o(d,y,H,"⊻","\\veebar",!0);o(d,u,H,"⊙","\\odot",!0);o(d,u,H,"⊕","\\oplus",!0);o(d,u,H,"⊗","\\otimes",!0);o(d,u,$,"∂","\\partial",!0);o(d,u,H,"⊘","\\oslash",!0);o(d,y,H,"⊚","\\circledcirc",!0);o(d,y,H,"⊡","\\boxdot",!0);o(d,u,H,"△","\\bigtriangleup");o(d,u,H,"▽","\\bigtriangledown");o(d,u,H,"†","\\dagger");o(d,u,H,"⋄","\\diamond");o(d,u,H,"⋆","\\star");o(d,u,H,"◃","\\triangleleft");o(d,u,H,"▹","\\triangleright");o(d,u,Ge,"{","\\{");o(I,u,$,"{","\\{");o(I,u,$,"{","\\textbraceleft");o(d,u,Oe,"}","\\}");o(I,u,$,"}","\\}");o(I,u,$,"}","\\textbraceright");o(d,u,Ge,"{","\\lbrace");o(d,u,Oe,"}","\\rbrace");o(d,u,Ge,"[","\\lbrack",!0);o(I,u,$,"[","\\lbrack",!0);o(d,u,Oe,"]","\\rbrack",!0);o(I,u,$,"]","\\rbrack",!0);o(d,u,Ge,"(","\\lparen",!0);o(d,u,Oe,")","\\rparen",!0);o(I,u,$,"<","\\textless",!0);o(I,u,$,">","\\textgreater",!0);o(d,u,Ge,"⌊","\\lfloor",!0);o(d,u,Oe,"⌋","\\rfloor",!0);o(d,u,Ge,"⌈","\\lceil",!0);o(d,u,Oe,"⌉","\\rceil",!0);o(d,u,$,"\\","\\backslash");o(d,u,$,"∣","|");o(d,u,$,"∣","\\vert");o(I,u,$,"|","\\textbar",!0);o(d,u,$,"∥","\\|");o(d,u,$,"∥","\\Vert");o(I,u,$,"∥","\\textbardbl");o(I,u,$,"~","\\textasciitilde");o(I,u,$,"\\","\\textbackslash");o(I,u,$,"^","\\textasciicircum");o(d,u,x,"↑","\\uparrow",!0);o(d,u,x,"⇑","\\Uparrow",!0);o(d,u,x,"↓","\\downarrow",!0);o(d,u,x,"⇓","\\Downarrow",!0);o(d,u,x,"↕","\\updownarrow",!0);o(d,u,x,"⇕","\\Updownarrow",!0);o(d,u,ve,"∐","\\coprod");o(d,u,ve,"⋁","\\bigvee");o(d,u,ve,"⋀","\\bigwedge");o(d,u,ve,"⨄","\\biguplus");o(d,u,ve,"⋂","\\bigcap");o(d,u,ve,"⋃","\\bigcup");o(d,u,ve,"∫","\\int");o(d,u,ve,"∫","\\intop");o(d,u,ve,"∬","\\iint");o(d,u,ve,"∭","\\iiint");o(d,u,ve,"∏","\\prod");o(d,u,ve,"∑","\\sum");o(d,u,ve,"⨂","\\bigotimes");o(d,u,ve,"⨁","\\bigoplus");o(d,u,ve,"⨀","\\bigodot");o(d,u,ve,"∮","\\oint");o(d,u,ve,"∯","\\oiint");o(d,u,ve,"∰","\\oiiint");o(d,u,ve,"⨆","\\bigsqcup");o(d,u,ve,"∫","\\smallint");o(I,u,Yn,"…","\\textellipsis");o(d,u,Yn,"…","\\mathellipsis");o(I,u,Yn,"…","\\ldots",!0);o(d,u,Yn,"…","\\ldots",!0);o(d,u,Yn,"⋯","\\@cdots",!0);o(d,u,Yn,"⋱","\\ddots",!0);o(d,u,$,"⋮","\\varvdots");o(I,u,$,"⋮","\\varvdots");o(d,u,ae,"ˊ","\\acute");o(d,u,ae,"ˋ","\\grave");o(d,u,ae,"¨","\\ddot");o(d,u,ae,"~","\\tilde");o(d,u,ae,"ˉ","\\bar");o(d,u,ae,"˘","\\breve");o(d,u,ae,"ˇ","\\check");o(d,u,ae,"^","\\hat");o(d,u,ae,"⃗","\\vec");o(d,u,ae,"˙","\\dot");o(d,u,ae,"˚","\\mathring");o(d,u,U,"","\\@imath");o(d,u,U,"","\\@jmath");o(d,u,$,"ı","ı");o(d,u,$,"ȷ","ȷ");o(I,u,$,"ı","\\i",!0);o(I,u,$,"ȷ","\\j",!0);o(I,u,$,"ß","\\ss",!0);o(I,u,$,"æ","\\ae",!0);o(I,u,$,"œ","\\oe",!0);o(I,u,$,"ø","\\o",!0);o(I,u,$,"Æ","\\AE",!0);o(I,u,$,"Œ","\\OE",!0);o(I,u,$,"Ø","\\O",!0);o(I,u,ae,"ˊ","\\'");o(I,u,ae,"ˋ","\\`");o(I,u,ae,"ˆ","\\^");o(I,u,ae,"˜","\\~");o(I,u,ae,"ˉ","\\=");o(I,u,ae,"˘","\\u");o(I,u,ae,"˙","\\.");o(I,u,ae,"¸","\\c");o(I,u,ae,"˚","\\r");o(I,u,ae,"ˇ","\\v");o(I,u,ae,"¨",'\\"');o(I,u,ae,"˝","\\H");o(I,u,ae,"◯","\\textcircled");var Z0={"--":!0,"---":!0,"``":!0,"''":!0};o(I,u,$,"–","--",!0);o(I,u,$,"–","\\textendash");o(I,u,$,"—","---",!0);o(I,u,$,"—","\\textemdash");o(I,u,$,"‘","`",!0);o(I,u,$,"‘","\\textquoteleft");o(I,u,$,"’","'",!0);o(I,u,$,"’","\\textquoteright");o(I,u,$,"“","``",!0);o(I,u,$,"“","\\textquotedblleft");o(I,u,$,"”","''",!0);o(I,u,$,"”","\\textquotedblright");o(d,u,$,"°","\\degree",!0);o(I,u,$,"°","\\degree");o(I,u,$,"°","\\textdegree",!0);o(d,u,$,"£","\\pounds");o(d,u,$,"£","\\mathsterling",!0);o(I,u,$,"£","\\pounds");o(I,u,$,"£","\\textsterling",!0);o(d,y,$,"✠","\\maltese");o(I,y,$,"✠","\\maltese");var bo='0123456789/@."';for(var ai=0;ai<bo.length;ai++){var yo=bo.charAt(ai);o(d,u,$,yo,yo)}var wo='0123456789!@*()-=+";:?/.,';for(var ri=0;ri<wo.length;ri++){var xo=wo.charAt(ri);o(I,u,$,xo,xo)}var ur="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(var ii=0;ii<ur.length;ii++){var Wa=ur.charAt(ii);o(d,u,U,Wa,Wa),o(I,u,$,Wa,Wa)}o(d,y,$,"C","ℂ");o(I,y,$,"C","ℂ");o(d,y,$,"H","ℍ");o(I,y,$,"H","ℍ");o(d,y,$,"N","ℕ");o(I,y,$,"N","ℕ");o(d,y,$,"P","ℙ");o(I,y,$,"P","ℙ");o(d,y,$,"Q","ℚ");o(I,y,$,"Q","ℚ");o(d,y,$,"R","ℝ");o(I,y,$,"R","ℝ");o(d,y,$,"Z","ℤ");o(I,y,$,"Z","ℤ");o(d,u,U,"h","ℎ");o(I,u,U,"h","ℎ");var G;for(var _e=0;_e<ur.length;_e++){var oe=ur.charAt(_e);G=String.fromCharCode(55349,56320+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56372+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56424+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56580+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56684+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56736+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56788+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56840+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56944+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),_e<26&&(G=String.fromCharCode(55349,56632+_e),o(d,u,U,oe,G),o(I,u,$,oe,G),G=String.fromCharCode(55349,56476+_e),o(d,u,U,oe,G),o(I,u,$,oe,G))}G="𝕜";o(d,u,U,"k",G);o(I,u,$,"k",G);for(var Qt=0;Qt<10;Qt++){var qt=Qt.toString();G=String.fromCharCode(55349,57294+Qt),o(d,u,U,qt,G),o(I,u,$,qt,G),G=String.fromCharCode(55349,57314+Qt),o(d,u,U,qt,G),o(I,u,$,qt,G),G=String.fromCharCode(55349,57324+Qt),o(d,u,U,qt,G),o(I,u,$,qt,G),G=String.fromCharCode(55349,57334+Qt),o(d,u,U,qt,G),o(I,u,$,qt,G)}var zi="ÐÞþ";for(var si=0;si<zi.length;si++){var Ua=zi.charAt(si);o(d,u,U,Ua,Ua),o(I,u,$,Ua,Ua)}var Oi={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},ko={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},$o={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},Xu={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Jt={mathClass:"",textClass:"",font:""},So={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},Ao={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},To={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Bi={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Di={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},Co={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Fi={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},No=[Oi,Oi,ko,ko,$o,$o,Xu,Jt,Jt,Jt,So,So,Ao,Ao,To,To,Bi,Bi,Di,Di,Co,Co,Jt,Jt,Fi,Fi],Ku=[Oi,Jt,Bi,Di,Fi],Zu=t=>{var e=t.charCodeAt(0),n=t.charCodeAt(1),a=(e-55296)*1024+(n-56320)+65536;if(119808<=a&&a<120484){var r=Math.floor((a-119808)/26);return No[r]}else if(120782<=a&&a<=120831){var i=Math.floor((a-120782)/10);return Ku[i]}else{if(a===120485||a===120486)return No[0];if(120486<a&&a<120782)return Jt;throw new q("Unsupported character: "+t)}},Er=function(e,n,a){if(ne[a][e]){var r=ne[a][e].replace;r&&(e=r)}return{value:e,metrics:Is(e,n,a)}},Le=function(e,n,a,r,i){var s=Er(e,n,a),l=s.metrics;e=s.value;var c;if(l){var h=l.italic;(a==="text"||r&&r.font==="mathit")&&(h=0),c=new We(e,l.height,l.depth,h,l.skew,l.width,i)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+n+"' and mode '"+a+"'")),c=new We(e,0,0,0,0,0,i);if(r){c.maxFontSize=r.sizeMultiplier,r.style.isTight()&&c.classes.push("mtight");var m=r.getColor();m&&(c.style.color=m)}return c},_s=function(e,n,a,r){return r===void 0&&(r=[]),a.font==="boldsymbol"&&Er(e,"Main-Bold",n).metrics?Le(e,"Main-Bold",n,a,r.concat(["mathbf"])):e==="\\"||ne[n][e].font==="main"?Le(e,"Main-Regular",n,a,r):Le(e,"AMS-Regular",n,a,r.concat(["amsrm"]))},Ju=function(e,n,a){return a!=="textord"&&Er(e,"Math-BoldItalic",n).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Mr=function(e,n,a){var r=e.mode,i=e.text,s=["mord"],{font:l,fontFamily:c,fontWeight:h,fontShape:m}=n,f=r==="math"||r==="text"&&!!l,b=f?l:c,g="",k="";if(i.charCodeAt(0)===55349){var T=Zu(i);g=T.font,k=T[r+"Class"]}if(g)return Le(i,g,r,n,s.concat(k));if(b){var S,C;if(b==="boldsymbol"){var N=Ju(i,r,a);S=N.fontName,C=[N.fontClass]}else f?(S=Hi[l].fontName,C=[l]):(S=Ga(c,h,m),C=[c,h,m]);if(Er(i,S,r).metrics)return Le(i,S,r,n,s.concat(C));if(Z0.hasOwnProperty(i)&&S.slice(0,10)==="Typewriter"){for(var O=[],E=0;E<i.length;E++)O.push(Le(i[E],S,r,n,s.concat(C)));return Mt(O)}}if(a==="mathord")return Le(i,"Math-Italic",r,n,s.concat(["mathnormal"]));if(a==="textord"){var B=ne[r][i]&&ne[r][i].font;if(B==="ams"){var P=Ga("amsrm",h,m);return Le(i,P,r,n,s.concat("amsrm",h,m))}else if(B==="main"||!B){var M=Ga("textrm",h,m);return Le(i,M,r,n,s.concat(h,m))}else{var R=Ga(B,h,m);return Le(i,R,r,n,s.concat(R,h,m))}}else throw new Error("unexpected type: "+a+" in makeOrd")},eh=(t,e)=>{if(Ht(t.classes)!==Ht(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize||t.italic!==0&&t.hasClass("mathnormal"))return!1;if(t.classes.length===1){var n=t.classes[0];if(n==="mbin"||n==="mord")return!1}for(var a of Object.keys(t.style))if(t.style[a]!==e.style[a])return!1;for(var r of Object.keys(e.style))if(t.style[r]!==e.style[r])return!1;return!0},J0=t=>{for(var e=0;e<t.length-1;e++){var n=t[e],a=t[e+1];n instanceof We&&a instanceof We&&eh(n,a)&&(n.text+=a.text,n.height=Math.max(n.height,a.height),n.depth=Math.max(n.depth,a.depth),n.italic=a.italic,t.splice(e+1,1),e--)}return t},Rs=function(e){for(var n=0,a=0,r=0,i=0;i<e.children.length;i++){var s=e.children[i];s.height>n&&(n=s.height),s.depth>a&&(a=s.depth),s.maxFontSize>r&&(r=s.maxFontSize)}e.height=n,e.depth=a,e.maxFontSize=r},_=function(e,n,a,r){var i=new Qn(e,n,a,r);return Rs(i),i},jt=(t,e,n,a)=>new Qn(t,e,n,a),Bn=function(e,n,a){var r=_([e],[],n);return r.height=Math.max(a||n.fontMetrics().defaultRuleThickness,n.minRuleThickness),r.style.borderBottomWidth=z(r.height),r.maxFontSize=1,r},th=function(e,n,a,r){var i=new Nr(e,n,a,r);return Rs(i),i},Mt=function(e){var n=new Gn(e);return Rs(n),n},Dn=function(e,n){return e instanceof Gn?_([],[e],n):e},nh=function(e){if(e.positionType==="individualShift"){for(var n=e.children,a=[n[0]],r=-n[0].shift-n[0].elem.depth,i=r,s=1;s<n.length;s++){var l=-n[s].shift-i-n[s].elem.depth,c=l-(n[s-1].elem.height+n[s-1].elem.depth);i=i+l,a.push({type:"kern",size:c}),a.push(n[s])}return{children:a,depth:r}}var h;if(e.positionType==="top"){for(var m=e.positionData,f=0;f<e.children.length;f++){var b=e.children[f];m-=b.type==="kern"?b.size:b.elem.height+b.elem.depth}h=m}else if(e.positionType==="bottom")h=-e.positionData;else{var g=e.children[0];if(g.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")h=-g.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")h=-g.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:h}},Z=function(e,n){for(var{children:a,depth:r}=nh(e),i=0,s=0;s<a.length;s++){var l=a[s];if(l.type==="elem"){var c=l.elem;i=Math.max(i,c.maxFontSize,c.height)}}i+=2;var h=_(["pstrut"],[]);h.style.height=z(i);for(var m=[],f=r,b=r,g=r,k=0;k<a.length;k++){var T=a[k];if(T.type==="kern")g+=T.size;else{var S=T.elem,C=T.wrapperClasses||[],N=T.wrapperStyle||{},O=_(C,[h,S],void 0,N);O.style.top=z(-i-g-S.depth),T.marginLeft&&(O.style.marginLeft=T.marginLeft),T.marginRight&&(O.style.marginRight=T.marginRight),m.push(O),g+=S.height+S.depth}f=Math.min(f,g),b=Math.max(b,g)}var E=_(["vlist"],m);E.style.height=z(b);var B;if(f<0){var P=_([],[]),M=_(["vlist"],[P]);M.style.height=z(-f);var R=_(["vlist-s"],[new We("​")]);B=[_(["vlist-r"],[E,R]),_(["vlist-r"],[M])]}else B=[_(["vlist-r"],[E])];var D=_(["vlist-t"],B);return B.length===2&&D.classes.push("vlist-t2"),D.height=b,D.depth=-f,D},el=(t,e)=>{var n=_(["mspace"],[],e),a=se(t,e);return n.style.marginRight=z(a),n},Ga=(t,e,n)=>{var a,r;switch(t){case"amsrm":a="AMS";break;case"textrm":a="Main";break;case"textsf":a="SansSerif";break;case"texttt":a="Typewriter";break;default:a=t}return e==="textbf"&&n==="textit"?r="BoldItalic":e==="textbf"?r="Bold":n==="textit"?r="Italic":r="Regular",a+"-"+r},Hi={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},tl={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},nl=function(e,n){var[a,r,i]=tl[e],s=new Pt(a),l=new St([s],{width:z(r),height:z(i),style:"width:"+z(r),viewBox:"0 0 "+1e3*r+" "+1e3*i,preserveAspectRatio:"xMinYMin"}),c=jt(["overlay"],[l],n);return c.height=i,c.style.height=z(i),c.style.width=z(r),c},ie={number:3,unit:"mu"},Yt={number:4,unit:"mu"},gt={number:5,unit:"mu"},ah={mord:{mop:ie,mbin:Yt,mrel:gt,minner:ie},mop:{mord:ie,mop:ie,mrel:gt,minner:ie},mbin:{mord:Yt,mop:Yt,mopen:Yt,minner:Yt},mrel:{mord:gt,mop:gt,mopen:gt,minner:gt},mopen:{},mclose:{mop:ie,mbin:Yt,mrel:gt,minner:ie},mpunct:{mord:ie,mop:ie,mrel:gt,mopen:ie,mclose:ie,mpunct:ie,minner:ie},minner:{mord:ie,mop:ie,mbin:Yt,mrel:gt,mopen:ie,mpunct:ie,minner:ie}},rh={mord:{mop:ie},mop:{mord:ie,mop:ie},mbin:{},mrel:{},mopen:{},mclose:{mop:ie},mpunct:{},minner:{mop:ie}},al={},hr={},pr={};function F(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:s}=t,l={type:e,numArgs:a.numArgs,argTypes:a.argTypes,allowedInArgument:!!a.allowedInArgument,allowedInText:!!a.allowedInText,allowedInMath:a.allowedInMath===void 0?!0:a.allowedInMath,numOptionalArgs:a.numOptionalArgs||0,infix:!!a.infix,primitive:!!a.primitive,handler:r},c=0;c<n.length;++c)al[n[c]]=l;e&&(i&&(hr[e]=i),s&&(pr[e]=s))}function un(t){var{type:e,htmlBuilder:n,mathmlBuilder:a}=t;F({type:e,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:a})}var mr=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},pe=function(e){return e.type==="ordgroup"?e.body:[e]},ih=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),sh=new Set(["rightmost","mrel","mclose","mpunct"]),oh={display:Q.DISPLAY,text:Q.TEXT,script:Q.SCRIPT,scriptscript:Q.SCRIPTSCRIPT},lh={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},we=function(e,n,a,r){r===void 0&&(r=[null,null]);for(var i=[],s=0;s<e.length;s++){var l=J(e[s],n);if(l instanceof Gn){var c=l.children;i.push(...c)}else i.push(l)}if(J0(i),!a)return i;var h=n;if(e.length===1){var m=e[0];m.type==="sizing"?h=n.havingSize(m.size):m.type==="styling"&&(h=n.havingStyle(oh[m.style]))}var f=_([r[0]||"leftmost"],[],n),b=_([r[1]||"rightmost"],[],n),g=a==="root";return Pi(i,(k,T)=>{var S=T.classes[0],C=k.classes[0];S==="mbin"&&sh.has(C)?T.classes[0]="mord":C==="mbin"&&ih.has(S)&&(k.classes[0]="mord")},{node:f},b,g),Pi(i,(k,T)=>{var S,C,N=Wi(T),O=Wi(k),E=N&&O?k.hasClass("mtight")?(S=rh[N])==null?void 0:S[O]:(C=ah[N])==null?void 0:C[O]:null;if(E)return el(E,h)},{node:f},b,g),i},Pi=function(e,n,a,r,i){r&&e.push(r);for(var s=0;s<e.length;s++){var l=e[s],c=rl(l);if(c){Pi(c.children,n,a,null,i);continue}var h=!l.hasClass("mspace");if(h){var m=n(l,a.node);m&&(a.insertAfter?a.insertAfter(m):(e.unshift(m),s++))}h?a.node=l:i&&l.hasClass("newline")&&(a.node=_(["leftmost"])),a.insertAfter=(f=>b=>{e.splice(f+1,0,b),s++})(s)}r&&e.pop()},rl=function(e){return e instanceof Gn||e instanceof Nr||e instanceof Qn&&e.hasClass("enclosing")?e:null},ji=function(e,n){var a=rl(e);if(a){var r=a.children;if(r.length){if(n==="right")return ji(r[r.length-1],"right");if(n==="left")return ji(r[0],"left")}}return e},Wi=function(e,n){if(!e)return null;n&&(e=ji(e,n));var a=e.classes[0];return lh[a]||null},Sa=function(e,n){var a=["nulldelimiter"].concat(e.baseSizingClasses());return _(n.concat(a))},J=function(e,n,a){if(!e)return _();if(hr[e.type]){var r=hr[e.type](e,n);if(a&&n.size!==a.size){r=_(n.sizingClasses(a),[r],n);var i=n.sizeMultiplier/a.sizeMultiplier;r.height*=i,r.depth*=i}return r}else throw new q("Got group of unknown type: '"+e.type+"'")};function Qa(t,e){var n=_(["base"],t,e),a=_(["strut"]);return a.style.height=z(n.height+n.depth),n.depth&&(a.style.verticalAlign=z(-n.depth)),n.children.unshift(a),n}function Ui(t,e){var n=null;t.length===1&&t[0].type==="tag"&&(n=t[0].tag,t=t[0].body);var a=we(t,e,"root"),r;a.length===2&&a[1].hasClass("tag")&&(r=a.pop());for(var i=[],s=[],l=0;l<a.length;l++)if(s.push(a[l]),a[l].hasClass("mbin")||a[l].hasClass("mrel")||a[l].hasClass("allowbreak")){for(var c=!1;l<a.length-1&&a[l+1].hasClass("mspace")&&!a[l+1].hasClass("newline");)l++,s.push(a[l]),a[l].hasClass("nobreak")&&(c=!0);c||(i.push(Qa(s,e)),s=[])}else a[l].hasClass("newline")&&(s.pop(),s.length>0&&(i.push(Qa(s,e)),s=[]),i.push(a[l]));s.length>0&&i.push(Qa(s,e));var h;n?(h=Qa(we(n,e,!0),e),h.classes=["tag"],i.push(h)):r&&i.push(r);var m=_(["katex-html"],i);if(m.setAttribute("aria-hidden","true"),h){var f=h.children[0];f.style.height=z(m.height+m.depth),m.depth&&(f.style.verticalAlign=z(-m.depth))}return m}function il(t){return new Gn(t)}class L{constructor(e,n,a){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=n||[],this.classes=a||[]}setAttribute(e,n){this.attributes[e]=n}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&e.setAttribute(n,this.attributes[n]);this.classes.length>0&&(e.className=Ht(this.classes));for(var a=0;a<this.children.length;a++)if(this.children[a]instanceof me&&this.children[a+1]instanceof me){for(var r=this.children[a].toText()+this.children[++a].toText();this.children[a+1]instanceof me;)r+=this.children[++a].toText();e.appendChild(new me(r).toNode())}else e.appendChild(this.children[a].toNode());return e}toMarkup(){var e="<"+this.type;for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&(e+=" "+n+'="',e+=Ie(this.attributes[n]),e+='"');this.classes.length>0&&(e+=' class ="'+Ie(Ht(this.classes))+'"'),e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}}class me{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return Ie(this.toText())}toText(){return this.text}}class sl{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character=" ":e>=.1666&&e<=.1667?this.character=" ":e>=.2222&&e<=.2223?this.character=" ":e>=.2777&&e<=.2778?this.character="  ":e>=-.05556&&e<=-.05555?this.character=" ⁣":e>=-.1667&&e<=-.1666?this.character=" ⁣":e>=-.2223&&e<=-.2222?this.character=" ⁣":e>=-.2778&&e<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",z(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+z(this.width)+'"/>'}toText(){return this.character?this.character:" "}}var ch=new Set(["\\imath","\\jmath"]),dh=new Set(["mrow","mtable"]),nt=function(e,n,a){return ne[n][e]&&ne[n][e].replace&&e.charCodeAt(0)!==55349&&!(Z0.hasOwnProperty(e)&&a&&(a.fontFamily&&a.fontFamily.slice(4,6)==="tt"||a.font&&a.font.slice(4,6)==="tt"))&&(e=ne[n][e].replace),new me(e)},qs=function(e){return e.length===1?e[0]:new L("mrow",e)},uh={mathit:"italic",boldsymbol:t=>t.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Ls=(t,e)=>{if(t.mode==="text"){if(e.fontFamily==="texttt")return"monospace";if(e.fontFamily==="textsf")return e.fontShape==="textit"&&e.fontWeight==="textbf"?"sans-serif-bold-italic":e.fontShape==="textit"?"sans-serif-italic":e.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(e.fontShape==="textit"&&e.fontWeight==="textbf")return"bold-italic";if(e.fontShape==="textit")return"italic";if(e.fontWeight==="textbf")return"bold"}var n=e.font;if(!n||n==="mathnormal")return null;var a=t.mode,r=uh[n];if(r)return typeof r=="function"?r(t):r;var i=t.text;if(ch.has(i))return null;if(ne[a][i]){var s=ne[a][i].replace;s&&(i=s)}var l=Hi[n].fontName;return Is(i,l,a)?Hi[n].variant:null};function oi(t){if(!t)return!1;if(t.type==="mi"&&t.children.length===1){var e=t.children[0];return e instanceof me&&e.text==="."}else if(t.type==="mo"&&t.children.length===1&&t.getAttribute("separator")==="true"&&t.getAttribute("lspace")==="0em"&&t.getAttribute("rspace")==="0em"){var n=t.children[0];return n instanceof me&&n.text===","}else return!1}var Qe=function(e,n,a){if(e.length===1){var r=te(e[0],n);return a&&r instanceof L&&r.type==="mo"&&(r.setAttribute("lspace","0em"),r.setAttribute("rspace","0em")),[r]}for(var i=[],s,l=0;l<e.length;l++){var c=te(e[l],n);if(c instanceof L&&s instanceof L){if(c.type==="mtext"&&s.type==="mtext"&&c.getAttribute("mathvariant")===s.getAttribute("mathvariant")){s.children.push(...c.children);continue}else if(c.type==="mn"&&s.type==="mn"){s.children.push(...c.children);continue}else if(oi(c)&&s.type==="mn"){s.children.push(...c.children);continue}else if(c.type==="mn"&&oi(s))c.children=[...s.children,...c.children],i.pop();else if((c.type==="msup"||c.type==="msub")&&c.children.length>=1&&(s.type==="mn"||oi(s))){var h=c.children[0];h instanceof L&&h.type==="mn"&&(h.children=[...s.children,...h.children],i.pop())}else if(s.type==="mi"&&s.children.length===1){var m=s.children[0];if(m instanceof me&&m.text==="̸"&&(c.type==="mo"||c.type==="mi"||c.type==="mn")){var f=c.children[0];f instanceof me&&f.text.length>0&&(f.text=f.text.slice(0,1)+"̸"+f.text.slice(1),i.pop())}}}i.push(c),s=c}return i},Wt=function(e,n,a){return qs(Qe(e,n,a))},te=function(e,n){if(!e)return new L("mrow");if(pr[e.type])return pr[e.type](e,n);throw new q("Got group of unknown type: '"+e.type+"'")};function Eo(t,e,n,a,r){var i=Qe(t,n),s;i.length===1&&i[0]instanceof L&&dh.has(i[0].type)?s=i[0]:s=new L("mrow",i);var l=new L("annotation",[new me(e)]);l.setAttribute("encoding","application/x-tex");var c=new L("semantics",[s,l]),h=new L("math",[c]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),a&&h.setAttribute("display","block");var m=r?"katex":"katex-mathml";return _([m],[h])}var hh=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Mo=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Io=function(e,n){return n.size<2?e:hh[e-1][n.size-1]};class wt{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=e.style,this.color=e.color,this.size=e.size||wt.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=Mo[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this._fontMetrics=void 0}extend(e){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(n,e),new wt(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:Io(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:Mo[e-1]})}havingBaseStyle(e){e=e||this.style.text();var n=Io(wt.BASESIZE,e);return this.size===n&&this.textSize===wt.BASESIZE&&this.style===e?this:this.extend({style:e,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==wt.BASESIZE?["sizing","reset-size"+this.size,"size"+wt.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=Vu(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}wt.BASESIZE=6;var ol=function(e){return new wt({style:e.displayMode?Q.DISPLAY:Q.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},ll=function(e,n){if(n.displayMode){var a=["katex-display"];n.leqno&&a.push("leqno"),n.fleqn&&a.push("fleqn"),e=_(a,[e])}return e},ph=function(e,n,a){var r=ol(a),i;if(a.output==="mathml")return Eo(e,n,r,a.displayMode,!0);if(a.output==="html"){var s=Ui(e,r);i=_(["katex"],[s])}else{var l=Eo(e,n,r,a.displayMode,!1),c=Ui(e,r);i=_(["katex"],[l,c])}return ll(i,a)},mh=function(e,n,a){var r=ol(a),i=Ui(e,r),s=_(["katex"],[i]);return ll(s,a)},fh={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},Ir=function(e){var n=new L("mo",[new me(fh[e.replace(/^\\/,"")])]);return n.setAttribute("stretchy","true"),n},vh={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},gh=new Set(["widehat","widecheck","widetilde","utilde"]),_r=function(e,n){function a(){var l=4e5,c=e.label.slice(1);if(gh.has(c)&&"base"in e){var h=e.base.type==="ordgroup"?e.base.body.length:1,m,f,b;if(h>5)c==="widehat"||c==="widecheck"?(m=420,l=2364,b=.42,f=c+"4"):(m=312,l=2340,b=.34,f="tilde4");else{var g=[1,1,2,2,3,3][h];c==="widehat"||c==="widecheck"?(l=[0,1062,2364,2364,2364][g],m=[0,239,300,360,420][g],b=[0,.24,.3,.3,.36,.42][g],f=c+g):(l=[0,600,1033,2339,2340][g],m=[0,260,286,306,312][g],b=[0,.26,.286,.3,.306,.34][g],f="tilde"+g)}var k=new Pt(f),T=new St([k],{width:"100%",height:z(b),viewBox:"0 0 "+l+" "+m,preserveAspectRatio:"none"});return{span:jt([],[T],n),minWidth:0,height:b}}else{var S=[],C=vh[c];if(!C)throw new Error('No SVG data for "'+c+'".');var[N,O,E]=C,B=E/1e3,P=N.length,M,R;if(P===1){if(C.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+c+'".');M=["hide-tail"],R=[C[3]]}else if(P===2)M=["halfarrow-left","halfarrow-right"],R=["xMinYMin","xMaxYMin"];else if(P===3)M=["brace-left","brace-center","brace-right"],R=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+P+" children.");for(var D=0;D<P;D++){var Y=new Pt(N[D]),W=new St([Y],{width:"400em",height:z(B),viewBox:"0 0 "+l+" "+E,preserveAspectRatio:R[D]+" slice"}),j=jt([M[D]],[W],n);if(P===1)return{span:j,minWidth:O,height:B};j.style.height=z(B),S.push(j)}return{span:_(["stretchy"],S,n),minWidth:O,height:B}}}var{span:r,minWidth:i,height:s}=a();return r.height=s,r.style.height=z(s),i>0&&(r.style.minWidth=z(i)),r},bh=function(e,n,a,r,i){var s,l=e.height+e.depth+a+r;if(/fbox|color|angl/.test(n)){if(s=_(["stretchy",n],[],i),n==="fbox"){var c=i.color&&i.getColor();c&&(s.style.borderColor=c)}}else{var h=[];/^[bx]cancel$/.test(n)&&h.push(new Li({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(n)&&h.push(new Li({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var m=new St(h,{width:"100%",height:z(l)});s=jt([],[m],i)}return s.height=l,s.style.height=z(l),s},yh={bin:1,close:1,inner:1,open:1,punct:1,rel:1},wh={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function xh(t){return t in yh}function V(t,e){if(!t||t.type!==e)throw new Error("Expected node of type "+e+", but got "+(t?"node of type "+t.type:String(t)));return t}function Rr(t){var e=qr(t);if(!e)throw new Error("Expected node of symbol group type, but got "+(t?"node of type "+t.type:String(t)));return e}function qr(t){return t&&(t.type==="atom"||wh.hasOwnProperty(t.type))?t:null}var cl=t=>{if(t instanceof We)return t;if(Qu(t)&&t.children.length===1)return cl(t.children[0])},zs=(t,e)=>{var n,a,r;t&&t.type==="supsub"?(a=V(t.base,"accent"),n=a.base,t.base=n,r=Gu(J(t,e)),t.base=a):(a=V(t,"accent"),n=a.base);var i=J(n,e.havingCrampedStyle()),s=a.isShifty&&Nt(n),l=0;if(s){var c,h;l=(c=(h=cl(i))==null?void 0:h.skew)!=null?c:0}var m=a.label==="\\c",f=m?i.height+i.depth:Math.min(i.height,e.fontMetrics().xHeight),b;if(a.isStretchy)b=_r(a,e),b=Z({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:b,wrapperClasses:["svg-align"],wrapperStyle:l>0?{width:"calc(100% - "+z(2*l)+")",marginLeft:z(2*l)}:void 0}]});else{var g,k;a.label==="\\vec"?(g=nl("vec",e),k=tl.vec[1]):(g=Mr({mode:a.mode,text:a.label},e,"textord"),g=Uu(g),g.italic=0,k=g.width,m&&(f+=g.depth)),b=_(["accent-body"],[g]);var T=a.label==="\\textcircled";T&&(b.classes.push("accent-full"),f=i.height);var S=l;T||(S-=k/2),b.style.left=z(S),a.label==="\\textcircled"&&(b.style.top=".2em"),b=Z({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-f},{type:"elem",elem:b}]})}var C=_(["mord","accent"],[b],e);return r?(r.children[0]=C,r.height=Math.max(C.height,r.height),r.classes[0]="mord",r):C},dl=(t,e)=>{var n=t.isStretchy?Ir(t.label):new L("mo",[nt(t.label,t.mode)]),a=new L("mover",[te(t.base,e),n]);return a.setAttribute("accent","true"),a},kh=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));F({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(t,e)=>{var n=mr(e[0]),a=!kh.test(t.funcName),r=!a||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:a,isShifty:r,base:n}},htmlBuilder:zs,mathmlBuilder:dl});F({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(t,e)=>{var n=e[0],a=t.parser.mode;return a==="math"&&(t.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+t.funcName+" works only in text mode"),a="text"),{type:"accent",mode:a,label:t.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:zs,mathmlBuilder:dl});F({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"accentUnder",mode:n.mode,label:a,base:r}},htmlBuilder:(t,e)=>{var n=J(t.base,e),a=_r(t,e),r=t.label==="\\utilde"?.12:0,i=Z({positionType:"top",positionData:n.height,children:[{type:"elem",elem:a,wrapperClasses:["svg-align"]},{type:"kern",size:r},{type:"elem",elem:n}]});return _(["mord","accentunder"],[i],e)},mathmlBuilder:(t,e)=>{var n=Ir(t.label),a=new L("munder",[te(t.base,e),n]);return a.setAttribute("accentunder","true"),a}});var Ya=t=>{var e=new L("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};F({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a,funcName:r}=t;return{type:"xArrow",mode:a.mode,label:r,body:e[0],below:n[0]}},htmlBuilder(t,e){var n=e.style,a=e.havingStyle(n.sup()),r=Dn(J(t.body,a,e),e),i=t.label.slice(0,2)==="\\x"?"x":"cd";r.classes.push(i+"-arrow-pad");var s;t.below&&(a=e.havingStyle(n.sub()),s=Dn(J(t.below,a,e),e),s.classes.push(i+"-arrow-pad"));var l=_r(t,e),c=-e.fontMetrics().axisHeight+.5*l.height,h=-e.fontMetrics().axisHeight-.5*l.height-.111;(r.depth>.25||t.label==="\\xleftequilibrium")&&(h-=r.depth);var m;if(s){var f=-e.fontMetrics().axisHeight+s.height+.5*l.height+.111;m=Z({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]},{type:"elem",elem:s,shift:f}]})}else m=Z({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]}]});return _(["mrel","x-arrow"],[m],e)},mathmlBuilder(t,e){var n=Ir(t.label);n.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var a;if(t.body){var r=Ya(te(t.body,e));if(t.below){var i=Ya(te(t.below,e));a=new L("munderover",[n,i,r])}else a=new L("mover",[n,r])}else if(t.below){var s=Ya(te(t.below,e));a=new L("munder",[n,s])}else a=Ya(),a=new L("mover",[n,a]);return a}});function ul(t,e){var n=we(t.body,e,!0);return _([t.mclass],n,e)}function hl(t,e){var n,a=Qe(t.body,e);return t.mclass==="minner"?n=new L("mpadded",a):t.mclass==="mord"?t.isCharacterBox?(n=a[0],n.type="mi"):n=new L("mi",a):(t.isCharacterBox?(n=a[0],n.type="mo"):n=new L("mo",a),t.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):t.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):t.mclass==="mopen"||t.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):t.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}F({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"mclass",mode:n.mode,mclass:"m"+a.slice(5),body:pe(r),isCharacterBox:Nt(r)}},htmlBuilder:ul,mathmlBuilder:hl});var Lr=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};F({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(t,e){var{parser:n}=t;return{type:"mclass",mode:n.mode,mclass:Lr(e[0]),body:pe(e[1]),isCharacterBox:Nt(e[1])}}});F({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(t,e){var{parser:n,funcName:a}=t,r=e[1],i=e[0],s;a!=="\\stackrel"?s=Lr(r):s="mrel";var l={type:"op",mode:r.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:a!=="\\stackrel",body:pe(r)},c={type:"supsub",mode:i.mode,base:l,sup:a==="\\underset"?null:i,sub:a==="\\underset"?i:null};return{type:"mclass",mode:n.mode,mclass:s,body:[c],isCharacterBox:Nt(c)}},htmlBuilder:ul,mathmlBuilder:hl});F({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"pmb",mode:n.mode,mclass:Lr(e[0]),body:pe(e[0])}},htmlBuilder(t,e){var n=we(t.body,e,!0),a=_([t.mclass],n,e);return a.style.textShadow="0.02em 0.01em 0.04px",a},mathmlBuilder(t,e){var n=Qe(t.body,e),a=new L("mstyle",n);return a.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),a}});var $h={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},_o=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),Ro=t=>t.type==="textord"&&t.text==="@",Sh=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;function Ah(t,e,n){var a=$h[t];switch(a){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(a,[e[0]],[e[1]]);case"\\uparrow":case"\\downarrow":{var r=n.callFunction("\\\\cdleft",[e[0]],[]),i={type:"atom",text:a,mode:"math",family:"rel"},s=n.callFunction("\\Big",[i],[]),l=n.callFunction("\\\\cdright",[e[1]],[]),c={type:"ordgroup",mode:"math",body:[r,s,l]};return n.callFunction("\\\\cdparent",[c],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Th(t){var e=[];for(t.gullet.beginGroup(),t.gullet.macros.set("\\cr","\\\\\\relax"),t.gullet.beginGroup();;){e.push(t.parseExpression(!1,"\\\\")),t.gullet.endGroup(),t.gullet.beginGroup();var n=t.fetch().text;if(n==="&"||n==="\\\\")t.consume();else if(n==="\\end"){e[e.length-1].length===0&&e.pop();break}else throw new q("Expected \\\\ or \\cr or \\end",t.nextToken)}for(var a=[],r=[a],i=0;i<e.length;i++){for(var s=e[i],l=_o(),c=0;c<s.length;c++)if(!Ro(s[c]))l.body.push(s[c]);else{a.push(l),c+=1;var h=Rr(s[c]).text,m=new Array(2);if(m[0]={type:"ordgroup",mode:"math",body:[]},m[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(h))if("<>AV".includes(h))for(var f=0;f<2;f++){for(var b=!0,g=c+1;g<s.length;g++){if(Sh(s[g],h)){b=!1,c=g;break}if(Ro(s[g]))throw new q("Missing a "+h+" character to complete a CD arrow.",s[g]);m[f].body.push(s[g])}if(b)throw new q("Missing a "+h+" character to complete a CD arrow.",s[c])}else throw new q('Expected one of "<>AV=|." after @',s[c]);var k=Ah(h,m,t),T={type:"styling",body:[k],mode:"math",style:"display",resetFont:!0};a.push(T),l=_o()}i%2===0?a.push(l):a.shift(),a=[],r.push(a)}t.gullet.endGroup(),t.gullet.endGroup();var S=new Array(r[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:r,arraystretch:1,addJot:!0,rowGaps:[null],cols:S,colSeparationType:"CD",hLinesBeforeRow:new Array(r.length+1).fill([])}}F({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"cdlabel",mode:n.mode,side:a.slice(4),label:e[0]}},htmlBuilder(t,e){var n=e.havingStyle(e.style.sup()),a=Dn(J(t.label,n,e),e);return a.classes.push("cd-label-"+t.side),a.style.bottom=z(.8-a.depth),a.height=0,a.depth=0,a},mathmlBuilder(t,e){var n=new L("mrow",[te(t.label,e)]);return n=new L("mpadded",[n]),n.setAttribute("width","0"),t.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new L("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});F({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(t,e){var{parser:n}=t;return{type:"cdlabelparent",mode:n.mode,fragment:e[0]}},htmlBuilder(t,e){var n=Dn(J(t.fragment,e),e);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(t,e){return new L("mrow",[te(t.fragment,e)])}});F({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(t,e){for(var{parser:n}=t,a=V(e[0],"ordgroup"),r=a.body,i="",s=0;s<r.length;s++){var l=V(r[s],"textord");i+=l.text}var c=parseInt(i),h;if(isNaN(c))throw new q("\\@char has non-numeric argument "+i);if(c<0||c>=1114111)throw new q("\\@char with invalid code point "+i);return c<=65535?h=String.fromCharCode(c):(c-=65536,h=String.fromCharCode((c>>10)+55296,(c&1023)+56320)),{type:"textord",mode:n.mode,text:h}}});var pl=(t,e)=>{var n=we(t.body,e.withColor(t.color),!1);return Mt(n)},ml=(t,e)=>{var n=Qe(t.body,e.withColor(t.color)),a=new L("mstyle",n);return a.setAttribute("mathcolor",t.color),a};F({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(t,e){var{parser:n}=t,a=V(e[0],"color-token").color,r=e[1];return{type:"color",mode:n.mode,color:a,body:pe(r)}},htmlBuilder:pl,mathmlBuilder:ml});F({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(t,e){var{parser:n,breakOnTokenText:a}=t,r=V(e[0],"color-token").color;n.gullet.macros.set("\\current@color",r);var i=n.parseExpression(!0,a);return{type:"color",mode:n.mode,color:r,body:i}},htmlBuilder:pl,mathmlBuilder:ml});F({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(t,e,n){var{parser:a}=t,r=a.gullet.future().text==="["?a.parseSizeGroup(!0):null,i=!a.settings.displayMode||!a.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:a.mode,newLine:i,size:r&&V(r,"size").value}},htmlBuilder(t,e){var n=_(["mspace"],[],e);return t.newLine&&(n.classes.push("newline"),t.size&&(n.style.marginTop=z(se(t.size,e)))),n},mathmlBuilder(t,e){var n=new L("mspace");return t.newLine&&(n.setAttribute("linebreak","newline"),t.size&&n.setAttribute("height",z(se(t.size,e)))),n}});var Gi={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},fl=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new q("Expected a control sequence",t);return e},Ch=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},vl=(t,e,n,a)=>{var r=t.gullet.macros.get(n.text);r==null&&(n.noexpand=!0,r={tokens:[n],numArgs:0,unexpandable:!t.gullet.isExpandable(n.text)}),t.gullet.macros.set(e,r,a)};F({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(t){var{parser:e,funcName:n}=t;e.consumeSpaces();var a=e.fetch();if(Gi[a.text])return(n==="\\global"||n==="\\\\globallong")&&(a.text=Gi[a.text]),V(e.parseFunction(),"internal");throw new q("Invalid token after macro prefix",a)}});F({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=e.gullet.popToken(),r=a.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(r))throw new q("Expected a control sequence",a);for(var i=0,s,l=[[]];e.gullet.future().text!=="{";)if(a=e.gullet.popToken(),a.text==="#"){if(e.gullet.future().text==="{"){s=e.gullet.future(),l[i].push("{");break}if(a=e.gullet.popToken(),!/^[1-9]$/.test(a.text))throw new q('Invalid argument number "'+a.text+'"');if(parseInt(a.text)!==i+1)throw new q('Argument number "'+a.text+'" out of order');i++,l.push([])}else{if(a.text==="EOF")throw new q("Expected a macro definition");l[i].push(a.text)}var{tokens:c}=e.gullet.consumeArg();return s&&c.unshift(s),(n==="\\edef"||n==="\\xdef")&&(c=e.gullet.expandTokens(c),c.reverse()),e.gullet.macros.set(r,{tokens:c,numArgs:i,delimiters:l},n===Gi[n]),{type:"internal",mode:e.mode}}});F({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=fl(e.gullet.popToken());e.gullet.consumeSpaces();var r=Ch(e);return vl(e,a,r,n==="\\\\globallet"),{type:"internal",mode:e.mode}}});F({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=fl(e.gullet.popToken()),r=e.gullet.popToken(),i=e.gullet.popToken();return vl(e,a,i,n==="\\\\globalfuture"),e.gullet.pushToken(i),e.gullet.pushToken(r),{type:"internal",mode:e.mode}}});var oa=function(e,n,a){var r=ne.math[e]&&ne.math[e].replace,i=Is(r||e,n,a);if(!i)throw new Error("Unsupported symbol "+e+" and font size "+n+".");return i},Os=function(e,n,a,r){var i=a.havingBaseStyle(n),s=_(r.concat(i.sizingClasses(a)),[e],a),l=i.sizeMultiplier/a.sizeMultiplier;return s.height*=l,s.depth*=l,s.maxFontSize=i.sizeMultiplier,s},gl=function(e,n,a){var r=n.havingBaseStyle(a),i=(1-n.sizeMultiplier/r.sizeMultiplier)*n.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=z(i),e.height-=i,e.depth+=i},Nh=function(e,n,a,r,i,s){var l=Le(e,"Main-Regular",i,r),c=Os(l,n,r,s);return gl(c,r,n),c},Eh=function(e,n,a,r){return Le(e,"Size"+n+"-Regular",a,r)},bl=function(e,n,a,r,i,s){var l=Eh(e,n,i,r),c=Os(_(["delimsizing","size"+n],[l],r),Q.TEXT,r,s);return a&&gl(c,r,Q.TEXT),c},li=function(e,n,a){var r;n==="Size1-Regular"?r="delim-size1":r="delim-size4";var i=_(["delimsizinginner",r],[_([],[Le(e,n,a)])]);return{type:"elem",elem:i}},ci=function(e,n,a){var r=dt["Size4-Regular"][e.charCodeAt(0)]?dt["Size4-Regular"][e.charCodeAt(0)][4]:dt["Size1-Regular"][e.charCodeAt(0)][4],i=new Pt("inner",Bu(e,Math.round(1e3*n))),s=new St([i],{width:z(r),height:z(n),style:"width:"+z(r),viewBox:"0 0 "+1e3*r+" "+Math.round(1e3*n),preserveAspectRatio:"xMinYMin"}),l=jt([],[s],a);return l.height=n,l.style.height=z(n),l.style.width=z(r),{type:"elem",elem:l}},Qi=.008,Va={type:"kern",size:-1*Qi},Mh=new Set(["|","\\lvert","\\rvert","\\vert"]),Ih=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),yl=function(e,n,a,r,i,s){var l,c,h,m,f="",b=0;l=h=m=e,c=null;var g="Size1-Regular";e==="\\uparrow"?h=m="⏐":e==="\\Uparrow"?h=m="‖":e==="\\downarrow"?l=h="⏐":e==="\\Downarrow"?l=h="‖":e==="\\updownarrow"?(l="\\uparrow",h="⏐",m="\\downarrow"):e==="\\Updownarrow"?(l="\\Uparrow",h="‖",m="\\Downarrow"):Mh.has(e)?(h="∣",f="vert",b=333):Ih.has(e)?(h="∥",f="doublevert",b=556):e==="["||e==="\\lbrack"?(l="⎡",h="⎢",m="⎣",g="Size4-Regular",f="lbrack",b=667):e==="]"||e==="\\rbrack"?(l="⎤",h="⎥",m="⎦",g="Size4-Regular",f="rbrack",b=667):e==="\\lfloor"||e==="⌊"?(h=l="⎢",m="⎣",g="Size4-Regular",f="lfloor",b=667):e==="\\lceil"||e==="⌈"?(l="⎡",h=m="⎢",g="Size4-Regular",f="lceil",b=667):e==="\\rfloor"||e==="⌋"?(h=l="⎥",m="⎦",g="Size4-Regular",f="rfloor",b=667):e==="\\rceil"||e==="⌉"?(l="⎤",h=m="⎥",g="Size4-Regular",f="rceil",b=667):e==="("||e==="\\lparen"?(l="⎛",h="⎜",m="⎝",g="Size4-Regular",f="lparen",b=875):e===")"||e==="\\rparen"?(l="⎞",h="⎟",m="⎠",g="Size4-Regular",f="rparen",b=875):e==="\\{"||e==="\\lbrace"?(l="⎧",c="⎨",m="⎩",h="⎪",g="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(l="⎫",c="⎬",m="⎭",h="⎪",g="Size4-Regular"):e==="\\lgroup"||e==="⟮"?(l="⎧",m="⎩",h="⎪",g="Size4-Regular"):e==="\\rgroup"||e==="⟯"?(l="⎫",m="⎭",h="⎪",g="Size4-Regular"):e==="\\lmoustache"||e==="⎰"?(l="⎧",m="⎭",h="⎪",g="Size4-Regular"):(e==="\\rmoustache"||e==="⎱")&&(l="⎫",m="⎩",h="⎪",g="Size4-Regular");var k=oa(l,g,i),T=k.height+k.depth,S=oa(h,g,i),C=S.height+S.depth,N=oa(m,g,i),O=N.height+N.depth,E=0,B=1;if(c!==null){var P=oa(c,g,i);E=P.height+P.depth,B=2}var M=T+O+E,R=Math.max(0,Math.ceil((n-M)/(B*C))),D=M+R*B*C,Y=r.fontMetrics().axisHeight;a&&(Y*=r.sizeMultiplier);var W=D/2-Y,j=[];if(f.length>0){var ge=D-T-O,ce=Math.round(D*1e3),xe=Du(f,Math.round(ge*1e3)),De=new Pt(f,xe),Ye=z(b/1e3),rt=z(ce/1e3),Fe=new St([De],{width:Ye,height:rt,viewBox:"0 0 "+b+" "+ce}),Ae=jt([],[Fe],r);Ae.height=ce/1e3,Ae.style.width=Ye,Ae.style.height=rt,j.push({type:"elem",elem:Ae})}else{if(j.push(li(m,g,i)),j.push(Va),c===null){var Te=D-T-O+2*Qi;j.push(ci(h,Te,r))}else{var vt=(D-T-O-E)/2+2*Qi;j.push(ci(h,vt,r)),j.push(Va),j.push(li(c,g,i)),j.push(Va),j.push(ci(h,vt,r))}j.push(Va),j.push(li(l,g,i))}var $e=r.havingBaseStyle(Q.TEXT),Ve=Z({positionType:"bottom",positionData:W,children:j});return Os(_(["delimsizing","mult"],[Ve],$e),Q.TEXT,r,s)},di=80,ui=.08,hi=function(e,n,a,r,i){var s=Ou(e,r,a),l=new Pt(e,s),c=new St([l],{width:"400em",height:z(n),viewBox:"0 0 400000 "+a,preserveAspectRatio:"xMinYMin slice"});return jt(["hide-tail"],[c],i)},_h=function(e,n){var a=n.havingBaseSizing(),r=Sl("\\surd",e*a.sizeMultiplier,$l,a),i=a.sizeMultiplier,s=Math.max(0,n.minRuleThickness-n.fontMetrics().sqrtRuleThickness),l,c,h,m,f;return r.type==="small"?(m=1e3+1e3*s+di,e<1?i=1:e<1.4&&(i=.7),c=(1+s+ui)/i,h=(1+s)/i,l=hi("sqrtMain",c,m,s,n),l.style.minWidth="0.853em",f=.833/i):r.type==="large"?(m=(1e3+di)*fa[r.size],h=(fa[r.size]+s)/i,c=(fa[r.size]+s+ui)/i,l=hi("sqrtSize"+r.size,c,m,s,n),l.style.minWidth="1.02em",f=1/i):(c=e+s+ui,h=e+s,m=Math.floor(1e3*e+s)+di,l=hi("sqrtTall",c,m,s,n),l.style.minWidth="0.742em",f=1.056),l.height=h,l.style.height=z(c),{span:l,advanceWidth:f,ruleWidth:(n.fontMetrics().sqrtRuleThickness+s)*i}},wl=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),Rh=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),xl=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),fa=[0,1.2,1.8,2.4,3],kl=function(e,n,a,r,i){if(e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle"),wl.has(e)||xl.has(e))return bl(e,n,!1,a,r,i);if(Rh.has(e))return yl(e,fa[n],!1,a,r,i);throw new q("Illegal delimiter: '"+e+"'")},qh=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],Lh=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"stack"}],$l=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],zh=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";var n=e.type;throw new Error("Add support for delim type '"+n+"' here.")},Sl=function(e,n,a,r){for(var i=Math.min(2,3-r.style.size),s=i;s<a.length;s++){var l=a[s];if(l.type==="stack")break;var c=oa(e,zh(l),"math"),h=c.height+c.depth;if(l.type==="small"){var m=r.havingBaseStyle(l.style);h*=m.sizeMultiplier}if(h>n)return l}return a[a.length-1]},Yi=function(e,n,a,r,i,s){e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle");var l;xl.has(e)?l=qh:wl.has(e)?l=$l:l=Lh;var c=Sl(e,n,l,r);return c.type==="small"?Nh(e,c.style,a,r,i,s):c.type==="large"?bl(e,c.size,a,r,i,s):yl(e,n,a,r,i,s)},pi=function(e,n,a,r,i,s){var l=r.fontMetrics().axisHeight*r.sizeMultiplier,c=901,h=5/r.fontMetrics().ptPerEm,m=Math.max(n-l,a+l),f=Math.max(m/500*c,2*m-h);return Yi(e,f,!0,r,i,s)},qo={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},Oh=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Lo(t){return"isMiddle"in t}function zr(t,e){var n=qr(t);if(n&&Oh.has(n.text))return n;throw n?new q("Invalid delimiter '"+n.text+"' after '"+e.funcName+"'",t):new q("Invalid delimiter type '"+t.type+"'",t)}F({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(t,e)=>{var n=zr(e[0],t);return{type:"delimsizing",mode:t.parser.mode,size:qo[t.funcName].size,mclass:qo[t.funcName].mclass,delim:n.text}},htmlBuilder:(t,e)=>t.delim==="."?_([t.mclass]):kl(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(nt(t.delim,t.mode));var n=new L("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var a=z(fa[t.size]);return n.setAttribute("minsize",a),n.setAttribute("maxsize",a),n}});function zo(t){if(!t.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}F({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=t.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new q("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:zr(e[0],t).text,color:n}}});F({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=zr(e[0],t),a=t.parser;++a.leftrightDepth;var r=a.parseExpression(!1);--a.leftrightDepth,a.expect("\\right",!1);var i=V(a.parseFunction(),"leftright-right");return{type:"leftright",mode:a.mode,body:r,left:n.text,right:i.delim,rightColor:i.color}},htmlBuilder:(t,e)=>{zo(t);for(var n=we(t.body,e,!0,["mopen","mclose"]),a=0,r=0,i=!1,s=0;s<n.length;s++){var l=n[s];Lo(l)?i=!0:(a=Math.max(n[s].height,a),r=Math.max(n[s].depth,r))}a*=e.sizeMultiplier,r*=e.sizeMultiplier;var c;if(t.left==="."?c=Sa(e,["mopen"]):c=pi(t.left,a,r,e,t.mode,["mopen"]),n.unshift(c),i)for(var h=1;h<n.length;h++){var m=n[h];if(Lo(m)){var f=m.isMiddle;n[h]=pi(f.delim,a,r,f.options,t.mode,[])}}var b;if(t.right===".")b=Sa(e,["mclose"]);else{var g=t.rightColor?e.withColor(t.rightColor):e;b=pi(t.right,a,r,g,t.mode,["mclose"])}return n.push(b),_(["minner"],n,e)},mathmlBuilder:(t,e)=>{zo(t);var n=Qe(t.body,e);if(t.left!=="."){var a=new L("mo",[nt(t.left,t.mode)]);a.setAttribute("fence","true"),n.unshift(a)}if(t.right!=="."){var r=new L("mo",[nt(t.right,t.mode)]);r.setAttribute("fence","true"),t.rightColor&&r.setAttribute("mathcolor",t.rightColor),n.push(r)}return qs(n)}});F({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=zr(e[0],t);if(!t.parser.leftrightDepth)throw new q("\\middle without preceding \\left",n);return{type:"middle",mode:t.parser.mode,delim:n.text}},htmlBuilder:(t,e)=>{var n;return t.delim==="."?n=Sa(e,[]):(n=kl(t.delim,1,e,t.mode,[]),n.isMiddle={delim:t.delim,options:e}),n},mathmlBuilder:(t,e)=>{var n=t.delim==="\\vert"||t.delim==="|"?nt("|","text"):nt(t.delim,t.mode),a=new L("mo",[n]);return a.setAttribute("fence","true"),a.setAttribute("lspace","0.05em"),a.setAttribute("rspace","0.05em"),a}});var Or=(t,e)=>{var n=Dn(J(t.body,e),e),a=t.label.slice(1),r=e.sizeMultiplier,i,s,l=Nt(t.body);if(a==="sout")i=_(["stretchy","sout"]),i.height=e.fontMetrics().defaultRuleThickness/r,s=-.5*e.fontMetrics().xHeight;else if(a==="phase"){var c=se({number:.6,unit:"pt"},e),h=se({number:.35,unit:"ex"},e),m=e.havingBaseSizing();r=r/m.sizeMultiplier;var f=n.height+n.depth+c+h;n.style.paddingLeft=z(f/2+c);var b=Math.floor(1e3*f*r),g=Lu(b),k=new St([new Pt("phase",g)],{width:"400em",height:z(b/1e3),viewBox:"0 0 400000 "+b,preserveAspectRatio:"xMinYMin slice"});i=jt(["hide-tail"],[k],e),i.style.height=z(f),s=n.depth+c+h}else{/cancel/.test(a)?l||n.classes.push("cancel-pad"):a==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var T,S,C=0;/box/.test(a)?(C=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),T=e.fontMetrics().fboxsep+(a==="colorbox"?0:C),S=T):a==="angl"?(C=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),T=4*C,S=Math.max(0,.25-n.depth)):(T=l?.2:0,S=T),i=bh(n,a,T,S,e),/fbox|boxed|fcolorbox/.test(a)?(i.style.borderStyle="solid",i.style.borderWidth=z(C)):a==="angl"&&C!==.049&&(i.style.borderTopWidth=z(C),i.style.borderRightWidth=z(C)),s=n.depth+S,t.backgroundColor&&(i.style.backgroundColor=t.backgroundColor,t.borderColor&&(i.style.borderColor=t.borderColor))}var N;if(t.backgroundColor)N=Z({positionType:"individualShift",children:[{type:"elem",elem:i,shift:s},{type:"elem",elem:n,shift:0}]});else{var O=/cancel|phase/.test(a)?["svg-align"]:[];N=Z({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:i,shift:s,wrapperClasses:O}]})}return/cancel/.test(a)&&(N.height=n.height,N.depth=n.depth),/cancel/.test(a)&&!l?_(["mord","cancel-lap"],[N],e):_(["mord"],[N],e)},Br=(t,e)=>{var n,a=new L(t.label.includes("colorbox")?"mpadded":"menclose",[te(t.body,e)]);switch(t.label){case"\\cancel":a.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":a.setAttribute("notation","downdiagonalstrike");break;case"\\phase":a.setAttribute("notation","phasorangle");break;case"\\sout":a.setAttribute("notation","horizontalstrike");break;case"\\fbox":a.setAttribute("notation","box");break;case"\\angl":a.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,a.setAttribute("width","+"+2*n+"pt"),a.setAttribute("height","+"+2*n+"pt"),a.setAttribute("lspace",n+"pt"),a.setAttribute("voffset",n+"pt"),t.label==="\\fcolorbox"){var r=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);a.setAttribute("style","border: "+z(r)+" solid "+t.borderColor)}break;case"\\xcancel":a.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&a.setAttribute("mathbackground",t.backgroundColor),a};F({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=V(e[0],"color-token").color,s=e[1];return{type:"enclose",mode:a.mode,label:r,backgroundColor:i,body:s}},htmlBuilder:Or,mathmlBuilder:Br});F({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=V(e[0],"color-token").color,s=V(e[1],"color-token").color,l=e[2];return{type:"enclose",mode:a.mode,label:r,backgroundColor:s,borderColor:i,body:l}},htmlBuilder:Or,mathmlBuilder:Br});F({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\fbox",body:e[0]}}});F({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:Or,mathmlBuilder:Br});F({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t;n.mode==="math"&&n.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:Or,mathmlBuilder:Br});F({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\angl",body:e[0]}}});var Al={};function pt(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:s}=t,l={type:e,numArgs:a.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:r},c=0;c<n.length;++c)Al[n[c]]=l;i&&(hr[e]=i),s&&(pr[e]=s)}var Tl={};function p(t,e){Tl[t]=e}class Be{constructor(e,n,a){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=n,this.end=a}static range(e,n){return n?!e||!e.loc||!n.loc||e.loc.lexer!==n.loc.lexer?null:new Be(e.loc.lexer,e.loc.start,n.loc.end):e&&e.loc}}class je{constructor(e,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=n}range(e,n){return new je(n,Be.range(this,e))}}function Oo(t){var e=[];t.consumeSpaces();var n=t.fetch().text;for(n==="\\relax"&&(t.consume(),t.consumeSpaces(),n=t.fetch().text);n==="\\hline"||n==="\\hdashline";)t.consume(),e.push(n==="\\hdashline"),t.consumeSpaces(),n=t.fetch().text;return e}var Dr=t=>{var e=t.parser.settings;if(!e.displayMode)throw new q("{"+t.envName+"} can be used only in display mode.")},Bh=new Set(["gather","gather*"]);function Bs(t){if(!t.includes("ed"))return!t.includes("*")}function Ut(t,e,n){var{hskipBeforeAndAfter:a,addJot:r,cols:i,arraystretch:s,colSeparationType:l,autoTag:c,singleRow:h,emptySingleRow:m,maxNumCols:f,leqno:b}=e;if(t.gullet.beginGroup(),h||t.gullet.macros.set("\\cr","\\\\\\relax"),!s){var g=t.gullet.expandMacroAsText("\\arraystretch");if(g==null)s=1;else if(s=parseFloat(g),!s||s<0)throw new q("Invalid \\arraystretch: "+g)}t.gullet.beginGroup();var k=[],T=[k],S=[],C=[],N=c!=null?[]:void 0;function O(){c&&t.gullet.macros.set("\\@eqnsw","1",!0)}function E(){N&&(t.gullet.macros.get("\\df@tag")?(N.push(t.subparse([new je("\\df@tag")])),t.gullet.macros.set("\\df@tag",void 0,!0)):N.push(!!c&&t.gullet.macros.get("\\@eqnsw")==="1"))}for(O(),C.push(Oo(t));;){var B=t.parseExpression(!1,h?"\\end":"\\\\");t.gullet.endGroup(),t.gullet.beginGroup();var P={type:"ordgroup",mode:t.mode,body:B};n&&(P={type:"styling",mode:t.mode,style:n,resetFont:!0,body:[P]}),k.push(P);var M=t.fetch().text;if(M==="&"){if(f&&k.length===f){if(h||l)throw new q("Too many tab characters: &",t.nextToken);t.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}t.consume()}else if(M==="\\end"){E(),k.length===1&&P.type==="styling"&&P.body.length===1&&P.body[0].type==="ordgroup"&&P.body[0].body.length===0&&(T.length>1||!m)&&T.pop(),C.length<T.length+1&&C.push([]);break}else if(M==="\\\\"){t.consume();var R=void 0;t.gullet.future().text!==" "&&(R=t.parseSizeGroup(!0)),S.push(R?R.value:null),E(),C.push(Oo(t)),k=[],T.push(k),O()}else throw new q("Expected & or \\\\ or \\cr or \\end",t.nextToken)}return t.gullet.endGroup(),t.gullet.endGroup(),{type:"array",mode:t.mode,addJot:r,arraystretch:s,body:T,cols:i,rowGaps:S,hskipBeforeAndAfter:a,hLinesBeforeRow:C,colSeparationType:l,tags:N,leqno:b}}function Ds(t){return t.slice(0,1)==="d"?"display":"text"}var mt=function(e,n){var a,r,i=e.body.length,s=e.hLinesBeforeRow,l=0,c=new Array(i),h=[],m=Math.max(n.fontMetrics().arrayRuleWidth,n.minRuleThickness),f=1/n.fontMetrics().ptPerEm,b=5*f;if(e.colSeparationType&&e.colSeparationType==="small"){var g=n.havingStyle(Q.SCRIPT).sizeMultiplier;b=.2778*(g/n.sizeMultiplier)}var k=e.colSeparationType==="CD"?se({number:3,unit:"ex"},n):12*f,T=3*f,S=e.arraystretch*k,C=.7*S,N=.3*S,O=0;function E(Da){for(var Fa=0;Fa<Da.length;++Fa)Fa>0&&(O+=.25),h.push({pos:O,isDashed:Da[Fa]})}for(E(s[0]),a=0;a<e.body.length;++a){var B=e.body[a],P=C,M=N;l<B.length&&(l=B.length);var R={cells:new Array(B.length),height:0,depth:0,pos:0};for(r=0;r<B.length;++r){var D=J(B[r],n);M<D.depth&&(M=D.depth),P<D.height&&(P=D.height),R.cells[r]=D}var Y=e.rowGaps[a],W=0;Y&&(W=se(Y,n),W>0&&(W+=N,M<W&&(M=W),W=0)),e.addJot&&a<e.body.length-1&&(M+=T),R.height=P,R.depth=M,O+=P,R.pos=O,O+=M+W,c[a]=R,E(s[a+1])}var j=O/2+n.fontMetrics().axisHeight,ge=e.cols||[],ce=[],xe,De,Ye=[];if(e.tags&&e.tags.some(Da=>Da))for(a=0;a<i;++a){var rt=c[a],Fe=rt.pos-j,Ae=e.tags[a],Te=void 0;Ae===!0?Te=_(["eqn-num"],[],n):Ae===!1?Te=_([],[],n):Te=_([],we(Ae,n,!0),n),Te.depth=rt.depth,Te.height=rt.height,Ye.push({type:"elem",elem:Te,shift:Fe})}for(r=0,De=0;r<l||De<ge.length;++r,++De){for(var vt,$e=ge[De],Ve=!0;((X=$e)==null?void 0:X.type)==="separator";){var X;if(Ve||(xe=_(["arraycolsep"],[]),xe.style.width=z(n.fontMetrics().doubleRuleSep),ce.push(xe)),$e.separator==="|"||$e.separator===":"){var le=$e.separator==="|"?"solid":"dashed",Xe=_(["vertical-separator"],[],n);Xe.style.height=z(O),Xe.style.borderRightWidth=z(m),Xe.style.borderRightStyle=le,Xe.style.margin="0 "+z(-m/2);var It=O-j;It&&(Xe.style.verticalAlign=z(-It)),ce.push(Xe)}else throw new q("Invalid separator type: "+$e.separator);De++,$e=ge[De],Ve=!1}if(!(r>=l)){var _t=void 0;if(r>0||e.hskipBeforeAndAfter){var za,K;_t=(za=(K=$e)==null?void 0:K.pregap)!=null?za:b,_t!==0&&(xe=_(["arraycolsep"],[]),xe.style.width=z(_t),ce.push(xe))}var re=[];for(a=0;a<i;++a){var be=c[a],ke=be.cells[r];if(ke){var Ke=be.pos-j;ke.depth=be.depth,ke.height=be.height,re.push({type:"elem",elem:ke,shift:Ke})}}var Vr=Z({positionType:"individualShift",children:re}),Xr=_(["col-align-"+(((vt=$e)==null?void 0:vt.align)||"c")],[Vr]);if(ce.push(Xr),r<l-1||e.hskipBeforeAndAfter){var Oa,lo;_t=(Oa=(lo=$e)==null?void 0:lo.postgap)!=null?Oa:b,_t!==0&&(xe=_(["arraycolsep"],[]),xe.style.width=z(_t),ce.push(xe))}}}var Ba=_(["mtable"],ce);if(h.length>0){for(var xc=Bn("hline",n,m),kc=Bn("hdashline",n,m),Kr=[{type:"elem",elem:Ba,shift:0}];h.length>0;){var co=h.pop(),uo=co.pos-j;co.isDashed?Kr.push({type:"elem",elem:kc,shift:uo}):Kr.push({type:"elem",elem:xc,shift:uo})}Ba=Z({positionType:"individualShift",children:Kr})}if(Ye.length===0)return _(["mord"],[Ba],n);var $c=Z({positionType:"individualShift",children:Ye}),Sc=_(["tag"],[$c],n);return Mt([Ba,Sc])},Dh={c:"center ",l:"left ",r:"right "},ft=function(e,n){for(var a=[],r=new L("mtd",[],["mtr-glue"]),i=new L("mtd",[],["mml-eqn-num"]),s=0;s<e.body.length;s++){for(var l=e.body[s],c=[],h=0;h<l.length;h++)c.push(new L("mtd",[te(l[h],n)]));e.tags&&e.tags[s]&&(c.unshift(r),c.push(r),e.leqno?c.unshift(i):c.push(i)),a.push(new L("mtr",c))}var m=new L("mtable",a),f=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);m.setAttribute("rowspacing",z(f));var b="",g="";if(e.cols&&e.cols.length>0){var k=e.cols,T="",S=!1,C=0,N=k.length;k[0].type==="separator"&&(b+="top ",C=1),k[k.length-1].type==="separator"&&(b+="bottom ",N-=1);for(var O=C;O<N;O++){var E=k[O];E.type==="align"?(g+=Dh[E.align],S&&(T+="none "),S=!0):E.type==="separator"&&S&&(T+=E.separator==="|"?"solid ":"dashed ",S=!1)}m.setAttribute("columnalign",g.trim()),/[sd]/.test(T)&&m.setAttribute("columnlines",T.trim())}if(e.colSeparationType==="align"){for(var B=e.cols||[],P="",M=1;M<B.length;M++)P+=M%2?"0em ":"1em ";m.setAttribute("columnspacing",P.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?m.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?m.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?m.setAttribute("columnspacing","0.5em"):m.setAttribute("columnspacing","1em");var R="",D=e.hLinesBeforeRow;b+=D[0].length>0?"left ":"",b+=D[D.length-1].length>0?"right ":"";for(var Y=1;Y<D.length-1;Y++)R+=D[Y].length===0?"none ":D[Y][0]?"dashed ":"solid ";return/[sd]/.test(R)&&m.setAttribute("rowlines",R.trim()),b!==""&&(m=new L("menclose",[m]),m.setAttribute("notation",b.trim())),e.arraystretch&&e.arraystretch<1&&(m=new L("mstyle",[m]),m.setAttribute("scriptlevel","1")),m},Cl=function(e,n){e.envName.includes("ed")||Dr(e);var a=[],r=e.envName.includes("at")?"alignat":"align",i=e.envName==="split",s=Ut(e.parser,{cols:a,addJot:!0,autoTag:i?void 0:Bs(e.envName),emptySingleRow:!0,colSeparationType:r,maxNumCols:i?2:void 0,leqno:e.parser.settings.leqno},"display"),l=0,c=0,h={type:"ordgroup",mode:e.mode,body:[]};if(n[0]&&n[0].type==="ordgroup"){for(var m="",f=0;f<n[0].body.length;f++){var b=V(n[0].body[f],"textord");m+=b.text}l=Number(m),c=l*2}var g=!c;s.body.forEach(function(C){for(var N=1;N<C.length;N+=2){var O=V(C[N],"styling"),E=V(O.body[0],"ordgroup");E.body.unshift(h)}if(g)c<C.length&&(c=C.length);else{var B=C.length/2;if(l<B)throw new q("Too many math in a row: "+("expected "+l+", but got "+B),C[0])}});for(var k=0;k<c;++k){var T="r",S=0;k%2===1?T="l":k>0&&g&&(S=1),a[k]={type:"align",align:T,pregap:S,postgap:0}}return s.colSeparationType=g?"align":"alignat",s};pt({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var n=qr(e[0]),a=n?[e[0]]:V(e[0],"ordgroup").body,r=a.map(function(s){var l=Rr(s),c=l.text;if("lcr".includes(c))return{type:"align",align:c};if(c==="|")return{type:"separator",separator:"|"};if(c===":")return{type:"separator",separator:":"};throw new q("Unknown column alignment: "+c,s)}),i={cols:r,hskipBeforeAndAfter:!0,maxNumCols:r.length};return Ut(t.parser,i,Ds(t.envName))},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],n="c",a={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(t.envName.charAt(t.envName.length-1)==="*"){var r=t.parser;if(r.consumeSpaces(),r.fetch().text==="["){if(r.consume(),r.consumeSpaces(),n=r.fetch().text,!"lcr".includes(n))throw new q("Expected l or c or r",r.nextToken);r.consume(),r.consumeSpaces(),r.expect("]"),r.consume(),a.cols=[{type:"align",align:n}]}}var i=Ut(t.parser,a,Ds(t.envName)),s=Math.max(0,...i.body.map(l=>l.length));return i.cols=new Array(s).fill({type:"align",align:n}),e?{type:"leftright",mode:t.mode,body:[i],left:e[0],right:e[1],rightColor:void 0}:i},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},n=Ut(t.parser,e,"script");return n.colSeparationType="small",n},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var n=qr(e[0]),a=n?[e[0]]:V(e[0],"ordgroup").body,r=a.map(function(l){var c=Rr(l),h=c.text;if("lc".includes(h))return{type:"align",align:h};throw new q("Unknown column alignment: "+h,l)});if(r.length>1)throw new q("{subarray} can contain only one column");var i={cols:r,hskipBeforeAndAfter:!1,arraystretch:.5},s=Ut(t.parser,i,"script");if(s.body.length>0&&s.body[0].length>1)throw new q("{subarray} can contain only one column");return s},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=Ut(t.parser,e,Ds(t.envName));return{type:"leftright",mode:t.mode,body:[n],left:t.envName.includes("r")?".":"\\{",right:t.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:Cl,htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){Bh.has(t.envName)&&Dr(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:Bs(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return Ut(t.parser,e,"display")},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:Cl,htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){Dr(t);var e={autoTag:Bs(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return Ut(t.parser,e,"display")},htmlBuilder:mt,mathmlBuilder:ft});pt({type:"array",names:["CD"],props:{numArgs:0},handler(t){return Dr(t),Th(t.parser)},htmlBuilder:mt,mathmlBuilder:ft});p("\\nonumber","\\gdef\\@eqnsw{0}");p("\\notag","\\nonumber");F({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(t,e){throw new q(t.funcName+" valid only within array environment")}});var Bo=Al;F({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];if(r.type!=="ordgroup")throw new q("Invalid environment name",r);for(var i="",s=0;s<r.body.length;++s)i+=V(r.body[s],"textord").text;if(a==="\\begin"){if(!Bo.hasOwnProperty(i))throw new q("No such environment: "+i,r);var l=Bo[i],{args:c,optArgs:h}=n.parseArguments("\\begin{"+i+"}",l),m={mode:n.mode,envName:i,parser:n},f=l.handler(m,c,h);n.expect("\\end",!1);var b=n.nextToken,g=V(n.parseFunction(),"environment");if(g.name!==i)throw new q("Mismatch: \\begin{"+i+"} matched by \\end{"+g.name+"}",b);return f}return{type:"environment",mode:n.mode,name:i,nameGroup:r}}});var Nl=(t,e)=>{var n=t.font,a=e.withFont(n);return J(t.body,a)},El=(t,e)=>{var n=t.font,a=e.withFont(n);return te(t.body,a)},Do={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};F({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=mr(e[0]),i=a;return i in Do&&(i=Do[i]),{type:"font",mode:n.mode,font:i.slice(1),body:r}},htmlBuilder:Nl,mathmlBuilder:El});F({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"mclass",mode:n.mode,mclass:Lr(a),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:a}],isCharacterBox:Nt(a)}}});F({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,breakOnTokenText:r}=t,{mode:i}=n,s=n.parseExpression(!0,r);return{type:"font",mode:i,font:"math"+a.slice(1),body:{type:"ordgroup",mode:n.mode,body:s}}},htmlBuilder:Nl,mathmlBuilder:El});var Fh=(t,e)=>{var n=e.style,a=n.fracNum(),r=n.fracDen(),i;i=e.havingStyle(a);var s=J(t.numer,i,e);if(t.continued){var l=8.5/e.fontMetrics().ptPerEm,c=3.5/e.fontMetrics().ptPerEm;s.height=s.height<l?l:s.height,s.depth=s.depth<c?c:s.depth}i=e.havingStyle(r);var h=J(t.denom,i,e),m,f,b;t.hasBarLine?(t.barSize?(f=se(t.barSize,e),m=Bn("frac-line",e,f)):m=Bn("frac-line",e),f=m.height,b=m.height):(m=null,f=0,b=e.fontMetrics().defaultRuleThickness);var g,k,T;n.size===Q.DISPLAY.size?(g=e.fontMetrics().num1,f>0?k=3*b:k=7*b,T=e.fontMetrics().denom1):(f>0?(g=e.fontMetrics().num2,k=b):(g=e.fontMetrics().num3,k=3*b),T=e.fontMetrics().denom2);var S;if(m){var N=e.fontMetrics().axisHeight;g-s.depth-(N+.5*f)<k&&(g+=k-(g-s.depth-(N+.5*f))),N-.5*f-(h.height-T)<k&&(T+=k-(N-.5*f-(h.height-T)));var O=-(N-.5*f);S=Z({positionType:"individualShift",children:[{type:"elem",elem:h,shift:T},{type:"elem",elem:m,shift:O},{type:"elem",elem:s,shift:-g}]})}else{var C=g-s.depth-(h.height-T);C<k&&(g+=.5*(k-C),T+=.5*(k-C)),S=Z({positionType:"individualShift",children:[{type:"elem",elem:h,shift:T},{type:"elem",elem:s,shift:-g}]})}i=e.havingStyle(n),S.height*=i.sizeMultiplier/e.sizeMultiplier,S.depth*=i.sizeMultiplier/e.sizeMultiplier;var E;n.size===Q.DISPLAY.size?E=e.fontMetrics().delim1:n.size===Q.SCRIPTSCRIPT.size?E=e.havingStyle(Q.SCRIPT).fontMetrics().delim2:E=e.fontMetrics().delim2;var B,P;return t.leftDelim==null?B=Sa(e,["mopen"]):B=Yi(t.leftDelim,E,!0,e.havingStyle(n),t.mode,["mopen"]),t.continued?P=_([]):t.rightDelim==null?P=Sa(e,["mclose"]):P=Yi(t.rightDelim,E,!0,e.havingStyle(n),t.mode,["mclose"]),_(["mord"].concat(i.sizingClasses(e)),[B,_(["mfrac"],[S]),P],e)},Hh=(t,e)=>{var n=new L("mfrac",[te(t.numer,e),te(t.denom,e)]);if(!t.hasBarLine)n.setAttribute("linethickness","0px");else if(t.barSize){var a=se(t.barSize,e);n.setAttribute("linethickness",z(a))}if(t.leftDelim!=null||t.rightDelim!=null){var r=[];if(t.leftDelim!=null){var i=new L("mo",[new me(t.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),r.push(i)}if(r.push(n),t.rightDelim!=null){var s=new L("mo",[new me(t.rightDelim.replace("\\",""))]);s.setAttribute("fence","true"),r.push(s)}return qs(r)}return n},Ml=(t,e)=>{if(!e)return t;var n={type:"styling",mode:t.mode,style:e,body:[t]};return n};F({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=e[1],s,l=null,c=null;switch(a){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":s=!0;break;case"\\\\atopfrac":s=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":s=!1,l="(",c=")";break;case"\\\\bracefrac":s=!1,l="\\{",c="\\}";break;case"\\\\brackfrac":s=!1,l="[",c="]";break;default:throw new Error("Unrecognized genfrac command")}var h=a==="\\cfrac",m=null;return h||a.startsWith("\\d")?m="display":a.startsWith("\\t")&&(m="text"),Ml({type:"genfrac",mode:n.mode,numer:r,denom:i,continued:h,hasBarLine:s,leftDelim:l,rightDelim:c,barSize:null},m)},htmlBuilder:Fh,mathmlBuilder:Hh});F({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(t){var{parser:e,funcName:n,token:a}=t,r;switch(n){case"\\over":r="\\frac";break;case"\\choose":r="\\binom";break;case"\\atop":r="\\\\atopfrac";break;case"\\brace":r="\\\\bracefrac";break;case"\\brack":r="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:r,token:a}}});var Fo=["display","text","script","scriptscript"],Ho=function(e){var n=null;return e.length>0&&(n=e,n=n==="."?null:n),n};F({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(t,e){var{parser:n}=t,a=e[4],r=e[5],i=mr(e[0]),s=i.type==="atom"&&i.family==="open"?Ho(i.text):null,l=mr(e[1]),c=l.type==="atom"&&l.family==="close"?Ho(l.text):null,h=V(e[2],"size"),m,f=null;h.isBlank?m=!0:(f=h.value,m=f.number>0);var b=null,g=e[3];if(g.type==="ordgroup"){if(g.body.length>0){var k=V(g.body[0],"textord");b=Fo[Number(k.text)]}}else g=V(g,"textord"),b=Fo[Number(g.text)];return Ml({type:"genfrac",mode:n.mode,numer:a,denom:r,continued:!1,hasBarLine:m,barSize:f,leftDelim:s,rightDelim:c},b)}});F({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(t,e){var{parser:n,funcName:a,token:r}=t;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:V(e[0],"size").value,token:r}}});F({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=V(e[1],"infix").size;if(!i)throw new Error("\\\\abovefrac expected size, but got "+String(i));var s=e[2],l=i.number>0;return{type:"genfrac",mode:n.mode,numer:r,denom:s,continued:!1,hasBarLine:l,barSize:i,leftDelim:null,rightDelim:null}}});var Il=(t,e)=>{var n=e.style,a,r;t.type==="supsub"?(a=t.sup?J(t.sup,e.havingStyle(n.sup()),e):J(t.sub,e.havingStyle(n.sub()),e),r=V(t.base,"horizBrace")):r=V(t,"horizBrace");var i=J(r.base,e.havingBaseStyle(Q.DISPLAY)),s=_r(r,e),l;if(r.isOver?l=Z({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:s,wrapperClasses:["svg-align"]}]}):l=Z({positionType:"bottom",positionData:i.depth+.1+s.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),a){var c=_(["minner",r.isOver?"mover":"munder"],[l],e);r.isOver?l=Z({positionType:"firstBaseline",children:[{type:"elem",elem:c},{type:"kern",size:.2},{type:"elem",elem:a}]}):l=Z({positionType:"bottom",positionData:c.depth+.2+a.height+a.depth,children:[{type:"elem",elem:a},{type:"kern",size:.2},{type:"elem",elem:c}]})}return _(["minner",r.isOver?"mover":"munder"],[l],e)},Ph=(t,e)=>{var n=Ir(t.label);return new L(t.isOver?"mover":"munder",[te(t.base,e),n])};F({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"horizBrace",mode:n.mode,label:a,isOver:a.includes("\\over"),base:e[0]}},htmlBuilder:Il,mathmlBuilder:Ph});F({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[1],r=V(e[0],"url").url;return n.settings.isTrusted({command:"\\href",url:r})?{type:"href",mode:n.mode,href:r,body:pe(a)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var n=we(t.body,e,!1);return th(t.href,[],n,e)},mathmlBuilder:(t,e)=>{var n=Wt(t.body,e);return n instanceof L||(n=new L("mrow",[n])),n.setAttribute("href",t.href),n}});F({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=V(e[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:a}))return n.formatUnsupportedCmd("\\url");for(var r=[],i=0;i<a.length;i++){var s=a[i];s==="~"&&(s="\\textasciitilde"),r.push({type:"textord",mode:"text",text:s})}var l={type:"text",mode:n.mode,font:"\\texttt",body:r};return{type:"href",mode:n.mode,href:a,body:pe(l)}}});F({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(t,e){var{parser:n}=t;return{type:"hbox",mode:n.mode,body:pe(e[0])}},htmlBuilder(t,e){var n=we(t.body,e.withFont(""),!1);return Mt(n)},mathmlBuilder(t,e){return new L("mrow",Qe(t.body,e.withFont("")))}});F({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,token:r}=t,i=V(e[0],"raw").string,s=e[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var l,c={};switch(a){case"\\htmlClass":c.class=i,l={command:"\\htmlClass",class:i};break;case"\\htmlId":c.id=i,l={command:"\\htmlId",id:i};break;case"\\htmlStyle":c.style=i,l={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var h=i.split(","),m=0;m<h.length;m++){var f=h[m],b=f.indexOf("=");if(b<0)throw new q("\\htmlData key/value '"+f+"' missing equals sign");var g=f.slice(0,b),k=f.slice(b+1);c["data-"+g.trim()]=k}l={command:"\\htmlData",attributes:c};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(l)?{type:"html",mode:n.mode,attributes:c,body:pe(s)}:n.formatUnsupportedCmd(a)},htmlBuilder:(t,e)=>{var n=we(t.body,e,!1),a=["enclosing"];t.attributes.class&&a.push(...t.attributes.class.trim().split(/\s+/));var r=_(a,n,e);for(var i in t.attributes)i!=="class"&&t.attributes.hasOwnProperty(i)&&r.setAttribute(i,t.attributes[i]);return r},mathmlBuilder:(t,e)=>Wt(t.body,e)});F({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"htmlmathml",mode:n.mode,html:pe(e[0]),mathml:pe(e[1])}},htmlBuilder:(t,e)=>{var n=we(t.html,e,!1);return Mt(n)},mathmlBuilder:(t,e)=>Wt(t.mathml,e)});var mi=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var n=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!n)throw new q("Invalid size: '"+e+"' in \\includegraphics");var a={number:+(n[1]+n[2]),unit:n[3]};if(!Y0(a))throw new q("Invalid unit: '"+a.unit+"' in \\includegraphics.");return a};F({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(t,e,n)=>{var{parser:a}=t,r={number:0,unit:"em"},i={number:.9,unit:"em"},s={number:0,unit:"em"},l="";if(n[0])for(var c=V(n[0],"raw").string,h=c.split(","),m=0;m<h.length;m++){var f=h[m].split("=");if(f.length===2){var b=f[1].trim();switch(f[0].trim()){case"alt":l=b;break;case"width":r=mi(b);break;case"height":i=mi(b);break;case"totalheight":s=mi(b);break;default:throw new q("Invalid key: '"+f[0]+"' in \\includegraphics.")}}}var g=V(e[0],"url").url;return l===""&&(l=g,l=l.replace(/^.*[\\/]/,""),l=l.substring(0,l.lastIndexOf("."))),a.settings.isTrusted({command:"\\includegraphics",url:g})?{type:"includegraphics",mode:a.mode,alt:l,width:r,height:i,totalheight:s,src:g}:a.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var n=se(t.height,e),a=0;t.totalheight.number>0&&(a=se(t.totalheight,e)-n);var r=0;t.width.number>0&&(r=se(t.width,e));var i={height:z(n+a)};r>0&&(i.width=z(r)),a>0&&(i.verticalAlign=z(-a));var s=new ju(t.src,t.alt,i);return s.height=n,s.depth=a,s},mathmlBuilder:(t,e)=>{var n=new L("mglyph",[]);n.setAttribute("alt",t.alt);var a=se(t.height,e),r=0;if(t.totalheight.number>0&&(r=se(t.totalheight,e)-a,n.setAttribute("valign",z(-r))),n.setAttribute("height",z(a+r)),t.width.number>0){var i=se(t.width,e);n.setAttribute("width",z(i))}return n.setAttribute("src",t.src),n}});F({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=V(e[0],"size");if(n.settings.strict){var i=a[1]==="m",s=r.value.unit==="mu";i?(s||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" supports only mu units, "+("not "+r.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" works only in math mode")):s&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:r.value}},htmlBuilder(t,e){return el(t.dimension,e)},mathmlBuilder(t,e){var n=se(t.dimension,e);return new sl(n)}});F({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"lap",mode:n.mode,alignment:a.slice(5),body:r}},htmlBuilder:(t,e)=>{var n;t.alignment==="clap"?(n=_([],[J(t.body,e)]),n=_(["inner"],[n],e)):n=_(["inner"],[J(t.body,e)]);var a=_(["fix"],[]),r=_([t.alignment],[n,a],e),i=_(["strut"]);return i.style.height=z(r.height+r.depth),r.depth&&(i.style.verticalAlign=z(-r.depth)),r.children.unshift(i),r=_(["thinbox"],[r],e),_(["mord","vbox"],[r],e)},mathmlBuilder:(t,e)=>{var n=new L("mpadded",[te(t.body,e)]);if(t.alignment!=="rlap"){var a=t.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",a+"width")}return n.setAttribute("width","0px"),n}});F({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){var{funcName:n,parser:a}=t,r=a.mode;a.switchMode("math");var i=n==="\\("?"\\)":"$",s=a.parseExpression(!1,i);return a.expect(i),a.switchMode(r),{type:"styling",mode:a.mode,style:"text",resetFont:!0,body:s}}});F({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){throw new q("Mismatched "+t.funcName)}});var Po=(t,e)=>{switch(e.style.size){case Q.DISPLAY.size:return t.display;case Q.TEXT.size:return t.text;case Q.SCRIPT.size:return t.script;case Q.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};F({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"mathchoice",mode:n.mode,display:pe(e[0]),text:pe(e[1]),script:pe(e[2]),scriptscript:pe(e[3])}},htmlBuilder:(t,e)=>{var n=Po(t,e),a=we(n,e,!1);return Mt(a)},mathmlBuilder:(t,e)=>{var n=Po(t,e);return Wt(n,e)}});var _l=(t,e,n,a,r,i,s)=>{t=_([],[t]);var l=n&&Nt(n),c,h;if(e){var m=J(e,a.havingStyle(r.sup()),a);h={elem:m,kern:Math.max(a.fontMetrics().bigOpSpacing1,a.fontMetrics().bigOpSpacing3-m.depth)}}if(n){var f=J(n,a.havingStyle(r.sub()),a);c={elem:f,kern:Math.max(a.fontMetrics().bigOpSpacing2,a.fontMetrics().bigOpSpacing4-f.height)}}var b;if(h&&c){var g=a.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+t.depth+s;b=Z({positionType:"bottom",positionData:g,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:z(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:z(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else if(c){var k=t.height-s;b=Z({positionType:"top",positionData:k,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:z(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t}]})}else if(h){var T=t.depth+s;b=Z({positionType:"bottom",positionData:T,children:[{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:z(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else return t;var S=[b];if(c&&i!==0&&!l){var C=_(["mspace"],[],a);C.style.marginRight=z(i),S.unshift(C)}return _(["mop","op-limits"],S,a)},Rl=new Set(["\\smallint"]),Vn=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=V(t.base,"op"),r=!0):i=V(t,"op");var s=e.style,l=!1;s.size===Q.DISPLAY.size&&i.symbol&&!Rl.has(i.name)&&(l=!0);var c,h;if(i.symbol){var m=l?"Size2-Regular":"Size1-Regular",f="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(f=i.name.slice(1),i.name=f==="oiint"?"\\iint":"\\iiint"),c=Le(i.name,m,"math",e,["mop","op-symbol",l?"large-op":"small-op"]),h=c.italic,f.length>0){var b=nl(f+"Size"+(l?"2":"1"),e);c=Z({positionType:"individualShift",children:[{type:"elem",elem:c,shift:0},{type:"elem",elem:b,shift:l?.08:0}]}),i.name="\\"+f,c.classes.unshift("mop"),c.italic=h}}else if(i.body){var g=we(i.body,e,!0);g.length===1&&g[0]instanceof We?(c=g[0],c.classes[0]="mop"):c=_(["mop"],g,e)}else{for(var k=[],T=1;T<i.name.length;T++)k.push(_s(i.name[T],i.mode,e));c=_(["mop"],k,e)}var S=0,C=0;if((c instanceof We||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var N;S=(c.height-c.depth)/2-e.fontMetrics().axisHeight,C=(N=c.italic)!=null?N:0}return r?_l(c,n,a,e,s,C,S):(S&&(c.style.position="relative",c.style.top=z(S)),c)},La=(t,e)=>{var n;if(t.symbol)n=new L("mo",[nt(t.name,t.mode)]),Rl.has(t.name)&&n.setAttribute("largeop","false");else if(t.body)n=new L("mo",Qe(t.body,e));else{n=new L("mi",[new me(t.name.slice(1))]);var a=new L("mo",[nt("⁡","text")]);t.parentIsSupSub?n=new L("mrow",[n,a]):n=il([n,a])}return n},jh={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};F({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=a;return r.length===1&&(r=jh[r]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:Vn,mathmlBuilder:La});F({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:pe(a)}},htmlBuilder:Vn,mathmlBuilder:La});var Wh={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};F({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Vn,mathmlBuilder:La});F({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Vn,mathmlBuilder:La});F({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(t){var{parser:e,funcName:n}=t,a=n;return a.length===1&&(a=Wh[a]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Vn,mathmlBuilder:La});var ql=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=V(t.base,"operatorname"),r=!0):i=V(t,"operatorname");var s;if(i.body.length>0){for(var l=i.body.map(f=>{var b="text"in f?f.text:void 0;return typeof b=="string"?{type:"textord",mode:f.mode,text:b}:f}),c=we(l,e.withFont("mathrm"),!0),h=0;h<c.length;h++){var m=c[h];m instanceof We&&(m.text=m.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}s=_(["mop"],c,e)}else s=_(["mop"],[],e);return r?_l(s,n,a,e,e.style,0,0):s},Uh=(t,e)=>{for(var n=Qe(t.body,e.withFont("mathrm")),a=!0,r=0;r<n.length;r++){var i=n[r];if(!(i instanceof sl))if(i instanceof L)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var s=i.children[0];i.children.length===1&&s instanceof me?s.text=s.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):a=!1;break}default:a=!1}else a=!1}if(a){var l=n.map(m=>m.toText()).join("");n=[new me(l)]}var c=new L("mi",n);c.setAttribute("mathvariant","normal");var h=new L("mo",[nt("⁡","text")]);return t.parentIsSupSub?new L("mrow",[c,h]):il([c,h])};F({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"operatorname",mode:n.mode,body:pe(r),alwaysHandleSupSub:a==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:ql,mathmlBuilder:Uh});p("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");un({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?Mt(we(t.body,e,!1)):_(["mord"],we(t.body,e,!0),e)},mathmlBuilder(t,e){return Wt(t.body,e,!0)}});F({type:"overline",names:["\\overline"],props:{numArgs:1},handler(t,e){var{parser:n}=t,a=e[0];return{type:"overline",mode:n.mode,body:a}},htmlBuilder(t,e){var n=J(t.body,e.havingCrampedStyle()),a=Bn("overline-line",e),r=e.fontMetrics().defaultRuleThickness,i=Z({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*r},{type:"elem",elem:a},{type:"kern",size:r}]});return _(["mord","overline"],[i],e)},mathmlBuilder(t,e){var n=new L("mo",[new me("‾")]);n.setAttribute("stretchy","true");var a=new L("mover",[te(t.body,e),n]);return a.setAttribute("accent","true"),a}});F({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"phantom",mode:n.mode,body:pe(a)}},htmlBuilder:(t,e)=>{var n=we(t.body,e.withPhantom(),!1);return Mt(n)},mathmlBuilder:(t,e)=>{var n=Qe(t.body,e);return new L("mphantom",n)}});p("\\hphantom","\\smash{\\phantom{#1}}");F({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"vphantom",mode:n.mode,body:a}},htmlBuilder:(t,e)=>{var n=_(["inner"],[J(t.body,e.withPhantom())]),a=_(["fix"],[]);return _(["mord","rlap"],[n,a],e)},mathmlBuilder:(t,e)=>{var n=Qe(pe(t.body),e),a=new L("mphantom",n),r=new L("mpadded",[a]);return r.setAttribute("width","0px"),r}});F({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t,a=V(e[0],"size").value,r=e[1];return{type:"raisebox",mode:n.mode,dy:a,body:r}},htmlBuilder(t,e){var n=J(t.body,e),a=se(t.dy,e);return Z({positionType:"shift",positionData:-a,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new L("mpadded",[te(t.body,e)]),a=t.dy.number+t.dy.unit;return n.setAttribute("voffset",a),n}});F({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(t){var{parser:e}=t;return{type:"internal",mode:e.mode}}});F({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(t,e,n){var{parser:a}=t,r=n[0],i=V(e[0],"size"),s=V(e[1],"size");return{type:"rule",mode:a.mode,shift:r&&V(r,"size").value,width:i.value,height:s.value}},htmlBuilder(t,e){var n=_(["mord","rule"],[],e),a=se(t.width,e),r=se(t.height,e),i=t.shift?se(t.shift,e):0;return n.style.borderRightWidth=z(a),n.style.borderTopWidth=z(r),n.style.bottom=z(i),n.width=a,n.height=r+i,n.depth=-i,n.maxFontSize=r*1.125*e.sizeMultiplier,n},mathmlBuilder(t,e){var n=se(t.width,e),a=se(t.height,e),r=t.shift?se(t.shift,e):0,i=e.color&&e.getColor()||"black",s=new L("mspace");s.setAttribute("mathbackground",i),s.setAttribute("width",z(n)),s.setAttribute("height",z(a));var l=new L("mpadded",[s]);return r>=0?l.setAttribute("height",z(r)):(l.setAttribute("height",z(r)),l.setAttribute("depth",z(-r))),l.setAttribute("voffset",z(r)),l}});function Ll(t,e,n){for(var a=we(t,e,!1),r=e.sizeMultiplier/n.sizeMultiplier,i=0;i<a.length;i++){var s=a[i].classes.indexOf("sizing");s<0?Array.prototype.push.apply(a[i].classes,e.sizingClasses(n)):a[i].classes[s+1]==="reset-size"+e.size&&(a[i].classes[s+1]="reset-size"+n.size),a[i].height*=r,a[i].depth*=r}return Mt(a)}var jo=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Gh=(t,e)=>{var n=e.havingSize(t.size);return Ll(t.body,n,e)};F({type:"sizing",names:jo,props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!1,n);return{type:"sizing",mode:r.mode,size:jo.indexOf(a)+1,body:i}},htmlBuilder:Gh,mathmlBuilder:(t,e)=>{var n=e.havingSize(t.size),a=Qe(t.body,n),r=new L("mstyle",a);return r.setAttribute("mathsize",z(n.sizeMultiplier)),r}});F({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(t,e,n)=>{var{parser:a}=t,r=!1,i=!1,s=n[0]&&V(n[0],"ordgroup");if(s)for(var l,c=0;c<s.body.length;++c){var h=s.body[c];if(l=Rr(h).text,l==="t")r=!0;else if(l==="b")i=!0;else{r=!1,i=!1;break}}else r=!0,i=!0;var m=e[0];return{type:"smash",mode:a.mode,body:m,smashHeight:r,smashDepth:i}},htmlBuilder:(t,e)=>{var n=_([],[J(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return n;if(t.smashHeight&&(n.height=0),t.smashDepth&&(n.depth=0),t.smashHeight&&t.smashDepth)return _(["mord","smash"],[n],e);if(n.children)for(var a=0;a<n.children.length;a++)t.smashHeight&&(n.children[a].height=0),t.smashDepth&&(n.children[a].depth=0);var r=Z({positionType:"firstBaseline",children:[{type:"elem",elem:n}]});return _(["mord"],[r],e)},mathmlBuilder:(t,e)=>{var n=new L("mpadded",[te(t.body,e)]);return t.smashHeight&&n.setAttribute("height","0px"),t.smashDepth&&n.setAttribute("depth","0px"),n}});F({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a}=t,r=n[0],i=e[0];return{type:"sqrt",mode:a.mode,body:i,index:r}},htmlBuilder(t,e){var n=J(t.body,e.havingCrampedStyle());n.height===0&&(n.height=e.fontMetrics().xHeight),n=Dn(n,e);var a=e.fontMetrics(),r=a.defaultRuleThickness,i=r;e.style.id<Q.TEXT.id&&(i=e.fontMetrics().xHeight);var s=r+i/4,l=n.height+n.depth+s+r,{span:c,ruleWidth:h,advanceWidth:m}=_h(l,e),f=c.height-h;f>n.height+n.depth+s&&(s=(s+f-n.height-n.depth)/2);var b=c.height-n.height-s-h;n.style.paddingLeft=z(m);var g=Z({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+b)},{type:"elem",elem:c},{type:"kern",size:h}]});if(t.index){var k=e.havingStyle(Q.SCRIPTSCRIPT),T=J(t.index,k,e),S=.6*(g.height-g.depth),C=Z({positionType:"shift",positionData:-S,children:[{type:"elem",elem:T}]}),N=_(["root"],[C]);return _(["mord","sqrt"],[N,g],e)}else return _(["mord","sqrt"],[g],e)},mathmlBuilder(t,e){var{body:n,index:a}=t;return a?new L("mroot",[te(n,e),te(a,e)]):new L("msqrt",[te(n,e)])}});var Vi={display:Q.DISPLAY,text:Q.TEXT,script:Q.SCRIPT,scriptscript:Q.SCRIPTSCRIPT};function Qh(t){return t in Vi}F({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t,e){var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!0,n),s=a.slice(1,a.length-5);if(!Qh(s))throw new Error("Unknown style: "+s);return{type:"styling",mode:r.mode,style:s,body:i}},htmlBuilder(t,e){var n=Vi[t.style],a=e.havingStyle(n);return t.resetFont&&(a=a.withFont("")),Ll(t.body,a,e)},mathmlBuilder(t,e){var n=Vi[t.style],a=e.havingStyle(n);t.resetFont&&(a=a.withFont(""));var r=Qe(t.body,a),i=new L("mstyle",r),s={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},l=s[t.style];return i.setAttribute("scriptlevel",l[0]),i.setAttribute("displaystyle",l[1]),i}});var Yh=function(e,n){var a=e.base;if(a)if(a.type==="op"){var r=a.limits&&(n.style.size===Q.DISPLAY.size||a.alwaysHandleSupSub);return r?Vn:null}else if(a.type==="operatorname"){var i=a.alwaysHandleSupSub&&(n.style.size===Q.DISPLAY.size||a.limits);return i?ql:null}else{if(a.type==="accent")return Nt(a.base)?zs:null;if(a.type==="horizBrace"){var s=!e.sub;return s===a.isOver?Il:null}else return null}else return null};un({type:"supsub",htmlBuilder(t,e){var n=Yh(t,e);if(n)return n(t,e);var{base:a,sup:r,sub:i}=t,s=J(a,e),l,c,h=e.fontMetrics(),m=0,f=0,b=a&&Nt(a);if(r){var g=e.havingStyle(e.style.sup());l=J(r,g,e),b||(m=s.height-g.fontMetrics().supDrop*g.sizeMultiplier/e.sizeMultiplier)}if(i){var k=e.havingStyle(e.style.sub());c=J(i,k,e),b||(f=s.depth+k.fontMetrics().subDrop*k.sizeMultiplier/e.sizeMultiplier)}var T;e.style===Q.DISPLAY?T=h.sup1:e.style.cramped?T=h.sup3:T=h.sup2;var S=e.sizeMultiplier,C=z(.5/h.ptPerEm/S),N=null;if(c){var O=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");if(s instanceof We||O){var E;N=z(-((E=s.italic)!=null?E:0))}}var B;if(l&&c){m=Math.max(m,T,l.depth+.25*h.xHeight),f=Math.max(f,h.sub2);var P=h.defaultRuleThickness,M=4*P;if(m-l.depth-(c.height-f)<M){f=M-(m-l.depth)+c.height;var R=.8*h.xHeight-(m-l.depth);R>0&&(m+=R,f-=R)}var D=[{type:"elem",elem:c,shift:f,marginRight:C,marginLeft:N},{type:"elem",elem:l,shift:-m,marginRight:C}];B=Z({positionType:"individualShift",children:D})}else if(c){f=Math.max(f,h.sub1,c.height-.8*h.xHeight);var Y=[{type:"elem",elem:c,marginLeft:N,marginRight:C}];B=Z({positionType:"shift",positionData:f,children:Y})}else if(l)m=Math.max(m,T,l.depth+.25*h.xHeight),B=Z({positionType:"shift",positionData:-m,children:[{type:"elem",elem:l,marginRight:C}]});else throw new Error("supsub must have either sup or sub.");var W=Wi(s,"right")||"mord";return _([W],[s,_(["msupsub"],[B])],e)},mathmlBuilder(t,e){var n=!1,a,r;t.base&&t.base.type==="horizBrace"&&(r=!!t.sup,r===t.base.isOver&&(n=!0,a=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var i=[te(t.base,e)];t.sub&&i.push(te(t.sub,e)),t.sup&&i.push(te(t.sup,e));var s;if(n)s=a?"mover":"munder";else if(t.sub)if(t.sup){var h=t.base;h&&h.type==="op"&&h.limits&&e.style===Q.DISPLAY||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(e.style===Q.DISPLAY||h.limits)?s="munderover":s="msubsup"}else{var c=t.base;c&&c.type==="op"&&c.limits&&(e.style===Q.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||e.style===Q.DISPLAY)?s="munder":s="msub"}else{var l=t.base;l&&l.type==="op"&&l.limits&&(e.style===Q.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||e.style===Q.DISPLAY)?s="mover":s="msup"}return new L(s,i)}});un({type:"atom",htmlBuilder(t,e){return _s(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var n=new L("mo",[nt(t.text,t.mode)]);if(t.family==="bin"){var a=Ls(t,e);a==="bold-italic"&&n.setAttribute("mathvariant",a)}else t.family==="punct"?n.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&n.setAttribute("stretchy","false");return n}});var zl={mi:"italic",mn:"normal",mtext:"normal"};un({type:"mathord",htmlBuilder(t,e){return Mr(t,e,"mathord")},mathmlBuilder(t,e){var n=new L("mi",[nt(t.text,t.mode,e)]),a=Ls(t,e)||"italic";return a!==zl[n.type]&&n.setAttribute("mathvariant",a),n}});un({type:"textord",htmlBuilder(t,e){return Mr(t,e,"textord")},mathmlBuilder(t,e){var n=nt(t.text,t.mode,e),a=Ls(t,e)||"normal",r;return t.mode==="text"?r=new L("mtext",[n]):/[0-9]/.test(t.text)?r=new L("mn",[n]):t.text==="\\prime"?r=new L("mo",[n]):r=new L("mi",[n]),a!==zl[r.type]&&r.setAttribute("mathvariant",a),r}});var fi={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},vi={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};un({type:"spacing",htmlBuilder(t,e){if(vi.hasOwnProperty(t.text)){var n=vi[t.text].className||"";if(t.mode==="text"){var a=Mr(t,e,"textord");return a.classes.push(n),a}else return _(["mspace",n],[_s(t.text,t.mode,e)],e)}else{if(fi.hasOwnProperty(t.text))return _(["mspace",fi[t.text]],[],e);throw new q('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var n;if(vi.hasOwnProperty(t.text))n=new L("mtext",[new me(" ")]);else{if(fi.hasOwnProperty(t.text))return new L("mspace");throw new q('Unknown type of space "'+t.text+'"')}return n}});var Wo=()=>{var t=new L("mtd",[]);return t.setAttribute("width","50%"),t};un({type:"tag",mathmlBuilder(t,e){var n=new L("mtable",[new L("mtr",[Wo(),new L("mtd",[Wt(t.body,e)]),Wo(),new L("mtd",[Wt(t.tag,e)])])]);return n.setAttribute("width","100%"),n}});var Uo={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Go={"\\textbf":"textbf","\\textmd":"textmd"},Vh={"\\textit":"textit","\\textup":"textup"},Qo=(t,e)=>{var n=t.font;if(n){if(Uo[n])return e.withTextFontFamily(Uo[n]);if(Go[n])return e.withTextFontWeight(Go[n]);if(n==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(Vh[n])};F({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"text",mode:n.mode,body:pe(r),font:a}},htmlBuilder(t,e){var n=Qo(t,e),a=we(t.body,n,!0);return _(["mord","text"],a,n)},mathmlBuilder(t,e){var n=Qo(t,e);return Wt(t.body,n)}});F({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"underline",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=J(t.body,e),a=Bn("underline-line",e),r=e.fontMetrics().defaultRuleThickness,i=Z({positionType:"top",positionData:n.height,children:[{type:"kern",size:r},{type:"elem",elem:a},{type:"kern",size:3*r},{type:"elem",elem:n}]});return _(["mord","underline"],[i],e)},mathmlBuilder(t,e){var n=new L("mo",[new me("‾")]);n.setAttribute("stretchy","true");var a=new L("munder",[te(t.body,e),n]);return a.setAttribute("accentunder","true"),a}});F({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"vcenter",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=J(t.body,e),a=e.fontMetrics().axisHeight,r=.5*(n.height-a-(n.depth+a));return Z({positionType:"shift",positionData:r,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new L("mpadded",[te(t.body,e)],["vcenter"]);return new L("mrow",[n])}});F({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(t,e,n){throw new q("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var n=Yo(t),a=[],r=e.havingStyle(e.style.text()),i=0;i<n.length;i++){var s=n[i];s==="~"&&(s="\\textasciitilde"),a.push(Le(s,"Typewriter-Regular",t.mode,r,["mord","texttt"]))}return _(["mord","text"].concat(r.sizingClasses(e)),J0(a),r)},mathmlBuilder(t,e){var n=new me(Yo(t)),a=new L("mtext",[n]);return a.setAttribute("mathvariant","monospace"),a}});var Yo=t=>t.body.replace(/ /g,t.star?"␣":" "),Ot=al,Ol=`[ \r
	]`,Xh="\\\\[a-zA-Z@]+",Kh="\\\\[^\uD800-\uDFFF]",Zh="("+Xh+")"+Ol+"*",Jh=`\\\\(
|[ \r	]+
?)[ \r	]*`,Xi="[̀-ͯ]",e1=new RegExp(Xi+"+$"),t1="("+Ol+"+)|"+(Jh+"|")+"([!-\\[\\]-‧‪-퟿豈-￿]"+(Xi+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(Xi+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Zh)+("|"+Kh+")");class Vo{constructor(e,n){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=n,this.tokenRegex=new RegExp(t1,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,n){this.catcodes[e]=n}lex(){var e=this.input,n=this.tokenRegex.lastIndex;if(n===e.length)return new je("EOF",new Be(this,n,n));var a=this.tokenRegex.exec(e);if(a===null||a.index!==n)throw new q("Unexpected character: '"+e[n]+"'",new je(e[n],new Be(this,n,n+1)));var r=a[6]||a[3]||(a[2]?"\\ ":" ");if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=i+1,this.lex()}return new je(r,new Be(this,n,this.tokenRegex.lastIndex))}}class n1{constructor(e,n){e===void 0&&(e={}),n===void 0&&(n={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=n,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new q("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var n in e)e.hasOwnProperty(n)&&(e[n]==null?delete this.current[n]:this.current[n]=e[n])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,n,a){if(a===void 0&&(a=!1),a){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=n)}else{var i=this.undefStack[this.undefStack.length-1];i&&!i.hasOwnProperty(e)&&(i[e]=this.current[e])}n==null?delete this.current[e]:this.current[e]=n}}var a1=Tl;p("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});p("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});p("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});p("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});p("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var n=t.future();return e[0].length===1&&e[0][0].text===n.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});p("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");p("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var Xo={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};p("\\char",function(t){var e=t.popToken(),n,a=0;if(e.text==="'")n=8,e=t.popToken();else if(e.text==='"')n=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")a=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new q("\\char` missing argument");a=e.text.charCodeAt(0)}else n=10;if(n){if(a=Xo[e.text],a==null||a>=n)throw new q("Invalid base-"+n+" digit "+e.text);for(var r;(r=Xo[t.future().text])!=null&&r<n;)a*=n,a+=r,t.popToken()}return"\\@char{"+a+"}"});var Fs=(t,e,n,a)=>{var r=t.consumeArg().tokens;if(r.length!==1)throw new q("\\newcommand's first argument must be a macro name");var i=r[0].text,s=t.isDefined(i);if(s&&!e)throw new q("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!s&&!n)throw new q("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var l=0;if(r=t.consumeArg().tokens,r.length===1&&r[0].text==="["){for(var c="",h=t.expandNextToken();h.text!=="]"&&h.text!=="EOF";)c+=h.text,h=t.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new q("Invalid number of arguments: "+c);l=parseInt(c),r=t.consumeArg().tokens}return s&&a||t.macros.set(i,{tokens:r,numArgs:l}),""};p("\\newcommand",t=>Fs(t,!1,!0,!1));p("\\renewcommand",t=>Fs(t,!0,!1,!1));p("\\providecommand",t=>Fs(t,!0,!0,!0));p("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(n=>n.text).join("")),""});p("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(n=>n.text).join("")),""});p("\\show",t=>{var e=t.popToken(),n=e.text;return console.log(e,t.macros.get(n),Ot[n],ne.math[n],ne.text[n]),""});p("\\bgroup","{");p("\\egroup","}");p("~","\\nobreakspace");p("\\lq","`");p("\\rq","'");p("\\aa","\\r a");p("\\AA","\\r A");p("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}");p("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");p("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");p("ℬ","\\mathscr{B}");p("ℰ","\\mathscr{E}");p("ℱ","\\mathscr{F}");p("ℋ","\\mathscr{H}");p("ℐ","\\mathscr{I}");p("ℒ","\\mathscr{L}");p("ℳ","\\mathscr{M}");p("ℛ","\\mathscr{R}");p("ℭ","\\mathfrak{C}");p("ℌ","\\mathfrak{H}");p("ℨ","\\mathfrak{Z}");p("\\Bbbk","\\Bbb{k}");p("\\llap","\\mathllap{\\textrm{#1}}");p("\\rlap","\\mathrlap{\\textrm{#1}}");p("\\clap","\\mathclap{\\textrm{#1}}");p("\\mathstrut","\\vphantom{(}");p("\\underbar","\\underline{\\text{#1}}");p("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');p("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");p("\\ne","\\neq");p("≠","\\neq");p("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");p("∉","\\notin");p("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");p("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");p("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");p("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");p("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");p("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");p("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");p("⟂","\\perp");p("‼","\\mathclose{!\\mkern-0.8mu!}");p("∌","\\notni");p("⌜","\\ulcorner");p("⌝","\\urcorner");p("⌞","\\llcorner");p("⌟","\\lrcorner");p("©","\\copyright");p("®","\\textregistered");p("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');p("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');p("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');p("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');p("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");p("⋮","\\vdots");p("\\varGamma","\\mathit{\\Gamma}");p("\\varDelta","\\mathit{\\Delta}");p("\\varTheta","\\mathit{\\Theta}");p("\\varLambda","\\mathit{\\Lambda}");p("\\varXi","\\mathit{\\Xi}");p("\\varPi","\\mathit{\\Pi}");p("\\varSigma","\\mathit{\\Sigma}");p("\\varUpsilon","\\mathit{\\Upsilon}");p("\\varPhi","\\mathit{\\Phi}");p("\\varPsi","\\mathit{\\Psi}");p("\\varOmega","\\mathit{\\Omega}");p("\\substack","\\begin{subarray}{c}#1\\end{subarray}");p("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");p("\\boxed","\\fbox{$\\displaystyle{#1}$}");p("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");p("\\implies","\\DOTSB\\;\\Longrightarrow\\;");p("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");p("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");p("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Ko={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},r1=new Set(["bin","rel"]);p("\\dots",function(t){var e="\\dotso",n=t.expandAfterFuture().text;return n in Ko?e=Ko[n]:(n.slice(0,4)==="\\not"||n in ne.math&&r1.has(ne.math[n].group))&&(e="\\dotsb"),e});var Hs={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};p("\\dotso",function(t){var e=t.future().text;return e in Hs?"\\ldots\\,":"\\ldots"});p("\\dotsc",function(t){var e=t.future().text;return e in Hs&&e!==","?"\\ldots\\,":"\\ldots"});p("\\cdots",function(t){var e=t.future().text;return e in Hs?"\\@cdots\\,":"\\@cdots"});p("\\dotsb","\\cdots");p("\\dotsm","\\cdots");p("\\dotsi","\\!\\cdots");p("\\dotsx","\\ldots\\,");p("\\DOTSI","\\relax");p("\\DOTSB","\\relax");p("\\DOTSX","\\relax");p("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");p("\\,","\\tmspace+{3mu}{.1667em}");p("\\thinspace","\\,");p("\\>","\\mskip{4mu}");p("\\:","\\tmspace+{4mu}{.2222em}");p("\\medspace","\\:");p("\\;","\\tmspace+{5mu}{.2777em}");p("\\thickspace","\\;");p("\\!","\\tmspace-{3mu}{.1667em}");p("\\negthinspace","\\!");p("\\negmedspace","\\tmspace-{4mu}{.2222em}");p("\\negthickspace","\\tmspace-{5mu}{.277em}");p("\\enspace","\\kern.5em ");p("\\enskip","\\hskip.5em\\relax");p("\\quad","\\hskip1em\\relax");p("\\qquad","\\hskip2em\\relax");p("\\tag","\\@ifstar\\tag@literal\\tag@paren");p("\\tag@paren","\\tag@literal{({#1})}");p("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new q("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});p("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");p("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");p("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");p("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");p("\\newline","\\\\\\relax");p("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var Bl=z(dt["Main-Regular"][84][1]-.7*dt["Main-Regular"][65][1]);p("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+Bl+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");p("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+Bl+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");p("\\hspace","\\@ifstar\\@hspacer\\@hspace");p("\\@hspace","\\hskip #1\\relax");p("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");p("\\ordinarycolon",":");p("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");p("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');p("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');p("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');p("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');p("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');p("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');p("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');p("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');p("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');p("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');p("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');p("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');p("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');p("∷","\\dblcolon");p("∹","\\eqcolon");p("≔","\\coloneqq");p("≕","\\eqqcolon");p("⩴","\\Coloneqq");p("\\ratio","\\vcentcolon");p("\\coloncolon","\\dblcolon");p("\\colonequals","\\coloneqq");p("\\coloncolonequals","\\Coloneqq");p("\\equalscolon","\\eqqcolon");p("\\equalscoloncolon","\\Eqqcolon");p("\\colonminus","\\coloneq");p("\\coloncolonminus","\\Coloneq");p("\\minuscolon","\\eqcolon");p("\\minuscoloncolon","\\Eqcolon");p("\\coloncolonapprox","\\Colonapprox");p("\\coloncolonsim","\\Colonsim");p("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");p("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");p("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");p("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");p("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");p("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");p("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");p("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");p("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");p("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}");p("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}");p("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}");p("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}");p("\\nleqq","\\html@mathml{\\@nleqq}{≰}");p("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}");p("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}");p("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}");p("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}");p("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}");p("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}");p("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}");p("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}");p("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}");p("\\imath","\\html@mathml{\\@imath}{ı}");p("\\jmath","\\html@mathml{\\@jmath}{ȷ}");p("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");p("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");p("⟦","\\llbracket");p("⟧","\\rrbracket");p("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");p("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");p("⦃","\\lBrace");p("⦄","\\rBrace");p("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");p("⦵","\\minuso");p("\\darr","\\downarrow");p("\\dArr","\\Downarrow");p("\\Darr","\\Downarrow");p("\\lang","\\langle");p("\\rang","\\rangle");p("\\uarr","\\uparrow");p("\\uArr","\\Uparrow");p("\\Uarr","\\Uparrow");p("\\N","\\mathbb{N}");p("\\R","\\mathbb{R}");p("\\Z","\\mathbb{Z}");p("\\alef","\\aleph");p("\\alefsym","\\aleph");p("\\Alpha","\\mathrm{A}");p("\\Beta","\\mathrm{B}");p("\\bull","\\bullet");p("\\Chi","\\mathrm{X}");p("\\clubs","\\clubsuit");p("\\cnums","\\mathbb{C}");p("\\Complex","\\mathbb{C}");p("\\Dagger","\\ddagger");p("\\diamonds","\\diamondsuit");p("\\empty","\\emptyset");p("\\Epsilon","\\mathrm{E}");p("\\Eta","\\mathrm{H}");p("\\exist","\\exists");p("\\harr","\\leftrightarrow");p("\\hArr","\\Leftrightarrow");p("\\Harr","\\Leftrightarrow");p("\\hearts","\\heartsuit");p("\\image","\\Im");p("\\infin","\\infty");p("\\Iota","\\mathrm{I}");p("\\isin","\\in");p("\\Kappa","\\mathrm{K}");p("\\larr","\\leftarrow");p("\\lArr","\\Leftarrow");p("\\Larr","\\Leftarrow");p("\\lrarr","\\leftrightarrow");p("\\lrArr","\\Leftrightarrow");p("\\Lrarr","\\Leftrightarrow");p("\\Mu","\\mathrm{M}");p("\\natnums","\\mathbb{N}");p("\\Nu","\\mathrm{N}");p("\\Omicron","\\mathrm{O}");p("\\plusmn","\\pm");p("\\rarr","\\rightarrow");p("\\rArr","\\Rightarrow");p("\\Rarr","\\Rightarrow");p("\\real","\\Re");p("\\reals","\\mathbb{R}");p("\\Reals","\\mathbb{R}");p("\\Rho","\\mathrm{P}");p("\\sdot","\\cdot");p("\\sect","\\S");p("\\spades","\\spadesuit");p("\\sub","\\subset");p("\\sube","\\subseteq");p("\\supe","\\supseteq");p("\\Tau","\\mathrm{T}");p("\\thetasym","\\vartheta");p("\\weierp","\\wp");p("\\Zeta","\\mathrm{Z}");p("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");p("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");p("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");p("\\bra","\\mathinner{\\langle{#1}|}");p("\\ket","\\mathinner{|{#1}\\rangle}");p("\\braket","\\mathinner{\\langle{#1}\\rangle}");p("\\Bra","\\left\\langle#1\\right|");p("\\Ket","\\left|#1\\right\\rangle");var Dl=t=>e=>{var n=e.consumeArg().tokens,a=e.consumeArg().tokens,r=e.consumeArg().tokens,i=e.consumeArg().tokens,s=e.macros.get("|"),l=e.macros.get("\\|");e.macros.beginGroup();var c=f=>b=>{t&&(b.macros.set("|",s),r.length&&b.macros.set("\\|",l));var g=f;if(!f&&r.length){var k=b.future();k.text==="|"&&(b.popToken(),g=!0)}return{tokens:g?r:a,numArgs:0}};e.macros.set("|",c(!1)),r.length&&e.macros.set("\\|",c(!0));var h=e.consumeArg().tokens,m=e.expandTokens([...i,...h,...n]);return e.macros.endGroup(),{tokens:m.reverse(),numArgs:0}};p("\\bra@ket",Dl(!1));p("\\bra@set",Dl(!0));p("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");p("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");p("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");p("\\angln","{\\angl n}");p("\\blue","\\textcolor{##6495ed}{#1}");p("\\orange","\\textcolor{##ffa500}{#1}");p("\\pink","\\textcolor{##ff00af}{#1}");p("\\red","\\textcolor{##df0030}{#1}");p("\\green","\\textcolor{##28ae7b}{#1}");p("\\gray","\\textcolor{gray}{#1}");p("\\purple","\\textcolor{##9d38bd}{#1}");p("\\blueA","\\textcolor{##ccfaff}{#1}");p("\\blueB","\\textcolor{##80f6ff}{#1}");p("\\blueC","\\textcolor{##63d9ea}{#1}");p("\\blueD","\\textcolor{##11accd}{#1}");p("\\blueE","\\textcolor{##0c7f99}{#1}");p("\\tealA","\\textcolor{##94fff5}{#1}");p("\\tealB","\\textcolor{##26edd5}{#1}");p("\\tealC","\\textcolor{##01d1c1}{#1}");p("\\tealD","\\textcolor{##01a995}{#1}");p("\\tealE","\\textcolor{##208170}{#1}");p("\\greenA","\\textcolor{##b6ffb0}{#1}");p("\\greenB","\\textcolor{##8af281}{#1}");p("\\greenC","\\textcolor{##74cf70}{#1}");p("\\greenD","\\textcolor{##1fab54}{#1}");p("\\greenE","\\textcolor{##0d923f}{#1}");p("\\goldA","\\textcolor{##ffd0a9}{#1}");p("\\goldB","\\textcolor{##ffbb71}{#1}");p("\\goldC","\\textcolor{##ff9c39}{#1}");p("\\goldD","\\textcolor{##e07d10}{#1}");p("\\goldE","\\textcolor{##a75a05}{#1}");p("\\redA","\\textcolor{##fca9a9}{#1}");p("\\redB","\\textcolor{##ff8482}{#1}");p("\\redC","\\textcolor{##f9685d}{#1}");p("\\redD","\\textcolor{##e84d39}{#1}");p("\\redE","\\textcolor{##bc2612}{#1}");p("\\maroonA","\\textcolor{##ffbde0}{#1}");p("\\maroonB","\\textcolor{##ff92c6}{#1}");p("\\maroonC","\\textcolor{##ed5fa6}{#1}");p("\\maroonD","\\textcolor{##ca337c}{#1}");p("\\maroonE","\\textcolor{##9e034e}{#1}");p("\\purpleA","\\textcolor{##ddd7ff}{#1}");p("\\purpleB","\\textcolor{##c6b9fc}{#1}");p("\\purpleC","\\textcolor{##aa87ff}{#1}");p("\\purpleD","\\textcolor{##7854ab}{#1}");p("\\purpleE","\\textcolor{##543b78}{#1}");p("\\mintA","\\textcolor{##f5f9e8}{#1}");p("\\mintB","\\textcolor{##edf2df}{#1}");p("\\mintC","\\textcolor{##e0e5cc}{#1}");p("\\grayA","\\textcolor{##f6f7f7}{#1}");p("\\grayB","\\textcolor{##f0f1f2}{#1}");p("\\grayC","\\textcolor{##e3e5e6}{#1}");p("\\grayD","\\textcolor{##d6d8da}{#1}");p("\\grayE","\\textcolor{##babec2}{#1}");p("\\grayF","\\textcolor{##888d93}{#1}");p("\\grayG","\\textcolor{##626569}{#1}");p("\\grayH","\\textcolor{##3b3e40}{#1}");p("\\grayI","\\textcolor{##21242c}{#1}");p("\\kaBlue","\\textcolor{##314453}{#1}");p("\\kaGreen","\\textcolor{##71B307}{#1}");var Fl={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class i1{constructor(e,n,a){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=n,this.expansionCount=0,this.feed(e),this.macros=new n1(a1,n.macros),this.mode=a,this.stack=[]}feed(e){this.lexer=new Vo(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var n,a,r;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;n=this.popToken(),{tokens:r,end:a}=this.consumeArg(["]"])}else({tokens:r,start:n,end:a}=this.consumeArg());return this.pushToken(new je("EOF",a.loc)),this.pushTokens(r),new je("",Be.range(n,a))}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var n=[],a=e&&e.length>0;a||this.consumeSpaces();var r=this.future(),i,s=0,l=0;do{if(i=this.popToken(),n.push(i),i.text==="{")++s;else if(i.text==="}"){if(--s,s===-1)throw new q("Extra }",i)}else if(i.text==="EOF")throw new q("Unexpected end of input in a macro argument, expected '"+(e&&a?e[l]:"}")+"'",i);if(e&&a)if((s===0||s===1&&e[l]==="{")&&i.text===e[l]){if(++l,l===e.length){n.splice(-l,l);break}}else l=0}while(s!==0||a);return r.text==="{"&&n[n.length-1].text==="}"&&(n.pop(),n.shift()),n.reverse(),{tokens:n,start:r,end:i}}consumeArgs(e,n){if(n){if(n.length!==e+1)throw new q("The length of delimiters doesn't match the number of args!");for(var a=n[0],r=0;r<a.length;r++){var i=this.popToken();if(a[r]!==i.text)throw new q("Use of the macro doesn't match its definition",i)}}for(var s=[],l=0;l<e;l++)s.push(this.consumeArg(n&&n[l+1]).tokens);return s}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new q("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var n=this.popToken(),a=n.text,r=n.noexpand?null:this._getExpansion(a);if(r==null||e&&r.unexpandable){if(e&&r==null&&a[0]==="\\"&&!this.isDefined(a))throw new q("Undefined control sequence: "+a);return this.pushToken(n),!1}this.countExpansion(1);var i=r.tokens,s=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){i=i.slice();for(var l=i.length-1;l>=0;--l){var c=i[l];if(c.text==="#"){if(l===0)throw new q("Incomplete placeholder at end of macro body",c);if(c=i[--l],c.text==="#")i.splice(l+1,1);else if(/^[1-9]$/.test(c.text))i.splice(l,2,...s[+c.text-1]);else throw new q("Not a valid argument number",c)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new je(e)]):void 0}expandTokens(e){var n=[],a=this.stack.length;for(this.pushTokens(e);this.stack.length>a;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&(r.noexpand=!1,r.treatAsRelax=!1),n.push(r)}return this.countExpansion(n.length),n}expandMacroAsText(e){var n=this.expandMacro(e);return n&&n.map(a=>a.text).join("")}_getExpansion(e){var n=this.macros.get(e);if(n==null)return n;if(e.length===1){var a=this.lexer.catcodes[e];if(a!=null&&a!==13)return}var r=typeof n=="function"?n(this):n;if(typeof r=="string"){var i=0;if(r.includes("#"))for(var s=r.replace(/##/g,"");s.includes("#"+(i+1));)++i;for(var l=new Vo(r,this.settings),c=[],h=l.lex();h.text!=="EOF";)c.push(h),h=l.lex();c.reverse();var m={tokens:c,numArgs:i};return m}return r}isDefined(e){return this.macros.has(e)||Ot.hasOwnProperty(e)||ne.math.hasOwnProperty(e)||ne.text.hasOwnProperty(e)||Fl.hasOwnProperty(e)}isExpandable(e){var n=this.macros.get(e);return n!=null?typeof n=="string"||typeof n=="function"||!n.unexpandable:Ot.hasOwnProperty(e)&&!Ot[e].primitive}}var Zo=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Xa=Object.freeze({"₊":"+","₋":"-","₌":"=","₍":"(","₎":")","₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"β","ᵧ":"γ","ᵨ":"ρ","ᵩ":"ϕ","ᵪ":"χ","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g",ʰ:"h","ⁱ":"i",ʲ:"j","ᵏ":"k",ˡ:"l","ᵐ":"m",ⁿ:"n","ᵒ":"o","ᵖ":"p",ʳ:"r",ˢ:"s","ᵗ":"t","ᵘ":"u","ᵛ":"v",ʷ:"w",ˣ:"x",ʸ:"y","ᶻ":"z","ᵝ":"β","ᵞ":"γ","ᵟ":"δ","ᵠ":"ϕ","ᵡ":"χ","ᶿ":"θ"}),gi={"́":{text:"\\'",math:"\\acute"},"̀":{text:"\\`",math:"\\grave"},"̈":{text:'\\"',math:"\\ddot"},"̃":{text:"\\~",math:"\\tilde"},"̄":{text:"\\=",math:"\\bar"},"̆":{text:"\\u",math:"\\breve"},"̌":{text:"\\v",math:"\\check"},"̂":{text:"\\^",math:"\\hat"},"̇":{text:"\\.",math:"\\dot"},"̊":{text:"\\r",math:"\\mathring"},"̋":{text:"\\H"},"̧":{text:"\\c"}},Jo={á:"á",à:"à",ä:"ä",ǟ:"ǟ",ã:"ã",ā:"ā",ă:"ă",ắ:"ắ",ằ:"ằ",ẵ:"ẵ",ǎ:"ǎ",â:"â",ấ:"ấ",ầ:"ầ",ẫ:"ẫ",ȧ:"ȧ",ǡ:"ǡ",å:"å",ǻ:"ǻ",ḃ:"ḃ",ć:"ć",ḉ:"ḉ",č:"č",ĉ:"ĉ",ċ:"ċ",ç:"ç",ď:"ď",ḋ:"ḋ",ḑ:"ḑ",é:"é",è:"è",ë:"ë",ẽ:"ẽ",ē:"ē",ḗ:"ḗ",ḕ:"ḕ",ĕ:"ĕ",ḝ:"ḝ",ě:"ě",ê:"ê",ế:"ế",ề:"ề",ễ:"ễ",ė:"ė",ȩ:"ȩ",ḟ:"ḟ",ǵ:"ǵ",ḡ:"ḡ",ğ:"ğ",ǧ:"ǧ",ĝ:"ĝ",ġ:"ġ",ģ:"ģ",ḧ:"ḧ",ȟ:"ȟ",ĥ:"ĥ",ḣ:"ḣ",ḩ:"ḩ",í:"í",ì:"ì",ï:"ï",ḯ:"ḯ",ĩ:"ĩ",ī:"ī",ĭ:"ĭ",ǐ:"ǐ",î:"î",ǰ:"ǰ",ĵ:"ĵ",ḱ:"ḱ",ǩ:"ǩ",ķ:"ķ",ĺ:"ĺ",ľ:"ľ",ļ:"ļ",ḿ:"ḿ",ṁ:"ṁ",ń:"ń",ǹ:"ǹ",ñ:"ñ",ň:"ň",ṅ:"ṅ",ņ:"ņ",ó:"ó",ò:"ò",ö:"ö",ȫ:"ȫ",õ:"õ",ṍ:"ṍ",ṏ:"ṏ",ȭ:"ȭ",ō:"ō",ṓ:"ṓ",ṑ:"ṑ",ŏ:"ŏ",ǒ:"ǒ",ô:"ô",ố:"ố",ồ:"ồ",ỗ:"ỗ",ȯ:"ȯ",ȱ:"ȱ",ő:"ő",ṕ:"ṕ",ṗ:"ṗ",ŕ:"ŕ",ř:"ř",ṙ:"ṙ",ŗ:"ŗ",ś:"ś",ṥ:"ṥ",š:"š",ṧ:"ṧ",ŝ:"ŝ",ṡ:"ṡ",ş:"ş",ẗ:"ẗ",ť:"ť",ṫ:"ṫ",ţ:"ţ",ú:"ú",ù:"ù",ü:"ü",ǘ:"ǘ",ǜ:"ǜ",ǖ:"ǖ",ǚ:"ǚ",ũ:"ũ",ṹ:"ṹ",ū:"ū",ṻ:"ṻ",ŭ:"ŭ",ǔ:"ǔ",û:"û",ů:"ů",ű:"ű",ṽ:"ṽ",ẃ:"ẃ",ẁ:"ẁ",ẅ:"ẅ",ŵ:"ŵ",ẇ:"ẇ",ẘ:"ẘ",ẍ:"ẍ",ẋ:"ẋ",ý:"ý",ỳ:"ỳ",ÿ:"ÿ",ỹ:"ỹ",ȳ:"ȳ",ŷ:"ŷ",ẏ:"ẏ",ẙ:"ẙ",ź:"ź",ž:"ž",ẑ:"ẑ",ż:"ż",Á:"Á",À:"À",Ä:"Ä",Ǟ:"Ǟ",Ã:"Ã",Ā:"Ā",Ă:"Ă",Ắ:"Ắ",Ằ:"Ằ",Ẵ:"Ẵ",Ǎ:"Ǎ",Â:"Â",Ấ:"Ấ",Ầ:"Ầ",Ẫ:"Ẫ",Ȧ:"Ȧ",Ǡ:"Ǡ",Å:"Å",Ǻ:"Ǻ",Ḃ:"Ḃ",Ć:"Ć",Ḉ:"Ḉ",Č:"Č",Ĉ:"Ĉ",Ċ:"Ċ",Ç:"Ç",Ď:"Ď",Ḋ:"Ḋ",Ḑ:"Ḑ",É:"É",È:"È",Ë:"Ë",Ẽ:"Ẽ",Ē:"Ē",Ḗ:"Ḗ",Ḕ:"Ḕ",Ĕ:"Ĕ",Ḝ:"Ḝ",Ě:"Ě",Ê:"Ê",Ế:"Ế",Ề:"Ề",Ễ:"Ễ",Ė:"Ė",Ȩ:"Ȩ",Ḟ:"Ḟ",Ǵ:"Ǵ",Ḡ:"Ḡ",Ğ:"Ğ",Ǧ:"Ǧ",Ĝ:"Ĝ",Ġ:"Ġ",Ģ:"Ģ",Ḧ:"Ḧ",Ȟ:"Ȟ",Ĥ:"Ĥ",Ḣ:"Ḣ",Ḩ:"Ḩ",Í:"Í",Ì:"Ì",Ï:"Ï",Ḯ:"Ḯ",Ĩ:"Ĩ",Ī:"Ī",Ĭ:"Ĭ",Ǐ:"Ǐ",Î:"Î",İ:"İ",Ĵ:"Ĵ",Ḱ:"Ḱ",Ǩ:"Ǩ",Ķ:"Ķ",Ĺ:"Ĺ",Ľ:"Ľ",Ļ:"Ļ",Ḿ:"Ḿ",Ṁ:"Ṁ",Ń:"Ń",Ǹ:"Ǹ",Ñ:"Ñ",Ň:"Ň",Ṅ:"Ṅ",Ņ:"Ņ",Ó:"Ó",Ò:"Ò",Ö:"Ö",Ȫ:"Ȫ",Õ:"Õ",Ṍ:"Ṍ",Ṏ:"Ṏ",Ȭ:"Ȭ",Ō:"Ō",Ṓ:"Ṓ",Ṑ:"Ṑ",Ŏ:"Ŏ",Ǒ:"Ǒ",Ô:"Ô",Ố:"Ố",Ồ:"Ồ",Ỗ:"Ỗ",Ȯ:"Ȯ",Ȱ:"Ȱ",Ő:"Ő",Ṕ:"Ṕ",Ṗ:"Ṗ",Ŕ:"Ŕ",Ř:"Ř",Ṙ:"Ṙ",Ŗ:"Ŗ",Ś:"Ś",Ṥ:"Ṥ",Š:"Š",Ṧ:"Ṧ",Ŝ:"Ŝ",Ṡ:"Ṡ",Ş:"Ş",Ť:"Ť",Ṫ:"Ṫ",Ţ:"Ţ",Ú:"Ú",Ù:"Ù",Ü:"Ü",Ǘ:"Ǘ",Ǜ:"Ǜ",Ǖ:"Ǖ",Ǚ:"Ǚ",Ũ:"Ũ",Ṹ:"Ṹ",Ū:"Ū",Ṻ:"Ṻ",Ŭ:"Ŭ",Ǔ:"Ǔ",Û:"Û",Ů:"Ů",Ű:"Ű",Ṽ:"Ṽ",Ẃ:"Ẃ",Ẁ:"Ẁ",Ẅ:"Ẅ",Ŵ:"Ŵ",Ẇ:"Ẇ",Ẍ:"Ẍ",Ẋ:"Ẋ",Ý:"Ý",Ỳ:"Ỳ",Ÿ:"Ÿ",Ỹ:"Ỹ",Ȳ:"Ȳ",Ŷ:"Ŷ",Ẏ:"Ẏ",Ź:"Ź",Ž:"Ž",Ẑ:"Ẑ",Ż:"Ż",ά:"ά",ὰ:"ὰ",ᾱ:"ᾱ",ᾰ:"ᾰ",έ:"έ",ὲ:"ὲ",ή:"ή",ὴ:"ὴ",ί:"ί",ὶ:"ὶ",ϊ:"ϊ",ΐ:"ΐ",ῒ:"ῒ",ῑ:"ῑ",ῐ:"ῐ",ό:"ό",ὸ:"ὸ",ύ:"ύ",ὺ:"ὺ",ϋ:"ϋ",ΰ:"ΰ",ῢ:"ῢ",ῡ:"ῡ",ῠ:"ῠ",ώ:"ώ",ὼ:"ὼ",Ύ:"Ύ",Ὺ:"Ὺ",Ϋ:"Ϋ",Ῡ:"Ῡ",Ῠ:"Ῠ",Ώ:"Ώ",Ὼ:"Ὼ"};class Fr{constructor(e,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new i1(e,n,this.mode),this.settings=n,this.leftrightDepth=0,this.nextToken=null}expect(e,n){if(n===void 0&&(n=!0),this.fetch().text!==e)throw new q("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var n=this.nextToken;this.consume(),this.gullet.pushToken(new je("}")),this.gullet.pushTokens(e);var a=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,a}parseExpression(e,n){for(var a=[];;){this.mode==="math"&&this.consumeSpaces();var r=this.fetch();if(Fr.endOfExpression.has(r.text)||n&&r.text===n||e&&Ot[r.text]&&Ot[r.text].infix)break;var i=this.parseAtom(n);if(i){if(i.type==="internal")continue}else break;a.push(i)}return this.mode==="text"&&this.formLigatures(a),this.handleInfixNodes(a)}handleInfixNodes(e){for(var n=-1,a,r=0;r<e.length;r++){var i=e[r];if(i.type==="infix"){if(n!==-1)throw new q("only one infix operator per group",i.token);n=r,a=i.replaceWith}}if(n!==-1&&a){var s,l,c=e.slice(0,n),h=e.slice(n+1);c.length===1&&c[0].type==="ordgroup"?s=c[0]:s={type:"ordgroup",mode:this.mode,body:c},h.length===1&&h[0].type==="ordgroup"?l=h[0]:l={type:"ordgroup",mode:this.mode,body:h};var m;return a==="\\\\abovefrac"?m=this.callFunction(a,[s,e[n],l],[]):m=this.callFunction(a,[s,l],[]),[m]}else return e}handleSupSubscript(e){var n=this.fetch(),a=n.text;this.consume(),this.consumeSpaces();var r;do{var i;r=this.parseGroup(e)}while(((i=r)==null?void 0:i.type)==="internal");if(!r)throw new q("Expected group after '"+a+"'",n);return r}formatUnsupportedCmd(e){for(var n=[],a=0;a<e.length;a++)n.push({type:"textord",mode:"text",text:e[a]});var r={type:"text",mode:this.mode,body:n},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[r]};return i}parseAtom(e){var n=this.parseGroup("atom",e);if(n?.type==="internal"||this.mode==="text")return n;for(var a,r;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(n&&n.type==="op"){var s=i.text==="\\limits";n.limits=s,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=i.text==="\\limits");else throw new q("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(a)throw new q("Double superscript",i);a=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(r)throw new q("Double subscript",i);r=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(a)throw new q("Double superscript",i);var l={type:"textord",mode:this.mode,text:"\\prime"},c=[l];for(this.consume();this.fetch().text==="'";)c.push(l),this.consume();this.fetch().text==="^"&&c.push(this.handleSupSubscript("superscript")),a={type:"ordgroup",mode:this.mode,body:c}}else if(Xa[i.text]){var h=Zo.test(i.text),m=[];for(m.push(new je(Xa[i.text])),this.consume();;){var f=this.fetch().text;if(!Xa[f]||Zo.test(f)!==h)break;m.unshift(new je(Xa[f])),this.consume()}var b=this.subparse(m);h?r={type:"ordgroup",mode:"math",body:b}:a={type:"ordgroup",mode:"math",body:b}}else break}return a||r?{type:"supsub",mode:this.mode,base:n,sup:a,sub:r}:n}parseFunction(e,n){var a=this.fetch(),r=a.text,i=Ot[r];if(!i)return null;if(this.consume(),n&&n!=="atom"&&!i.allowedInArgument)throw new q("Got function '"+r+"' with no arguments"+(n?" as "+n:""),a);if(this.mode==="text"&&!i.allowedInText)throw new q("Can't use function '"+r+"' in text mode",a);if(this.mode==="math"&&i.allowedInMath===!1)throw new q("Can't use function '"+r+"' in math mode",a);var{args:s,optArgs:l}=this.parseArguments(r,i);return this.callFunction(r,s,l,a,e)}callFunction(e,n,a,r,i){var s={funcName:e,parser:this,token:r,breakOnTokenText:i},l=Ot[e];if(l&&l.handler)return l.handler(s,n,a);throw new q("No function handler for "+e)}parseArguments(e,n){var a=n.numArgs+n.numOptionalArgs;if(a===0)return{args:[],optArgs:[]};for(var r=[],i=[],s=0;s<a;s++){var l=n.argTypes&&n.argTypes[s],c=s<n.numOptionalArgs;("primitive"in n&&n.primitive&&l==null||n.type==="sqrt"&&s===1&&i[0]==null)&&(l="primitive");var h=this.parseGroupOfType("argument to '"+e+"'",l,c);if(c)i.push(h);else if(h!=null)r.push(h);else throw new q("Null argument, please report this as a bug")}return{args:r,optArgs:i}}parseGroupOfType(e,n,a){switch(n){case"color":return this.parseColorGroup(a);case"size":return this.parseSizeGroup(a);case"url":return this.parseUrlGroup(a);case"math":case"text":return this.parseArgumentGroup(a,n);case"hbox":{var r=this.parseArgumentGroup(a,"text");return r!=null?{type:"styling",mode:r.mode,body:[r],style:"text",resetFont:!0}:null}case"raw":{var i=this.parseStringGroup("raw",a);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(a)throw new q("A primitive argument cannot be optional");var s=this.parseGroup(e);if(s==null)throw new q("Expected group as "+e,this.fetch());return s}case"original":case null:case void 0:return this.parseArgumentGroup(a);default:throw new q("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(e,n){var a=this.gullet.scanArgument(n);if(a==null)return null;for(var r="",i;(i=this.fetch()).text!=="EOF";)r+=i.text,this.consume();return this.consume(),a.text=r,a}parseRegexGroup(e,n){for(var a=this.fetch(),r=a,i="",s;(s=this.fetch()).text!=="EOF"&&e.test(i+s.text);)r=s,i+=r.text,this.consume();if(i==="")throw new q("Invalid "+n+": '"+a.text+"'",a);return a.range(r,i)}parseColorGroup(e){var n=this.parseStringGroup("color",e);if(n==null)return null;var a=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!a)throw new q("Invalid color: '"+n.text+"'",n);var r=a[0];return/^[0-9a-f]{6}$/i.test(r)&&(r="#"+r),{type:"color-token",mode:this.mode,color:r}}parseSizeGroup(e){var n,a=!1;if(this.gullet.consumeSpaces(),!e&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",e),!n)return null;!e&&n.text.length===0&&(n.text="0pt",a=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!r)throw new q("Invalid size: '"+n.text+"'",n);var i={number:+(r[1]+r[2]),unit:r[3]};if(!Y0(i))throw new q("Invalid unit: '"+i.unit+"'",n);return{type:"size",mode:this.mode,value:i,isBlank:a}}parseUrlGroup(e){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",e);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var a=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:a}}parseArgumentGroup(e,n){var a=this.gullet.scanArgument(e);if(a==null)return null;var r=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var s={type:"ordgroup",mode:this.mode,loc:a.loc,body:i};return n&&this.switchMode(r),s}parseGroup(e,n){var a=this.fetch(),r=a.text,i;if(r==="{"||r==="\\begingroup"){this.consume();var s=r==="{"?"}":"\\endgroup";this.gullet.beginGroup();var l=this.parseExpression(!1,s),c=this.fetch();this.expect(s),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:Be.range(a,c),body:l,semisimple:r==="\\begingroup"||void 0}}else if(i=this.parseFunction(n,e)||this.parseSymbol(),i==null&&r[0]==="\\"&&!Fl.hasOwnProperty(r)){if(this.settings.throwOnError)throw new q("Undefined control sequence: "+r,a);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var n=e.length-1,a=0;a<n;++a){var r=e[a];if(r.type==="textord"){var i=r.text,s=e[a+1];if(!(!s||s.type!=="textord")){if(i==="-"&&s.text==="-"){var l=e[a+2];a+1<n&&l&&l.type==="textord"&&l.text==="-"?(e.splice(a,3,{type:"textord",mode:"text",loc:Be.range(r,l),text:"---"}),n-=2):(e.splice(a,2,{type:"textord",mode:"text",loc:Be.range(r,s),text:"--"}),n-=1)}(i==="'"||i==="`")&&s.text===i&&(e.splice(a,2,{type:"textord",mode:"text",loc:Be.range(r,s),text:i+i}),n-=1)}}}}parseSymbol(){var e=this.fetch(),n=e.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var a=n.slice(5),r=a.charAt(0)==="*";if(r&&(a=a.slice(1)),a.length<2||a.charAt(0)!==a.slice(-1))throw new q(`\\verb assertion failed --
                    please report what input caused this bug`);return a=a.slice(1,-1),{type:"verb",mode:"text",body:a,star:r}}Jo.hasOwnProperty(n[0])&&!ne[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',e),n=Jo[n[0]]+n.slice(1));var i=e1.exec(n);i&&(n=n.substring(0,i.index),n==="i"?n="ı":n==="j"&&(n="ȷ"));var s;if(ne[this.mode][n]){this.settings.strict&&this.mode==="math"&&zi.includes(n)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',e);var l=ne[this.mode][n].group,c=Be.range(e),h;xh(l)?h={type:"atom",mode:this.mode,family:l,loc:c,text:n}:h={type:l,mode:this.mode,loc:c,text:n},s=h}else if(n.charCodeAt(0)>=128)this.settings.strict&&(Q0(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',e):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),e)),s={type:"textord",mode:"text",loc:Be.range(e),text:n};else return null;if(this.consume(),i)for(var m=0;m<i[0].length;m++){var f=i[0][m];if(!gi[f])throw new q("Unknown accent ' "+f+"'",e);var b=gi[f][this.mode]||gi[f].text;if(!b)throw new q("Accent "+f+" unsupported in "+this.mode+" mode",e);s={type:"accent",mode:this.mode,loc:Be.range(e),label:b,isStretchy:!1,isShifty:!0,base:s}}return s}}Fr.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var Ps=function(e,n){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var a=new Fr(e,n);delete a.gullet.macros.current["\\df@tag"];var r=a.parse();if(delete a.gullet.macros.current["\\current@color"],delete a.gullet.macros.current["\\color"],a.gullet.macros.get("\\df@tag")){if(!n.displayMode)throw new q("\\tag works only in display equations");r=[{type:"tag",mode:"text",body:r,tag:a.subparse([new je("\\df@tag")])}]}return r},Hl=function(e,n,a){n.textContent="";var r=js(e,a).toNode();n.appendChild(r)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),Hl=function(){throw new q("KaTeX doesn't work in quirks mode.")});var s1=function(e,n){var a=js(e,n).toMarkup();return a},o1=function(e,n){var a=new Ns(n);return Ps(e,a)},Pl=function(e,n,a){if(a.throwOnError||!(e instanceof q))throw e;var r=_(["katex-error"],[new We(n)]);return r.setAttribute("title",e.toString()),r.setAttribute("style","color:"+a.errorColor),r},js=function(e,n){var a=new Ns(n);try{var r=Ps(e,a);return ph(r,e,a)}catch(i){return Pl(i,e,a)}},l1=function(e,n){var a=new Ns(n);try{var r=Ps(e,a);return mh(r,e,a)}catch(i){return Pl(i,e,a)}},c1="0.16.47",d1={Span:Qn,Anchor:Nr,SymbolNode:We,SvgNode:St,PathNode:Pt,LineNode:Li},u1={version:c1,render:Hl,renderToString:s1,ParseError:q,SETTINGS_SCHEMA:_i,__parse:o1,__renderToDomTree:js,__renderToHTMLTree:l1,__setFontMetrics:Yu,__defineSymbol:o,__defineFunction:F,__defineMacro:p,__domTree:d1};function on(t){return u1.renderToString(t,{output:"htmlAndMathml",throwOnError:!0})}const h1=`Mozilla Public License Version 2.0
==================================

1. Definitions
--------------

1.1. "Contributor"
    means each individual or legal entity that creates, contributes to
    the creation of, or owns Covered Software.

1.2. "Contributor Version"
    means the combination of the Contributions of others (if any) used
    by a Contributor and that particular Contributor's Contribution.

1.3. "Contribution"
    means Covered Software of a particular Contributor.

1.4. "Covered Software"
    means Source Code Form to which the initial Contributor has attached
    the notice in Exhibit A, the Executable Form of such Source Code
    Form, and Modifications of such Source Code Form, in each case
    including portions thereof.

1.5. "Incompatible With Secondary Licenses"
    means

    (a) that the initial Contributor has attached the notice described
        in Exhibit B to the Covered Software; or

    (b) that the Covered Software was made available under the terms of
        version 1.1 or earlier of the License, but not also under the
        terms of a Secondary License.

1.6. "Executable Form"
    means any form of the work other than Source Code Form.

1.7. "Larger Work"
    means a work that combines Covered Software with other material, in
    a separate file or files, that is not Covered Software.

1.8. "License"
    means this document.

1.9. "Licensable"
    means having the right to grant, to the maximum extent possible,
    whether at the time of the initial grant or subsequently, any and
    all of the rights conveyed by this License.

1.10. "Modifications"
    means any of the following:

    (a) any file in Source Code Form that results from an addition to,
        deletion from, or modification of the contents of Covered
        Software; or

    (b) any new file in Source Code Form that contains any Covered
        Software.

1.11. "Patent Claims" of a Contributor
    means any patent claim(s), including without limitation, method,
    process, and apparatus claims, in any patent Licensable by such
    Contributor that would be infringed, but for the grant of the
    License, by the making, using, selling, offering for sale, having
    made, import, or transfer of either its Contributions or its
    Contributor Version.

1.12. "Secondary License"
    means either the GNU General Public License, Version 2.0, the GNU
    Lesser General Public License, Version 2.1, the GNU Affero General
    Public License, Version 3.0, or any later versions of those
    licenses.

1.13. "Source Code Form"
    means the form of the work preferred for making modifications.

1.14. "You" (or "Your")
    means an individual or a legal entity exercising rights under this
    License. For legal entities, "You" includes any entity that
    controls, is controlled by, or is under common control with You. For
    purposes of this definition, "control" means (a) the power, direct
    or indirect, to cause the direction or management of such entity,
    whether by contract or otherwise, or (b) ownership of more than
    fifty percent (50%) of the outstanding shares or beneficial
    ownership of such entity.

2. License Grants and Conditions
--------------------------------

2.1. Grants

Each Contributor hereby grants You a world-wide, royalty-free,
non-exclusive license:

(a) under intellectual property rights (other than patent or trademark)
    Licensable by such Contributor to use, reproduce, make available,
    modify, display, perform, distribute, and otherwise exploit its
    Contributions, either on an unmodified basis, with Modifications, or
    as part of a Larger Work; and

(b) under Patent Claims of such Contributor to make, use, sell, offer
    for sale, have made, import, and otherwise transfer either its
    Contributions or its Contributor Version.

2.2. Effective Date

The licenses granted in Section 2.1 with respect to any Contribution
become effective for each Contribution on the date the Contributor first
distributes such Contribution.

2.3. Limitations on Grant Scope

The licenses granted in this Section 2 are the only rights granted under
this License. No additional rights or licenses will be implied from the
distribution or licensing of Covered Software under this License.
Notwithstanding Section 2.1(b) above, no patent license is granted by a
Contributor:

(a) for any code that a Contributor has removed from Covered Software;
    or

(b) for infringements caused by: (i) Your and any other third party's
    modifications of Covered Software, or (ii) the combination of its
    Contributions with other software (except as part of its Contributor
    Version); or

(c) under Patent Claims infringed by Covered Software in the absence of
    its Contributions.

This License does not grant any rights in the trademarks, service marks,
or logos of any Contributor (except as may be necessary to comply with
the notice requirements in Section 3.4).

2.4. Subsequent Licenses

No Contributor makes additional grants as a result of Your choice to
distribute the Covered Software under a subsequent version of this
License (see Section 10.2) or under the terms of a Secondary License (if
permitted under the terms of Section 3.3).

2.5. Representation

Each Contributor represents that the Contributor believes its
Contributions are its original creation(s) or it has sufficient rights
to grant the rights to its Contributions conveyed by this License.

2.6. Fair Use

This License is not intended to limit any rights You have under
applicable copyright doctrines of fair use, fair dealing, or other
equivalents.

2.7. Conditions

Sections 3.1, 3.2, 3.3, and 3.4 are conditions of the licenses granted
in Section 2.1.

3. Responsibilities
-------------------

3.1. Distribution of Source Form

All distribution of Covered Software in Source Code Form, including any
Modifications that You create or to which You contribute, must be under
the terms of this License. You must inform recipients that the Source
Code Form of the Covered Software is governed by the terms of this
License, and how they can obtain a copy of this License. You may not
attempt to alter or restrict the recipients' rights in the Source Code
Form.

3.2. Distribution of Executable Form

If You distribute Covered Software in Executable Form then:

(a) such Covered Software must also be made available in Source Code
    Form, as described in Section 3.1, and You must inform recipients of
    the Executable Form how they can obtain a copy of such Source Code
    Form by reasonable means in a timely manner, at a charge no more
    than the cost of distribution to the recipient; and

(b) You may distribute such Executable Form under the terms of this
    License, or sublicense it under different terms, provided that the
    license for the Executable Form does not attempt to limit or alter
    the recipients' rights in the Source Code Form under this License.

3.3. Distribution of a Larger Work

You may create and distribute a Larger Work under terms of Your choice,
provided that You also comply with the requirements of this License for
the Covered Software. If the Larger Work is a combination of Covered
Software with a work governed by one or more Secondary Licenses, and the
Covered Software is not Incompatible With Secondary Licenses, this
License permits You to additionally distribute such Covered Software
under the terms of such Secondary License(s), so that the recipient of
the Larger Work may, at their option, further distribute the Covered
Software under the terms of either this License or such Secondary
License(s).

3.4. Notices

You may not remove or alter the substance of any license notices
(including copyright notices, patent notices, disclaimers of warranty,
or limitations of liability) contained within the Source Code Form of
the Covered Software, except that You may alter any license notices to
the extent required to remedy known factual inaccuracies.

3.5. Application of Additional Terms

You may choose to offer, and to charge a fee for, warranty, support,
indemnity or liability obligations to one or more recipients of Covered
Software. However, You may do so only on Your own behalf, and not on
behalf of any Contributor. You must make it absolutely clear that any
such warranty, support, indemnity, or liability obligation is offered by
You alone, and You hereby agree to indemnify every Contributor for any
liability incurred by such Contributor as a result of warranty, support,
indemnity or liability terms You offer. You may include additional
disclaimers of warranty and limitations of liability specific to any
jurisdiction.

4. Inability to Comply Due to Statute or Regulation
---------------------------------------------------

If it is impossible for You to comply with any of the terms of this
License with respect to some or all of the Covered Software due to
statute, judicial order, or regulation then You must: (a) comply with
the terms of this License to the maximum extent possible; and (b)
describe the limitations and the code they affect. Such description must
be placed in a text file included with all distributions of the Covered
Software under this License. Except to the extent prohibited by statute
or regulation, such description must be sufficiently detailed for a
recipient of ordinary skill to be able to understand it.

5. Termination
--------------

5.1. The rights granted under this License will terminate automatically
if You fail to comply with any of its terms. However, if You become
compliant, then the rights granted under this License from a particular
Contributor are reinstated (a) provisionally, unless and until such
Contributor explicitly and finally terminates Your grants, and (b) on an
ongoing basis, if such Contributor fails to notify You of the
non-compliance by some reasonable means prior to 60 days after You have
come back into compliance. Moreover, Your grants from a particular
Contributor are reinstated on an ongoing basis if such Contributor
notifies You of the non-compliance by some reasonable means, this is the
first time You have received notice of non-compliance with this License
from such Contributor, and You become compliant prior to 30 days after
Your receipt of the notice.

5.2. If You initiate litigation against any entity by asserting a patent
infringement claim (excluding declaratory judgment actions,
counter-claims, and cross-claims) alleging that a Contributor Version
directly or indirectly infringes any patent, then the rights granted to
You by any and all Contributors for the Covered Software under Section
2.1 of this License shall terminate.

5.3. In the event of termination under Sections 5.1 or 5.2 above, all
end user license agreements (excluding distributors and resellers) which
have been validly granted by You or Your distributors under this License
prior to termination shall survive termination.

************************************************************************
*                                                                      *
*  6. Disclaimer of Warranty                                           *
*  -------------------------                                           *
*                                                                      *
*  Covered Software is provided under this License on an "as is"       *
*  basis, without warranty of any kind, either expressed, implied, or  *
*  statutory, including, without limitation, warranties that the       *
*  Covered Software is free of defects, merchantable, fit for a        *
*  particular purpose or non-infringing. The entire risk as to the     *
*  quality and performance of the Covered Software is with You.        *
*  Should any Covered Software prove defective in any respect, You     *
*  (not any Contributor) assume the cost of any necessary servicing,   *
*  repair, or correction. This disclaimer of warranty constitutes an   *
*  essential part of this License. No use of any Covered Software is   *
*  authorized under this License except under this disclaimer.         *
*                                                                      *
************************************************************************

************************************************************************
*                                                                      *
*  7. Limitation of Liability                                          *
*  --------------------------                                          *
*                                                                      *
*  Under no circumstances and under no legal theory, whether tort      *
*  (including negligence), contract, or otherwise, shall any           *
*  Contributor, or anyone who distributes Covered Software as          *
*  permitted above, be liable to You for any direct, indirect,         *
*  special, incidental, or consequential damages of any character      *
*  including, without limitation, damages for lost profits, loss of    *
*  goodwill, work stoppage, computer failure or malfunction, or any    *
*  and all other commercial damages or losses, even if such party      *
*  shall have been informed of the possibility of such damages. This   *
*  limitation of liability shall not apply to liability for death or   *
*  personal injury resulting from such party's negligence to the       *
*  extent applicable law prohibits such limitation. Some               *
*  jurisdictions do not allow the exclusion or limitation of           *
*  incidental or consequential damages, so this exclusion and          *
*  limitation may not apply to You.                                    *
*                                                                      *
************************************************************************

8. Litigation
-------------

Any litigation relating to this License may be brought only in the
courts of a jurisdiction where the defendant maintains its principal
place of business and such litigation shall be governed by laws of that
jurisdiction, without reference to its conflict-of-law provisions.
Nothing in this Section shall prevent a party's ability to bring
cross-claims or counter-claims.

9. Miscellaneous
----------------

This License represents the complete agreement concerning the subject
matter hereof. If any provision of this License is held to be
unenforceable, such provision shall be reformed only to the extent
necessary to make it enforceable. Any law or regulation which provides
that the language of a contract shall be construed against the drafter
shall not be used to construe this License against a Contributor.

10. Versions of the License
---------------------------

10.1. New Versions

Mozilla Foundation is the license steward. Except as provided in Section
10.3, no one other than the license steward has the right to modify or
publish new versions of this License. Each version will be given a
distinguishing version number.

10.2. Effect of New Versions

You may distribute the Covered Software under the terms of the version
of the License under which You originally received the Covered Software,
or under the terms of any subsequent version published by the license
steward.

10.3. Modified Versions

If you create software not governed by this License, and you want to
create a new license for such software, you may create and use a
modified version of this License if you rename the license and remove
any references to the name of the license steward (except to note that
such modified license differs from this License).

10.4. Distributing Source Code Form that is Incompatible With Secondary
Licenses

If You choose to distribute Source Code Form that is Incompatible With
Secondary Licenses under the terms of this version of the License, the
notice described in Exhibit B of this License must be attached.

Exhibit A - Source Code Form License Notice
-------------------------------------------

  This Source Code Form is subject to the terms of the Mozilla Public
  License, v. 2.0. If a copy of the MPL was not distributed with this
  file, You can obtain one at http://mozilla.org/MPL/2.0/.

If it is not possible or desirable to put the notice in a particular
file, then You may include the notice in a location (such as a LICENSE
file in a relevant directory) where a recipient would be likely to look
for such a notice.

You may add additional accurate notices of copyright ownership.

Exhibit B - "Incompatible With Secondary Licenses" Notice
---------------------------------------------------------

  This Source Code Form is "Incompatible With Secondary Licenses", as
  defined by the Mozilla Public License, v. 2.0.
`,p1="Lean (version 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94, Release)",m1="5f83d99a0a67f35fef020c64a88b7196dce822ceca4570c2767ba189869da41d",f1=JSON.parse('{"Allocation.coin_band":["propext","Classical.choice","Quot.sound"],"Allocation.coin_friction":["propext","Quot.sound"],"Allocation.timing_reversal":["propext","Classical.choice","Quot.sound"],"Allocation.timing_both":["propext","Classical.choice","Quot.sound"],"Allocation.carry_threshold":["propext","Quot.sound"],"Allocation.carry_supply":["propext","Classical.choice","Quot.sound"],"Allocation.carry_unprofitable":[],"Allocation.water_rebound":["propext","Classical.choice","Quot.sound"],"Allocation.water_deficit":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_wedge":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_resale":[],"Allocation.learning_window":["propext","Classical.choice","Quot.sound"],"Allocation.learning_limit":["propext","Quot.sound"],"Ambiguity.weighted_tradeoff":["propext","Classical.choice","Quot.sound"],"Ambiguity.floor_comparison":["propext","Classical.choice","Quot.sound"],"Ambiguity.regrets":["propext","Classical.choice","Quot.sound"],"Ambiguity.minimax_choice":["propext","Classical.choice","Quot.sound"],"Ambiguity.information_bound":["propext","Quot.sound"],"Ambiguity.fee_limit":["propext","Classical.choice","Quot.sound"],"Ambiguity.disagreement":[],"Bargaining.vacancy_gap":["propext","Classical.choice","Quot.sound"],"Bargaining.vacancy_staff":["propext","Quot.sound"],"Bargaining.union_fewer_hires":["propext","Classical.choice","Quot.sound"],"Bargaining.union_bottleneck":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_bargain":["propext","Quot.sound"],"Bargaining.tax_overshift":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_split":["propext","Quot.sound"],"Bargaining.pension_buffer":["propext","Classical.choice","Quot.sound"],"Bargaining.pension_transition":["propext","Quot.sound"],"Bargaining.art_crowding":["propext","Classical.choice","Quot.sound"],"Bargaining.art_full_offset":["propext","Quot.sound"],"Calculation.marginal_change":["propext","Quot.sound"],"Calculation.score_order":["propext","Classical.choice","Quot.sound"],"Calculation.best_feasible":["propext","Classical.choice","Quot.sound"],"Calculation.unique_best":["propext","Classical.choice","Quot.sound"],"Calculation.optimal":["propext","Classical.choice","Quot.sound"],"Calculation.indistinguishable_reports":["propext","Classical.choice","Quot.sound"],"Calculation.market_clears":["propext","Quot.sound"],"Capital.den_pos":["propext","Quot.sound"],"Capital.presentValue_strict":["propext","Quot.sound"],"Capital.cents_nonincreasing":["propext","Quot.sound"],"Capital.zero_premium_exact":["propext"],"Capital.zero_premium":["propext"],"Ceiling.clearing_price_iff":["propext","Classical.choice","Quot.sound"],"Ceiling.binding_shortage":["propext","Classical.choice","Quot.sound"],"Ceiling.nonbinding_clears":["propext","Classical.choice","Quot.sound"],"Cycle.eligible_count":["propext","Quot.sound"],"Cycle.market_clears":["propext","Quot.sound"],"Cycle.rate_wedge":["propext","Classical.choice","Quot.sound"],"Cycle.marginal_project":["propext","Classical.choice","Quot.sound"],"Cycle.bust_size":["propext","Quot.sound"],"Cycle.bust_iff":["propext","Classical.choice","Quot.sound"],"Cycle.savings_comparison":["propext","Quot.sound"],"Cycle.boom_endpoint":["propext"],"Cycle.rollover_endpoint":["propext"],"Debate.recoupment":["propext","Classical.choice","Quot.sound"],"Debate.patience":["propext","Classical.choice","Quot.sound"],"Debate.replacement":["propext","Classical.choice","Quot.sound"],"Debate.enrollment":["propext","Classical.choice","Quot.sound"],"Debate.dispatch_cover":["propext","Classical.choice","Quot.sound"],"Debate.ranking_switch":["propext","Classical.choice","Quot.sound"],"Debate.ordinal_conflict":[],"Division.conservation":["propext","Quot.sound"],"Division.unique_payment":["propext","Classical.choice","Quot.sound"],"Division.paired_shift":["propext","Quot.sound"],"Division.swap_sides":["propext","Quot.sound"],"Division.cash_constraint":["propext","Classical.choice","Quot.sound"],"Division.debt_shift":["propext","Quot.sound"],"Examples.examples_ranked":[],"Exchange.mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Exchange.gain_sum":["propext","Quot.sound"],"Exchange.exists_mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Feedback.local_direction":["propext","Classical.choice","Quot.sound"],"Feedback.improving":["propext","Quot.sound"],"Feedback.distance_bound":["propext","Classical.choice","Quot.sound"],"Feedback.convergence":["propext","Classical.choice","Quot.sound"],"Feedback.omitted_benefit":["propext","Classical.choice","Quot.sound"],"Feedback.transfer_cutoff":["propext","Classical.choice","Quot.sound"],"Feedback.external_quote":["propext","Quot.sound"],"Feedback.frozen_quote":["propext","Quot.sound"],"Housing.partition":["propext","Quot.sound"],"Housing.flow_balance":["propext","Quot.sound"],"Housing.break_even":["propext","Classical.choice","Quot.sound"],"Housing.more_stock_fewer_openings":["propext","Classical.choice","Quot.sound"],"Housing.controls_feasible":["propext","Quot.sound"],"Institutions.toll_break_even":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_comparison":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_reversal":["propext","Classical.choice","Quot.sound"],"Institutions.contract_counterexample":[],"Liberties.surplus_rescue":["propext","Classical.choice","Quot.sound"],"Liberties.contested_split":["propext","Classical.choice","Quot.sound"],"Liberties.draft_incidence":["propext","Classical.choice","Quot.sound"],"Liberties.sanction_ceiling":["propext","Quot.sound"],"Liberties.entry_cost":["propext","Classical.choice","Quot.sound"],"Liberties.hidden_action":[],"Liberties.route_veto":[],"Liberties.tax_margin":["propext","Classical.choice","Quot.sound"],"Liberties.waiting_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.spending_break_even":["propext","Classical.choice","Quot.sound"],"Liberties.unpaid_balance":["propext","Classical.choice","Quot.sound"],"Liberties.nested_majorities":["propext","Classical.choice","Quot.sound"],"Liberties.substitution_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.double_booking":["propext","Classical.choice","Quot.sound"],"Liberties.last_gate":[],"Liberties.emergency_exception":[],"Liberties.rights_cycle":[],"Liberties.dependent_claim":[],"Liberties.cleaning_transfer":["propext","Quot.sound"],"Liberties.reporting_bound":["propext","Quot.sound"],"Liberties.entertainment_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.school_stability":["propext","Classical.choice","Quot.sound"],"Liberties.pumping_dilemma":["propext","Classical.choice","Quot.sound"],"Liberties.loss_interval":["propext","Classical.choice","Quot.sound"],"Liberties.audience_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.rival_standards":["propext","Quot.sound"],"Marginal.least_served":["propext","Quot.sound"],"Marginal.diminishing":["propext"],"Marginal.strict_iff":["propext","Quot.sound"],"Markets.repair_displacement":["propext","Classical.choice","Quot.sound"],"Markets.derived_bids":["propext","Classical.choice","Quot.sound"],"Markets.specialist_threshold":["propext","Classical.choice","Quot.sound"],"Markets.destructive_transfer":["propext","Classical.choice","Quot.sound"],"Markets.tied_packages":["propext"],"Markets.learning_gap":["propext","Classical.choice","Quot.sound"],"Markets.comparative_advantage":["propext","Quot.sound"],"Markets.pooled_profit":["propext","Classical.choice","Quot.sound"],"Markets.hiring_reversal":["propext","Classical.choice","Quot.sound"],"Markets.benefit_cutoff":["propext","Classical.choice","Quot.sound"],"Markets.tariff_incidence":["propext","Quot.sound"],"Markets.search_incentive":["propext","Classical.choice","Quot.sound"],"Markets.poaching_offer":["propext","Quot.sound"],"Markets.pension_transition":["propext","Quot.sound"],"Markets.priority_conflict":["propext","Classical.choice","Quot.sound"],"Markets.recycling_reversal":["propext","Classical.choice","Quot.sound"],"Markets.automatic_saving":["propext","Classical.choice","Quot.sound"],"Markets.information_value":["propext","Classical.choice","Quot.sound"],"Markets.shared_repairs":["propext","Quot.sound"],"Markets.credit_selection":["propext","Classical.choice","Quot.sound"],"Markets.occupation_gap":["propext","Classical.choice","Quot.sound"],"Markets.transfer_wealth":["propext","Classical.choice","Quot.sound"],"Money.deposit_creation":["propext","Quot.sound"],"Money.export_threshold":["propext","Classical.choice","Quot.sound"],"Money.withdrawal_gap":["propext","Quot.sound"],"Money.vault_coverage":[],"Money.clearing":["propext","Quot.sound"],"Money.pooling":["propext","Quot.sound"],"Money.nominal_loss":[],"Money.debtor_gain":["propext","Quot.sound"],"Money.basket":["propext","Classical.choice","Quot.sound"],"Money.unit_change":["propext"],"Money.rent_unique":[],"Money.gross_return":["propext","Quot.sound"],"Money.technique_reversal":[],"Money.carry_cost":["propext","Classical.choice","Quot.sound"],"Money.storage_balance":["propext","Quot.sound"],"Money.tax_cut":["propext","Classical.choice","Quot.sound"],"Money.replacement":["propext","Classical.choice","Quot.sound"],"Money.spare_capacity":["propext","Classical.choice","Quot.sound"],"Money.seniority":["propext","Quot.sound"],"Money.deadline":["propext","Classical.choice","Quot.sound"],"Money.early_options":["propext","Quot.sound"],"Prices.local_cut":["propext","Quot.sound"],"Prices.total_nonincreasing":["propext","Quot.sound"],"Prices.aggregate_cut":["propext","Quot.sound"],"Reasoning.missing_outcomes":["propext"],"Reasoning.unseen_regime":["propext","Classical.choice","Quot.sound"],"Reasoning.hidden_quality":["propext","Classical.choice","Quot.sound"],"Reasoning.compensation_gap":["propext","Quot.sound"],"Reasoning.sunk_cost":["propext","Classical.choice","Quot.sound"],"Reasoning.majority_cycle":[],"Reasoning.vote_trade":["propext","Classical.choice","Quot.sound"],"Reasoning.missing_pledges":["propext","Classical.choice","Quot.sound"],"Reasoning.informed_vote":["propext","Classical.choice","Quot.sound"],"Reasoning.dispatch_coordination":["propext","Classical.choice","Quot.sound"],"Reasoning.common_rule":[],"Reasoning.resale_wedge":["propext","Classical.choice","Quot.sound"],"Reasoning.common_quote":["propext","Classical.choice","Quot.sound"],"Reasoning.profitable_but_unfunded":["propext","Quot.sound"],"Reasoning.proxy_reversal":["propext","Classical.choice","Quot.sound"],"Reasoning.retained_exit":["propext","Classical.choice","Quot.sound"],"Reasoning.robust_comparison":["propext","Quot.sound"],"Reasoning.capital_upkeep":["propext","Quot.sound"],"Reasoning.coordination_trap":["propext"],"Reasoning.reflexive_forecast":[],"Roads.refund_if_short":["propext","Quot.sound"],"Roads.pivotal_gain":["propext","Classical.choice","Quot.sound"],"Roads.free_rider":["propext","Quot.sound"],"Roads.seed_monotone":["propext","Quot.sound"],"Roads.nash_iff":["propext","Classical.choice","Quot.sound"],"Roads.strict_nash_iff":["propext","Classical.choice","Quot.sound"],"Standing.route_veto":[],"Standing.route_easement":[],"Standing.remedy_threshold":["propext","Classical.choice","Quot.sound"],"Standing.remedy_ceiling":["propext","Quot.sound"],"Standing.invoice_test":["propext"],"Standing.invoice_independent":[],"Standing.trend_sign":["propext","Classical.choice","Quot.sound"],"Standing.trend_ambiguity":["propext","Classical.choice","Quot.sound"],"Standing.standing_separation":["propext"],"Standing.standing_counterexample":[],"Standing.liberty_cycle":["propext","Quot.sound"],"Standing.liberty_orders":[],"Standing.liberty_relax":[]}'),Fn={version:p1,sourceHash:m1,audit:f1},v1=`Portrait credits

These files are unmodified 250-pixel-wide thumbnails from Wikimedia
Commons. The interface frames them as avatars and may apply a monochrome
tint. The licenses below apply to the individual portraits, including
these display adaptations. The credits imply no endorsement.

Carl Menger  •  menger.png
“Carl Menger Portrait ONB cropped.png”
Unknown artist, circa 1885–1900. Collotype based on a photograph.
Austrian National Library, Pf 24196:E (1). Commons upload by Nickknack00.
Public domain  https://creativecommons.org/publicdomain/mark/1.0/
https://commons.wikimedia.org/wiki/File:Carl_Menger_Portrait_ONB_cropped.png

Eugen von Böhm-Bawerk  •  bohm.png
“Eugen von Böhm-Bawerk 1896 Portrait cropped.png”
Josef Löwy, 1896. Austrian National Library, Pf 159549:C (4).
Cropped version by Goszei.
Public domain  https://creativecommons.org/publicdomain/mark/1.0/
https://commons.wikimedia.org/wiki/File:Eugen_von_B%C3%B6hm-Bawerk_1896_Portrait_cropped.png

Ludwig von Mises  •  mises.jpg
“Ludwig von Mises (3x4 cropped).jpg”
Ludwig von Mises Institute. Original upload by DickClarkMises.
Cropped version by Wabbuh.
Creative Commons Attribution-ShareAlike 3.0 Unported
https://creativecommons.org/licenses/by-sa/3.0/
https://commons.wikimedia.org/wiki/File:Ludwig_von_Mises_(3x4_cropped).jpg

Friedrich Hayek  •  hayek.jpg
“Friedrich Hayek portrait.jpg”
Released by the Ludwig von Mises Institute. Original upload by
DickClarkMises. Higher resolution version supplied by Goszei.
Creative Commons Attribution-ShareAlike 3.0 Unported
https://creativecommons.org/licenses/by-sa/3.0/
https://commons.wikimedia.org/wiki/File:Friedrich_Hayek_portrait.jpg

Murray Rothbard  •  rothbard.jpg
“Murray Rothbard Portrait.jpg”
Ludwig von Mises Institute. Portrait version uploaded by Wabbuh.
Creative Commons Attribution 3.0 Unported
https://creativecommons.org/licenses/by/3.0/
https://commons.wikimedia.org/wiki/File:Murray_Rothbard_Portrait.jpg
`,g1=`Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,b1=`Google Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,y1=`ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The MIT License (MIT) (for portions derived from Feather)

Copyright (c) 2013-2023 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,w1=`The MIT License (MIT)

Copyright (c) 2013-2020 Khan Academy and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,x1=`This is free and unencumbered software released into the public domain.

Anyone is free to copy, modify, publish, use, compile, sell, or
distribute this software, either in source code form or as a compiled
binary, for any purpose, commercial or non-commercial, and by any
means.

In jurisdictions that recognize copyright laws, the author or authors
of this software dedicate any and all copyright interest in the
software to the public domain. We make this dedication for the benefit
of the public at large and to the detriment of our heirs and
successors. We intend this dedication to be an overt act of
relinquishment in perpetuity of all present and future rights to this
software under copyright law.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

For more information, please refer to <https://unlicense.org>`,k1=`Copyright Eemeli Aro <eemeli@gmail.com>

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
`,$1=`The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.`,S1=`The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`,A1=Object.assign({"../../Economics/Allocation.lean":Gd,"../../Economics/Ambiguity.lean":Qd,"../../Economics/Bargaining.lean":Yd,"../../Economics/Calculation.lean":Vd,"../../Economics/Capital.lean":Xd,"../../Economics/Ceiling.lean":Kd,"../../Economics/Cycle.lean":Zd,"../../Economics/Debate.lean":Jd,"../../Economics/Division.lean":eu,"../../Economics/Examples.lean":tu,"../../Economics/Exchange.lean":nu,"../../Economics/Feedback.lean":au,"../../Economics/Housing.lean":ru,"../../Economics/Institutions.lean":iu,"../../Economics/Liberties.lean":su,"../../Economics/Marginal.lean":ou,"../../Economics/Markets.lean":lu,"../../Economics/Money.lean":cu,"../../Economics/Prices.lean":du,"../../Economics/Reasoning.lean":uu,"../../Economics/Roads.lean":hu,"../../Economics/Standing.lean":pu}),jl=Fn.audit,Wl=Object.keys(jl);function Ul(t){return`<div class="work"><h3>${t.full} · ${t.year}</h3>
    <a target="_blank" rel="noopener noreferrer" href="${t.url}">${t.book} ${w("ExternalLink",16)}</a>
    <p>${t.chapter}</p></div>`}function T1(){return`<section class="entries books"><details class="panel"><summary>Portraits and credits</summary>
      <p>The editorial illustrations were generated for Praxeum.</p>
      <pre class="credits">${A(v1).replace(/https?:\/\/\S+/g,t=>`<a target="_blank" rel="noopener noreferrer" href="${t}">${t}</a>`)}</pre></details>
    <details class="panel"><summary>Local translation and model licenses</summary>
      <p>Translation runs in the browser with <a target="_blank" rel="noopener noreferrer" href="https://github.com/browsermt/bergamot-translator">Bergamot</a> and <a target="_blank" rel="noopener noreferrer" href="https://github.com/mozilla/firefox-translations-models">Mozilla’s Czech and English models</a> when a local native translator is unavailable. The bundled worker adapts loading for standalone files. <a target="_blank" rel="noopener noreferrer" href="https://github.com/AgoraPool/Praxeum/blob/main/scripts/translation-assets.mjs">Source and build changes</a></p>
      <pre class="credits">${A(h1)}</pre></details>
    <details class="panel"><summary>Fonts and software licenses</summary><pre class="credits">${A(["Inter",g1,"Source Serif 4",b1,"Lucide",y1,"KaTeX",w1,"nostr-tools",x1,"yaml",k1,"@noble/curves and @noble/hashes",$1,"@scure/base",S1].join(`

`))}</pre></details></section>`}function C1(t){return`<div class="manual"><h3>${t.title}</h3><p>${t.claim}</p>
    <div class="formula">${on(t.definition)}</div>
    <h3>Assumptions</h3><ul>${t.assumptions.map(e=>`<li>${e}</li>`).join("")}</ul>
    <div class="scope"><h3>Scope</h3><p>${t.limit}</p></div>
    ${Ul(t)}</div>`}function N1(t,e){const n=t.view(e);return`<p class="table-note">${t.title} · ${t.params.map((a,r)=>a.name+" "+a.values[e[r+1]-a.min]).join(" · ")}</p>
    <table><thead><tr><th>${t.xLabel}</th>${n.note?"<th>Use</th>":""}${n.labels.map(a=>`<th>${a}</th>`).join("")}</tr></thead>
      <tbody>${n.points.map((a,r)=>`<tr class="${r===(n.posted??e[0]-t.min)?"current":""}">
        <td>${r+t.min}</td>${n.note?`<td>${n.note(r)}</td>`:""}
        ${a.map(i=>`<td>${(n.format||String)(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${t.id==="rothbard"?'<p class="table-note">The highlight marks the posted price after applying the ceiling.</p>':""}`}function E1(t){return A(t).replace(/(\/-[\s\S]*?-\/|--[^\n]*)|\b(import|namespace|set_option|theorem|def|end|instance|abbrev|by|have|let|obtain|exact|apply|rw|unfold|intro|constructor|omega|calc|induction|with|simp|fun|decide|refine|by_cases|show)\b/g,(e,n)=>n?`<span class="comment">${e}</span>`:`<b>${e}</b>`)}function M1(t,e){const n=t.view(e).theorem,a=t.module==="Marginal"?[t.module,"Examples"]:[t.module];return`<h3>${t.title}</h3><p>${t.claim}</p>
    <div class="proof-select"><label for="file">Lean module</label><div class="field"><select id="file">
    ${a.map(r=>`<option value="${r}">${r}.lean</option>`).join("")}</select>${w("ChevronDown",16)}</div>
    ${Ct}</div>
    <div id="code-view" data-theorem="${n}"></div>
    <details class="audit"><summary>Verification details</summary>
      <p>${A(Fn.version)}. Checked at trust level 0 with warnings as errors. No custom axioms or unfinished proofs.</p>
      <p>Lean reports these standard foundations for each theorem in this model.</p>
      <ul>${Wl.filter(r=>a.includes(r.split(".")[0])).map(r=>`<li><code>${r}</code> — ${jl[r].join(", ")||"none"}</li>`).join("")}</ul>
      <p>Source SHA-256</p><code>${Fn.sourceHash}</code></details>`}function Ki(){const t=v("#file").value,e=A1["../../Economics/"+t+".lean"],n=v("#code-view").dataset.theorem,a=t===n.split(".")[0]?n.split(".")[1]:Wl.find(c=>c.startsWith(t+"."))?.split(".")[1],i=e.split(/(?=^theorem )/m).map(c=>`<span ${c.startsWith("theorem "+a+" ")||c.startsWith("theorem "+a+`
`)?'class="highlight"':""}>${E1(c)}</span>`);v("#code-view").innerHTML=`<div class="code-head"><span>${t}.${a}</span>
    <button data-copy title="Copy file" aria-label="Copy file">${w("Copy",16)}</button>
    <button data-download title="Download Lean file" aria-label="Download Lean file">${w("Download",16)}</button></div>
    <pre tabindex="0" class="code"><code>${i.join("")}</code></pre>`;const s=v(".code"),l=s.querySelector(".highlight");l&&(s.scrollTop=l.offsetTop-60),v("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(e),v("[data-copy]").innerHTML=w("Check",16)+" Copied"}catch{const c=document.createRange();c.selectNodeContents(s),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(c),v("[data-copy]").textContent="Press Ctrl/Cmd+C"}},v("[data-download]").onclick=()=>{const c=document.createElement("a");c.href=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),c.download=t+".lean",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),2e3)}}function I1(t,e,n){let a="",r="";switch(t){case"proof":a="Lean proof",r=M1(e,n);break;case"model":a="Model assumptions",r=C1(e);break;case"source":a="Source",r=Ul(e)+`<div class="scope"><h3>Model interpretation</h3><p>${e.limit}</p></div>`;break;case"table":a="Data table",r=N1(e,n);break;default:return}Ma(t,a,r),t==="proof"&&(Ki(),v("#file").onchange=Ki)}Ha.addEventListener("click",t=>{if(t.target===Ha){const e=Ha.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&Ha.close()}});const{cost:fr,ticket:Hr,rows:Gt,values:At,seeds:Xn}=lt.roads,ue=t=>"$"+t.toLocaleString("en-US"),Bt=t=>(t>0?"+":t<0?"−":"")+ue(Math.abs(t)),Ws=[["Pivotal",6,1,7,1],["Free ride",7,1,7,0],["Shortfall",4,1,7,1]],Us=[["neighbors","Neighbors pledging",Gt.length,"Each can commit "+ue(Hr)+"."],["seed","Sponsor pledge",Xn.length,"A fixed offer from a local business."],["value","Value to you",At.length,"What the repair is worth to your household."]];function Cn(t,e){return`<button class="lemma-link" data-theorem-id="Roads.${t}">${w("CodeXml",16)}${e} ${w("ArrowUpRight",14)}</button>`}function _1(){return`<svg id="road-map" viewBox="0 0 640 220" role="img">
    <defs>
      <g id="road-tree" stroke="#38382f" stroke-linecap="round">
        <path d="M0 29C-13 30-10 4 0 3C10 2 15 29 0 29Z" fill="#e9e5d6"/>
        <path d="M0 42V14M0 25L5 19M0 21L-4 17" fill="none"/>
      </g>
    </defs>
    ${Gt.map((e,n)=>{const a=68+n%5*126,r=n<5?13:144;return`<g transform="translate(${a} ${r})" class="road-home">
      <path d="M-5 ${n<5?"56v20h10v-20":"5v-18h10v18"}" fill="#dbd6c6"/>
      <ellipse cx="0" cy="56" rx="43" ry="5" fill="#ddd8c9"/>
      <g stroke="#292923" stroke-width="1.7" stroke-linejoin="round">
        ${n%3===1?'<use href="#road-tree" x="-46" y="12"/>':""}
        <path d="M-30 20H29V55H-30Z" fill="#fffdf6"/>
        <path d="M14 16v-13h8v15" fill="#e1decf"/>
        <path d="M-36 23L-20 6H21L36 23Z" class="road-roof"/>
        <path d="M-15 24L0 10 15 24V55H-15Z" fill="#fffdf6"/>
        <path d="M-19 25L0 7 19 25M-35 55H35" fill="none" stroke-width="2.8"/>
        <path d="M-6 55V35H6V55M-26 31h7v10h-7ZM19 31h7v10h-7Z" fill="#393934"/>
        <circle cy="25" r="4" class="road-roof"/>
        <path d="M-10 55H10M-26 36h7M19 36h7" stroke="#faf8ef"/>
        ${n%3===0?'<use href="#road-tree" x="41" y="12"/>':""}
      </g>
      ${n===9?'<rect x="-24" y="45" width="48" height="22" rx="6" fill="#1e1e1b"/><text y="61" fill="white" text-anchor="middle" font-size="16" font-weight="650">You</text>':""}
    </g>`}).join("")}
    <rect y="84" width="640" height="52" fill="#d2cdbc"/>
    <rect y="88" width="640" height="44" fill="#363630"/>
    <path d="M0 110H640" stroke="#ffca31" stroke-width="3" stroke-dasharray="31 17"/>
    <g class="road-damage" fill="#1c1c18" stroke="#968f7c" stroke-width="1.8">
      <path d="M61 87l10 12-10 8 20 9-5 17M71 99l29 4 9-5M469 87l-7 12 16 6-14 8 14 19M464 113l-21 7-14-2" fill="none"/>
      <path d="M180 104l6-9 23 1 4 7-13 6zM326 119l11-8 22 5-6 9h-18zM534 119l17-7 21 3 6 8-24 3z"/>
    </g>
    <g transform="translate(238 112)" stroke="#24241f" stroke-width="1.6" stroke-linejoin="round">
      <rect x="0" y="0" width="43" height="17" rx="6" fill="#ffca31"/>
      <path d="M6 3H28L30 14H6Z" fill="#fff5c9"/><path d="M26 3H32L34 14H28ZM7 3H12V14H7Z" fill="#57564d"/>
    </g>
  </svg>`}function R1(){return`<section class="panel road-scene">
    <div class="panel-top"><h2>Our street</h2><strong id="road-status"></strong></div>
    ${_1()}
    <div class="road-key"><span> Pledged</span><span>Passed</span></div>
    <div class="road-total"><strong id="road-total"></strong><span id="road-gap"></span></div>
    <div class="road-meter" aria-hidden="true"><div></div></div>
    <div class="road-decision" role="group" aria-label="Your decision">
      ${["Pass","Pledge "+ue(Hr)].map((t,e)=>`
        <button data-road-choice="${e}"><strong>${t}</strong><span id="road-net-${e}"></span></button>`).join("")}
    </div>
    <p id="road-settlement" aria-live="polite"></p>
  </section>`}function q1(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="road-reset">${w("RotateCcw",15)}Reset</button></div>
    <div class="presets">${Ws.map(([t],e)=>`<button data-road-preset="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Us.map(([t,e,n,a])=>`<div class="lever">
      <label for="road-${t}">${e}<output id="road-${t}-out" for="road-${t}"></output></label>
      <input id="road-${t}" type="range" min="0" max="${n-1}" aria-describedby="road-${t}-help">
      <p id="road-${t}-help">${a}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="road-result" aria-live="polite"></div>
  </section>`}function L1(){return`<section class="panel projects road-comparison">
    <div class="panel-top"><h2>When does paying help you?</h2>
      <button class="reset" id="road-table">${w("Table2",16)}Data table</button></div>
    <p>Each bar shows how much you gain or lose by pledging instead of passing. Select a number of neighbors to try that case.</p>
    <div class="road-chart" role="group" aria-label="Net change from pledging, by neighbors who pledge">
      ${Gt.map((t,e)=>`<button data-road-count="${e}"><span><i></i><b></b></span><strong>${e}</strong></button>`).join("")}
    </div>
    <p class="road-axis">Neighbors pledging</p>
    <div class="road-breakdown">
      <div><h3>Below the target</h3><p>If your pledge still leaves a gap, everyone gets a refund. Even someone who values the repair highly can be indifferent about paying.</p>
      ${Cn("refund_if_short","Refund rule")}</div>
      <div><h3>At the tipping point</h3><p>Your pledge makes the difference. You gain if the repair is worth more to you than the payment.</p>
      ${Cn("pivotal_gain","Pivotal pledge")}</div>
      <div><h3>Already covered</h3><p>You can use the repaired road either way. Passing saves you the entire pledge. This is the free-rider incentive.</p>
      ${Cn("free_rider","Free riding")}</div>
    </div>
  </section>`}function z1(t,e,n){Ma("table","Road repair outcomes",`<p>Sponsor ${ue(Xn[t])} · Value to you ${ue(At[e])}</p>
    <div class="data-scroll"><table><thead><tr><th>Neighbors</th><th>Pass net</th><th>Pledge net</th><th>Change</th><th>Repair if you pledge</th></tr></thead>
    <tbody>${Gt.map((a,r)=>{const{choices:[i,s],gain:l}=a[t][e];return`<tr class="${r===n?"current":""}"><td>${r}</td><td>${Bt(i.net)}</td><td>${Bt(s.net)}</td><td>${Bt(l)}</td><td>${s.built?"Yes":"No"}</td></tr>`}).join("")}</tbody></table></div>`)}function O1(t,e,n){Gt.forEach((a,r)=>{const{gain:i}=a[t][e],s=v('[data-road-count="'+r+'"]');s.setAttribute("aria-pressed",String(r===n)),s.setAttribute("aria-label",`${r} ${r===1?"neighbor":"neighbors"}, ${Bt(i)} change`),s.style.setProperty("--height",Math.abs(i)/At.at(-1)*100+"%"),s.dataset.sign=i<0?"loss":i>0?"gain":"tie",s.querySelector("b").textContent=Bt(i)})}function Ka(t){const[e,n,a,r]=t,{choices:i,gain:s}=Gt[e][n][a],l=i[r],c=[e+" of 9",ue(Xn[n]),ue(At[a])];Us.forEach(([k],T)=>{const S=v("#road-"+k);S.value=String(t[T]),S.style.setProperty("--pos",t[T]/+S.max*100+"%"),S.setAttribute("aria-valuetext",c[T]),v("#road-"+k+"-out").textContent=c[T]}),Ws.forEach((k,T)=>v('[data-road-preset="'+T+'"]').setAttribute("aria-pressed",String(t.every((S,C)=>S===k[C+1]))));const h=v("#road-map");h.classList.toggle("repaired",l.built),h.setAttribute("aria-label",`${e} neighbors pledged. You ${r?"pledged":"passed"}. ${l.built?"Road repaired":"Potholes remain"}.`),h.querySelectorAll(".road-home").forEach((k,T)=>k.classList.toggle("pledged",T===9?!!r:T<e)),v("#road-status").textContent=l.built?"Repair funded":"No repair",v("#road-total").textContent=`${ue(l.promised)} pledged · ${ue(fr)} goal`,v("#road-gap").textContent=l.built?l.reserve?ue(l.reserve)+" in reserve":"Goal met":ue(l.short)+" short",v(".road-meter div").style.width=Math.min(100,100*l.promised/fr)+"%",i.forEach(({net:k},T)=>{v('[data-road-choice="'+T+'"]').setAttribute("aria-pressed",String(T===r)),v("#road-net-"+T).textContent=Bt(k)+" net"}),v("#road-settlement").textContent=l.built?`You pay ${ue(l.paid)} and get a repair worth ${ue(At[a])} to you.`:"Everyone gets a full refund. You pay nothing and the potholes remain.";const[m,f]=i,[b,g]=m.built?["You can ride for free",`Others cover the bill. Passing saves you ${ue(Hr)} without changing the repair.`]:f.built?["Your pledge decides it",s===0?"The repair is worth exactly what you would pay. You break even either way.":`Pledging gets the road fixed. You ${s>0?"gain":"lose"} ${ue(Math.abs(s))} compared with passing.`]:["One pledge falls short",`Even with your pledge, the fund is ${ue(f.short)} short. Either choice leaves you with ${ue(0)} net.`];v("#road-result").innerHTML=`<strong>${b}</strong><p>${g}</p>`,O1(n,a,e)}let vr;function Gl(){vr?.abort(),vr=void 0}function B1(){return`<section class="panel road-game">
    <h2>What if everyone decides at once?</h2>
    <p>Now fix the value at $150 for every household and remove the sponsor. Choose a total number of pledges. Would anyone gain by changing their own decision while the other nine stay put?</p>
    <h3>Total pledges from all ten households</h3>
    <div class="game-counts" role="group" aria-label="Total pledges">${lt.roads.equilibria.map((t,e)=>`<button data-pledges="${e}">${e}</button>`).join("")}</div>
    <div id="game-verdict" aria-live="polite"></div>
    <div class="proof-links">${Ct}${Cn("nash_iff","Nash equilibria")}${Cn("strict_nash_iff","Strict equilibria")}</div>
  </section>`}function e0(t){const[e,n]=lt.roads.equilibria[t],a=(s,l)=>{const c=Gt[s]?.[Xn.indexOf(0)][At.indexOf(150)];return c?`<strong>${Bt(c.choices[l].net)} ${w("ArrowRight",17)} ${Bt(c.choices[1-l].net)}</strong>`:`<span>${l?"Nobody pledged":"Everybody pledged"}</span>`},r=n?"Strict Nash equilibrium":e?"Weak Nash equilibrium":"A household can gain by switching",i=n?"Any one signer would lose $50 by pulling out. Either passer would lose $100 by joining. Any eight households can be the signers.":e?"One more pledge would still fall short. Nobody can gain by switching alone, even though all ten would benefit from a funded repair.":t===7?"One more pledge would fund the repair. A passer can gain $50 by joining.":"The repair still happens if one signer pulls out. That household would save $100.";document.querySelectorAll("[data-pledges]").forEach((s,l)=>s.setAttribute("aria-pressed",String(l===t))),v("#game-verdict").innerHTML=`<div class="game-payouts">
    <div>One signer withdraws${a(t-1,1)}</div><div>One passer joins${a(t,0)}</div></div>
    <h3>${r}</h3><p>${i}</p>`}function D1(t){if(!t||!/^\d-\d{1,3}-\d{1,3}-[01]$/.test(t))return;const[e,n,a,r]=t.split("-").map(Number),i=Xn.indexOf(n),s=At.indexOf(a);if(!(e>=Gt.length||i<0||s<0))return[e,i,s,r]}function F1(t){Gl(),vr=new AbortController;const{signal:e}=vr;v("#main").innerHTML=`<div class="page wrap cycle roads">
    <div class="crumb"><a href="#simulators">Simulators</a> / Road funding ${at("road-funding")}</div>
    <div class="cycle-title"><div><h1>Who pays for the road?</h1>
      <p>Ten households share a road. The repair costs ${ue(fr)}. If pledges fall short, everyone gets their money back.</p>
      <div class="road-links"><a href="#note/roads">Who builds roads? ${w("ArrowRight",14)}</a>
      <a href="#note/free-rider">The free-rider problem ${w("ArrowRight",14)}</a>
      <button id="road-share">${w("Link",14)} Copy scenario</button></div>
    </div></div>
    <div class="experiment">${R1()}${q1()}</div>
    ${L1()}
    ${B1()}
    <details class="panel premises"><summary>Contract terms and limits of the proof</summary>
      <p>Each household can pledge ${ue(Hr)} or pass. A sponsor adds a fixed pledge. If total promises reach ${ue(fr)}, the organizer collects every pledge in full. Any surplus stays in a maintenance reserve with no extra value in this exercise. Otherwise all pledges are refunded in full.</p>
      <p>Your net benefit equals your dollar value for a completed repair minus your actual payment. You know everyone else’s pledges and can use the road for free. The model omits uncertainty, generosity, reputation, repeated dealings and the cost of enforcing a contract.</p>
      <p>A larger sponsor pledge can only help reach the target when household pledges stay fixed. It can also remove your reason to pay. These results leave open how many neighbors would actually contribute and how a community would organize or maintain its roads.</p>
      <div class="proof-links">${Ct}${Cn("seed_monotone","Sponsor pledge")}</div>
    </details>
    <a class="reading-banner" href="#read/assurance-contracts">${w("BookOpen",24)}<div><strong>How do assurance contracts work?</strong><span>Explore what a refund can change when neighbors share the benefits.</span></div>${w("ArrowRight",20)}</a>
  </div>`;const n=D1(t);document.querySelectorAll("[data-pledges]").forEach((l,c)=>l.onclick=()=>e0(c)),e0(n&&n[1]===0&&At[n[2]]===150?n[0]+n[3]:8);let a=[];const r=v("#road-share");r.onclick=async()=>{const[l,c,h,m]=a,f=new URL(location.href);f.hash="simulator/road-funding/"+[l,Xn[c],At[h],m].join("-");try{await navigator.clipboard.writeText(f.href),r.textContent="Link copied",window.setTimeout(()=>r.innerHTML=w("Link",14)+" Copy scenario",1800)}catch{window.prompt("Copy the scenario link",f.href)}};function i(){if(!n)return s(0);a=[...n],Ka(a)}function s(l){const[,...c]=Ws[l];a=c,Ka(a)}v("#road-reset").addEventListener("click",i,{signal:e}),v("#road-table").addEventListener("click",()=>z1(a[1],a[2],a[0]),{signal:e}),Us.forEach(([l],c)=>{const h=v("#road-"+l);h.addEventListener("input",()=>{a[c]=h.valueAsNumber,Ka(a)},{signal:e})});for(const[l,c]of[["preset",-1],["count",0],["choice",3]]){const h="data-road-"+l;document.querySelectorAll("["+h+"]").forEach(m=>{m.addEventListener("click",()=>{const f=Number(m.getAttribute(h));c===-1?s(f):(a[c]=f,Ka(a))},{signal:e})})}i()}const Gs=lt.ecp,Pr=[["Rail boom",7,0,8],["Capacity cut",7,0,2],["Public benefit",2,4,8]],Qs=[["Rail’s first bid","Bridges start at $32. Each successive lot is worth $2 less to its buyer.",8],["Public benefit per rail lot","An assumed benefit to others, omitted from private bids.",4],["Rail capacity","Bridges can use all the steel that rail cannot take.",8]],gr=[["Market prices",["Current bids","Old bids","Price the benefit"]],["Central planning",["Local feedback","Fixed quota","Full information"]],["Project Cybersyn",["Capacity alerts","Bid feedback","Full feedback"]],["Walmart",["Outside quote","Frozen at $24"]]],st=[7,0,8],de=[0,0,0,0];let Me=1,Lt=4,ln=0;const Ys=()=>Gs[st[0]][st[1]][st[2]],qe=t=>v("#"+t);function Zi(t,e){const n=qe(t);n.value=String(e),n.style.setProperty("--pos",100*e/+n.max+"%")}const yn=(t,e)=>`<button class="lemma-link" data-theorem-id="${t}">${w("CodeXml",16)}${e} ${w("ArrowUpRight",14)}</button>`,Aa=t=>`${t} rail · ${8-t} bridge${t===7?"":"s"}`;function H1(t){const[e,n]=gr[t];return`<div class="allocation" id="rule-${t}">
    <div><label for="signal-${t}">${e}</label>
    <div class="choose-rule"><select id="signal-${t}" aria-label="${e} signal">${n.map((a,r)=>`<option value="${r}">${a}</option>`).join("")}</select>${w("ChevronDown",14)}</div></div>
    <div><div class="steel-strip" aria-hidden="true">${"<i></i>".repeat(8)}</div><span class="split-count"></span></div>
    <strong class="split-value"></strong><span class="split-loss"></span>
  </div>`}function P1(){return`<section class="panel board">
    <div class="panel-top"><h2>Who gets the steel?</h2><button class="reset" id="ecp-data">${w("Table2",16)}Data table</button></div>
    <p>Change the information each system receives using the menus below.</p>
    <div class="allocation headings"><span>System &amp; signal</span><div class="steel-key"><span>Rail</span><span>Bridges</span></div><span>Value</span><span>Gap</span></div>
    ${gr.map((t,e)=>H1(e)).join("")}
    <div class="timebar">
      <button class="play" id="feedback-play"></button>
      <label id="round-label" for="round"></label>
      <input id="round" type="range" min="0" max="4" aria-label="Feedback round"/>
      <div class="stepper"><button id="prev-round" aria-label="Previous round">${w("Minus",16)}</button><button id="next-round" aria-label="Next round">${w("Plus",16)}</button></div>
    </div>
    <p id="adjustment"></p>
  </section>`}function j1(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="reset-ecp">${w("RotateCcw",15)}Reset</button></div>
    <div class="presets">${Pr.map(([t],e)=>`<button data-setup="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Qs.map(([t,e,n],a)=>`<div class="lever">
      <label for="ecp-${a}">${t}<output id="param-${a}" for="ecp-${a}"></output></label>
      <input type="range" min="0" max="${n}" id="ecp-${a}" aria-describedby="unit-${a}"/>
      <p id="unit-${a}">${e}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="ecp-result" aria-live="polite"></div>
  </section>`}function W1(){return`<div class="panel puzzle">
    <div class="panel-top"><h2>Same inventory, different demand</h2>${Ct}</div>
    <p>Try a separate test. You know there are eight lots and either crew can use all eight. You have to choose one split for two possible worlds. The bridge bid starts at $32 in both. There’s no extra public benefit.</p>
    <div class="worlds">${[2,6].map((t,e)=>`<div><h3>Rail starts at $${16+4*t}</h3>
      <div class="loss-plot" id="world-${e}" role="group" aria-label="Loss by number of rail lots at a first bid of $${16+4*t}">${Gs[t][0][8].scores.map((n,a)=>`<button data-guess="${a}" style="--height:${100*n[2]/72}%" title="${Aa(a)} · $${n[2]} gap" aria-label="${Aa(a)}, gap $${n[2]}"><i></i><span>${a}</span></button>`).join("")}</div>
      <p id="loss-${e}"></p></div>`).join("")}</div>
    <div class="puzzle-control"><label id="guess-label" for="guess"></label><input id="guess" type="range" min="0" max="8" aria-label="Steel lots to rail in both worlds"/></div>
    <p class="puzzle-answer" id="puzzle-answer" aria-live="polite"></p>
    <p>Each bar shows the value forgone at that rail allocation. With the same report, a deterministic rule gives the same answer twice. This limit applies to a ministry and a company alike. A signal distinguishing the worlds breaks the premise.</p>
    ${yn("Calculation.indistinguishable_reports","Inspect the $8 bound")}
  </div>`}function U1(){v("#main").innerHTML=`<div class="page wrap ecp cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Economic calculation ${at("ecp")}</div>
    <div class="steel-title"><h1>The Economic Calculation Problem</h1>
    <p>Eight lots of steel. Two competing uses. Can local reports do the work of prices?</p>
    <div><a href="#note/calculation">Follow the argument ${w("ArrowRight",15)}</a><a href="#read/calculation-debate">Academic critique ${w("ArrowRight",15)}</a></div></div>
    <div class="experiment">${P1()}${j1()}</div>
    <section class="panel signals"><div class="panel-top"><h2>What each system knows</h2>${Ct}</div>
    <p>These rules are hypothetical. Chile’s Cybersyn and Walmart illustrate different uses of information. The steel experiment simplifies both.</p>
    <div class="signal-grid">${gr.map(([t],e)=>`<div><h3>${t}</h3><p id="explain-${e}"></p><div id="more-${e}"></div></div>`).join("")}</div></section>
    ${W1()}
    <details class="panel premises"><summary>Scoring, proof assumptions and limits</summary>
      <p>Use a common dollar yardstick. If x lots go to rail, the other 8 − x go to bridges. Sum the first x rail bids and first 8 − x bridge bids. Add the public benefit once per rail lot. The gap is the best feasible value minus the value of the chosen split. Transfers and the common stock cost do not change this ranking.</p>
      <p>Let t equal the first rail bid minus $16, divided by four. Let e equal the benefit per rail lot divided by four. Each additional lot used by either side earns $2 less than the last. With capacity c, the gain from moving one feasible lot to rail and the best rail quantity are</p>
      <div class="formula">${on(String.raw`\Delta V(x)=4(t+e-x)-2`)}</div>
      <div class="formula">${on(String.raw`x^*=\min(t+e,c,8)`)}</div>
      <p>Positive gains stop at the unique peak. No dynamics for finding the market quote are assumed. The quoted price supports the split if indifferent buyers decline extra units. A feedback round permits one reassignment, with no delay or manipulation of the comparisons. Rounds count messages and revisions, with no assumption about elapsed time or the cost of price discovery.</p>
      <p>These examples take the bids, outside benefit, feasible projects and common evaluation rule as given. Their discovery and legitimacy are at issue in the calculation debate. The score need not measure welfare. A public benefit is a stipulated weight, and bids reflect ability to pay. The setup omits complementary inputs, entrepreneurship and changing expectations.</p>
      <div class="proof-links">${yn("Calculation.marginal_change","Marginal gain")}${yn("Calculation.unique_best","Unique optimum")}${yn("Feedback.omitted_benefit","Missing benefits")}${yn("Feedback.local_direction","Local reports")}</div>
    </details>
    <a class="reading-banner" href="#read/calculation-debate">${w("BookOpen",24)}<div><strong>Can socialism solve the calculation problem?</strong><span>Lange, computational planning, shadow prices, worker councils and the Austrian response.</span></div>${w("ArrowRight",20)}</a>
  </div>`,Qs.forEach((t,e)=>qe("ecp-"+e).oninput=()=>{ut(),st[e]=qe("ecp-"+e).valueAsNumber,en()}),gr.forEach((t,e)=>qe("signal-"+e).onchange=()=>{ut(),de[e]=Number(qe("signal-"+e).value),en()}),Pr.forEach((t,e)=>v('[data-setup="'+e+'"]').onclick=()=>t0(e)),v("#reset-ecp").onclick=()=>{Lt=4,Za(),t0(0)},v("#ecp-data").onclick=G1,v("#prev-round").onclick=()=>bi(Me-1),v("#next-round").onclick=()=>bi(Me+1),qe("round").oninput=()=>bi(qe("round").valueAsNumber),v("#feedback-play").onclick=()=>{if(ln){ut();return}Me===4&&(Me=0),ln=window.setInterval(()=>{Me++,Me===4&&ut(),en()},1050),en()},qe("guess").oninput=()=>{Lt=qe("guess").valueAsNumber,Za()},document.querySelectorAll("[data-guess]").forEach(t=>t.onclick=()=>{Lt=Number(t.dataset.guess),Za()}),en(),Za()}function ut(){clearInterval(ln),ln=0,document.querySelector("#feedback-play")&&Ql()}function Ql(){const t=v("#feedback-play");t.innerHTML=w(ln?"Pause":"Play",15),t.title=ln?"Pause feedback":"Play feedback",t.setAttribute("aria-label",t.title)}document.addEventListener("visibilitychange",()=>{document.hidden&&ut()});document.addEventListener("click",t=>{ln&&t.target.closest("[data-theorem-id],#about")&&ut()});function bi(t){ut(),Me=t,en()}function t0(t){ut();const[,e,n,a]=Pr[t];st.splice(0,3,e,n,a),de.fill(0),Me=t===2?4:1,en()}function n0(){const{markets:t,reports:e,best:n,quota:a,frozen:r}=Ys(),[i,,s]=t[de[0]];return[i,[e[0][Me],a,n][de[1]],[a,e[1][Me],e[0][Me]][de[2]],de[3]===0?s:r]}function en(){const{scores:t,markets:e,quota:n,best:a}=Ys(),[r,i,s]=st,[,l]=e[de[0]],c=de[1]===0||de[2]!==0,h=["$"+(16+4*r),"$"+i*4,String(s)];Qs.forEach((T,S)=>{Zi("ecp-"+S,st[S]),qe("ecp-"+S).setAttribute("aria-valuetext",h[S]),v("#param-"+S).textContent=h[S]}),Pr.forEach((T,S)=>v('[data-setup="'+S+'"]').setAttribute("aria-pressed",String(st.every((C,N)=>C===T[N+1])))),n0().forEach((T,S)=>{const[,C,N]=t[T],O="#rule-"+S+" ";qe("signal-"+S).value=String(de[S]),v(O+".steel-strip").querySelectorAll("i").forEach((E,B)=>E.classList.toggle("rail",B<T)),v(O+".split-count").innerHTML=Aa(T)+(S===0||S===3?`<span> · $${S===3&&de[3]?24:l} per lot</span>`:""),v(O+".split-value").textContent="$"+C,v(O+".split-loss").textContent="$"+N,v(O+".split-loss").classList.toggle("met",N===0)}),Zi("round",Me),v("#round-label").textContent="Feedback · "+Me+" / 4",qe("round").disabled=!c,qe("prev-round").disabled=!c||Me===0,qe("next-round").disabled=!c||Me===4,qe("feedback-play").disabled=!c,Ql(),v("#adjustment").textContent=c?"Each feedback round moves at most one lot. Other rules apply immediately.":"Select a feedback rule above to play the revision process.",v("#ecp-result").innerHTML=`<strong>Best split · ${Aa(a)}</strong><p>Value totals bids plus any public benefit. The gap measures the loss against the best feasible split of $${t[a][1]}.</p>`;const[m,f,b,g]=n0();[[`${["Current rail and bridge bids","The old $32 starting bid for both uses","Rail bids including the public benefit"][de[0]]} support a quote of $${l} per lot. Rail gets ${m}. ${t[m][2]?"The chosen bids leave $"+t[m][2]+" of possible value unrealized.":"The split maximizes the selected score."}`,"Calculation.market_clears","Supporting price"],[[`Starting from ${n} rail lots, the board asks whether one reassignment improves the full score. After ${Me} rounds it assigns ${f} to rail. Accurate answers suffice in four rounds.`,"The board keeps four lots for each side, rerouting the excess if capacity binds. It receives no news of changed priorities.",`The board knows every bid, benefit and constraint. Enumerating all ${s+1} feasible splits gives the maximum directly. Who supplies these inputs remains open.`][de[1]],de[1]===0?"Feedback.convergence":de[1]===1?"Calculation.indistinguishable_reports":"Calculation.optimal",["Convergence","Missing information","Optimality"][de[1]]],[`A capacity alert diverts ${4-n} of the original four rail lots. ${["The network sees no further change in priorities.","Now add local comparisons of bids alone.","Now add local comparisons including the public benefit."][de[2]]} Rail ends up with ${b}. The added channels are hypothetical.`,"#note/cybersyn","Chile’s telex network"],[`A head office sees bridge returns and ${de[3]?"a fixed $24 transfer price":"the market row’s $"+l+" quote"}. It reserves bridge lots worth more than that, sends ${g} to rail and redirects overflow. ${de[3]?"The old price reproduces the quota.":"Try freezing the outside price."}`,de[3]?"Feedback.frozen_quote":"Feedback.external_quote","Internal allocation"]].forEach(([T,S,C],N)=>{v("#explain-"+N).textContent=T;const O=v("#more-"+N);O.dataset.for!==S&&(O.dataset.for=S,O.innerHTML=S.startsWith("#")?`<a href="${S}">${C} ${w("ArrowRight",14)}</a>`:yn(S,C),N===3&&O.insertAdjacentHTML("beforeend",'<a href="#note/walmart">Walmart '+w("ArrowRight",14)+"</a>"))})}function Za(){Zi("guess",Lt),v("#guess-label").textContent=Aa(Lt),document.querySelectorAll("[data-guess]").forEach(e=>e.setAttribute("aria-pressed",String(Number(e.dataset.guess)===Lt)));const t=[2,6].map((e,n)=>{const a=Gs[e][0][8],r=a.scores[Lt][2];return v("#loss-"+n).innerHTML=`<strong>$${r} gap</strong> · Best at ${a.best} rail lots`,r});v("#puzzle-answer").textContent=Lt===4?"You found the smallest possible worst loss. Both worlds lose $8.":`The larger loss is $${Math.max(...t)}. Try to get both gaps below $8 by picking another bar.`}function G1(){ut();const{scores:t,best:e}=Ys();Ma("table","Every feasible split",`<p>First rail bid $${16+4*st[0]} · Benefit $${4*st[1]} · Rail capacity ${st[2]}</p>
    <div class="data-scroll"><table><thead><tr><th>Rail</th><th>Bridges</th><th>Bids</th><th>Value</th><th>Gap</th></tr></thead><tbody>
    ${t.map((n,a)=>`<tr class="${a===e?"current":""}"><td>${a}</td><td>${8-a}</td>${n.map(r=>`<td>$${r}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>The highlight marks the best split under the selected benefit.</p>`)}const wn=36,Yl=13,yi="#201f1b",a0="#de9800";function r0(t,e){const n=t.getBoundingClientRect();return Math.min(12,Math.max(0,Math.round((e-n.left-wn)*12/(n.width-Yl-wn))))}function Q1(t,e,n){const a=t.clientWidth,r=t.clientHeight,i=(a-wn-Yl)/12,s=k=>wn+k*i,l=a<480,c=(r-30)/2,h=[],m=(k,T,S,C="")=>`<text x="${k}" y="${T}" ${C}>${S}</text>`,f=(k,T)=>`<path d="${k}" ${T}/>`,b=(k,T,S,C,N)=>f(`M${k},${T}L${S},${C}`,N),g=(k,T,S,C)=>`<circle cx="${k}" cy="${T}" r="${S}" fill="${C}" stroke="#fff" stroke-width="1.5"/>`;h.push(`<svg width="100%" height="100%" role="img" aria-label="Quarter ${n}. The loan rate is ${e[n][1]} percent. ${e[n][3]} projects are active. ${e[n][5]} have been abandoned." viewBox="0 0 ${a} ${r}">`);for(const[k,T]of(l?["Expansion","Peak","Rollover"]:["Funding phase","Peak funding","Loan rollover"]).entries()){const S=n<5?k===0:n<9?k===1:k===2;h.push(m(s(2+4*k),13,T,`class="${S?"now":"phase"}"`))}for(const k of[0,1]){const T=30+k*c,S=T+c-(k===0?58:32),C=k===0?8:12,N=R=>S-(S-T)*R/C,O=k===0?1:3,E=k===0?0:2,B=R=>e.map((D,Y)=>`${s(Y)},${N(D[R])}`),P=B(O),M=B(E);for(let R=0;R<5;R++){const D=R*C/4;h.push(b(wn,N(D),s(12),N(D),'stroke="#e1dfd7" stroke-dasharray="3 4"')),h.push(m(wn-9,N(D)+4,D+(k===0?"%":""),'style="text-anchor:end"'))}h.push(f("M"+P.join("L")+"L"+M.slice().reverse().join("L")+"Z",'fill="#ffcc2d" opacity=".24"'));for(const R of[4,8])h.push(b(s(R),T,s(R),S,'stroke="#b8b2a1" stroke-dasharray="3 3"'));h.push(b(s(n),T-6,s(n),S+4,'stroke="#292720" stroke-width="1.2" stroke-dasharray="3 3"')),h.push(f("M"+P.join("L"),`fill="none" stroke="${yi}" stroke-width="2.8" stroke-linejoin="round"`)),h.push(f("M"+M.join("L"),`fill="none" stroke="${a0}" stroke-width="2.7" stroke-dasharray="6 5"`));for(let R=0;R<=12;R++)R!==n&&h.push(g(s(R),N(e[R][O]),3,yi)),R%(l?3:2)===0&&h.push(m(s(R),S+21,"Q"+R,R===n?'class="now"':""));e[n][E]!==e[n][O]&&h.push(g(s(n),N(e[n][E]),5,a0)),h.push(g(s(n),N(e[n][O]),5.5,yi))}h.push("</svg>"),t.innerHTML=h.join("")}const Y1=lt.cycle,et=[5,0,0];let he=6,Dt=0;const i0=[["Temporary credit","Extra bank lending that expires in Q9–12."],["Voluntary saving","Extra funds backed by deferred consumption."],["Later saving","New saving that arrives as credit expires."]],Vs=[{label:"Credit boom",values:[5,0,0]},{label:"Savings boom",values:[0,5,0]},{label:"Soft landing",values:[5,0,5]}],Vl=new ResizeObserver(()=>Kl()),Ta=()=>Y1[et[0]][et[1]][et[2]],la=t=>`<button data-theorem-id="Cycle.${t}" class="lemma-link">${w("CodeXml",16)}${t} ${w("ArrowUpRight",14)}</button>`,Xl=(t,e)=>{t.value=String(e),t.style.setProperty("--pos",e/Number(t.max)*100+"%")},xn=(t,e="project")=>t+" "+e+(t===1?"":"s"),V1=()=>he===0?"Starting point":he<=4?"Expansion":he<=8?"Peak funding":"Rollover";function X1(){Tt(),Vl.disconnect()}function Tt(){clearInterval(Dt),Dt=0,document.querySelector("#run-cycle")&&Xs()}function Xs(){const t=v("#run-cycle");t.innerHTML=w(Dt?"Pause":"Play",15),t.setAttribute("aria-label",Dt?"Pause cycle":"Play cycle"),t.title=Dt?"Pause cycle":"Play cycle"}function K1(){if(Dt)return Tt();he===12&&(he=0),Dt=window.setInterval(()=>{he++,br(),he===12&&Tt()},950),Xs(),br()}document.addEventListener("click",t=>{Dt&&t.target.closest("[data-theorem-id],#about")&&Tt()});document.addEventListener("visibilitychange",()=>{document.hidden&&Tt()});function Kl(){const t=document.getElementById("timeline");t&&Q1(t,Ta(),he)}function Z1(){v("#main").innerHTML=`<div class="page wrap cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Business cycles ${at("cycle")}</div>
    <div class="cycle-title"><div class="pair">${[tt[2],tt[3]].map(e=>`<img class="portrait" src="${e.portrait}" alt="">`).join("")}</div>
      <div><h1>Austrian Business Cycle Theory</h1><p>Ludwig von Mises &amp; F. A. Hayek <span>·</span> An illustrative model of credit and investment</p></div>
    </div>
    <div class="experiment">
      <section class="panel path">
        <div class="panel-top"><h2>From boom to bust</h2><button class="reset" id="cycle-data">${w("Table2",16)}Data table</button></div>
        <div class="measures">
          <div><span class="swatch"></span>Loan rate <b id="rate"></b></div>
          <div><span class="swatch saving"></span>Saving-based rate <b id="natural"></b></div>
        </div>
        <div class="timeline-wrap"><div id="timeline"></div>
        <div class="measures lower">
          <div><span class="swatch"></span>Active projects <b id="live"></b></div>
          <div><span class="swatch saving"></span>Saving capacity <b id="backed"></b></div>
        </div>
        </div><div class="timebar">
          <button class="play" id="run-cycle"></button>
          <label for="quarter" id="q-label"></label>
          <input type="range" id="quarter" min="0" max="12" step="1" aria-label="Quarter">
          <div class="stepper">
            <button id="q-prev" aria-label="Previous quarter">${w("Minus",16)}</button>
            <button id="q-next" aria-label="Next quarter">${w("Plus",16)}</button>
          </div>
        </div>
      </section>
      <section class="panel levers">
        <div class="panel-top"><h2>Funding assumptions</h2><button id="cycle-reset" class="reset">${w("RotateCcw",15)}Reset</button></div>
        <div class="presets">${Vs.map(({label:e},n)=>`<button data-preset="${n}">${e}</button>`).join("")}</div>
        <p>Four projects have funding at the start. Compare temporary bank credit with loans backed by real saving.</p>
        <div class="levers-body">${i0.map(([e,n],a)=>`<div class="lever">
           <label for="lever-${a}">${e}<output id="out-${a}" for="lever-${a}"></output></label>
           <input type="range" id="lever-${a}" min="0" max="8" step="1" aria-describedby="hint-${a}"/>
           <p id="hint-${a}">${n}</p>
         </div>`).join("")}</div>
        <div class="outcome" id="outcome" aria-live="polite"></div>
      </section>
    </div>
    <section class="panel projects">
      <div class="panel-top"><h2 id="portfolio-title"></h2><button data-theorem-id="Cycle.marginal_project">${w("CodeXml",17)} Project rule</button></div>
      <p>Each tile shows a project’s annual yield. Only yields strictly above the loan rate qualify.</p>
      <div id="ladder"></div>
      <div class="ladder-key" id="ladder-key"></div>
      <p class="story" id="story"></p>
    </section>
    <section class="cycle-proof">
      <div class="panel-top"><h2>Why the projects fail or survive</h2>${Ct}</div>
      <div id="cycle-steps"></div>
    </section>
    <details class="panel premises"><summary>Model assumptions and limits</summary>
      <p>There are twelve long projects, one per yield from 1% to 12%. Each project needs one equal loan, renewed every quarter. Rates are comparable annual quotes. Firms rank projects by yield and act as if the current quote will persist. A loan at a project’s own yield gives zero margin, so the firm passes.</p>
      <p>Four lots of real saving are available initially. At each date the bank posts the lowest nonnegative whole percentage rate at which enough loans are available for the projects that qualify. With F lots the quote is max(0, 12 − F)%. For the saving-based benchmark, omit temporary credit. This is a stylized rate schedule, not an estimate of a real economy’s natural rate.</p>
      <p>From Q0 to Q4, voluntary saving and temporary credit rise in four steps. The funding mix holds through Q8. Between Q8 and Q12, temporary lending falls to zero and later saving takes its place. The model rounds funding to whole lots. At each rollover the highest yields get priority. Entry stops at Q4. New capacity beyond the original cohort stays idle.</p>
      <p>The shaded gap shows plans that depend on temporary finance. Abandonment is the model’s proxy for realized malinvestment. It assumes no outside refinancing, no conversion of projects to other uses, and no rescue by higher future yields. A bust here means a contraction in this cohort. The model makes no forecast of GDP, employment or total losses.</p>
      <div class="proof-links">${la("eligible_count")} ${la("market_clears")} ${la("boom_endpoint")} ${la("rollover_endpoint")}</div>
    </details>
    <a class="reading-banner" href="#read/cycle-paper">${w("BookOpen",24)}<div><strong>When does cheap credit mislead investors?</strong><span>Read the paper, objections, and sources from Mises, Hayek, and their critics.</span></div>${w("ArrowRight",20)}</a>
  </div>`;const t=v("#timeline");Vl.observe(t),t.onpointerdown=e=>{!e.isPrimary||e.button!==0||(t.setPointerCapture(e.pointerId),Zn(r0(t,e.clientX)))},t.onpointermove=e=>{t.hasPointerCapture(e.pointerId)&&Zn(r0(t,e.clientX))},v("#run-cycle").onclick=K1,v("#quarter").oninput=e=>Zn(e.target.valueAsNumber),v("#q-prev").onclick=()=>Zn(he-1),v("#q-next").onclick=()=>Zn(he+1),v("#cycle-data").onclick=J1,v("#cycle-reset").onclick=()=>s0(0),document.querySelectorAll("[data-preset]").forEach((e,n)=>e.onclick=()=>s0(n)),i0.forEach((e,n)=>v("#lever-"+n).oninput=a=>{Tt(),et[n]=a.target.valueAsNumber,Ji()}),Xs(),Ji()}function s0(t){Tt(),he=t===2?12:6,et.splice(0,3,...Vs[t].values),Ji()}function Zn(t){Tt(),he=Math.min(12,Math.max(0,t)),br()}function Ji(){const[,,t]=et,[e,n,,a,r]=Ta()[4],[,i,,,,s]=Ta()[12];document.querySelectorAll("[data-preset]").forEach((c,h)=>c.setAttribute("aria-pressed",String(Vs[h].values.every((m,f)=>m===et[f])))),et.forEach((c,h)=>{Xl(v("#lever-"+h),c),v("#out-"+h).textContent=String(c)}),v("#outcome").innerHTML=`<strong>${s?xn(s)+" abandoned":"All projects survive"} by Q12</strong>
    <p>${r?`At the peak, ${xn(r)} ${r===1?"relies":"rely"} on temporary funding. ${t?`Later saving covers ${Math.min(r,t)}.`:"No new saving arrives at rollover."}`:"No project relies on temporary funding at the peak."}</p>`;const l=[["The interest rate signal",`The benchmark is ${e}%. The bank quotes ${n}%. ${r?"Firms assume cheap loans will last and commit labor and equipment to long projects.":"Both rates coincide. Temporary credit creates no extra opening here."}`,String.raw`r_* - r = ${e} - ${n} = ${r}`,"rate_wedge"],["Exposure to malinvestment",`${xn(a)} qualify. ${r?`Yields above ${n}% through ${e}% depend on cheap credit. Equal lending backed by saving would support all ${a}.`:"All can be supported by voluntary saving. A low rate alone does not establish a mistake."}`,String.raw`E=\min(${et[0]},${e})=${r}`,"savings_comparison"],["The rollover test",`At Q12 the rate is ${i}%. ${s?`${xn(s)} ${s===1?"fails":"fail"} to qualify as credit expires. The unfinished projects represent malinvestment.`:"No commitment is lost. Remaining funding covers every project already started."}`,String.raw`B=\max(0,${r}-${t})=${s}`,"bust_size"]];v("#cycle-steps").innerHTML=l.map(([c,h,m,f],b)=>`<div class="panel">
    <h3><span class="ordinal">${b+1}</span>${c}</h3><p>${h}</p>
    <div class="formula">${on(m)}</div>${la(f)}</div>`).join(""),br()}function br(){const[t,e,n,a,r,i,s]=Ta()[he];Xl(v("#quarter"),he),v("#q-label").textContent="Q"+he+" · "+V1(),v("#q-prev").disabled=he===0,v("#q-next").disabled=he===12,v("#rate").textContent=e+"%",v("#natural").textContent=t+"%",v("#live").textContent=String(a),v("#backed").textContent=String(n),v("#portfolio-title").textContent="Q"+he+" · Project viability";const l=["Backed by saving","Exposed","Abandoned","Not started"],c=[a-r,r,i,12-s];v("#ladder").innerHTML=Array.from({length:12},(h,m)=>{const f=m<a-r?0:m<a?1:m<s?2:3;return`<div class="status-${f}" aria-label="${12-m}% yield, ${l[f]}" title="${l[f]}">${12-m}%</div>`}).join(""),v("#ladder-key").innerHTML=l.map((h,m)=>`<span><i class="status-${m}"></i>${h} (${c[m]})</span>`).join(""),v("#story").textContent=he===0?"At 8%, only the four projects with yields of 9% through 12% qualify. Press play or drag either chart to trace the cohort.":`${xn(a)} ${a===1?"is":"are"} active. `+(r?`${r===1?"The project in gold needs":"The "+r+" in gold need"} continued cheap finance or more saving to survive. `:"Current saving can support all active projects. ")+(i?`So far ${xn(i)} ${i===1?"has":"have"} lost funding.`:""),Kl()}function J1(){Tt(),Ma("table","Quarterly data",`<p>Temporary credit ${et[0]} · Voluntary saving ${et[1]} · Later saving ${et[2]}</p>
    <div class="data-scroll"><table><thead><tr>${["Q","Benchmark","Rate","Capacity","Active","Exposed","Closed","Starts to date"].map(t=>`<th>${t}</th>`).join("")}</tr></thead><tbody>
    ${Ta().map((t,e)=>`<tr class="${e===he?"current":""}"><td>${e}</td>${t.map((n,a)=>`<td>${n}${a<2?"%":""}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>`)}const Re=String.raw,ep={Marginal:[["If one unit is lost, the household can give up its lowest-ranked use. Its score is the minimum over the uses served.",Re`MU(q)=\min_{1\le i\le q}s_i`],["One more unit adds exactly one score to this set. Only the old minimum and the new score can determine the new minimum.",Re`MU(q+1)=\min(MU(q),s_{q+1})`],["The minimum of two numbers never exceeds the first. It falls strictly when the new score is smaller than the old minimum.",Re`MU(q+1)\le MU(q)`]],Capital:[["The discount factor for one year is positive. For a nonnegative premium it is at most one.",Re`d=\frac{100}{100+r},\quad 0<d\le1`],["Each extra year applies the same factor to a positive amount. The exact value is used before rounding.",Re`PV(t+1)=d\cdot PV(t)`],["For any two dates in increasing order, the later value has extra factors. They are below one for a positive premium and equal to one for a zero premium.",Re`t<u\implies PV(u)\le PV(t)`]],Exchange:[["The first margin compares the buyer’s limit with the price. The second compares that price with the seller’s limit.",Re`G_B=B-p,\quad G_S=p-S`],["Each margin is positive exactly when its first term exceeds the second. Both inequalities must hold.",Re`B-p>0,\quad p-S>0`],["Combining the two tests gives the open interval of acceptable prices. Each implication can be reversed.",Re`G_B>0\ \land\ G_S>0\iff S<p<B`]],Prices:[["At any price p, each shop buys the positive part of the gap between its cutoff and p.",Re`d_i(p)=\max(0,v_i-p)`],["When price rises from p to q each shop cuts its use by the price increase, capped at its old use.",Re`d_i(p)-d_i(q)=\min(q-p,d_i(p))`],["Both reductions are nonnegative. Adding the two local inequalities gives the same ordering for total demand.",Re`p\le q\implies D(q)\le D(p)`]],Ceiling:[["Only price e makes the two schedules equal. Below e demand exceeds supply. Above e supply exceeds demand.",Re`D(p)=S(p)\iff p=e`],["The posted price stays at equilibrium whenever the ceiling permits it. Otherwise it falls to the ceiling.",Re`p=\min(e,c)`],["Since p is at most e, demand is 2e minus p and supply is p. Subtracting gives twice the gap, including zero when the ceiling does not bind.",Re`D(p)-S(p)=2(e-p)`]]},o0=["#262621","#d79b0a","#6e82a1"],es=(t,e,n)=>Math.max(e,Math.min(t,n)),kn=t=>Math.round(t*100)/100;function l0(t,e){const n=a=>{const r=t[a][1];if(a===0)return t[1][1]-r;if(a===t.length-1)return r-t[a-1][1];const i=r-t[a-1][1],s=t[a+1][1]-r;return i*s>0?2*i*s/(i+s):0};return t.map(([a,r],i)=>{if(!i)return`M${a} ${r}`;if(!e)return`L${a} ${r}`;const[s,l]=t[i-1],c=(a-s)/3;return`C${kn(s+c)} ${kn(l+n(i-1)/3)} ${kn(a-c)} ${kn(r-n(i)/3)} ${a} ${r}`}).join(" ")}function Zl(t){return t<420?[43,t-14]:[57,t-21]}function tp(t,e,n){const a=t.getBoundingClientRect(),[r,i]=Zl(a.width),s=es((e-a.left-r)/(i-r),0,1);return Math.round((n.max-n.min)*s)+n.min}function np(t,e,n,a,r){const i=t.clientWidth,s=t.clientHeight;if(!i||!s)return;const[l,c]=Zl(i),h=i<420,m=18,f=s-48,{points:b,labels:g,yTicks:k}=n,T=b.length,S=g.length===1,C=a-e.min,N=n.posted??C,O=k[0],E=k[k.length-1],B=K=>kn(l+(c-l)*K/(T-1)),P=K=>kn(f-(K/(n.scale||1)-O)/(E-O)*(f-m)),M=B(N),R=P(b[N][0]),D=(K,re,be,ke="middle",Ke="")=>`<text x="${K}" y="${re}" text-anchor="${ke}" ${Ke}>${be}</text>`,Y=(K,re,be,ke,Ke="")=>`<path d="M${K} ${re}L${be} ${ke}" ${Ke}/>`,W=(K,re,be,ke)=>`<circle cx="${K}" cy="${re}" r="${be}" ${ke}/>`,j=[],ge=g.map((K,re)=>K+" "+(n.format||String)(b[N][re])).join(", ");if(j.push(`<svg width="100%" height="100%" viewBox="0 0 ${i} ${s}" role="img" aria-label="${e.xLabel} ${N+e.min}. ${ge}">
    <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f6bb0a" stop-opacity=".29"/><stop offset="1" stop-color="#ffca23" stop-opacity=".045"/>
    </linearGradient></defs>`),!S){const K=h?76:94,re=(i+l-c+i-K*g.length)/2;g.forEach((be,ke)=>{const Ke=re+K*ke;j.push(Y(Ke,6,Ke+15,6,`stroke="${o0[ke]}" stroke-width="2.6"`),D(Ke+21,10,be,"start"))})}k.forEach(K=>{const re=P(K*(n.scale||1));j.push(Y(l,re,c,re,K===0?'stroke="#aab5ac"':'stroke="#deddd4" stroke-dasharray="4 4"'),D(l-10,re+4,String(K),"end"))}),j.push(Y(l,m,l,f,'stroke="#b9c3ba"'));const ce=T>11?i<480?4:2:1;for(let K=0;K<T;K+=ce)j.push(D(B(K),f+21,String(K+e.min),"middle",K===C?'class="active-tick"':""));const xe=(m+f)/2,De=h?10:12;j.push(D((l+c)/2,s-3,e.xLabel,"middle",'class="axis-title"'),D(De,xe,e.yLabel,"middle",`class="axis-title" transform="rotate(-90 ${De} ${xe})"`));const Ye=g.map((K,re)=>b.map((be,ke)=>[B(ke),P(be[re])]));S&&(j.push(`<path d="${l0(Ye[0],!0)} L${c} ${f} L${l} ${f}Z" fill="url(#wash)"/>`),j.push(Y(l,R,M,R,'stroke="#aa7b09" stroke-dasharray="4 4" opacity=".65"'))),j.push(Y(M,S?R:m+5,M,f,'stroke="#705300" stroke-width="1.25" stroke-dasharray="4 4"')),N!==C&&j.push(Y(B(C),m+9,B(C),f,'stroke="#a86827" stroke-width="1.4" stroke-dasharray="4 4"'),D(B(C),m+5,"Cap","middle",'style="fill:#985917;font-weight:600"')),r&&N!==n.reference&&j.push(Y(B(n.reference),m,B(n.reference),f,'stroke="#a26828" stroke-width="1.3" stroke-dasharray="4 4"'));for(const[K,re]of Ye.entries()){const be=o0[K];j.push(`<path d="${l0(re,S)}" stroke="${be}" fill="none" stroke-width="${S?3.1:2.6}" stroke-linecap="round" stroke-linejoin="round"/>`),S&&re.forEach(([Vr,Xr],Oa)=>{Oa!==N&&j.push(W(Vr,Xr,h?3.1:4.15,`stroke="${be}" stroke-width="2.1" fill="#fff"`))}),r&&N!==n.reference&&j.push(W(...re[n.reference],5,'stroke="#fff" stroke-width="2" fill="#d59500"'));const[ke,Ke]=re[N];j.push(W(ke,Ke,S?12:9,`fill="${be}" fill-opacity=".16"`),W(ke,Ke,S?7:5.3,`stroke="white" stroke-width="2" fill="${be}"`))}const rt=n.tip(N),Fe=rt.length*7.7+20,Ae=29,Te=Math.min(...Ye.map(K=>K[N][1])),vt=S&&(h||N<3)?Fe*.41:0,$e=es(M-Fe/2+vt,l-4,c-Fe+6),Ve=Te<Ae+18+(S?0:15),X=Ve?Te+16:Te-Ae-18,le=S&&Ve&&c-M>Fe+20,Xe=le?M+17:$e,It=le?Te-Ae/2:X,_t=es(M,$e+8,$e+Fe-8),za=Ve?X:X+Ae;j.push(`<g class="value-tag">
      <rect x="${Xe}" y="${It}" width="${Fe}" height="${Ae}" rx="6"/>
      <path display="${le?"none":"inline"}" d="M${_t-5} ${za}l5 ${Ve?-5:5}l5 ${Ve?5:-5}Z"/>
      ${D(Xe+Fe/2,It+19,rt)}
    </g></svg>`),t.innerHTML=j.join("")}const yr=tt.map(t=>t.defaults.slice());let ht=0,Ft=0,$n=-1,ee=tt[0],Se=yr[0],Nn=ee.view(Se);function ap(){it(),ts.disconnect()}function rp(t){ht=t;const e=tt[t];v("#main").innerHTML=`<div class="page wrap sim-page">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${e.topic}${at(e.id)}</div>
    <div class="tabs" role="group" aria-label="Economists">${tt.map((a,r)=>`<button class="economist" data-select="${r}" aria-pressed="${r===ht}">
        <img src="${a.portrait}" alt="" class="portrait ${a.id}"><span class="tab-text">
        <strong>${a.name}</strong><span>${a.topic}</span></span></button>`).join("")}</div>
    <div class="workspace"></div>
    <a class="more-cycle" href="#simulator/cycle">${w("ChartSpline")} Explore the Austrian business cycle model ${w("ArrowRight")}</a>
  </div>`,Jl();const n=v(".economist[aria-pressed=true]");v(".tabs").scrollLeft=n.offsetLeft-v(".tabs").offsetLeft-12}function Jl(){it(),$n=-1,ee=tt[ht],Se=yr[ht],Nn=ee.view(Se),document.querySelectorAll(".economist").forEach((a,r)=>a.setAttribute("aria-pressed",String(ht===r)));const t=ee.params.map(({name:a,values:r,min:i},s)=>`<label class="parameter">
    <span>${a}</span><div class="field"><select aria-label="${a}" data-param="${s+1}">
    ${r.map((l,c)=>`<option value="${c+i}" ${c+i===Se[s+1]?"selected":""}>${l}</option>`).join("")}
    </select>${w("ChevronDown",16)}</div></label>`).join("");v(".workspace").innerHTML=`<section class="model panel" aria-labelledby="model-title">
    <div class="panel-top"><h2 id="model-title">${ee.title}</h2>
      <button class="reset" data-act="reset" title="Reset model">${w("RotateCcw",15)} Reset</button></div>
    <p class="intro">${ee.intro}</p>
    <div id="chart"></div>
    <div class="controls ${ee.params.length>1?"two":""}">
      <div class="quantity">
        <label for="slider">${ee.slider} <output id="reading" for="slider"></output></label>
        <div class="range-wrap">
          <button data-act="play" class="play"></button>
          <input type="range" min="${ee.min}" max="${ee.max}" step="1" value="${Se[0]}" id="slider">
          <div class="stepper">
            <button data-act="minus" aria-label="Decrease ${ee.slider.toLowerCase()}">${w("Minus",16)}</button>
            <button data-act="plus" aria-label="Increase ${ee.slider.toLowerCase()}">${w("Plus",16)}</button>
          </div>
        </div>
      </div>
      <div class="parameters">${t}</div>
    </div>
    </section>
    <section class="proof panel" aria-labelledby="proof-heading">
      <div class="panel-top"><h2 id="proof-heading">Visual Proof</h2>${Ct}</div>
      <ol class="steps"></ol>
      <div class="conclusion"></div>
      <button class="primary" data-open="proof">${w("CodeXml",20)} View Lean proof ${w("ArrowRight",18)}</button>
    </section>
    <div class="under">
      <button data-open="model">${w("Info",16)}Model assumptions</button>
      <button data-open="table">${w("Table2",16)}Data table</button>
      <button data-open="source">${w("BookOpen",16)}${ee.full} · ${ee.year}</button>
    </div>`,v(".steps").innerHTML=Nn.steps.map(([a],r)=>{const[i,s]=ep[ee.module][r];return`<li><span class="ordinal">${r+1}</span><div class="argument">
      <h3><button data-step="${r}" aria-expanded="false" aria-controls="reason-${r}">${a}${w("ChevronDown",15)}</button></h3>
      <p class="example"></p>
      <div class="reason" id="reason-${r}" hidden><p>${i}</p><div>${on(s)}</div></div>
      </div></li>`}).join(""),nn(),Zs();const e=v("#chart");ts.disconnect(),ts.observe(e);const n=a=>{it(),Se[0]=tp(e,a.clientX,ee),nn()};e.onpointerdown=a=>{!a.isPrimary||a.button!==0||(e.setPointerCapture(a.pointerId),n(a))},e.onpointermove=a=>{e.hasPointerCapture(a.pointerId)&&n(a)},v("#slider").oninput=a=>{it(),Se[0]=a.currentTarget.valueAsNumber,nn()},document.querySelectorAll("[data-param]").forEach(a=>{a.onchange=()=>{it(),Se[Number(a.dataset.param)]=Number(a.value),nn()}})}document.addEventListener("click",t=>{Ft&&t.target.closest("#about")&&it()});const ts=new ResizeObserver(()=>{document.querySelector("#chart")&&Ks()});function Ks(){np(v("#chart"),ee,Nn,Se[0],$n>0&&[0,1,3,4].includes(ht))}function nn(){Nn=ee.view(Se);const[t]=Se,e=v("#slider");e.value=t.toString(),e.style.setProperty("--pos",`${100*(t-ee.min)/(ee.max-ee.min)}%`),v("#reading").textContent=(ht>1?"$":"")+t,v("[data-act=minus]").disabled=t===ee.min,v("[data-act=plus]").disabled=t===ee.max;const n=ht===0&&Se[1]===2;v(".intro").textContent=n?"With equally ranked uses, marginal utility can stay the same as supply grows.":ee.intro,document.querySelectorAll(".example").forEach((a,r)=>{a.textContent=Nn.steps[r][1]}),v(".conclusion").innerHTML=on(Nn.formula),Ks()}function Zs(){const t=v(".play");t.innerHTML=w(Ft?"Pause":"Play",15),t.title=Ft?"Pause simulation":"Play simulation",t.setAttribute("aria-label",t.title)}function it(){Ft&&(clearInterval(Ft),Ft=0,document.querySelector(".play")&&Zs())}function ip(){if(Ft)return it();Se[0]===ee.max&&(Se[0]=ee.min,nn()),Ft=window.setInterval(()=>{Se[0]++,nn(),Se[0]===ee.max&&it()},1100),Zs()}document.addEventListener("visibilitychange",()=>{document.hidden&&it()});document.addEventListener("click",t=>{const e=t.target.closest("button");if(!e)return;const{act:n,select:a,open:r,index:i}=e.dataset;if(a!==void 0&&(location.hash="simulator/"+tt[Number(a)].id),r&&["proof","model","table","source"].includes(r)){it();const s=i===void 0?ht:Number(i);I1(r,tt[s],yr[s])}if(e.dataset.step!==void 0){const s=Number(e.dataset.step);$n=s===$n?-1:s,document.querySelectorAll("[data-step]").forEach((l,c)=>{l.setAttribute("aria-expanded",String(c===$n)),v("#reason-"+c).hidden=c!==$n}),Ks()}n==="play"&&ip(),n==="reset"&&(yr[ht]=ee.defaults.slice(),Jl(),v("[data-act=reset]").focus({preventScroll:!0})),(n==="minus"||n==="plus")&&(it(),Se[0]+=n==="minus"?-1:1,nn())});const ns=Fn.audit,ec={roads:{name:"toll_break_even",title:"How many tolls pay the bill?",result:"At a fixed positive toll, annual toll revenue covers cost precisely when paid crossings reach the cost divided by the toll, rounded up. This calculation leaves demand open.",formula:String.raw`q\ \geq\ \left\lceil C/t\right\rceil`},ip:{name:"contract_counterexample",title:"Can one promise bind a stranger?",result:"A counterexample with two people satisfies the rule that all signatories are bound while leaving a non-signatory free. A general restriction needs an additional premise, for example a statute.",formula:String.raw`(\forall x,\ A(x)\to R(x))\not\Rightarrow\forall x,\ R(x)`},calculation:{name:"bridge_reversal",title:"When does the cheaper design change?",result:"Design A uses two extra beams and saves two hours. If the beam price rises from below the hourly wage to above it, the cheaper design switches from A to B.",formula:String.raw`A-B=2(p_{\rm steel}-w)`}},as=Object.keys(ns);function sp(t){if(!Object.hasOwn(ns,t))return;const e=t.split(".")[0];Ma("proof","Lean proof",`<div class="proof-select">
      <label for="file">Theorem</label><div class="field"><select id="theorem">${as.filter(r=>r.startsWith(e+".")).map(r=>`<option value="${r}" ${r===t?"selected":""}>${r.split(".")[1]}</option>`).join("")}</select>${w("ChevronDown",16)}</div>
      ${Ct}</div><input hidden id="file" value="${e}"/>
      <div id="code-view" data-theorem="${t}"></div>
      <details class="audit"><summary>Verification details</summary>
      <p>${A(Fn.version)}. Trust level 0. No unfinished proofs or custom axioms.</p>
      <p id="deps"></p><p>Source SHA-256</p><code>${Fn.sourceHash}</code></details>`);const n=v("#theorem"),a=()=>{v("#code-view").dataset.theorem=n.value,v("#deps").textContent="Standard foundations used by this theorem — "+(ns[n.value].join(", ")||"none"),Ki()};n.onchange=a,a()}function op(t){const e=ec[t];return e?`<aside class="capsule"><div>${Ct}</div><h3>${e.title}</h3>
    <p>${e.result}</p><div class="formula">${on(e.formula)}</div>
    <button class="action" data-theorem-id="Institutions.${e.name}">${w("CodeXml")}Inspect the proof</button></aside>`:""}function lp(){const t=[{title:"The Economic Calculation Problem",module:"Calculation",url:"#simulator/ecp",summary:"How marginal bids support an allocation, and why identical physical reports can hide different opportunity costs."},{title:"Prices and local feedback",module:"Feedback",url:"#simulator/ecp",summary:"When a board converges on the best split, what a firm can infer from a quote, and when private bids omit a benefit."},{title:"Austrian Business Cycle Theory",module:"Cycle",url:"#simulator/cycle",summary:"Rate compression, commitments beyond sustainable funding, and the conditions for abandonment at rollover."},{title:"Who pays for the road?",module:"Roads",url:"#simulator/road-funding",summary:"How a refund changes the risk of pledging, when one household can tip a repair into funding and when it can ride for free."},{title:"Rental homes and openings",module:"Housing",url:"#simulator/rental-access",summary:"When can rental stock grow while fewer homes become available to new tenants?"},{title:"Choice under uncertainty",module:"Ambiguity",url:"#simulator/uncertain-choice",summary:"When do decision rules disagree, and how much is perfect information worth?"},{title:"Dividing a balance sheet",module:"Division",url:"#simulator/exit-ledger",summary:"Which payment achieves equal net wealth per person, and when is it affordable?"},{title:"Incentives, funding and welfare",module:"Debate",url:"#critiques",summary:"Compare incentives to undercut, test three funding promises and see why ordinal preferences cannot determine a sum of utilities."},{title:"Incentives and identification",module:"Reasoning",url:"#studies/R58",summary:"What an observed outcome can identify, how an incentive can reward a hidden loss and when a voluntary project can cover its costs."},{title:"Money and capital",module:"Money",url:"#studies/R10",summary:"How a loan changes a balance sheet, what redemption requires and why the same technologies can change rank twice."},{title:"Markets and labor",module:"Markets",url:"#studies/R170",summary:"How market power, freight, information and bargaining change comparisons of feasible choices."},{title:"Rights, authority and risk",module:"Liberties",url:"#studies/R6",summary:"Examples about remedies, vetoes, voting and enforcement. The choice of rights and duties is a separate argument."},...ds.map(e=>({title:Ln[e.id].title,module:e.module,url:"#simulator/"+e.id,summary:Ln[e.id].method,prefix:e.prefix})),...tt.map(e=>({title:e.title,module:e.module,url:"#simulator/"+e.id,summary:e.claim})),...Object.entries(ec).map(([e,n])=>({title:n.title,module:"Institutions",url:"#read/"+e,summary:n.result,proof:n.name}))];v("#main").innerHTML=E0("Lean proofs",`${as.length} theorems checked in Lean 4. Each result depends on the assumptions in its model.`)+`<div class="wrap page proof-list">
    <details class="methods"><summary>What does verification mean?</summary>
       <p>Lean checks each proof against its statement. The build rejects warnings, unfinished proofs and dependencies beyond Lean’s standard foundations. The charts use values computed in Lean. Browser rendering and written interpretations are separate from this check.</p>
       <p>The historical claims, ethical premises and economic assumptions are open to debate. Select a theorem to see the definitions, hypotheses, proof, and audit details.</p></details>
    ${t.map(e=>{const n=as.filter(a=>{const[r,i]=a.split(".");return"prefix"in e?a.startsWith(e.prefix):e.module==="Institutions"&&"proof"in e?i===e.proof||e.proof==="bridge_reversal"&&i==="bridge_comparison":r===e.module||e.module==="Marginal"&&r==="Examples"});return`<article class="panel proof-row"><div><h2>${e.title}</h2><p>${e.summary}</p><a class="read-link" href="${e.url}">${e.url.startsWith("#studies/")?"Open study":e.module==="Institutions"?"Read the argument":e.module==="Debate"?"Explore critiques":"Open simulator"} ${w("ArrowRight",15)}</a></div>
       <div class="lemmas">${n.map(a=>`<button data-theorem-id="${a}">${w("CodeXml",16)}${a.split(".")[1]}${w("ArrowUpRight",14)}</button>`).join("")}</div></article>`}).join("")}</div>`}const Jn=2e3,tc={dateStyle:"medium",timeStyle:"short"},cp=new Intl.DateTimeFormat("en",tc),dp=new Intl.DateTimeFormat("cs",tc),Ja=new Map,er=new Set;function up(){return`<section id="comments" aria-labelledby="comments-title">
    <h2 id="comments-title">Comments <span id="comment-count">0</span></h2>
    <form id="comment-form">
      <label for="comment-body">Join the discussion</label>
      <div id="comment-notice">Anyone can read and copy your comment and public key on Nostr. You’ll need a Nostr browser extension (NIP-07) to sign when you post.</div>
      <textarea id="comment-body" rows="3" required aria-describedby="comment-notice comment-length" placeholder="Share a question or argument…" dir="auto"></textarea>
      <div class="comment-actions">
        <span id="comment-length">0 / 2,000</span>
        <button id="comment-submit" class="action" disabled type="submit">${w("MessageSquare",16)}Post comment</button>
      </div>
      <div id="comment-status" role="status" aria-live="polite"></div>
    </form>
    <div id="comment-empty">No comments yet.</div>
    <ol id="comment-list" aria-label="Comments, newest first"></ol>
  </section>`}function nc(t){const e=document.getElementById("comments");return e?.dataset.slug===t?e:null}function hp(t){const e=document.createElement("li");e.dataset.eventId=t.id,e.innerHTML=`<div class="comment-meta">
    <details>
      <summary class="comment-author"></summary>
      <div class="author-card">
        <button type="button" class="copy-npub">${w("Copy",14)}Copy npub</button>
        <code class="author-npub"></code>
        <button type="button" class="copy-hex">${w("Copy",14)}Copy hex key</button>
        <code class="author-hex"></code>
        <div class="copy-status" role="status"></div>
      </div>
    </details>
    <time></time>
  </div>
  <div class="comment-text" dir="auto"></div>`;const n=An(t.pubkey);e.querySelector(".comment-author").textContent=n.slice(0,12)+"…"+n.slice(-7);const a=e.querySelector(".comment-text");a.dataset.written=Jc(t.content),a.textContent=t.content;const r=e.querySelector("time"),i=new Date(t.created_at*1e3);Number.isFinite(i.getTime())?(r.dateTime=i.toISOString(),r.dataset.cs=dp.format(i),r.textContent=cp.format(i)):r.textContent="Date unavailable";const s=e.querySelector(".copy-status");for(const[l,c]of[["npub",n],["hex",t.pubkey]])e.querySelector(".author-"+l).textContent=c,e.querySelector(".copy-"+l).onclick=async()=>{try{await navigator.clipboard.writeText(c),s.textContent=l==="npub"?"Npub copied.":"Hex key copied."}catch{s.textContent="Select the full key above to copy it manually."}};return e}function wr(t){const e=nc(t);if(!e)return;const n=Nc(t),a=e.querySelector("#comment-list");e.querySelector("#comment-count").textContent=String(n.length),e.querySelector("#comment-empty").hidden=n.length>0;const r=new Map(Array.from(a.querySelectorAll("li"),l=>[l.dataset.eventId,l])),i=new Set(n.map(l=>l.id));for(const[l,c]of r)(!l||!i.has(l))&&c.remove();let s=a.firstElementChild;for(const l of n){const c=r.get(l.id)??hp(l);c!==s&&a.insertBefore(c,s),s=c.nextElementSibling}}function pp(t){const e=document.getElementById("comments");if(!e)return;const n=gs(t)?.event,a=n?Tc(n,"d")?.startsWith("cs:")?"cs":"en":bs();e.dataset.slug=t;const r=e.querySelector("#comment-form"),i=r.querySelector("textarea"),s=r.querySelector("button"),l=r.querySelector("#comment-length"),c=r.querySelector("#comment-status"),h=()=>{const m=Array.from(i.value).length,f=er.has(t);i.readOnly=f,i.setAttribute("aria-invalid",String(m>Jn)),s.disabled=f||!i.value.trim()||m>Jn,l.textContent=m.toLocaleString("en")+" / 2,000",c.dataset.state=f?"pending":m>Jn?"error":"",c.textContent=f?"Waiting for your signature and relay confirmation…":m>Jn?"Shorten your comment to 2,000 characters.":""};i.value=Ja.get(t)??"",i.oninput=()=>{i.value?Ja.set(t,i.value):Ja.delete(t),h()},r.onsubmit=async m=>{m.preventDefault();const f=i.value.trim();if(!f||er.has(t)||Array.from(i.value).length>Jn)return;er.add(t),h();let b="";try{await Cc(t,f,a,n),Ja.delete(t)}catch(S){b=S instanceof Error&&S.message?S.message:"Could not post. Check your Nostr extension and connection."}finally{er.delete(t)}const g=nc(t);if(!g)return;const k=g.querySelector("textarea");b||(k.value=""),k.dispatchEvent(new Event("input"));const T=g.querySelector("#comment-status");T.dataset.state=b?"error":"success",T.textContent=b||"Comment published on Nostr.",b||wr(t)},h(),wr(t)}function mp(t,e,n){const a=new Map(Object.entries(t.challenges??{}));if(e)for(const[r,i]of e.next){const s="question-"+r;a.has(s)||a.set(s,i)}else if(!a.size){for(const r of t.notes??[])a.set("question-"+r,void 0);if(!Ec.includes(t.id))for(const r of n)!r.article&&r.readings.includes(t.id)&&a.set("question-"+r.id,void 0)}return a.delete(t.id),a}function fp(t,e,n,a){const r=new Set(t);for(let i=t.length-2;i>=0;--i){const s=n(t[i]);if(!s)continue;const l=[];for(const[c,h]of a(s)){if(r.has(c))continue;const m=n(c);m&&l.push({label:h??m.title,url:He(c,He(s.id,e))})}if(l.length)return{source:s,options:l}}}const vp=new Map(Object.keys(C0).map(t=>[nd(t),t])),ir=w("ArrowRight",17),wi=w("ArrowLeft",15),ac=(t,e)=>`<a href="${t}"><span translate="no">${A(e)}</span>${ir}</a>`,c0=(t,e)=>ac(He(t),e),xi=t=>mp(t,Ar.get(t.id)?.shelf==="question"?Ue(t.id.slice(9)):void 0,Ia);function gp(t,e){if(t.challenges&&Object.hasOwn(t.challenges,e))return t.challenges[e];if(Ar.get(t.id)?.shelf==="question")return Ue(t.id.slice(9))?.next.find(([n])=>"question-"+n===e)?.[1]}function bp(t,e){const n=t.slice(0,-1).map(Pe).filter(l=>!!l),a=n.at(-1),r=a&&gp(a,e.id),i=n.length<2?"":`<details class="debate-history" data-no-definitions>
    <summary><span>Your path</span> · ${n.length} ${w("ChevronDown",14)}</summary>
    <ol>${n.map(l=>`<li><a href="${He(l.id)}" translate="no">${A(l.title)}</a></li>`).join("")}</ol>
  </details>`,s=r&&r!==e.title?`<div class="selected-objection" data-no-definitions>
    <span>Selected objection</span><em translate="no">${A(r)}</em></div>`:"";return{history:i,objection:s,previous:a}}function yp(t){const e=Mc(location.hash),n=e[0],a=Ic(n),r=n===t.id,i=a?.steps.indexOf(n)??-1,s=a?.steps[i+1],l=n===Rc,{history:c,objection:h,previous:m}=bp(e,t),f=M0(t.id),b=Ar.get(t.id),g=I0.has(t.id),k=t.id.slice(t.id.indexOf("-")+1),T=ed.get(t.id),S=g&&t.id.startsWith("work-")&&ps.get(k),C=b?.shelf==="question"?Ue(k):void 0,N=a?`<span>Premise</span> ${i+1} / ${a.steps.length}`:"<span>Conclusions</span>",O=n?`<a href="${a?.href??"#debate"}">${wi} ${a?.title??"All paths"}</a>${r?"":`<span aria-hidden="true">/</span><a href="${He(n)}">${N}</a>`}`:`<a class="up-link" href="${f?"#definitions":"#library"}">${wi} ${f?"All definitions":"Library"}</a>`,E=r?N:f?"Definition":T?`<span translate="no">${A(Sr(T.id))} · ${A(T.locator)}</span>`:S?`<span translate="no">${A(S.author)} · ${A(S.year)}</span>`:g?"":`<span>${t.topic}</span>`,B=`${E}${E?" <b>·</b> ":""}<span>${td(t)} min read</span>`,P=new Map,M=new Map;function R(X,le){const Xe=Pe(X);if(!Xe||X===t.id)return;const It=e.includes(X)?M:P;It.has(X)||It.set(X,le??Xe.title)}for(const[X,le]of xi(t))R(X,le);const D=!!t.challenges&&P.size+M.size>0;if(t.challenges&&!D&&!C)for(const[X,le]of xi({...t,challenges:void 0}))R(X,le);if(t.id.startsWith("reference-")||b?.shelf==="evidence")for(const[X]of $r.get(k)??[])R("study-"+X.toLowerCase());const Y=vp.get(t.id);if(Y)for(const[X,,,,,,,le]of _a)Y===le&&R("study-"+X.toLowerCase());if(T&&R("study-"+k),b?.shelf==="study"&&R("book-"+k),S){const X=zn(S);X&&R("work-"+X.id)}t.id.startsWith("claim-")&&R("debate-"+k),b?.shelf==="debate"&&R("claim-"+k);const W=Array.from(P,([X,le])=>c0(X,le)),j=n&&!W.length?fp(e,location.hash,Pe,xi):void 0,ge=j?`<a class="branch-parent" href="${He(j.source.id)}" translate="no">${A(j.source.title)}</a>`:"";if(j)for(const{url:X,label:le}of j.options)W.push(ac(X,le));const ce=M.size?`<details class="revisit" ${W.length?"":"open"}>
    <summary>Revisit an earlier question</summary>
    ${Array.from(M,([X,le])=>c0(X,le)).join("")}
  </details>`:"",xe=D?W.length:4,De=W.length>xe?`<details><summary data-cs="Další otázky">More questions</summary>${W.slice(xe).join("")}</details>`:"",Ye=s?He(s):a?_c(a):"#debate",rt=s?"Next premise":a?.nextLabel??"All paths",Fe=m?.id!==n?"Back one step":l?"Back to the conclusion":"Return to this premise",Ae=n?`<div class="next-step">
    ${m?`<a class="return-step" href="${He(m.id)}">${wi} ${Fe}</a>`:""}
    <a class="advance" href="${Ye}">${rt} ${ir}</a>
  </div>`:"",Te=j?"Other branches of an earlier question":r?"Which point do you dispute?":n&&(C||D)?"Which question would you like to explore?":"Follow the argument",vt=W.length||n?`<section id="follow" class="fork" data-no-definitions>
    ${W.length||ce?`<h2>${Te}</h2>${ge}<div class="fork-options">${W.slice(0,xe).join("")}${De}${ce}</div>`:""}
    ${n?`<button class="other-objection" type="button" aria-haspopup="dialog">${w("Search",15)} Find a different objection</button>`:""}
    ${Ae}</section>`:"",$e=t.related.map(X=>Pe(X)??ys.find(le=>le.id===X)).filter(X=>X&&!e.includes(X.id)&&X.id!==t.id&&!P.has(X.id)).map(X=>`<a href="${sr(X)}">${A(X.title)} ${ir}</a>`).join(""),Ve=T?`<a class="reading-link" href="#books/${T.id}">Book index ${w("ArrowUpRight",15)}</a>`:S?`<a class="reading-link" href="#collection/${S.id}">Reading guide ${w("ArrowUpRight",15)}</a>`:g&&t.id.startsWith("guide-")?`<a class="reading-link" href="#debate/${k}">Guided debates ${ir}</a>`:C?`<a class="reading-link" href="#map/${C.id}">View on the map ${w("Network",16)}</a>`:"";return{trail:O,byline:B,choiceTitle:Te,branch:vt,related:$e,detail:Ve,proof:Y,root:n,history:c,objection:h}}const Js=()=>document.documentElement.lang==="cs"?"cs":"en",rc=w("ArrowRight",16);let tr="",ea="";function ic(t){return`<a class="term-item" href="${H0(t.id)}" translate="no"><span>${A(t[Js()][0])}</span>${rc}</a>`}function wp(){const t=Js();v("#main").innerHTML=`<div class="wrap dictionary">
   <div class="dictionary-title"><div><a href="#library" class="up-link">${w("ArrowLeft",15)} All texts</a>
    <h1>Definitions</h1></div><div class="term-seal" aria-hidden="true">${dn("praxeology")}</div></div>
   <div class="term-controls">
    <label>${w("Search",19)}<input type="search" id="query" placeholder="Find a term in English or Czech…" aria-label="Find a term" autocomplete="off"><kbd>/</kbd></label>
    <select aria-label="Subject" id="term-subject"><option value="">All subjects</option>${x0.map(s=>`<option value="${s}">${s}</option>`).join("")}</select>
   </div>
   <div class="term-index"><nav id="alphabet" aria-label="Alphabet"></nav><span id="term-count" role="status" translate="no"></span></div>
   <div id="term-list"></div>
  </div>`;const e=v("#query"),n=v("#term-subject");n.value=ea,e.value=tr;const a=new Intl.Collator(t),r=wa.map(s=>({d:s,title:fe(hd(s).join(" ")),text:fe(s.en[1]+" "+s.cs[1])})).sort((s,l)=>a.compare(s.d[t][0],l.d[t][0]));function i(){const s=fe(tr).split(" ").filter(Boolean),l=new Map;let c=0;const h=r.filter(({d:g})=>!ea||g.topic===ea),m=h.filter(({title:g})=>s.every(k=>g.includes(k))),f=m.length?m:h.filter(({text:g})=>s.every(k=>g.includes(k)));for(const{d:g}of f){const k=g[t][0][0].toLocaleUpperCase(t);l.has(k)||l.set(k,[]),l.get(k).push(g),c++}v("#term-count").textContent=c+" / "+wa.length,v("#alphabet").innerHTML=[...l.keys()].map((g,k)=>`<button data-index="${k}" translate="no">${A(g)}</button>`).join(""),v("#term-list").innerHTML=[...l].map(([g,k],T)=>`<section id="initial-${T}"><h2 translate="no">${A(g)}</h2><div>${k.map(ic).join("")}</div></section>`).join("")||'<div class="empty"><p>No matching terms.</p><button id="term-reset">Clear filters</button></div>';const b=document.getElementById("term-reset");b&&(b.onclick=()=>{ea=tr=n.value=e.value="",i(),e.focus()})}v("#alphabet").onclick=s=>{const l=s.target.closest("button");if(!l)return;const c=v("#initial-"+l.dataset.index);c.scrollIntoView({block:"start"}),c.querySelector("a")?.focus({preventScroll:!0})},e.oninput=()=>{tr=e.value,i()},e.onkeydown=s=>{s.key==="Enter"&&document.querySelector("#term-list a")?.click()},n.onchange=()=>{ea=n.value,i()},i()}function xp(t){const e=[],a=Ue(t.note).readings.map(Pe).filter(r=>!!r);for(const r of new Set([...a,...ws])){const s=[r.answer,...r.sections.flatMap(l=>l.paragraphs)].find(l=>l.length<=540&&F0(l).some(c=>c.term===t));if(s&&(e.push({a:r,passage:s,section:r.sections.findIndex(l=>l.paragraphs.includes(s))}),e.length===3))break}return e}function kp(t){const e=Js(),n=new Set([...F0(t[e][1]).map(i=>i.term),...wa.filter(i=>i.note===t.note)]);n.delete(t);const a=xp(t),r=a.map(({a:i,passage:s,section:l})=>{const c=He(i.id);return`<section><a href="${l>=0&&!c.includes("/from-")?c+"/part-"+l:c}"><span>${A(i.title)}</span>${rc}</a><p>${A(s.replace(/\s*\[[\d, ]+\]/g,""))}</p></section>`}).join("");return`${a.length?'<section class="term-uses"><h2>In the articles</h2>'+r+"</section>":""}
    ${n.size?'<section class="next"><h2>Related definitions</h2>'+[...n].slice(0,4).map(ic).join("")+"</section>":""}`}function jr(){wp()}window.addEventListener("praxeum-language",()=>{document.querySelector(".dictionary")&&jr()});window.addEventListener("praxeum-definitions",()=>{if(!document.querySelector(".dictionary"))return;const t=document.activeElement?.id==="query";jr(),t&&document.getElementById("query")?.focus({preventScroll:!0})});const Hn=t=>t.replace(/\/$/,""),xr=new Map;for(const[t,e]of Un)xr.set(Hn(e.url),t);for(const t of sn)xr.set(Hn(t.url),t.id),t.alternate&&xr.set(Hn(t.alternate.url),t.id);const $p=new Map(ot.map(t=>[Hn(t.url),t.id]));function Sp(t,e){const n=Hn(t.url),a=xr.get(n),r=$p.get(n),i=a&&(Pe("work-"+a)?"work-"+a:"debate-"+Un.get(a)?.id),s=r&&"evidence-"+r;return(!i||i===e)&&(!s||s===e)?"":`<div class="source-companions">
    ${s&&s!==e?`<a href="${He(s)}">${w("ChartSpline",15)} View evidence record</a>`:""}
    ${i&&i!==e?`<a href="${He(i)}">${w("BookOpen",15)} Reading guide</a>`:""}
  </div>`}function sc(t){return`<div class="citation"><span>${A(t.author)} · ${A(t.year)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${A(t.url).replaceAll('"',"&quot;")}">${A(t.title)} ${w("ExternalLink",15)}</a><p>${A(t.note)}</p></div>`}function ca(t,e,n=""){return`<a href="#${t}" data-anchor="${t}" ${n}>${e}</a>`}function d0(t){return A(t).replace(/\[(\d+(?:,\s*\d+)*)\]/g,(e,n)=>`<sup>${n.split(",").map(a=>ca("cite-"+a.trim(),"["+a.trim()+"]")).join(" ")}</sup>`)}function Ap(t){const e=Ar.get(t.id),n=N=>e?.shelf==="study"&&t.sources.some(O=>O.title===N)?'translate="no" data-no-definitions':f,a=ds.find(N=>N.article===t.id),r=yp(t),i=M0(t.id),s=bs(),l=s==="en"?"cs":"en",c=i?Zt.get(i.id)?.[i.only??s]:gs(t.id)?.event,h=new Date((c?.created_at??0)*1e3),m=c?`<details class="nostr-signature"><summary>${w("ShieldCheck",15)}Signed on Nostr · ${An(c.pubkey).slice(0,12)}…${An(c.pubkey).slice(-5)} · <time data-cs="${h.toLocaleDateString("cs")}">${h.toLocaleDateString("en")}</time></summary><p>Author public key</p><code>${An(c.pubkey)}</code><p>Nostr address</p><a href="nostr:${ho(c)}">${ho(c)}</a><p>Event ID</p><code>${c.id}</code></details>`:"",f=i?'translate="no"':id(t.id)?'data-written="cs"':Tr(t.title+" "+t.answer),b=t.sources,g=ya.get(t.id),k=g&&ks[t.id],T=I0.has(t.id)&&t.id.startsWith("claim-")?t.id.slice(6):void 0,S=e?.proof??r.proof,C=i?{Law:"courts",Ethics:"ownership",Philosophy:"praxeology",Economics:"calculation"}[i.topic]:e?.cover??t.id;v("#main").innerHTML=`<div class="page wrap reader${i?" term-page":""}${r.root?" discussing":""}">
    <div class="crumb">${r.trail} ${at(t.id)}</div>
    <div class="reader-layout">
    <article>
      ${r.history}
      <div class="byline">${r.byline}</div>
      ${r.objection}
      <h1 ${f} ${i?"data-no-definitions":""}>${A(t.title)}</h1>
      ${i&&!i.only?`<div class="translation-line" translate="no"><b>${l==="en"?"EN":"CZ"}</b> ${A(i[l][0])}</div>`:""}
      ${m}
      <p class="lead${i?" term-meaning":""}" ${f}>${i?A(t.answer):d0(t.answer)}</p>
      ${r.root?`<a class="skip-argument" data-anchor="follow" href="#follow">${r.choiceTitle} ${w("ChevronDown",16)}</a>`:""}
      ${_0.has(t.id)?`<a class="reading-link" href="${He("claim-"+t.id)}">The strongest case ${w("ArrowRight",16)}</a>`:""}
      ${a?`<a class="action" href="#simulator/${a.id}">Test the argument in a model →</a>`:""}
      ${["roads","public-goods","assurance-contracts"].includes(t.id)?'<a class="action" href="#simulator/road-funding">Try the road funding simulator →</a>':""}
      ${["rent-control","housing-supply","czech-housing","private-zoning"].includes(t.id)?'<a class="action" href="#simulator/rental-access">Test rental availability →</a>':""}
      ${["robust-choice","science-funding"].includes(t.id)?'<a class="action" href="#simulator/uncertain-choice">Compare decision rules →</a>':""}
      ${["orderly-exit","dividing-assets"].includes(t.id)?'<a class="action" href="#simulator/exit-ledger">Divide assets and debt →</a>':""}
      ${t.id==="cycle-paper"?'<a class="action" href="#simulator/cycle">Run the business cycle model →</a>':""}
      ${["calculation-debate","calculation","cybersyn","walmart"].includes(t.id)?'<a class="action" href="#simulator/ecp">Run the calculation experiment →</a>':""}
      ${t.sections.map((N,O)=>`<section id="part-${O}" ${N.heading===g?.section||g&&N.heading===qn(g.section)?'data-review-start tabindex="-1"':k?.heading.includes(N.heading)?'data-evidence-start tabindex="-1"':""}><h2 ${n(N.heading)}>${A(N.heading)}</h2>${N.paragraphs.map(E=>`<p ${f}>${d0(E)}</p>`).join("")}</section>`).join("")}
      ${r.branch}
      ${t.brain?`<a class="reading-link" href="#note/article-${t.id}">${A(t.brain.title)} ${w("Network",16)}</a>`:""}
      ${i?kp(i):""}
      ${g?`<section class="next"><h2>Counterarguments</h2><a href="${He("debate-"+t.id)}">${A(Pe("debate-"+t.id)?.title??g.title)} ${w("ArrowRight",16)}</a></section>`:""}
      ${op(t.id)}
      ${e||r.detail||T||S?`<div class="reading-actions">
        ${e?`<a class="reading-link" href="${e.href}">${w("ArrowUpRight",16)} ${{question:"Open question",study:"Open study",evidence:"View evidence record",debate:"See the debate guide"}[e.shelf]}</a>`:""}
        ${T?`<a class="reading-link" href="#claims/${T}">See the debate guide ${w("ArrowUpRight",16)}</a>`:""}
        ${r.detail}
        ${S&&!c?`<button class="reading-link" data-theorem-id="${A(S)}">${w("ShieldCheck",16)} View Lean proof</button>`:""}
      </div>`:""}
      ${b.length?`<section id="bibliography"><h2>Sources &amp; notes</h2><ol class="bibliography">${b.map((N,O)=>`<li id="cite-${O+1}">${sc(N)}${Sp(N,t.id)}<button class="return-link" hidden>${w("ArrowLeft",14)}Return to passage</button></li>`).join("")}</ol></section>`:""}
      ${r.related?`<section class="next"><h2>Related reading</h2>${r.related}</section>`:""}
      ${up()}
    </article>
    <aside class="contents"><div class="cover">${dn(C)}</div>
      <details class="reading-terms" hidden><summary>${w("BookOpen",16)} <span>Terms in this article</span><small translate="no"></small></summary><div translate="no"></div></details>
      <h3>On this page</h3>
      ${t.sections.map((N,O)=>ca("part-"+O,A(N.heading),n(N.heading))).join("")}
      ${r.branch?ca("follow",r.choiceTitle):""}
      ${b.length?ca("bibliography","Sources & notes"):""}
      ${ca("comments","Public comments")}
      <span data-nostr-status></span>
      <button data-up>${w("ArrowUp",15)} Back to top</button></aside>
    </div></div>`,r.root&&(v(".other-objection").onclick=()=>k0()),pp(t.id)}function oc(){const t=new Map;function e(a,r){const i=Hn(a.url);t.has(i)||t.set(i,{s:a,entries:[]}),t.get(i).entries.push(r)}for(const a of ws)for(const r of a.sources)e(r,a.id);for(const a of tt)e({title:a.book,author:a.full,note:a.chapter,year:String(a.year),url:a.url},a.id);for(const a of ot)e({...a,note:a.locator},"archive/"+a.id);for(const a of sn)e({author:a.author,year:a.year,title:a.title,url:a.url,note:a.publisher},"collection/"+a.id),a.alternate&&e({author:a.author,year:a.year,title:a.alternate.title,url:a.alternate.url,note:a.alternate.publisher},"collection/"+a.id);for(const[a,r]of $r){const i=vs(a);for(const[s]of r)e({...i,note:i.locator},"studies/"+s)}v("#main").innerHTML=E0("Sources",`Browse ${t.size} linked sources, from original texts to empirical research and competing views.`)+`<div class="wrap page sources">
    ${ad("Search by author, title, or subject")}
    <div class="sources-list"></div>${T1()}</div>`;const n=a=>{const r=$0(a),i=[...t.values()].filter(({s,entries:l})=>{const c=fe([s.author,s.title,s.note,s.year,...l].join(" "));return r.every(h=>c.includes(h))}).sort((s,l)=>{const c=h=>r.filter(m=>fe(h.author+" "+h.title).includes(m)).length;return c(l.s)-c(s.s)||s.s.author.localeCompare(l.s.author)});v(".sources-list").innerHTML=i.map(({s,entries:l})=>`<div class="source-row">${sc(s)}
      <div>${ys.filter(c=>l.includes(c.id)).map(c=>`<a class="read-link" href="${sr(c)}">${A(c.title)} ${w("ArrowRight",15)}</a>`).join("")}${ot.filter(c=>l.includes("archive/"+c.id)).map(c=>`<a class="read-link" href="#archive/${c.id}">View evidence record ${w("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("collection/")).map(c=>`<a class="read-link" href="#${c}">Reading guide · ${A(ps.get(c.slice(11)).title)} ${w("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("studies/")).map(c=>`<a class="read-link" href="#${c}">${A(ms.get(c.slice(8))[1])} ${w("ArrowRight",15)}</a>`).join("")}</div></div>`).join("")||'<p class="empty">No sources found. Try an author’s surname.</p>'};rd("",n),n("")}const Tp=`<label class="studio-filter">
  <span class="studio-sr" data-cs="Filtrovat podle názvu nebo identifikátoru">Filter by title or slug</span>
  <input id="editor-filter" type="search" autocomplete="off" aria-controls="editor-pick">
  <span class="studio-sr" id="editor-results" role="status"></span>
</label>`;function rs(){const t=v("#editor-filter").value.trim();return fe(/\.md$/i.test(t)?t.split("/").pop().slice(0,-3):t)}const Cp=()=>rs().split(" ").filter(Boolean);function Np(t,e){const n=v("#editor-filter"),a=v("#editor-pick");n.placeholder=document.documentElement.lang==="cs"?"Název nebo ID…":"Title or slug…",n.oninput=t,n.onkeydown=r=>{if(r.isComposing||r.key!=="Enter"||!rs())return;r.preventDefault();const i=Array.from(a.options).filter(c=>c.value),s=rs(),l=i.find(c=>fe(c.value)===s)??(i.length===1?i[0]:void 0);l?e(l.value):a.focus()}}function pn(t){const e=t.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`),n=/^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(e);if(e.length>32e3||!n||n.index!==0)throw new Error("Use a short YAML header between two --- lines.");const a=Lc(n[1],{resolveKnownTags:!1,merge:!1}),r=a.errors[0]??a.warnings[0];if(r)throw new Error("Invalid header. "+r.message);const i=a.toJS({maxAliasCount:0});if(!i||!Object.hasOwn(i,"title"))throw new Error("Missing title.");for(const l of Object.keys(i))if(!["title","topic","note","aliases"].includes(l))throw new Error("Unsupported key "+l);if(i.topic!==void 0&&!x0.includes(i.topic))throw new Error("Unknown topic.");if(i.note!==void 0&&!ha(i.note))throw new Error("Invalid question ID.");return{value:zc(i.title,e.slice(n[0].length),i.aliases),topic:i.topic,note:i.note}}function u0(t,e,n){if(!ha(t))throw new Error("Use lowercase letters, digits and hyphens for the ID.");const{topic:a,note:r}=e;if(!a||!r)throw new Error("Give the topic and note in the English file.");if(n.topic&&n.topic!==a||n.note&&n.note!==r)throw new Error("The Czech translation has a different topic or note.");return{id:t,topic:a,note:r,en:e.value,cs:n.value}}function Ep(t,e){const[n,a,...r]=t[e],i={title:n,...e==="en"?{topic:t.topic,note:t.note}:{},...r.length?{aliases:r}:{}};return`---
`+qc(i,{lineWidth:0})+`---

`+a+`
`}const ta=new Map,Mp=t=>`---
title: 
`+(t==="en"?`topic: Economics
note: calculation
`:"")+`aliases: []
---

`;function h0(t,e){const n=Zt.get(t),a=r=>e&&(!e.only||e.only===r)?Ep(e,r):Mp(r);return{slug:t,en:a("en"),cs:a("cs"),base:{en:n?.en?.id,cs:n?.cs?.id}}}function Ip(t=""){ei(),ha(t)||(t="");const e=mo.find(M=>M.id===t),n=document.documentElement.lang==="cs";let a=n?"cs":"en",r=ta.get(t)??h0(t,Kn.get(t));v("#main").innerHTML=`<div class="wrap page studio" id="wiki-studio">
    <div class="studio-head">
      <div><h1 data-cs="Editor definic">Definition studio</h1>
        <a href="#studio">${w("ArrowLeft",14)} <span data-cs="Články">Article studio</span></a>
      </div>
      <div><span data-nostr-status></span><small>${A(Oc)}</small></div>
    </div>
    <div class="studio-chooser">
      ${Tp}
      <select aria-label="Select definition" id="editor-pick" translate="no"></select>
      <a class="studio-btn" href="#studio-wiki" data-cs="Nová definice">New definition</a>
      <button class="studio-btn" id="wiki-import">Import .md</button>
      <input id="wiki-file" type="file" accept=".md,text/markdown" hidden>
      <button class="studio-btn" id="wiki-download" data-cs="Stáhnout .md">Download .md</button>
    </div>
    <div class="studio-grid">
      <section class="panel write-pane">
        <div class="panel-top">
          <div class="mode-pick" translate="no">
            <button id="wiki-en">English</button><button id="wiki-cs">Česky</button>
          </div>
          <button id="wiki-preview">Preview</button>
        </div>
        <label><span data-cs="Společný identifikátor">Shared definition ID</span>
          <input id="wiki-id" autocapitalize="off" spellcheck="false" placeholder="market-price">
        </label>
        <label><span id="wiki-path" translate="no" style="overflow-wrap:anywhere"></span>
          <textarea id="wiki-markdown" translate="no" rows="16"></textarea>
        </label>
        <p class="studio-help" data-cs="Do anglického souboru patří společné téma a odkaz na otázku. V obou jazycích uveďte název, případné další tvary a jeden odstavec.">Set the shared topic and question ID in the English file. Give each language a title, optional aliases and one paragraph.</p>
        <div class="reader" id="studio-preview" translate="no" hidden></div>
      </section>
      <aside><div class="panel publish-pane">
        <h2>Publication</h2>
        <p data-cs="Před zveřejněním vyplňte obě verze. Každý jazyk podepište zvlášť. Pokud se názvy shodují, jeden podpis pokryje obě verze.">Complete both versions before publishing. Sign each language separately. When titles share a NIP-54 address, one signature publishes both versions.</p>
        <button id="editor-publish" class="action" translate="no"></button>
        <div id="editor-status" role="status"></div>
        <div class="studio-tools">
          <a id="wiki-github" target="_blank" rel="noopener noreferrer" data-cs="Upravit zdroj na GitHubu" ${e?"":"hidden"}>Edit source on GitHub</a>
          <a id="wiki-read" hidden data-cs="Otevřít definici">Open definition</a>
          <button id="wiki-reset" data-cs="Zahodit koncept a načíst aktuální verzi">Discard draft and load current version</button>
          <button id="wiki-restore" ${e?"":"hidden"}>Load repository version</button>
          <button id="editor-delete" hidden>Withdraw Nostr edition</button>
        </div>
      </div>
      <p class="studio-help" data-cs="Koncepty se uchovávají v paměti do obnovení této stránky. Publikování na Nostru nemění soubory na GitHubu.">Drafts stay in memory until you reload this page. Publishing on Nostr leaves the GitHub files unchanged.</p></aside>
    </div>
  </div>`,us();const i=v("#wiki-studio"),s=v("#editor-pick"),l=v("#wiki-id"),c=v("#wiki-markdown"),h=v("#wiki-file"),m=v("#wiki-read"),f=v("#studio-preview"),b=v("#editor-status"),g=v("#editor-publish"),k=v("#editor-delete");function T(M="",R="info"){b.dataset.state=R,b.textContent=M}function S(){v("#wiki-path").textContent="content/"+(a==="cs"?"cs/":"")+"definitions/"+(r.slug||"id")+".md",e&&(v("#wiki-github").href="https://github.com/AgoraPool/Praxeum/edit/main/content/"+(a==="cs"?"cs/":"")+"definitions/"+e.id+".md"),m.hidden=!Kn.has(r.slug),m.hidden||(m.href=H0(r.slug)),k.hidden=!Zt.get(t)?.[a];const M=Zt.get(t);k.textContent=M?.en&&M.en===M.cs?n?"Stáhnout obě verze z Nostru":"Withdraw both Nostr editions":n?"Stáhnout verzi z Nostru":"Withdraw Nostr edition",f.hidden=!0;let R=!1;try{const D=u0(r.slug,pn(r.en),pn(r.cs));R=Zr([D]).length===1}catch{}g.textContent=(n?"Podepsat a zveřejnit":"Sign and publish")+" · "+(R?"EN + CZ":a==="en"?"EN":"CZ")}function C(){const M=Cp(),R=wa.filter(W=>{if(!M.length)return!0;const j=fe([W.id,...W.en.slice(2),W.en[0],...W.cs.slice(2),W.cs[0]].join(" "));return M.every(ge=>j.includes(ge))}).sort((W,j)=>W[a][0].localeCompare(j[a][0],a)),D=(n?"Výsledky":"Results")+" · "+R.length,Y=new Option(M.length?D:n?"Nová definice":"New definition","");Y.disabled=M.length>0,s.replaceChildren(Y,...R.map(W=>new Option(W[a][0]+" · "+W.id,W.id))),s.value=t,s.selectedIndex<0&&(s.selectedIndex=0),v("#editor-results").textContent=M.length?D:""}function N(){C(),l.value=r.slug,l.readOnly=!!t,c.lang=a,c.value=r[a];for(const M of["en","cs"])v("#wiki-"+M).setAttribute("aria-pressed",String(M===a));S()}function O(){r[a]=c.value,r.slug=l.value.trim(),ta.set(t,r),T(),S()}function E(){if(!t&&Kn.has(r.slug))throw new Error("Choose the existing entry first.");const M=u0(r.slug,pn(r.en),pn(r.cs));if(!S0.some(R=>R.id===M.note))throw new Error("Use an existing Brain question ID for note.");for(const R of[wa,mo]){const D=[...R.filter(Y=>Y.id!==M.id),M];pd(D),Zr(D,0)}return M}async function B(M){const R=i.querySelectorAll("input,button,textarea,select");R.forEach(D=>D.disabled=!0),T();try{await M()}catch(D){T(D instanceof Error?D.message:"Operation failed.","error")}finally{R.forEach(D=>D.disabled=!1)}}function P(M){ta.delete(t),r=h0(t,M),T(),N()}l.oninput=c.oninput=O,Np(C,M=>location.hash="studio-wiki/"+M),s.onchange=()=>location.hash="studio-wiki"+(s.value?"/"+s.value:"");for(const M of["en","cs"])v("#wiki-"+M).onclick=()=>{a=M,T(),N()};v("#wiki-reset").onclick=()=>P(Kn.get(t)),v("#wiki-restore").onclick=()=>P(e),v("#wiki-import").onclick=()=>h.click(),h.onchange=()=>B(async()=>{const M=h.files?.[0];if(h.value="",!M)return;const R=M.name.replace(/\.md$/i,"");if(M.size>96e3||!ha(R)||r.slug&&r.slug!==R)throw new Error("Choose the matching Markdown file.");const D=await M.text();pn(D),i.isConnected&&(l.value=R,c.value=D,O())}),v("#wiki-download").onclick=()=>B(()=>{if(!ha(r.slug))throw new Error("Choose a lowercase definition ID.");const M=document.createElement("a");M.download=r.slug+".md",M.href=URL.createObjectURL(new Blob([c.value],{type:"text/markdown;charset=utf-8"})),M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),1e3)}),v("#wiki-preview").onclick=()=>B(()=>{const[M,R,...D]=pn(c.value).value;f.innerHTML=`<article><h2>${A(M)}</h2><p>${A(R)}</p><small>${A(D.join(" · "))}</small></article>`,f.hidden=!1,f.scrollIntoView({block:"nearest"})}),g.onclick=()=>B(async()=>{const M=E(),R=Zr([M]).find(W=>W.tags.some(([j,ge])=>j==="lang"&&ge===a)),D=Zt.get(t);for(const W of["en","cs"]){const j=D?.[W];if(j?.id!==r.base[W])throw new Error("Another revision arrived. Save your draft and load the current version.");if(j&&!j.tags.some(([ge,ce])=>ge==="d"&&ce===Bc(M[W][0])))throw new Error("This title changes the NIP-54 address. Download your draft and withdraw the old edition before renaming it.")}T(n?"Čekám na podpis…":"Waiting for your signer…");const Y=await Dc(R,r.base[a]);for(const[,W]of R.tags.filter(([j])=>j==="lang"))r.base[W]=Y.id;if(ta.delete(t),ta.set(M.id,r),ei(),!!i.isConnected){if(!t){location.hash="studio-wiki/"+M.id;return}N(),T(n?"Zveřejněno na Nostru.":"Published on Nostr.","success")}}),k.onclick=()=>B(async()=>{const M=Zt.get(t)?.[a];if(!M||r.base[a]!==M.id)throw new Error("Load the current version before withdrawing it.");confirm(k.textContent+"?")&&(await Fc(M),ei(),i.isConnected&&(P(Kn.get(t)),T(n?"Žádost o smazání odeslána.":"Deletion request sent.","success")))}),i.addEventListener("focusin",()=>{Zt.get(t)?.[a]?.id!==r.base[a]&&T("A newer edition is available. Save your draft and load the current version.","error")}),N()}const lc="praxeum.debates.v1";function _p(){const t={};try{const e=JSON.parse(localStorage.getItem(lc)||"{}");for(const n of Ra)for(const a of n.cases){const r=e[n.id+"/"+a.note];Number.isInteger(r)&&a.options[r]&&(t[n.id+"/"+a.note]=r)}}catch{}return t}const Wr=_p();function cc(){try{localStorage.setItem(lc,JSON.stringify(Wr))}catch{}}const Pn=(t,e)=>Wr[t.id+"/"+e.note],jn=t=>t.cases.filter(e=>Pn(t,e)!==void 0).length,cn=(t,e)=>"#debate/"+t.id+"/"+e;function Ca(t){return cn(t,t.cases.find(e=>Pn(t,e)===void 0)?.note??"recap")}const Na=w("ArrowRight",16),dc=t=>`<span aria-hidden="true" class="engraved-seal"><span class="seal-print">${dn(t.art)}</span></span>`;function Rp(t){const e=jn(t);return e===t.cases.length?"Review debate":e?"Resume · "+e+" of "+t.cases.length+" explored":t.level+" · "+t.cases.length+" cases"}function qp(t){const e=Ra.filter(n=>n.cases.some(a=>a.note===t));return e.length?`<h3>Guided debate</h3><div class="node-links">${e.map(n=>`<a href="${cn(n,t)}">${A(n.title)} ${Na}</a>`).join("")}</div>`:""}function Ur(){v("#main").innerHTML=`<div class="cortex wrap guide-index">
    <a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a>
    <h1>Guided debates</h1>
    <a class="up-link" href="#claims">${w("Scale",17)} Explore claims about socialism and the state</a>
    <p>Pick a case and decide what follows. Compare the reasoning behind each answer, then check it against the sources. Your choices stay in this browser.</p>
    <div class="guide-library">${Ra.map(t=>`<a href="${Ca(t)}" class="guide-entry">
      ${dc(t)}<div><small>${Rp(t)}</small><h2>${A(t.title)}</h2><p>${A(t.summary)}</p></div>${Na}
    </a>`).join("")}</div></div>`}function Lp(t){const e=ot.find(n=>n.id===t.source);return`<div class="case-tools">
      <a href="#note/${t.note}">${w("Brain",16)} Read the objection</a>
      ${t.model?`<a href="#simulator/${t.model}${t.scenario?"/"+t.scenario:""}">${w("ChartSpline",16)} Run simulator</a>`:""}
      ${t.proof?`<button data-theorem-id="${t.proof}">${w("ShieldCheck",16)} Lean proof</button>`:""}
      ${t.reading?`<a href="#read/${t.reading}">${w("BookOpen",16)} Further reading</a>`:""}
    </div>
    ${e?`<a class="case-source" href="#archive/${e.id}">${w("ScrollText",17)}<span>${A(e.title)} <small> · ${A(e.author)}, ${A(e.year)}</small></span>${w("ArrowUpRight",15)}</a>`:""}`}function uc(t,e){const n=jn(t);return`<div class="outline-top">${dc(t)}<div><small>${t.level}</small><h2>${A(t.title)}</h2></div></div>
    <nav aria-label="Cases">${t.cases.map((a,r)=>`<a href="${cn(t,a.note)}" ${e===a.note?'aria-current="step"':""} class="${Pn(t,a)!==void 0?"seen":""}"><span>${Pn(t,a)!==void 0?w("Check",14):r+1}</span>${A(a.label)}</a>`).join("")}
    ${n===t.cases.length?`<a href="${cn(t,"recap")}" ${e==="recap"?'aria-current="step"':""}><span>${w("BookOpen",13)}</span>Takeaways</a>`:""}</nav>
    <div class="guide-progress"><progress value="${n}" max="${t.cases.length}" aria-label="Cases explored"></progress>${n} of ${t.cases.length} explored</div>`}function zp(t){return`<article class="case-body recap">
    <div class="case-number">Takeaways</div>
    <h1>${A(t.title)}</h1>
    <p>${A(t.finding)}</p>
    <h2>What remains open?</h2>
    <p>${A(t.open)}</p>
    <h2>Review your choices</h2>
    ${t.cases.map(e=>`<a class="choice-review" href="${cn(t,e.note)}"><div><small>${A(e.label)}</small>${A(e.options[Pn(t,e)][0])}</div>${Na}</a>`).join("")}
    <div class="case-paging"><button id="restart-debate">${w("RotateCcw",15)} Start over</button><a class="guide-primary" href="#debates">More debates ${Na}</a></div>
  </article>`}function Op(t,e,n){return`<article class="case-body">
    <div class="case-number">Case ${n+1} of ${t.cases.length} <b>·</b> ${A(e.label)}</div>
    <h1>${A(e.question)}</h1>
    <p>${A(e.situation)}</p>
    <div class="case-options" role="group" aria-label="Compare answers">${e.options.map(([a],r)=>`<button data-option="${r}" aria-pressed="false"><span>${"ABC"[r]}</span>${A(a)}</button>`).join("")}</div>
    <div class="case-feedback" aria-live="polite"></div>
    <details class="case-references"><summary>Check the argument</summary>${Lp(e)}</details>
    <div class="case-paging">
      <a href="${n?cn(t,t.cases[n-1].note):"#debates"}">${w("ArrowLeft",16)} ${n?"Previous":"All debates"}</a>
      <a class="guide-primary" id="next-case"></a>
    </div>
  </article>`}function Gr(t,e){const n=Ra.find(l=>l.id===t);if(!n)return Ur();const a=jn(n)===n.cases.length,r=e==="recap"&&a,i=n.cases.find(l=>l.note===e);if(!r&&!i){const l=Ca(n);return location.hash!==l&&history.replaceState(history.state,"",l),Gr(n.id,l.split("/")[2])}const s=i?.note??"recap";if(v("#main").innerHTML=`<div class="cortex wrap guide">
    <div class="guide-head"><a href="#debates">${w("ArrowLeft",16)} Guided debates</a><button id="share-case">${w("Link",16)} Copy link</button></div>
    <div class="case-layout"><aside class="guide-outline">${uc(n,s)}</aside>
      ${i?Op(n,i,n.cases.indexOf(i)):zp(n)}
    </div></div>`,v("#share-case").onclick=async l=>{const c=l.currentTarget;try{await navigator.clipboard.writeText(location.href),c.textContent="Link copied"}catch{window.prompt("Copy this link",location.href)}},!i){v("#restart-debate").onclick=()=>{if(confirm("Clear your answers for this debate and start again?")){for(const l of n.cases)delete Wr[n.id+"/"+l.note];cc(),location.hash=Ca(n)}};return}Bp(n,i)}function Bp(t,e){const n=t.cases.indexOf(e),a=Array.from(document.querySelectorAll("[data-option]")),r=()=>{const i=Pn(t,e),s=i!==void 0,l=v("#next-case"),c=n===t.cases.length-1,h=jn(t)===t.cases.length;if(l.href=h||c?Ca(t):cn(t,t.cases[n+1].note),!s&&c&&(l.href="#debates"),l.innerHTML=(h?"Takeaways":s?c?"Finish earlier cases":"Next case":c?"Leave for later":"Skip for now")+Na,l.classList.toggle("quiet",!s),!s)return;a.forEach((f,b)=>f.setAttribute("aria-pressed",String(b===i)));const m=i===e.best;v(".case-feedback").innerHTML=`<div><h2>${m?"What follows":"Where the reasoning slips"}</h2><p>${A(e.options[i][1])}</p>
      ${m?"":`<h3>Better supported · ${"ABC"[e.best]}</h3><p>${A(e.options[e.best][0])} ${A(e.options[e.best][1])}</p>`}</div>`,v(".guide-outline").innerHTML=uc(t,e.note),v(".case-references").open=!0};a.forEach((i,s)=>i.onclick=()=>{Wr[t.id+"/"+e.note]=s,cc(),r();const l=v(".case-feedback");l.getBoundingClientRect().bottom>innerHeight-30&&l.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}),r()}const hc=sd.map(({id:t,title:e,original:n,locator:a,references:r})=>({id:t,title:e,original:n,locator:a,...r?{references:r}:{}}));hc.filter(t=>t.id.startsWith("U"));hc.filter(t=>t.id.startsWith("R"));function Dp(t){return t.startsWith("U")&&Number(t.slice(1))>=195&&Number(t.slice(1))<=218}const En=w("ArrowRight",16),pc={N:"New topic",P:"Previously partial",E:"Already covered"},nr=[{key:"all",title:"Both books",rows:tn},{key:"U",title:"Urza",rows:tn.filter(t=>t.id.startsWith("U"))},{key:"R",title:"Rothbard",rows:tn.filter(t=>t.id.startsWith("R"))},{key:"faq",title:"Urza’s FAQ",rows:tn.filter(t=>Dp(t.id))}],ki=t=>tn.filter(e=>e.previous===t).length,eo=t=>t.id.startsWith("R")?"Rothbard":"Urza",vn=t=>"#books/"+t.id,Fp=new Map(tn.map(t=>[t.id,fe([t.title,t.original,Sr(t.id),eo(t),t.argument,t.examination,t.locator,Ue(t.question).title,...Object.keys(t.references??{})].join(" "))]));function Hp(t){const e=tn.filter(n=>n.question===t);return e.length?`<details class="book-backlinks"><summary>${w("BookOpen",16)} Book references (${e.length}) ${w("ChevronDown",15)}</summary>
    <div class="node-links">${e.map(n=>`<a href="${vn(n)}"><span>${A(n.title)}<small>${eo(n)} · ${n.locator}</small></span>${En}</a>`).join("")}</div>
    <a href="#books">Full book index ${En}</a></details>`:""}function Pp(t){const e=Ue(t.question),n=ms.get(t.id),a=Object.entries(t.references??{}),r=a.reduce((c,[,h])=>c+h.length,0),i=t.id.startsWith("R"),s=i?"https://mises.org/library/book/rothbard-z":"https://kniha.urza.cz/",l=ot.filter(c=>c.notes.includes(e.id));return`<div class="folio-source">
    <span class="engraved-seal" aria-hidden="true"><span class="seal-print">${dn(i?"praxeology":"ancap")}</span></span>
    <div><a href="${s}" target="_blank" rel="noopener noreferrer">${Sr(t.id)} ${w("ArrowUpRight",14)}</a>
    <small>${t.locator} · ${pc[t.previous]}</small></div>
    <button id="copy-section" title="Copy section link" aria-label="Copy section link">${w("Link",17)}</button></div>
    <h2 tabindex="-1">${A(t.title)}</h2>
    ${t.original?`<p class="folio-original" ${i?"":'lang="cs"'}>${A(t.original)}</p>`:""}
    <h3>The argument</h3><p>${A(t.argument)}</p>
    <h3>Critical reading</h3><p>${A(t.examination)}</p>
    ${n?`<a class="folio-study" href="#studies/${t.id}">${w("BookOpen",16)} <span>In depth · ${A(n[1])}</span> ${En}</a>`:""}
    <a class="folio-question" href="#note/${e.id}"><span><small>Explore the objection · ${e.level}</small>${A(e.title)}</span>${En}</a>
    ${a.length?`<details class="folio-references"><summary>Original works and pages (${r})</summary>
      <p>Page references follow the editions cited in the anthology. A repeated page can refer to different passages.</p>
      <dl>${a.map(([c,h])=>`<dt>${A(c)}</dt><dd>${h.map(A).join(" · ")}</dd>`).join("")}</dl></details>`:""}
    ${l.length?`<details class="folio-references"><summary>Evidence for the related question (${l.length})</summary>
      <div class="node-links">${l.map(c=>`<a href="#archive/${c.id}">${A(c.title)} ${En}</a>`).join("")}</div></details>`:""}`}function to(t){const e=t&&ga.get(t);let n=nr.find(f=>f.key===(t==="faq"?"faq":"all")),a=e||n.rows[0];v("#main").innerHTML=`<div class="wrap cortex book-index">
    <a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a>
    <div class="folio-heading"><h1>The book <em>index</em></h1>
      <p>Follow a passage from Urza or Rothbard to its argument, the strongest objection and the evidence behind the reply.</p></div>
    <div class="folio-tools">
      <div class="folio-tabs" role="group" aria-label="Browse by book">
        ${nr.map(f=>`<button data-book="${f.key}">${f.title} <small>${f.rows.length}</small></button>`).join("")}
      </div>
      <details class="folio-method"><summary>How we assessed coverage</summary>
        <p>Compared with version 6 of the Brain, ${ki("N")} sections introduced new topics, ${ki("P")} had partial answers and ${ki("E")} already had substantial answers. The labels describe earlier coverage. Evidence quality is a separate question.</p>
        <p>We use the printed pages of Urza’s 2018 Czech edition, including the 23 questions in his FAQ. We index all 282 alphabetical entries in <i>Rothbard A to Z</i>, David Gordon’s preface and Edward W. Fuller’s introduction. The anthology’s copyright is 2018. The Mises Institute lists it online in 2019.</p>
        <p>The <a href="#studies">argument studies</a> revisit every partial and new topic in depth. Each unit gets a brief paraphrase and our critical reading. Repeated arguments share a question. Individual quotations, endnotes and acknowledgments are outside this count.</p>
      </details>
    </div>
    <div class="folio-layout"><section class="folio-nav" aria-label="Find a section">
      <label class="folio-search">${w("Search",18)}<input id="query" type="search" autocomplete="off" placeholder="Search sections…" aria-label="Search book entries"></label>
      <div class="folio-sort"><span id="folio-count" role="status"></span>
        <div class="brain-picker"><select id="book-status" aria-label="Previous coverage">
          <option value="">All coverage</option>${Object.entries(pc).map(([f,b])=>`<option value="${f}">${b}</option>`).join("")}
        </select>${w("ChevronDown",15)}</div>
      </div>
      <nav id="folio-list" aria-label="Sections"></nav></section>
      <article id="folio-body" aria-label="Book section"></article>
    </div>
  </div>`;const r=v("#query"),i=v("#book-status"),s=v("#folio-list"),l=v("#folio-body"),c=document.querySelectorAll("[data-book]");function h(f,b=!1){a=f,l.innerHTML=Pp(f),l.dataset.section=f.id,s.querySelector("[aria-current]")?.removeAttribute("aria-current");const g=s.querySelector('[href="'+vn(f)+'"]');g.setAttribute("aria-current","page");const k=g.getBoundingClientRect().top-s.getBoundingClientRect().top;(k<0||k+g.offsetHeight>s.clientHeight)&&(s.scrollTop+=k-(s.clientHeight<180?0:s.clientHeight/3)),b&&(history.pushState(null,"",vn(f)),l.querySelector("h2").focus({preventScroll:!0}),window.matchMedia("(max-width: 760px)").matches&&l.scrollIntoView({block:"start"}));const T=v("#copy-section");T.onclick=async()=>{const S=new URL(vn(f),location.href).href;try{await navigator.clipboard.writeText(S),T.innerHTML=w("Check",17)+" Copied"}catch{window.prompt("Copy section link",S)}}}function m(f=!0){const b=fe(r.value).split(" ").filter(Boolean),g=n.rows.filter(k=>(!i.value||k.previous===i.value)&&b.every(T=>Fp.get(k.id).includes(T)||fe(qn(k.title)).includes(T)));for(const k of c)k.setAttribute("aria-pressed",String(k.dataset.book===n.key));if(v("#folio-count").textContent=g.length+" "+(g.length===1?"section":"sections"),s.innerHTML=g.map(k=>`<a href="${vn(k)}"><span>${A(k.title)}<small>${eo(k)} · ${k.locator}</small></span>${En}</a>`).join(""),!g.length){l.removeAttribute("data-section"),l.innerHTML='<h2>No matching sections</h2><p>Try a shorter phrase or search both books.</p><button id="clear-books">Clear filters</button>',v("#clear-books").onclick=()=>{r.value=i.value="",n=nr[0],m(),r.focus()};return}h(g.includes(a)?a:g[0]),f&&history.replaceState(history.state,"",vn(a))}r.oninput=i.onchange=()=>m(),c.forEach((f,b)=>{f.onclick=()=>{n=nr[b],m()}}),s.onclick=f=>{const b=f.target.closest("a");if(!b||f.metaKey||f.ctrlKey||f.shiftKey||f.altKey||f.button!==0)return;f.preventDefault();const g=ga.get(b.hash.slice(7));h(g,!0)},m(!1)}const jp=["Logical","Empirical","Ethical","Institutional"],an=w("ArrowRight",16),mc=t=>R0.find(e=>e.id===t.readings[0]),Wp=t=>t.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g,"$1"),Up={Logical:"Does the conclusion follow from the premises?",Institutional:"Who can enforce the rule, and at what cost?",Empirical:"What does the evidence tell us?",Ethical:"Which rights and duties should we recognize?"};let da=-1,Mn="",In="",xt=null;const Gp={warlords:"wouldn’t warlords just take over private armies mafia feudalism","protection-cartel":"state government comes back private monopoly on violence","rich-clients":"wealthy buy judges biased bribery courts favor rich people",nonmembers:"poor people afford justice lawyer",falsifiability:"austrian economics unscientific unfalsifiable pseudoscience",rationality:"humans aren’t rational irrational",recession:"bad investments cause recessions keynesian depression business cycle",expectations:"entrepreneurs fooled again predict anticipate boom bust",exclusion:"land stolen homestead first appropriation","work-or-starve":"forced labor wage slavery coercion",neglect:"starve children babies rothbard parental duties","child-rescue":"protect kids abuse rescue",predation:"big companies corporations crush competition monopolies",cartels:"price fixing collusion monopolies",charity:"who takes care poor disabled welfare state",insurance:"preexisting conditions sick medical treatment uninsured"};function Qp(t){if(Mn&&t.kind!==Mn)return!1;if(!In.trim())return!0;const e=mc(t).sources,n=fe([t.prompt,qn(t.prompt),qn(t.title),t.id,Gp[t.id],t.title,t.topic,t.level,...t.tags,t.claim,t.objection,t.reply,t.limit,t.test,...t.sourceNumbers.map(r=>e[r-1].author+" "+e[r-1].title)].join(" ")),a=$0(In).filter(r=>r.length>1);return a.length?a.filter(r=>n.includes(r)).length>=Math.ceil(a.length*.7):n.includes(fe(In))}function Yp(){const t=hs.map(i=>i.items.filter(Qp)),e=da===-1?Array.from({length:Math.max(...t.map(i=>i.length))},(i,s)=>t.flatMap(l=>l.slice(s,s+1))).flat():t[da];document.querySelectorAll("[data-collection]").forEach((i,s)=>{i.setAttribute("aria-pressed",String(s===da+1)),i.querySelector("small").textContent=String(s===0?t.flat().length:t[s-1].length)}),v("#critique-count").textContent=e.length+(e.length===1?" question":" questions");const n=xt===""?"":e.find(i=>i.id===xt)?.id??e[0]?.id;v("#critique-rows").innerHTML=e.map(i=>`<details class="quick-critique" data-critique="${i.id}" ${i.id===n?"open":""}>
    <summary><span><small>${i.level} · ${i.kind}${i.proof?" · Lean 4":""}</small>${A(i.prompt)}</span>${w("Plus",19)}${w("Minus",19)}</summary>
    <div><p>${A(Wp(i.claim))}</p>
    <div class="critique-links"><a href="#note/${i.id}">Examine the argument ${an}</a><a href="#read/${i.readings[0]}">${w("BookOpen",16)} Full reading</a></div></div>
    </details>`).join("")||'<p class="critique-empty">No questions match these filters. <button id="reset-critiques">Show all critiques</button></p>';const a=document.querySelectorAll(".quick-critique");a.forEach(i=>{i.ontoggle=()=>{if(i.open){xt=i.dataset.critique;for(const l of a)l!==i&&(l.open=!1);i.getBoundingClientRect().top<0&&i.querySelector("summary")===document.activeElement&&i.scrollIntoView({block:"nearest"})}else xt===i.dataset.critique&&(xt="")}});const r=document.getElementById("reset-critiques");r&&(r.onclick=()=>{In=Mn="",da=-1,xt=null,Qr(),v("#query").focus()})}function Qr(){v("#main").innerHTML=`<div class="wrap cortex critique-index">
    <a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a>
    <h1>Common <em>critiques</em></h1>
    <a class="up-link" href="#claims">${w("Scale",17)} Explore claims about socialism and the state</a>
    <p>Choose a question for a short answer. Open the argument to examine its assumptions, strongest objection and sources.</p>
    <div class="critique-layout">
    <aside><div class="critique-topics" role="group" aria-label="Filter by subject">
      <button data-collection="-1"><span class="collection-all">${w("LayoutGrid",19)}</span> All subjects <small></small></button>
      ${hs.map((a,r)=>`<button data-collection="${r}"><span class="engraved-seal" aria-hidden="true"><span class="seal-print">${dn(a.art)}</span></span>${A(a.title)} <small></small></button>`).join("")}
    </div>
    <a class="book-browse" href="#studies">${w("LibraryBig",16)} Argument studies ${an}</a>
    <a class="book-browse" href="#books">${w("BookOpen",16)} Browse both books ${an}</a>
    <details class="critique-method"><summary>How we use sources</summary><p>We paraphrase public debates and questions raised by Urza and Rothbard. Forum posts identify objections. The linked readings distinguish those objections from evidence, moral premises and model results.</p>
    <p>Book references use the printed pages of Urza’s 2018 Czech edition and named entries in <i>Rothbard A to Z</i>, compiled by Edward W. Fuller and edited by David Gordon. The EPUB carries a 2018 copyright. The Mises Institute lists it online in 2019.</p>
    <a href="#sources">Browse the bibliography ${an}</a></details></aside>
    <section aria-label="Critiques">
    <div class="critique-controls">
    <label>${w("Search",18)}<input type="search" autocomplete="off" aria-label="Search critiques" placeholder="Search critiques…" id="query"></label>
    <div class="brain-picker"><select id="critique-kind" aria-label="Type of dispute"><option value="">All disputes</option>${jp.map(a=>`<option value="${a}">${a}</option>`).join("")}</select>${w("ChevronDown",15)}</div>
    </div>
    <div class="critique-results"><span id="critique-count" role="status"></span><span id="kind-hint"></span></div>
    <div id="critique-rows"></div>
    </section>
    </div>
    </div>`;const t=v("#query"),e=v("#critique-kind");t.value=In,e.value=Mn;const n=()=>{v("#kind-hint").textContent=Up[Mn]??"",Yp()};t.oninput=()=>{In=t.value,xt=null,n()},e.onchange=()=>{Mn=e.value,xt=null,n()},document.querySelectorAll("[data-collection]").forEach(a=>{a.onclick=()=>{da=Number(a.dataset.collection),xt=null,n()}}),n()}const Vp=t=>`<a class="critique-origin" href="#critiques">${w("MessageSquare",15)} Common critiques · ${t.kind} ${w("ArrowUpRight",15)}</a>`;function Xp(t){const e=mc(t);return`<h3>Check the sources</h3><div class="critique-sources">${t.sourceNumbers.map(n=>{const a=e.sources[n-1];return`<details><summary>${A(a.title)} ${w("ChevronDown",15)}</summary><div>${A(a.author)} · ${A(a.year)}</div><p>${A(a.note)}</p><a href="${A(a.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">Open source ${w("ExternalLink",14)}</a></details>`}).join("")}</div>`}const p0={"fire-service":{title:"What if more households cannot pay?",context:"900 subscribers pay $100 each. That covers $90,000 for standby crews. A donor adds $20,000. Each unpaid call costs another $1,000. Other calls pay their own running costs.",label:"Unpaid calls this year",start:17,names:["Costs","Available funds"],results:["The crew has funds left for more calls.","The last call uses up the reserve.","The promise to dispatch has a funding gap."]},"welfare-comparisons":{title:"Can the sum change its verdict?",context:"Anna rates A at 2 and B at 0. Ben rates A at 0 and B at 1. Multiply both of Ben’s numbers by the same positive factor. Nobody changes their preference.",label:"Scale for Ben’s ratings",start:0,names:["Sum for A","Sum for B"],results:["Adding the ratings now favors B. Only Ben’s unit has changed.","Adding the ratings gives a tie. Both people still have a strict preference.","Adding the ratings favors A."]},predation:{title:"How long before rivals return?",context:"A ferry line sacrifices $120 in profit to run a rival out. It earns an extra $30 a quarter until another boat arrives. Assume no interest or gains on other routes.",label:"Quarters without a rival",start:2,names:["Extra profit","Initial sacrifice"],results:["The price war leaves a loss.","The firm just recovers its loss.","The price war pays in this example."]},cartels:{title:"Would you cut the price?",context:"Keep earning $6 each round or take $10 today and earn $2 each round after rivals retaliate. Compare discounted averages with immediate detection and permanent retaliation.",label:"Weight on next round",start:65,names:["Keep agreement","Undercut once"],results:["Undercutting pays more.","Both choices pay the same.","Keeping the agreement pays more."]},charity:{title:"What replaces the missing $100?",context:"A town withdraws $100 in relief. Count only new cash after subtracting gifts diverted from other recipients. Existing donations stay in both budgets.",label:"Additional gifts",start:35,names:["New gifts","Relief withdrawn"],results:["The cash budget shrinks.","The fund replaces the full amount.","The cash budget grows."]},insurance:{title:"Will the premiums cover expected claims?",context:"All 100 members expecting $900 in claims stay. Up to 100 members expecting $100 each renew. Everyone pays $600 a year. Ignore overhead and reserves.",label:"Lower-risk members renewing",start:45,names:["Annual premiums","Expected claims"],results:["Expected claims exceed revenue.","The pool just breaks even in expectation.","Revenue exceeds expected claims."]}};function fc(t){if(!Object.hasOwn(p0,t.id))return;const e=t.id;return{...p0[e],rows:lt.examples[e]}}function Kp(t){const e=fc(t);return`<section class="critique-test"><h2>Test the argument</h2><p>${A(t.test)}</p>
  ${e?`<div class="critique-example"><div class="model-eyebrow">${w("ChartSpline",16)} Worked example</div><h2>${e.title}</h2><p>${e.context}</p>
    <label for="example-input">${e.label} <output for="example-input"></output></label>
    <input type="range" min="0" max="${e.rows.length-1}" step="1" value="${e.start}" id="example-input">
    ${e.names.map(n=>`<div class="amount-row"><span>${n}</span><b></b><div><i></i></div></div>`).join("")}
    <div id="example-result" role="status"></div>
    <button class="example-proof" data-theorem-id="${t.proof}">${w("ShieldCheck",16)} Inspect the Lean calculation ${an}</button>
    ${t.id==="welfare-comparisons"?`<button class="example-proof ordinal-proof" data-theorem-id="Debate.ordinal_conflict">${w("ShieldCheck",16)} Why the rankings alone cannot decide ${an}</button>`:""}</div>`:""}
    <a class="critique-reading" href="#read/${t.readings[0]}">${w("BookOpen",17)} Read the full analysis ${an}</a></section>`}function Zp(t){const e=fc(t);if(!e)return;const n=v("#example-input"),a=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:t.id==="cartels"?2:0}),r=Math.max(...e.rows.flat()),i=()=>{const s=Number(n.value);n.style.setProperty("--pos",100*s/(e.rows.length-1)+"%");const l=e.rows[s],c=t.id==="welfare-comparisons"?s+1+"×":t.id==="cartels"?s+"%":t.id==="charity"?a.format(s):String(s);v(".critique-example output").textContent=c,n.setAttribute("aria-valuetext",c),document.querySelectorAll(".amount-row").forEach((h,m)=>{h.querySelector("b").textContent=t.id==="welfare-comparisons"?String(l[m]):a.format(t.id==="cartels"?l[m]/100:l[m]),h.querySelector("i").style.width=100*l[m]/r+"%"}),v("#example-result").textContent=e.results[1+Math.sign(l[0]-l[1])]};n.oninput=i,i()}const m0=t=>ys.find(e=>e.id===t),rn=w("ArrowRight",17),Jp=t=>`<a href="#note/${t.id}">${A(t.title)} ${rn}</a>`,vc=t=>`<a class="node-tag" href="#tag/${encodeURIComponent(t)}">#${A(t)}</a>`,ua=(t,e)=>e.article?A(t):A(t).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g,'<a href="#note/$1">$2</a>'),em={Economics:"ChartSpline",Law:"Landmark",Philosophy:"Brain",Ethics:"Scale"};function tm(t){return t.map(e=>`<a href="#note/${e.id}" class="question"><span class="subject" title="${e.topic}">${w(em[e.topic],19)}</span><strong>${A(e.title)}</strong><small>${e.level}</small>${rn}</a>`).join("")}function gc(t){const e=Ia.filter(n=>n.topic===t||n.tags.some(a=>a.toLowerCase()===t.toLowerCase()));v("#main").innerHTML=`<div class="wrap cortex tag-index">
    <a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a><h1>#${A(t)}</h1>
    <div>${e.length?tm(e):"No matching tag."}</div>
    <h2>Related tags</h2><div class="node-tags">${[...new Set(e.flatMap(n=>[n.topic,...n.tags]))].filter(n=>n!==t).map(vc).join("")}</div></div>`}function nm(t){return`<div class="brain-crumb"><a href="#brain">${w("Brain",16)} Brain</a><span>/</span><a href="#tag/${t.topic}">${t.topic}</a><span>/</span>${t.level}
    <div><button id="node-share" title="Copy link" aria-label="Copy link">${w("Link",17)}</button>${at("note/"+t.id)}</div></div>`}function am(){v("#node-share").onclick=async()=>{try{await navigator.clipboard.writeText(location.href),v("#node-share").innerHTML=w("Check",17)+" Copied"}catch{window.prompt("Copy this link",location.href)}}}function rm(t){return t.next.map(([e,n])=>`<a href="#note/${e}">${A(n)} ${rn}</a>`).join("")}function bc(){v("#main").innerHTML=`<div class="wrap cortex tag-index question-unavailable"><a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a><h1>Question unavailable</h1><p>The linked article may have been withdrawn or may still be loading. If the question arrives from Nostr, it will appear here.</p><span data-nostr-status></span></div>`}function no(t){const e=t.article?Tr(t.title+" "+t.claim):"",n=Xc.get(t.id),a=ot.filter(h=>h.notes.includes(t.id)),r=A0(t),i=[...new Set([...t.readings,...ws.filter(h=>h.notes?.includes(t.id)).map(h=>h.id)])],s=t.simulator&&m0(t.simulator),l=t.article&&gs(t.article)?.event.pubkey,c=l?"Signed on Nostr · "+An(l).slice(0,12)+"…"+An(l).slice(-5):"Library article";v("#main").innerHTML=`<div class="cortex wrap node-page">
    ${nm(t)}
    <div class="node-columns">
    <article>
      ${t.article?`<a class="node-origin" href="#read/${t.article}">${w(l?"ShieldCheck":"BookOpen",15)} ${c} · Read article ${rn}</a>`:""}
      ${n?Vp(n):""}
      <h1 ${e}>${A(t.title)}</h1>
      <div class="node-tags">${t.tags.map(vc).join("")}</div>
      <p class="first-claim" ${e}>${ua(t.claim,t)}</p>
      <section class="node-objection"><h2>Objection</h2><p ${e}>${ua(t.objection,t)}</p></section>
      <section><h2>The reply</h2><p ${e}>${ua(t.reply,t)}</p></section>
      <section><h2>Where it stops</h2><p ${e}>${ua(t.limit,t)}</p></section>
      ${n?Kp(n):""}
      <div class="node-actions">
        ${t.article?"":`<a href="#read/question-${t.id}">${w("BookOpen",16)} Read as article</a>`}
        ${s?`<a class="run" href="${sr(s)}">${w("ChartSpline",17)} Run the simulator</a>`:""}
        ${t.proof&&!t.proof.startsWith("Debate.")?`<button data-theorem-id="${t.proof}">${w("ShieldCheck",17)} View Lean proof</button>`:""}
        <a href="#map/${t.id}">${w("Network",16)} Map connections</a>
      </div>
    </article>
    <aside><h2>Still disagree?</h2><div class="node-links follow">${rm(t)}</div>
      ${a.length?`<h3>Evidence</h3><div class="node-links">${a.map(h=>`<a href="#archive/${h.id}">${A(h.title)} ${rn}</a>`).join("")}</div>`:""}
      ${Ed(t.id)}
      ${Ld(t.id)}
      ${Hp(t.id)}
      ${qp(t.id)}
      ${n?Xp(n):""}
      <h3>Go deeper</h3><div class="node-links">${i.map(m0).filter(Boolean).map(h=>`<a href="${sr(h)}">${A(h.title)} ${rn}</a>`).join("")}</div>
    </aside>
    </div>
    ${r.length?`<section class="backlinks"><h2>Backlinks <span>${r.length}</span></h2><div class="node-links">${r.map(Jp).join("")}</div></section>`:""}
  </div>`,am(),n&&Zp(n)}function ao(t){const e=t.article?Tr(t.title+" "+t.claim):"",n=A0(t),a=Kc(t),r=(l,c)=>`<div class="map-side"><h3>${c}</h3>
    ${l.map(h=>`<a class="map-link" href="#map/${h.id}">${A(h.title)}</a>`).join("")||"<p>No incoming links yet.</p>"}
  </div>`;v("#main").innerHTML=`<div class="wrap cortex map-page">
    <a class="up-link" href="#brain/questions">${w("ArrowLeft",15)} All questions</a>
    <div class="brain-heading"><h1>Argument map</h1><button id="map-find">${w("Search",16)} Find a question</button></div>
    <p>Select any connected question to trace its links. Open the center note to examine the objection and reply.</p>
    <section class="map-view"><svg aria-hidden="true" id="wires"></svg>${r(n,"Backlinks")}
      <article id="map-center"><span>${t.topic} · ${t.level}</span><h2 ${e}>${A(t.title)}</h2><p ${e}>${ua(t.claim,t)}</p>
      <a class="open-node" href="#note/${t.id}">Open note ${rn}</a></article>
      ${r(a,"Leads to")}</section>
  </div>`,v("#map-find").onclick=()=>k0(!0);const i=v("#wires"),s=()=>{const l=i.getBoundingClientRect(),c=v("#map-center").getBoundingClientRect(),h=c.top+c.height/2-l.top;i.innerHTML=[...document.querySelectorAll(".map-link")].map(m=>{const f=m.getBoundingClientRect(),b=f.left<c.left,g=(b?f.right:f.left)-l.left,k=f.top+f.height/2-l.top,T=(b?c.left:c.right)-l.left,S=(g+T)/2;return`<path d="M${g} ${k} C${S} ${k} ${S} ${h} ${T} ${h}" fill="none" stroke="#88713b"/><circle cx="${g}" cy="${k}" r="3" fill="#ffc51d"/>`}).join("")};is=new ResizeObserver(s),is.observe(v(".map-view"))}let is;function ro(){is?.disconnect()}const ss=[["Markets & planning","calculation","walmart","cybersyn","market-socialism","knowledge","opportunity-cost","shadow-prices","computation","participation","externalities","falsifiability","rationality","recession","expectations"],["Work & wealth","exploitation","workers","profits","inequality","monopoly","ownership","commons","predation","cartels","charity","insurance"],["Rights & consent","ancap","nap","taxation","consent","argumentation","ip","self-ownership","exclusion","work-or-starve","neglect","child-rescue","restitution"],["Law & public goods","courts","roads","defense","warlords","protection-cartel","rich-clients","nonmembers","public-goods","pivotal-pledge","free-rider","funding-gap","refund-bonus","holdout","road-access","pollution","restitution"],["Housing","rent-control","housing-supply","czech-housing","private-zoning"],["History","iceland","cospaia"],["Fieldwork","arbitration-blacklist","informal-settlement","crime-displacement","tax-capacity"],...hs.slice(4).map(t=>[t.title,...t.items.map(e=>e.id)])],kr=()=>Ia.filter(t=>t.article);let Sn=0,va="";function os(){const t=Ai(document.documentElement.lang==="cs"?"cs":"en"),e=ss[Sn-1],a=(Sn?e?[...e.slice(1).map(i=>Ue(i)),...kr().filter(i=>i.next.some(([s])=>e.includes(s)))]:kr():Ia).filter(i=>!va||va===i.level);v("#question-list").innerHTML=a.length?a.map((i,s)=>`<a href="#note/${i.id}" class="question"><span aria-hidden="true">${String(s+1).padStart(2,"0")}</span><strong ${i.article?Tr(i.title+" "+i.claim):""}>${A(t.get("question-"+i.id)?.article.title??i.title)}</strong><small>${i.level}</small>${w("ArrowRight",16)}</a>`).join(""):'<div class="no-matches">No questions at this level. <button id="all-levels">Show all levels</button></div>',v("#question-count").textContent=String(a.length);const r=document.getElementById("all-levels");r&&(r.onclick=()=>{va="",v("#brain-level").value="",os()})}function im(){const t=Ra.filter(e=>jn(e)&&jn(e)<e.cases.length);return`<div class="hero-links guide-feature">
    ${["m","w","c","x","d","a","b","l"].map(Wc).join("")}
    </div>
    ${t.length?`<h3>Continue a debate</h3>${t.map(e=>`<a href="${Ca(e)}" class="debate-row">${A(e.title)} ${w("ArrowRight",16)}</a>`).join("")}`:""}
    <button class="home-shortcuts">${w("Keyboard",18)} Keyboard shortcuts ${Uc("?")}</button>`}function io(){Sn>ss.length&&!kr().length&&(Sn=0),v("#main").innerHTML=`<div class="home wrap">
    <div class="home-body">
      <section>
        <div class="questions-head"><h2 id="${Hc.q.id}" tabindex="-1">Questions <span id="question-count" aria-live="polite"></span></h2>
          <div class="pickers"><label><select id="brain-group" aria-label="Question topic">${["All topics",...ss.map(n=>n[0]),...kr().length?["From articles"]:[]].map((n,a)=>`<option value="${a}">${n}</option>`).join("")}</select>${w("ChevronDown",15)}</label>
          <label><select id="brain-level" aria-label="Question level"><option value="">All levels</option>${Pc.map(n=>`<option>${n}</option>`).join("")}</select>${w("ChevronDown",15)}</label></div>
        </div>
        <div id="question-list"></div>
      </section>
      <aside class="directory">
        <h2>Explore</h2>
        ${im()}
      </aside>
    </div>
  </div>`,v(".home-shortcuts").onclick=jc;const t=v("#brain-level"),e=v("#brain-group");t.value=va,e.value=String(Sn),t.onchange=e.onchange=()=>{Sn=Number(e.value),va=t.value,os()},os()}function sm(t){const e=ks[t];return`<section class="full-study">
  <h3><span>Full study</span> · <span>${D0[e.fit]}</span></h3>
  <h4>${A(e.heading[0])}</h4>
  <p>${A(e.verdict[0])}</p>
  <details>
    <summary>Check the comparison ${w("ChevronDown",15)}</summary>
    <p>${A(e.gap[0])}</p>
    <h3>What the study measured</h3><p>${A(e.finding[0])}</p>
    <h3>What remains open</h3><p>${A(e.limit[0])}</p>
    <a class="review-index" href="#read/${t}/evidence">Read this passage in context ${w("ArrowRight",16)}</a>
  </details>
  <footer>
    <a target="_blank" rel="noopener noreferrer" href="${A(e.url)}" translate="no" lang="${e.lang}">${A(e.title)} ${w("ExternalLink",14)}</a>
    <small translate="no">${A(e.author)} · ${e.year} · ${A(e.journal)}</small>
    <small><span>${O0[e.version]}</span> · <span translate="no">${e.lang.toUpperCase()} · <a target="_blank" rel="noopener noreferrer" href="https://doi.org/${A(e.doi)}">DOI ${A(e.doi)}</a></span></small>
    <small>${A(e.locator[0])}</small>
  </footer>
  </section>`}function f0(t,e,n){return`<div><strong>${t}</strong>${e.map((a,r)=>`<span class="${n===r?"rated":""}"><b>${r}</b> ${a}</span>`).join("")}</div>`}function om(t,e){const n=ya.get(t.id),a=B0(n);return`<h2 tabindex="-1">${A(n.title)}</h2>
 <h3>The objection</h3><p>${A(n.objection)}</p>
 <h3>${n.gap||n.evidence?"What the earlier reading missed":"What the earlier reading covered"}</h3>
 <p>${A(n.diagnosis)}</p>
 <h3>Revised answer</h3><p class="review-reply">${A(n.reply)}</p>
 <a class="review-index" href="#read/${t.id}/review">Jump to the new section ${w("ArrowRight",16)}</a>
 ${sm(t.id)}
 <div class="claim-question"><h3>What would help decide?</h3><p>${A(n.test)}</p></div>
 <nav class="claim-links">
 <a href="#read/debate-${t.id}">${w("BookOpen",16)} Read as article</a>
 <a class="claim-primary" href="#read/${t.id}">Read the full argument ${w("ArrowRight",16)}</a>
 <a href="#claims/${t.id}">${w("ArrowLeft",16)} ${A(t.title)}</a>
 </nav>
 <details class="claim-source">
 <summary>${w("BookOpen",17)}<span>Compare two studies</span>${w("ChevronDown",16)}</summary>
 ${a.map(r=>e(r,!0)).join("")}
 </details>
 <details class="claim-source review-method">
 <summary>${w("LayoutGrid",17)}<span>How we chose the cases</span><small translate="no">${n.gap} + ${n.evidence}</small>${w("ChevronDown",16)}</summary>
 <p>${po[0]}</p>
 <section>${f0("Impact on the argument",cd,n.gap)}${f0("Gap in the evidence",dd,n.evidence)}</section>
 ${po.slice(1).map(r=>`<p>${A(r)}</p>`).join("")}
 </details>`}const _n=w("ArrowRight",16),v0=t=>String(t).padStart(2,"0"),Rn=(t,e)=>(e?"#claims/"+e.id+"/":"#claims/")+t.id,lm=matchMedia("(max-width: 760px)");let bt="",Vt="",Xt="",Kt,g0;const b0=["All claims",pa,or,...mn.filter(t=>t!==or&&t!==pa)],y0=[{id:"costs",label:"All"},...q0];function $i(t,e){return`<div class="claim-study">
      <strong>${A(t.title)}</strong>
      ${e&&/abstract/i.test(t.locator)?`<span class="abstract-note">${L0.has(t.url)?"Abstract cited earlier, full text checked here":"Abstract cited earlier"}</span>`:""}
      <a target="_blank" rel="noopener noreferrer" href="${A(t.url).replaceAll('"',"&quot;")}" translate="no">${A(t.author)} · ${A(t.year)} ${w("ExternalLink",14)}</a>
      <small>${A(t.locator)}</small>
      <p>${A(t.finding)}</p><p>${A(t.limit)}</p>
      ${e?`<a href="#archive/${t.id}">${w("Landmark",16)} Check the evidence ${_n}</a>`:`<a href="#note/${t.notes[0]}">${w("Brain",15)} Related question ${_n}</a>`}
    </div>`}function cm(t,e,n){const a=R0.find(m=>m.id===t.id),r=ot.find(m=>m.id===t.record),{comparison:i}=t,s=i&&ot.find(m=>m.id===i.record),l=e.indexOf(t),c=m=>{const f=e[(l+m+e.length)%e.length];return`<a href="${Rn(f,n)}" aria-label="${m<0?"Previous claim":"Next claim"}">${m<0?w("ArrowLeft",17):_n}</a>`},h=`<div class="claim-tools">
    <span class="claim-subject">${A(t.subject)}</span>
    <div>${e.length>1?c(-1)+'<small translate="no">'+v0(l+1)+" / "+v0(e.length)+"</small>"+c(1):""}
    <button id="copy-claim" aria-label="Copy case link" title="Copy case link">${w("Link",17)}</button></div>
  </div>`;return n?h+om(t,$i):h+`<h2 tabindex="-1">${A(t.title)}</h2>
  <h3>The strongest case</h3>
  <p>${A(t.defense)}</p>
  <h3>${s?"What the evidence shows":"Where it falls short"}</h3>
  <p>${A(t.reply??a.answer)}</p>
  <div class="claim-question"><h3>A question to press</h3><p>${A(t.question)}</p></div>
  <a class="claim-objection" href="${Rn(t,Ti[0])}"><small>New evidence</small><span>${A(ya.get(t.id).title)}</span>${_n}</a>
  <nav class="claim-links">
    <a class="claim-primary" href="#read/${t.id}">Read the full argument ${_n}</a>
    ${s?`<a href="#note/${r.notes[0]}">${w("Brain",15)} Related question</a>`:`<a href="#archive/${r.id}">${w("Landmark",16)} Check the evidence</a>`}
  </nav>
  <details class="claim-source">
    <summary>${w("BookOpen",17)}<span>${s?"Compare two studies":"Source and limitations"}</span>${w("ChevronDown",16)}</summary>
    ${t.comparison?`<p class="claim-compare">${A(t.comparison.guide)}</p>`:""}
    ${$i(r,!!s)}
    ${s?$i(s,!0):""}
  </details>`}function dm(t,e){const n=v("#copy-claim");n.onclick=async()=>{const a=new URL(location.href);a.hash=Rn(t,e);try{await navigator.clipboard.writeText(a.href),n.innerHTML=w("Check",17),n.setAttribute("aria-label","Case link copied"),window.setTimeout(()=>{n.innerHTML=w("Link",17),n.setAttribute("aria-label","Copy case link")},1600)}catch{window.prompt(n.title,a.href)}}}function so(t,e){const n=Ti.find(C=>C.id===t),a=C=>ya.get(C.id);function r(){const C=od(bt,Xt,Kt);return n?C.filter(N=>n.includes(a(N))&&(!Vt||(Vt==="abstract"?B0(a(N)).some(O=>/abstract/i.test(O.locator)):ks[N.id].fit===Vt))).sort((N,O)=>Jr(a(O))-Jr(a(N))):C}let i=_0.get(n?e:t);(n!==g0||!i||!r().includes(i))&&(Kt=q0.find(C=>C.id===t)?.id,bt=t==="history"?or:t==="costs"||Kt?pa:"",Xt=Vt=""),g0=n,v("#main").innerHTML=`<div class="cortex wrap claim-guide">
  <div class="claim-mast">
    <div><a class="up-link" href="${n?"#claims":"#brain/questions"}">${w("ArrowLeft",15)} ${n?"Debate guide":"All questions"}</a>
      <h1>${n?"Counterarguments":"Socialism &amp; the state"}</h1>
      <p>${n?ud:"Claims are paraphrases. Follow each argument to the original sources."}</p>
      ${n?"":`<a class="review-index" href="#claims/review">Counterarguments ${_n}</a>`}
    </div>
    <div class="claim-art" aria-hidden="true">${dn("courts")}</div>
  </div>
  <div class="claim-groups" role="group" aria-label="Debate claims">
    ${b0.map(C=>`<button data-group="${mn.indexOf(C)}">${A(C)}</button>`).join("")}
    <select aria-label="Debate claims">${b0.map(C=>`<option value="${mn.indexOf(C)}">${A(C)}</option>`).join("")}</select>
  </div>
  <div class="claim-columns">
   <aside>
    ${n?`<nav class="review-tabs" aria-label="Counterarguments">${Ti.map(C=>`<a href="#claims/${C.id}" ${n===C?'aria-current="page"':""}><span>${C.label}</span><b translate="no">${Array.from(ya.values()).filter(C.includes).length}</b></a>`).join("")}</nav>`:""}
    <nav class="claim-topics" aria-label="Who pays?" hidden>
      ${y0.map(C=>`<a href="#claims/${C.id}">${A(C.label)}</a>`).join("")}
    </nav>
    ${n?`<select id="study-fit" aria-label="Relevance to the objection">
      <option value="">All study types</option>
      ${Object.entries(D0).map(([C,N])=>`<option value="${C}">${N}</option>`).join("")}
      <option value="abstract">Abstract cited earlier</option>
    </select>`:""}
    <div class="claim-search">
     ${w("Search",18)}
     <input id="query" type="search" aria-label="Find a claim" placeholder="Search claims or names…" autocomplete="off">
     <button id="browse-claims" aria-controls="claim-list" aria-expanded="false" aria-label="Browse claims">${w("LayoutGrid",19)}</button>
    </div>
    <nav id="claim-list" aria-label="Debate claims"></nav>
   </aside>
   <article id="claim-detail" aria-live="polite"></article>
  </div>
 </div>`;const s=v("#query");s.value=Xt;const l=v("#claim-list"),c=v("#claim-detail"),h=v("#browse-claims"),m=document.querySelectorAll(".claim-groups button"),f=v(".claim-groups select"),b=v(".claim-topics"),g=document.querySelector("#study-fit");g&&(g.onchange=()=>{Vt=g.value,k(!0),T(!0)});const k=C=>{h.setAttribute("aria-expanded",String(C)),l.classList.toggle("expanded",C)};function T(C=!1){g&&(g.value=Vt),f.value=String(mn.indexOf(bt)),m.forEach(E=>E.setAttribute("aria-pressed",String((mn[Number(E.dataset.group)]??"")===bt))),b.hidden=!!n||bt!==pa,b.querySelectorAll("a").forEach((E,B)=>E.setAttribute("aria-current",y0[B].id===(Kt??"costs")?"page":"false"));const N=r();if((!i||!N.includes(i))&&(i=N[0]),C){const E=bt===pa?"#claims/"+(Kt??"costs"):bt===or?"#claims/history":"";history.replaceState({...history.state,fromLink:null},"",n?i?Rn(i,n):"#claims/"+n.id:!Xt&&E&&i===N[0]?E:i?Rn(i):"#claims")}if(l.innerHTML=N.map(E=>`<a class="claim-row" href="${Rn(E,n)}" ${i===E?'aria-current="page"':""}>
    <small>${A(E.subject)}${n?`<b translate="no">${Jr(a(E))} / 4</b>`:""}</small><span>${A(n?a(E).title:E.title)}</span></a>`).join(""),!i){c.innerHTML='<div class="claim-empty"><p>No matching claims.</p><button>Clear filters</button></div>',v(".claim-empty button").onclick=()=>{Vt=bt=Xt=s.value="",Kt=void 0,k(!1),T(!0)};return}const O=l.querySelector("[aria-current]");lm.matches||(l.scrollTop=Math.max(0,O.offsetTop-l.clientHeight/2+O.offsetHeight/2)),c.innerHTML=cm(i,N,n),dm(i,n)}h.onclick=()=>k(!l.classList.contains("expanded")),l.onclick=C=>{C.target.closest("a")&&k(!1)},s.onfocus=()=>k(!0),s.oninput=()=>{Xt=s.value,k(!0),T(!0)},s.onkeydown=C=>{C.key==="Escape"&&k(!1),C.key==="Enter"&&i&&(k(!1),v("#claim-detail h2").focus())};function S(C){bt=mn[C]??"",Kt=void 0,Xt=s.value="",i=void 0,k(!1),T(!0)}m.forEach(C=>C.onclick=()=>S(Number(C.dataset.group))),f.onchange=()=>S(Number(f.value)),T()}const Yr={"Historical document":["Historical documents","ScrollText"],"Historical study":["Historical studies","Landmark"],Paper:["Papers","FileText"],Statistics:["Statistics","ChartNoAxesColumn"]},yc=new Map(Ia.map(t=>[t.id,t])),um=Object.keys(Yr);let na="",aa="";function Si(t){return t.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replaceAll("þ","th").replaceAll("ð","d").replaceAll("ø","o").replaceAll("æ","ae").replace(/[^a-z0-9]+/g," ").trim()}function ls(t,e){return`<a class="archive-source" href="${A(t.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">
    ${e} ${w("ExternalLink",15)}<span class="archive-hidden"> for ${A(t.title)} (opens in a new tab)</span>
  </a>`}function wc(){return`<nav class="archive-more" aria-label="More reading">
    <a href="#sources">${w("BookOpen",16)} Full bibliography</a>
    <a href="#library">${w("LibraryBig",16)} Essay library</a>
  </nav>`}function hm(t){return`<li class="archive-entry">
    <a class="archive-summary" href="#archive/${t.id}">
      <span class="archive-meta">
        <time>${A(t.year)}</time>
        <span>${w(Yr[t.kind][1],15)} ${t.kind}</span>
      </span>
      <span class="archive-description">
        <strong>${A(t.title)} ${w("ArrowRight",18)}</strong>
        <span>${A(t.author)}</span>
      </span>
    </a>
    ${ls(t,"Source")}
  </li>`}function pm(){const t=ot.map(i=>{const s=i.notes.map(c=>yc.get(c)?.title),l=Si([i.title,i.author,i.year,i.kind,i.locator,i.finding,i.limit,i.series?.unit,...i.series?.values.flat()??[],...i.notes,...s].join(" "));return{record:i,text:l}});v("#main").innerHTML=`<div class="archive wrap">
    <div class="archive-heading">
      <h1>Evidence archive</h1>
      ${wc()}
    </div>
    <p class="archive-intro">Trace an argument to the original source and see what the evidence can establish.</p>
    <div class="archive-toolbar">
      <div class="archive-finder" role="search">
        ${w("Search",18)}<input type="search" id="archive-query" placeholder="Search by topic, author, or year" aria-label="Search the archive" autocomplete="off">
        <button id="archive-empty" aria-label="Clear search">${w("X",16)}</button>
      </div>
      <nav class="archive-cases" aria-label="Historical case notes">
        <span>Historical cases</span>
        <a href="#note/cospaia">Cospaia ${w("ArrowUpRight",15)}</a>
        <a href="#note/iceland">Iceland ${w("ArrowUpRight",15)}</a>
      </nav>
    </div>
    <div class="archive-controls">
      <div class="archive-filters" role="group" aria-label="Record type">
        <button data-category="">All</button>
        ${um.map(i=>`<button data-category="${i}">${Yr[i][0]}</button>`).join("")}
      </div>
      <span id="archive-count" role="status"></span>
    </div>
    <ul class="archive-list"></ul>
    <div class="archive-none" hidden>
      <p>No records match these filters.</p>
      <button id="archive-reset">${w("RotateCcw",15)} Reset filters</button>
    </div>
  </div>`;const e=v("#archive-query"),n=document.querySelectorAll(".archive-filters button"),a=()=>{const i=Si(na).split(" ").filter(Boolean),s=t.filter(({record:l,text:c})=>(!aa||aa===l.kind)&&i.every(h=>c.includes(h)||Si(qn(l.title)).includes(h)));n.forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.category===aa))),v("#archive-empty").hidden=!na,v("#archive-count").textContent=`${s.length} ${s.length===1?"record":"records"}`,v(".archive-list").innerHTML=s.map(({record:l})=>hm(l)).join(""),v(".archive-none").hidden=s.length>0};e.value=na,e.oninput=()=>{na=e.value,a()};const r=()=>{na=e.value="",a(),e.focus()};v("#archive-empty").onclick=r,v("#archive-reset").onclick=()=>{aa="",r()},n.forEach(i=>{i.onclick=()=>{aa=i.dataset.category,a()}}),a()}function mm({unit:t,values:e}){const n=Math.max(...e.map(([,c])=>c))||1,a=Math.max(...e.map(([,c])=>String(c).split(".")[1]?.length??0)),r=c=>new Intl.NumberFormat(c,{minimumFractionDigits:a,maximumFractionDigits:a}),i=r("en-US"),s=r("cs-CZ");return`<figure class="archive-comparison" style="--value-width:${Math.max(5,i.format(n).length,s.format(n).length)}ch">
    <figcaption>${A(t)}</figcaption>
    <dl>${e.map(([c,h])=>`<div>
      <dt>${A(c)}</dt>
      <dd><span aria-hidden="true"><i style="width:${h/n*100}%"></i></span>
        <bdi data-cs="${s.format(h)}">${i.format(h)}</bdi>
      </dd>
    </div>`).join("")}</dl>
  </figure>`}function fm(t){if(!t.series)return"";const n=[["Group","Value","Measure","Author","Year","Source URL","Location","Limit"],...t.series.values.map(([a,r])=>[a,String(r),t.series.unit,t.author,t.year,t.url,t.locator,t.limit])].map(a=>a.map(r=>'"'+r.replaceAll('"','""')+'"').join(",")).join(`\r
`);return`<a download="${t.id}.csv" class="read-link" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(n)}">${w("Download",16)} Download data (.csv)</a>`}function vm(t){const e=$r.get(t.id)??[],n=L0.get(t.url),a=t.notes.map(r=>yc.get(r)).filter(r=>r!==void 0);v("#main").innerHTML=`<article id="${t.id}" class="archive archive-record wrap">
    <div class="archive-heading">
      <a href="#archive">${w("ArrowLeft",17)} Evidence archive</a>
      ${wc()}
    </div>
    <div class="archive-label">${w(Yr[t.kind][1],17)} ${t.kind} <span>·</span> ${A(t.year)}</div>
    <h1>${A(t.title)}</h1>
    <p class="archive-author">${A(t.author)}</p>
    <a class="reading-link" href="#read/evidence-${t.id}">${w("BookOpen",16)} Read as article</a>
    <div class="archive-body">
      <div>
        <section>
          <h2>What the source tells us</h2>
          <p>${A(t.finding)}</p>
        </section>
        ${t.series?mm(t.series)+fm(t):""}
        <section>
          <h2>Limits of the evidence</h2>
          <p>${A(t.limit)}</p>
        </section>
      </div>
      <aside>
        <div class="archive-locator">
          <h2>Where to look</h2>
          <p>${A(t.locator)}</p>
          ${ls(t,"Open source")}
          ${n?`<h2>Full study</h2><p>${A(n.locator[0])}</p>
            ${n.url===t.url?"":ls({...t,url:n.url},"Full study")}
            <a class="review-index" href="#claims/review/${n.id}">${A(n.heading[0])} ${w("ArrowRight",16)}</a>`:""}
        </div>
        <nav class="archive-related" aria-label="Related arguments">
          ${e.length?`<h2>Argument studies</h2>${e.map(([r,i])=>`<a href="#studies/${r}">${A(i)} ${w("ArrowRight",16)}</a>`).join("")}`:""}
          <h2>Related questions</h2>
          ${a.map(r=>`<a href="#note/${r.id}">${A(r.title)} ${w("ArrowRight",16)}</a>`).join("")}
        </nav>
      </aside>
    </div>
  </article>`}function oo(t){const e=ot.find(n=>n.id===t);e?vm(e):pm()}let Ea;function gm(t){return t==="studio"&&!Ea?Gc(()=>import("./studio-B8mEodpc.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),import.meta.url).then(e=>{Ea=e}):z0()}const cs=v("#main");let kt="";function Wn(t){Qc(t);const e=Pe(t);if(e)return Ap(e);cs.innerHTML=`<div class="page wrap reader"><div class="crumb"><a href="#library">← Library</a></div>
    <h1>Article unavailable</h1><p class="lead">This article is missing from the local library. If it arrives from Nostr, it will open here automatically.</p><span data-nostr-status></span></div>`}function bm(){document.title=`${document.querySelector("main h1,#model-title")?.textContent||"Library"} · Praxeum`}function ym(){ro(),Gl(),ap(),X1(),ut(),Ea?.leaveStudio(),kt=""}function wm(t,e,n,a){kt=t,xs();const r=e==="simulator"?tt.findIndex(c=>c.id===n):-1,i=e==="simulator"&&ds.find(c=>c.id===n),s=e==="simulator"&&n==="cycle",l=(e==="note"||e==="map")&&Ue(n);if(e==="studio")Ea.showStudio(n,a);else if(e==="studio-wiki")Ip(n);else if(e==="definitions"&&n&&Pe("definition-"+n))Wn("definition-"+n);else if(e==="definitions")jr();else if(e==="brain"&&n==="questions")io();else if(e==="collection")As(n,a);else if(e==="studies")Cs(n);else if(e==="books")to(n);else if(e==="critiques")Qr();else if(e==="claims")so(n,a);else if(e==="debates")Ur();else if(e==="debate")Gr(n,a);else if(l&&e==="note")no(l);else if(l)ao(l);else if(e==="map"||e==="note")bc();else if(e==="tag"&&n)try{gc(decodeURIComponent(n))}catch{location.replace("#brain")}else kt==="brain"?location.replace("#brain"):kt==="archive"?oo(n):e==="read"?Wn(n):i?xd(i,a):r>=0?rp(r):e==="simulator"&&(n==="exit-ledger"||n==="uncertain-choice")?Pd(n,a):e==="simulator"&&n==="rental-access"?Ud(a):s?Z1():e==="simulator"&&n==="road-funding"?F1(a):e==="simulator"&&n==="ecp"?U1():kt==="sources"?oc():kt==="proofs"?lp():ba(kt,n)}window.addEventListener("praxeum-language",()=>{if(document.body.classList.contains("at-entrance"))return;const t=z0();if(!t)return w0();t.then(()=>{bs()==="cs"&&(w0(),Yc())})});function w0(){const[t,e,n]=location.hash.slice(1).split("/");if(!(!t||t.startsWith("studio")||document.body.classList.contains("at-entrance"))){if(xs(),t==="brain"&&e==="questions")return io();if(t==="definitions"&&e&&Pe("definition-"+e))return Wn("definition-"+e);if(t==="read"){const a=document.querySelector("#comment-body")?.value,r=cs.querySelector(".reader .lead");Wn(e);const i=cs.querySelector(".reader .lead");r&&i&&(r.setAttribute("data-written",i.getAttribute("data-written")??"en"),r.replaceChildren(...i.childNodes),i.replaceWith(r));const s=document.querySelector("#comment-body");s&&a&&(s.value=a),us()}else if(t==="library"||t==="saved")ba(t,e);else if(t==="note"||t==="map"){const a=Ue(e);ro(),a&&(t==="note"?no(a):ao(a))}else(Ai("cs").size||Ai("en").size)&&(t==="studies"&&e?Cs(e):t==="books"&&e?to(e):t==="archive"&&e?oo(e):t==="collection"&&e?As(e,n):t==="claims"?so(e,n):t==="debate"?Gr(e,n):t==="debates"?Ur():t==="critiques"&&Qr())}}window.addEventListener("nostr-content",t=>{const[e,n,a]=location.hash.slice(1).split("/");if(!e||document.body.classList.contains("at-entrance"))return;const r=t.detail,i=n&&e==="read"?Pe(n):void 0;if(r&&xs(),e==="read"&&(!r||i===Pe(n)))return wr(n);if(e==="definitions"&&n&&!r)return wr("definition-"+n);if(!r)return;if(e==="brain"&&n==="questions")return io();if(e==="definitions"&&n)return Pe("definition-"+n)?Wn("definition-"+n):jr();if(e==="studio-wiki")return;if(e==="studio")return Ea?.refreshStudio();const s=document.activeElement,l=document.querySelector("#query"),c=s instanceof HTMLInputElement||s instanceof HTMLTextAreaElement?s:null,h=window.scrollY;if(e==="read")Wn(n);else if(e==="studies")Cs(n);else if(e==="books")to(n);else if(e==="archive")oo(n);else if(e==="collection")As(n,a);else if(e==="claims")so(n,a);else if(e==="debate")Gr(n,a);else if(e==="debates")Ur();else if(e==="critiques")Qr();else if(e==="sources"){if(oc(),l?.value){const m=document.querySelector("#query");m.value=l.value,m.dispatchEvent(new Event("input"))}}else if(e==="library"||e==="saved")ba(e,n);else if(e==="note"||e==="map"){const m=Ue(n);ro(),m?e==="note"?no(m):ao(m):bc()}else if(e==="tag"&&n)try{gc(decodeURIComponent(n))}catch{return}else return;if(c?.id&&!c.isConnected){const m=document.getElementById(c.id);m?.focus({preventScroll:!0}),c.selectionStart!==null&&m?.setSelectionRange(c.selectionStart,c.selectionEnd)}window.scrollTo(0,h),us(),bm()});document.addEventListener("click",t=>{const e=t.target.closest("button,a");if(!e)return;const{save:n,anchor:a,theoremId:r,up:i}=e.dataset;if(n&&(Vc(n),kt==="saved"&&ba("saved")),r&&sp(r),i!==void 0&&window.scrollTo(0,0),a){t.preventDefault();const s=document.getElementById(a);if(s){document.querySelectorAll(".return-link").forEach(c=>c.hidden=!0);const l=s.querySelector(".return-link");l&&(l.hidden=!1,l.onclick=()=>{l.hidden=!0,e.focus({preventScroll:!0}),e.scrollIntoView({block:"center"})}),s.tabIndex=-1,s.focus({preventScroll:!0}),s.scrollIntoView({block:"start"})}}e.getAttribute("href")==="#library"&&(document.querySelector("#grid")||e.classList.contains("wordmark"))&&(ld(),location.hash==="#library"&&ba(kt))});const Nm=Object.freeze(Object.defineProperty({__proto__:null,leave:ym,prepare:gm,show:wm},Symbol.toStringTag,{value:"Module"}));export{Np as a,Cp as b,Tp as f,Nm as p};
