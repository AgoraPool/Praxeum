const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./studio-K6TOmhXQ.js","./index-C-p3kyKW.js","./index-Cfuddt2o.css","./czech-BtakRX4M.js","./review-DEfqxxhW.js","./view-igtvXPso.js","./saved-Bqvndbex.js","./live-DwVXAh-W.js","./view-BtfYTEDN.css","./repository-BioAeHm_.js","./links-DJlItaHf.js","./links-klWj29Fl.css","./studio-CrH6NpaJ.css"])))=>i.map(i=>d[i]);
import{b as $o,e as Ve,$ as w,i as x,a as C,d as pa,m as aa,s as yt,c as wi,t as vl,p as bl,l as gl,n as hn,f as yl,g as xi,h as hs,w as ki,j as Yn,k as So,o as at,q as wl,v as Gn,r as xl,u as kl,x as $l,y as $i,z as fr,A as Sl,B as Al,C as Tl,D as Cl,E as Si,F as Ea,G as Ga,H as Ao,I as To,J as xn,K as Ia,L as ra,M as Co,N as Nl,O as No,P as Ml,Q as El,_ as Il,R as _l,S as Rl,T as ps}from"./index-C-p3kyKW.js";import{saveButton as wt,changeSaved as ql}from"./saved-Bqvndbex.js";import{t as Xe,c as kn,m as je,h as Mo,a as Ai,e as Eo,b as Io,d as _o,f as Ro,r as Ll,s as zl,i as Ol,o as Bl,g as Dl,j as Ti,k as Fl,l as Hl,n as qo,p as _a,q as ia,u as Pl,v as Lo,w as jl,x as ms,y as Ut,z as zo,A as Oo,B as Wl,C as Gl,D as Bo,E as Un,F as Ra,G as nn,H as Ul,I as Do,J as Fo,K as Ua,L as Ql,M as Ci,N as Ni,O as Vn,P as Dr,Q as Yl}from"./view-igtvXPso.js";import{r as Xn,f as Mi,t as Vl,a as Ho,b as fs,i as Xl,s as Kl,c as Po,v as Zl,d as Fr,e as Jl,p as vr}from"./review-DEfqxxhW.js";import{r as br,a as vs,d as Ln,b as an,t as ec,c as bs,e as tc}from"./live-DwVXAh-W.js";import"./links-DJlItaHf.js";const nc={"orchard-sale":[0],"gallery-gifts":[1],"award-limit":[0],"wage-bargain":[0]},Fe=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," "),ac=t=>(t>0?"+":"")+Fe(t),ut=(t,e)=>{const n=w("#"+t);n.textContent!==e&&(n.textContent=e)};function Hr(t,e){if(e.length!==t.axes.length)return;let n=0;for(const[a,r]of t.axes.entries()){const i=r.indexOf(e[a]);if(i<0)return;n=n*r.length+i}return t.rows[n]}function rc(t){const e=kn[t];return`<div class="investigation-totals" aria-live="polite">
    <div><span>${e.results[2]}</span><strong id="case-difference" translate="no"></strong></div>
    <div><span>${e.results[3]}</span><strong id="case-extra" translate="no"></strong></div>
    </div>
    <div class="investigation-key">${e.results.slice(0,2).map((n,a)=>`<span>${n} <b id="case-value-${a}" translate="no"></b></span>`).join("")}</div>
    <svg id="case-plot" viewBox="0 0 540 192" aria-hidden="true" translate="no"></svg>
    <label class="investigation-axis"><span>Plot against</span><select id="case-axis">${e.labels.map((n,a)=>`<option value="${a}">${n}</option>`).join("")}</select></label>`}function ic(t,e,n){const a=t.axes[n],r=a.map(S=>{const T=e.slice();return T[n]=S,Hr(t,T)}),i=r.flatMap(S=>S.slice(0,2)),o=Math.min(0,...i),l=Math.max(0,...i),c=Math.max(1,Math.ceil((l-o)/4)),h=Math.floor(o/c)*c,m=Math.max(h+c,Math.ceil(l/c)*c),f=S=>45+469*S/(a.length-1),y=S=>158-145*(S-h)/(m-h),b=a.indexOf(e[n]),$=Array.from({length:1+(m-h)/c},(S,T)=>h+T*c),A=new Set(Array.from({length:5},(S,T)=>Math.round(T*(a.length-1)/4)));w("#case-plot").innerHTML=`<g fill="currentColor">
    ${$.map(S=>`<path d="M45 ${y(S)}h469" stroke="${S===0?"#b9af97":"var(--line)"}"/><text x="37" y="${y(S)+4}" text-anchor="end">${Fe(S)}</text>`).join("")}
    ${[...A].map(S=>`<text x="${f(S)}" y="181" text-anchor="middle">${Fe(a[S])}</text>`).join("")}</g>
    <path d="M${f(b)} 6V159" stroke="currentColor" stroke-dasharray="3 4"/>
    ${[1,0].map(S=>`<polyline fill="none" stroke="${S?"var(--ink)":"#b37a0c"}" stroke-width="${S?3:2.6}" points="${r.map((T,N)=>`${f(N)},${y(T[S])}`).join(" ")}"/>
      <circle cx="${f(b)}" cy="${y(r[b][S])}" r="${S?6:4.5}" stroke="var(--white)" fill="${S?"var(--ink)":"#b37a0c"}"/>`).join("")}`}function sc(t){const{results:e}=kn[t];return t==="reading-rights"?`<div class="rank-count"><span>Compatible rankings</span><strong id="case-count"></strong></div>
  <svg class="case-cycle" viewBox="0 0 360 176" aria-hidden="true">
    <defs><marker id="case-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#aa7214"/></marker></defs>
    <path class="cycle-edge" d="M145 48 94 118"/><path class="cycle-edge" d="M266 118 215 48"/><path class="cycle-edge" d="M116 142H244"/>
    ${["Nobody","Ada","Ben"].map((n,a)=>`<g transform="translate(${[180,65,295][a]} ${[26,142,142][a]})"><rect x="-47" y="-22" width="94" height="44" rx="22"/><text y="6" text-anchor="middle">${n}</text></g>`).join("")}
  </svg>
  <div class="rank-title">Best to worst</div>
  <div id="case-orders" aria-live="polite"></div>`:`<h2>In this example</h2><dl class="logic-findings" aria-live="polite">${e.map((n,a)=>`<div><dt>${n}</dt><dd id="case-rule-${a}"></dd></div>`).join("")}</dl>`}const oc=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function lc(t,e,n){return t==="reading-rights"?(ut("case-count",Fe(n[0])+" / 6"),document.querySelectorAll(".cycle-edge").forEach((a,r)=>a.classList.toggle("on",!!e[r])),w("#case-orders").innerHTML=oc.map((a,r)=>n[r+1]?`<div>${a.map(i=>`<span>${kn[t].results[i]}</span>`).join(" › ")}</div>`:"").join("")||"<span>No consistent ranking</span>",Math.min(2,n[0])):(n.forEach((a,r)=>{const i=w("#case-rule-"+r);i.classList.toggle("yes",!!a),i.innerHTML=x(a?"Check":"Minus",15)+`<span>${a?"Applies":"Does not apply"}</span>`}),t==="invited-route"?n[2]?2:n[1]?1:0:t==="repair-invoice"?n[1]?2:n[2]?1:0:n[1]?2:n[3]?1:0)}function cc(t,e=""){const{id:n,note:a,article:r,proof:i}=t,o=Xe.investigations[n],l=kn[n],c=o.axes.every(E=>E.length===2),h=$o.find(E=>E.id===a),m=Ve.find(E=>E.notes.includes(a)&&E.notes[0]===a),f=e.match(/^(-?\d{1,3})-(-?\d{1,3})-(-?\d{1,3})(?:-(-?\d{1,3}))?$/)?.slice(1).filter(E=>E!=null).map(Number),y=f&&Hr(o,f)?f:l.presets[0][1];w("#main").innerHTML=`<div class="page wrap lab investigation">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${h.topic} ${wt(n)}</div>
    <h1>${l.title}</h1>
    <p class="lab-intro">${l.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">
        ${c?sc(n):rc(n)}
        <p id="case-verdict" role="status"></p>
      </section>
      <section class="lab-inputs">
        <h2>Change assumptions</h2>
        <div class="lab-cases">${l.presets.map(([E],z)=>`<button data-example="${z}">${E}</button>`).join("")}</div>
        ${l.labels.map((E,z)=>{const P=o.axes[z];return c?`<label class="case-toggle"><span>${E}</span><input type="checkbox" id="case-${z}"></label>`:`<label for="case-${z}"><span>${E}</span><output for="case-${z}" id="case-n-${z}" translate="no"></output></label>
             <input id="case-${z}" type="range" min="${P[0]}" step="${P[1]-P[0]}" max="${P[P.length-1]}">`}).join("")}
        <div class="case-share"><span>${c?"Stated assumptions":"Hypothetical figures"}</span>
        <button id="case-copy">${x("Link",14)} <span>Copy scenario</span></button></div>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${l.method}</p>
        ${c?"":'<div id="case-equation" translate="no"></div>'}
        <h3>What remains open</h3><p>${l.limit}</p>
      </details>
      <button data-theorem-id="${i}">${x("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">
      <a href="#note/${a}">The original question ${x("ArrowRight",15)}</a>
      <a href="#read/${r}">Read the analysis ${x("ArrowRight",15)}</a>
      ${m?`<a href="#archive/${C(m.id)}">Evidence behind the article ${x("ArrowRight",15)}</a>`:""}
    </nav>
  </div>`;const b=l.labels.map((E,z)=>w("#case-"+z)),$=document.querySelectorAll(".investigation [data-example]"),A=w("#case-copy span"),S=()=>b.map(E=>c?Number(E.checked):E.valueAsNumber),T=()=>Number(w("#case-axis").value);function N(){const E=S(),z=Hr(o,E);if($.forEach((V,U)=>V.setAttribute("aria-pressed",String(l.presets[U][1].every((j,be)=>j===E[be])))),A.textContent="Copy scenario",c){ut("case-verdict",l.explain[lc(n,E,z)]);return}b.forEach((V,U)=>{const[j,be]=[Number(V.min),Number(V.max)],ge=Fe(E[U])+(nc[n]?.includes(U)?"%":"");V.style.setProperty("--pos",(E[U]-j)*100/(be-j)+"%"),V.setAttribute("aria-valuetext",ge),ut("case-n-"+U,ge)});const[P,I,O]=z,D=P-I;ut("case-value-0",Fe(P)),ut("case-value-1",Fe(I)),ut("case-difference",ac(D)),ut("case-extra",Fe(O)),ut("case-verdict",l.explain[1+Math.sign(D)]),ut("case-equation",`${Fe(P)} − ${I<0?"("+Fe(I)+")":Fe(I)} = ${Fe(D)}`),ic(o,E,T())}function B(E){b.forEach((z,P)=>{c?z.checked=!!E[P]:z.valueAsNumber=E[P]}),N()}if(b.forEach(E=>E.oninput=N),$.forEach((E,z)=>E.onclick=()=>B(l.presets[z][1])),!c){w("#case-axis").onchange=N;const E=document.querySelector("#case-plot");E.onclick=z=>{const P=E.getBoundingClientRect(),I=((z.clientX-P.left)*540/P.width-45)/469,O=T(),D=o.axes[O];b[O].valueAsNumber=D[Math.round(Math.max(0,Math.min(1,I))*(D.length-1))],N()}}w("#case-copy").onclick=async()=>{const E=new URL(location.href);E.hash="simulator/"+n+"/"+S().join("-");try{await navigator.clipboard.writeText(E.href),A.textContent="Copied"}catch{window.prompt(A.textContent||"",E.href)}},B(y)}const we=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," ");function xe(t,e){const n=w("#"+t);n.textContent!==e&&(n.textContent=e)}const dc={title:"Should the workshop expand?",intro:"A small workshop can earn a sure 4,000 Kč or expand. Set its profit in each demand scenario and see when three ways of deciding disagree.",controlsTitle:"Your forecast",steps:["Expected profit after expansion","Perfect forecast minus best fixed decision"],cases:[["Cautious",[1,10,20]],["Optimistic",[1,10,60]],["Break-even",[2,6,50]]],controls:[["Weak demand",0,4,1,"Kč"],["Strong demand",5,14,1,"Kč"],["Chance of strong demand",0,100,5,"%"]],figure:`<div class="decision-totals" aria-live="polite">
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
    </div>`,draw([t,e,n]){const a=Xe.ambiguity[t][e-5],[r,i,o,l]=a[n/5],c=(y,b)=>y>b?"Expand":y<b?"Stay small":"Tie";xe("exp-profit",we(r*10)+" Kč"),xe("exp-info",we(i*10)+" Kč"),xe("dec-first",`${100-n}% × ${we(t*1e3)} + ${n}% × ${we(e*1e3)} = ${we(r*10)} Kč`);const h=(100-n)*4+n*e;xe("dec-second",`${we(h*10)} − ${we(Math.max(400,r)*10)} = ${we(i*10)} Kč`),xe("exp-rule",c(r,400)),xe("exp-floor",c(t,4)),xe("exp-regret",c(o,l)),xe("max-regret",we(l*1e3)+" / "+we(o*1e3)+" Kč");const m=y=>51+4.4*y,f=y=>157-y/10;w("#decision-plot").innerHTML=`<g fill="currentColor">
      ${[0,400,800,1200,1400].map(y=>`<path d="M51 ${f(y)}h440" stroke="var(--line)"/><text x="43" y="${f(y)+4}" text-anchor="end">${we(y*10)}</text>`).join("")}
      ${[0,25,50,75,100].map(y=>`<text x="${m(y)}" y="179" text-anchor="middle">${y}%</text>`).join("")}</g>
      <path d="M${m(n)} 10V157" stroke="currentColor" stroke-dasharray="3 4"/>
      <path d="M51 ${f(400)}h440" stroke="var(--ink)" stroke-width="2"/>
      <polyline stroke="#ad7916" fill="none" stroke-width="2.6" points="${a.map(([y],b)=>`${m(b*5)},${f(y)}`).join(" ")}"/>
      <circle cx="${m(n)}" cy="${f(400)}" r="6" fill="var(--ink)"/>
      <circle cx="${m(n)}" cy="${f(r)}" r="4.5" stroke="var(--white)" fill="#ad7916"/>`},notes:["These are hypothetical profits in Kč. Expected profit weights each outcome by your stated chance. It assumes a risk-neutral owner. The graph varies that chance while holding both payoffs fixed.","The second rule chooses the higher guaranteed profit. The third minimizes the largest missed gain relative to the better decision in each state. Both rules retain both scenarios even at a forecast of 0% or 100%. Only pure choices are allowed.","A perfect forecast lets you expand only in strong demand. Its value is the most a risk-neutral owner would pay before learning the outcome. The calculation cannot supply a probability, measure the value of basic science or choose your decision rule."],proof:"Ambiguity.weighted_tradeoff",extraProofs:[["Ambiguity.minimax_choice","Compare regrets"],["Ambiguity.fee_limit","Maximum forecast fee"],["Ambiguity.disagreement","When rules disagree"]],reading:[["read/robust-choice","Choosing under uncertainty"],["note/uncertainty","One-off events"],["read/science-funding","Funding discovery"]]};function uc(){return`<svg class="districts" viewBox="0 0 539 46" aria-hidden="true">
    ${Array.from({length:12},(t,e)=>`<g transform="translate(${e*45} 0)" stroke="currentColor" fill="currentColor">
      <path d="M2 41h40M4 38h36M5 18h34L22 6Z" stroke-width="1.7"/>
      <path d="M9 35V21m9 14V21m8 14V21m9 14V21" stroke-width="5"/>
      <path d="M13 16 22 10 31 16Z" stroke="var(--white)" stroke-width=".8" fill="none"/>
    </g>`).join("")}
  </svg>`}const hc={title:"Who pays when a region leaves?",intro:"Twelve equally populated districts share assets worth 120 million Kč and debt of 72 million Kč. Can each side keep the same net wealth per person?",controlsTitle:"Departing region",steps:["Transfer from the departing region in millions of Kč. A negative result reverses the payment.","Cash needed beyond the limit, in millions of Kč"],cases:[["Asset rich",[4,60,24]],["Proportional",[4,40,24]],["Debt heavy",[4,20,36]]],controls:[["Districts leaving",1,11,1," / 12"],["Assets assigned",0,120,10,""],["Debt assigned",0,72,6,""]],figure:`<div class="decision-totals" aria-live="polite">
      <div><span id="pay-direction"></span><strong id="pay-amount"></strong></div>
      <div><span>Cash shortfall</span><strong id="pay-short"></strong></div>
    </div>
    <div class="decision-key"><span>Departing</span><span>Remaining</span></div>
    ${uc()}
    <div class="share"><span>Assets</span><div><i id="share-assets"></i></div></div>
    <div class="share"><span>Debt</span><div><i id="share-debt"></i></div></div>
    <table class="decision-ledger">
      <thead><tr><th>Millions of Kč</th><th scope="col">Departing</th><th scope="col">Remaining</th></tr></thead>
      <tbody>${["Opening net assets","Required change","Target net assets"].map((t,e)=>`<tr><th scope="row">${t}</th><td id="net-${e}-a"></td><td id="net-${e}-b"></td></tr>`).join("")}</tbody>
    </table>
    <p id="pay-status" role="status"></p>`,draw([t,e,n]){const[a,r,i,o,l]=Xe.division[t-1][e/10][n/6],c=Math.max(0,Math.abs(i)-12);xe("pay-direction",i>0?"Departing region pays":i<0?"Remaining region pays":"No payment required"),xe("pay-amount",we(Math.abs(i))),xe("pay-short",we(c)),xe("dec-first",`${e} − ${n} − (4 × ${t}) = ${we(i)}`),xe("dec-second",`max(0, ${Math.abs(i)} − 12) = ${c}`),xe("pay-status",c?"The payer needs more cash or a different division of assets.":"The payment fits the cash limit."),document.querySelectorAll(".districts g").forEach((h,m)=>h.classList.toggle("leaving",m<t)),w("#share-assets").style.width=100*e/120+"%",w("#share-debt").style.width=100*n/72+"%",[[a,r],[-i,i],[o,l]].forEach((h,m)=>h.forEach((f,y)=>xe(`net-${m}-${y?"b":"a"}`,(m===1&&f>0?"+":"")+we(f))))},notes:["All values are in millions of Kč. Each district gets a target of four, its share of total net assets. Take the assets assigned to the departing region, subtract its debt, then subtract its target. A positive remainder goes to the remaining region. A negative one reverses the payment.","Each side can pay at most 12 in cash. This is a separate liquidity constraint. The last row shows the target even if the transfer cannot be made. A different asset split may remove the need for cash.","This hypothetical settlement assumes agreed valuations, transferable claims and no transaction costs. It leaves creditor consent, restitution, minority rights and the justice of equal shares open. It does not reconstruct the Czech and Slovak settlement."],proof:"Division.unique_payment",extraProofs:[["Division.cash_constraint","Cash constraint"],["Division.swap_sides","Reverse the split"],["Division.conservation","Conservation of net assets"]],reading:[["read/dividing-assets","The Czechoslovak split"],["note/secession","Secession and dissent"],["read/orderly-exit","Transition and restitution"]]};function pc(t,e=""){const n=t==="uncertain-choice",a=n?dc:hc;w("#main").innerHTML=`<div class="page wrap lab decision">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${n?"Economics":"Law"} ${wt(t)}</div>
    <h1>${a.title}</h1>
    <p class="lab-intro">${a.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">${a.figure}</section>
      <section class="lab-inputs">
        <h2>${a.controlsTitle}</h2>
        <div class="lab-cases">${a.cases.map(([y],b)=>`<button data-decision-case="${b}">${y}</button>`).join("")}</div>
        ${a.controls.map(([y,b,$,A],S)=>`<label for="dec-${S}"><span>${y}</span><output id="dec-${S}-value" for="dec-${S}" translate="no"></output></label>
          <input type="range" min="${b}" max="${$}" step="${A}" id="dec-${S}">`).join("")}
        <div class="decision-limit">${n?'<span>Maximum regret, expand / stay small</span><b translate="no" id="max-regret"></b>':"<span>Cash limit per side</span><b>12</b><span>Millions of Kč</span>"}</div>
        <button id="decision-copy">${x("Link",15)} <span>Copy scenario</span></button>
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
        ${a.notes.slice(1).map(y=>`<p>${y}</p>`).join("")}
        <div class="decision-proofs">${a.extraProofs.map(([y,b])=>`<button data-theorem-id="${y}">${x("CodeXml",16)} ${b}</button>`).join("")}</div>
      </details>
      <button data-theorem-id="${a.proof}">${x("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">${a.reading.map(([y,b])=>`<a href="#${y}">${b} ${x("ArrowRight",15)}</a>`).join("")}</nav>
  </div>`;const r=a.controls.map((y,b)=>w("#dec-"+b)),i=document.querySelectorAll("[data-decision-case]"),o=()=>r.map(y=>y.valueAsNumber),l=w("#decision-copy span");function c(){const y=o();r.forEach((b,$)=>{const[,A,S,,T]=a.controls[$];b.style.setProperty("--pos",(y[$]-A)*100/(S-A)+"%");const N=T==="Kč"?we(y[$]*1e3)+" Kč":y[$]+T;xe(b.id+"-value",N),b.setAttribute("aria-valuetext",N)}),i.forEach((b,$)=>b.setAttribute("aria-pressed",String(a.cases[$][1].every((A,S)=>A===y[S])))),l.textContent="Copy scenario",a.draw(y)}function h(y){r.forEach((b,$)=>b.valueAsNumber=y[$]),c()}r.forEach(y=>y.oninput=c),i.forEach((y,b)=>y.onclick=()=>h(a.cases[b][1])),w("#decision-copy").onclick=async()=>{const y=new URL(location.href);y.hash="simulator/"+t+"/"+o().join("-");try{await navigator.clipboard.writeText(y.href),l.textContent="Copied"}catch{window.prompt(l.textContent||"",y.href)}};const m=e.split("-").map(Number),f=/^\d{1,3}-\d{1,3}-\d{1,3}$/.test(e)&&a.controls.every(([,y,b,$],A)=>m[A]>=y&&m[A]<=b&&(m[A]-y)%$===0);h(f?m:a.cases[0][1])}const rn=[["Fewer openings",12,4,9],["Same access",12,4,16],["More openings",6,3,21]],Pr=[["renewals","Extra renewals",20],["withdrawals","Homes leaving the rental pool",10],["additions","New rental homes",30]];function mc(){return`<svg class="rental-street" aria-hidden="true" viewBox="0 0 688 174" fill="none" stroke="#92876e" stroke-width=".75">
    <defs><pattern id="rent-hatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0"/></pattern></defs>
    ${Array.from({length:13},(e,n)=>{const a=[134,147,139,145,131,141,148][n%7],r=n%3!==1,i=Array.from({length:10},(o,l)=>{const c=l%2?31:9,h=a-39-Math.floor(l/2)*22;return`<g transform="translate(${c} ${h})"><rect class="pane" width="12" height="15" rx=".7"/><path d="M-1 16h14M6 0v15M0 5H12" /></g>`}).join("");return`<g transform="translate(${6+52*n} ${166-a})">
      <path fill="#f3ecdc" d="M0 0h52v${a}H0Z"/>
      <path fill="url(#rent-hatch)" d="${r?"M0 0L26 -16L52 0Z":"M0 0L5 -12H47L52 0Z"}"/>
      ${r?'<circle cx="26" cy="-6" r="2.9" fill="#fdf9f1"/>':'<path d="M13 -12v12m26 -12v12M14 -9h24"/>'}
      <path d="M0 3H52M0 ${a-21}h52M4 4V${a}M48 4V${a}"/>
      <path fill="#d2c4a8" d="M19 ${a}v-11a7 7 0 0 1 14 0v11M26 ${a}v-17" />
      ${i}
    </g>`}).join("")}<path d="M0 166H688M4 169H684"/>
  </svg>`}function fc(t){const e=t.split("-").map(Number);return/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(t)&&Pr.every(([,,n],a)=>e[a]<=n)?e:rn[0].slice(1).map(Number)}function vc(t=""){w("#main").innerHTML=`<div class="page wrap rental lab">
    <div class="crumb"><a href="#simulators">Simulators</a> / Housing ${wt("rental-access")}</div>
    <h1>Who can move in?</h1>
    <p class="lab-intro">Start with 100 rental homes. Normally 70 households renew their leases and 30 homes open up. What happens if more tenants stay?</p>
    <div class="lab-grid">
      <section class="lab-figure">
        <div class="rental-result" aria-live="polite" aria-atomic="true">
          <div><h2>Openings for newcomers</h2><strong id="rent-open"></strong><span>30 at baseline</span></div>
          <div><b id="rent-change"></b><span>Change from baseline</span></div>
        </div>
        ${mc()}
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
        <div class="lab-cases">${rn.map(([l],c)=>`<button data-rent-case="${c}">${l}</button>`).join("")}</div>
        ${Pr.map(([l,c,h])=>`<label for="rent-${l}"><span>${c}</span><output id="rent-${l}-value" for="rent-${l}"></output></label>
          <input type="range" min="0" max="${h}" id="rent-${l}">`).join("")}
        <button class="action" id="rent-match">Restore 30 openings</button>
        <button id="rent-reset">${x("RotateCcw",14)} Reset to baseline</button>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>Each window represents one potential rental home. Read from left to right, starting at the bottom of each building. Empty outlines are outside the rental pool. The picture counts units, without tracking individual addresses.</p>
        <p>One household occupies one home. Withdrawals come from homes without a renewal. All additions are ready this period and all remaining units are offered. The sliders describe a hypothetical scenario. They do not estimate how tenants or landlords respond to rent control.</p>
        <p>Openings equal 30 plus new homes, minus withdrawals and extra renewals. Maintaining 30 openings takes exactly one additional rental for each extra renewal and each withdrawal. A larger stock and fewer openings coexist when net additions are positive but smaller than extra renewals.</p>
        <p>The model leaves rents, affordability, displacement and the value of a stable lease open. Compare them in the linked research.</p>
        <button data-theorem-id="Housing.break_even">${x("CodeXml",16)} Construction threshold</button>
      </details>
      <button data-theorem-id="Housing.more_stock_fewer_openings">${x("ShieldCheck",16)} View Lean proof</button>
      <button id="rent-copy">${x("Link",15)} <span>Copy scenario</span></button>
    </div>
    <nav class="rental-reading lab-reading" aria-label="Housing research">
      <a href="#read/rent-control">Who gains from rent control? ${x("ArrowRight",15)}</a>
      <a href="#read/housing-supply">Follow a moving chain ${x("ArrowRight",15)}</a>
      <a href="#read/czech-housing">Czech housing data ${x("ArrowRight",15)}</a>
      <a href="#read/private-zoning">Private zoning ${x("ArrowRight",15)}</a>
    </nav>
  </div>`;const e=Pr.map(([l])=>w("#rent-"+l)),n=document.querySelectorAll(".rental-street .pane"),a=document.querySelectorAll("[data-rent-case]"),r=()=>e.map(l=>l.valueAsNumber);function i(){const[l,c,h]=r(),[m,f,y,b]=Xe.housing[l][c][h];for(const $ of e)$.style.setProperty("--pos",100*$.valueAsNumber/Number($.max)+"%"),w("#"+$.id+"-value").textContent=$.value;a.forEach(($,A)=>$.setAttribute("aria-pressed",String(rn[A][1]===l&&rn[A][2]===c&&rn[A][3]===h))),n.forEach(($,A)=>$.setAttribute("data-home",A<f?"stay":A<m?"open":"out")),w("#rent-open").textContent=String(y),w("#rent-change").textContent=(y>30?"+":"")+(y-30),w("#rent-stay").textContent=String(f),w("#rent-free").textContent=String(y),w("#rent-stock").textContent=String(m),w("#rent-threshold").textContent=String(b),w("#rent-interpret").textContent=h===b?b===0?"The block matches the baseline.":"Construction exactly offsets withdrawals and extra renewals.":h>b?"New homes more than offset withdrawals and extra renewals.":m>100?"The block has more rental homes, yet fewer are available to newcomers.":m===100?"The block has the same number of rental homes, but more households stay.":"The rental pool shrinks and fewer homes become available.",w("#rent-copy span").textContent="Copy scenario"}function o(l){e.forEach((c,h)=>c.valueAsNumber=l[h]),i()}e.forEach(l=>l.oninput=i),a.forEach((l,c)=>l.onclick=()=>o(rn[c].slice(1).map(Number))),w("#rent-reset").onclick=()=>o([0,0,0]),w("#rent-match").onclick=()=>{const[l,c]=r();o([l,c,Xe.housing[l][c][0][3]])},w("#rent-copy").onclick=async()=>{const l=new URL(location.href);l.hash="simulator/rental-access/"+r().join("-");const c=w("#rent-copy span");try{await navigator.clipboard.writeText(l.href),c.textContent="Copied"}catch{window.prompt(c.textContent||"",l.href)}},o(fc(t))}const bc=`import Std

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
`,gc=`import Std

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
`,yc=`import Std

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
`,wc=`import Std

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
`,xc=`import Std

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
`,kc=`import Std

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
`,$c=`import Std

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
`,Sc=`import Std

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
`,Ac=`import Std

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
`,Tc=`import Economics.Marginal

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
`,Cc=`import Std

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
`,Nc=`import Economics.Calculation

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
`,Mc=`import Std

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
`,Ec=`import Std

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
`,Ic=`import Std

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
`,_c=`import Std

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
`,Rc=`import Std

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
`,qc=`import Std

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
`,Lc=`import Std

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
`,zc=`import Std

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
`,Oc=`import Std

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
`,Bc=`import Std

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
`;class R extends Error{constructor(e,n){var a="KaTeX parse error: "+e,r,i,o=n&&n.loc;if(o&&o.start<=o.end){var l=o.lexer.input;r=o.start,i=o.end,r===l.length?a+=" at end of input: ":a+=" at position "+(r+1)+": ";var c=l.slice(r,i).replace(/[^]/g,"$&̲"),h;r>15?h="…"+l.slice(r-15,r):h=l.slice(0,r);var m;i+15<l.length?m=l.slice(i,i+15)+"…":m=l.slice(i),a+=h+c+m}super(a),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,R.prototype),this.position=r,r!=null&&i!=null&&(this.length=i-r),this.rawMessage=e}}var Dc=/([A-Z])/g,Fc=t=>t.replace(Dc,"-$1").toLowerCase(),Hc={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},Pc=/[&><"']/g,$e=t=>String(t).replace(Pc,e=>Hc[e]),Ca=t=>t.type==="ordgroup"||t.type==="color"?t.body.length===1?Ca(t.body[0]):t:t.type==="font"?Ca(t.body):t,jc=new Set(["mathord","textord","atom"]),xt=t=>jc.has(Ca(t).type),Wc=t=>{var e=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);return e?e[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1])?null:e[1].toLowerCase():"_relative"},jr={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:t=>"#"+t},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(t,e)=>(e.push(t),e)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:t=>Math.max(0,t),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:t=>Math.max(0,t),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:t=>Math.max(0,t),cli:"-e, --max-expand <n>",cliProcessor:t=>t==="Infinity"?1/0:parseInt(t)},globalGroup:{type:"boolean",cli:!1}};function Gc(t){if(typeof t!="string")return t.enum[0];switch(t){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function Uc(t){if(t.default!==void 0)return t.default;var e=Array.isArray(t.type)?t.type[0]:t.type;return Gc(e)}function Qc(t,e,n,a){var r=n[e];t[e]=r!==void 0?a.processor?a.processor(r):r:Uc(a)}class Ei{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var n of Object.keys(jr)){var a=jr[n];a&&Qc(this,n,e,a)}}reportNonstrict(e,n,a){var r=this.strict;if(typeof r=="function"&&(r=r(e,n,a)),!(!r||r==="ignore")){if(r===!0||r==="error")throw new R("LaTeX-incompatible input and strict mode is set to 'error': "+(n+" ["+e+"]"),a);r==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]"))}}useStrictBehavior(e,n,a){var r=this.strict;if(typeof r=="function")try{r=r(e,n,a)}catch{r="error"}return!r||r==="ignore"?!1:r===!0||r==="error"?!0:r==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]")),!1)}isTrusted(e){if("url"in e&&e.url&&!e.protocol){var n=Wc(e.url);if(n==null)return!1;e.protocol=n}var a=typeof this.trust=="function"?this.trust(e):this.trust;return!!a}}class At{constructor(e,n,a){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=n,this.cramped=a}sup(){return Je[Yc[this.id]]}sub(){return Je[Vc[this.id]]}fracNum(){return Je[Xc[this.id]]}fracDen(){return Je[Kc[this.id]]}cramp(){return Je[Zc[this.id]]}text(){return Je[Jc[this.id]]}isTight(){return this.size>=2}}var Ii=0,qa=1,pn=2,ft=3,Kn=4,He=5,$n=6,Me=7,Je=[new At(Ii,0,!1),new At(qa,0,!0),new At(pn,1,!1),new At(ft,1,!0),new At(Kn,2,!1),new At(He,2,!0),new At($n,3,!1),new At(Me,3,!0)],Yc=[Kn,He,Kn,He,$n,Me,$n,Me],Vc=[He,He,He,He,Me,Me,Me,Me],Xc=[pn,ft,Kn,He,$n,Me,$n,Me],Kc=[ft,ft,He,He,Me,Me,Me,Me],Zc=[qa,qa,ft,ft,He,He,Me,Me],Jc=[Ii,qa,pn,ft,pn,ft,pn,ft],Q={DISPLAY:Je[Ii],TEXT:Je[pn],SCRIPT:Je[Kn],SCRIPTSCRIPT:Je[$n]},Wr=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function ed(t){for(var e=0;e<Wr.length;e++)for(var n=Wr[e],a=0;a<n.blocks.length;a++){var r=n.blocks[a];if(t>=r[0]&&t<=r[1])return n.name}return null}var Na=[];Wr.forEach(t=>t.blocks.forEach(e=>Na.push(...e)));function jo(t){for(var e=0;e<Na.length;e+=2)if(t>=Na[e]&&t<=Na[e+1])return!0;return!1}var me=t=>t+" "+t,en=80,td=function(e,n){return"M95,"+(622+e+n)+`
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
M`+(834+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},nd=function(e,n){return"M263,"+(601+e+n)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},ad=function(e,n){return"M983 "+(10+e+n)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},rd=function(e,n){return"M424,"+(2398+e+n)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+n+`
h400000v`+(40+e)+"h-400000z"},id=function(e,n){return"M473,"+(2713+e+n)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+n+"h400000v"+(40+e)+"H1017.7z"},sd=function(e){var n=e/2;return"M400000 "+e+" H0 L"+n+" 0 l65 45 L145 "+(e-80)+" H400000z"},od=function(e,n,a){var r=a-54-n-e;return"M702 "+(e+n)+"H400000"+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+n+"H400000v"+(40+e)+"H742z"},ld=function(e,n,a){n=1e3*n;var r="";switch(e){case"sqrtMain":r=td(n,en);break;case"sqrtSize1":r=nd(n,en);break;case"sqrtSize2":r=ad(n,en);break;case"sqrtSize3":r=rd(n,en);break;case"sqrtSize4":r=id(n,en);break;case"sqrtTall":r=od(n,en,a)}return r},cd=function(e,n){switch(e){case"⎜":return me("M291 0 H417 V"+n+" H291z");case"∣":return me("M145 0 H188 V"+n+" H145z");case"∥":return me("M145 0 H188 V"+n+" H145z")+me("M367 0 H410 V"+n+" H367z");case"⎟":return me("M457 0 H583 V"+n+" H457z");case"⎢":return me("M319 0 H403 V"+n+" H319z");case"⎥":return me("M263 0 H347 V"+n+" H263z");case"⎪":return me("M384 0 H504 V"+n+" H384z");case"⏐":return me("M312 0 H355 V"+n+" H312z");case"‖":return me("M257 0 H300 V"+n+" H257z")+me("M478 0 H521 V"+n+" H478z");default:return""}},gs={doubleleftarrow:`M262 157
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
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:me("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:me("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:me("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:me("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:me("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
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
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:me("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:me("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:me("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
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
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},dd=function(e,n){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v1759 v84 h347 v-84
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
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function ud(t){return"toText"in t}class Nn{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){for(var e="",n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e}toText(){return this.children.map(e=>{if(ud(e))return e.toText();throw new Error("Expected MathDomNode with toText, got "+e.constructor.name)}).join("")}}var Gr={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},hd={ex:!0,em:!0,mu:!0},Wo=function(e){return typeof e!="string"&&(e=e.unit),e in Gr||e in hd||e==="ex"},ie=function(e,n){var a;if(e.unit in Gr)a=Gr[e.unit]/n.fontMetrics().ptPerEm/n.sizeMultiplier;else if(e.unit==="mu")a=n.fontMetrics().cssEmPerMu;else{var r;if(n.style.isTight()?r=n.havingStyle(n.style.text()):r=n,e.unit==="ex")a=r.fontMetrics().xHeight;else if(e.unit==="em")a=r.fontMetrics().quad;else throw new R("Invalid unit: '"+e.unit+"'");r!==n&&(a*=r.sizeMultiplier/n.sizeMultiplier)}return Math.min(e.number*a,n.maxSize)},L=function(e){return+e.toFixed(4)+"em"},_t=function(e){return e.filter(n=>n).join(" ")},_i=function(e){var n="";for(var a of Object.keys(e)){var r=e[a];r!==void 0&&(n+=Fc(a)+":"+r+";")}return n},Go=function(e,n,a){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=a||{},n){n.style.isTight()&&this.classes.push("mtight");var r=n.getColor();r&&(this.style.color=r)}},Uo=function(e){var n=document.createElement(e);n.className=_t(this.classes),Object.assign(n.style,this.style);for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n},pd=/[\s"'>/=\x00-\x1f]/,Qo=function(e){var n="<"+e;this.classes.length&&(n+=' class="'+$e(_t(this.classes))+'"');var a=_i(this.style);a&&(n+=' style="'+$e(a)+'"');for(var r of Object.keys(this.attributes)){if(pd.test(r))throw new R("Invalid attribute name '"+r+"'");n+=" "+r+'="'+$e(this.attributes[r])+'"'}n+=">";for(var i=0;i<this.children.length;i++)n+=this.children[i].toMarkup();return n+="</"+e+">",n};class Mn{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,Go.call(this,e,a,r),this.children=n||[]}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return Uo.call(this,"span")}toMarkup(){return Qo.call(this,"span")}}class Qa{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Go.call(this,n,r),this.children=a||[],this.setAttribute("href",e)}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return Uo.call(this,"a")}toMarkup(){return Qo.call(this,"a")}}class md{constructor(e,n,a){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=n,this.src=e,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=a}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement("img");return e.src=this.src,e.alt=this.alt,e.className="mord",Object.assign(e.style,this.style),e}toMarkup(){var e='<img src="'+$e(this.src)+'"'+(' alt="'+$e(this.alt)+'"'),n=_i(this.style);return n&&(e+=' style="'+$e(n)+'"'),e+="'/>",e}}var fd={î:"ı̂",ï:"ı̈",í:"ı́",ì:"ı̀"};class ze{constructor(e,n,a,r,i,o,l,c){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=n||0,this.depth=a||0,this.italic=r||0,this.skew=i||0,this.width=o||0,this.classes=l||[],this.style=c||{},this.maxFontSize=0;var h=ed(this.text.charCodeAt(0));h&&this.classes.push(h+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=fd[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),n=null;return this.italic>0&&(n=document.createElement("span"),n.style.marginRight=L(this.italic)),this.classes.length>0&&(n=n||document.createElement("span"),n.className=_t(this.classes)),Object.keys(this.style).length>0&&(n=n||document.createElement("span"),Object.assign(n.style,this.style)),n?(n.appendChild(e),n):e}toMarkup(){var e=!1,n="<span";this.classes.length&&(e=!0,n+=' class="',n+=$e(_t(this.classes)),n+='"');var a="";this.italic>0&&(a+="margin-right:"+L(this.italic)+";"),a+=_i(this.style),a&&(e=!0,n+=' style="'+$e(a)+'"');var r=$e(this.text);return e?(n+=">",n+=r,n+="</span>",n):r}}class vt{constructor(e,n){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=n||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var n of Object.keys(this.attributes))e+=" "+n+'="'+$e(this.attributes[n])+'"';e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</svg>",e}}class Rt{constructor(e,n){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=n}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"path");return this.alternate?n.setAttribute("d",this.alternate):n.setAttribute("d",gs[this.pathName]),n}toMarkup(){return this.alternate?'<path d="'+$e(this.alternate)+'"/>':'<path d="'+$e(gs[this.pathName])+'"/>'}}class Ur{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"line");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);return n}toMarkup(){var e="<line";for(var n of Object.keys(this.attributes))e+=" "+n+'="'+$e(this.attributes[n])+'"';return e+="/>",e}}function vd(t){if(t instanceof ze)return t;throw new Error("Expected symbolNode but got "+String(t)+".")}function bd(t){if(t instanceof Mn)return t;throw new Error("Expected span<HtmlDomNode> but got "+String(t)+".")}var gd=t=>t instanceof Mn||t instanceof Qa||t instanceof Nn,et={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},ma={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},ys={Å:"A",Ð:"D",Þ:"o",å:"a",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};function yd(t,e){et[t]=e}function Ri(t,e,n){if(!et[e])throw new Error("Font metrics not found for font: "+e+".");var a=t.charCodeAt(0),r=et[e][a];if(!r&&t[0]in ys&&(a=ys[t[0]].charCodeAt(0),r=et[e][a]),!r&&n==="text"&&jo(a)&&(r=et[e][77]),r)return{depth:r[0],height:r[1],italic:r[2],skew:r[3],width:r[4]}}var gr={};function wd(t){var e;if(t>=5?e=0:t>=3?e=1:e=2,!gr[e]){var n=gr[e]={cssEmPerMu:ma.quad[e]/18};for(var a in ma)ma.hasOwnProperty(a)&&(n[a]=ma[a][e])}return gr[e]}var te={math:{},text:{}};function s(t,e,n,a,r,i){te[t][r]={font:e,group:n,replace:a},i&&a&&(te[t][a]=te[t][r])}var d="math",M="text",u="main",v="ams",ne="accent-token",H="bin",Ee="close",En="inner",W="mathord",he="op-token",Oe="open",sa="punct",g="rel",kt="spacing",k="textord";s(d,u,g,"≡","\\equiv",!0);s(d,u,g,"≺","\\prec",!0);s(d,u,g,"≻","\\succ",!0);s(d,u,g,"∼","\\sim",!0);s(d,u,g,"⊥","\\perp");s(d,u,g,"⪯","\\preceq",!0);s(d,u,g,"⪰","\\succeq",!0);s(d,u,g,"≃","\\simeq",!0);s(d,u,g,"∣","\\mid",!0);s(d,u,g,"≪","\\ll",!0);s(d,u,g,"≫","\\gg",!0);s(d,u,g,"≍","\\asymp",!0);s(d,u,g,"∥","\\parallel");s(d,u,g,"⋈","\\bowtie",!0);s(d,u,g,"⌣","\\smile",!0);s(d,u,g,"⊑","\\sqsubseteq",!0);s(d,u,g,"⊒","\\sqsupseteq",!0);s(d,u,g,"≐","\\doteq",!0);s(d,u,g,"⌢","\\frown",!0);s(d,u,g,"∋","\\ni",!0);s(d,u,g,"∝","\\propto",!0);s(d,u,g,"⊢","\\vdash",!0);s(d,u,g,"⊣","\\dashv",!0);s(d,u,g,"∋","\\owns");s(d,u,sa,".","\\ldotp");s(d,u,sa,"⋅","\\cdotp");s(d,u,sa,"⋅","·");s(M,u,k,"⋅","·");s(d,u,k,"#","\\#");s(M,u,k,"#","\\#");s(d,u,k,"&","\\&");s(M,u,k,"&","\\&");s(d,u,k,"ℵ","\\aleph",!0);s(d,u,k,"∀","\\forall",!0);s(d,u,k,"ℏ","\\hbar",!0);s(d,u,k,"∃","\\exists",!0);s(d,u,k,"∇","\\nabla",!0);s(d,u,k,"♭","\\flat",!0);s(d,u,k,"ℓ","\\ell",!0);s(d,u,k,"♮","\\natural",!0);s(d,u,k,"♣","\\clubsuit",!0);s(d,u,k,"℘","\\wp",!0);s(d,u,k,"♯","\\sharp",!0);s(d,u,k,"♢","\\diamondsuit",!0);s(d,u,k,"ℜ","\\Re",!0);s(d,u,k,"♡","\\heartsuit",!0);s(d,u,k,"ℑ","\\Im",!0);s(d,u,k,"♠","\\spadesuit",!0);s(d,u,k,"§","\\S",!0);s(M,u,k,"§","\\S");s(d,u,k,"¶","\\P",!0);s(M,u,k,"¶","\\P");s(d,u,k,"†","\\dag");s(M,u,k,"†","\\dag");s(M,u,k,"†","\\textdagger");s(d,u,k,"‡","\\ddag");s(M,u,k,"‡","\\ddag");s(M,u,k,"‡","\\textdaggerdbl");s(d,u,Ee,"⎱","\\rmoustache",!0);s(d,u,Oe,"⎰","\\lmoustache",!0);s(d,u,Ee,"⟯","\\rgroup",!0);s(d,u,Oe,"⟮","\\lgroup",!0);s(d,u,H,"∓","\\mp",!0);s(d,u,H,"⊖","\\ominus",!0);s(d,u,H,"⊎","\\uplus",!0);s(d,u,H,"⊓","\\sqcap",!0);s(d,u,H,"∗","\\ast");s(d,u,H,"⊔","\\sqcup",!0);s(d,u,H,"◯","\\bigcirc",!0);s(d,u,H,"∙","\\bullet",!0);s(d,u,H,"‡","\\ddagger");s(d,u,H,"≀","\\wr",!0);s(d,u,H,"⨿","\\amalg");s(d,u,H,"&","\\And");s(d,u,g,"⟵","\\longleftarrow",!0);s(d,u,g,"⇐","\\Leftarrow",!0);s(d,u,g,"⟸","\\Longleftarrow",!0);s(d,u,g,"⟶","\\longrightarrow",!0);s(d,u,g,"⇒","\\Rightarrow",!0);s(d,u,g,"⟹","\\Longrightarrow",!0);s(d,u,g,"↔","\\leftrightarrow",!0);s(d,u,g,"⟷","\\longleftrightarrow",!0);s(d,u,g,"⇔","\\Leftrightarrow",!0);s(d,u,g,"⟺","\\Longleftrightarrow",!0);s(d,u,g,"↦","\\mapsto",!0);s(d,u,g,"⟼","\\longmapsto",!0);s(d,u,g,"↗","\\nearrow",!0);s(d,u,g,"↩","\\hookleftarrow",!0);s(d,u,g,"↪","\\hookrightarrow",!0);s(d,u,g,"↘","\\searrow",!0);s(d,u,g,"↼","\\leftharpoonup",!0);s(d,u,g,"⇀","\\rightharpoonup",!0);s(d,u,g,"↙","\\swarrow",!0);s(d,u,g,"↽","\\leftharpoondown",!0);s(d,u,g,"⇁","\\rightharpoondown",!0);s(d,u,g,"↖","\\nwarrow",!0);s(d,u,g,"⇌","\\rightleftharpoons",!0);s(d,v,g,"≮","\\nless",!0);s(d,v,g,"","\\@nleqslant");s(d,v,g,"","\\@nleqq");s(d,v,g,"⪇","\\lneq",!0);s(d,v,g,"≨","\\lneqq",!0);s(d,v,g,"","\\@lvertneqq");s(d,v,g,"⋦","\\lnsim",!0);s(d,v,g,"⪉","\\lnapprox",!0);s(d,v,g,"⊀","\\nprec",!0);s(d,v,g,"⋠","\\npreceq",!0);s(d,v,g,"⋨","\\precnsim",!0);s(d,v,g,"⪹","\\precnapprox",!0);s(d,v,g,"≁","\\nsim",!0);s(d,v,g,"","\\@nshortmid");s(d,v,g,"∤","\\nmid",!0);s(d,v,g,"⊬","\\nvdash",!0);s(d,v,g,"⊭","\\nvDash",!0);s(d,v,g,"⋪","\\ntriangleleft");s(d,v,g,"⋬","\\ntrianglelefteq",!0);s(d,v,g,"⊊","\\subsetneq",!0);s(d,v,g,"","\\@varsubsetneq");s(d,v,g,"⫋","\\subsetneqq",!0);s(d,v,g,"","\\@varsubsetneqq");s(d,v,g,"≯","\\ngtr",!0);s(d,v,g,"","\\@ngeqslant");s(d,v,g,"","\\@ngeqq");s(d,v,g,"⪈","\\gneq",!0);s(d,v,g,"≩","\\gneqq",!0);s(d,v,g,"","\\@gvertneqq");s(d,v,g,"⋧","\\gnsim",!0);s(d,v,g,"⪊","\\gnapprox",!0);s(d,v,g,"⊁","\\nsucc",!0);s(d,v,g,"⋡","\\nsucceq",!0);s(d,v,g,"⋩","\\succnsim",!0);s(d,v,g,"⪺","\\succnapprox",!0);s(d,v,g,"≆","\\ncong",!0);s(d,v,g,"","\\@nshortparallel");s(d,v,g,"∦","\\nparallel",!0);s(d,v,g,"⊯","\\nVDash",!0);s(d,v,g,"⋫","\\ntriangleright");s(d,v,g,"⋭","\\ntrianglerighteq",!0);s(d,v,g,"","\\@nsupseteqq");s(d,v,g,"⊋","\\supsetneq",!0);s(d,v,g,"","\\@varsupsetneq");s(d,v,g,"⫌","\\supsetneqq",!0);s(d,v,g,"","\\@varsupsetneqq");s(d,v,g,"⊮","\\nVdash",!0);s(d,v,g,"⪵","\\precneqq",!0);s(d,v,g,"⪶","\\succneqq",!0);s(d,v,g,"","\\@nsubseteqq");s(d,v,H,"⊴","\\unlhd");s(d,v,H,"⊵","\\unrhd");s(d,v,g,"↚","\\nleftarrow",!0);s(d,v,g,"↛","\\nrightarrow",!0);s(d,v,g,"⇍","\\nLeftarrow",!0);s(d,v,g,"⇏","\\nRightarrow",!0);s(d,v,g,"↮","\\nleftrightarrow",!0);s(d,v,g,"⇎","\\nLeftrightarrow",!0);s(d,v,g,"△","\\vartriangle");s(d,v,k,"ℏ","\\hslash");s(d,v,k,"▽","\\triangledown");s(d,v,k,"◊","\\lozenge");s(d,v,k,"Ⓢ","\\circledS");s(d,v,k,"®","\\circledR");s(M,v,k,"®","\\circledR");s(d,v,k,"∡","\\measuredangle",!0);s(d,v,k,"∄","\\nexists");s(d,v,k,"℧","\\mho");s(d,v,k,"Ⅎ","\\Finv",!0);s(d,v,k,"⅁","\\Game",!0);s(d,v,k,"‵","\\backprime");s(d,v,k,"▲","\\blacktriangle");s(d,v,k,"▼","\\blacktriangledown");s(d,v,k,"■","\\blacksquare");s(d,v,k,"⧫","\\blacklozenge");s(d,v,k,"★","\\bigstar");s(d,v,k,"∢","\\sphericalangle",!0);s(d,v,k,"∁","\\complement",!0);s(d,v,k,"ð","\\eth",!0);s(M,u,k,"ð","ð");s(d,v,k,"╱","\\diagup");s(d,v,k,"╲","\\diagdown");s(d,v,k,"□","\\square");s(d,v,k,"□","\\Box");s(d,v,k,"◊","\\Diamond");s(d,v,k,"¥","\\yen",!0);s(M,v,k,"¥","\\yen",!0);s(d,v,k,"✓","\\checkmark",!0);s(M,v,k,"✓","\\checkmark");s(d,v,k,"ℶ","\\beth",!0);s(d,v,k,"ℸ","\\daleth",!0);s(d,v,k,"ℷ","\\gimel",!0);s(d,v,k,"ϝ","\\digamma",!0);s(d,v,k,"ϰ","\\varkappa");s(d,v,Oe,"┌","\\@ulcorner",!0);s(d,v,Ee,"┐","\\@urcorner",!0);s(d,v,Oe,"└","\\@llcorner",!0);s(d,v,Ee,"┘","\\@lrcorner",!0);s(d,v,g,"≦","\\leqq",!0);s(d,v,g,"⩽","\\leqslant",!0);s(d,v,g,"⪕","\\eqslantless",!0);s(d,v,g,"≲","\\lesssim",!0);s(d,v,g,"⪅","\\lessapprox",!0);s(d,v,g,"≊","\\approxeq",!0);s(d,v,H,"⋖","\\lessdot");s(d,v,g,"⋘","\\lll",!0);s(d,v,g,"≶","\\lessgtr",!0);s(d,v,g,"⋚","\\lesseqgtr",!0);s(d,v,g,"⪋","\\lesseqqgtr",!0);s(d,v,g,"≑","\\doteqdot");s(d,v,g,"≓","\\risingdotseq",!0);s(d,v,g,"≒","\\fallingdotseq",!0);s(d,v,g,"∽","\\backsim",!0);s(d,v,g,"⋍","\\backsimeq",!0);s(d,v,g,"⫅","\\subseteqq",!0);s(d,v,g,"⋐","\\Subset",!0);s(d,v,g,"⊏","\\sqsubset",!0);s(d,v,g,"≼","\\preccurlyeq",!0);s(d,v,g,"⋞","\\curlyeqprec",!0);s(d,v,g,"≾","\\precsim",!0);s(d,v,g,"⪷","\\precapprox",!0);s(d,v,g,"⊲","\\vartriangleleft");s(d,v,g,"⊴","\\trianglelefteq");s(d,v,g,"⊨","\\vDash",!0);s(d,v,g,"⊪","\\Vvdash",!0);s(d,v,g,"⌣","\\smallsmile");s(d,v,g,"⌢","\\smallfrown");s(d,v,g,"≏","\\bumpeq",!0);s(d,v,g,"≎","\\Bumpeq",!0);s(d,v,g,"≧","\\geqq",!0);s(d,v,g,"⩾","\\geqslant",!0);s(d,v,g,"⪖","\\eqslantgtr",!0);s(d,v,g,"≳","\\gtrsim",!0);s(d,v,g,"⪆","\\gtrapprox",!0);s(d,v,H,"⋗","\\gtrdot");s(d,v,g,"⋙","\\ggg",!0);s(d,v,g,"≷","\\gtrless",!0);s(d,v,g,"⋛","\\gtreqless",!0);s(d,v,g,"⪌","\\gtreqqless",!0);s(d,v,g,"≖","\\eqcirc",!0);s(d,v,g,"≗","\\circeq",!0);s(d,v,g,"≜","\\triangleq",!0);s(d,v,g,"∼","\\thicksim");s(d,v,g,"≈","\\thickapprox");s(d,v,g,"⫆","\\supseteqq",!0);s(d,v,g,"⋑","\\Supset",!0);s(d,v,g,"⊐","\\sqsupset",!0);s(d,v,g,"≽","\\succcurlyeq",!0);s(d,v,g,"⋟","\\curlyeqsucc",!0);s(d,v,g,"≿","\\succsim",!0);s(d,v,g,"⪸","\\succapprox",!0);s(d,v,g,"⊳","\\vartriangleright");s(d,v,g,"⊵","\\trianglerighteq");s(d,v,g,"⊩","\\Vdash",!0);s(d,v,g,"∣","\\shortmid");s(d,v,g,"∥","\\shortparallel");s(d,v,g,"≬","\\between",!0);s(d,v,g,"⋔","\\pitchfork",!0);s(d,v,g,"∝","\\varpropto");s(d,v,g,"◀","\\blacktriangleleft");s(d,v,g,"∴","\\therefore",!0);s(d,v,g,"∍","\\backepsilon");s(d,v,g,"▶","\\blacktriangleright");s(d,v,g,"∵","\\because",!0);s(d,v,g,"⋘","\\llless");s(d,v,g,"⋙","\\gggtr");s(d,v,H,"⊲","\\lhd");s(d,v,H,"⊳","\\rhd");s(d,v,g,"≂","\\eqsim",!0);s(d,u,g,"⋈","\\Join");s(d,v,g,"≑","\\Doteq",!0);s(d,v,H,"∔","\\dotplus",!0);s(d,v,H,"∖","\\smallsetminus");s(d,v,H,"⋒","\\Cap",!0);s(d,v,H,"⋓","\\Cup",!0);s(d,v,H,"⩞","\\doublebarwedge",!0);s(d,v,H,"⊟","\\boxminus",!0);s(d,v,H,"⊞","\\boxplus",!0);s(d,v,H,"⋇","\\divideontimes",!0);s(d,v,H,"⋉","\\ltimes",!0);s(d,v,H,"⋊","\\rtimes",!0);s(d,v,H,"⋋","\\leftthreetimes",!0);s(d,v,H,"⋌","\\rightthreetimes",!0);s(d,v,H,"⋏","\\curlywedge",!0);s(d,v,H,"⋎","\\curlyvee",!0);s(d,v,H,"⊝","\\circleddash",!0);s(d,v,H,"⊛","\\circledast",!0);s(d,v,H,"⋅","\\centerdot");s(d,v,H,"⊺","\\intercal",!0);s(d,v,H,"⋒","\\doublecap");s(d,v,H,"⋓","\\doublecup");s(d,v,H,"⊠","\\boxtimes",!0);s(d,v,g,"⇢","\\dashrightarrow",!0);s(d,v,g,"⇠","\\dashleftarrow",!0);s(d,v,g,"⇇","\\leftleftarrows",!0);s(d,v,g,"⇆","\\leftrightarrows",!0);s(d,v,g,"⇚","\\Lleftarrow",!0);s(d,v,g,"↞","\\twoheadleftarrow",!0);s(d,v,g,"↢","\\leftarrowtail",!0);s(d,v,g,"↫","\\looparrowleft",!0);s(d,v,g,"⇋","\\leftrightharpoons",!0);s(d,v,g,"↶","\\curvearrowleft",!0);s(d,v,g,"↺","\\circlearrowleft",!0);s(d,v,g,"↰","\\Lsh",!0);s(d,v,g,"⇈","\\upuparrows",!0);s(d,v,g,"↿","\\upharpoonleft",!0);s(d,v,g,"⇃","\\downharpoonleft",!0);s(d,u,g,"⊶","\\origof",!0);s(d,u,g,"⊷","\\imageof",!0);s(d,v,g,"⊸","\\multimap",!0);s(d,v,g,"↭","\\leftrightsquigarrow",!0);s(d,v,g,"⇉","\\rightrightarrows",!0);s(d,v,g,"⇄","\\rightleftarrows",!0);s(d,v,g,"↠","\\twoheadrightarrow",!0);s(d,v,g,"↣","\\rightarrowtail",!0);s(d,v,g,"↬","\\looparrowright",!0);s(d,v,g,"↷","\\curvearrowright",!0);s(d,v,g,"↻","\\circlearrowright",!0);s(d,v,g,"↱","\\Rsh",!0);s(d,v,g,"⇊","\\downdownarrows",!0);s(d,v,g,"↾","\\upharpoonright",!0);s(d,v,g,"⇂","\\downharpoonright",!0);s(d,v,g,"⇝","\\rightsquigarrow",!0);s(d,v,g,"⇝","\\leadsto");s(d,v,g,"⇛","\\Rrightarrow",!0);s(d,v,g,"↾","\\restriction");s(d,u,k,"‘","`");s(d,u,k,"$","\\$");s(M,u,k,"$","\\$");s(M,u,k,"$","\\textdollar");s(d,u,k,"%","\\%");s(M,u,k,"%","\\%");s(d,u,k,"_","\\_");s(M,u,k,"_","\\_");s(M,u,k,"_","\\textunderscore");s(d,u,k,"∠","\\angle",!0);s(d,u,k,"∞","\\infty",!0);s(d,u,k,"′","\\prime");s(d,u,k,"△","\\triangle");s(d,u,k,"Γ","\\Gamma",!0);s(d,u,k,"Δ","\\Delta",!0);s(d,u,k,"Θ","\\Theta",!0);s(d,u,k,"Λ","\\Lambda",!0);s(d,u,k,"Ξ","\\Xi",!0);s(d,u,k,"Π","\\Pi",!0);s(d,u,k,"Σ","\\Sigma",!0);s(d,u,k,"Υ","\\Upsilon",!0);s(d,u,k,"Φ","\\Phi",!0);s(d,u,k,"Ψ","\\Psi",!0);s(d,u,k,"Ω","\\Omega",!0);s(d,u,k,"A","Α");s(d,u,k,"B","Β");s(d,u,k,"E","Ε");s(d,u,k,"Z","Ζ");s(d,u,k,"H","Η");s(d,u,k,"I","Ι");s(d,u,k,"K","Κ");s(d,u,k,"M","Μ");s(d,u,k,"N","Ν");s(d,u,k,"O","Ο");s(d,u,k,"P","Ρ");s(d,u,k,"T","Τ");s(d,u,k,"X","Χ");s(d,u,k,"¬","\\neg",!0);s(d,u,k,"¬","\\lnot");s(d,u,k,"⊤","\\top");s(d,u,k,"⊥","\\bot");s(d,u,k,"∅","\\emptyset");s(d,v,k,"∅","\\varnothing");s(d,u,W,"α","\\alpha",!0);s(d,u,W,"β","\\beta",!0);s(d,u,W,"γ","\\gamma",!0);s(d,u,W,"δ","\\delta",!0);s(d,u,W,"ϵ","\\epsilon",!0);s(d,u,W,"ζ","\\zeta",!0);s(d,u,W,"η","\\eta",!0);s(d,u,W,"θ","\\theta",!0);s(d,u,W,"ι","\\iota",!0);s(d,u,W,"κ","\\kappa",!0);s(d,u,W,"λ","\\lambda",!0);s(d,u,W,"μ","\\mu",!0);s(d,u,W,"ν","\\nu",!0);s(d,u,W,"ξ","\\xi",!0);s(d,u,W,"ο","\\omicron",!0);s(d,u,W,"π","\\pi",!0);s(d,u,W,"ρ","\\rho",!0);s(d,u,W,"σ","\\sigma",!0);s(d,u,W,"τ","\\tau",!0);s(d,u,W,"υ","\\upsilon",!0);s(d,u,W,"ϕ","\\phi",!0);s(d,u,W,"χ","\\chi",!0);s(d,u,W,"ψ","\\psi",!0);s(d,u,W,"ω","\\omega",!0);s(d,u,W,"ε","\\varepsilon",!0);s(d,u,W,"ϑ","\\vartheta",!0);s(d,u,W,"ϖ","\\varpi",!0);s(d,u,W,"ϱ","\\varrho",!0);s(d,u,W,"ς","\\varsigma",!0);s(d,u,W,"φ","\\varphi",!0);s(d,u,H,"∗","*",!0);s(d,u,H,"+","+");s(d,u,H,"−","-",!0);s(d,u,H,"⋅","\\cdot",!0);s(d,u,H,"∘","\\circ",!0);s(d,u,H,"÷","\\div",!0);s(d,u,H,"±","\\pm",!0);s(d,u,H,"×","\\times",!0);s(d,u,H,"∩","\\cap",!0);s(d,u,H,"∪","\\cup",!0);s(d,u,H,"∖","\\setminus",!0);s(d,u,H,"∧","\\land");s(d,u,H,"∨","\\lor");s(d,u,H,"∧","\\wedge",!0);s(d,u,H,"∨","\\vee",!0);s(d,u,k,"√","\\surd");s(d,u,Oe,"⟨","\\langle",!0);s(d,u,Oe,"∣","\\lvert");s(d,u,Oe,"∥","\\lVert");s(d,u,Ee,"?","?");s(d,u,Ee,"!","!");s(d,u,Ee,"⟩","\\rangle",!0);s(d,u,Ee,"∣","\\rvert");s(d,u,Ee,"∥","\\rVert");s(d,u,g,"=","=");s(d,u,g,":",":");s(d,u,g,"≈","\\approx",!0);s(d,u,g,"≅","\\cong",!0);s(d,u,g,"≥","\\ge");s(d,u,g,"≥","\\geq",!0);s(d,u,g,"←","\\gets");s(d,u,g,">","\\gt",!0);s(d,u,g,"∈","\\in",!0);s(d,u,g,"","\\@not");s(d,u,g,"⊂","\\subset",!0);s(d,u,g,"⊃","\\supset",!0);s(d,u,g,"⊆","\\subseteq",!0);s(d,u,g,"⊇","\\supseteq",!0);s(d,v,g,"⊈","\\nsubseteq",!0);s(d,v,g,"⊉","\\nsupseteq",!0);s(d,u,g,"⊨","\\models");s(d,u,g,"←","\\leftarrow",!0);s(d,u,g,"≤","\\le");s(d,u,g,"≤","\\leq",!0);s(d,u,g,"<","\\lt",!0);s(d,u,g,"→","\\rightarrow",!0);s(d,u,g,"→","\\to");s(d,v,g,"≱","\\ngeq",!0);s(d,v,g,"≰","\\nleq",!0);s(d,u,kt," ","\\ ");s(d,u,kt," ","\\space");s(d,u,kt," ","\\nobreakspace");s(M,u,kt," ","\\ ");s(M,u,kt," "," ");s(M,u,kt," ","\\space");s(M,u,kt," ","\\nobreakspace");s(d,u,kt,"","\\nobreak");s(d,u,kt,"","\\allowbreak");s(d,u,sa,",",",");s(d,u,sa,";",";");s(d,v,H,"⊼","\\barwedge",!0);s(d,v,H,"⊻","\\veebar",!0);s(d,u,H,"⊙","\\odot",!0);s(d,u,H,"⊕","\\oplus",!0);s(d,u,H,"⊗","\\otimes",!0);s(d,u,k,"∂","\\partial",!0);s(d,u,H,"⊘","\\oslash",!0);s(d,v,H,"⊚","\\circledcirc",!0);s(d,v,H,"⊡","\\boxdot",!0);s(d,u,H,"△","\\bigtriangleup");s(d,u,H,"▽","\\bigtriangledown");s(d,u,H,"†","\\dagger");s(d,u,H,"⋄","\\diamond");s(d,u,H,"⋆","\\star");s(d,u,H,"◃","\\triangleleft");s(d,u,H,"▹","\\triangleright");s(d,u,Oe,"{","\\{");s(M,u,k,"{","\\{");s(M,u,k,"{","\\textbraceleft");s(d,u,Ee,"}","\\}");s(M,u,k,"}","\\}");s(M,u,k,"}","\\textbraceright");s(d,u,Oe,"{","\\lbrace");s(d,u,Ee,"}","\\rbrace");s(d,u,Oe,"[","\\lbrack",!0);s(M,u,k,"[","\\lbrack",!0);s(d,u,Ee,"]","\\rbrack",!0);s(M,u,k,"]","\\rbrack",!0);s(d,u,Oe,"(","\\lparen",!0);s(d,u,Ee,")","\\rparen",!0);s(M,u,k,"<","\\textless",!0);s(M,u,k,">","\\textgreater",!0);s(d,u,Oe,"⌊","\\lfloor",!0);s(d,u,Ee,"⌋","\\rfloor",!0);s(d,u,Oe,"⌈","\\lceil",!0);s(d,u,Ee,"⌉","\\rceil",!0);s(d,u,k,"\\","\\backslash");s(d,u,k,"∣","|");s(d,u,k,"∣","\\vert");s(M,u,k,"|","\\textbar",!0);s(d,u,k,"∥","\\|");s(d,u,k,"∥","\\Vert");s(M,u,k,"∥","\\textbardbl");s(M,u,k,"~","\\textasciitilde");s(M,u,k,"\\","\\textbackslash");s(M,u,k,"^","\\textasciicircum");s(d,u,g,"↑","\\uparrow",!0);s(d,u,g,"⇑","\\Uparrow",!0);s(d,u,g,"↓","\\downarrow",!0);s(d,u,g,"⇓","\\Downarrow",!0);s(d,u,g,"↕","\\updownarrow",!0);s(d,u,g,"⇕","\\Updownarrow",!0);s(d,u,he,"∐","\\coprod");s(d,u,he,"⋁","\\bigvee");s(d,u,he,"⋀","\\bigwedge");s(d,u,he,"⨄","\\biguplus");s(d,u,he,"⋂","\\bigcap");s(d,u,he,"⋃","\\bigcup");s(d,u,he,"∫","\\int");s(d,u,he,"∫","\\intop");s(d,u,he,"∬","\\iint");s(d,u,he,"∭","\\iiint");s(d,u,he,"∏","\\prod");s(d,u,he,"∑","\\sum");s(d,u,he,"⨂","\\bigotimes");s(d,u,he,"⨁","\\bigoplus");s(d,u,he,"⨀","\\bigodot");s(d,u,he,"∮","\\oint");s(d,u,he,"∯","\\oiint");s(d,u,he,"∰","\\oiiint");s(d,u,he,"⨆","\\bigsqcup");s(d,u,he,"∫","\\smallint");s(M,u,En,"…","\\textellipsis");s(d,u,En,"…","\\mathellipsis");s(M,u,En,"…","\\ldots",!0);s(d,u,En,"…","\\ldots",!0);s(d,u,En,"⋯","\\@cdots",!0);s(d,u,En,"⋱","\\ddots",!0);s(d,u,k,"⋮","\\varvdots");s(M,u,k,"⋮","\\varvdots");s(d,u,ne,"ˊ","\\acute");s(d,u,ne,"ˋ","\\grave");s(d,u,ne,"¨","\\ddot");s(d,u,ne,"~","\\tilde");s(d,u,ne,"ˉ","\\bar");s(d,u,ne,"˘","\\breve");s(d,u,ne,"ˇ","\\check");s(d,u,ne,"^","\\hat");s(d,u,ne,"⃗","\\vec");s(d,u,ne,"˙","\\dot");s(d,u,ne,"˚","\\mathring");s(d,u,W,"","\\@imath");s(d,u,W,"","\\@jmath");s(d,u,k,"ı","ı");s(d,u,k,"ȷ","ȷ");s(M,u,k,"ı","\\i",!0);s(M,u,k,"ȷ","\\j",!0);s(M,u,k,"ß","\\ss",!0);s(M,u,k,"æ","\\ae",!0);s(M,u,k,"œ","\\oe",!0);s(M,u,k,"ø","\\o",!0);s(M,u,k,"Æ","\\AE",!0);s(M,u,k,"Œ","\\OE",!0);s(M,u,k,"Ø","\\O",!0);s(M,u,ne,"ˊ","\\'");s(M,u,ne,"ˋ","\\`");s(M,u,ne,"ˆ","\\^");s(M,u,ne,"˜","\\~");s(M,u,ne,"ˉ","\\=");s(M,u,ne,"˘","\\u");s(M,u,ne,"˙","\\.");s(M,u,ne,"¸","\\c");s(M,u,ne,"˚","\\r");s(M,u,ne,"ˇ","\\v");s(M,u,ne,"¨",'\\"');s(M,u,ne,"˝","\\H");s(M,u,ne,"◯","\\textcircled");var Yo={"--":!0,"---":!0,"``":!0,"''":!0};s(M,u,k,"–","--",!0);s(M,u,k,"–","\\textendash");s(M,u,k,"—","---",!0);s(M,u,k,"—","\\textemdash");s(M,u,k,"‘","`",!0);s(M,u,k,"‘","\\textquoteleft");s(M,u,k,"’","'",!0);s(M,u,k,"’","\\textquoteright");s(M,u,k,"“","``",!0);s(M,u,k,"“","\\textquotedblleft");s(M,u,k,"”","''",!0);s(M,u,k,"”","\\textquotedblright");s(d,u,k,"°","\\degree",!0);s(M,u,k,"°","\\degree");s(M,u,k,"°","\\textdegree",!0);s(d,u,k,"£","\\pounds");s(d,u,k,"£","\\mathsterling",!0);s(M,u,k,"£","\\pounds");s(M,u,k,"£","\\textsterling",!0);s(d,v,k,"✠","\\maltese");s(M,v,k,"✠","\\maltese");var ws='0123456789/@."';for(var yr=0;yr<ws.length;yr++){var xs=ws.charAt(yr);s(d,u,k,xs,xs)}var ks='0123456789!@*()-=+";:?/.,';for(var wr=0;wr<ks.length;wr++){var $s=ks.charAt(wr);s(M,u,k,$s,$s)}var La="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(var xr=0;xr<La.length;xr++){var fa=La.charAt(xr);s(d,u,W,fa,fa),s(M,u,k,fa,fa)}s(d,v,k,"C","ℂ");s(M,v,k,"C","ℂ");s(d,v,k,"H","ℍ");s(M,v,k,"H","ℍ");s(d,v,k,"N","ℕ");s(M,v,k,"N","ℕ");s(d,v,k,"P","ℙ");s(M,v,k,"P","ℙ");s(d,v,k,"Q","ℚ");s(M,v,k,"Q","ℚ");s(d,v,k,"R","ℝ");s(M,v,k,"R","ℝ");s(d,v,k,"Z","ℤ");s(M,v,k,"Z","ℤ");s(d,u,W,"h","ℎ");s(M,u,W,"h","ℎ");var G;for(var Ae=0;Ae<La.length;Ae++){var se=La.charAt(Ae);G=String.fromCharCode(55349,56320+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56372+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56424+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56580+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56684+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56736+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56788+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56840+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56944+Ae),s(d,u,W,se,G),s(M,u,k,se,G),Ae<26&&(G=String.fromCharCode(55349,56632+Ae),s(d,u,W,se,G),s(M,u,k,se,G),G=String.fromCharCode(55349,56476+Ae),s(d,u,W,se,G),s(M,u,k,se,G))}G="𝕜";s(d,u,W,"k",G);s(M,u,k,"k",G);for(var Dt=0;Dt<10;Dt++){var Tt=Dt.toString();G=String.fromCharCode(55349,57294+Dt),s(d,u,W,Tt,G),s(M,u,k,Tt,G),G=String.fromCharCode(55349,57314+Dt),s(d,u,W,Tt,G),s(M,u,k,Tt,G),G=String.fromCharCode(55349,57324+Dt),s(d,u,W,Tt,G),s(M,u,k,Tt,G),G=String.fromCharCode(55349,57334+Dt),s(d,u,W,Tt,G),s(M,u,k,Tt,G)}var Qr="ÐÞþ";for(var kr=0;kr<Qr.length;kr++){var va=Qr.charAt(kr);s(d,u,W,va,va),s(M,u,k,va,va)}var Yr={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},Ss={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},As={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},xd={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Wt={mathClass:"",textClass:"",font:""},Ts={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},Cs={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},Ns={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Vr={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Xr={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},Ms={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Kr={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},Es=[Yr,Yr,Ss,Ss,As,As,xd,Wt,Wt,Wt,Ts,Ts,Cs,Cs,Ns,Ns,Vr,Vr,Xr,Xr,Ms,Ms,Wt,Wt,Kr,Kr],kd=[Yr,Wt,Vr,Xr,Kr],$d=t=>{var e=t.charCodeAt(0),n=t.charCodeAt(1),a=(e-55296)*1024+(n-56320)+65536;if(119808<=a&&a<120484){var r=Math.floor((a-119808)/26);return Es[r]}else if(120782<=a&&a<=120831){var i=Math.floor((a-120782)/10);return kd[i]}else{if(a===120485||a===120486)return Es[0];if(120486<a&&a<120782)return Wt;throw new R("Unsupported character: "+t)}},Ya=function(e,n,a){if(te[a][e]){var r=te[a][e].replace;r&&(e=r)}return{value:e,metrics:Ri(e,n,a)}},Ne=function(e,n,a,r,i){var o=Ya(e,n,a),l=o.metrics;e=o.value;var c;if(l){var h=l.italic;(a==="text"||r&&r.font==="mathit")&&(h=0),c=new ze(e,l.height,l.depth,h,l.skew,l.width,i)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+n+"' and mode '"+a+"'")),c=new ze(e,0,0,0,0,0,i);if(r){c.maxFontSize=r.sizeMultiplier,r.style.isTight()&&c.classes.push("mtight");var m=r.getColor();m&&(c.style.color=m)}return c},qi=function(e,n,a,r){return r===void 0&&(r=[]),a.font==="boldsymbol"&&Ya(e,"Main-Bold",n).metrics?Ne(e,"Main-Bold",n,a,r.concat(["mathbf"])):e==="\\"||te[n][e].font==="main"?Ne(e,"Main-Regular",n,a,r):Ne(e,"AMS-Regular",n,a,r.concat(["amsrm"]))},Sd=function(e,n,a){return a!=="textord"&&Ya(e,"Math-BoldItalic",n).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Va=function(e,n,a){var r=e.mode,i=e.text,o=["mord"],{font:l,fontFamily:c,fontWeight:h,fontShape:m}=n,f=r==="math"||r==="text"&&!!l,y=f?l:c,b="",$="";if(i.charCodeAt(0)===55349){var A=$d(i);b=A.font,$=A[r+"Class"]}if(b)return Ne(i,b,r,n,o.concat($));if(y){var S,T;if(y==="boldsymbol"){var N=Sd(i,r,a);S=N.fontName,T=[N.fontClass]}else f?(S=Zr[l].fontName,T=[l]):(S=ba(c,h,m),T=[c,h,m]);if(Ya(i,S,r).metrics)return Ne(i,S,r,n,o.concat(T));if(Yo.hasOwnProperty(i)&&S.slice(0,10)==="Typewriter"){for(var B=[],E=0;E<i.length;E++)B.push(Ne(i[E],S,r,n,o.concat(T)));return $t(B)}}if(a==="mathord")return Ne(i,"Math-Italic",r,n,o.concat(["mathnormal"]));if(a==="textord"){var z=te[r][i]&&te[r][i].font;if(z==="ams"){var P=ba("amsrm",h,m);return Ne(i,P,r,n,o.concat("amsrm",h,m))}else if(z==="main"||!z){var I=ba("textrm",h,m);return Ne(i,I,r,n,o.concat(h,m))}else{var O=ba(z,h,m);return Ne(i,O,r,n,o.concat(O,h,m))}}else throw new Error("unexpected type: "+a+" in makeOrd")},Ad=(t,e)=>{if(_t(t.classes)!==_t(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize||t.italic!==0&&t.hasClass("mathnormal"))return!1;if(t.classes.length===1){var n=t.classes[0];if(n==="mbin"||n==="mord")return!1}for(var a of Object.keys(t.style))if(t.style[a]!==e.style[a])return!1;for(var r of Object.keys(e.style))if(t.style[r]!==e.style[r])return!1;return!0},Vo=t=>{for(var e=0;e<t.length-1;e++){var n=t[e],a=t[e+1];n instanceof ze&&a instanceof ze&&Ad(n,a)&&(n.text+=a.text,n.height=Math.max(n.height,a.height),n.depth=Math.max(n.depth,a.depth),n.italic=a.italic,t.splice(e+1,1),e--)}return t},Li=function(e){for(var n=0,a=0,r=0,i=0;i<e.children.length;i++){var o=e.children[i];o.height>n&&(n=o.height),o.depth>a&&(a=o.depth),o.maxFontSize>r&&(r=o.maxFontSize)}e.height=n,e.depth=a,e.maxFontSize=r},_=function(e,n,a,r){var i=new Mn(e,n,a,r);return Li(i),i},qt=(t,e,n,a)=>new Mn(t,e,n,a),Sn=function(e,n,a){var r=_([e],[],n);return r.height=Math.max(a||n.fontMetrics().defaultRuleThickness,n.minRuleThickness),r.style.borderBottomWidth=L(r.height),r.maxFontSize=1,r},Td=function(e,n,a,r){var i=new Qa(e,n,a,r);return Li(i),i},$t=function(e){var n=new Nn(e);return Li(n),n},An=function(e,n){return e instanceof Nn?_([],[e],n):e},Cd=function(e){if(e.positionType==="individualShift"){for(var n=e.children,a=[n[0]],r=-n[0].shift-n[0].elem.depth,i=r,o=1;o<n.length;o++){var l=-n[o].shift-i-n[o].elem.depth,c=l-(n[o-1].elem.height+n[o-1].elem.depth);i=i+l,a.push({type:"kern",size:c}),a.push(n[o])}return{children:a,depth:r}}var h;if(e.positionType==="top"){for(var m=e.positionData,f=0;f<e.children.length;f++){var y=e.children[f];m-=y.type==="kern"?y.size:y.elem.height+y.elem.depth}h=m}else if(e.positionType==="bottom")h=-e.positionData;else{var b=e.children[0];if(b.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")h=-b.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")h=-b.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:h}},K=function(e,n){for(var{children:a,depth:r}=Cd(e),i=0,o=0;o<a.length;o++){var l=a[o];if(l.type==="elem"){var c=l.elem;i=Math.max(i,c.maxFontSize,c.height)}}i+=2;var h=_(["pstrut"],[]);h.style.height=L(i);for(var m=[],f=r,y=r,b=r,$=0;$<a.length;$++){var A=a[$];if(A.type==="kern")b+=A.size;else{var S=A.elem,T=A.wrapperClasses||[],N=A.wrapperStyle||{},B=_(T,[h,S],void 0,N);B.style.top=L(-i-b-S.depth),A.marginLeft&&(B.style.marginLeft=A.marginLeft),A.marginRight&&(B.style.marginRight=A.marginRight),m.push(B),b+=S.height+S.depth}f=Math.min(f,b),y=Math.max(y,b)}var E=_(["vlist"],m);E.style.height=L(y);var z;if(f<0){var P=_([],[]),I=_(["vlist"],[P]);I.style.height=L(-f);var O=_(["vlist-s"],[new ze("​")]);z=[_(["vlist-r"],[E,O]),_(["vlist-r"],[I])]}else z=[_(["vlist-r"],[E])];var D=_(["vlist-t"],z);return z.length===2&&D.classes.push("vlist-t2"),D.height=y,D.depth=-f,D},Xo=(t,e)=>{var n=_(["mspace"],[],e),a=ie(t,e);return n.style.marginRight=L(a),n},ba=(t,e,n)=>{var a,r;switch(t){case"amsrm":a="AMS";break;case"textrm":a="Main";break;case"textsf":a="SansSerif";break;case"texttt":a="Typewriter";break;default:a=t}return e==="textbf"&&n==="textit"?r="BoldItalic":e==="textbf"?r="Bold":n==="textit"?r="Italic":r="Regular",a+"-"+r},Zr={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Ko={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Zo=function(e,n){var[a,r,i]=Ko[e],o=new Rt(a),l=new vt([o],{width:L(r),height:L(i),style:"width:"+L(r),viewBox:"0 0 "+1e3*r+" "+1e3*i,preserveAspectRatio:"xMinYMin"}),c=qt(["overlay"],[l],n);return c.height=i,c.style.height=L(i),c.style.width=L(r),c},re={number:3,unit:"mu"},Ft={number:4,unit:"mu"},ct={number:5,unit:"mu"},Nd={mord:{mop:re,mbin:Ft,mrel:ct,minner:re},mop:{mord:re,mop:re,mrel:ct,minner:re},mbin:{mord:Ft,mop:Ft,mopen:Ft,minner:Ft},mrel:{mord:ct,mop:ct,mopen:ct,minner:ct},mopen:{},mclose:{mop:re,mbin:Ft,mrel:ct,minner:re},mpunct:{mord:re,mop:re,mrel:ct,mopen:re,mclose:re,mpunct:re,minner:re},minner:{mord:re,mop:re,mbin:Ft,mrel:ct,mopen:re,mpunct:re,minner:re}},Md={mord:{mop:re},mop:{mord:re,mop:re},mbin:{},mrel:{},mopen:{},mclose:{mop:re},mpunct:{},minner:{mop:re}},Jo={},za={},Oa={};function F(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:o}=t,l={type:e,numArgs:a.numArgs,argTypes:a.argTypes,allowedInArgument:!!a.allowedInArgument,allowedInText:!!a.allowedInText,allowedInMath:a.allowedInMath===void 0?!0:a.allowedInMath,numOptionalArgs:a.numOptionalArgs||0,infix:!!a.infix,primitive:!!a.primitive,handler:r},c=0;c<n.length;++c)Jo[n[c]]=l;e&&(i&&(za[e]=i),o&&(Oa[e]=o))}function Zt(t){var{type:e,htmlBuilder:n,mathmlBuilder:a}=t;F({type:e,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:a})}var Ba=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},de=function(e){return e.type==="ordgroup"?e.body:[e]},Ed=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),Id=new Set(["rightmost","mrel","mclose","mpunct"]),_d={display:Q.DISPLAY,text:Q.TEXT,script:Q.SCRIPT,scriptscript:Q.SCRIPTSCRIPT},Rd={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},fe=function(e,n,a,r){r===void 0&&(r=[null,null]);for(var i=[],o=0;o<e.length;o++){var l=Z(e[o],n);if(l instanceof Nn){var c=l.children;i.push(...c)}else i.push(l)}if(Vo(i),!a)return i;var h=n;if(e.length===1){var m=e[0];m.type==="sizing"?h=n.havingSize(m.size):m.type==="styling"&&(h=n.havingStyle(_d[m.style]))}var f=_([r[0]||"leftmost"],[],n),y=_([r[1]||"rightmost"],[],n),b=a==="root";return Jr(i,($,A)=>{var S=A.classes[0],T=$.classes[0];S==="mbin"&&Id.has(T)?A.classes[0]="mord":T==="mbin"&&Ed.has(S)&&($.classes[0]="mord")},{node:f},y,b),Jr(i,($,A)=>{var S,T,N=ti(A),B=ti($),E=N&&B?$.hasClass("mtight")?(S=Md[N])==null?void 0:S[B]:(T=Nd[N])==null?void 0:T[B]:null;if(E)return Xo(E,h)},{node:f},y,b),i},Jr=function(e,n,a,r,i){r&&e.push(r);for(var o=0;o<e.length;o++){var l=e[o],c=e0(l);if(c){Jr(c.children,n,a,null,i);continue}var h=!l.hasClass("mspace");if(h){var m=n(l,a.node);m&&(a.insertAfter?a.insertAfter(m):(e.unshift(m),o++))}h?a.node=l:i&&l.hasClass("newline")&&(a.node=_(["leftmost"])),a.insertAfter=(f=>y=>{e.splice(f+1,0,y),o++})(o)}r&&e.pop()},e0=function(e){return e instanceof Nn||e instanceof Qa||e instanceof Mn&&e.hasClass("enclosing")?e:null},ei=function(e,n){var a=e0(e);if(a){var r=a.children;if(r.length){if(n==="right")return ei(r[r.length-1],"right");if(n==="left")return ei(r[0],"left")}}return e},ti=function(e,n){if(!e)return null;n&&(e=ei(e,n));var a=e.classes[0];return Rd[a]||null},Zn=function(e,n){var a=["nulldelimiter"].concat(e.baseSizingClasses());return _(n.concat(a))},Z=function(e,n,a){if(!e)return _();if(za[e.type]){var r=za[e.type](e,n);if(a&&n.size!==a.size){r=_(n.sizingClasses(a),[r],n);var i=n.sizeMultiplier/a.sizeMultiplier;r.height*=i,r.depth*=i}return r}else throw new R("Got group of unknown type: '"+e.type+"'")};function ga(t,e){var n=_(["base"],t,e),a=_(["strut"]);return a.style.height=L(n.height+n.depth),n.depth&&(a.style.verticalAlign=L(-n.depth)),n.children.unshift(a),n}function ni(t,e){var n=null;t.length===1&&t[0].type==="tag"&&(n=t[0].tag,t=t[0].body);var a=fe(t,e,"root"),r;a.length===2&&a[1].hasClass("tag")&&(r=a.pop());for(var i=[],o=[],l=0;l<a.length;l++)if(o.push(a[l]),a[l].hasClass("mbin")||a[l].hasClass("mrel")||a[l].hasClass("allowbreak")){for(var c=!1;l<a.length-1&&a[l+1].hasClass("mspace")&&!a[l+1].hasClass("newline");)l++,o.push(a[l]),a[l].hasClass("nobreak")&&(c=!0);c||(i.push(ga(o,e)),o=[])}else a[l].hasClass("newline")&&(o.pop(),o.length>0&&(i.push(ga(o,e)),o=[]),i.push(a[l]));o.length>0&&i.push(ga(o,e));var h;n?(h=ga(fe(n,e,!0),e),h.classes=["tag"],i.push(h)):r&&i.push(r);var m=_(["katex-html"],i);if(m.setAttribute("aria-hidden","true"),h){var f=h.children[0];f.style.height=L(m.height+m.depth),m.depth&&(f.style.verticalAlign=L(-m.depth))}return m}function t0(t){return new Nn(t)}class q{constructor(e,n,a){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=n||[],this.classes=a||[]}setAttribute(e,n){this.attributes[e]=n}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&e.setAttribute(n,this.attributes[n]);this.classes.length>0&&(e.className=_t(this.classes));for(var a=0;a<this.children.length;a++)if(this.children[a]instanceof ue&&this.children[a+1]instanceof ue){for(var r=this.children[a].toText()+this.children[++a].toText();this.children[a+1]instanceof ue;)r+=this.children[++a].toText();e.appendChild(new ue(r).toNode())}else e.appendChild(this.children[a].toNode());return e}toMarkup(){var e="<"+this.type;for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&(e+=" "+n+'="',e+=$e(this.attributes[n]),e+='"');this.classes.length>0&&(e+=' class ="'+$e(_t(this.classes))+'"'),e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}}class ue{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return $e(this.toText())}toText(){return this.text}}class n0{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character=" ":e>=.1666&&e<=.1667?this.character=" ":e>=.2222&&e<=.2223?this.character=" ":e>=.2777&&e<=.2778?this.character="  ":e>=-.05556&&e<=-.05555?this.character=" ⁣":e>=-.1667&&e<=-.1666?this.character=" ⁣":e>=-.2223&&e<=-.2222?this.character=" ⁣":e>=-.2778&&e<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",L(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+L(this.width)+'"/>'}toText(){return this.character?this.character:" "}}var qd=new Set(["\\imath","\\jmath"]),Ld=new Set(["mrow","mtable"]),We=function(e,n,a){return te[n][e]&&te[n][e].replace&&e.charCodeAt(0)!==55349&&!(Yo.hasOwnProperty(e)&&a&&(a.fontFamily&&a.fontFamily.slice(4,6)==="tt"||a.font&&a.font.slice(4,6)==="tt"))&&(e=te[n][e].replace),new ue(e)},zi=function(e){return e.length===1?e[0]:new q("mrow",e)},zd={mathit:"italic",boldsymbol:t=>t.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Oi=(t,e)=>{if(t.mode==="text"){if(e.fontFamily==="texttt")return"monospace";if(e.fontFamily==="textsf")return e.fontShape==="textit"&&e.fontWeight==="textbf"?"sans-serif-bold-italic":e.fontShape==="textit"?"sans-serif-italic":e.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(e.fontShape==="textit"&&e.fontWeight==="textbf")return"bold-italic";if(e.fontShape==="textit")return"italic";if(e.fontWeight==="textbf")return"bold"}var n=e.font;if(!n||n==="mathnormal")return null;var a=t.mode,r=zd[n];if(r)return typeof r=="function"?r(t):r;var i=t.text;if(qd.has(i))return null;if(te[a][i]){var o=te[a][i].replace;o&&(i=o)}var l=Zr[n].fontName;return Ri(i,l,a)?Zr[n].variant:null};function $r(t){if(!t)return!1;if(t.type==="mi"&&t.children.length===1){var e=t.children[0];return e instanceof ue&&e.text==="."}else if(t.type==="mo"&&t.children.length===1&&t.getAttribute("separator")==="true"&&t.getAttribute("lspace")==="0em"&&t.getAttribute("rspace")==="0em"){var n=t.children[0];return n instanceof ue&&n.text===","}else return!1}var Be=function(e,n,a){if(e.length===1){var r=ee(e[0],n);return a&&r instanceof q&&r.type==="mo"&&(r.setAttribute("lspace","0em"),r.setAttribute("rspace","0em")),[r]}for(var i=[],o,l=0;l<e.length;l++){var c=ee(e[l],n);if(c instanceof q&&o instanceof q){if(c.type==="mtext"&&o.type==="mtext"&&c.getAttribute("mathvariant")===o.getAttribute("mathvariant")){o.children.push(...c.children);continue}else if(c.type==="mn"&&o.type==="mn"){o.children.push(...c.children);continue}else if($r(c)&&o.type==="mn"){o.children.push(...c.children);continue}else if(c.type==="mn"&&$r(o))c.children=[...o.children,...c.children],i.pop();else if((c.type==="msup"||c.type==="msub")&&c.children.length>=1&&(o.type==="mn"||$r(o))){var h=c.children[0];h instanceof q&&h.type==="mn"&&(h.children=[...o.children,...h.children],i.pop())}else if(o.type==="mi"&&o.children.length===1){var m=o.children[0];if(m instanceof ue&&m.text==="̸"&&(c.type==="mo"||c.type==="mi"||c.type==="mn")){var f=c.children[0];f instanceof ue&&f.text.length>0&&(f.text=f.text.slice(0,1)+"̸"+f.text.slice(1),i.pop())}}}i.push(c),o=c}return i},Lt=function(e,n,a){return zi(Be(e,n,a))},ee=function(e,n){if(!e)return new q("mrow");if(Oa[e.type])return Oa[e.type](e,n);throw new R("Got group of unknown type: '"+e.type+"'")};function Is(t,e,n,a,r){var i=Be(t,n),o;i.length===1&&i[0]instanceof q&&Ld.has(i[0].type)?o=i[0]:o=new q("mrow",i);var l=new q("annotation",[new ue(e)]);l.setAttribute("encoding","application/x-tex");var c=new q("semantics",[o,l]),h=new q("math",[c]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),a&&h.setAttribute("display","block");var m=r?"katex":"katex-mathml";return _([m],[h])}var Od=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],_s=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Rs=function(e,n){return n.size<2?e:Od[e-1][n.size-1]};class ht{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=e.style,this.color=e.color,this.size=e.size||ht.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=_s[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this._fontMetrics=void 0}extend(e){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(n,e),new ht(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:Rs(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:_s[e-1]})}havingBaseStyle(e){e=e||this.style.text();var n=Rs(ht.BASESIZE,e);return this.size===n&&this.textSize===ht.BASESIZE&&this.style===e?this:this.extend({style:e,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==ht.BASESIZE?["sizing","reset-size"+this.size,"size"+ht.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=wd(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}ht.BASESIZE=6;var a0=function(e){return new ht({style:e.displayMode?Q.DISPLAY:Q.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},r0=function(e,n){if(n.displayMode){var a=["katex-display"];n.leqno&&a.push("leqno"),n.fleqn&&a.push("fleqn"),e=_(a,[e])}return e},Bd=function(e,n,a){var r=a0(a),i;if(a.output==="mathml")return Is(e,n,r,a.displayMode,!0);if(a.output==="html"){var o=ni(e,r);i=_(["katex"],[o])}else{var l=Is(e,n,r,a.displayMode,!1),c=ni(e,r);i=_(["katex"],[l,c])}return r0(i,a)},Dd=function(e,n,a){var r=a0(a),i=ni(e,r),o=_(["katex"],[i]);return r0(o,a)},Fd={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},Xa=function(e){var n=new q("mo",[new ue(Fd[e.replace(/^\\/,"")])]);return n.setAttribute("stretchy","true"),n},Hd={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},Pd=new Set(["widehat","widecheck","widetilde","utilde"]),Ka=function(e,n){function a(){var l=4e5,c=e.label.slice(1);if(Pd.has(c)&&"base"in e){var h=e.base.type==="ordgroup"?e.base.body.length:1,m,f,y;if(h>5)c==="widehat"||c==="widecheck"?(m=420,l=2364,y=.42,f=c+"4"):(m=312,l=2340,y=.34,f="tilde4");else{var b=[1,1,2,2,3,3][h];c==="widehat"||c==="widecheck"?(l=[0,1062,2364,2364,2364][b],m=[0,239,300,360,420][b],y=[0,.24,.3,.3,.36,.42][b],f=c+b):(l=[0,600,1033,2339,2340][b],m=[0,260,286,306,312][b],y=[0,.26,.286,.3,.306,.34][b],f="tilde"+b)}var $=new Rt(f),A=new vt([$],{width:"100%",height:L(y),viewBox:"0 0 "+l+" "+m,preserveAspectRatio:"none"});return{span:qt([],[A],n),minWidth:0,height:y}}else{var S=[],T=Hd[c];if(!T)throw new Error('No SVG data for "'+c+'".');var[N,B,E]=T,z=E/1e3,P=N.length,I,O;if(P===1){if(T.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+c+'".');I=["hide-tail"],O=[T[3]]}else if(P===2)I=["halfarrow-left","halfarrow-right"],O=["xMinYMin","xMaxYMin"];else if(P===3)I=["brace-left","brace-center","brace-right"],O=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+P+" children.");for(var D=0;D<P;D++){var V=new Rt(N[D]),U=new vt([V],{width:"400em",height:L(z),viewBox:"0 0 "+l+" "+E,preserveAspectRatio:O[D]+" slice"}),j=qt([I[D]],[U],n);if(P===1)return{span:j,minWidth:B,height:z};j.style.height=L(z),S.push(j)}return{span:_(["stretchy"],S,n),minWidth:B,height:z}}}var{span:r,minWidth:i,height:o}=a();return r.height=o,r.style.height=L(o),i>0&&(r.style.minWidth=L(i)),r},jd=function(e,n,a,r,i){var o,l=e.height+e.depth+a+r;if(/fbox|color|angl/.test(n)){if(o=_(["stretchy",n],[],i),n==="fbox"){var c=i.color&&i.getColor();c&&(o.style.borderColor=c)}}else{var h=[];/^[bx]cancel$/.test(n)&&h.push(new Ur({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(n)&&h.push(new Ur({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var m=new vt(h,{width:"100%",height:L(l)});o=qt([],[m],i)}return o.height=l,o.style.height=L(l),o},Wd={bin:1,close:1,inner:1,open:1,punct:1,rel:1},Gd={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function Ud(t){return t in Wd}function Y(t,e){if(!t||t.type!==e)throw new Error("Expected node of type "+e+", but got "+(t?"node of type "+t.type:String(t)));return t}function Za(t){var e=Ja(t);if(!e)throw new Error("Expected node of symbol group type, but got "+(t?"node of type "+t.type:String(t)));return e}function Ja(t){return t&&(t.type==="atom"||Gd.hasOwnProperty(t.type))?t:null}var i0=t=>{if(t instanceof ze)return t;if(gd(t)&&t.children.length===1)return i0(t.children[0])},Bi=(t,e)=>{var n,a,r;t&&t.type==="supsub"?(a=Y(t.base,"accent"),n=a.base,t.base=n,r=bd(Z(t,e)),t.base=a):(a=Y(t,"accent"),n=a.base);var i=Z(n,e.havingCrampedStyle()),o=a.isShifty&&xt(n),l=0;if(o){var c,h;l=(c=(h=i0(i))==null?void 0:h.skew)!=null?c:0}var m=a.label==="\\c",f=m?i.height+i.depth:Math.min(i.height,e.fontMetrics().xHeight),y;if(a.isStretchy)y=Ka(a,e),y=K({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:y,wrapperClasses:["svg-align"],wrapperStyle:l>0?{width:"calc(100% - "+L(2*l)+")",marginLeft:L(2*l)}:void 0}]});else{var b,$;a.label==="\\vec"?(b=Zo("vec",e),$=Ko.vec[1]):(b=Va({mode:a.mode,text:a.label},e,"textord"),b=vd(b),b.italic=0,$=b.width,m&&(f+=b.depth)),y=_(["accent-body"],[b]);var A=a.label==="\\textcircled";A&&(y.classes.push("accent-full"),f=i.height);var S=l;A||(S-=$/2),y.style.left=L(S),a.label==="\\textcircled"&&(y.style.top=".2em"),y=K({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-f},{type:"elem",elem:y}]})}var T=_(["mord","accent"],[y],e);return r?(r.children[0]=T,r.height=Math.max(T.height,r.height),r.classes[0]="mord",r):T},s0=(t,e)=>{var n=t.isStretchy?Xa(t.label):new q("mo",[We(t.label,t.mode)]),a=new q("mover",[ee(t.base,e),n]);return a.setAttribute("accent","true"),a},Qd=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));F({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(t,e)=>{var n=Ba(e[0]),a=!Qd.test(t.funcName),r=!a||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:a,isShifty:r,base:n}},htmlBuilder:Bi,mathmlBuilder:s0});F({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(t,e)=>{var n=e[0],a=t.parser.mode;return a==="math"&&(t.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+t.funcName+" works only in text mode"),a="text"),{type:"accent",mode:a,label:t.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:Bi,mathmlBuilder:s0});F({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"accentUnder",mode:n.mode,label:a,base:r}},htmlBuilder:(t,e)=>{var n=Z(t.base,e),a=Ka(t,e),r=t.label==="\\utilde"?.12:0,i=K({positionType:"top",positionData:n.height,children:[{type:"elem",elem:a,wrapperClasses:["svg-align"]},{type:"kern",size:r},{type:"elem",elem:n}]});return _(["mord","accentunder"],[i],e)},mathmlBuilder:(t,e)=>{var n=Xa(t.label),a=new q("munder",[ee(t.base,e),n]);return a.setAttribute("accentunder","true"),a}});var ya=t=>{var e=new q("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};F({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a,funcName:r}=t;return{type:"xArrow",mode:a.mode,label:r,body:e[0],below:n[0]}},htmlBuilder(t,e){var n=e.style,a=e.havingStyle(n.sup()),r=An(Z(t.body,a,e),e),i=t.label.slice(0,2)==="\\x"?"x":"cd";r.classes.push(i+"-arrow-pad");var o;t.below&&(a=e.havingStyle(n.sub()),o=An(Z(t.below,a,e),e),o.classes.push(i+"-arrow-pad"));var l=Ka(t,e),c=-e.fontMetrics().axisHeight+.5*l.height,h=-e.fontMetrics().axisHeight-.5*l.height-.111;(r.depth>.25||t.label==="\\xleftequilibrium")&&(h-=r.depth);var m;if(o){var f=-e.fontMetrics().axisHeight+o.height+.5*l.height+.111;m=K({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]},{type:"elem",elem:o,shift:f}]})}else m=K({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]}]});return _(["mrel","x-arrow"],[m],e)},mathmlBuilder(t,e){var n=Xa(t.label);n.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var a;if(t.body){var r=ya(ee(t.body,e));if(t.below){var i=ya(ee(t.below,e));a=new q("munderover",[n,i,r])}else a=new q("mover",[n,r])}else if(t.below){var o=ya(ee(t.below,e));a=new q("munder",[n,o])}else a=ya(),a=new q("mover",[n,a]);return a}});function o0(t,e){var n=fe(t.body,e,!0);return _([t.mclass],n,e)}function l0(t,e){var n,a=Be(t.body,e);return t.mclass==="minner"?n=new q("mpadded",a):t.mclass==="mord"?t.isCharacterBox?(n=a[0],n.type="mi"):n=new q("mi",a):(t.isCharacterBox?(n=a[0],n.type="mo"):n=new q("mo",a),t.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):t.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):t.mclass==="mopen"||t.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):t.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}F({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"mclass",mode:n.mode,mclass:"m"+a.slice(5),body:de(r),isCharacterBox:xt(r)}},htmlBuilder:o0,mathmlBuilder:l0});var er=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};F({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(t,e){var{parser:n}=t;return{type:"mclass",mode:n.mode,mclass:er(e[0]),body:de(e[1]),isCharacterBox:xt(e[1])}}});F({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(t,e){var{parser:n,funcName:a}=t,r=e[1],i=e[0],o;a!=="\\stackrel"?o=er(r):o="mrel";var l={type:"op",mode:r.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:a!=="\\stackrel",body:de(r)},c={type:"supsub",mode:i.mode,base:l,sup:a==="\\underset"?null:i,sub:a==="\\underset"?i:null};return{type:"mclass",mode:n.mode,mclass:o,body:[c],isCharacterBox:xt(c)}},htmlBuilder:o0,mathmlBuilder:l0});F({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"pmb",mode:n.mode,mclass:er(e[0]),body:de(e[0])}},htmlBuilder(t,e){var n=fe(t.body,e,!0),a=_([t.mclass],n,e);return a.style.textShadow="0.02em 0.01em 0.04px",a},mathmlBuilder(t,e){var n=Be(t.body,e),a=new q("mstyle",n);return a.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),a}});var Yd={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},qs=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),Ls=t=>t.type==="textord"&&t.text==="@",Vd=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;function Xd(t,e,n){var a=Yd[t];switch(a){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(a,[e[0]],[e[1]]);case"\\uparrow":case"\\downarrow":{var r=n.callFunction("\\\\cdleft",[e[0]],[]),i={type:"atom",text:a,mode:"math",family:"rel"},o=n.callFunction("\\Big",[i],[]),l=n.callFunction("\\\\cdright",[e[1]],[]),c={type:"ordgroup",mode:"math",body:[r,o,l]};return n.callFunction("\\\\cdparent",[c],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Kd(t){var e=[];for(t.gullet.beginGroup(),t.gullet.macros.set("\\cr","\\\\\\relax"),t.gullet.beginGroup();;){e.push(t.parseExpression(!1,"\\\\")),t.gullet.endGroup(),t.gullet.beginGroup();var n=t.fetch().text;if(n==="&"||n==="\\\\")t.consume();else if(n==="\\end"){e[e.length-1].length===0&&e.pop();break}else throw new R("Expected \\\\ or \\cr or \\end",t.nextToken)}for(var a=[],r=[a],i=0;i<e.length;i++){for(var o=e[i],l=qs(),c=0;c<o.length;c++)if(!Ls(o[c]))l.body.push(o[c]);else{a.push(l),c+=1;var h=Za(o[c]).text,m=new Array(2);if(m[0]={type:"ordgroup",mode:"math",body:[]},m[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(h))if("<>AV".includes(h))for(var f=0;f<2;f++){for(var y=!0,b=c+1;b<o.length;b++){if(Vd(o[b],h)){y=!1,c=b;break}if(Ls(o[b]))throw new R("Missing a "+h+" character to complete a CD arrow.",o[b]);m[f].body.push(o[b])}if(y)throw new R("Missing a "+h+" character to complete a CD arrow.",o[c])}else throw new R('Expected one of "<>AV=|." after @',o[c]);var $=Xd(h,m,t),A={type:"styling",body:[$],mode:"math",style:"display",resetFont:!0};a.push(A),l=qs()}i%2===0?a.push(l):a.shift(),a=[],r.push(a)}t.gullet.endGroup(),t.gullet.endGroup();var S=new Array(r[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:r,arraystretch:1,addJot:!0,rowGaps:[null],cols:S,colSeparationType:"CD",hLinesBeforeRow:new Array(r.length+1).fill([])}}F({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"cdlabel",mode:n.mode,side:a.slice(4),label:e[0]}},htmlBuilder(t,e){var n=e.havingStyle(e.style.sup()),a=An(Z(t.label,n,e),e);return a.classes.push("cd-label-"+t.side),a.style.bottom=L(.8-a.depth),a.height=0,a.depth=0,a},mathmlBuilder(t,e){var n=new q("mrow",[ee(t.label,e)]);return n=new q("mpadded",[n]),n.setAttribute("width","0"),t.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new q("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});F({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(t,e){var{parser:n}=t;return{type:"cdlabelparent",mode:n.mode,fragment:e[0]}},htmlBuilder(t,e){var n=An(Z(t.fragment,e),e);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(t,e){return new q("mrow",[ee(t.fragment,e)])}});F({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(t,e){for(var{parser:n}=t,a=Y(e[0],"ordgroup"),r=a.body,i="",o=0;o<r.length;o++){var l=Y(r[o],"textord");i+=l.text}var c=parseInt(i),h;if(isNaN(c))throw new R("\\@char has non-numeric argument "+i);if(c<0||c>=1114111)throw new R("\\@char with invalid code point "+i);return c<=65535?h=String.fromCharCode(c):(c-=65536,h=String.fromCharCode((c>>10)+55296,(c&1023)+56320)),{type:"textord",mode:n.mode,text:h}}});var c0=(t,e)=>{var n=fe(t.body,e.withColor(t.color),!1);return $t(n)},d0=(t,e)=>{var n=Be(t.body,e.withColor(t.color)),a=new q("mstyle",n);return a.setAttribute("mathcolor",t.color),a};F({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(t,e){var{parser:n}=t,a=Y(e[0],"color-token").color,r=e[1];return{type:"color",mode:n.mode,color:a,body:de(r)}},htmlBuilder:c0,mathmlBuilder:d0});F({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(t,e){var{parser:n,breakOnTokenText:a}=t,r=Y(e[0],"color-token").color;n.gullet.macros.set("\\current@color",r);var i=n.parseExpression(!0,a);return{type:"color",mode:n.mode,color:r,body:i}},htmlBuilder:c0,mathmlBuilder:d0});F({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(t,e,n){var{parser:a}=t,r=a.gullet.future().text==="["?a.parseSizeGroup(!0):null,i=!a.settings.displayMode||!a.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:a.mode,newLine:i,size:r&&Y(r,"size").value}},htmlBuilder(t,e){var n=_(["mspace"],[],e);return t.newLine&&(n.classes.push("newline"),t.size&&(n.style.marginTop=L(ie(t.size,e)))),n},mathmlBuilder(t,e){var n=new q("mspace");return t.newLine&&(n.setAttribute("linebreak","newline"),t.size&&n.setAttribute("height",L(ie(t.size,e)))),n}});var ai={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},u0=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new R("Expected a control sequence",t);return e},Zd=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},h0=(t,e,n,a)=>{var r=t.gullet.macros.get(n.text);r==null&&(n.noexpand=!0,r={tokens:[n],numArgs:0,unexpandable:!t.gullet.isExpandable(n.text)}),t.gullet.macros.set(e,r,a)};F({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(t){var{parser:e,funcName:n}=t;e.consumeSpaces();var a=e.fetch();if(ai[a.text])return(n==="\\global"||n==="\\\\globallong")&&(a.text=ai[a.text]),Y(e.parseFunction(),"internal");throw new R("Invalid token after macro prefix",a)}});F({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=e.gullet.popToken(),r=a.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(r))throw new R("Expected a control sequence",a);for(var i=0,o,l=[[]];e.gullet.future().text!=="{";)if(a=e.gullet.popToken(),a.text==="#"){if(e.gullet.future().text==="{"){o=e.gullet.future(),l[i].push("{");break}if(a=e.gullet.popToken(),!/^[1-9]$/.test(a.text))throw new R('Invalid argument number "'+a.text+'"');if(parseInt(a.text)!==i+1)throw new R('Argument number "'+a.text+'" out of order');i++,l.push([])}else{if(a.text==="EOF")throw new R("Expected a macro definition");l[i].push(a.text)}var{tokens:c}=e.gullet.consumeArg();return o&&c.unshift(o),(n==="\\edef"||n==="\\xdef")&&(c=e.gullet.expandTokens(c),c.reverse()),e.gullet.macros.set(r,{tokens:c,numArgs:i,delimiters:l},n===ai[n]),{type:"internal",mode:e.mode}}});F({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=u0(e.gullet.popToken());e.gullet.consumeSpaces();var r=Zd(e);return h0(e,a,r,n==="\\\\globallet"),{type:"internal",mode:e.mode}}});F({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=u0(e.gullet.popToken()),r=e.gullet.popToken(),i=e.gullet.popToken();return h0(e,a,i,n==="\\\\globalfuture"),e.gullet.pushToken(i),e.gullet.pushToken(r),{type:"internal",mode:e.mode}}});var Hn=function(e,n,a){var r=te.math[e]&&te.math[e].replace,i=Ri(r||e,n,a);if(!i)throw new Error("Unsupported symbol "+e+" and font size "+n+".");return i},Di=function(e,n,a,r){var i=a.havingBaseStyle(n),o=_(r.concat(i.sizingClasses(a)),[e],a),l=i.sizeMultiplier/a.sizeMultiplier;return o.height*=l,o.depth*=l,o.maxFontSize=i.sizeMultiplier,o},p0=function(e,n,a){var r=n.havingBaseStyle(a),i=(1-n.sizeMultiplier/r.sizeMultiplier)*n.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=L(i),e.height-=i,e.depth+=i},Jd=function(e,n,a,r,i,o){var l=Ne(e,"Main-Regular",i,r),c=Di(l,n,r,o);return p0(c,r,n),c},eu=function(e,n,a,r){return Ne(e,"Size"+n+"-Regular",a,r)},m0=function(e,n,a,r,i,o){var l=eu(e,n,i,r),c=Di(_(["delimsizing","size"+n],[l],r),Q.TEXT,r,o);return a&&p0(c,r,Q.TEXT),c},Sr=function(e,n,a){var r;n==="Size1-Regular"?r="delim-size1":r="delim-size4";var i=_(["delimsizinginner",r],[_([],[Ne(e,n,a)])]);return{type:"elem",elem:i}},Ar=function(e,n,a){var r=et["Size4-Regular"][e.charCodeAt(0)]?et["Size4-Regular"][e.charCodeAt(0)][4]:et["Size1-Regular"][e.charCodeAt(0)][4],i=new Rt("inner",cd(e,Math.round(1e3*n))),o=new vt([i],{width:L(r),height:L(n),style:"width:"+L(r),viewBox:"0 0 "+1e3*r+" "+Math.round(1e3*n),preserveAspectRatio:"xMinYMin"}),l=qt([],[o],a);return l.height=n,l.style.height=L(n),l.style.width=L(r),{type:"elem",elem:l}},ri=.008,wa={type:"kern",size:-1*ri},tu=new Set(["|","\\lvert","\\rvert","\\vert"]),nu=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),f0=function(e,n,a,r,i,o){var l,c,h,m,f="",y=0;l=h=m=e,c=null;var b="Size1-Regular";e==="\\uparrow"?h=m="⏐":e==="\\Uparrow"?h=m="‖":e==="\\downarrow"?l=h="⏐":e==="\\Downarrow"?l=h="‖":e==="\\updownarrow"?(l="\\uparrow",h="⏐",m="\\downarrow"):e==="\\Updownarrow"?(l="\\Uparrow",h="‖",m="\\Downarrow"):tu.has(e)?(h="∣",f="vert",y=333):nu.has(e)?(h="∥",f="doublevert",y=556):e==="["||e==="\\lbrack"?(l="⎡",h="⎢",m="⎣",b="Size4-Regular",f="lbrack",y=667):e==="]"||e==="\\rbrack"?(l="⎤",h="⎥",m="⎦",b="Size4-Regular",f="rbrack",y=667):e==="\\lfloor"||e==="⌊"?(h=l="⎢",m="⎣",b="Size4-Regular",f="lfloor",y=667):e==="\\lceil"||e==="⌈"?(l="⎡",h=m="⎢",b="Size4-Regular",f="lceil",y=667):e==="\\rfloor"||e==="⌋"?(h=l="⎥",m="⎦",b="Size4-Regular",f="rfloor",y=667):e==="\\rceil"||e==="⌉"?(l="⎤",h=m="⎥",b="Size4-Regular",f="rceil",y=667):e==="("||e==="\\lparen"?(l="⎛",h="⎜",m="⎝",b="Size4-Regular",f="lparen",y=875):e===")"||e==="\\rparen"?(l="⎞",h="⎟",m="⎠",b="Size4-Regular",f="rparen",y=875):e==="\\{"||e==="\\lbrace"?(l="⎧",c="⎨",m="⎩",h="⎪",b="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(l="⎫",c="⎬",m="⎭",h="⎪",b="Size4-Regular"):e==="\\lgroup"||e==="⟮"?(l="⎧",m="⎩",h="⎪",b="Size4-Regular"):e==="\\rgroup"||e==="⟯"?(l="⎫",m="⎭",h="⎪",b="Size4-Regular"):e==="\\lmoustache"||e==="⎰"?(l="⎧",m="⎭",h="⎪",b="Size4-Regular"):(e==="\\rmoustache"||e==="⎱")&&(l="⎫",m="⎩",h="⎪",b="Size4-Regular");var $=Hn(l,b,i),A=$.height+$.depth,S=Hn(h,b,i),T=S.height+S.depth,N=Hn(m,b,i),B=N.height+N.depth,E=0,z=1;if(c!==null){var P=Hn(c,b,i);E=P.height+P.depth,z=2}var I=A+B+E,O=Math.max(0,Math.ceil((n-I)/(z*T))),D=I+O*z*T,V=r.fontMetrics().axisHeight;a&&(V*=r.sizeMultiplier);var U=D/2-V,j=[];if(f.length>0){var be=D-A-B,ge=Math.round(D*1e3),Ie=dd(f,Math.round(be*1e3)),Ge=new Rt(f,Ie),Ke=L(y/1e3),ot=L(ge/1e3),Ue=new vt([Ge],{width:Ke,height:ot,viewBox:"0 0 "+y+" "+ge}),_e=qt([],[Ue],r);_e.height=ge/1e3,_e.style.width=Ke,_e.style.height=ot,j.push({type:"elem",elem:_e})}else{if(j.push(Sr(m,b,i)),j.push(wa),c===null){var qe=D-A-B+2*ri;j.push(Ar(h,qe,r))}else{var Bt=(D-A-B-E)/2+2*ri;j.push(Ar(h,Bt,r)),j.push(wa),j.push(Sr(c,b,i)),j.push(wa),j.push(Ar(h,Bt,r))}j.push(wa),j.push(Sr(l,b,i))}var Se=r.havingBaseStyle(Q.TEXT),Ze=K({positionType:"bottom",positionData:U,children:j});return Di(_(["delimsizing","mult"],[Ze],Se),Q.TEXT,r,o)},Tr=80,Cr=.08,Nr=function(e,n,a,r,i){var o=ld(e,r,a),l=new Rt(e,o),c=new vt([l],{width:"400em",height:L(n),viewBox:"0 0 400000 "+a,preserveAspectRatio:"xMinYMin slice"});return qt(["hide-tail"],[c],i)},au=function(e,n){var a=n.havingBaseSizing(),r=w0("\\surd",e*a.sizeMultiplier,y0,a),i=a.sizeMultiplier,o=Math.max(0,n.minRuleThickness-n.fontMetrics().sqrtRuleThickness),l,c,h,m,f;return r.type==="small"?(m=1e3+1e3*o+Tr,e<1?i=1:e<1.4&&(i=.7),c=(1+o+Cr)/i,h=(1+o)/i,l=Nr("sqrtMain",c,m,o,n),l.style.minWidth="0.853em",f=.833/i):r.type==="large"?(m=(1e3+Tr)*Qn[r.size],h=(Qn[r.size]+o)/i,c=(Qn[r.size]+o+Cr)/i,l=Nr("sqrtSize"+r.size,c,m,o,n),l.style.minWidth="1.02em",f=1/i):(c=e+o+Cr,h=e+o,m=Math.floor(1e3*e+o)+Tr,l=Nr("sqrtTall",c,m,o,n),l.style.minWidth="0.742em",f=1.056),l.height=h,l.style.height=L(c),{span:l,advanceWidth:f,ruleWidth:(n.fontMetrics().sqrtRuleThickness+o)*i}},v0=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),ru=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),b0=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Qn=[0,1.2,1.8,2.4,3],g0=function(e,n,a,r,i){if(e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle"),v0.has(e)||b0.has(e))return m0(e,n,!1,a,r,i);if(ru.has(e))return f0(e,Qn[n],!1,a,r,i);throw new R("Illegal delimiter: '"+e+"'")},iu=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],su=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"stack"}],y0=[{type:"small",style:Q.SCRIPTSCRIPT},{type:"small",style:Q.SCRIPT},{type:"small",style:Q.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],ou=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";var n=e.type;throw new Error("Add support for delim type '"+n+"' here.")},w0=function(e,n,a,r){for(var i=Math.min(2,3-r.style.size),o=i;o<a.length;o++){var l=a[o];if(l.type==="stack")break;var c=Hn(e,ou(l),"math"),h=c.height+c.depth;if(l.type==="small"){var m=r.havingBaseStyle(l.style);h*=m.sizeMultiplier}if(h>n)return l}return a[a.length-1]},ii=function(e,n,a,r,i,o){e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle");var l;b0.has(e)?l=iu:v0.has(e)?l=y0:l=su;var c=w0(e,n,l,r);return c.type==="small"?Jd(e,c.style,a,r,i,o):c.type==="large"?m0(e,c.size,a,r,i,o):f0(e,n,a,r,i,o)},Mr=function(e,n,a,r,i,o){var l=r.fontMetrics().axisHeight*r.sizeMultiplier,c=901,h=5/r.fontMetrics().ptPerEm,m=Math.max(n-l,a+l),f=Math.max(m/500*c,2*m-h);return ii(e,f,!0,r,i,o)},zs={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},lu=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Os(t){return"isMiddle"in t}function tr(t,e){var n=Ja(t);if(n&&lu.has(n.text))return n;throw n?new R("Invalid delimiter '"+n.text+"' after '"+e.funcName+"'",t):new R("Invalid delimiter type '"+t.type+"'",t)}F({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(t,e)=>{var n=tr(e[0],t);return{type:"delimsizing",mode:t.parser.mode,size:zs[t.funcName].size,mclass:zs[t.funcName].mclass,delim:n.text}},htmlBuilder:(t,e)=>t.delim==="."?_([t.mclass]):g0(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(We(t.delim,t.mode));var n=new q("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var a=L(Qn[t.size]);return n.setAttribute("minsize",a),n.setAttribute("maxsize",a),n}});function Bs(t){if(!t.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}F({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=t.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new R("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:tr(e[0],t).text,color:n}}});F({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=tr(e[0],t),a=t.parser;++a.leftrightDepth;var r=a.parseExpression(!1);--a.leftrightDepth,a.expect("\\right",!1);var i=Y(a.parseFunction(),"leftright-right");return{type:"leftright",mode:a.mode,body:r,left:n.text,right:i.delim,rightColor:i.color}},htmlBuilder:(t,e)=>{Bs(t);for(var n=fe(t.body,e,!0,["mopen","mclose"]),a=0,r=0,i=!1,o=0;o<n.length;o++){var l=n[o];Os(l)?i=!0:(a=Math.max(n[o].height,a),r=Math.max(n[o].depth,r))}a*=e.sizeMultiplier,r*=e.sizeMultiplier;var c;if(t.left==="."?c=Zn(e,["mopen"]):c=Mr(t.left,a,r,e,t.mode,["mopen"]),n.unshift(c),i)for(var h=1;h<n.length;h++){var m=n[h];if(Os(m)){var f=m.isMiddle;n[h]=Mr(f.delim,a,r,f.options,t.mode,[])}}var y;if(t.right===".")y=Zn(e,["mclose"]);else{var b=t.rightColor?e.withColor(t.rightColor):e;y=Mr(t.right,a,r,b,t.mode,["mclose"])}return n.push(y),_(["minner"],n,e)},mathmlBuilder:(t,e)=>{Bs(t);var n=Be(t.body,e);if(t.left!=="."){var a=new q("mo",[We(t.left,t.mode)]);a.setAttribute("fence","true"),n.unshift(a)}if(t.right!=="."){var r=new q("mo",[We(t.right,t.mode)]);r.setAttribute("fence","true"),t.rightColor&&r.setAttribute("mathcolor",t.rightColor),n.push(r)}return zi(n)}});F({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=tr(e[0],t);if(!t.parser.leftrightDepth)throw new R("\\middle without preceding \\left",n);return{type:"middle",mode:t.parser.mode,delim:n.text}},htmlBuilder:(t,e)=>{var n;return t.delim==="."?n=Zn(e,[]):(n=g0(t.delim,1,e,t.mode,[]),n.isMiddle={delim:t.delim,options:e}),n},mathmlBuilder:(t,e)=>{var n=t.delim==="\\vert"||t.delim==="|"?We("|","text"):We(t.delim,t.mode),a=new q("mo",[n]);return a.setAttribute("fence","true"),a.setAttribute("lspace","0.05em"),a.setAttribute("rspace","0.05em"),a}});var nr=(t,e)=>{var n=An(Z(t.body,e),e),a=t.label.slice(1),r=e.sizeMultiplier,i,o,l=xt(t.body);if(a==="sout")i=_(["stretchy","sout"]),i.height=e.fontMetrics().defaultRuleThickness/r,o=-.5*e.fontMetrics().xHeight;else if(a==="phase"){var c=ie({number:.6,unit:"pt"},e),h=ie({number:.35,unit:"ex"},e),m=e.havingBaseSizing();r=r/m.sizeMultiplier;var f=n.height+n.depth+c+h;n.style.paddingLeft=L(f/2+c);var y=Math.floor(1e3*f*r),b=sd(y),$=new vt([new Rt("phase",b)],{width:"400em",height:L(y/1e3),viewBox:"0 0 400000 "+y,preserveAspectRatio:"xMinYMin slice"});i=qt(["hide-tail"],[$],e),i.style.height=L(f),o=n.depth+c+h}else{/cancel/.test(a)?l||n.classes.push("cancel-pad"):a==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var A,S,T=0;/box/.test(a)?(T=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),A=e.fontMetrics().fboxsep+(a==="colorbox"?0:T),S=A):a==="angl"?(T=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),A=4*T,S=Math.max(0,.25-n.depth)):(A=l?.2:0,S=A),i=jd(n,a,A,S,e),/fbox|boxed|fcolorbox/.test(a)?(i.style.borderStyle="solid",i.style.borderWidth=L(T)):a==="angl"&&T!==.049&&(i.style.borderTopWidth=L(T),i.style.borderRightWidth=L(T)),o=n.depth+S,t.backgroundColor&&(i.style.backgroundColor=t.backgroundColor,t.borderColor&&(i.style.borderColor=t.borderColor))}var N;if(t.backgroundColor)N=K({positionType:"individualShift",children:[{type:"elem",elem:i,shift:o},{type:"elem",elem:n,shift:0}]});else{var B=/cancel|phase/.test(a)?["svg-align"]:[];N=K({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:i,shift:o,wrapperClasses:B}]})}return/cancel/.test(a)&&(N.height=n.height,N.depth=n.depth),/cancel/.test(a)&&!l?_(["mord","cancel-lap"],[N],e):_(["mord"],[N],e)},ar=(t,e)=>{var n,a=new q(t.label.includes("colorbox")?"mpadded":"menclose",[ee(t.body,e)]);switch(t.label){case"\\cancel":a.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":a.setAttribute("notation","downdiagonalstrike");break;case"\\phase":a.setAttribute("notation","phasorangle");break;case"\\sout":a.setAttribute("notation","horizontalstrike");break;case"\\fbox":a.setAttribute("notation","box");break;case"\\angl":a.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,a.setAttribute("width","+"+2*n+"pt"),a.setAttribute("height","+"+2*n+"pt"),a.setAttribute("lspace",n+"pt"),a.setAttribute("voffset",n+"pt"),t.label==="\\fcolorbox"){var r=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);a.setAttribute("style","border: "+L(r)+" solid "+t.borderColor)}break;case"\\xcancel":a.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&a.setAttribute("mathbackground",t.backgroundColor),a};F({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=Y(e[0],"color-token").color,o=e[1];return{type:"enclose",mode:a.mode,label:r,backgroundColor:i,body:o}},htmlBuilder:nr,mathmlBuilder:ar});F({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=Y(e[0],"color-token").color,o=Y(e[1],"color-token").color,l=e[2];return{type:"enclose",mode:a.mode,label:r,backgroundColor:o,borderColor:i,body:l}},htmlBuilder:nr,mathmlBuilder:ar});F({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\fbox",body:e[0]}}});F({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:nr,mathmlBuilder:ar});F({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t;n.mode==="math"&&n.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:nr,mathmlBuilder:ar});F({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\angl",body:e[0]}}});var x0={};function rt(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:o}=t,l={type:e,numArgs:a.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:r},c=0;c<n.length;++c)x0[n[c]]=l;i&&(za[e]=i),o&&(Oa[e]=o)}var k0={};function p(t,e){k0[t]=e}class Re{constructor(e,n,a){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=n,this.end=a}static range(e,n){return n?!e||!e.loc||!n.loc||e.loc.lexer!==n.loc.lexer?null:new Re(e.loc.lexer,e.loc.start,n.loc.end):e&&e.loc}}class Le{constructor(e,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=n}range(e,n){return new Le(n,Re.range(this,e))}}function Ds(t){var e=[];t.consumeSpaces();var n=t.fetch().text;for(n==="\\relax"&&(t.consume(),t.consumeSpaces(),n=t.fetch().text);n==="\\hline"||n==="\\hdashline";)t.consume(),e.push(n==="\\hdashline"),t.consumeSpaces(),n=t.fetch().text;return e}var rr=t=>{var e=t.parser.settings;if(!e.displayMode)throw new R("{"+t.envName+"} can be used only in display mode.")},cu=new Set(["gather","gather*"]);function Fi(t){if(!t.includes("ed"))return!t.includes("*")}function zt(t,e,n){var{hskipBeforeAndAfter:a,addJot:r,cols:i,arraystretch:o,colSeparationType:l,autoTag:c,singleRow:h,emptySingleRow:m,maxNumCols:f,leqno:y}=e;if(t.gullet.beginGroup(),h||t.gullet.macros.set("\\cr","\\\\\\relax"),!o){var b=t.gullet.expandMacroAsText("\\arraystretch");if(b==null)o=1;else if(o=parseFloat(b),!o||o<0)throw new R("Invalid \\arraystretch: "+b)}t.gullet.beginGroup();var $=[],A=[$],S=[],T=[],N=c!=null?[]:void 0;function B(){c&&t.gullet.macros.set("\\@eqnsw","1",!0)}function E(){N&&(t.gullet.macros.get("\\df@tag")?(N.push(t.subparse([new Le("\\df@tag")])),t.gullet.macros.set("\\df@tag",void 0,!0)):N.push(!!c&&t.gullet.macros.get("\\@eqnsw")==="1"))}for(B(),T.push(Ds(t));;){var z=t.parseExpression(!1,h?"\\end":"\\\\");t.gullet.endGroup(),t.gullet.beginGroup();var P={type:"ordgroup",mode:t.mode,body:z};n&&(P={type:"styling",mode:t.mode,style:n,resetFont:!0,body:[P]}),$.push(P);var I=t.fetch().text;if(I==="&"){if(f&&$.length===f){if(h||l)throw new R("Too many tab characters: &",t.nextToken);t.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}t.consume()}else if(I==="\\end"){E(),$.length===1&&P.type==="styling"&&P.body.length===1&&P.body[0].type==="ordgroup"&&P.body[0].body.length===0&&(A.length>1||!m)&&A.pop(),T.length<A.length+1&&T.push([]);break}else if(I==="\\\\"){t.consume();var O=void 0;t.gullet.future().text!==" "&&(O=t.parseSizeGroup(!0)),S.push(O?O.value:null),E(),T.push(Ds(t)),$=[],A.push($),B()}else throw new R("Expected & or \\\\ or \\cr or \\end",t.nextToken)}return t.gullet.endGroup(),t.gullet.endGroup(),{type:"array",mode:t.mode,addJot:r,arraystretch:o,body:A,cols:i,rowGaps:S,hskipBeforeAndAfter:a,hLinesBeforeRow:T,colSeparationType:l,tags:N,leqno:y}}function Hi(t){return t.slice(0,1)==="d"?"display":"text"}var it=function(e,n){var a,r,i=e.body.length,o=e.hLinesBeforeRow,l=0,c=new Array(i),h=[],m=Math.max(n.fontMetrics().arrayRuleWidth,n.minRuleThickness),f=1/n.fontMetrics().ptPerEm,y=5*f;if(e.colSeparationType&&e.colSeparationType==="small"){var b=n.havingStyle(Q.SCRIPT).sizeMultiplier;y=.2778*(b/n.sizeMultiplier)}var $=e.colSeparationType==="CD"?ie({number:3,unit:"ex"},n):12*f,A=3*f,S=e.arraystretch*$,T=.7*S,N=.3*S,B=0;function E(ua){for(var ha=0;ha<ua.length;++ha)ha>0&&(B+=.25),h.push({pos:B,isDashed:ua[ha]})}for(E(o[0]),a=0;a<e.body.length;++a){var z=e.body[a],P=T,I=N;l<z.length&&(l=z.length);var O={cells:new Array(z.length),height:0,depth:0,pos:0};for(r=0;r<z.length;++r){var D=Z(z[r],n);I<D.depth&&(I=D.depth),P<D.height&&(P=D.height),O.cells[r]=D}var V=e.rowGaps[a],U=0;V&&(U=ie(V,n),U>0&&(U+=N,I<U&&(I=U),U=0)),e.addJot&&a<e.body.length-1&&(I+=A),O.height=P,O.depth=I,B+=P,O.pos=B,B+=I+U,c[a]=O,E(o[a+1])}var j=B/2+n.fontMetrics().axisHeight,be=e.cols||[],ge=[],Ie,Ge,Ke=[];if(e.tags&&e.tags.some(ua=>ua))for(a=0;a<i;++a){var ot=c[a],Ue=ot.pos-j,_e=e.tags[a],qe=void 0;_e===!0?qe=_(["eqn-num"],[],n):_e===!1?qe=_([],[],n):qe=_([],fe(_e,n,!0),n),qe.depth=ot.depth,qe.height=ot.height,Ke.push({type:"elem",elem:qe,shift:Ue})}for(r=0,Ge=0;r<l||Ge<be.length;++r,++Ge){for(var Bt,Se=be[Ge],Ze=!0;((Jt=Se)==null?void 0:Jt.type)==="separator";){var Jt;if(Ze||(Ie=_(["arraycolsep"],[]),Ie.style.width=L(n.fontMetrics().doubleRuleSep),ge.push(Ie)),Se.separator==="|"||Se.separator===":"){var Rn=Se.separator==="|"?"solid":"dashed",lt=_(["vertical-separator"],[],n);lt.style.height=L(B),lt.style.borderRightWidth=L(m),lt.style.borderRightStyle=Rn,lt.style.margin="0 "+L(-m/2);var qn=B-j;qn&&(lt.style.verticalAlign=L(-qn)),ge.push(lt)}else throw new R("Invalid separator type: "+Se.separator);Ge++,Se=be[Ge],Ze=!1}if(!(r>=l)){var St=void 0;if(r>0||e.hskipBeforeAndAfter){var la,X;St=(la=(X=Se)==null?void 0:X.pregap)!=null?la:y,St!==0&&(Ie=_(["arraycolsep"],[]),Ie.style.width=L(St),ge.push(Ie))}var ae=[];for(a=0;a<i;++a){var pe=c[a],ve=pe.cells[r];if(ve){var De=pe.pos-j;ve.depth=pe.depth,ve.height=pe.height,ae.push({type:"elem",elem:ve,shift:De})}}var hr=K({positionType:"individualShift",children:ae}),pr=_(["col-align-"+(((Bt=Se)==null?void 0:Bt.align)||"c")],[hr]);if(ge.push(pr),r<l-1||e.hskipBeforeAndAfter){var ca,cs;St=(ca=(cs=Se)==null?void 0:cs.postgap)!=null?ca:y,St!==0&&(Ie=_(["arraycolsep"],[]),Ie.style.width=L(St),ge.push(Ie))}}}var da=_(["mtable"],ge);if(h.length>0){for(var hl=Sn("hline",n,m),pl=Sn("hdashline",n,m),mr=[{type:"elem",elem:da,shift:0}];h.length>0;){var ds=h.pop(),us=ds.pos-j;ds.isDashed?mr.push({type:"elem",elem:pl,shift:us}):mr.push({type:"elem",elem:hl,shift:us})}da=K({positionType:"individualShift",children:mr})}if(Ke.length===0)return _(["mord"],[da],n);var ml=K({positionType:"individualShift",children:Ke}),fl=_(["tag"],[ml],n);return $t([da,fl])},du={c:"center ",l:"left ",r:"right "},st=function(e,n){for(var a=[],r=new q("mtd",[],["mtr-glue"]),i=new q("mtd",[],["mml-eqn-num"]),o=0;o<e.body.length;o++){for(var l=e.body[o],c=[],h=0;h<l.length;h++)c.push(new q("mtd",[ee(l[h],n)]));e.tags&&e.tags[o]&&(c.unshift(r),c.push(r),e.leqno?c.unshift(i):c.push(i)),a.push(new q("mtr",c))}var m=new q("mtable",a),f=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);m.setAttribute("rowspacing",L(f));var y="",b="";if(e.cols&&e.cols.length>0){var $=e.cols,A="",S=!1,T=0,N=$.length;$[0].type==="separator"&&(y+="top ",T=1),$[$.length-1].type==="separator"&&(y+="bottom ",N-=1);for(var B=T;B<N;B++){var E=$[B];E.type==="align"?(b+=du[E.align],S&&(A+="none "),S=!0):E.type==="separator"&&S&&(A+=E.separator==="|"?"solid ":"dashed ",S=!1)}m.setAttribute("columnalign",b.trim()),/[sd]/.test(A)&&m.setAttribute("columnlines",A.trim())}if(e.colSeparationType==="align"){for(var z=e.cols||[],P="",I=1;I<z.length;I++)P+=I%2?"0em ":"1em ";m.setAttribute("columnspacing",P.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?m.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?m.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?m.setAttribute("columnspacing","0.5em"):m.setAttribute("columnspacing","1em");var O="",D=e.hLinesBeforeRow;y+=D[0].length>0?"left ":"",y+=D[D.length-1].length>0?"right ":"";for(var V=1;V<D.length-1;V++)O+=D[V].length===0?"none ":D[V][0]?"dashed ":"solid ";return/[sd]/.test(O)&&m.setAttribute("rowlines",O.trim()),y!==""&&(m=new q("menclose",[m]),m.setAttribute("notation",y.trim())),e.arraystretch&&e.arraystretch<1&&(m=new q("mstyle",[m]),m.setAttribute("scriptlevel","1")),m},$0=function(e,n){e.envName.includes("ed")||rr(e);var a=[],r=e.envName.includes("at")?"alignat":"align",i=e.envName==="split",o=zt(e.parser,{cols:a,addJot:!0,autoTag:i?void 0:Fi(e.envName),emptySingleRow:!0,colSeparationType:r,maxNumCols:i?2:void 0,leqno:e.parser.settings.leqno},"display"),l=0,c=0,h={type:"ordgroup",mode:e.mode,body:[]};if(n[0]&&n[0].type==="ordgroup"){for(var m="",f=0;f<n[0].body.length;f++){var y=Y(n[0].body[f],"textord");m+=y.text}l=Number(m),c=l*2}var b=!c;o.body.forEach(function(T){for(var N=1;N<T.length;N+=2){var B=Y(T[N],"styling"),E=Y(B.body[0],"ordgroup");E.body.unshift(h)}if(b)c<T.length&&(c=T.length);else{var z=T.length/2;if(l<z)throw new R("Too many math in a row: "+("expected "+l+", but got "+z),T[0])}});for(var $=0;$<c;++$){var A="r",S=0;$%2===1?A="l":$>0&&b&&(S=1),a[$]={type:"align",align:A,pregap:S,postgap:0}}return o.colSeparationType=b?"align":"alignat",o};rt({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var n=Ja(e[0]),a=n?[e[0]]:Y(e[0],"ordgroup").body,r=a.map(function(o){var l=Za(o),c=l.text;if("lcr".includes(c))return{type:"align",align:c};if(c==="|")return{type:"separator",separator:"|"};if(c===":")return{type:"separator",separator:":"};throw new R("Unknown column alignment: "+c,o)}),i={cols:r,hskipBeforeAndAfter:!0,maxNumCols:r.length};return zt(t.parser,i,Hi(t.envName))},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],n="c",a={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(t.envName.charAt(t.envName.length-1)==="*"){var r=t.parser;if(r.consumeSpaces(),r.fetch().text==="["){if(r.consume(),r.consumeSpaces(),n=r.fetch().text,!"lcr".includes(n))throw new R("Expected l or c or r",r.nextToken);r.consume(),r.consumeSpaces(),r.expect("]"),r.consume(),a.cols=[{type:"align",align:n}]}}var i=zt(t.parser,a,Hi(t.envName)),o=Math.max(0,...i.body.map(l=>l.length));return i.cols=new Array(o).fill({type:"align",align:n}),e?{type:"leftright",mode:t.mode,body:[i],left:e[0],right:e[1],rightColor:void 0}:i},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},n=zt(t.parser,e,"script");return n.colSeparationType="small",n},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var n=Ja(e[0]),a=n?[e[0]]:Y(e[0],"ordgroup").body,r=a.map(function(l){var c=Za(l),h=c.text;if("lc".includes(h))return{type:"align",align:h};throw new R("Unknown column alignment: "+h,l)});if(r.length>1)throw new R("{subarray} can contain only one column");var i={cols:r,hskipBeforeAndAfter:!1,arraystretch:.5},o=zt(t.parser,i,"script");if(o.body.length>0&&o.body[0].length>1)throw new R("{subarray} can contain only one column");return o},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=zt(t.parser,e,Hi(t.envName));return{type:"leftright",mode:t.mode,body:[n],left:t.envName.includes("r")?".":"\\{",right:t.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:$0,htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){cu.has(t.envName)&&rr(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:Fi(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return zt(t.parser,e,"display")},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:$0,htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){rr(t);var e={autoTag:Fi(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return zt(t.parser,e,"display")},htmlBuilder:it,mathmlBuilder:st});rt({type:"array",names:["CD"],props:{numArgs:0},handler(t){return rr(t),Kd(t.parser)},htmlBuilder:it,mathmlBuilder:st});p("\\nonumber","\\gdef\\@eqnsw{0}");p("\\notag","\\nonumber");F({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(t,e){throw new R(t.funcName+" valid only within array environment")}});var Fs=x0;F({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];if(r.type!=="ordgroup")throw new R("Invalid environment name",r);for(var i="",o=0;o<r.body.length;++o)i+=Y(r.body[o],"textord").text;if(a==="\\begin"){if(!Fs.hasOwnProperty(i))throw new R("No such environment: "+i,r);var l=Fs[i],{args:c,optArgs:h}=n.parseArguments("\\begin{"+i+"}",l),m={mode:n.mode,envName:i,parser:n},f=l.handler(m,c,h);n.expect("\\end",!1);var y=n.nextToken,b=Y(n.parseFunction(),"environment");if(b.name!==i)throw new R("Mismatch: \\begin{"+i+"} matched by \\end{"+b.name+"}",y);return f}return{type:"environment",mode:n.mode,name:i,nameGroup:r}}});var S0=(t,e)=>{var n=t.font,a=e.withFont(n);return Z(t.body,a)},A0=(t,e)=>{var n=t.font,a=e.withFont(n);return ee(t.body,a)},Hs={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};F({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=Ba(e[0]),i=a;return i in Hs&&(i=Hs[i]),{type:"font",mode:n.mode,font:i.slice(1),body:r}},htmlBuilder:S0,mathmlBuilder:A0});F({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"mclass",mode:n.mode,mclass:er(a),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:a}],isCharacterBox:xt(a)}}});F({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,breakOnTokenText:r}=t,{mode:i}=n,o=n.parseExpression(!0,r);return{type:"font",mode:i,font:"math"+a.slice(1),body:{type:"ordgroup",mode:n.mode,body:o}}},htmlBuilder:S0,mathmlBuilder:A0});var uu=(t,e)=>{var n=e.style,a=n.fracNum(),r=n.fracDen(),i;i=e.havingStyle(a);var o=Z(t.numer,i,e);if(t.continued){var l=8.5/e.fontMetrics().ptPerEm,c=3.5/e.fontMetrics().ptPerEm;o.height=o.height<l?l:o.height,o.depth=o.depth<c?c:o.depth}i=e.havingStyle(r);var h=Z(t.denom,i,e),m,f,y;t.hasBarLine?(t.barSize?(f=ie(t.barSize,e),m=Sn("frac-line",e,f)):m=Sn("frac-line",e),f=m.height,y=m.height):(m=null,f=0,y=e.fontMetrics().defaultRuleThickness);var b,$,A;n.size===Q.DISPLAY.size?(b=e.fontMetrics().num1,f>0?$=3*y:$=7*y,A=e.fontMetrics().denom1):(f>0?(b=e.fontMetrics().num2,$=y):(b=e.fontMetrics().num3,$=3*y),A=e.fontMetrics().denom2);var S;if(m){var N=e.fontMetrics().axisHeight;b-o.depth-(N+.5*f)<$&&(b+=$-(b-o.depth-(N+.5*f))),N-.5*f-(h.height-A)<$&&(A+=$-(N-.5*f-(h.height-A)));var B=-(N-.5*f);S=K({positionType:"individualShift",children:[{type:"elem",elem:h,shift:A},{type:"elem",elem:m,shift:B},{type:"elem",elem:o,shift:-b}]})}else{var T=b-o.depth-(h.height-A);T<$&&(b+=.5*($-T),A+=.5*($-T)),S=K({positionType:"individualShift",children:[{type:"elem",elem:h,shift:A},{type:"elem",elem:o,shift:-b}]})}i=e.havingStyle(n),S.height*=i.sizeMultiplier/e.sizeMultiplier,S.depth*=i.sizeMultiplier/e.sizeMultiplier;var E;n.size===Q.DISPLAY.size?E=e.fontMetrics().delim1:n.size===Q.SCRIPTSCRIPT.size?E=e.havingStyle(Q.SCRIPT).fontMetrics().delim2:E=e.fontMetrics().delim2;var z,P;return t.leftDelim==null?z=Zn(e,["mopen"]):z=ii(t.leftDelim,E,!0,e.havingStyle(n),t.mode,["mopen"]),t.continued?P=_([]):t.rightDelim==null?P=Zn(e,["mclose"]):P=ii(t.rightDelim,E,!0,e.havingStyle(n),t.mode,["mclose"]),_(["mord"].concat(i.sizingClasses(e)),[z,_(["mfrac"],[S]),P],e)},hu=(t,e)=>{var n=new q("mfrac",[ee(t.numer,e),ee(t.denom,e)]);if(!t.hasBarLine)n.setAttribute("linethickness","0px");else if(t.barSize){var a=ie(t.barSize,e);n.setAttribute("linethickness",L(a))}if(t.leftDelim!=null||t.rightDelim!=null){var r=[];if(t.leftDelim!=null){var i=new q("mo",[new ue(t.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),r.push(i)}if(r.push(n),t.rightDelim!=null){var o=new q("mo",[new ue(t.rightDelim.replace("\\",""))]);o.setAttribute("fence","true"),r.push(o)}return zi(r)}return n},T0=(t,e)=>{if(!e)return t;var n={type:"styling",mode:t.mode,style:e,body:[t]};return n};F({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=e[1],o,l=null,c=null;switch(a){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":o=!0;break;case"\\\\atopfrac":o=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":o=!1,l="(",c=")";break;case"\\\\bracefrac":o=!1,l="\\{",c="\\}";break;case"\\\\brackfrac":o=!1,l="[",c="]";break;default:throw new Error("Unrecognized genfrac command")}var h=a==="\\cfrac",m=null;return h||a.startsWith("\\d")?m="display":a.startsWith("\\t")&&(m="text"),T0({type:"genfrac",mode:n.mode,numer:r,denom:i,continued:h,hasBarLine:o,leftDelim:l,rightDelim:c,barSize:null},m)},htmlBuilder:uu,mathmlBuilder:hu});F({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(t){var{parser:e,funcName:n,token:a}=t,r;switch(n){case"\\over":r="\\frac";break;case"\\choose":r="\\binom";break;case"\\atop":r="\\\\atopfrac";break;case"\\brace":r="\\\\bracefrac";break;case"\\brack":r="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:r,token:a}}});var Ps=["display","text","script","scriptscript"],js=function(e){var n=null;return e.length>0&&(n=e,n=n==="."?null:n),n};F({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(t,e){var{parser:n}=t,a=e[4],r=e[5],i=Ba(e[0]),o=i.type==="atom"&&i.family==="open"?js(i.text):null,l=Ba(e[1]),c=l.type==="atom"&&l.family==="close"?js(l.text):null,h=Y(e[2],"size"),m,f=null;h.isBlank?m=!0:(f=h.value,m=f.number>0);var y=null,b=e[3];if(b.type==="ordgroup"){if(b.body.length>0){var $=Y(b.body[0],"textord");y=Ps[Number($.text)]}}else b=Y(b,"textord"),y=Ps[Number(b.text)];return T0({type:"genfrac",mode:n.mode,numer:a,denom:r,continued:!1,hasBarLine:m,barSize:f,leftDelim:o,rightDelim:c},y)}});F({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(t,e){var{parser:n,funcName:a,token:r}=t;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:Y(e[0],"size").value,token:r}}});F({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=Y(e[1],"infix").size;if(!i)throw new Error("\\\\abovefrac expected size, but got "+String(i));var o=e[2],l=i.number>0;return{type:"genfrac",mode:n.mode,numer:r,denom:o,continued:!1,hasBarLine:l,barSize:i,leftDelim:null,rightDelim:null}}});var C0=(t,e)=>{var n=e.style,a,r;t.type==="supsub"?(a=t.sup?Z(t.sup,e.havingStyle(n.sup()),e):Z(t.sub,e.havingStyle(n.sub()),e),r=Y(t.base,"horizBrace")):r=Y(t,"horizBrace");var i=Z(r.base,e.havingBaseStyle(Q.DISPLAY)),o=Ka(r,e),l;if(r.isOver?l=K({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:o,wrapperClasses:["svg-align"]}]}):l=K({positionType:"bottom",positionData:i.depth+.1+o.height,children:[{type:"elem",elem:o,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),a){var c=_(["minner",r.isOver?"mover":"munder"],[l],e);r.isOver?l=K({positionType:"firstBaseline",children:[{type:"elem",elem:c},{type:"kern",size:.2},{type:"elem",elem:a}]}):l=K({positionType:"bottom",positionData:c.depth+.2+a.height+a.depth,children:[{type:"elem",elem:a},{type:"kern",size:.2},{type:"elem",elem:c}]})}return _(["minner",r.isOver?"mover":"munder"],[l],e)},pu=(t,e)=>{var n=Xa(t.label);return new q(t.isOver?"mover":"munder",[ee(t.base,e),n])};F({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"horizBrace",mode:n.mode,label:a,isOver:a.includes("\\over"),base:e[0]}},htmlBuilder:C0,mathmlBuilder:pu});F({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[1],r=Y(e[0],"url").url;return n.settings.isTrusted({command:"\\href",url:r})?{type:"href",mode:n.mode,href:r,body:de(a)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var n=fe(t.body,e,!1);return Td(t.href,[],n,e)},mathmlBuilder:(t,e)=>{var n=Lt(t.body,e);return n instanceof q||(n=new q("mrow",[n])),n.setAttribute("href",t.href),n}});F({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=Y(e[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:a}))return n.formatUnsupportedCmd("\\url");for(var r=[],i=0;i<a.length;i++){var o=a[i];o==="~"&&(o="\\textasciitilde"),r.push({type:"textord",mode:"text",text:o})}var l={type:"text",mode:n.mode,font:"\\texttt",body:r};return{type:"href",mode:n.mode,href:a,body:de(l)}}});F({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(t,e){var{parser:n}=t;return{type:"hbox",mode:n.mode,body:de(e[0])}},htmlBuilder(t,e){var n=fe(t.body,e.withFont(""),!1);return $t(n)},mathmlBuilder(t,e){return new q("mrow",Be(t.body,e.withFont("")))}});F({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,token:r}=t,i=Y(e[0],"raw").string,o=e[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var l,c={};switch(a){case"\\htmlClass":c.class=i,l={command:"\\htmlClass",class:i};break;case"\\htmlId":c.id=i,l={command:"\\htmlId",id:i};break;case"\\htmlStyle":c.style=i,l={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var h=i.split(","),m=0;m<h.length;m++){var f=h[m],y=f.indexOf("=");if(y<0)throw new R("\\htmlData key/value '"+f+"' missing equals sign");var b=f.slice(0,y),$=f.slice(y+1);c["data-"+b.trim()]=$}l={command:"\\htmlData",attributes:c};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(l)?{type:"html",mode:n.mode,attributes:c,body:de(o)}:n.formatUnsupportedCmd(a)},htmlBuilder:(t,e)=>{var n=fe(t.body,e,!1),a=["enclosing"];t.attributes.class&&a.push(...t.attributes.class.trim().split(/\s+/));var r=_(a,n,e);for(var i in t.attributes)i!=="class"&&t.attributes.hasOwnProperty(i)&&r.setAttribute(i,t.attributes[i]);return r},mathmlBuilder:(t,e)=>Lt(t.body,e)});F({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"htmlmathml",mode:n.mode,html:de(e[0]),mathml:de(e[1])}},htmlBuilder:(t,e)=>{var n=fe(t.html,e,!1);return $t(n)},mathmlBuilder:(t,e)=>Lt(t.mathml,e)});var Er=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var n=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!n)throw new R("Invalid size: '"+e+"' in \\includegraphics");var a={number:+(n[1]+n[2]),unit:n[3]};if(!Wo(a))throw new R("Invalid unit: '"+a.unit+"' in \\includegraphics.");return a};F({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(t,e,n)=>{var{parser:a}=t,r={number:0,unit:"em"},i={number:.9,unit:"em"},o={number:0,unit:"em"},l="";if(n[0])for(var c=Y(n[0],"raw").string,h=c.split(","),m=0;m<h.length;m++){var f=h[m].split("=");if(f.length===2){var y=f[1].trim();switch(f[0].trim()){case"alt":l=y;break;case"width":r=Er(y);break;case"height":i=Er(y);break;case"totalheight":o=Er(y);break;default:throw new R("Invalid key: '"+f[0]+"' in \\includegraphics.")}}}var b=Y(e[0],"url").url;return l===""&&(l=b,l=l.replace(/^.*[\\/]/,""),l=l.substring(0,l.lastIndexOf("."))),a.settings.isTrusted({command:"\\includegraphics",url:b})?{type:"includegraphics",mode:a.mode,alt:l,width:r,height:i,totalheight:o,src:b}:a.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var n=ie(t.height,e),a=0;t.totalheight.number>0&&(a=ie(t.totalheight,e)-n);var r=0;t.width.number>0&&(r=ie(t.width,e));var i={height:L(n+a)};r>0&&(i.width=L(r)),a>0&&(i.verticalAlign=L(-a));var o=new md(t.src,t.alt,i);return o.height=n,o.depth=a,o},mathmlBuilder:(t,e)=>{var n=new q("mglyph",[]);n.setAttribute("alt",t.alt);var a=ie(t.height,e),r=0;if(t.totalheight.number>0&&(r=ie(t.totalheight,e)-a,n.setAttribute("valign",L(-r))),n.setAttribute("height",L(a+r)),t.width.number>0){var i=ie(t.width,e);n.setAttribute("width",L(i))}return n.setAttribute("src",t.src),n}});F({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=Y(e[0],"size");if(n.settings.strict){var i=a[1]==="m",o=r.value.unit==="mu";i?(o||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" supports only mu units, "+("not "+r.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" works only in math mode")):o&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:r.value}},htmlBuilder(t,e){return Xo(t.dimension,e)},mathmlBuilder(t,e){var n=ie(t.dimension,e);return new n0(n)}});F({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"lap",mode:n.mode,alignment:a.slice(5),body:r}},htmlBuilder:(t,e)=>{var n;t.alignment==="clap"?(n=_([],[Z(t.body,e)]),n=_(["inner"],[n],e)):n=_(["inner"],[Z(t.body,e)]);var a=_(["fix"],[]),r=_([t.alignment],[n,a],e),i=_(["strut"]);return i.style.height=L(r.height+r.depth),r.depth&&(i.style.verticalAlign=L(-r.depth)),r.children.unshift(i),r=_(["thinbox"],[r],e),_(["mord","vbox"],[r],e)},mathmlBuilder:(t,e)=>{var n=new q("mpadded",[ee(t.body,e)]);if(t.alignment!=="rlap"){var a=t.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",a+"width")}return n.setAttribute("width","0px"),n}});F({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){var{funcName:n,parser:a}=t,r=a.mode;a.switchMode("math");var i=n==="\\("?"\\)":"$",o=a.parseExpression(!1,i);return a.expect(i),a.switchMode(r),{type:"styling",mode:a.mode,style:"text",resetFont:!0,body:o}}});F({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){throw new R("Mismatched "+t.funcName)}});var Ws=(t,e)=>{switch(e.style.size){case Q.DISPLAY.size:return t.display;case Q.TEXT.size:return t.text;case Q.SCRIPT.size:return t.script;case Q.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};F({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"mathchoice",mode:n.mode,display:de(e[0]),text:de(e[1]),script:de(e[2]),scriptscript:de(e[3])}},htmlBuilder:(t,e)=>{var n=Ws(t,e),a=fe(n,e,!1);return $t(a)},mathmlBuilder:(t,e)=>{var n=Ws(t,e);return Lt(n,e)}});var N0=(t,e,n,a,r,i,o)=>{t=_([],[t]);var l=n&&xt(n),c,h;if(e){var m=Z(e,a.havingStyle(r.sup()),a);h={elem:m,kern:Math.max(a.fontMetrics().bigOpSpacing1,a.fontMetrics().bigOpSpacing3-m.depth)}}if(n){var f=Z(n,a.havingStyle(r.sub()),a);c={elem:f,kern:Math.max(a.fontMetrics().bigOpSpacing2,a.fontMetrics().bigOpSpacing4-f.height)}}var y;if(h&&c){var b=a.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+t.depth+o;y=K({positionType:"bottom",positionData:b,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:L(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:L(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else if(c){var $=t.height-o;y=K({positionType:"top",positionData:$,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:L(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t}]})}else if(h){var A=t.depth+o;y=K({positionType:"bottom",positionData:A,children:[{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:L(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else return t;var S=[y];if(c&&i!==0&&!l){var T=_(["mspace"],[],a);T.style.marginRight=L(i),S.unshift(T)}return _(["mop","op-limits"],S,a)},M0=new Set(["\\smallint"]),In=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=Y(t.base,"op"),r=!0):i=Y(t,"op");var o=e.style,l=!1;o.size===Q.DISPLAY.size&&i.symbol&&!M0.has(i.name)&&(l=!0);var c,h;if(i.symbol){var m=l?"Size2-Regular":"Size1-Regular",f="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(f=i.name.slice(1),i.name=f==="oiint"?"\\iint":"\\iiint"),c=Ne(i.name,m,"math",e,["mop","op-symbol",l?"large-op":"small-op"]),h=c.italic,f.length>0){var y=Zo(f+"Size"+(l?"2":"1"),e);c=K({positionType:"individualShift",children:[{type:"elem",elem:c,shift:0},{type:"elem",elem:y,shift:l?.08:0}]}),i.name="\\"+f,c.classes.unshift("mop"),c.italic=h}}else if(i.body){var b=fe(i.body,e,!0);b.length===1&&b[0]instanceof ze?(c=b[0],c.classes[0]="mop"):c=_(["mop"],b,e)}else{for(var $=[],A=1;A<i.name.length;A++)$.push(qi(i.name[A],i.mode,e));c=_(["mop"],$,e)}var S=0,T=0;if((c instanceof ze||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var N;S=(c.height-c.depth)/2-e.fontMetrics().axisHeight,T=(N=c.italic)!=null?N:0}return r?N0(c,n,a,e,o,T,S):(S&&(c.style.position="relative",c.style.top=L(S)),c)},oa=(t,e)=>{var n;if(t.symbol)n=new q("mo",[We(t.name,t.mode)]),M0.has(t.name)&&n.setAttribute("largeop","false");else if(t.body)n=new q("mo",Be(t.body,e));else{n=new q("mi",[new ue(t.name.slice(1))]);var a=new q("mo",[We("⁡","text")]);t.parentIsSupSub?n=new q("mrow",[n,a]):n=t0([n,a])}return n},mu={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};F({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=a;return r.length===1&&(r=mu[r]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:In,mathmlBuilder:oa});F({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:de(a)}},htmlBuilder:In,mathmlBuilder:oa});var fu={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};F({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:In,mathmlBuilder:oa});F({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:In,mathmlBuilder:oa});F({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(t){var{parser:e,funcName:n}=t,a=n;return a.length===1&&(a=fu[a]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:In,mathmlBuilder:oa});var E0=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=Y(t.base,"operatorname"),r=!0):i=Y(t,"operatorname");var o;if(i.body.length>0){for(var l=i.body.map(f=>{var y="text"in f?f.text:void 0;return typeof y=="string"?{type:"textord",mode:f.mode,text:y}:f}),c=fe(l,e.withFont("mathrm"),!0),h=0;h<c.length;h++){var m=c[h];m instanceof ze&&(m.text=m.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}o=_(["mop"],c,e)}else o=_(["mop"],[],e);return r?N0(o,n,a,e,e.style,0,0):o},vu=(t,e)=>{for(var n=Be(t.body,e.withFont("mathrm")),a=!0,r=0;r<n.length;r++){var i=n[r];if(!(i instanceof n0))if(i instanceof q)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var o=i.children[0];i.children.length===1&&o instanceof ue?o.text=o.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):a=!1;break}default:a=!1}else a=!1}if(a){var l=n.map(m=>m.toText()).join("");n=[new ue(l)]}var c=new q("mi",n);c.setAttribute("mathvariant","normal");var h=new q("mo",[We("⁡","text")]);return t.parentIsSupSub?new q("mrow",[c,h]):t0([c,h])};F({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"operatorname",mode:n.mode,body:de(r),alwaysHandleSupSub:a==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:E0,mathmlBuilder:vu});p("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");Zt({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?$t(fe(t.body,e,!1)):_(["mord"],fe(t.body,e,!0),e)},mathmlBuilder(t,e){return Lt(t.body,e,!0)}});F({type:"overline",names:["\\overline"],props:{numArgs:1},handler(t,e){var{parser:n}=t,a=e[0];return{type:"overline",mode:n.mode,body:a}},htmlBuilder(t,e){var n=Z(t.body,e.havingCrampedStyle()),a=Sn("overline-line",e),r=e.fontMetrics().defaultRuleThickness,i=K({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*r},{type:"elem",elem:a},{type:"kern",size:r}]});return _(["mord","overline"],[i],e)},mathmlBuilder(t,e){var n=new q("mo",[new ue("‾")]);n.setAttribute("stretchy","true");var a=new q("mover",[ee(t.body,e),n]);return a.setAttribute("accent","true"),a}});F({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"phantom",mode:n.mode,body:de(a)}},htmlBuilder:(t,e)=>{var n=fe(t.body,e.withPhantom(),!1);return $t(n)},mathmlBuilder:(t,e)=>{var n=Be(t.body,e);return new q("mphantom",n)}});p("\\hphantom","\\smash{\\phantom{#1}}");F({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"vphantom",mode:n.mode,body:a}},htmlBuilder:(t,e)=>{var n=_(["inner"],[Z(t.body,e.withPhantom())]),a=_(["fix"],[]);return _(["mord","rlap"],[n,a],e)},mathmlBuilder:(t,e)=>{var n=Be(de(t.body),e),a=new q("mphantom",n),r=new q("mpadded",[a]);return r.setAttribute("width","0px"),r}});F({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t,a=Y(e[0],"size").value,r=e[1];return{type:"raisebox",mode:n.mode,dy:a,body:r}},htmlBuilder(t,e){var n=Z(t.body,e),a=ie(t.dy,e);return K({positionType:"shift",positionData:-a,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new q("mpadded",[ee(t.body,e)]),a=t.dy.number+t.dy.unit;return n.setAttribute("voffset",a),n}});F({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(t){var{parser:e}=t;return{type:"internal",mode:e.mode}}});F({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(t,e,n){var{parser:a}=t,r=n[0],i=Y(e[0],"size"),o=Y(e[1],"size");return{type:"rule",mode:a.mode,shift:r&&Y(r,"size").value,width:i.value,height:o.value}},htmlBuilder(t,e){var n=_(["mord","rule"],[],e),a=ie(t.width,e),r=ie(t.height,e),i=t.shift?ie(t.shift,e):0;return n.style.borderRightWidth=L(a),n.style.borderTopWidth=L(r),n.style.bottom=L(i),n.width=a,n.height=r+i,n.depth=-i,n.maxFontSize=r*1.125*e.sizeMultiplier,n},mathmlBuilder(t,e){var n=ie(t.width,e),a=ie(t.height,e),r=t.shift?ie(t.shift,e):0,i=e.color&&e.getColor()||"black",o=new q("mspace");o.setAttribute("mathbackground",i),o.setAttribute("width",L(n)),o.setAttribute("height",L(a));var l=new q("mpadded",[o]);return r>=0?l.setAttribute("height",L(r)):(l.setAttribute("height",L(r)),l.setAttribute("depth",L(-r))),l.setAttribute("voffset",L(r)),l}});function I0(t,e,n){for(var a=fe(t,e,!1),r=e.sizeMultiplier/n.sizeMultiplier,i=0;i<a.length;i++){var o=a[i].classes.indexOf("sizing");o<0?Array.prototype.push.apply(a[i].classes,e.sizingClasses(n)):a[i].classes[o+1]==="reset-size"+e.size&&(a[i].classes[o+1]="reset-size"+n.size),a[i].height*=r,a[i].depth*=r}return $t(a)}var Gs=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],bu=(t,e)=>{var n=e.havingSize(t.size);return I0(t.body,n,e)};F({type:"sizing",names:Gs,props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!1,n);return{type:"sizing",mode:r.mode,size:Gs.indexOf(a)+1,body:i}},htmlBuilder:bu,mathmlBuilder:(t,e)=>{var n=e.havingSize(t.size),a=Be(t.body,n),r=new q("mstyle",a);return r.setAttribute("mathsize",L(n.sizeMultiplier)),r}});F({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(t,e,n)=>{var{parser:a}=t,r=!1,i=!1,o=n[0]&&Y(n[0],"ordgroup");if(o)for(var l,c=0;c<o.body.length;++c){var h=o.body[c];if(l=Za(h).text,l==="t")r=!0;else if(l==="b")i=!0;else{r=!1,i=!1;break}}else r=!0,i=!0;var m=e[0];return{type:"smash",mode:a.mode,body:m,smashHeight:r,smashDepth:i}},htmlBuilder:(t,e)=>{var n=_([],[Z(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return n;if(t.smashHeight&&(n.height=0),t.smashDepth&&(n.depth=0),t.smashHeight&&t.smashDepth)return _(["mord","smash"],[n],e);if(n.children)for(var a=0;a<n.children.length;a++)t.smashHeight&&(n.children[a].height=0),t.smashDepth&&(n.children[a].depth=0);var r=K({positionType:"firstBaseline",children:[{type:"elem",elem:n}]});return _(["mord"],[r],e)},mathmlBuilder:(t,e)=>{var n=new q("mpadded",[ee(t.body,e)]);return t.smashHeight&&n.setAttribute("height","0px"),t.smashDepth&&n.setAttribute("depth","0px"),n}});F({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a}=t,r=n[0],i=e[0];return{type:"sqrt",mode:a.mode,body:i,index:r}},htmlBuilder(t,e){var n=Z(t.body,e.havingCrampedStyle());n.height===0&&(n.height=e.fontMetrics().xHeight),n=An(n,e);var a=e.fontMetrics(),r=a.defaultRuleThickness,i=r;e.style.id<Q.TEXT.id&&(i=e.fontMetrics().xHeight);var o=r+i/4,l=n.height+n.depth+o+r,{span:c,ruleWidth:h,advanceWidth:m}=au(l,e),f=c.height-h;f>n.height+n.depth+o&&(o=(o+f-n.height-n.depth)/2);var y=c.height-n.height-o-h;n.style.paddingLeft=L(m);var b=K({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+y)},{type:"elem",elem:c},{type:"kern",size:h}]});if(t.index){var $=e.havingStyle(Q.SCRIPTSCRIPT),A=Z(t.index,$,e),S=.6*(b.height-b.depth),T=K({positionType:"shift",positionData:-S,children:[{type:"elem",elem:A}]}),N=_(["root"],[T]);return _(["mord","sqrt"],[N,b],e)}else return _(["mord","sqrt"],[b],e)},mathmlBuilder(t,e){var{body:n,index:a}=t;return a?new q("mroot",[ee(n,e),ee(a,e)]):new q("msqrt",[ee(n,e)])}});var si={display:Q.DISPLAY,text:Q.TEXT,script:Q.SCRIPT,scriptscript:Q.SCRIPTSCRIPT};function gu(t){return t in si}F({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t,e){var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!0,n),o=a.slice(1,a.length-5);if(!gu(o))throw new Error("Unknown style: "+o);return{type:"styling",mode:r.mode,style:o,body:i}},htmlBuilder(t,e){var n=si[t.style],a=e.havingStyle(n);return t.resetFont&&(a=a.withFont("")),I0(t.body,a,e)},mathmlBuilder(t,e){var n=si[t.style],a=e.havingStyle(n);t.resetFont&&(a=a.withFont(""));var r=Be(t.body,a),i=new q("mstyle",r),o={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},l=o[t.style];return i.setAttribute("scriptlevel",l[0]),i.setAttribute("displaystyle",l[1]),i}});var yu=function(e,n){var a=e.base;if(a)if(a.type==="op"){var r=a.limits&&(n.style.size===Q.DISPLAY.size||a.alwaysHandleSupSub);return r?In:null}else if(a.type==="operatorname"){var i=a.alwaysHandleSupSub&&(n.style.size===Q.DISPLAY.size||a.limits);return i?E0:null}else{if(a.type==="accent")return xt(a.base)?Bi:null;if(a.type==="horizBrace"){var o=!e.sub;return o===a.isOver?C0:null}else return null}else return null};Zt({type:"supsub",htmlBuilder(t,e){var n=yu(t,e);if(n)return n(t,e);var{base:a,sup:r,sub:i}=t,o=Z(a,e),l,c,h=e.fontMetrics(),m=0,f=0,y=a&&xt(a);if(r){var b=e.havingStyle(e.style.sup());l=Z(r,b,e),y||(m=o.height-b.fontMetrics().supDrop*b.sizeMultiplier/e.sizeMultiplier)}if(i){var $=e.havingStyle(e.style.sub());c=Z(i,$,e),y||(f=o.depth+$.fontMetrics().subDrop*$.sizeMultiplier/e.sizeMultiplier)}var A;e.style===Q.DISPLAY?A=h.sup1:e.style.cramped?A=h.sup3:A=h.sup2;var S=e.sizeMultiplier,T=L(.5/h.ptPerEm/S),N=null;if(c){var B=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");if(o instanceof ze||B){var E;N=L(-((E=o.italic)!=null?E:0))}}var z;if(l&&c){m=Math.max(m,A,l.depth+.25*h.xHeight),f=Math.max(f,h.sub2);var P=h.defaultRuleThickness,I=4*P;if(m-l.depth-(c.height-f)<I){f=I-(m-l.depth)+c.height;var O=.8*h.xHeight-(m-l.depth);O>0&&(m+=O,f-=O)}var D=[{type:"elem",elem:c,shift:f,marginRight:T,marginLeft:N},{type:"elem",elem:l,shift:-m,marginRight:T}];z=K({positionType:"individualShift",children:D})}else if(c){f=Math.max(f,h.sub1,c.height-.8*h.xHeight);var V=[{type:"elem",elem:c,marginLeft:N,marginRight:T}];z=K({positionType:"shift",positionData:f,children:V})}else if(l)m=Math.max(m,A,l.depth+.25*h.xHeight),z=K({positionType:"shift",positionData:-m,children:[{type:"elem",elem:l,marginRight:T}]});else throw new Error("supsub must have either sup or sub.");var U=ti(o,"right")||"mord";return _([U],[o,_(["msupsub"],[z])],e)},mathmlBuilder(t,e){var n=!1,a,r;t.base&&t.base.type==="horizBrace"&&(r=!!t.sup,r===t.base.isOver&&(n=!0,a=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var i=[ee(t.base,e)];t.sub&&i.push(ee(t.sub,e)),t.sup&&i.push(ee(t.sup,e));var o;if(n)o=a?"mover":"munder";else if(t.sub)if(t.sup){var h=t.base;h&&h.type==="op"&&h.limits&&e.style===Q.DISPLAY||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(e.style===Q.DISPLAY||h.limits)?o="munderover":o="msubsup"}else{var c=t.base;c&&c.type==="op"&&c.limits&&(e.style===Q.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||e.style===Q.DISPLAY)?o="munder":o="msub"}else{var l=t.base;l&&l.type==="op"&&l.limits&&(e.style===Q.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||e.style===Q.DISPLAY)?o="mover":o="msup"}return new q(o,i)}});Zt({type:"atom",htmlBuilder(t,e){return qi(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var n=new q("mo",[We(t.text,t.mode)]);if(t.family==="bin"){var a=Oi(t,e);a==="bold-italic"&&n.setAttribute("mathvariant",a)}else t.family==="punct"?n.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&n.setAttribute("stretchy","false");return n}});var _0={mi:"italic",mn:"normal",mtext:"normal"};Zt({type:"mathord",htmlBuilder(t,e){return Va(t,e,"mathord")},mathmlBuilder(t,e){var n=new q("mi",[We(t.text,t.mode,e)]),a=Oi(t,e)||"italic";return a!==_0[n.type]&&n.setAttribute("mathvariant",a),n}});Zt({type:"textord",htmlBuilder(t,e){return Va(t,e,"textord")},mathmlBuilder(t,e){var n=We(t.text,t.mode,e),a=Oi(t,e)||"normal",r;return t.mode==="text"?r=new q("mtext",[n]):/[0-9]/.test(t.text)?r=new q("mn",[n]):t.text==="\\prime"?r=new q("mo",[n]):r=new q("mi",[n]),a!==_0[r.type]&&r.setAttribute("mathvariant",a),r}});var Ir={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},_r={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Zt({type:"spacing",htmlBuilder(t,e){if(_r.hasOwnProperty(t.text)){var n=_r[t.text].className||"";if(t.mode==="text"){var a=Va(t,e,"textord");return a.classes.push(n),a}else return _(["mspace",n],[qi(t.text,t.mode,e)],e)}else{if(Ir.hasOwnProperty(t.text))return _(["mspace",Ir[t.text]],[],e);throw new R('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var n;if(_r.hasOwnProperty(t.text))n=new q("mtext",[new ue(" ")]);else{if(Ir.hasOwnProperty(t.text))return new q("mspace");throw new R('Unknown type of space "'+t.text+'"')}return n}});var Us=()=>{var t=new q("mtd",[]);return t.setAttribute("width","50%"),t};Zt({type:"tag",mathmlBuilder(t,e){var n=new q("mtable",[new q("mtr",[Us(),new q("mtd",[Lt(t.body,e)]),Us(),new q("mtd",[Lt(t.tag,e)])])]);return n.setAttribute("width","100%"),n}});var Qs={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Ys={"\\textbf":"textbf","\\textmd":"textmd"},wu={"\\textit":"textit","\\textup":"textup"},Vs=(t,e)=>{var n=t.font;if(n){if(Qs[n])return e.withTextFontFamily(Qs[n]);if(Ys[n])return e.withTextFontWeight(Ys[n]);if(n==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(wu[n])};F({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"text",mode:n.mode,body:de(r),font:a}},htmlBuilder(t,e){var n=Vs(t,e),a=fe(t.body,n,!0);return _(["mord","text"],a,n)},mathmlBuilder(t,e){var n=Vs(t,e);return Lt(t.body,n)}});F({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"underline",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=Z(t.body,e),a=Sn("underline-line",e),r=e.fontMetrics().defaultRuleThickness,i=K({positionType:"top",positionData:n.height,children:[{type:"kern",size:r},{type:"elem",elem:a},{type:"kern",size:3*r},{type:"elem",elem:n}]});return _(["mord","underline"],[i],e)},mathmlBuilder(t,e){var n=new q("mo",[new ue("‾")]);n.setAttribute("stretchy","true");var a=new q("munder",[ee(t.body,e),n]);return a.setAttribute("accentunder","true"),a}});F({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"vcenter",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=Z(t.body,e),a=e.fontMetrics().axisHeight,r=.5*(n.height-a-(n.depth+a));return K({positionType:"shift",positionData:r,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new q("mpadded",[ee(t.body,e)],["vcenter"]);return new q("mrow",[n])}});F({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(t,e,n){throw new R("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var n=Xs(t),a=[],r=e.havingStyle(e.style.text()),i=0;i<n.length;i++){var o=n[i];o==="~"&&(o="\\textasciitilde"),a.push(Ne(o,"Typewriter-Regular",t.mode,r,["mord","texttt"]))}return _(["mord","text"].concat(r.sizingClasses(e)),Vo(a),r)},mathmlBuilder(t,e){var n=new ue(Xs(t)),a=new q("mtext",[n]);return a.setAttribute("mathvariant","monospace"),a}});var Xs=t=>t.body.replace(/ /g,t.star?"␣":" "),Nt=Jo,R0=`[ \r
	]`,xu="\\\\[a-zA-Z@]+",ku="\\\\[^\uD800-\uDFFF]",$u="("+xu+")"+R0+"*",Su=`\\\\(
|[ \r	]+
?)[ \r	]*`,oi="[̀-ͯ]",Au=new RegExp(oi+"+$"),Tu="("+R0+"+)|"+(Su+"|")+"([!-\\[\\]-‧‪-퟿豈-￿]"+(oi+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(oi+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+$u)+("|"+ku+")");class Ks{constructor(e,n){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=n,this.tokenRegex=new RegExp(Tu,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,n){this.catcodes[e]=n}lex(){var e=this.input,n=this.tokenRegex.lastIndex;if(n===e.length)return new Le("EOF",new Re(this,n,n));var a=this.tokenRegex.exec(e);if(a===null||a.index!==n)throw new R("Unexpected character: '"+e[n]+"'",new Le(e[n],new Re(this,n,n+1)));var r=a[6]||a[3]||(a[2]?"\\ ":" ");if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=i+1,this.lex()}return new Le(r,new Re(this,n,this.tokenRegex.lastIndex))}}class Cu{constructor(e,n){e===void 0&&(e={}),n===void 0&&(n={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=n,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new R("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var n in e)e.hasOwnProperty(n)&&(e[n]==null?delete this.current[n]:this.current[n]=e[n])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,n,a){if(a===void 0&&(a=!1),a){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=n)}else{var i=this.undefStack[this.undefStack.length-1];i&&!i.hasOwnProperty(e)&&(i[e]=this.current[e])}n==null?delete this.current[e]:this.current[e]=n}}var Nu=k0;p("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});p("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});p("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});p("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});p("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var n=t.future();return e[0].length===1&&e[0][0].text===n.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});p("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");p("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var Zs={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};p("\\char",function(t){var e=t.popToken(),n,a=0;if(e.text==="'")n=8,e=t.popToken();else if(e.text==='"')n=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")a=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new R("\\char` missing argument");a=e.text.charCodeAt(0)}else n=10;if(n){if(a=Zs[e.text],a==null||a>=n)throw new R("Invalid base-"+n+" digit "+e.text);for(var r;(r=Zs[t.future().text])!=null&&r<n;)a*=n,a+=r,t.popToken()}return"\\@char{"+a+"}"});var Pi=(t,e,n,a)=>{var r=t.consumeArg().tokens;if(r.length!==1)throw new R("\\newcommand's first argument must be a macro name");var i=r[0].text,o=t.isDefined(i);if(o&&!e)throw new R("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!o&&!n)throw new R("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var l=0;if(r=t.consumeArg().tokens,r.length===1&&r[0].text==="["){for(var c="",h=t.expandNextToken();h.text!=="]"&&h.text!=="EOF";)c+=h.text,h=t.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new R("Invalid number of arguments: "+c);l=parseInt(c),r=t.consumeArg().tokens}return o&&a||t.macros.set(i,{tokens:r,numArgs:l}),""};p("\\newcommand",t=>Pi(t,!1,!0,!1));p("\\renewcommand",t=>Pi(t,!0,!1,!1));p("\\providecommand",t=>Pi(t,!0,!0,!0));p("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(n=>n.text).join("")),""});p("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(n=>n.text).join("")),""});p("\\show",t=>{var e=t.popToken(),n=e.text;return console.log(e,t.macros.get(n),Nt[n],te.math[n],te.text[n]),""});p("\\bgroup","{");p("\\egroup","}");p("~","\\nobreakspace");p("\\lq","`");p("\\rq","'");p("\\aa","\\r a");p("\\AA","\\r A");p("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}");p("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");p("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");p("ℬ","\\mathscr{B}");p("ℰ","\\mathscr{E}");p("ℱ","\\mathscr{F}");p("ℋ","\\mathscr{H}");p("ℐ","\\mathscr{I}");p("ℒ","\\mathscr{L}");p("ℳ","\\mathscr{M}");p("ℛ","\\mathscr{R}");p("ℭ","\\mathfrak{C}");p("ℌ","\\mathfrak{H}");p("ℨ","\\mathfrak{Z}");p("\\Bbbk","\\Bbb{k}");p("\\llap","\\mathllap{\\textrm{#1}}");p("\\rlap","\\mathrlap{\\textrm{#1}}");p("\\clap","\\mathclap{\\textrm{#1}}");p("\\mathstrut","\\vphantom{(}");p("\\underbar","\\underline{\\text{#1}}");p("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');p("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");p("\\ne","\\neq");p("≠","\\neq");p("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");p("∉","\\notin");p("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");p("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");p("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");p("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");p("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");p("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");p("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");p("⟂","\\perp");p("‼","\\mathclose{!\\mkern-0.8mu!}");p("∌","\\notni");p("⌜","\\ulcorner");p("⌝","\\urcorner");p("⌞","\\llcorner");p("⌟","\\lrcorner");p("©","\\copyright");p("®","\\textregistered");p("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');p("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');p("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');p("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');p("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");p("⋮","\\vdots");p("\\varGamma","\\mathit{\\Gamma}");p("\\varDelta","\\mathit{\\Delta}");p("\\varTheta","\\mathit{\\Theta}");p("\\varLambda","\\mathit{\\Lambda}");p("\\varXi","\\mathit{\\Xi}");p("\\varPi","\\mathit{\\Pi}");p("\\varSigma","\\mathit{\\Sigma}");p("\\varUpsilon","\\mathit{\\Upsilon}");p("\\varPhi","\\mathit{\\Phi}");p("\\varPsi","\\mathit{\\Psi}");p("\\varOmega","\\mathit{\\Omega}");p("\\substack","\\begin{subarray}{c}#1\\end{subarray}");p("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");p("\\boxed","\\fbox{$\\displaystyle{#1}$}");p("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");p("\\implies","\\DOTSB\\;\\Longrightarrow\\;");p("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");p("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");p("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Js={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},Mu=new Set(["bin","rel"]);p("\\dots",function(t){var e="\\dotso",n=t.expandAfterFuture().text;return n in Js?e=Js[n]:(n.slice(0,4)==="\\not"||n in te.math&&Mu.has(te.math[n].group))&&(e="\\dotsb"),e});var ji={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};p("\\dotso",function(t){var e=t.future().text;return e in ji?"\\ldots\\,":"\\ldots"});p("\\dotsc",function(t){var e=t.future().text;return e in ji&&e!==","?"\\ldots\\,":"\\ldots"});p("\\cdots",function(t){var e=t.future().text;return e in ji?"\\@cdots\\,":"\\@cdots"});p("\\dotsb","\\cdots");p("\\dotsm","\\cdots");p("\\dotsi","\\!\\cdots");p("\\dotsx","\\ldots\\,");p("\\DOTSI","\\relax");p("\\DOTSB","\\relax");p("\\DOTSX","\\relax");p("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");p("\\,","\\tmspace+{3mu}{.1667em}");p("\\thinspace","\\,");p("\\>","\\mskip{4mu}");p("\\:","\\tmspace+{4mu}{.2222em}");p("\\medspace","\\:");p("\\;","\\tmspace+{5mu}{.2777em}");p("\\thickspace","\\;");p("\\!","\\tmspace-{3mu}{.1667em}");p("\\negthinspace","\\!");p("\\negmedspace","\\tmspace-{4mu}{.2222em}");p("\\negthickspace","\\tmspace-{5mu}{.277em}");p("\\enspace","\\kern.5em ");p("\\enskip","\\hskip.5em\\relax");p("\\quad","\\hskip1em\\relax");p("\\qquad","\\hskip2em\\relax");p("\\tag","\\@ifstar\\tag@literal\\tag@paren");p("\\tag@paren","\\tag@literal{({#1})}");p("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new R("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});p("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");p("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");p("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");p("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");p("\\newline","\\\\\\relax");p("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var q0=L(et["Main-Regular"][84][1]-.7*et["Main-Regular"][65][1]);p("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+q0+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");p("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+q0+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");p("\\hspace","\\@ifstar\\@hspacer\\@hspace");p("\\@hspace","\\hskip #1\\relax");p("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");p("\\ordinarycolon",":");p("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");p("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');p("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');p("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');p("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');p("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');p("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');p("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');p("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');p("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');p("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');p("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');p("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');p("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');p("∷","\\dblcolon");p("∹","\\eqcolon");p("≔","\\coloneqq");p("≕","\\eqqcolon");p("⩴","\\Coloneqq");p("\\ratio","\\vcentcolon");p("\\coloncolon","\\dblcolon");p("\\colonequals","\\coloneqq");p("\\coloncolonequals","\\Coloneqq");p("\\equalscolon","\\eqqcolon");p("\\equalscoloncolon","\\Eqqcolon");p("\\colonminus","\\coloneq");p("\\coloncolonminus","\\Coloneq");p("\\minuscolon","\\eqcolon");p("\\minuscoloncolon","\\Eqcolon");p("\\coloncolonapprox","\\Colonapprox");p("\\coloncolonsim","\\Colonsim");p("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");p("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");p("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");p("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");p("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");p("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");p("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");p("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");p("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");p("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}");p("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}");p("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}");p("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}");p("\\nleqq","\\html@mathml{\\@nleqq}{≰}");p("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}");p("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}");p("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}");p("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}");p("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}");p("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}");p("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}");p("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}");p("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}");p("\\imath","\\html@mathml{\\@imath}{ı}");p("\\jmath","\\html@mathml{\\@jmath}{ȷ}");p("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");p("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");p("⟦","\\llbracket");p("⟧","\\rrbracket");p("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");p("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");p("⦃","\\lBrace");p("⦄","\\rBrace");p("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");p("⦵","\\minuso");p("\\darr","\\downarrow");p("\\dArr","\\Downarrow");p("\\Darr","\\Downarrow");p("\\lang","\\langle");p("\\rang","\\rangle");p("\\uarr","\\uparrow");p("\\uArr","\\Uparrow");p("\\Uarr","\\Uparrow");p("\\N","\\mathbb{N}");p("\\R","\\mathbb{R}");p("\\Z","\\mathbb{Z}");p("\\alef","\\aleph");p("\\alefsym","\\aleph");p("\\Alpha","\\mathrm{A}");p("\\Beta","\\mathrm{B}");p("\\bull","\\bullet");p("\\Chi","\\mathrm{X}");p("\\clubs","\\clubsuit");p("\\cnums","\\mathbb{C}");p("\\Complex","\\mathbb{C}");p("\\Dagger","\\ddagger");p("\\diamonds","\\diamondsuit");p("\\empty","\\emptyset");p("\\Epsilon","\\mathrm{E}");p("\\Eta","\\mathrm{H}");p("\\exist","\\exists");p("\\harr","\\leftrightarrow");p("\\hArr","\\Leftrightarrow");p("\\Harr","\\Leftrightarrow");p("\\hearts","\\heartsuit");p("\\image","\\Im");p("\\infin","\\infty");p("\\Iota","\\mathrm{I}");p("\\isin","\\in");p("\\Kappa","\\mathrm{K}");p("\\larr","\\leftarrow");p("\\lArr","\\Leftarrow");p("\\Larr","\\Leftarrow");p("\\lrarr","\\leftrightarrow");p("\\lrArr","\\Leftrightarrow");p("\\Lrarr","\\Leftrightarrow");p("\\Mu","\\mathrm{M}");p("\\natnums","\\mathbb{N}");p("\\Nu","\\mathrm{N}");p("\\Omicron","\\mathrm{O}");p("\\plusmn","\\pm");p("\\rarr","\\rightarrow");p("\\rArr","\\Rightarrow");p("\\Rarr","\\Rightarrow");p("\\real","\\Re");p("\\reals","\\mathbb{R}");p("\\Reals","\\mathbb{R}");p("\\Rho","\\mathrm{P}");p("\\sdot","\\cdot");p("\\sect","\\S");p("\\spades","\\spadesuit");p("\\sub","\\subset");p("\\sube","\\subseteq");p("\\supe","\\supseteq");p("\\Tau","\\mathrm{T}");p("\\thetasym","\\vartheta");p("\\weierp","\\wp");p("\\Zeta","\\mathrm{Z}");p("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");p("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");p("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");p("\\bra","\\mathinner{\\langle{#1}|}");p("\\ket","\\mathinner{|{#1}\\rangle}");p("\\braket","\\mathinner{\\langle{#1}\\rangle}");p("\\Bra","\\left\\langle#1\\right|");p("\\Ket","\\left|#1\\right\\rangle");var L0=t=>e=>{var n=e.consumeArg().tokens,a=e.consumeArg().tokens,r=e.consumeArg().tokens,i=e.consumeArg().tokens,o=e.macros.get("|"),l=e.macros.get("\\|");e.macros.beginGroup();var c=f=>y=>{t&&(y.macros.set("|",o),r.length&&y.macros.set("\\|",l));var b=f;if(!f&&r.length){var $=y.future();$.text==="|"&&(y.popToken(),b=!0)}return{tokens:b?r:a,numArgs:0}};e.macros.set("|",c(!1)),r.length&&e.macros.set("\\|",c(!0));var h=e.consumeArg().tokens,m=e.expandTokens([...i,...h,...n]);return e.macros.endGroup(),{tokens:m.reverse(),numArgs:0}};p("\\bra@ket",L0(!1));p("\\bra@set",L0(!0));p("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");p("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");p("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");p("\\angln","{\\angl n}");p("\\blue","\\textcolor{##6495ed}{#1}");p("\\orange","\\textcolor{##ffa500}{#1}");p("\\pink","\\textcolor{##ff00af}{#1}");p("\\red","\\textcolor{##df0030}{#1}");p("\\green","\\textcolor{##28ae7b}{#1}");p("\\gray","\\textcolor{gray}{#1}");p("\\purple","\\textcolor{##9d38bd}{#1}");p("\\blueA","\\textcolor{##ccfaff}{#1}");p("\\blueB","\\textcolor{##80f6ff}{#1}");p("\\blueC","\\textcolor{##63d9ea}{#1}");p("\\blueD","\\textcolor{##11accd}{#1}");p("\\blueE","\\textcolor{##0c7f99}{#1}");p("\\tealA","\\textcolor{##94fff5}{#1}");p("\\tealB","\\textcolor{##26edd5}{#1}");p("\\tealC","\\textcolor{##01d1c1}{#1}");p("\\tealD","\\textcolor{##01a995}{#1}");p("\\tealE","\\textcolor{##208170}{#1}");p("\\greenA","\\textcolor{##b6ffb0}{#1}");p("\\greenB","\\textcolor{##8af281}{#1}");p("\\greenC","\\textcolor{##74cf70}{#1}");p("\\greenD","\\textcolor{##1fab54}{#1}");p("\\greenE","\\textcolor{##0d923f}{#1}");p("\\goldA","\\textcolor{##ffd0a9}{#1}");p("\\goldB","\\textcolor{##ffbb71}{#1}");p("\\goldC","\\textcolor{##ff9c39}{#1}");p("\\goldD","\\textcolor{##e07d10}{#1}");p("\\goldE","\\textcolor{##a75a05}{#1}");p("\\redA","\\textcolor{##fca9a9}{#1}");p("\\redB","\\textcolor{##ff8482}{#1}");p("\\redC","\\textcolor{##f9685d}{#1}");p("\\redD","\\textcolor{##e84d39}{#1}");p("\\redE","\\textcolor{##bc2612}{#1}");p("\\maroonA","\\textcolor{##ffbde0}{#1}");p("\\maroonB","\\textcolor{##ff92c6}{#1}");p("\\maroonC","\\textcolor{##ed5fa6}{#1}");p("\\maroonD","\\textcolor{##ca337c}{#1}");p("\\maroonE","\\textcolor{##9e034e}{#1}");p("\\purpleA","\\textcolor{##ddd7ff}{#1}");p("\\purpleB","\\textcolor{##c6b9fc}{#1}");p("\\purpleC","\\textcolor{##aa87ff}{#1}");p("\\purpleD","\\textcolor{##7854ab}{#1}");p("\\purpleE","\\textcolor{##543b78}{#1}");p("\\mintA","\\textcolor{##f5f9e8}{#1}");p("\\mintB","\\textcolor{##edf2df}{#1}");p("\\mintC","\\textcolor{##e0e5cc}{#1}");p("\\grayA","\\textcolor{##f6f7f7}{#1}");p("\\grayB","\\textcolor{##f0f1f2}{#1}");p("\\grayC","\\textcolor{##e3e5e6}{#1}");p("\\grayD","\\textcolor{##d6d8da}{#1}");p("\\grayE","\\textcolor{##babec2}{#1}");p("\\grayF","\\textcolor{##888d93}{#1}");p("\\grayG","\\textcolor{##626569}{#1}");p("\\grayH","\\textcolor{##3b3e40}{#1}");p("\\grayI","\\textcolor{##21242c}{#1}");p("\\kaBlue","\\textcolor{##314453}{#1}");p("\\kaGreen","\\textcolor{##71B307}{#1}");var z0={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class Eu{constructor(e,n,a){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=n,this.expansionCount=0,this.feed(e),this.macros=new Cu(Nu,n.macros),this.mode=a,this.stack=[]}feed(e){this.lexer=new Ks(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var n,a,r;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;n=this.popToken(),{tokens:r,end:a}=this.consumeArg(["]"])}else({tokens:r,start:n,end:a}=this.consumeArg());return this.pushToken(new Le("EOF",a.loc)),this.pushTokens(r),new Le("",Re.range(n,a))}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var n=[],a=e&&e.length>0;a||this.consumeSpaces();var r=this.future(),i,o=0,l=0;do{if(i=this.popToken(),n.push(i),i.text==="{")++o;else if(i.text==="}"){if(--o,o===-1)throw new R("Extra }",i)}else if(i.text==="EOF")throw new R("Unexpected end of input in a macro argument, expected '"+(e&&a?e[l]:"}")+"'",i);if(e&&a)if((o===0||o===1&&e[l]==="{")&&i.text===e[l]){if(++l,l===e.length){n.splice(-l,l);break}}else l=0}while(o!==0||a);return r.text==="{"&&n[n.length-1].text==="}"&&(n.pop(),n.shift()),n.reverse(),{tokens:n,start:r,end:i}}consumeArgs(e,n){if(n){if(n.length!==e+1)throw new R("The length of delimiters doesn't match the number of args!");for(var a=n[0],r=0;r<a.length;r++){var i=this.popToken();if(a[r]!==i.text)throw new R("Use of the macro doesn't match its definition",i)}}for(var o=[],l=0;l<e;l++)o.push(this.consumeArg(n&&n[l+1]).tokens);return o}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new R("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var n=this.popToken(),a=n.text,r=n.noexpand?null:this._getExpansion(a);if(r==null||e&&r.unexpandable){if(e&&r==null&&a[0]==="\\"&&!this.isDefined(a))throw new R("Undefined control sequence: "+a);return this.pushToken(n),!1}this.countExpansion(1);var i=r.tokens,o=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){i=i.slice();for(var l=i.length-1;l>=0;--l){var c=i[l];if(c.text==="#"){if(l===0)throw new R("Incomplete placeholder at end of macro body",c);if(c=i[--l],c.text==="#")i.splice(l+1,1);else if(/^[1-9]$/.test(c.text))i.splice(l,2,...o[+c.text-1]);else throw new R("Not a valid argument number",c)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new Le(e)]):void 0}expandTokens(e){var n=[],a=this.stack.length;for(this.pushTokens(e);this.stack.length>a;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&(r.noexpand=!1,r.treatAsRelax=!1),n.push(r)}return this.countExpansion(n.length),n}expandMacroAsText(e){var n=this.expandMacro(e);return n&&n.map(a=>a.text).join("")}_getExpansion(e){var n=this.macros.get(e);if(n==null)return n;if(e.length===1){var a=this.lexer.catcodes[e];if(a!=null&&a!==13)return}var r=typeof n=="function"?n(this):n;if(typeof r=="string"){var i=0;if(r.includes("#"))for(var o=r.replace(/##/g,"");o.includes("#"+(i+1));)++i;for(var l=new Ks(r,this.settings),c=[],h=l.lex();h.text!=="EOF";)c.push(h),h=l.lex();c.reverse();var m={tokens:c,numArgs:i};return m}return r}isDefined(e){return this.macros.has(e)||Nt.hasOwnProperty(e)||te.math.hasOwnProperty(e)||te.text.hasOwnProperty(e)||z0.hasOwnProperty(e)}isExpandable(e){var n=this.macros.get(e);return n!=null?typeof n=="string"||typeof n=="function"||!n.unexpandable:Nt.hasOwnProperty(e)&&!Nt[e].primitive}}var eo=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,xa=Object.freeze({"₊":"+","₋":"-","₌":"=","₍":"(","₎":")","₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"β","ᵧ":"γ","ᵨ":"ρ","ᵩ":"ϕ","ᵪ":"χ","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g",ʰ:"h","ⁱ":"i",ʲ:"j","ᵏ":"k",ˡ:"l","ᵐ":"m",ⁿ:"n","ᵒ":"o","ᵖ":"p",ʳ:"r",ˢ:"s","ᵗ":"t","ᵘ":"u","ᵛ":"v",ʷ:"w",ˣ:"x",ʸ:"y","ᶻ":"z","ᵝ":"β","ᵞ":"γ","ᵟ":"δ","ᵠ":"ϕ","ᵡ":"χ","ᶿ":"θ"}),Rr={"́":{text:"\\'",math:"\\acute"},"̀":{text:"\\`",math:"\\grave"},"̈":{text:'\\"',math:"\\ddot"},"̃":{text:"\\~",math:"\\tilde"},"̄":{text:"\\=",math:"\\bar"},"̆":{text:"\\u",math:"\\breve"},"̌":{text:"\\v",math:"\\check"},"̂":{text:"\\^",math:"\\hat"},"̇":{text:"\\.",math:"\\dot"},"̊":{text:"\\r",math:"\\mathring"},"̋":{text:"\\H"},"̧":{text:"\\c"}},to={á:"á",à:"à",ä:"ä",ǟ:"ǟ",ã:"ã",ā:"ā",ă:"ă",ắ:"ắ",ằ:"ằ",ẵ:"ẵ",ǎ:"ǎ",â:"â",ấ:"ấ",ầ:"ầ",ẫ:"ẫ",ȧ:"ȧ",ǡ:"ǡ",å:"å",ǻ:"ǻ",ḃ:"ḃ",ć:"ć",ḉ:"ḉ",č:"č",ĉ:"ĉ",ċ:"ċ",ç:"ç",ď:"ď",ḋ:"ḋ",ḑ:"ḑ",é:"é",è:"è",ë:"ë",ẽ:"ẽ",ē:"ē",ḗ:"ḗ",ḕ:"ḕ",ĕ:"ĕ",ḝ:"ḝ",ě:"ě",ê:"ê",ế:"ế",ề:"ề",ễ:"ễ",ė:"ė",ȩ:"ȩ",ḟ:"ḟ",ǵ:"ǵ",ḡ:"ḡ",ğ:"ğ",ǧ:"ǧ",ĝ:"ĝ",ġ:"ġ",ģ:"ģ",ḧ:"ḧ",ȟ:"ȟ",ĥ:"ĥ",ḣ:"ḣ",ḩ:"ḩ",í:"í",ì:"ì",ï:"ï",ḯ:"ḯ",ĩ:"ĩ",ī:"ī",ĭ:"ĭ",ǐ:"ǐ",î:"î",ǰ:"ǰ",ĵ:"ĵ",ḱ:"ḱ",ǩ:"ǩ",ķ:"ķ",ĺ:"ĺ",ľ:"ľ",ļ:"ļ",ḿ:"ḿ",ṁ:"ṁ",ń:"ń",ǹ:"ǹ",ñ:"ñ",ň:"ň",ṅ:"ṅ",ņ:"ņ",ó:"ó",ò:"ò",ö:"ö",ȫ:"ȫ",õ:"õ",ṍ:"ṍ",ṏ:"ṏ",ȭ:"ȭ",ō:"ō",ṓ:"ṓ",ṑ:"ṑ",ŏ:"ŏ",ǒ:"ǒ",ô:"ô",ố:"ố",ồ:"ồ",ỗ:"ỗ",ȯ:"ȯ",ȱ:"ȱ",ő:"ő",ṕ:"ṕ",ṗ:"ṗ",ŕ:"ŕ",ř:"ř",ṙ:"ṙ",ŗ:"ŗ",ś:"ś",ṥ:"ṥ",š:"š",ṧ:"ṧ",ŝ:"ŝ",ṡ:"ṡ",ş:"ş",ẗ:"ẗ",ť:"ť",ṫ:"ṫ",ţ:"ţ",ú:"ú",ù:"ù",ü:"ü",ǘ:"ǘ",ǜ:"ǜ",ǖ:"ǖ",ǚ:"ǚ",ũ:"ũ",ṹ:"ṹ",ū:"ū",ṻ:"ṻ",ŭ:"ŭ",ǔ:"ǔ",û:"û",ů:"ů",ű:"ű",ṽ:"ṽ",ẃ:"ẃ",ẁ:"ẁ",ẅ:"ẅ",ŵ:"ŵ",ẇ:"ẇ",ẘ:"ẘ",ẍ:"ẍ",ẋ:"ẋ",ý:"ý",ỳ:"ỳ",ÿ:"ÿ",ỹ:"ỹ",ȳ:"ȳ",ŷ:"ŷ",ẏ:"ẏ",ẙ:"ẙ",ź:"ź",ž:"ž",ẑ:"ẑ",ż:"ż",Á:"Á",À:"À",Ä:"Ä",Ǟ:"Ǟ",Ã:"Ã",Ā:"Ā",Ă:"Ă",Ắ:"Ắ",Ằ:"Ằ",Ẵ:"Ẵ",Ǎ:"Ǎ",Â:"Â",Ấ:"Ấ",Ầ:"Ầ",Ẫ:"Ẫ",Ȧ:"Ȧ",Ǡ:"Ǡ",Å:"Å",Ǻ:"Ǻ",Ḃ:"Ḃ",Ć:"Ć",Ḉ:"Ḉ",Č:"Č",Ĉ:"Ĉ",Ċ:"Ċ",Ç:"Ç",Ď:"Ď",Ḋ:"Ḋ",Ḑ:"Ḑ",É:"É",È:"È",Ë:"Ë",Ẽ:"Ẽ",Ē:"Ē",Ḗ:"Ḗ",Ḕ:"Ḕ",Ĕ:"Ĕ",Ḝ:"Ḝ",Ě:"Ě",Ê:"Ê",Ế:"Ế",Ề:"Ề",Ễ:"Ễ",Ė:"Ė",Ȩ:"Ȩ",Ḟ:"Ḟ",Ǵ:"Ǵ",Ḡ:"Ḡ",Ğ:"Ğ",Ǧ:"Ǧ",Ĝ:"Ĝ",Ġ:"Ġ",Ģ:"Ģ",Ḧ:"Ḧ",Ȟ:"Ȟ",Ĥ:"Ĥ",Ḣ:"Ḣ",Ḩ:"Ḩ",Í:"Í",Ì:"Ì",Ï:"Ï",Ḯ:"Ḯ",Ĩ:"Ĩ",Ī:"Ī",Ĭ:"Ĭ",Ǐ:"Ǐ",Î:"Î",İ:"İ",Ĵ:"Ĵ",Ḱ:"Ḱ",Ǩ:"Ǩ",Ķ:"Ķ",Ĺ:"Ĺ",Ľ:"Ľ",Ļ:"Ļ",Ḿ:"Ḿ",Ṁ:"Ṁ",Ń:"Ń",Ǹ:"Ǹ",Ñ:"Ñ",Ň:"Ň",Ṅ:"Ṅ",Ņ:"Ņ",Ó:"Ó",Ò:"Ò",Ö:"Ö",Ȫ:"Ȫ",Õ:"Õ",Ṍ:"Ṍ",Ṏ:"Ṏ",Ȭ:"Ȭ",Ō:"Ō",Ṓ:"Ṓ",Ṑ:"Ṑ",Ŏ:"Ŏ",Ǒ:"Ǒ",Ô:"Ô",Ố:"Ố",Ồ:"Ồ",Ỗ:"Ỗ",Ȯ:"Ȯ",Ȱ:"Ȱ",Ő:"Ő",Ṕ:"Ṕ",Ṗ:"Ṗ",Ŕ:"Ŕ",Ř:"Ř",Ṙ:"Ṙ",Ŗ:"Ŗ",Ś:"Ś",Ṥ:"Ṥ",Š:"Š",Ṧ:"Ṧ",Ŝ:"Ŝ",Ṡ:"Ṡ",Ş:"Ş",Ť:"Ť",Ṫ:"Ṫ",Ţ:"Ţ",Ú:"Ú",Ù:"Ù",Ü:"Ü",Ǘ:"Ǘ",Ǜ:"Ǜ",Ǖ:"Ǖ",Ǚ:"Ǚ",Ũ:"Ũ",Ṹ:"Ṹ",Ū:"Ū",Ṻ:"Ṻ",Ŭ:"Ŭ",Ǔ:"Ǔ",Û:"Û",Ů:"Ů",Ű:"Ű",Ṽ:"Ṽ",Ẃ:"Ẃ",Ẁ:"Ẁ",Ẅ:"Ẅ",Ŵ:"Ŵ",Ẇ:"Ẇ",Ẍ:"Ẍ",Ẋ:"Ẋ",Ý:"Ý",Ỳ:"Ỳ",Ÿ:"Ÿ",Ỹ:"Ỹ",Ȳ:"Ȳ",Ŷ:"Ŷ",Ẏ:"Ẏ",Ź:"Ź",Ž:"Ž",Ẑ:"Ẑ",Ż:"Ż",ά:"ά",ὰ:"ὰ",ᾱ:"ᾱ",ᾰ:"ᾰ",έ:"έ",ὲ:"ὲ",ή:"ή",ὴ:"ὴ",ί:"ί",ὶ:"ὶ",ϊ:"ϊ",ΐ:"ΐ",ῒ:"ῒ",ῑ:"ῑ",ῐ:"ῐ",ό:"ό",ὸ:"ὸ",ύ:"ύ",ὺ:"ὺ",ϋ:"ϋ",ΰ:"ΰ",ῢ:"ῢ",ῡ:"ῡ",ῠ:"ῠ",ώ:"ώ",ὼ:"ὼ",Ύ:"Ύ",Ὺ:"Ὺ",Ϋ:"Ϋ",Ῡ:"Ῡ",Ῠ:"Ῠ",Ώ:"Ώ",Ὼ:"Ὼ"};class ir{constructor(e,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new Eu(e,n,this.mode),this.settings=n,this.leftrightDepth=0,this.nextToken=null}expect(e,n){if(n===void 0&&(n=!0),this.fetch().text!==e)throw new R("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var n=this.nextToken;this.consume(),this.gullet.pushToken(new Le("}")),this.gullet.pushTokens(e);var a=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,a}parseExpression(e,n){for(var a=[];;){this.mode==="math"&&this.consumeSpaces();var r=this.fetch();if(ir.endOfExpression.has(r.text)||n&&r.text===n||e&&Nt[r.text]&&Nt[r.text].infix)break;var i=this.parseAtom(n);if(i){if(i.type==="internal")continue}else break;a.push(i)}return this.mode==="text"&&this.formLigatures(a),this.handleInfixNodes(a)}handleInfixNodes(e){for(var n=-1,a,r=0;r<e.length;r++){var i=e[r];if(i.type==="infix"){if(n!==-1)throw new R("only one infix operator per group",i.token);n=r,a=i.replaceWith}}if(n!==-1&&a){var o,l,c=e.slice(0,n),h=e.slice(n+1);c.length===1&&c[0].type==="ordgroup"?o=c[0]:o={type:"ordgroup",mode:this.mode,body:c},h.length===1&&h[0].type==="ordgroup"?l=h[0]:l={type:"ordgroup",mode:this.mode,body:h};var m;return a==="\\\\abovefrac"?m=this.callFunction(a,[o,e[n],l],[]):m=this.callFunction(a,[o,l],[]),[m]}else return e}handleSupSubscript(e){var n=this.fetch(),a=n.text;this.consume(),this.consumeSpaces();var r;do{var i;r=this.parseGroup(e)}while(((i=r)==null?void 0:i.type)==="internal");if(!r)throw new R("Expected group after '"+a+"'",n);return r}formatUnsupportedCmd(e){for(var n=[],a=0;a<e.length;a++)n.push({type:"textord",mode:"text",text:e[a]});var r={type:"text",mode:this.mode,body:n},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[r]};return i}parseAtom(e){var n=this.parseGroup("atom",e);if(n?.type==="internal"||this.mode==="text")return n;for(var a,r;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(n&&n.type==="op"){var o=i.text==="\\limits";n.limits=o,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=i.text==="\\limits");else throw new R("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(a)throw new R("Double superscript",i);a=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(r)throw new R("Double subscript",i);r=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(a)throw new R("Double superscript",i);var l={type:"textord",mode:this.mode,text:"\\prime"},c=[l];for(this.consume();this.fetch().text==="'";)c.push(l),this.consume();this.fetch().text==="^"&&c.push(this.handleSupSubscript("superscript")),a={type:"ordgroup",mode:this.mode,body:c}}else if(xa[i.text]){var h=eo.test(i.text),m=[];for(m.push(new Le(xa[i.text])),this.consume();;){var f=this.fetch().text;if(!xa[f]||eo.test(f)!==h)break;m.unshift(new Le(xa[f])),this.consume()}var y=this.subparse(m);h?r={type:"ordgroup",mode:"math",body:y}:a={type:"ordgroup",mode:"math",body:y}}else break}return a||r?{type:"supsub",mode:this.mode,base:n,sup:a,sub:r}:n}parseFunction(e,n){var a=this.fetch(),r=a.text,i=Nt[r];if(!i)return null;if(this.consume(),n&&n!=="atom"&&!i.allowedInArgument)throw new R("Got function '"+r+"' with no arguments"+(n?" as "+n:""),a);if(this.mode==="text"&&!i.allowedInText)throw new R("Can't use function '"+r+"' in text mode",a);if(this.mode==="math"&&i.allowedInMath===!1)throw new R("Can't use function '"+r+"' in math mode",a);var{args:o,optArgs:l}=this.parseArguments(r,i);return this.callFunction(r,o,l,a,e)}callFunction(e,n,a,r,i){var o={funcName:e,parser:this,token:r,breakOnTokenText:i},l=Nt[e];if(l&&l.handler)return l.handler(o,n,a);throw new R("No function handler for "+e)}parseArguments(e,n){var a=n.numArgs+n.numOptionalArgs;if(a===0)return{args:[],optArgs:[]};for(var r=[],i=[],o=0;o<a;o++){var l=n.argTypes&&n.argTypes[o],c=o<n.numOptionalArgs;("primitive"in n&&n.primitive&&l==null||n.type==="sqrt"&&o===1&&i[0]==null)&&(l="primitive");var h=this.parseGroupOfType("argument to '"+e+"'",l,c);if(c)i.push(h);else if(h!=null)r.push(h);else throw new R("Null argument, please report this as a bug")}return{args:r,optArgs:i}}parseGroupOfType(e,n,a){switch(n){case"color":return this.parseColorGroup(a);case"size":return this.parseSizeGroup(a);case"url":return this.parseUrlGroup(a);case"math":case"text":return this.parseArgumentGroup(a,n);case"hbox":{var r=this.parseArgumentGroup(a,"text");return r!=null?{type:"styling",mode:r.mode,body:[r],style:"text",resetFont:!0}:null}case"raw":{var i=this.parseStringGroup("raw",a);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(a)throw new R("A primitive argument cannot be optional");var o=this.parseGroup(e);if(o==null)throw new R("Expected group as "+e,this.fetch());return o}case"original":case null:case void 0:return this.parseArgumentGroup(a);default:throw new R("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(e,n){var a=this.gullet.scanArgument(n);if(a==null)return null;for(var r="",i;(i=this.fetch()).text!=="EOF";)r+=i.text,this.consume();return this.consume(),a.text=r,a}parseRegexGroup(e,n){for(var a=this.fetch(),r=a,i="",o;(o=this.fetch()).text!=="EOF"&&e.test(i+o.text);)r=o,i+=r.text,this.consume();if(i==="")throw new R("Invalid "+n+": '"+a.text+"'",a);return a.range(r,i)}parseColorGroup(e){var n=this.parseStringGroup("color",e);if(n==null)return null;var a=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!a)throw new R("Invalid color: '"+n.text+"'",n);var r=a[0];return/^[0-9a-f]{6}$/i.test(r)&&(r="#"+r),{type:"color-token",mode:this.mode,color:r}}parseSizeGroup(e){var n,a=!1;if(this.gullet.consumeSpaces(),!e&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",e),!n)return null;!e&&n.text.length===0&&(n.text="0pt",a=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!r)throw new R("Invalid size: '"+n.text+"'",n);var i={number:+(r[1]+r[2]),unit:r[3]};if(!Wo(i))throw new R("Invalid unit: '"+i.unit+"'",n);return{type:"size",mode:this.mode,value:i,isBlank:a}}parseUrlGroup(e){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",e);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var a=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:a}}parseArgumentGroup(e,n){var a=this.gullet.scanArgument(e);if(a==null)return null;var r=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var o={type:"ordgroup",mode:this.mode,loc:a.loc,body:i};return n&&this.switchMode(r),o}parseGroup(e,n){var a=this.fetch(),r=a.text,i;if(r==="{"||r==="\\begingroup"){this.consume();var o=r==="{"?"}":"\\endgroup";this.gullet.beginGroup();var l=this.parseExpression(!1,o),c=this.fetch();this.expect(o),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:Re.range(a,c),body:l,semisimple:r==="\\begingroup"||void 0}}else if(i=this.parseFunction(n,e)||this.parseSymbol(),i==null&&r[0]==="\\"&&!z0.hasOwnProperty(r)){if(this.settings.throwOnError)throw new R("Undefined control sequence: "+r,a);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var n=e.length-1,a=0;a<n;++a){var r=e[a];if(r.type==="textord"){var i=r.text,o=e[a+1];if(!(!o||o.type!=="textord")){if(i==="-"&&o.text==="-"){var l=e[a+2];a+1<n&&l&&l.type==="textord"&&l.text==="-"?(e.splice(a,3,{type:"textord",mode:"text",loc:Re.range(r,l),text:"---"}),n-=2):(e.splice(a,2,{type:"textord",mode:"text",loc:Re.range(r,o),text:"--"}),n-=1)}(i==="'"||i==="`")&&o.text===i&&(e.splice(a,2,{type:"textord",mode:"text",loc:Re.range(r,o),text:i+i}),n-=1)}}}}parseSymbol(){var e=this.fetch(),n=e.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var a=n.slice(5),r=a.charAt(0)==="*";if(r&&(a=a.slice(1)),a.length<2||a.charAt(0)!==a.slice(-1))throw new R(`\\verb assertion failed --
                    please report what input caused this bug`);return a=a.slice(1,-1),{type:"verb",mode:"text",body:a,star:r}}to.hasOwnProperty(n[0])&&!te[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',e),n=to[n[0]]+n.slice(1));var i=Au.exec(n);i&&(n=n.substring(0,i.index),n==="i"?n="ı":n==="j"&&(n="ȷ"));var o;if(te[this.mode][n]){this.settings.strict&&this.mode==="math"&&Qr.includes(n)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',e);var l=te[this.mode][n].group,c=Re.range(e),h;Ud(l)?h={type:"atom",mode:this.mode,family:l,loc:c,text:n}:h={type:l,mode:this.mode,loc:c,text:n},o=h}else if(n.charCodeAt(0)>=128)this.settings.strict&&(jo(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',e):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),e)),o={type:"textord",mode:"text",loc:Re.range(e),text:n};else return null;if(this.consume(),i)for(var m=0;m<i[0].length;m++){var f=i[0][m];if(!Rr[f])throw new R("Unknown accent ' "+f+"'",e);var y=Rr[f][this.mode]||Rr[f].text;if(!y)throw new R("Accent "+f+" unsupported in "+this.mode+" mode",e);o={type:"accent",mode:this.mode,loc:Re.range(e),label:y,isStretchy:!1,isShifty:!0,base:o}}return o}}ir.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var Wi=function(e,n){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var a=new ir(e,n);delete a.gullet.macros.current["\\df@tag"];var r=a.parse();if(delete a.gullet.macros.current["\\current@color"],delete a.gullet.macros.current["\\color"],a.gullet.macros.get("\\df@tag")){if(!n.displayMode)throw new R("\\tag works only in display equations");r=[{type:"tag",mode:"text",body:r,tag:a.subparse([new Le("\\df@tag")])}]}return r},O0=function(e,n,a){n.textContent="";var r=Gi(e,a).toNode();n.appendChild(r)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),O0=function(){throw new R("KaTeX doesn't work in quirks mode.")});var Iu=function(e,n){var a=Gi(e,n).toMarkup();return a},_u=function(e,n){var a=new Ei(n);return Wi(e,a)},B0=function(e,n,a){if(a.throwOnError||!(e instanceof R))throw e;var r=_(["katex-error"],[new ze(n)]);return r.setAttribute("title",e.toString()),r.setAttribute("style","color:"+a.errorColor),r},Gi=function(e,n){var a=new Ei(n);try{var r=Wi(e,a);return Bd(r,e,a)}catch(i){return B0(i,e,a)}},Ru=function(e,n){var a=new Ei(n);try{var r=Wi(e,a);return Dd(r,e,a)}catch(i){return B0(i,e,a)}},qu="0.16.47",Lu={Span:Mn,Anchor:Qa,SymbolNode:ze,SvgNode:vt,PathNode:Rt,LineNode:Ur},zu={version:qu,render:O0,renderToString:Iu,ParseError:R,SETTINGS_SCHEMA:jr,__parse:_u,__renderToDomTree:Gi,__renderToHTMLTree:Ru,__setFontMetrics:yd,__defineSymbol:s,__defineFunction:F,__defineMacro:p,__domTree:Lu};function Xt(t){return zu.renderToString(t,{output:"htmlAndMathml",throwOnError:!0})}const Ou=`Mozilla Public License Version 2.0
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
`,Bu="Lean (version 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94, Release)",Du="5f83d99a0a67f35fef020c64a88b7196dce822ceca4570c2767ba189869da41d",Fu=JSON.parse('{"Allocation.coin_band":["propext","Classical.choice","Quot.sound"],"Allocation.coin_friction":["propext","Quot.sound"],"Allocation.timing_reversal":["propext","Classical.choice","Quot.sound"],"Allocation.timing_both":["propext","Classical.choice","Quot.sound"],"Allocation.carry_threshold":["propext","Quot.sound"],"Allocation.carry_supply":["propext","Classical.choice","Quot.sound"],"Allocation.carry_unprofitable":[],"Allocation.water_rebound":["propext","Classical.choice","Quot.sound"],"Allocation.water_deficit":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_wedge":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_resale":[],"Allocation.learning_window":["propext","Classical.choice","Quot.sound"],"Allocation.learning_limit":["propext","Quot.sound"],"Ambiguity.weighted_tradeoff":["propext","Classical.choice","Quot.sound"],"Ambiguity.floor_comparison":["propext","Classical.choice","Quot.sound"],"Ambiguity.regrets":["propext","Classical.choice","Quot.sound"],"Ambiguity.minimax_choice":["propext","Classical.choice","Quot.sound"],"Ambiguity.information_bound":["propext","Quot.sound"],"Ambiguity.fee_limit":["propext","Classical.choice","Quot.sound"],"Ambiguity.disagreement":[],"Bargaining.vacancy_gap":["propext","Classical.choice","Quot.sound"],"Bargaining.vacancy_staff":["propext","Quot.sound"],"Bargaining.union_fewer_hires":["propext","Classical.choice","Quot.sound"],"Bargaining.union_bottleneck":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_bargain":["propext","Quot.sound"],"Bargaining.tax_overshift":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_split":["propext","Quot.sound"],"Bargaining.pension_buffer":["propext","Classical.choice","Quot.sound"],"Bargaining.pension_transition":["propext","Quot.sound"],"Bargaining.art_crowding":["propext","Classical.choice","Quot.sound"],"Bargaining.art_full_offset":["propext","Quot.sound"],"Calculation.marginal_change":["propext","Quot.sound"],"Calculation.score_order":["propext","Classical.choice","Quot.sound"],"Calculation.best_feasible":["propext","Classical.choice","Quot.sound"],"Calculation.unique_best":["propext","Classical.choice","Quot.sound"],"Calculation.optimal":["propext","Classical.choice","Quot.sound"],"Calculation.indistinguishable_reports":["propext","Classical.choice","Quot.sound"],"Calculation.market_clears":["propext","Quot.sound"],"Capital.den_pos":["propext","Quot.sound"],"Capital.presentValue_strict":["propext","Quot.sound"],"Capital.cents_nonincreasing":["propext","Quot.sound"],"Capital.zero_premium_exact":["propext"],"Capital.zero_premium":["propext"],"Ceiling.clearing_price_iff":["propext","Classical.choice","Quot.sound"],"Ceiling.binding_shortage":["propext","Classical.choice","Quot.sound"],"Ceiling.nonbinding_clears":["propext","Classical.choice","Quot.sound"],"Cycle.eligible_count":["propext","Quot.sound"],"Cycle.market_clears":["propext","Quot.sound"],"Cycle.rate_wedge":["propext","Classical.choice","Quot.sound"],"Cycle.marginal_project":["propext","Classical.choice","Quot.sound"],"Cycle.bust_size":["propext","Quot.sound"],"Cycle.bust_iff":["propext","Classical.choice","Quot.sound"],"Cycle.savings_comparison":["propext","Quot.sound"],"Cycle.boom_endpoint":["propext"],"Cycle.rollover_endpoint":["propext"],"Debate.recoupment":["propext","Classical.choice","Quot.sound"],"Debate.patience":["propext","Classical.choice","Quot.sound"],"Debate.replacement":["propext","Classical.choice","Quot.sound"],"Debate.enrollment":["propext","Classical.choice","Quot.sound"],"Debate.dispatch_cover":["propext","Classical.choice","Quot.sound"],"Debate.ranking_switch":["propext","Classical.choice","Quot.sound"],"Debate.ordinal_conflict":[],"Division.conservation":["propext","Quot.sound"],"Division.unique_payment":["propext","Classical.choice","Quot.sound"],"Division.paired_shift":["propext","Quot.sound"],"Division.swap_sides":["propext","Quot.sound"],"Division.cash_constraint":["propext","Classical.choice","Quot.sound"],"Division.debt_shift":["propext","Quot.sound"],"Examples.examples_ranked":[],"Exchange.mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Exchange.gain_sum":["propext","Quot.sound"],"Exchange.exists_mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Feedback.local_direction":["propext","Classical.choice","Quot.sound"],"Feedback.improving":["propext","Quot.sound"],"Feedback.distance_bound":["propext","Classical.choice","Quot.sound"],"Feedback.convergence":["propext","Classical.choice","Quot.sound"],"Feedback.omitted_benefit":["propext","Classical.choice","Quot.sound"],"Feedback.transfer_cutoff":["propext","Classical.choice","Quot.sound"],"Feedback.external_quote":["propext","Quot.sound"],"Feedback.frozen_quote":["propext","Quot.sound"],"Housing.partition":["propext","Quot.sound"],"Housing.flow_balance":["propext","Quot.sound"],"Housing.break_even":["propext","Classical.choice","Quot.sound"],"Housing.more_stock_fewer_openings":["propext","Classical.choice","Quot.sound"],"Housing.controls_feasible":["propext","Quot.sound"],"Institutions.toll_break_even":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_comparison":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_reversal":["propext","Classical.choice","Quot.sound"],"Institutions.contract_counterexample":[],"Liberties.surplus_rescue":["propext","Classical.choice","Quot.sound"],"Liberties.contested_split":["propext","Classical.choice","Quot.sound"],"Liberties.draft_incidence":["propext","Classical.choice","Quot.sound"],"Liberties.sanction_ceiling":["propext","Quot.sound"],"Liberties.entry_cost":["propext","Classical.choice","Quot.sound"],"Liberties.hidden_action":[],"Liberties.route_veto":[],"Liberties.tax_margin":["propext","Classical.choice","Quot.sound"],"Liberties.waiting_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.spending_break_even":["propext","Classical.choice","Quot.sound"],"Liberties.unpaid_balance":["propext","Classical.choice","Quot.sound"],"Liberties.nested_majorities":["propext","Classical.choice","Quot.sound"],"Liberties.substitution_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.double_booking":["propext","Classical.choice","Quot.sound"],"Liberties.last_gate":[],"Liberties.emergency_exception":[],"Liberties.rights_cycle":[],"Liberties.dependent_claim":[],"Liberties.cleaning_transfer":["propext","Quot.sound"],"Liberties.reporting_bound":["propext","Quot.sound"],"Liberties.entertainment_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.school_stability":["propext","Classical.choice","Quot.sound"],"Liberties.pumping_dilemma":["propext","Classical.choice","Quot.sound"],"Liberties.loss_interval":["propext","Classical.choice","Quot.sound"],"Liberties.audience_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.rival_standards":["propext","Quot.sound"],"Marginal.least_served":["propext","Quot.sound"],"Marginal.diminishing":["propext"],"Marginal.strict_iff":["propext","Quot.sound"],"Markets.repair_displacement":["propext","Classical.choice","Quot.sound"],"Markets.derived_bids":["propext","Classical.choice","Quot.sound"],"Markets.specialist_threshold":["propext","Classical.choice","Quot.sound"],"Markets.destructive_transfer":["propext","Classical.choice","Quot.sound"],"Markets.tied_packages":["propext"],"Markets.learning_gap":["propext","Classical.choice","Quot.sound"],"Markets.comparative_advantage":["propext","Quot.sound"],"Markets.pooled_profit":["propext","Classical.choice","Quot.sound"],"Markets.hiring_reversal":["propext","Classical.choice","Quot.sound"],"Markets.benefit_cutoff":["propext","Classical.choice","Quot.sound"],"Markets.tariff_incidence":["propext","Quot.sound"],"Markets.search_incentive":["propext","Classical.choice","Quot.sound"],"Markets.poaching_offer":["propext","Quot.sound"],"Markets.pension_transition":["propext","Quot.sound"],"Markets.priority_conflict":["propext","Classical.choice","Quot.sound"],"Markets.recycling_reversal":["propext","Classical.choice","Quot.sound"],"Markets.automatic_saving":["propext","Classical.choice","Quot.sound"],"Markets.information_value":["propext","Classical.choice","Quot.sound"],"Markets.shared_repairs":["propext","Quot.sound"],"Markets.credit_selection":["propext","Classical.choice","Quot.sound"],"Markets.occupation_gap":["propext","Classical.choice","Quot.sound"],"Markets.transfer_wealth":["propext","Classical.choice","Quot.sound"],"Money.deposit_creation":["propext","Quot.sound"],"Money.export_threshold":["propext","Classical.choice","Quot.sound"],"Money.withdrawal_gap":["propext","Quot.sound"],"Money.vault_coverage":[],"Money.clearing":["propext","Quot.sound"],"Money.pooling":["propext","Quot.sound"],"Money.nominal_loss":[],"Money.debtor_gain":["propext","Quot.sound"],"Money.basket":["propext","Classical.choice","Quot.sound"],"Money.unit_change":["propext"],"Money.rent_unique":[],"Money.gross_return":["propext","Quot.sound"],"Money.technique_reversal":[],"Money.carry_cost":["propext","Classical.choice","Quot.sound"],"Money.storage_balance":["propext","Quot.sound"],"Money.tax_cut":["propext","Classical.choice","Quot.sound"],"Money.replacement":["propext","Classical.choice","Quot.sound"],"Money.spare_capacity":["propext","Classical.choice","Quot.sound"],"Money.seniority":["propext","Quot.sound"],"Money.deadline":["propext","Classical.choice","Quot.sound"],"Money.early_options":["propext","Quot.sound"],"Prices.local_cut":["propext","Quot.sound"],"Prices.total_nonincreasing":["propext","Quot.sound"],"Prices.aggregate_cut":["propext","Quot.sound"],"Reasoning.missing_outcomes":["propext"],"Reasoning.unseen_regime":["propext","Classical.choice","Quot.sound"],"Reasoning.hidden_quality":["propext","Classical.choice","Quot.sound"],"Reasoning.compensation_gap":["propext","Quot.sound"],"Reasoning.sunk_cost":["propext","Classical.choice","Quot.sound"],"Reasoning.majority_cycle":[],"Reasoning.vote_trade":["propext","Classical.choice","Quot.sound"],"Reasoning.missing_pledges":["propext","Classical.choice","Quot.sound"],"Reasoning.informed_vote":["propext","Classical.choice","Quot.sound"],"Reasoning.dispatch_coordination":["propext","Classical.choice","Quot.sound"],"Reasoning.common_rule":[],"Reasoning.resale_wedge":["propext","Classical.choice","Quot.sound"],"Reasoning.common_quote":["propext","Classical.choice","Quot.sound"],"Reasoning.profitable_but_unfunded":["propext","Quot.sound"],"Reasoning.proxy_reversal":["propext","Classical.choice","Quot.sound"],"Reasoning.retained_exit":["propext","Classical.choice","Quot.sound"],"Reasoning.robust_comparison":["propext","Quot.sound"],"Reasoning.capital_upkeep":["propext","Quot.sound"],"Reasoning.coordination_trap":["propext"],"Reasoning.reflexive_forecast":[],"Roads.refund_if_short":["propext","Quot.sound"],"Roads.pivotal_gain":["propext","Classical.choice","Quot.sound"],"Roads.free_rider":["propext","Quot.sound"],"Roads.seed_monotone":["propext","Quot.sound"],"Roads.nash_iff":["propext","Classical.choice","Quot.sound"],"Roads.strict_nash_iff":["propext","Classical.choice","Quot.sound"],"Standing.route_veto":[],"Standing.route_easement":[],"Standing.remedy_threshold":["propext","Classical.choice","Quot.sound"],"Standing.remedy_ceiling":["propext","Quot.sound"],"Standing.invoice_test":["propext"],"Standing.invoice_independent":[],"Standing.trend_sign":["propext","Classical.choice","Quot.sound"],"Standing.trend_ambiguity":["propext","Classical.choice","Quot.sound"],"Standing.standing_separation":["propext"],"Standing.standing_counterexample":[],"Standing.liberty_cycle":["propext","Quot.sound"],"Standing.liberty_orders":[],"Standing.liberty_relax":[]}'),Tn={version:Bu,sourceHash:Du,audit:Fu},Hu=`Portrait credits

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
`,Pu=`Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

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
`,ju=`Google Inc.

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
`,Wu=`ISC License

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
`,Gu=`The MIT License (MIT)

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
`,Uu=`This is free and unencumbered software released into the public domain.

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

For more information, please refer to <https://unlicense.org>`,Qu=`Copyright Eemeli Aro <eemeli@gmail.com>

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
`,Yu=`The MIT License (MIT)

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
THE SOFTWARE.`,Vu=`The MIT License (MIT)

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
`,Xu=Object.assign({"../../Economics/Allocation.lean":bc,"../../Economics/Ambiguity.lean":gc,"../../Economics/Bargaining.lean":yc,"../../Economics/Calculation.lean":wc,"../../Economics/Capital.lean":xc,"../../Economics/Ceiling.lean":kc,"../../Economics/Cycle.lean":$c,"../../Economics/Debate.lean":Sc,"../../Economics/Division.lean":Ac,"../../Economics/Examples.lean":Tc,"../../Economics/Exchange.lean":Cc,"../../Economics/Feedback.lean":Nc,"../../Economics/Housing.lean":Mc,"../../Economics/Institutions.lean":Ec,"../../Economics/Liberties.lean":Ic,"../../Economics/Marginal.lean":_c,"../../Economics/Markets.lean":Rc,"../../Economics/Money.lean":qc,"../../Economics/Prices.lean":Lc,"../../Economics/Reasoning.lean":zc,"../../Economics/Roads.lean":Oc,"../../Economics/Standing.lean":Bc}),D0=Tn.audit,F0=Object.keys(D0);function H0(t){return`<div class="work"><h3>${t.full} · ${t.year}</h3>
    <a target="_blank" rel="noopener noreferrer" href="${t.url}">${t.book} ${x("ExternalLink",16)}</a>
    <p>${t.chapter}</p></div>`}function Ku(){return`<section class="entries books"><details class="panel"><summary>Portraits and credits</summary>
      <p>The editorial illustrations were generated for Praxeum.</p>
      <pre class="credits">${C(Hu).replace(/https?:\/\/\S+/g,t=>`<a target="_blank" rel="noopener noreferrer" href="${t}">${t}</a>`)}</pre></details>
    <details class="panel"><summary>Local translation and model licenses</summary>
      <p>Translation runs in the browser with <a target="_blank" rel="noopener noreferrer" href="https://github.com/browsermt/bergamot-translator">Bergamot</a> and <a target="_blank" rel="noopener noreferrer" href="https://github.com/mozilla/firefox-translations-models">Mozilla’s Czech and English models</a> when a local native translator is unavailable. The bundled worker adapts loading for standalone files. <a target="_blank" rel="noopener noreferrer" href="https://github.com/AgoraPool/Praxeum/blob/main/scripts/translation-assets.mjs">Source and build changes</a></p>
      <pre class="credits">${C(Ou)}</pre></details>
    <details class="panel"><summary>Fonts and software licenses</summary><pre class="credits">${C(["Inter",Pu,"Source Serif 4",ju,"Lucide",Wu,"KaTeX",Gu,"nostr-tools",Uu,"yaml",Qu,"@noble/curves and @noble/hashes",Yu,"@scure/base",Vu].join(`

`))}</pre></details></section>`}function Zu(t){return`<div class="manual"><h3>${t.title}</h3><p>${t.claim}</p>
    <div class="formula">${Xt(t.definition)}</div>
    <h3>Assumptions</h3><ul>${t.assumptions.map(e=>`<li>${e}</li>`).join("")}</ul>
    <div class="scope"><h3>Scope</h3><p>${t.limit}</p></div>
    ${H0(t)}</div>`}function Ju(t,e){const n=t.view(e);return`<p class="table-note">${t.title} · ${t.params.map((a,r)=>a.name+" "+a.values[e[r+1]-a.min]).join(" · ")}</p>
    <table><thead><tr><th>${t.xLabel}</th>${n.note?"<th>Use</th>":""}${n.labels.map(a=>`<th>${a}</th>`).join("")}</tr></thead>
      <tbody>${n.points.map((a,r)=>`<tr class="${r===(n.posted??e[0]-t.min)?"current":""}">
        <td>${r+t.min}</td>${n.note?`<td>${n.note(r)}</td>`:""}
        ${a.map(i=>`<td>${(n.format||String)(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${t.id==="rothbard"?'<p class="table-note">The highlight marks the posted price after applying the ceiling.</p>':""}`}function eh(t){return C(t).replace(/(\/-[\s\S]*?-\/|--[^\n]*)|\b(import|namespace|set_option|theorem|def|end|instance|abbrev|by|have|let|obtain|exact|apply|rw|unfold|intro|constructor|omega|calc|induction|with|simp|fun|decide|refine|by_cases|show)\b/g,(e,n)=>n?`<span class="comment">${e}</span>`:`<b>${e}</b>`)}function th(t,e){const n=t.view(e).theorem,a=t.module==="Marginal"?[t.module,"Examples"]:[t.module];return`<h3>${t.title}</h3><p>${t.claim}</p>
    <div class="proof-select"><label for="file">Lean module</label><div class="field"><select id="file">
    ${a.map(r=>`<option value="${r}">${r}.lean</option>`).join("")}</select>${x("ChevronDown",16)}</div>
    ${yt}</div>
    <div id="code-view" data-theorem="${n}"></div>
    <details class="audit"><summary>Verification details</summary>
      <p>${C(Tn.version)}. Checked at trust level 0 with warnings as errors. No custom axioms or unfinished proofs.</p>
      <p>Lean reports these standard foundations for each theorem in this model.</p>
      <ul>${F0.filter(r=>a.includes(r.split(".")[0])).map(r=>`<li><code>${r}</code> — ${D0[r].join(", ")||"none"}</li>`).join("")}</ul>
      <p>Source SHA-256</p><code>${Tn.sourceHash}</code></details>`}function li(){const t=w("#file").value,e=Xu["../../Economics/"+t+".lean"],n=w("#code-view").dataset.theorem,a=t===n.split(".")[0]?n.split(".")[1]:F0.find(c=>c.startsWith(t+"."))?.split(".")[1],i=e.split(/(?=^theorem )/m).map(c=>`<span ${c.startsWith("theorem "+a+" ")||c.startsWith("theorem "+a+`
`)?'class="highlight"':""}>${eh(c)}</span>`);w("#code-view").innerHTML=`<div class="code-head"><span>${t}.${a}</span>
    <button data-copy title="Copy file" aria-label="Copy file">${x("Copy",16)}</button>
    <button data-download title="Download Lean file" aria-label="Download Lean file">${x("Download",16)}</button></div>
    <pre tabindex="0" class="code"><code>${i.join("")}</code></pre>`;const o=w(".code"),l=o.querySelector(".highlight");l&&(o.scrollTop=l.offsetTop-60),w("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(e),w("[data-copy]").innerHTML=x("Check",16)+" Copied"}catch{const c=document.createRange();c.selectNodeContents(o),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(c),w("[data-copy]").textContent="Press Ctrl/Cmd+C"}},w("[data-download]").onclick=()=>{const c=document.createElement("a");c.href=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),c.download=t+".lean",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),2e3)}}function nh(t,e,n){let a="",r="";switch(t){case"proof":a="Lean proof",r=th(e,n);break;case"model":a="Model assumptions",r=Zu(e);break;case"source":a="Source",r=H0(e)+`<div class="scope"><h3>Model interpretation</h3><p>${e.limit}</p></div>`;break;case"table":a="Data table",r=Ju(e,n);break;default:return}aa(t,a,r),t==="proof"&&(li(),w("#file").onchange=li)}pa.addEventListener("click",t=>{if(t.target===pa){const e=pa.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&pa.close()}});const{cost:Da,ticket:sr,rows:Ot,values:bt,seeds:_n}=Xe.roads,le=t=>"$"+t.toLocaleString("en-US"),Mt=t=>(t>0?"+":t<0?"−":"")+le(Math.abs(t)),Ui=[["Pivotal",6,1,7,1],["Free ride",7,1,7,0],["Shortfall",4,1,7,1]],Qi=[["neighbors","Neighbors pledging",Ot.length,"Each can commit "+le(sr)+"."],["seed","Sponsor pledge",_n.length,"A fixed offer from a local business."],["value","Value to you",bt.length,"What the repair is worth to your household."]];function mn(t,e){return`<button class="lemma-link" data-theorem-id="Roads.${t}">${x("CodeXml",16)}${e} ${x("ArrowUpRight",14)}</button>`}function ah(){return`<svg id="road-map" viewBox="0 0 640 220" role="img">
    <defs>
      <g id="road-tree" stroke="#38382f" stroke-linecap="round">
        <path d="M0 29C-13 30-10 4 0 3C10 2 15 29 0 29Z" fill="#e9e5d6"/>
        <path d="M0 42V14M0 25L5 19M0 21L-4 17" fill="none"/>
      </g>
    </defs>
    ${Ot.map((e,n)=>{const a=68+n%5*126,r=n<5?13:144;return`<g transform="translate(${a} ${r})" class="road-home">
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
  </svg>`}function rh(){return`<section class="panel road-scene">
    <div class="panel-top"><h2>Our street</h2><strong id="road-status"></strong></div>
    ${ah()}
    <div class="road-key"><span> Pledged</span><span>Passed</span></div>
    <div class="road-total"><strong id="road-total"></strong><span id="road-gap"></span></div>
    <div class="road-meter" aria-hidden="true"><div></div></div>
    <div class="road-decision" role="group" aria-label="Your decision">
      ${["Pass","Pledge "+le(sr)].map((t,e)=>`
        <button data-road-choice="${e}"><strong>${t}</strong><span id="road-net-${e}"></span></button>`).join("")}
    </div>
    <p id="road-settlement" aria-live="polite"></p>
  </section>`}function ih(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="road-reset">${x("RotateCcw",15)}Reset</button></div>
    <div class="presets">${Ui.map(([t],e)=>`<button data-road-preset="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Qi.map(([t,e,n,a])=>`<div class="lever">
      <label for="road-${t}">${e}<output id="road-${t}-out" for="road-${t}"></output></label>
      <input id="road-${t}" type="range" min="0" max="${n-1}" aria-describedby="road-${t}-help">
      <p id="road-${t}-help">${a}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="road-result" aria-live="polite"></div>
  </section>`}function sh(){return`<section class="panel projects road-comparison">
    <div class="panel-top"><h2>When does paying help you?</h2>
      <button class="reset" id="road-table">${x("Table2",16)}Data table</button></div>
    <p>Each bar shows how much you gain or lose by pledging instead of passing. Select a number of neighbors to try that case.</p>
    <div class="road-chart" role="group" aria-label="Net change from pledging, by neighbors who pledge">
      ${Ot.map((t,e)=>`<button data-road-count="${e}"><span><i></i><b></b></span><strong>${e}</strong></button>`).join("")}
    </div>
    <p class="road-axis">Neighbors pledging</p>
    <div class="road-breakdown">
      <div><h3>Below the target</h3><p>If your pledge still leaves a gap, everyone gets a refund. Even someone who values the repair highly can be indifferent about paying.</p>
      ${mn("refund_if_short","Refund rule")}</div>
      <div><h3>At the tipping point</h3><p>Your pledge makes the difference. You gain if the repair is worth more to you than the payment.</p>
      ${mn("pivotal_gain","Pivotal pledge")}</div>
      <div><h3>Already covered</h3><p>You can use the repaired road either way. Passing saves you the entire pledge. This is the free-rider incentive.</p>
      ${mn("free_rider","Free riding")}</div>
    </div>
  </section>`}function oh(t,e,n){aa("table","Road repair outcomes",`<p>Sponsor ${le(_n[t])} · Value to you ${le(bt[e])}</p>
    <div class="data-scroll"><table><thead><tr><th>Neighbors</th><th>Pass net</th><th>Pledge net</th><th>Change</th><th>Repair if you pledge</th></tr></thead>
    <tbody>${Ot.map((a,r)=>{const{choices:[i,o],gain:l}=a[t][e];return`<tr class="${r===n?"current":""}"><td>${r}</td><td>${Mt(i.net)}</td><td>${Mt(o.net)}</td><td>${Mt(l)}</td><td>${o.built?"Yes":"No"}</td></tr>`}).join("")}</tbody></table></div>`)}function lh(t,e,n){Ot.forEach((a,r)=>{const{gain:i}=a[t][e],o=w('[data-road-count="'+r+'"]');o.setAttribute("aria-pressed",String(r===n)),o.setAttribute("aria-label",`${r} ${r===1?"neighbor":"neighbors"}, ${Mt(i)} change`),o.style.setProperty("--height",Math.abs(i)/bt.at(-1)*100+"%"),o.dataset.sign=i<0?"loss":i>0?"gain":"tie",o.querySelector("b").textContent=Mt(i)})}function ka(t){const[e,n,a,r]=t,{choices:i,gain:o}=Ot[e][n][a],l=i[r],c=[e+" of 9",le(_n[n]),le(bt[a])];Qi.forEach(([$],A)=>{const S=w("#road-"+$);S.value=String(t[A]),S.style.setProperty("--pos",t[A]/+S.max*100+"%"),S.setAttribute("aria-valuetext",c[A]),w("#road-"+$+"-out").textContent=c[A]}),Ui.forEach(($,A)=>w('[data-road-preset="'+A+'"]').setAttribute("aria-pressed",String(t.every((S,T)=>S===$[T+1]))));const h=w("#road-map");h.classList.toggle("repaired",l.built),h.setAttribute("aria-label",`${e} neighbors pledged. You ${r?"pledged":"passed"}. ${l.built?"Road repaired":"Potholes remain"}.`),h.querySelectorAll(".road-home").forEach(($,A)=>$.classList.toggle("pledged",A===9?!!r:A<e)),w("#road-status").textContent=l.built?"Repair funded":"No repair",w("#road-total").textContent=`${le(l.promised)} pledged · ${le(Da)} goal`,w("#road-gap").textContent=l.built?l.reserve?le(l.reserve)+" in reserve":"Goal met":le(l.short)+" short",w(".road-meter div").style.width=Math.min(100,100*l.promised/Da)+"%",i.forEach(({net:$},A)=>{w('[data-road-choice="'+A+'"]').setAttribute("aria-pressed",String(A===r)),w("#road-net-"+A).textContent=Mt($)+" net"}),w("#road-settlement").textContent=l.built?`You pay ${le(l.paid)} and get a repair worth ${le(bt[a])} to you.`:"Everyone gets a full refund. You pay nothing and the potholes remain.";const[m,f]=i,[y,b]=m.built?["You can ride for free",`Others cover the bill. Passing saves you ${le(sr)} without changing the repair.`]:f.built?["Your pledge decides it",o===0?"The repair is worth exactly what you would pay. You break even either way.":`Pledging gets the road fixed. You ${o>0?"gain":"lose"} ${le(Math.abs(o))} compared with passing.`]:["One pledge falls short",`Even with your pledge, the fund is ${le(f.short)} short. Either choice leaves you with ${le(0)} net.`];w("#road-result").innerHTML=`<strong>${y}</strong><p>${b}</p>`,lh(n,a,e)}let Fa;function P0(){Fa?.abort(),Fa=void 0}function ch(){return`<section class="panel road-game">
    <h2>What if everyone decides at once?</h2>
    <p>Now fix the value at $150 for every household and remove the sponsor. Choose a total number of pledges. Would anyone gain by changing their own decision while the other nine stay put?</p>
    <h3>Total pledges from all ten households</h3>
    <div class="game-counts" role="group" aria-label="Total pledges">${Xe.roads.equilibria.map((t,e)=>`<button data-pledges="${e}">${e}</button>`).join("")}</div>
    <div id="game-verdict" aria-live="polite"></div>
    <div class="proof-links">${yt}${mn("nash_iff","Nash equilibria")}${mn("strict_nash_iff","Strict equilibria")}</div>
  </section>`}function no(t){const[e,n]=Xe.roads.equilibria[t],a=(o,l)=>{const c=Ot[o]?.[_n.indexOf(0)][bt.indexOf(150)];return c?`<strong>${Mt(c.choices[l].net)} ${x("ArrowRight",17)} ${Mt(c.choices[1-l].net)}</strong>`:`<span>${l?"Nobody pledged":"Everybody pledged"}</span>`},r=n?"Strict Nash equilibrium":e?"Weak Nash equilibrium":"A household can gain by switching",i=n?"Any one signer would lose $50 by pulling out. Either passer would lose $100 by joining. Any eight households can be the signers.":e?"One more pledge would still fall short. Nobody can gain by switching alone, even though all ten would benefit from a funded repair.":t===7?"One more pledge would fund the repair. A passer can gain $50 by joining.":"The repair still happens if one signer pulls out. That household would save $100.";document.querySelectorAll("[data-pledges]").forEach((o,l)=>o.setAttribute("aria-pressed",String(l===t))),w("#game-verdict").innerHTML=`<div class="game-payouts">
    <div>One signer withdraws${a(t-1,1)}</div><div>One passer joins${a(t,0)}</div></div>
    <h3>${r}</h3><p>${i}</p>`}function dh(t){if(!t||!/^\d-\d{1,3}-\d{1,3}-[01]$/.test(t))return;const[e,n,a,r]=t.split("-").map(Number),i=_n.indexOf(n),o=bt.indexOf(a);if(!(e>=Ot.length||i<0||o<0))return[e,i,o,r]}function uh(t){P0(),Fa=new AbortController;const{signal:e}=Fa;w("#main").innerHTML=`<div class="page wrap cycle roads">
    <div class="crumb"><a href="#simulators">Simulators</a> / Road funding ${wt("road-funding")}</div>
    <div class="cycle-title"><div><h1>Who pays for the road?</h1>
      <p>Ten households share a road. The repair costs ${le(Da)}. If pledges fall short, everyone gets their money back.</p>
      <div class="road-links"><a href="#note/roads">Who builds roads? ${x("ArrowRight",14)}</a>
      <a href="#note/free-rider">The free-rider problem ${x("ArrowRight",14)}</a>
      <button id="road-share">${x("Link",14)} Copy scenario</button></div>
    </div></div>
    <div class="experiment">${rh()}${ih()}</div>
    ${sh()}
    ${ch()}
    <details class="panel premises"><summary>Contract terms and limits of the proof</summary>
      <p>Each household can pledge ${le(sr)} or pass. A sponsor adds a fixed pledge. If total promises reach ${le(Da)}, the organizer collects every pledge in full. Any surplus stays in a maintenance reserve with no extra value in this exercise. Otherwise all pledges are refunded in full.</p>
      <p>Your net benefit equals your dollar value for a completed repair minus your actual payment. You know everyone else’s pledges and can use the road for free. The model omits uncertainty, generosity, reputation, repeated dealings and the cost of enforcing a contract.</p>
      <p>A larger sponsor pledge can only help reach the target when household pledges stay fixed. It can also remove your reason to pay. These results leave open how many neighbors would actually contribute and how a community would organize or maintain its roads.</p>
      <div class="proof-links">${yt}${mn("seed_monotone","Sponsor pledge")}</div>
    </details>
    <a class="reading-banner" href="#read/assurance-contracts">${x("BookOpen",24)}<div><strong>How do assurance contracts work?</strong><span>Explore what a refund can change when neighbors share the benefits.</span></div>${x("ArrowRight",20)}</a>
  </div>`;const n=dh(t);document.querySelectorAll("[data-pledges]").forEach((l,c)=>l.onclick=()=>no(c)),no(n&&n[1]===0&&bt[n[2]]===150?n[0]+n[3]:8);let a=[];const r=w("#road-share");r.onclick=async()=>{const[l,c,h,m]=a,f=new URL(location.href);f.hash="simulator/road-funding/"+[l,_n[c],bt[h],m].join("-");try{await navigator.clipboard.writeText(f.href),r.textContent="Link copied",window.setTimeout(()=>r.innerHTML=x("Link",14)+" Copy scenario",1800)}catch{window.prompt("Copy the scenario link",f.href)}};function i(){if(!n)return o(0);a=[...n],ka(a)}function o(l){const[,...c]=Ui[l];a=c,ka(a)}w("#road-reset").addEventListener("click",i,{signal:e}),w("#road-table").addEventListener("click",()=>oh(a[1],a[2],a[0]),{signal:e}),Qi.forEach(([l],c)=>{const h=w("#road-"+l);h.addEventListener("input",()=>{a[c]=h.valueAsNumber,ka(a)},{signal:e})});for(const[l,c]of[["preset",-1],["count",0],["choice",3]]){const h="data-road-"+l;document.querySelectorAll("["+h+"]").forEach(m=>{m.addEventListener("click",()=>{const f=Number(m.getAttribute(h));c===-1?o(f):(a[c]=f,ka(a))},{signal:e})})}i()}const Yi=Xe.ecp,or=[["Rail boom",7,0,8],["Capacity cut",7,0,2],["Public benefit",2,4,8]],Vi=[["Rail’s first bid","Bridges start at $32. Each successive lot is worth $2 less to its buyer.",8],["Public benefit per rail lot","An assumed benefit to others, omitted from private bids.",4],["Rail capacity","Bridges can use all the steel that rail cannot take.",8]],Ha=[["Market prices",["Current bids","Old bids","Price the benefit"]],["Central planning",["Local feedback","Fixed quota","Full information"]],["Project Cybersyn",["Capacity alerts","Bid feedback","Full feedback"]],["Walmart",["Outside quote","Frozen at $24"]]],Ye=[7,0,8],oe=[0,0,0,0];let ke=1,Ct=4,Kt=0;const Xi=()=>Yi[Ye[0]][Ye[1]][Ye[2]],Ce=t=>w("#"+t);function ci(t,e){const n=Ce(t);n.value=String(e),n.style.setProperty("--pos",100*e/+n.max+"%")}const on=(t,e)=>`<button class="lemma-link" data-theorem-id="${t}">${x("CodeXml",16)}${e} ${x("ArrowUpRight",14)}</button>`,Jn=t=>`${t} rail · ${8-t} bridge${t===7?"":"s"}`;function hh(t){const[e,n]=Ha[t];return`<div class="allocation" id="rule-${t}">
    <div><label for="signal-${t}">${e}</label>
    <div class="choose-rule"><select id="signal-${t}" aria-label="${e} signal">${n.map((a,r)=>`<option value="${r}">${a}</option>`).join("")}</select>${x("ChevronDown",14)}</div></div>
    <div><div class="steel-strip" aria-hidden="true">${"<i></i>".repeat(8)}</div><span class="split-count"></span></div>
    <strong class="split-value"></strong><span class="split-loss"></span>
  </div>`}function ph(){return`<section class="panel board">
    <div class="panel-top"><h2>Who gets the steel?</h2><button class="reset" id="ecp-data">${x("Table2",16)}Data table</button></div>
    <p>Change the information each system receives using the menus below.</p>
    <div class="allocation headings"><span>System &amp; signal</span><div class="steel-key"><span>Rail</span><span>Bridges</span></div><span>Value</span><span>Gap</span></div>
    ${Ha.map((t,e)=>hh(e)).join("")}
    <div class="timebar">
      <button class="play" id="feedback-play"></button>
      <label id="round-label" for="round"></label>
      <input id="round" type="range" min="0" max="4" aria-label="Feedback round"/>
      <div class="stepper"><button id="prev-round" aria-label="Previous round">${x("Minus",16)}</button><button id="next-round" aria-label="Next round">${x("Plus",16)}</button></div>
    </div>
    <p id="adjustment"></p>
  </section>`}function mh(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="reset-ecp">${x("RotateCcw",15)}Reset</button></div>
    <div class="presets">${or.map(([t],e)=>`<button data-setup="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Vi.map(([t,e,n],a)=>`<div class="lever">
      <label for="ecp-${a}">${t}<output id="param-${a}" for="ecp-${a}"></output></label>
      <input type="range" min="0" max="${n}" id="ecp-${a}" aria-describedby="unit-${a}"/>
      <p id="unit-${a}">${e}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="ecp-result" aria-live="polite"></div>
  </section>`}function fh(){return`<div class="panel puzzle">
    <div class="panel-top"><h2>Same inventory, different demand</h2>${yt}</div>
    <p>Try a separate test. You know there are eight lots and either crew can use all eight. You have to choose one split for two possible worlds. The bridge bid starts at $32 in both. There’s no extra public benefit.</p>
    <div class="worlds">${[2,6].map((t,e)=>`<div><h3>Rail starts at $${16+4*t}</h3>
      <div class="loss-plot" id="world-${e}" role="group" aria-label="Loss by number of rail lots at a first bid of $${16+4*t}">${Yi[t][0][8].scores.map((n,a)=>`<button data-guess="${a}" style="--height:${100*n[2]/72}%" title="${Jn(a)} · $${n[2]} gap" aria-label="${Jn(a)}, gap $${n[2]}"><i></i><span>${a}</span></button>`).join("")}</div>
      <p id="loss-${e}"></p></div>`).join("")}</div>
    <div class="puzzle-control"><label id="guess-label" for="guess"></label><input id="guess" type="range" min="0" max="8" aria-label="Steel lots to rail in both worlds"/></div>
    <p class="puzzle-answer" id="puzzle-answer" aria-live="polite"></p>
    <p>Each bar shows the value forgone at that rail allocation. With the same report, a deterministic rule gives the same answer twice. This limit applies to a ministry and a company alike. A signal distinguishing the worlds breaks the premise.</p>
    ${on("Calculation.indistinguishable_reports","Inspect the $8 bound")}
  </div>`}function vh(){w("#main").innerHTML=`<div class="page wrap ecp cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Economic calculation ${wt("ecp")}</div>
    <div class="steel-title"><h1>The Economic Calculation Problem</h1>
    <p>Eight lots of steel. Two competing uses. Can local reports do the work of prices?</p>
    <div><a href="#note/calculation">Follow the argument ${x("ArrowRight",15)}</a><a href="#read/calculation-debate">Academic critique ${x("ArrowRight",15)}</a></div></div>
    <div class="experiment">${ph()}${mh()}</div>
    <section class="panel signals"><div class="panel-top"><h2>What each system knows</h2>${yt}</div>
    <p>These rules are hypothetical. Chile’s Cybersyn and Walmart illustrate different uses of information. The steel experiment simplifies both.</p>
    <div class="signal-grid">${Ha.map(([t],e)=>`<div><h3>${t}</h3><p id="explain-${e}"></p><div id="more-${e}"></div></div>`).join("")}</div></section>
    ${fh()}
    <details class="panel premises"><summary>Scoring, proof assumptions and limits</summary>
      <p>Use a common dollar yardstick. If x lots go to rail, the other 8 − x go to bridges. Sum the first x rail bids and first 8 − x bridge bids. Add the public benefit once per rail lot. The gap is the best feasible value minus the value of the chosen split. Transfers and the common stock cost do not change this ranking.</p>
      <p>Let t equal the first rail bid minus $16, divided by four. Let e equal the benefit per rail lot divided by four. Each additional lot used by either side earns $2 less than the last. With capacity c, the gain from moving one feasible lot to rail and the best rail quantity are</p>
      <div class="formula">${Xt(String.raw`\Delta V(x)=4(t+e-x)-2`)}</div>
      <div class="formula">${Xt(String.raw`x^*=\min(t+e,c,8)`)}</div>
      <p>Positive gains stop at the unique peak. No dynamics for finding the market quote are assumed. The quoted price supports the split if indifferent buyers decline extra units. A feedback round permits one reassignment, with no delay or manipulation of the comparisons. Rounds count messages and revisions, with no assumption about elapsed time or the cost of price discovery.</p>
      <p>These examples take the bids, outside benefit, feasible projects and common evaluation rule as given. Their discovery and legitimacy are at issue in the calculation debate. The score need not measure welfare. A public benefit is a stipulated weight, and bids reflect ability to pay. The setup omits complementary inputs, entrepreneurship and changing expectations.</p>
      <div class="proof-links">${on("Calculation.marginal_change","Marginal gain")}${on("Calculation.unique_best","Unique optimum")}${on("Feedback.omitted_benefit","Missing benefits")}${on("Feedback.local_direction","Local reports")}</div>
    </details>
    <a class="reading-banner" href="#read/calculation-debate">${x("BookOpen",24)}<div><strong>Can socialism solve the calculation problem?</strong><span>Lange, computational planning, shadow prices, worker councils and the Austrian response.</span></div>${x("ArrowRight",20)}</a>
  </div>`,Vi.forEach((t,e)=>Ce("ecp-"+e).oninput=()=>{tt(),Ye[e]=Ce("ecp-"+e).valueAsNumber,Gt()}),Ha.forEach((t,e)=>Ce("signal-"+e).onchange=()=>{tt(),oe[e]=Number(Ce("signal-"+e).value),Gt()}),or.forEach((t,e)=>w('[data-setup="'+e+'"]').onclick=()=>ao(e)),w("#reset-ecp").onclick=()=>{Ct=4,$a(),ao(0)},w("#ecp-data").onclick=bh,w("#prev-round").onclick=()=>qr(ke-1),w("#next-round").onclick=()=>qr(ke+1),Ce("round").oninput=()=>qr(Ce("round").valueAsNumber),w("#feedback-play").onclick=()=>{if(Kt){tt();return}ke===4&&(ke=0),Kt=window.setInterval(()=>{ke++,ke===4&&tt(),Gt()},1050),Gt()},Ce("guess").oninput=()=>{Ct=Ce("guess").valueAsNumber,$a()},document.querySelectorAll("[data-guess]").forEach(t=>t.onclick=()=>{Ct=Number(t.dataset.guess),$a()}),Gt(),$a()}function tt(){clearInterval(Kt),Kt=0,document.querySelector("#feedback-play")&&j0()}function j0(){const t=w("#feedback-play");t.innerHTML=x(Kt?"Pause":"Play",15),t.title=Kt?"Pause feedback":"Play feedback",t.setAttribute("aria-label",t.title)}document.addEventListener("visibilitychange",()=>{document.hidden&&tt()});document.addEventListener("click",t=>{Kt&&t.target.closest("[data-theorem-id],#about")&&tt()});function qr(t){tt(),ke=t,Gt()}function ao(t){tt();const[,e,n,a]=or[t];Ye.splice(0,3,e,n,a),oe.fill(0),ke=t===2?4:1,Gt()}function ro(){const{markets:t,reports:e,best:n,quota:a,frozen:r}=Xi(),[i,,o]=t[oe[0]];return[i,[e[0][ke],a,n][oe[1]],[a,e[1][ke],e[0][ke]][oe[2]],oe[3]===0?o:r]}function Gt(){const{scores:t,markets:e,quota:n,best:a}=Xi(),[r,i,o]=Ye,[,l]=e[oe[0]],c=oe[1]===0||oe[2]!==0,h=["$"+(16+4*r),"$"+i*4,String(o)];Vi.forEach((A,S)=>{ci("ecp-"+S,Ye[S]),Ce("ecp-"+S).setAttribute("aria-valuetext",h[S]),w("#param-"+S).textContent=h[S]}),or.forEach((A,S)=>w('[data-setup="'+S+'"]').setAttribute("aria-pressed",String(Ye.every((T,N)=>T===A[N+1])))),ro().forEach((A,S)=>{const[,T,N]=t[A],B="#rule-"+S+" ";Ce("signal-"+S).value=String(oe[S]),w(B+".steel-strip").querySelectorAll("i").forEach((E,z)=>E.classList.toggle("rail",z<A)),w(B+".split-count").innerHTML=Jn(A)+(S===0||S===3?`<span> · $${S===3&&oe[3]?24:l} per lot</span>`:""),w(B+".split-value").textContent="$"+T,w(B+".split-loss").textContent="$"+N,w(B+".split-loss").classList.toggle("met",N===0)}),ci("round",ke),w("#round-label").textContent="Feedback · "+ke+" / 4",Ce("round").disabled=!c,Ce("prev-round").disabled=!c||ke===0,Ce("next-round").disabled=!c||ke===4,Ce("feedback-play").disabled=!c,j0(),w("#adjustment").textContent=c?"Each feedback round moves at most one lot. Other rules apply immediately.":"Select a feedback rule above to play the revision process.",w("#ecp-result").innerHTML=`<strong>Best split · ${Jn(a)}</strong><p>Value totals bids plus any public benefit. The gap measures the loss against the best feasible split of $${t[a][1]}.</p>`;const[m,f,y,b]=ro();[[`${["Current rail and bridge bids","The old $32 starting bid for both uses","Rail bids including the public benefit"][oe[0]]} support a quote of $${l} per lot. Rail gets ${m}. ${t[m][2]?"The chosen bids leave $"+t[m][2]+" of possible value unrealized.":"The split maximizes the selected score."}`,"Calculation.market_clears","Supporting price"],[[`Starting from ${n} rail lots, the board asks whether one reassignment improves the full score. After ${ke} rounds it assigns ${f} to rail. Accurate answers suffice in four rounds.`,"The board keeps four lots for each side, rerouting the excess if capacity binds. It receives no news of changed priorities.",`The board knows every bid, benefit and constraint. Enumerating all ${o+1} feasible splits gives the maximum directly. Who supplies these inputs remains open.`][oe[1]],oe[1]===0?"Feedback.convergence":oe[1]===1?"Calculation.indistinguishable_reports":"Calculation.optimal",["Convergence","Missing information","Optimality"][oe[1]]],[`A capacity alert diverts ${4-n} of the original four rail lots. ${["The network sees no further change in priorities.","Now add local comparisons of bids alone.","Now add local comparisons including the public benefit."][oe[2]]} Rail ends up with ${y}. The added channels are hypothetical.`,"#note/cybersyn","Chile’s telex network"],[`A head office sees bridge returns and ${oe[3]?"a fixed $24 transfer price":"the market row’s $"+l+" quote"}. It reserves bridge lots worth more than that, sends ${b} to rail and redirects overflow. ${oe[3]?"The old price reproduces the quota.":"Try freezing the outside price."}`,oe[3]?"Feedback.frozen_quote":"Feedback.external_quote","Internal allocation"]].forEach(([A,S,T],N)=>{w("#explain-"+N).textContent=A;const B=w("#more-"+N);B.dataset.for!==S&&(B.dataset.for=S,B.innerHTML=S.startsWith("#")?`<a href="${S}">${T} ${x("ArrowRight",14)}</a>`:on(S,T),N===3&&B.insertAdjacentHTML("beforeend",'<a href="#note/walmart">Walmart '+x("ArrowRight",14)+"</a>"))})}function $a(){ci("guess",Ct),w("#guess-label").textContent=Jn(Ct),document.querySelectorAll("[data-guess]").forEach(e=>e.setAttribute("aria-pressed",String(Number(e.dataset.guess)===Ct)));const t=[2,6].map((e,n)=>{const a=Yi[e][0][8],r=a.scores[Ct][2];return w("#loss-"+n).innerHTML=`<strong>$${r} gap</strong> · Best at ${a.best} rail lots`,r});w("#puzzle-answer").textContent=Ct===4?"You found the smallest possible worst loss. Both worlds lose $8.":`The larger loss is $${Math.max(...t)}. Try to get both gaps below $8 by picking another bar.`}function bh(){tt();const{scores:t,best:e}=Xi();aa("table","Every feasible split",`<p>First rail bid $${16+4*Ye[0]} · Benefit $${4*Ye[1]} · Rail capacity ${Ye[2]}</p>
    <div class="data-scroll"><table><thead><tr><th>Rail</th><th>Bridges</th><th>Bids</th><th>Value</th><th>Gap</th></tr></thead><tbody>
    ${t.map((n,a)=>`<tr class="${a===e?"current":""}"><td>${a}</td><td>${8-a}</td>${n.map(r=>`<td>$${r}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>The highlight marks the best split under the selected benefit.</p>`)}const ln=36,W0=13,Lr="#201f1b",io="#de9800";function so(t,e){const n=t.getBoundingClientRect();return Math.min(12,Math.max(0,Math.round((e-n.left-ln)*12/(n.width-W0-ln))))}function gh(t,e,n){const a=t.clientWidth,r=t.clientHeight,i=(a-ln-W0)/12,o=$=>ln+$*i,l=a<480,c=(r-30)/2,h=[],m=($,A,S,T="")=>`<text x="${$}" y="${A}" ${T}>${S}</text>`,f=($,A)=>`<path d="${$}" ${A}/>`,y=($,A,S,T,N)=>f(`M${$},${A}L${S},${T}`,N),b=($,A,S,T)=>`<circle cx="${$}" cy="${A}" r="${S}" fill="${T}" stroke="#fff" stroke-width="1.5"/>`;h.push(`<svg width="100%" height="100%" role="img" aria-label="Quarter ${n}. The loan rate is ${e[n][1]} percent. ${e[n][3]} projects are active. ${e[n][5]} have been abandoned." viewBox="0 0 ${a} ${r}">`);for(const[$,A]of(l?["Expansion","Peak","Rollover"]:["Funding phase","Peak funding","Loan rollover"]).entries()){const S=n<5?$===0:n<9?$===1:$===2;h.push(m(o(2+4*$),13,A,`class="${S?"now":"phase"}"`))}for(const $ of[0,1]){const A=30+$*c,S=A+c-($===0?58:32),T=$===0?8:12,N=O=>S-(S-A)*O/T,B=$===0?1:3,E=$===0?0:2,z=O=>e.map((D,V)=>`${o(V)},${N(D[O])}`),P=z(B),I=z(E);for(let O=0;O<5;O++){const D=O*T/4;h.push(y(ln,N(D),o(12),N(D),'stroke="#e1dfd7" stroke-dasharray="3 4"')),h.push(m(ln-9,N(D)+4,D+($===0?"%":""),'style="text-anchor:end"'))}h.push(f("M"+P.join("L")+"L"+I.slice().reverse().join("L")+"Z",'fill="#ffcc2d" opacity=".24"'));for(const O of[4,8])h.push(y(o(O),A,o(O),S,'stroke="#b8b2a1" stroke-dasharray="3 3"'));h.push(y(o(n),A-6,o(n),S+4,'stroke="#292720" stroke-width="1.2" stroke-dasharray="3 3"')),h.push(f("M"+P.join("L"),`fill="none" stroke="${Lr}" stroke-width="2.8" stroke-linejoin="round"`)),h.push(f("M"+I.join("L"),`fill="none" stroke="${io}" stroke-width="2.7" stroke-dasharray="6 5"`));for(let O=0;O<=12;O++)O!==n&&h.push(b(o(O),N(e[O][B]),3,Lr)),O%(l?3:2)===0&&h.push(m(o(O),S+21,"Q"+O,O===n?'class="now"':""));e[n][E]!==e[n][B]&&h.push(b(o(n),N(e[n][E]),5,io)),h.push(b(o(n),N(e[n][B]),5.5,Lr))}h.push("</svg>"),t.innerHTML=h.join("")}const yh=Xe.cycle,Pe=[5,0,0];let ce=6,Et=0;const oo=[["Temporary credit","Extra bank lending that expires in Q9–12."],["Voluntary saving","Extra funds backed by deferred consumption."],["Later saving","New saving that arrives as credit expires."]],Ki=[{label:"Credit boom",values:[5,0,0]},{label:"Savings boom",values:[0,5,0]},{label:"Soft landing",values:[5,0,5]}],G0=new ResizeObserver(()=>Q0()),ea=()=>yh[Pe[0]][Pe[1]][Pe[2]],Pn=t=>`<button data-theorem-id="Cycle.${t}" class="lemma-link">${x("CodeXml",16)}${t} ${x("ArrowUpRight",14)}</button>`,U0=(t,e)=>{t.value=String(e),t.style.setProperty("--pos",e/Number(t.max)*100+"%")},cn=(t,e="project")=>t+" "+e+(t===1?"":"s"),wh=()=>ce===0?"Starting point":ce<=4?"Expansion":ce<=8?"Peak funding":"Rollover";function xh(){gt(),G0.disconnect()}function gt(){clearInterval(Et),Et=0,document.querySelector("#run-cycle")&&Zi()}function Zi(){const t=w("#run-cycle");t.innerHTML=x(Et?"Pause":"Play",15),t.setAttribute("aria-label",Et?"Pause cycle":"Play cycle"),t.title=Et?"Pause cycle":"Play cycle"}function kh(){if(Et)return gt();ce===12&&(ce=0),Et=window.setInterval(()=>{ce++,Pa(),ce===12&&gt()},950),Zi(),Pa()}document.addEventListener("click",t=>{Et&&t.target.closest("[data-theorem-id],#about")&&gt()});document.addEventListener("visibilitychange",()=>{document.hidden&&gt()});function Q0(){const t=document.getElementById("timeline");t&&gh(t,ea(),ce)}function $h(){w("#main").innerHTML=`<div class="page wrap cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Business cycles ${wt("cycle")}</div>
    <div class="cycle-title"><div class="pair">${[je[2],je[3]].map(e=>`<img class="portrait" src="${e.portrait}" alt="">`).join("")}</div>
      <div><h1>Austrian Business Cycle Theory</h1><p>Ludwig von Mises &amp; F. A. Hayek <span>·</span> An illustrative model of credit and investment</p></div>
    </div>
    <div class="experiment">
      <section class="panel path">
        <div class="panel-top"><h2>From boom to bust</h2><button class="reset" id="cycle-data">${x("Table2",16)}Data table</button></div>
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
            <button id="q-prev" aria-label="Previous quarter">${x("Minus",16)}</button>
            <button id="q-next" aria-label="Next quarter">${x("Plus",16)}</button>
          </div>
        </div>
      </section>
      <section class="panel levers">
        <div class="panel-top"><h2>Funding assumptions</h2><button id="cycle-reset" class="reset">${x("RotateCcw",15)}Reset</button></div>
        <div class="presets">${Ki.map(({label:e},n)=>`<button data-preset="${n}">${e}</button>`).join("")}</div>
        <p>Four projects have funding at the start. Compare temporary bank credit with loans backed by real saving.</p>
        <div class="levers-body">${oo.map(([e,n],a)=>`<div class="lever">
           <label for="lever-${a}">${e}<output id="out-${a}" for="lever-${a}"></output></label>
           <input type="range" id="lever-${a}" min="0" max="8" step="1" aria-describedby="hint-${a}"/>
           <p id="hint-${a}">${n}</p>
         </div>`).join("")}</div>
        <div class="outcome" id="outcome" aria-live="polite"></div>
      </section>
    </div>
    <section class="panel projects">
      <div class="panel-top"><h2 id="portfolio-title"></h2><button data-theorem-id="Cycle.marginal_project">${x("CodeXml",17)} Project rule</button></div>
      <p>Each tile shows a project’s annual yield. Only yields strictly above the loan rate qualify.</p>
      <div id="ladder"></div>
      <div class="ladder-key" id="ladder-key"></div>
      <p class="story" id="story"></p>
    </section>
    <section class="cycle-proof">
      <div class="panel-top"><h2>Why the projects fail or survive</h2>${yt}</div>
      <div id="cycle-steps"></div>
    </section>
    <details class="panel premises"><summary>Model assumptions and limits</summary>
      <p>There are twelve long projects, one per yield from 1% to 12%. Each project needs one equal loan, renewed every quarter. Rates are comparable annual quotes. Firms rank projects by yield and act as if the current quote will persist. A loan at a project’s own yield gives zero margin, so the firm passes.</p>
      <p>Four lots of real saving are available initially. At each date the bank posts the lowest nonnegative whole percentage rate at which enough loans are available for the projects that qualify. With F lots the quote is max(0, 12 − F)%. For the saving-based benchmark, omit temporary credit. This is a stylized rate schedule, not an estimate of a real economy’s natural rate.</p>
      <p>From Q0 to Q4, voluntary saving and temporary credit rise in four steps. The funding mix holds through Q8. Between Q8 and Q12, temporary lending falls to zero and later saving takes its place. The model rounds funding to whole lots. At each rollover the highest yields get priority. Entry stops at Q4. New capacity beyond the original cohort stays idle.</p>
      <p>The shaded gap shows plans that depend on temporary finance. Abandonment is the model’s proxy for realized malinvestment. It assumes no outside refinancing, no conversion of projects to other uses, and no rescue by higher future yields. A bust here means a contraction in this cohort. The model makes no forecast of GDP, employment or total losses.</p>
      <div class="proof-links">${Pn("eligible_count")} ${Pn("market_clears")} ${Pn("boom_endpoint")} ${Pn("rollover_endpoint")}</div>
    </details>
    <a class="reading-banner" href="#read/cycle-paper">${x("BookOpen",24)}<div><strong>When does cheap credit mislead investors?</strong><span>Read the paper, objections, and sources from Mises, Hayek, and their critics.</span></div>${x("ArrowRight",20)}</a>
  </div>`;const t=w("#timeline");G0.observe(t),t.onpointerdown=e=>{!e.isPrimary||e.button!==0||(t.setPointerCapture(e.pointerId),zn(so(t,e.clientX)))},t.onpointermove=e=>{t.hasPointerCapture(e.pointerId)&&zn(so(t,e.clientX))},w("#run-cycle").onclick=kh,w("#quarter").oninput=e=>zn(e.target.valueAsNumber),w("#q-prev").onclick=()=>zn(ce-1),w("#q-next").onclick=()=>zn(ce+1),w("#cycle-data").onclick=Sh,w("#cycle-reset").onclick=()=>lo(0),document.querySelectorAll("[data-preset]").forEach((e,n)=>e.onclick=()=>lo(n)),oo.forEach((e,n)=>w("#lever-"+n).oninput=a=>{gt(),Pe[n]=a.target.valueAsNumber,di()}),Zi(),di()}function lo(t){gt(),ce=t===2?12:6,Pe.splice(0,3,...Ki[t].values),di()}function zn(t){gt(),ce=Math.min(12,Math.max(0,t)),Pa()}function di(){const[,,t]=Pe,[e,n,,a,r]=ea()[4],[,i,,,,o]=ea()[12];document.querySelectorAll("[data-preset]").forEach((c,h)=>c.setAttribute("aria-pressed",String(Ki[h].values.every((m,f)=>m===Pe[f])))),Pe.forEach((c,h)=>{U0(w("#lever-"+h),c),w("#out-"+h).textContent=String(c)}),w("#outcome").innerHTML=`<strong>${o?cn(o)+" abandoned":"All projects survive"} by Q12</strong>
    <p>${r?`At the peak, ${cn(r)} ${r===1?"relies":"rely"} on temporary funding. ${t?`Later saving covers ${Math.min(r,t)}.`:"No new saving arrives at rollover."}`:"No project relies on temporary funding at the peak."}</p>`;const l=[["The interest rate signal",`The benchmark is ${e}%. The bank quotes ${n}%. ${r?"Firms assume cheap loans will last and commit labor and equipment to long projects.":"Both rates coincide. Temporary credit creates no extra opening here."}`,String.raw`r_* - r = ${e} - ${n} = ${r}`,"rate_wedge"],["Exposure to malinvestment",`${cn(a)} qualify. ${r?`Yields above ${n}% through ${e}% depend on cheap credit. Equal lending backed by saving would support all ${a}.`:"All can be supported by voluntary saving. A low rate alone does not establish a mistake."}`,String.raw`E=\min(${Pe[0]},${e})=${r}`,"savings_comparison"],["The rollover test",`At Q12 the rate is ${i}%. ${o?`${cn(o)} ${o===1?"fails":"fail"} to qualify as credit expires. The unfinished projects represent malinvestment.`:"No commitment is lost. Remaining funding covers every project already started."}`,String.raw`B=\max(0,${r}-${t})=${o}`,"bust_size"]];w("#cycle-steps").innerHTML=l.map(([c,h,m,f],y)=>`<div class="panel">
    <h3><span class="ordinal">${y+1}</span>${c}</h3><p>${h}</p>
    <div class="formula">${Xt(m)}</div>${Pn(f)}</div>`).join(""),Pa()}function Pa(){const[t,e,n,a,r,i,o]=ea()[ce];U0(w("#quarter"),ce),w("#q-label").textContent="Q"+ce+" · "+wh(),w("#q-prev").disabled=ce===0,w("#q-next").disabled=ce===12,w("#rate").textContent=e+"%",w("#natural").textContent=t+"%",w("#live").textContent=String(a),w("#backed").textContent=String(n),w("#portfolio-title").textContent="Q"+ce+" · Project viability";const l=["Backed by saving","Exposed","Abandoned","Not started"],c=[a-r,r,i,12-o];w("#ladder").innerHTML=Array.from({length:12},(h,m)=>{const f=m<a-r?0:m<a?1:m<o?2:3;return`<div class="status-${f}" aria-label="${12-m}% yield, ${l[f]}" title="${l[f]}">${12-m}%</div>`}).join(""),w("#ladder-key").innerHTML=l.map((h,m)=>`<span><i class="status-${m}"></i>${h} (${c[m]})</span>`).join(""),w("#story").textContent=ce===0?"At 8%, only the four projects with yields of 9% through 12% qualify. Press play or drag either chart to trace the cohort.":`${cn(a)} ${a===1?"is":"are"} active. `+(r?`${r===1?"The project in gold needs":"The "+r+" in gold need"} continued cheap finance or more saving to survive. `:"Current saving can support all active projects. ")+(i?`So far ${cn(i)} ${i===1?"has":"have"} lost funding.`:""),Q0()}function Sh(){gt(),aa("table","Quarterly data",`<p>Temporary credit ${Pe[0]} · Voluntary saving ${Pe[1]} · Later saving ${Pe[2]}</p>
    <div class="data-scroll"><table><thead><tr>${["Q","Benchmark","Rate","Capacity","Active","Exposed","Closed","Starts to date"].map(t=>`<th>${t}</th>`).join("")}</tr></thead><tbody>
    ${ea().map((t,e)=>`<tr class="${e===ce?"current":""}"><td>${e}</td>${t.map((n,a)=>`<td>${n}${a<2?"%":""}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>`)}const Te=String.raw,Ah={Marginal:[["If one unit is lost, the household can give up its lowest-ranked use. Its score is the minimum over the uses served.",Te`MU(q)=\min_{1\le i\le q}s_i`],["One more unit adds exactly one score to this set. Only the old minimum and the new score can determine the new minimum.",Te`MU(q+1)=\min(MU(q),s_{q+1})`],["The minimum of two numbers never exceeds the first. It falls strictly when the new score is smaller than the old minimum.",Te`MU(q+1)\le MU(q)`]],Capital:[["The discount factor for one year is positive. For a nonnegative premium it is at most one.",Te`d=\frac{100}{100+r},\quad 0<d\le1`],["Each extra year applies the same factor to a positive amount. The exact value is used before rounding.",Te`PV(t+1)=d\cdot PV(t)`],["For any two dates in increasing order, the later value has extra factors. They are below one for a positive premium and equal to one for a zero premium.",Te`t<u\implies PV(u)\le PV(t)`]],Exchange:[["The first margin compares the buyer’s limit with the price. The second compares that price with the seller’s limit.",Te`G_B=B-p,\quad G_S=p-S`],["Each margin is positive exactly when its first term exceeds the second. Both inequalities must hold.",Te`B-p>0,\quad p-S>0`],["Combining the two tests gives the open interval of acceptable prices. Each implication can be reversed.",Te`G_B>0\ \land\ G_S>0\iff S<p<B`]],Prices:[["At any price p, each shop buys the positive part of the gap between its cutoff and p.",Te`d_i(p)=\max(0,v_i-p)`],["When price rises from p to q each shop cuts its use by the price increase, capped at its old use.",Te`d_i(p)-d_i(q)=\min(q-p,d_i(p))`],["Both reductions are nonnegative. Adding the two local inequalities gives the same ordering for total demand.",Te`p\le q\implies D(q)\le D(p)`]],Ceiling:[["Only price e makes the two schedules equal. Below e demand exceeds supply. Above e supply exceeds demand.",Te`D(p)=S(p)\iff p=e`],["The posted price stays at equilibrium whenever the ceiling permits it. Otherwise it falls to the ceiling.",Te`p=\min(e,c)`],["Since p is at most e, demand is 2e minus p and supply is p. Subtracting gives twice the gap, including zero when the ceiling does not bind.",Te`D(p)-S(p)=2(e-p)`]]},co=["#262621","#d79b0a","#6e82a1"],ui=(t,e,n)=>Math.max(e,Math.min(t,n)),dn=t=>Math.round(t*100)/100;function uo(t,e){const n=a=>{const r=t[a][1];if(a===0)return t[1][1]-r;if(a===t.length-1)return r-t[a-1][1];const i=r-t[a-1][1],o=t[a+1][1]-r;return i*o>0?2*i*o/(i+o):0};return t.map(([a,r],i)=>{if(!i)return`M${a} ${r}`;if(!e)return`L${a} ${r}`;const[o,l]=t[i-1],c=(a-o)/3;return`C${dn(o+c)} ${dn(l+n(i-1)/3)} ${dn(a-c)} ${dn(r-n(i)/3)} ${a} ${r}`}).join(" ")}function Y0(t){return t<420?[43,t-14]:[57,t-21]}function Th(t,e,n){const a=t.getBoundingClientRect(),[r,i]=Y0(a.width),o=ui((e-a.left-r)/(i-r),0,1);return Math.round((n.max-n.min)*o)+n.min}function Ch(t,e,n,a,r){const i=t.clientWidth,o=t.clientHeight;if(!i||!o)return;const[l,c]=Y0(i),h=i<420,m=18,f=o-48,{points:y,labels:b,yTicks:$}=n,A=y.length,S=b.length===1,T=a-e.min,N=n.posted??T,B=$[0],E=$[$.length-1],z=X=>dn(l+(c-l)*X/(A-1)),P=X=>dn(f-(X/(n.scale||1)-B)/(E-B)*(f-m)),I=z(N),O=P(y[N][0]),D=(X,ae,pe,ve="middle",De="")=>`<text x="${X}" y="${ae}" text-anchor="${ve}" ${De}>${pe}</text>`,V=(X,ae,pe,ve,De="")=>`<path d="M${X} ${ae}L${pe} ${ve}" ${De}/>`,U=(X,ae,pe,ve)=>`<circle cx="${X}" cy="${ae}" r="${pe}" ${ve}/>`,j=[],be=b.map((X,ae)=>X+" "+(n.format||String)(y[N][ae])).join(", ");if(j.push(`<svg width="100%" height="100%" viewBox="0 0 ${i} ${o}" role="img" aria-label="${e.xLabel} ${N+e.min}. ${be}">
    <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f6bb0a" stop-opacity=".29"/><stop offset="1" stop-color="#ffca23" stop-opacity=".045"/>
    </linearGradient></defs>`),!S){const X=h?76:94,ae=(i+l-c+i-X*b.length)/2;b.forEach((pe,ve)=>{const De=ae+X*ve;j.push(V(De,6,De+15,6,`stroke="${co[ve]}" stroke-width="2.6"`),D(De+21,10,pe,"start"))})}$.forEach(X=>{const ae=P(X*(n.scale||1));j.push(V(l,ae,c,ae,X===0?'stroke="#aab5ac"':'stroke="#deddd4" stroke-dasharray="4 4"'),D(l-10,ae+4,String(X),"end"))}),j.push(V(l,m,l,f,'stroke="#b9c3ba"'));const ge=A>11?i<480?4:2:1;for(let X=0;X<A;X+=ge)j.push(D(z(X),f+21,String(X+e.min),"middle",X===T?'class="active-tick"':""));const Ie=(m+f)/2,Ge=h?10:12;j.push(D((l+c)/2,o-3,e.xLabel,"middle",'class="axis-title"'),D(Ge,Ie,e.yLabel,"middle",`class="axis-title" transform="rotate(-90 ${Ge} ${Ie})"`));const Ke=b.map((X,ae)=>y.map((pe,ve)=>[z(ve),P(pe[ae])]));S&&(j.push(`<path d="${uo(Ke[0],!0)} L${c} ${f} L${l} ${f}Z" fill="url(#wash)"/>`),j.push(V(l,O,I,O,'stroke="#aa7b09" stroke-dasharray="4 4" opacity=".65"'))),j.push(V(I,S?O:m+5,I,f,'stroke="#705300" stroke-width="1.25" stroke-dasharray="4 4"')),N!==T&&j.push(V(z(T),m+9,z(T),f,'stroke="#a86827" stroke-width="1.4" stroke-dasharray="4 4"'),D(z(T),m+5,"Cap","middle",'style="fill:#985917;font-weight:600"')),r&&N!==n.reference&&j.push(V(z(n.reference),m,z(n.reference),f,'stroke="#a26828" stroke-width="1.3" stroke-dasharray="4 4"'));for(const[X,ae]of Ke.entries()){const pe=co[X];j.push(`<path d="${uo(ae,S)}" stroke="${pe}" fill="none" stroke-width="${S?3.1:2.6}" stroke-linecap="round" stroke-linejoin="round"/>`),S&&ae.forEach(([hr,pr],ca)=>{ca!==N&&j.push(U(hr,pr,h?3.1:4.15,`stroke="${pe}" stroke-width="2.1" fill="#fff"`))}),r&&N!==n.reference&&j.push(U(...ae[n.reference],5,'stroke="#fff" stroke-width="2" fill="#d59500"'));const[ve,De]=ae[N];j.push(U(ve,De,S?12:9,`fill="${pe}" fill-opacity=".16"`),U(ve,De,S?7:5.3,`stroke="white" stroke-width="2" fill="${pe}"`))}const ot=n.tip(N),Ue=ot.length*7.7+20,_e=29,qe=Math.min(...Ke.map(X=>X[N][1])),Bt=S&&(h||N<3)?Ue*.41:0,Se=ui(I-Ue/2+Bt,l-4,c-Ue+6),Ze=qe<_e+18+(S?0:15),Jt=Ze?qe+16:qe-_e-18,Rn=S&&Ze&&c-I>Ue+20,lt=Rn?I+17:Se,qn=Rn?qe-_e/2:Jt,St=ui(I,Se+8,Se+Ue-8),la=Ze?Jt:Jt+_e;j.push(`<g class="value-tag">
      <rect x="${lt}" y="${qn}" width="${Ue}" height="${_e}" rx="6"/>
      <path display="${Rn?"none":"inline"}" d="M${St-5} ${la}l5 ${Ze?-5:5}l5 ${Ze?5:-5}Z"/>
      ${D(lt+Ue/2,qn+19,ot)}
    </g></svg>`),t.innerHTML=j.join("")}const ja=je.map(t=>t.defaults.slice());let nt=0,It=0,un=-1,J=je[0],ye=ja[0],fn=J.view(ye);function Nh(){Qe(),hi.disconnect()}function Mh(t){nt=t;const e=je[t];w("#main").innerHTML=`<div class="page wrap sim-page">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${e.topic}${wt(e.id)}</div>
    <div class="tabs" role="group" aria-label="Economists">${je.map((a,r)=>`<button class="economist" data-select="${r}" aria-pressed="${r===nt}">
        <img src="${a.portrait}" alt="" class="portrait ${a.id}"><span class="tab-text">
        <strong>${a.name}</strong><span>${a.topic}</span></span></button>`).join("")}</div>
    <div class="workspace"></div>
    <a class="more-cycle" href="#simulator/cycle">${x("ChartSpline")} Explore the Austrian business cycle model ${x("ArrowRight")}</a>
  </div>`,V0();const n=w(".economist[aria-pressed=true]");w(".tabs").scrollLeft=n.offsetLeft-w(".tabs").offsetLeft-12}function V0(){Qe(),un=-1,J=je[nt],ye=ja[nt],fn=J.view(ye),document.querySelectorAll(".economist").forEach((a,r)=>a.setAttribute("aria-pressed",String(nt===r)));const t=J.params.map(({name:a,values:r,min:i},o)=>`<label class="parameter">
    <span>${a}</span><div class="field"><select aria-label="${a}" data-param="${o+1}">
    ${r.map((l,c)=>`<option value="${c+i}" ${c+i===ye[o+1]?"selected":""}>${l}</option>`).join("")}
    </select>${x("ChevronDown",16)}</div></label>`).join("");w(".workspace").innerHTML=`<section class="model panel" aria-labelledby="model-title">
    <div class="panel-top"><h2 id="model-title">${J.title}</h2>
      <button class="reset" data-act="reset" title="Reset model">${x("RotateCcw",15)} Reset</button></div>
    <p class="intro">${J.intro}</p>
    <div id="chart"></div>
    <div class="controls ${J.params.length>1?"two":""}">
      <div class="quantity">
        <label for="slider">${J.slider} <output id="reading" for="slider"></output></label>
        <div class="range-wrap">
          <button data-act="play" class="play"></button>
          <input type="range" min="${J.min}" max="${J.max}" step="1" value="${ye[0]}" id="slider">
          <div class="stepper">
            <button data-act="minus" aria-label="Decrease ${J.slider.toLowerCase()}">${x("Minus",16)}</button>
            <button data-act="plus" aria-label="Increase ${J.slider.toLowerCase()}">${x("Plus",16)}</button>
          </div>
        </div>
      </div>
      <div class="parameters">${t}</div>
    </div>
    </section>
    <section class="proof panel" aria-labelledby="proof-heading">
      <div class="panel-top"><h2 id="proof-heading">Visual Proof</h2>${yt}</div>
      <ol class="steps"></ol>
      <div class="conclusion"></div>
      <button class="primary" data-open="proof">${x("CodeXml",20)} View Lean proof ${x("ArrowRight",18)}</button>
    </section>
    <div class="under">
      <button data-open="model">${x("Info",16)}Model assumptions</button>
      <button data-open="table">${x("Table2",16)}Data table</button>
      <button data-open="source">${x("BookOpen",16)}${J.full} · ${J.year}</button>
    </div>`,w(".steps").innerHTML=fn.steps.map(([a],r)=>{const[i,o]=Ah[J.module][r];return`<li><span class="ordinal">${r+1}</span><div class="argument">
      <h3><button data-step="${r}" aria-expanded="false" aria-controls="reason-${r}">${a}${x("ChevronDown",15)}</button></h3>
      <p class="example"></p>
      <div class="reason" id="reason-${r}" hidden><p>${i}</p><div>${Xt(o)}</div></div>
      </div></li>`}).join(""),Qt(),es();const e=w("#chart");hi.disconnect(),hi.observe(e);const n=a=>{Qe(),ye[0]=Th(e,a.clientX,J),Qt()};e.onpointerdown=a=>{!a.isPrimary||a.button!==0||(e.setPointerCapture(a.pointerId),n(a))},e.onpointermove=a=>{e.hasPointerCapture(a.pointerId)&&n(a)},w("#slider").oninput=a=>{Qe(),ye[0]=a.currentTarget.valueAsNumber,Qt()},document.querySelectorAll("[data-param]").forEach(a=>{a.onchange=()=>{Qe(),ye[Number(a.dataset.param)]=Number(a.value),Qt()}})}document.addEventListener("click",t=>{It&&t.target.closest("#about")&&Qe()});const hi=new ResizeObserver(()=>{document.querySelector("#chart")&&Ji()});function Ji(){Ch(w("#chart"),J,fn,ye[0],un>0&&[0,1,3,4].includes(nt))}function Qt(){fn=J.view(ye);const[t]=ye,e=w("#slider");e.value=t.toString(),e.style.setProperty("--pos",`${100*(t-J.min)/(J.max-J.min)}%`),w("#reading").textContent=(nt>1?"$":"")+t,w("[data-act=minus]").disabled=t===J.min,w("[data-act=plus]").disabled=t===J.max;const n=nt===0&&ye[1]===2;w(".intro").textContent=n?"With equally ranked uses, marginal utility can stay the same as supply grows.":J.intro,document.querySelectorAll(".example").forEach((a,r)=>{a.textContent=fn.steps[r][1]}),w(".conclusion").innerHTML=Xt(fn.formula),Ji()}function es(){const t=w(".play");t.innerHTML=x(It?"Pause":"Play",15),t.title=It?"Pause simulation":"Play simulation",t.setAttribute("aria-label",t.title)}function Qe(){It&&(clearInterval(It),It=0,document.querySelector(".play")&&es())}function Eh(){if(It)return Qe();ye[0]===J.max&&(ye[0]=J.min,Qt()),It=window.setInterval(()=>{ye[0]++,Qt(),ye[0]===J.max&&Qe()},1100),es()}document.addEventListener("visibilitychange",()=>{document.hidden&&Qe()});document.addEventListener("click",t=>{const e=t.target.closest("button");if(!e)return;const{act:n,select:a,open:r,index:i}=e.dataset;if(a!==void 0&&(location.hash="simulator/"+je[Number(a)].id),r&&["proof","model","table","source"].includes(r)){Qe();const o=i===void 0?nt:Number(i);nh(r,je[o],ja[o])}if(e.dataset.step!==void 0){const o=Number(e.dataset.step);un=o===un?-1:o,document.querySelectorAll("[data-step]").forEach((l,c)=>{l.setAttribute("aria-expanded",String(c===un)),w("#reason-"+c).hidden=c!==un}),Ji()}n==="play"&&Eh(),n==="reset"&&(ja[nt]=J.defaults.slice(),V0(),w("[data-act=reset]").focus({preventScroll:!0})),(n==="minus"||n==="plus")&&(Qe(),ye[0]+=n==="minus"?-1:1,Qt())});const pi=Tn.audit,X0={roads:{name:"toll_break_even",title:"How many tolls pay the bill?",result:"At a fixed positive toll, annual toll revenue covers cost precisely when paid crossings reach the cost divided by the toll, rounded up. This calculation leaves demand open.",formula:String.raw`q\ \geq\ \left\lceil C/t\right\rceil`},ip:{name:"contract_counterexample",title:"Can one promise bind a stranger?",result:"A counterexample with two people satisfies the rule that all signatories are bound while leaving a non-signatory free. A general restriction needs an additional premise, for example a statute.",formula:String.raw`(\forall x,\ A(x)\to R(x))\not\Rightarrow\forall x,\ R(x)`},calculation:{name:"bridge_reversal",title:"When does the cheaper design change?",result:"Design A uses two extra beams and saves two hours. If the beam price rises from below the hourly wage to above it, the cheaper design switches from A to B.",formula:String.raw`A-B=2(p_{\rm steel}-w)`}},mi=Object.keys(pi);function Ih(t){if(!Object.hasOwn(pi,t))return;const e=t.split(".")[0];aa("proof","Lean proof",`<div class="proof-select">
      <label for="file">Theorem</label><div class="field"><select id="theorem">${mi.filter(r=>r.startsWith(e+".")).map(r=>`<option value="${r}" ${r===t?"selected":""}>${r.split(".")[1]}</option>`).join("")}</select>${x("ChevronDown",16)}</div>
      ${yt}</div><input hidden id="file" value="${e}"/>
      <div id="code-view" data-theorem="${t}"></div>
      <details class="audit"><summary>Verification details</summary>
      <p>${C(Tn.version)}. Trust level 0. No unfinished proofs or custom axioms.</p>
      <p id="deps"></p><p>Source SHA-256</p><code>${Tn.sourceHash}</code></details>`);const n=w("#theorem"),a=()=>{w("#code-view").dataset.theorem=n.value,w("#deps").textContent="Standard foundations used by this theorem — "+(pi[n.value].join(", ")||"none"),li()};n.onchange=a,a()}function _h(t){const e=X0[t];return e?`<aside class="capsule"><div>${yt}</div><h3>${e.title}</h3>
    <p>${e.result}</p><div class="formula">${Xt(e.formula)}</div>
    <button class="action" data-theorem-id="Institutions.${e.name}">${x("CodeXml")}Inspect the proof</button></aside>`:""}function Rh(){const t=[{title:"The Economic Calculation Problem",module:"Calculation",url:"#simulator/ecp",summary:"How marginal bids support an allocation, and why identical physical reports can hide different opportunity costs."},{title:"Prices and local feedback",module:"Feedback",url:"#simulator/ecp",summary:"When a board converges on the best split, what a firm can infer from a quote, and when private bids omit a benefit."},{title:"Austrian Business Cycle Theory",module:"Cycle",url:"#simulator/cycle",summary:"Rate compression, commitments beyond sustainable funding, and the conditions for abandonment at rollover."},{title:"Who pays for the road?",module:"Roads",url:"#simulator/road-funding",summary:"How a refund changes the risk of pledging, when one household can tip a repair into funding and when it can ride for free."},{title:"Rental homes and openings",module:"Housing",url:"#simulator/rental-access",summary:"When can rental stock grow while fewer homes become available to new tenants?"},{title:"Choice under uncertainty",module:"Ambiguity",url:"#simulator/uncertain-choice",summary:"When do decision rules disagree, and how much is perfect information worth?"},{title:"Dividing a balance sheet",module:"Division",url:"#simulator/exit-ledger",summary:"Which payment achieves equal net wealth per person, and when is it affordable?"},{title:"Incentives, funding and welfare",module:"Debate",url:"#critiques",summary:"Compare incentives to undercut, test three funding promises and see why ordinal preferences cannot determine a sum of utilities."},{title:"Incentives and identification",module:"Reasoning",url:"#studies/R58",summary:"What an observed outcome can identify, how an incentive can reward a hidden loss and when a voluntary project can cover its costs."},{title:"Money and capital",module:"Money",url:"#studies/R10",summary:"How a loan changes a balance sheet, what redemption requires and why the same technologies can change rank twice."},{title:"Markets and labor",module:"Markets",url:"#studies/R170",summary:"How market power, freight, information and bargaining change comparisons of feasible choices."},{title:"Rights, authority and risk",module:"Liberties",url:"#studies/R6",summary:"Examples about remedies, vetoes, voting and enforcement. The choice of rights and duties is a separate argument."},...wi.map(e=>({title:kn[e.id].title,module:e.module,url:"#simulator/"+e.id,summary:kn[e.id].method,prefix:e.prefix})),...je.map(e=>({title:e.title,module:e.module,url:"#simulator/"+e.id,summary:e.claim})),...Object.entries(X0).map(([e,n])=>({title:n.title,module:"Institutions",url:"#read/"+e,summary:n.result,proof:n.name}))];w("#main").innerHTML=Mo("Lean proofs",`${mi.length} theorems checked in Lean 4. Each result depends on the assumptions in its model.`)+`<div class="wrap page proof-list">
    <details class="methods"><summary>What does verification mean?</summary>
       <p>Lean checks each proof against its statement. The build rejects warnings, unfinished proofs and dependencies beyond Lean’s standard foundations. The charts use values computed in Lean. Browser rendering and written interpretations are separate from this check.</p>
       <p>The historical claims, ethical premises and economic assumptions are open to debate. Select a theorem to see the definitions, hypotheses, proof, and audit details.</p></details>
    ${t.map(e=>{const n=mi.filter(a=>{const[r,i]=a.split(".");return"prefix"in e?a.startsWith(e.prefix):e.module==="Institutions"&&"proof"in e?i===e.proof||e.proof==="bridge_reversal"&&i==="bridge_comparison":r===e.module||e.module==="Marginal"&&r==="Examples"});return`<article class="panel proof-row"><div><h2>${e.title}</h2><p>${e.summary}</p><a class="read-link" href="${e.url}">${e.url.startsWith("#studies/")?"Open study":e.module==="Institutions"?"Read the argument":e.module==="Debate"?"Explore critiques":"Open simulator"} ${x("ArrowRight",15)}</a></div>
       <div class="lemmas">${n.map(a=>`<button data-theorem-id="${a}">${x("CodeXml",16)}${a.split(".")[1]}${x("ArrowUpRight",14)}</button>`).join("")}</div></article>`}).join("")}</div>`}const On=2e3,K0={dateStyle:"medium",timeStyle:"short"},qh=new Intl.DateTimeFormat("en",K0),Lh=new Intl.DateTimeFormat("cs",K0),Sa=new Map,Aa=new Set;function zh(){return`<section id="comments" aria-labelledby="comments-title">
    <h2 id="comments-title">Comments <span id="comment-count">0</span></h2>
    <form id="comment-form">
      <label for="comment-body">Join the discussion</label>
      <div id="comment-notice">Anyone can read and copy your comment and public key on Nostr. You’ll need a Nostr browser extension (NIP-07) to sign when you post.</div>
      <textarea id="comment-body" rows="3" required aria-describedby="comment-notice comment-length" placeholder="Share a question or argument…" dir="auto"></textarea>
      <div class="comment-actions">
        <span id="comment-length">0 / 2,000</span>
        <button id="comment-submit" class="action" disabled type="submit">${x("MessageSquare",16)}Post comment</button>
      </div>
      <div id="comment-status" role="status" aria-live="polite"></div>
    </form>
    <div id="comment-empty">No comments yet.</div>
    <ol id="comment-list" aria-label="Comments, newest first"></ol>
  </section>`}function Z0(t){const e=document.getElementById("comments");return e?.dataset.slug===t?e:null}function Oh(t){const e=document.createElement("li");e.dataset.eventId=t.id,e.innerHTML=`<div class="comment-meta">
    <details>
      <summary class="comment-author"></summary>
      <div class="author-card">
        <button type="button" class="copy-npub">${x("Copy",14)}Copy npub</button>
        <code class="author-npub"></code>
        <button type="button" class="copy-hex">${x("Copy",14)}Copy hex key</button>
        <code class="author-hex"></code>
        <div class="copy-status" role="status"></div>
      </div>
    </details>
    <time></time>
  </div>
  <div class="comment-text" dir="auto"></div>`;const n=hn(t.pubkey);e.querySelector(".comment-author").textContent=n.slice(0,12)+"…"+n.slice(-7);const a=e.querySelector(".comment-text");a.dataset.written=yl(t.content),a.textContent=t.content;const r=e.querySelector("time"),i=new Date(t.created_at*1e3);Number.isFinite(i.getTime())?(r.dateTime=i.toISOString(),r.dataset.cs=Lh.format(i),r.textContent=qh.format(i)):r.textContent="Date unavailable";const o=e.querySelector(".copy-status");for(const[l,c]of[["npub",n],["hex",t.pubkey]])e.querySelector(".author-"+l).textContent=c,e.querySelector(".copy-"+l).onclick=async()=>{try{await navigator.clipboard.writeText(c),o.textContent=l==="npub"?"Npub copied.":"Hex key copied."}catch{o.textContent="Select the full key above to copy it manually."}};return e}function fi(t){const e=Z0(t);if(!e)return;const n=gl(t),a=e.querySelector("#comment-list");e.querySelector("#comment-count").textContent=String(n.length),e.querySelector("#comment-empty").hidden=n.length>0;const r=new Map(Array.from(a.querySelectorAll("li"),l=>[l.dataset.eventId,l])),i=new Set(n.map(l=>l.id));for(const[l,c]of r)(!l||!i.has(l))&&c.remove();let o=a.firstElementChild;for(const l of n){const c=r.get(l.id)??Oh(l);c!==o&&a.insertBefore(c,o),o=c.nextElementSibling}}function Bh(t){const e=document.getElementById("comments");if(!e)return;const n=Ai(t)?.event,a=n?vl(n,"d")?.startsWith("cs:")?"cs":"en":Eo();e.dataset.slug=t;const r=e.querySelector("#comment-form"),i=r.querySelector("textarea"),o=r.querySelector("button"),l=r.querySelector("#comment-length"),c=r.querySelector("#comment-status"),h=()=>{const m=Array.from(i.value).length,f=Aa.has(t);i.readOnly=f,i.setAttribute("aria-invalid",String(m>On)),o.disabled=f||!i.value.trim()||m>On,l.textContent=m.toLocaleString("en")+" / 2,000",c.dataset.state=f?"pending":m>On?"error":"",c.textContent=f?"Waiting for your signature and relay confirmation…":m>On?"Shorten your comment to 2,000 characters.":""};i.value=Sa.get(t)??"",i.oninput=()=>{i.value?Sa.set(t,i.value):Sa.delete(t),h()},r.onsubmit=async m=>{m.preventDefault();const f=i.value.trim();if(!f||Aa.has(t)||Array.from(i.value).length>On)return;Aa.add(t),h();let y="";try{await bl(t,f,a,n),Sa.delete(t)}catch(S){y=S instanceof Error&&S.message?S.message:"Could not post. Check your Nostr extension and connection."}finally{Aa.delete(t)}const b=Z0(t);if(!b)return;const $=b.querySelector("textarea");y||($.value=""),$.dispatchEvent(new Event("input"));const A=b.querySelector("#comment-status");A.dataset.state=y?"error":"success",A.textContent=y||"Comment published on Nostr.",y||fi(t)},h(),fi(t)}const Cn=t=>t.replace(/\/$/,""),Wa=new Map;for(const[t,e]of Vl)Wa.set(Cn(e.url),t);for(const t of _o)Wa.set(Cn(t.url),t.id),t.alternate&&Wa.set(Cn(t.alternate.url),t.id);const Dh=new Map(Ve.map(t=>[Cn(t.url),t.id]));function Fh(t){const e=Cn(t.url),n=Wa.get(e),a=Dh.get(e);return!n&&!a?"":`<div class="source-companions">
    ${a?`<a href="#archive/${a}">${x("ChartSpline",15)} View evidence record</a>`:""}
    ${n?`<a href="#collection/${n}">${x("BookOpen",15)} Reading guide</a>`:""}
  </div>`}function J0(t){return`<div class="citation"><span>${C(t.author)} · ${C(t.year)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${C(t.url).replaceAll('"',"&quot;")}">${C(t.title)} ${x("ExternalLink",15)}</a><p>${C(t.note)}</p></div>`}function Ma(t,e,n=""){return`<a href="#${t}" data-anchor="${t}" ${n}>${e}</a>`}function ho(t){return C(t).replace(/\[(\d+(?:,\s*\d+)*)\]/g,(e,n)=>`<sup>${n.split(",").map(a=>Ma("cite-"+a.trim(),"["+a.trim()+"]")).join(" ")}</sup>`)}function Hh(t){const e=Bl.get(t.id),n=b=>e?.shelf==="study"&&t.sources.some($=>$.title===b)?'translate="no" data-no-definitions':c,a=wi.find(b=>b.article===t.id),r=xi.filter(b=>b.readings.includes(t.id)||t.notes?.includes(b.id)),i=Ai(t.id)?.event,o=new Date((i?.created_at??0)*1e3),l=i?`<details class="nostr-signature"><summary>${x("ShieldCheck",15)}Signed on Nostr · ${hn(i.pubkey).slice(0,12)}…${hn(i.pubkey).slice(-5)} · <time data-cs="${o.toLocaleDateString("cs")}">${o.toLocaleDateString("en")}</time></summary><p>Author public key</p><code>${hn(i.pubkey)}</code><p>Nostr address</p><a href="nostr:${hs(i)}">${hs(i)}</a><p>Event ID</p><code>${i.id}</code></details>`:"",c=Dl(t.id)?'data-written="cs"':ki(t.title+" "+t.answer),h=t.sources,m=Xn.get(t.id),f=m&&Mi[t.id],y=Ti.filter(b=>t.related.includes(b.id));w("#main").innerHTML=`<div class="page wrap reader">
    <div class="crumb"><a href="#library">Library</a> / ${e?`<a href="#library/${e.shelf}">${Fl[e.shelf]}</a>`:'<a href="#library/reading">Readings</a>'} ${wt(t.id)}</div>
    <div class="reader-layout">
    <article>
      <div class="byline"><span>${t.topic}</span><b>·</b>${t.kind}<b>·</b>${t.level}<b>·</b>${Hl(t)} min read</div>
      <h1 ${c}>${C(t.title)}</h1>
      ${l}
      <p class="lead" ${c}>${ho(t.answer)}</p>
      ${e?`<div class="reading-actions"><a class="reading-link" href="${e.href}">${x("ArrowUpRight",16)} ${{question:"Open question",study:"Open study",evidence:"View evidence record",debate:"See the debate guide"}[e.shelf]}</a>
        ${e.proof&&!i?`<button class="reading-link" data-theorem-id="${C(e.proof)}">${x("ShieldCheck",16)} View Lean proof</button>`:""}</div>`:""}
      ${qo.has(t.id)?`<a class="action" href="#claims/${t.id}">See the debate guide ${x("ArrowRight",16)}</a>`:""}
      ${a?`<a class="action" href="#simulator/${a.id}">Test the argument in a model →</a>`:""}
      ${["roads","public-goods","assurance-contracts"].includes(t.id)?'<a class="action" href="#simulator/road-funding">Try the road funding simulator →</a>':""}
      ${["rent-control","housing-supply","czech-housing","private-zoning"].includes(t.id)?'<a class="action" href="#simulator/rental-access">Test rental availability →</a>':""}
      ${["robust-choice","science-funding"].includes(t.id)?'<a class="action" href="#simulator/uncertain-choice">Compare decision rules →</a>':""}
      ${["orderly-exit","dividing-assets"].includes(t.id)?'<a class="action" href="#simulator/exit-ledger">Divide assets and debt →</a>':""}
      ${t.id==="cycle-paper"?'<a class="action" href="#simulator/cycle">Run the business cycle model →</a>':""}
      ${["calculation-debate","calculation","cybersyn","walmart"].includes(t.id)?'<a class="action" href="#simulator/ecp">Run the calculation experiment →</a>':""}
      ${t.sections.map((b,$)=>`<section id="part-${$}" ${b.heading===m?.section||m&&b.heading===Yn(m.section)?'data-review-start tabindex="-1"':f?.heading.includes(b.heading)?'data-evidence-start tabindex="-1"':""}><h2 ${n(b.heading)}>${C(b.heading)}</h2>${b.paragraphs.map(A=>`<p ${c}>${ho(A)}</p>`).join("")}</section>`).join("")}
      ${m?`<section class="next"><h2>Counterarguments</h2><a href="#claims/review/${t.id}">${C(m.title)} ${x("ArrowRight",16)}</a></section>`:""}
      ${_h(t.id)}
      ${h.length?`<section id="bibliography"><h2>Sources &amp; notes</h2><ol class="bibliography">${h.map((b,$)=>`<li id="cite-${$+1}">${J0(b)}${Fh(b)}<button class="return-link" hidden>${x("ArrowLeft",14)}Return to passage</button></li>`).join("")}</ol></section>`:""}
      ${r.length?`<section class="next"><h2>Related questions</h2>${r.map(b=>`<a href="#note/${b.id}">${C(b.title)} ${x("ArrowRight")}</a>`).join("")}</section>`:""}
      ${y.length?`<section class="next"><h2>Related reading</h2>${y.map(b=>`<a href="${_a(b)}">${C(b.title)} ${x("ArrowRight")}</a>`).join("")}</section>`:""}
      ${zh()}
    </article>
    <aside class="contents"><div class="cover">${ia(e?.cover??t.id)}</div>
      <details class="reading-terms" hidden><summary>${x("BookOpen",16)} <span>Terms in this article</span><small translate="no"></small></summary><div translate="no"></div></details>
      <h3>On this page</h3>
      ${t.sections.map((b,$)=>Ma("part-"+$,C(b.heading),n(b.heading))).join("")}
      ${h.length?Ma("bibliography","Sources & notes"):""}
      ${Ma("comments","Public comments")}
      <span data-nostr-status></span>
      <button data-up>${x("ArrowUp",15)} Back to top</button></aside>
    </div></div>`,Bh(t.id)}function el(){const t=new Map;function e(a,r){const i=Cn(a.url);t.has(i)||t.set(i,{s:a,entries:[]}),t.get(i).entries.push(r)}for(const a of Io)for(const r of a.sources)e(r,a.id);for(const a of je)e({title:a.book,author:a.full,note:a.chapter,year:String(a.year),url:a.url},a.id);for(const a of Ve)e({...a,note:a.locator},"archive/"+a.id);for(const a of _o)e({author:a.author,year:a.year,title:a.title,url:a.url,note:a.publisher},"collection/"+a.id),a.alternate&&e({author:a.author,year:a.year,title:a.alternate.title,url:a.alternate.url,note:a.alternate.publisher},"collection/"+a.id);for(const[a,r]of Ro){const i=Ll(a);for(const[o]of r)e({...i,note:i.locator},"studies/"+o)}w("#main").innerHTML=Mo("Sources",`Browse ${t.size} linked sources, from original texts to empirical research and competing views.`)+`<div class="wrap page sources">
    ${zl("Search by author, title, or subject")}
    <div class="sources-list"></div>${Ku()}</div>`;const n=a=>{const r=So(a),i=[...t.values()].filter(({s:o,entries:l})=>{const c=at([o.author,o.title,o.note,o.year,...l].join(" "));return r.every(h=>c.includes(h))}).sort((o,l)=>{const c=h=>r.filter(m=>at(h.author+" "+h.title).includes(m)).length;return c(l.s)-c(o.s)||o.s.author.localeCompare(l.s.author)});w(".sources-list").innerHTML=i.map(({s:o,entries:l})=>`<div class="source-row">${J0(o)}
      <div>${Ti.filter(c=>l.includes(c.id)).map(c=>`<a class="read-link" href="${_a(c)}">${C(c.title)} ${x("ArrowRight",15)}</a>`).join("")}${Ve.filter(c=>l.includes("archive/"+c.id)).map(c=>`<a class="read-link" href="#archive/${c.id}">View evidence record ${x("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("collection/")).map(c=>`<a class="read-link" href="#${c}">Reading guide · ${C(Pl.get(c.slice(11)).title)} ${x("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("studies/")).map(c=>`<a class="read-link" href="#${c}">${C(Lo.get(c.slice(8))[1])} ${x("ArrowRight",15)}</a>`).join("")}</div></div>`).join("")||'<p class="empty">No sources found. Try an author’s surname.</p>'};Ol("",n),n("")}const Ph=`<label class="studio-filter">
  <span class="studio-sr" data-cs="Filtrovat podle názvu nebo identifikátoru">Filter by title or slug</span>
  <input id="editor-filter" type="search" autocomplete="off" aria-controls="editor-pick">
  <span class="studio-sr" id="editor-results" role="status"></span>
</label>`;function vi(){const t=w("#editor-filter").value.trim();return at(/\.md$/i.test(t)?t.split("/").pop().slice(0,-3):t)}const jh=()=>vi().split(" ").filter(Boolean);function Wh(t,e){const n=w("#editor-filter"),a=w("#editor-pick");n.placeholder=document.documentElement.lang==="cs"?"Název nebo ID…":"Title or slug…",n.oninput=t,n.onkeydown=r=>{if(r.isComposing||r.key!=="Enter"||!vi())return;r.preventDefault();const i=Array.from(a.options).filter(c=>c.value),o=vi(),l=i.find(c=>at(c.value)===o)??(i.length===1?i[0]:void 0);l?e(l.value):a.focus()}}function tn(t){const e=t.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`),n=/^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(e);if(e.length>32e3||!n||n.index!==0)throw new Error("Use a short YAML header between two --- lines.");const a=xl(n[1],{resolveKnownTags:!1,merge:!1}),r=a.errors[0]??a.warnings[0];if(r)throw new Error("Invalid header. "+r.message);const i=a.toJS({maxAliasCount:0});if(!i||!Object.hasOwn(i,"title"))throw new Error("Missing title.");for(const l of Object.keys(i))if(!["title","topic","note","aliases"].includes(l))throw new Error("Unsupported key "+l);if(i.topic!==void 0&&!kl.includes(i.topic))throw new Error("Unknown topic.");if(i.note!==void 0&&!Gn(i.note))throw new Error("Invalid question ID.");return{value:$l(i.title,e.slice(n[0].length),i.aliases),topic:i.topic,note:i.note}}function po(t,e,n){if(!Gn(t))throw new Error("Use lowercase letters, digits and hyphens for the ID.");const{topic:a,note:r}=e;if(!a||!r)throw new Error("Give the topic and note in the English file.");if(n.topic&&n.topic!==a||n.note&&n.note!==r)throw new Error("The Czech translation has a different topic or note.");return{id:t,topic:a,note:r,en:e.value,cs:n.value}}function Gh(t,e){const[n,a,...r]=t[e],i={title:n,...e==="en"?{topic:t.topic,note:t.note}:{},...r.length?{aliases:r}:{}};return`---
`+wl(i,{lineWidth:0})+`---

`+a+`
`}const Bn=new Map,Uh=t=>`---
title: 
`+(t==="en"?`topic: Economics
note: calculation
`:"")+`aliases: []
---

`;function mo(t,e){const n=an.get(t),a=r=>e&&(!e.only||e.only===r)?Gh(e,r):Uh(r);return{slug:t,en:a("en"),cs:a("cs"),base:{en:n?.en?.id,cs:n?.cs?.id}}}function Qh(t=""){br(),Gn(t)||(t="");const e=vs.find(I=>I.id===t),n=document.documentElement.lang==="cs";let a=n?"cs":"en",r=Bn.get(t)??mo(t,Ln.get(t));w("#main").innerHTML=`<div class="wrap page studio" id="wiki-studio">
    <div class="studio-head">
      <div><h1 data-cs="Editor definic">Definition studio</h1>
        <a href="#studio">${x("ArrowLeft",14)} <span data-cs="Články">Article studio</span></a>
      </div>
      <div><span data-nostr-status></span><small>${C(Sl)}</small></div>
    </div>
    <div class="studio-chooser">
      ${Ph}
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
  </div>`,$i();const i=w("#wiki-studio"),o=w("#editor-pick"),l=w("#wiki-id"),c=w("#wiki-markdown"),h=w("#wiki-file"),m=w("#wiki-read"),f=w("#studio-preview"),y=w("#editor-status"),b=w("#editor-publish"),$=w("#editor-delete");function A(I="",O="info"){y.dataset.state=O,y.textContent=I}function S(){w("#wiki-path").textContent="content/"+(a==="cs"?"cs/":"")+"definitions/"+(r.slug||"id")+".md",e&&(w("#wiki-github").href="https://github.com/AgoraPool/Praxeum/edit/main/content/"+(a==="cs"?"cs/":"")+"definitions/"+e.id+".md"),m.hidden=!Ln.has(r.slug),m.hidden||(m.href=ec(r.slug)),$.hidden=!an.get(t)?.[a];const I=an.get(t);$.textContent=I?.en&&I.en===I.cs?n?"Stáhnout obě verze z Nostru":"Withdraw both Nostr editions":n?"Stáhnout verzi z Nostru":"Withdraw Nostr edition",f.hidden=!0;let O=!1;try{const D=po(r.slug,tn(r.en),tn(r.cs));O=fr([D]).length===1}catch{}b.textContent=(n?"Podepsat a zveřejnit":"Sign and publish")+" · "+(O?"EN + CZ":a==="en"?"EN":"CZ")}function T(){const I=jh(),O=bs.filter(U=>{if(!I.length)return!0;const j=at([U.id,...U.en.slice(2),U.en[0],...U.cs.slice(2),U.cs[0]].join(" "));return I.every(be=>j.includes(be))}).sort((U,j)=>U[a][0].localeCompare(j[a][0],a)),D=(n?"Výsledky":"Results")+" · "+O.length,V=new Option(I.length?D:n?"Nová definice":"New definition","");V.disabled=I.length>0,o.replaceChildren(V,...O.map(U=>new Option(U[a][0]+" · "+U.id,U.id))),o.value=t,o.selectedIndex<0&&(o.selectedIndex=0),w("#editor-results").textContent=I.length?D:""}function N(){T(),l.value=r.slug,l.readOnly=!!t,c.lang=a,c.value=r[a];for(const I of["en","cs"])w("#wiki-"+I).setAttribute("aria-pressed",String(I===a));S()}function B(){r[a]=c.value,r.slug=l.value.trim(),Bn.set(t,r),A(),S()}function E(){if(!t&&Ln.has(r.slug))throw new Error("Choose the existing entry first.");const I=po(r.slug,tn(r.en),tn(r.cs));if(!$o.some(O=>O.id===I.note))throw new Error("Use an existing Brain question ID for note.");for(const O of[bs,vs]){const D=[...O.filter(V=>V.id!==I.id),I];tc(D),fr(D,0)}return I}async function z(I){const O=i.querySelectorAll("input,button,textarea,select");O.forEach(D=>D.disabled=!0),A();try{await I()}catch(D){A(D instanceof Error?D.message:"Operation failed.","error")}finally{O.forEach(D=>D.disabled=!1)}}function P(I){Bn.delete(t),r=mo(t,I),A(),N()}l.oninput=c.oninput=B,Wh(T,I=>location.hash="studio-wiki/"+I),o.onchange=()=>location.hash="studio-wiki"+(o.value?"/"+o.value:"");for(const I of["en","cs"])w("#wiki-"+I).onclick=()=>{a=I,A(),N()};w("#wiki-reset").onclick=()=>P(Ln.get(t)),w("#wiki-restore").onclick=()=>P(e),w("#wiki-import").onclick=()=>h.click(),h.onchange=()=>z(async()=>{const I=h.files?.[0];if(h.value="",!I)return;const O=I.name.replace(/\.md$/i,"");if(I.size>96e3||!Gn(O)||r.slug&&r.slug!==O)throw new Error("Choose the matching Markdown file.");const D=await I.text();tn(D),i.isConnected&&(l.value=O,c.value=D,B())}),w("#wiki-download").onclick=()=>z(()=>{if(!Gn(r.slug))throw new Error("Choose a lowercase definition ID.");const I=document.createElement("a");I.download=r.slug+".md",I.href=URL.createObjectURL(new Blob([c.value],{type:"text/markdown;charset=utf-8"})),I.click(),setTimeout(()=>URL.revokeObjectURL(I.href),1e3)}),w("#wiki-preview").onclick=()=>z(()=>{const[I,O,...D]=tn(c.value).value;f.innerHTML=`<article><h2>${C(I)}</h2><p>${C(O)}</p><small>${C(D.join(" · "))}</small></article>`,f.hidden=!1,f.scrollIntoView({block:"nearest"})}),b.onclick=()=>z(async()=>{const I=E(),O=fr([I]).find(U=>U.tags.some(([j,be])=>j==="lang"&&be===a)),D=an.get(t);for(const U of["en","cs"]){const j=D?.[U];if(j?.id!==r.base[U])throw new Error("Another revision arrived. Save your draft and load the current version.");if(j&&!j.tags.some(([be,ge])=>be==="d"&&ge===Al(I[U][0])))throw new Error("This title changes the NIP-54 address. Download your draft and withdraw the old edition before renaming it.")}A(n?"Čekám na podpis…":"Waiting for your signer…");const V=await Tl(O,r.base[a]);for(const[,U]of O.tags.filter(([j])=>j==="lang"))r.base[U]=V.id;if(Bn.delete(t),Bn.set(I.id,r),br(),!!i.isConnected){if(!t){location.hash="studio-wiki/"+I.id;return}N(),A(n?"Zveřejněno na Nostru.":"Published on Nostr.","success")}}),$.onclick=()=>z(async()=>{const I=an.get(t)?.[a];if(!I||r.base[a]!==I.id)throw new Error("Load the current version before withdrawing it.");confirm($.textContent+"?")&&(await Cl(I),br(),i.isConnected&&(P(Ln.get(t)),A(n?"Žádost o smazání odeslána.":"Deletion request sent.","success")))}),i.addEventListener("focusin",()=>{an.get(t)?.[a]?.id!==r.base[a]&&A("A newer edition is available. Save your draft and load the current version.","error")}),N()}const ta=x("ArrowRight",16),tl=t=>`<span aria-hidden="true" class="engraved-seal"><span class="seal-print">${ia(t.art)}</span></span>`;function Yh(t){const e=Ga(t);return e===t.cases.length?"Review debate":e?"Resume · "+e+" of "+t.cases.length+" explored":t.level+" · "+t.cases.length+" cases"}function Vh(t){const e=Si.filter(n=>n.cases.some(a=>a.note===t));return e.length?`<h3>Guided debate</h3><div class="node-links">${e.map(n=>`<a href="${xn(n,t)}">${C(n.title)} ${ta}</a>`).join("")}</div>`:""}function lr(){w("#main").innerHTML=`<div class="cortex wrap guide-index">
    <a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a>
    <h1>Guided debates</h1>
    <a class="up-link" href="#claims">${x("Scale",17)} Explore claims about socialism and the state</a>
    <p>Pick a case and decide what follows. Compare the reasoning behind each answer, then check it against the sources. Your choices stay in this browser.</p>
    <div class="guide-library">${Si.map(t=>`<a href="${Ea(t)}" class="guide-entry">
      ${tl(t)}<div><small>${Yh(t)}</small><h2>${C(t.title)}</h2><p>${C(t.summary)}</p></div>${ta}
    </a>`).join("")}</div></div>`}function Xh(t){const e=Ve.find(n=>n.id===t.source);return`<div class="case-tools">
      <a href="#note/${t.note}">${x("Brain",16)} Read the objection</a>
      ${t.model?`<a href="#simulator/${t.model}${t.scenario?"/"+t.scenario:""}">${x("ChartSpline",16)} Run simulator</a>`:""}
      ${t.proof?`<button data-theorem-id="${t.proof}">${x("ShieldCheck",16)} Lean proof</button>`:""}
      ${t.reading?`<a href="#read/${t.reading}">${x("BookOpen",16)} Further reading</a>`:""}
    </div>
    ${e?`<a class="case-source" href="#archive/${e.id}">${x("ScrollText",17)}<span>${C(e.title)} <small> · ${C(e.author)}, ${C(e.year)}</small></span>${x("ArrowUpRight",15)}</a>`:""}`}function nl(t,e){const n=Ga(t);return`<div class="outline-top">${tl(t)}<div><small>${t.level}</small><h2>${C(t.title)}</h2></div></div>
    <nav aria-label="Cases">${t.cases.map((a,r)=>`<a href="${xn(t,a.note)}" ${e===a.note?'aria-current="step"':""} class="${Ia(t,a)!==void 0?"seen":""}"><span>${Ia(t,a)!==void 0?x("Check",14):r+1}</span>${C(a.label)}</a>`).join("")}
    ${n===t.cases.length?`<a href="${xn(t,"recap")}" ${e==="recap"?'aria-current="step"':""}><span>${x("BookOpen",13)}</span>Takeaways</a>`:""}</nav>
    <div class="guide-progress"><progress value="${n}" max="${t.cases.length}" aria-label="Cases explored"></progress>${n} of ${t.cases.length} explored</div>`}function Kh(t){return`<article class="case-body recap">
    <div class="case-number">Takeaways</div>
    <h1>${C(t.title)}</h1>
    <p>${C(t.finding)}</p>
    <h2>What remains open?</h2>
    <p>${C(t.open)}</p>
    <h2>Review your choices</h2>
    ${t.cases.map(e=>`<a class="choice-review" href="${xn(t,e.note)}"><div><small>${C(e.label)}</small>${C(e.options[Ia(t,e)][0])}</div>${ta}</a>`).join("")}
    <div class="case-paging"><button id="restart-debate">${x("RotateCcw",15)} Start over</button><a class="guide-primary" href="#debates">More debates ${ta}</a></div>
  </article>`}function Zh(t,e,n){return`<article class="case-body">
    <div class="case-number">Case ${n+1} of ${t.cases.length} <b>·</b> ${C(e.label)}</div>
    <h1>${C(e.question)}</h1>
    <p>${C(e.situation)}</p>
    <div class="case-options" role="group" aria-label="Compare answers">${e.options.map(([a],r)=>`<button data-option="${r}" aria-pressed="false"><span>${"ABC"[r]}</span>${C(a)}</button>`).join("")}</div>
    <div class="case-feedback" aria-live="polite"></div>
    <details class="case-references"><summary>Check the argument</summary>${Xh(e)}</details>
    <div class="case-paging">
      <a href="${n?xn(t,t.cases[n-1].note):"#debates"}">${x("ArrowLeft",16)} ${n?"Previous":"All debates"}</a>
      <a class="guide-primary" id="next-case"></a>
    </div>
  </article>`}function cr(t,e){const n=Si.find(l=>l.id===t);if(!n)return lr();const a=Ga(n)===n.cases.length,r=e==="recap"&&a,i=n.cases.find(l=>l.note===e);if(!r&&!i){const l=Ea(n);return location.hash!==l&&history.replaceState(history.state,"",l),cr(n.id,l.split("/")[2])}const o=i?.note??"recap";if(w("#main").innerHTML=`<div class="cortex wrap guide">
    <div class="guide-head"><a href="#debates">${x("ArrowLeft",16)} Guided debates</a><button id="share-case">${x("Link",16)} Copy link</button></div>
    <div class="case-layout"><aside class="guide-outline">${nl(n,o)}</aside>
      ${i?Zh(n,i,n.cases.indexOf(i)):Kh(n)}
    </div></div>`,w("#share-case").onclick=async l=>{const c=l.currentTarget;try{await navigator.clipboard.writeText(location.href),c.textContent="Link copied"}catch{window.prompt("Copy this link",location.href)}},!i){w("#restart-debate").onclick=()=>{if(confirm("Clear your answers for this debate and start again?")){for(const l of n.cases)delete Ao[n.id+"/"+l.note];To(),location.hash=Ea(n)}};return}Jh(n,i)}function Jh(t,e){const n=t.cases.indexOf(e),a=Array.from(document.querySelectorAll("[data-option]")),r=()=>{const i=Ia(t,e),o=i!==void 0,l=w("#next-case"),c=n===t.cases.length-1,h=Ga(t)===t.cases.length;if(l.href=h||c?Ea(t):xn(t,t.cases[n+1].note),!o&&c&&(l.href="#debates"),l.innerHTML=(h?"Takeaways":o?c?"Finish earlier cases":"Next case":c?"Leave for later":"Skip for now")+ta,l.classList.toggle("quiet",!o),!o)return;a.forEach((f,y)=>f.setAttribute("aria-pressed",String(y===i)));const m=i===e.best;w(".case-feedback").innerHTML=`<div><h2>${m?"What follows":"Where the reasoning slips"}</h2><p>${C(e.options[i][1])}</p>
      ${m?"":`<h3>Better supported · ${"ABC"[e.best]}</h3><p>${C(e.options[e.best][0])} ${C(e.options[e.best][1])}</p>`}</div>`,w(".guide-outline").innerHTML=nl(t,e.note),w(".case-references").open=!0};a.forEach((i,o)=>i.onclick=()=>{Ao[t.id+"/"+e.note]=o,To(),r();const l=w(".case-feedback");l.getBoundingClientRect().bottom>innerHeight-30&&l.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}),r()}const al=jl.map(({id:t,title:e,original:n,locator:a,references:r})=>({id:t,title:e,original:n,locator:a,...r?{references:r}:{}}));al.filter(t=>t.id.startsWith("U"));al.filter(t=>t.id.startsWith("R"));function e1(t){return t.startsWith("U")&&Number(t.slice(1))>=195&&Number(t.slice(1))<=218}const vn=x("ArrowRight",16),rl={N:"New topic",P:"Previously partial",E:"Already covered"},Ta=[{key:"all",title:"Both books",rows:Ut},{key:"U",title:"Urza",rows:Ut.filter(t=>t.id.startsWith("U"))},{key:"R",title:"Rothbard",rows:Ut.filter(t=>t.id.startsWith("R"))},{key:"faq",title:"Urza’s FAQ",rows:Ut.filter(t=>e1(t.id))}],zr=t=>Ut.filter(e=>e.previous===t).length,ts=t=>t.id.startsWith("R")?"Rothbard":"Urza",sn=t=>"#books/"+t.id,t1=new Map(Ut.map(t=>[t.id,at([t.title,t.original,zo(t.id),ts(t),t.argument,t.examination,t.locator,ra(t.question).title,...Object.keys(t.references??{})].join(" "))]));function n1(t){const e=Ut.filter(n=>n.question===t);return e.length?`<details class="book-backlinks"><summary>${x("BookOpen",16)} Book references (${e.length}) ${x("ChevronDown",15)}</summary>
    <div class="node-links">${e.map(n=>`<a href="${sn(n)}"><span>${C(n.title)}<small>${ts(n)} · ${n.locator}</small></span>${vn}</a>`).join("")}</div>
    <a href="#books">Full book index ${vn}</a></details>`:""}function a1(t){const e=ra(t.question),n=Lo.get(t.id),a=Object.entries(t.references??{}),r=a.reduce((c,[,h])=>c+h.length,0),i=t.id.startsWith("R"),o=i?"https://mises.org/library/book/rothbard-z":"https://kniha.urza.cz/",l=Ve.filter(c=>c.notes.includes(e.id));return`<div class="folio-source">
    <span class="engraved-seal" aria-hidden="true"><span class="seal-print">${ia(i?"praxeology":"ancap")}</span></span>
    <div><a href="${o}" target="_blank" rel="noopener noreferrer">${zo(t.id)} ${x("ArrowUpRight",14)}</a>
    <small>${t.locator} · ${rl[t.previous]}</small></div>
    <button id="copy-section" title="Copy section link" aria-label="Copy section link">${x("Link",17)}</button></div>
    <h2 tabindex="-1">${C(t.title)}</h2>
    ${t.original?`<p class="folio-original" ${i?"":'lang="cs"'}>${C(t.original)}</p>`:""}
    <h3>The argument</h3><p>${C(t.argument)}</p>
    <h3>Critical reading</h3><p>${C(t.examination)}</p>
    ${n?`<a class="folio-study" href="#studies/${t.id}">${x("BookOpen",16)} <span>In depth · ${C(n[1])}</span> ${vn}</a>`:""}
    <a class="folio-question" href="#note/${e.id}"><span><small>Explore the objection · ${e.level}</small>${C(e.title)}</span>${vn}</a>
    ${a.length?`<details class="folio-references"><summary>Original works and pages (${r})</summary>
      <p>Page references follow the editions cited in the anthology. A repeated page can refer to different passages.</p>
      <dl>${a.map(([c,h])=>`<dt>${C(c)}</dt><dd>${h.map(C).join(" · ")}</dd>`).join("")}</dl></details>`:""}
    ${l.length?`<details class="folio-references"><summary>Evidence for the related question (${l.length})</summary>
      <div class="node-links">${l.map(c=>`<a href="#archive/${c.id}">${C(c.title)} ${vn}</a>`).join("")}</div></details>`:""}`}function ns(t){const e=t&&ms.get(t);let n=Ta.find(f=>f.key===(t==="faq"?"faq":"all")),a=e||n.rows[0];w("#main").innerHTML=`<div class="wrap cortex book-index">
    <a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a>
    <div class="folio-heading"><h1>The book <em>index</em></h1>
      <p>Follow a passage from Urza or Rothbard to its argument, the strongest objection and the evidence behind the reply.</p></div>
    <div class="folio-tools">
      <div class="folio-tabs" role="group" aria-label="Browse by book">
        ${Ta.map(f=>`<button data-book="${f.key}">${f.title} <small>${f.rows.length}</small></button>`).join("")}
      </div>
      <details class="folio-method"><summary>How we assessed coverage</summary>
        <p>Compared with version 6 of the Brain, ${zr("N")} sections introduced new topics, ${zr("P")} had partial answers and ${zr("E")} already had substantial answers. The labels describe earlier coverage. Evidence quality is a separate question.</p>
        <p>We use the printed pages of Urza’s 2018 Czech edition, including the 23 questions in his FAQ. We index all 282 alphabetical entries in <i>Rothbard A to Z</i>, David Gordon’s preface and Edward W. Fuller’s introduction. The anthology’s copyright is 2018. The Mises Institute lists it online in 2019.</p>
        <p>The <a href="#studies">argument studies</a> revisit every partial and new topic in depth. Each unit gets a brief paraphrase and our critical reading. Repeated arguments share a question. Individual quotations, endnotes and acknowledgments are outside this count.</p>
      </details>
    </div>
    <div class="folio-layout"><section class="folio-nav" aria-label="Find a section">
      <label class="folio-search">${x("Search",18)}<input id="query" type="search" autocomplete="off" placeholder="Search sections…" aria-label="Search book entries"></label>
      <div class="folio-sort"><span id="folio-count" role="status"></span>
        <div class="brain-picker"><select id="book-status" aria-label="Previous coverage">
          <option value="">All coverage</option>${Object.entries(rl).map(([f,y])=>`<option value="${f}">${y}</option>`).join("")}
        </select>${x("ChevronDown",15)}</div>
      </div>
      <nav id="folio-list" aria-label="Sections"></nav></section>
      <article id="folio-body" aria-label="Book section"></article>
    </div>
  </div>`;const r=w("#query"),i=w("#book-status"),o=w("#folio-list"),l=w("#folio-body"),c=document.querySelectorAll("[data-book]");function h(f,y=!1){a=f,l.innerHTML=a1(f),l.dataset.section=f.id,o.querySelector("[aria-current]")?.removeAttribute("aria-current");const b=o.querySelector('[href="'+sn(f)+'"]');b.setAttribute("aria-current","page");const $=b.getBoundingClientRect().top-o.getBoundingClientRect().top;($<0||$+b.offsetHeight>o.clientHeight)&&(o.scrollTop+=$-(o.clientHeight<180?0:o.clientHeight/3)),y&&(history.pushState(null,"",sn(f)),l.querySelector("h2").focus({preventScroll:!0}),window.matchMedia("(max-width: 760px)").matches&&l.scrollIntoView({block:"start"}));const A=w("#copy-section");A.onclick=async()=>{const S=new URL(sn(f),location.href).href;try{await navigator.clipboard.writeText(S),A.innerHTML=x("Check",17)+" Copied"}catch{window.prompt("Copy section link",S)}}}function m(f=!0){const y=at(r.value).split(" ").filter(Boolean),b=n.rows.filter($=>(!i.value||$.previous===i.value)&&y.every(A=>t1.get($.id).includes(A)||at(Yn($.title)).includes(A)));for(const $ of c)$.setAttribute("aria-pressed",String($.dataset.book===n.key));if(w("#folio-count").textContent=b.length+" "+(b.length===1?"section":"sections"),o.innerHTML=b.map($=>`<a href="${sn($)}"><span>${C($.title)}<small>${ts($)} · ${$.locator}</small></span>${vn}</a>`).join(""),!b.length){l.removeAttribute("data-section"),l.innerHTML='<h2>No matching sections</h2><p>Try a shorter phrase or search both books.</p><button id="clear-books">Clear filters</button>',w("#clear-books").onclick=()=>{r.value=i.value="",n=Ta[0],m(),r.focus()};return}h(b.includes(a)?a:b[0]),f&&history.replaceState(history.state,"",sn(a))}r.oninput=i.onchange=()=>m(),c.forEach((f,y)=>{f.onclick=()=>{n=Ta[y],m()}}),o.onclick=f=>{const y=f.target.closest("a");if(!y||f.metaKey||f.ctrlKey||f.shiftKey||f.altKey||f.button!==0)return;f.preventDefault();const b=ms.get(y.hash.slice(7));h(b,!0)},m(!1)}const r1=["Logical","Empirical","Ethical","Institutional"],Yt=x("ArrowRight",16),il=t=>Oo.find(e=>e.id===t.readings[0]),i1=t=>t.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g,"$1"),s1={Logical:"Does the conclusion follow from the premises?",Institutional:"Who can enforce the rule, and at what cost?",Empirical:"What does the evidence tell us?",Ethical:"Which rights and duties should we recognize?"};let jn=-1,bn="",gn="",pt=null;const o1={warlords:"wouldn’t warlords just take over private armies mafia feudalism","protection-cartel":"state government comes back private monopoly on violence","rich-clients":"wealthy buy judges biased bribery courts favor rich people",nonmembers:"poor people afford justice lawyer",falsifiability:"austrian economics unscientific unfalsifiable pseudoscience",rationality:"humans aren’t rational irrational",recession:"bad investments cause recessions keynesian depression business cycle",expectations:"entrepreneurs fooled again predict anticipate boom bust",exclusion:"land stolen homestead first appropriation","work-or-starve":"forced labor wage slavery coercion",neglect:"starve children babies rothbard parental duties","child-rescue":"protect kids abuse rescue",predation:"big companies corporations crush competition monopolies",cartels:"price fixing collusion monopolies",charity:"who takes care poor disabled welfare state",insurance:"preexisting conditions sick medical treatment uninsured"};function l1(t){if(bn&&t.kind!==bn)return!1;if(!gn.trim())return!0;const e=il(t).sources,n=at([t.prompt,Yn(t.prompt),Yn(t.title),t.id,o1[t.id],t.title,t.topic,t.level,...t.tags,t.claim,t.objection,t.reply,t.limit,t.test,...t.sourceNumbers.map(r=>e[r-1].author+" "+e[r-1].title)].join(" ")),a=So(gn).filter(r=>r.length>1);return a.length?a.filter(r=>n.includes(r)).length>=Math.ceil(a.length*.7):n.includes(at(gn))}function c1(){const t=Co.map(i=>i.items.filter(l1)),e=jn===-1?Array.from({length:Math.max(...t.map(i=>i.length))},(i,o)=>t.flatMap(l=>l.slice(o,o+1))).flat():t[jn];document.querySelectorAll("[data-collection]").forEach((i,o)=>{i.setAttribute("aria-pressed",String(o===jn+1)),i.querySelector("small").textContent=String(o===0?t.flat().length:t[o-1].length)}),w("#critique-count").textContent=e.length+(e.length===1?" question":" questions");const n=pt===""?"":e.find(i=>i.id===pt)?.id??e[0]?.id;w("#critique-rows").innerHTML=e.map(i=>`<details class="quick-critique" data-critique="${i.id}" ${i.id===n?"open":""}>
    <summary><span><small>${i.level} · ${i.kind}${i.proof?" · Lean 4":""}</small>${C(i.prompt)}</span>${x("Plus",19)}${x("Minus",19)}</summary>
    <div><p>${C(i1(i.claim))}</p>
    <div class="critique-links"><a href="#note/${i.id}">Examine the argument ${Yt}</a><a href="#read/${i.readings[0]}">${x("BookOpen",16)} Full reading</a></div></div>
    </details>`).join("")||'<p class="critique-empty">No questions match these filters. <button id="reset-critiques">Show all critiques</button></p>';const a=document.querySelectorAll(".quick-critique");a.forEach(i=>{i.ontoggle=()=>{if(i.open){pt=i.dataset.critique;for(const l of a)l!==i&&(l.open=!1);i.getBoundingClientRect().top<0&&i.querySelector("summary")===document.activeElement&&i.scrollIntoView({block:"nearest"})}else pt===i.dataset.critique&&(pt="")}});const r=document.getElementById("reset-critiques");r&&(r.onclick=()=>{gn=bn="",jn=-1,pt=null,dr(),w("#query").focus()})}function dr(){w("#main").innerHTML=`<div class="wrap cortex critique-index">
    <a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a>
    <h1>Common <em>critiques</em></h1>
    <a class="up-link" href="#claims">${x("Scale",17)} Explore claims about socialism and the state</a>
    <p>Choose a question for a short answer. Open the argument to examine its assumptions, strongest objection and sources.</p>
    <div class="critique-layout">
    <aside><div class="critique-topics" role="group" aria-label="Filter by subject">
      <button data-collection="-1"><span class="collection-all">${x("LayoutGrid",19)}</span> All subjects <small></small></button>
      ${Co.map((a,r)=>`<button data-collection="${r}"><span class="engraved-seal" aria-hidden="true"><span class="seal-print">${ia(a.art)}</span></span>${C(a.title)} <small></small></button>`).join("")}
    </div>
    <a class="book-browse" href="#studies">${x("LibraryBig",16)} Argument studies ${Yt}</a>
    <a class="book-browse" href="#books">${x("BookOpen",16)} Browse both books ${Yt}</a>
    <details class="critique-method"><summary>How we use sources</summary><p>We paraphrase public debates and questions raised by Urza and Rothbard. Forum posts identify objections. The linked readings distinguish those objections from evidence, moral premises and model results.</p>
    <p>Book references use the printed pages of Urza’s 2018 Czech edition and named entries in <i>Rothbard A to Z</i>, compiled by Edward W. Fuller and edited by David Gordon. The EPUB carries a 2018 copyright. The Mises Institute lists it online in 2019.</p>
    <a href="#sources">Browse the bibliography ${Yt}</a></details></aside>
    <section aria-label="Critiques">
    <div class="critique-controls">
    <label>${x("Search",18)}<input type="search" autocomplete="off" aria-label="Search critiques" placeholder="Search critiques…" id="query"></label>
    <div class="brain-picker"><select id="critique-kind" aria-label="Type of dispute"><option value="">All disputes</option>${r1.map(a=>`<option value="${a}">${a}</option>`).join("")}</select>${x("ChevronDown",15)}</div>
    </div>
    <div class="critique-results"><span id="critique-count" role="status"></span><span id="kind-hint"></span></div>
    <div id="critique-rows"></div>
    </section>
    </div>
    </div>`;const t=w("#query"),e=w("#critique-kind");t.value=gn,e.value=bn;const n=()=>{w("#kind-hint").textContent=s1[bn]??"",c1()};t.oninput=()=>{gn=t.value,pt=null,n()},e.onchange=()=>{bn=e.value,pt=null,n()},document.querySelectorAll("[data-collection]").forEach(a=>{a.onclick=()=>{jn=Number(a.dataset.collection),pt=null,n()}}),n()}const d1=t=>`<a class="critique-origin" href="#critiques">${x("MessageSquare",15)} Common critiques · ${t.kind} ${x("ArrowUpRight",15)}</a>`;function u1(t){const e=il(t);return`<h3>Check the sources</h3><div class="critique-sources">${t.sourceNumbers.map(n=>{const a=e.sources[n-1];return`<details><summary>${C(a.title)} ${x("ChevronDown",15)}</summary><div>${C(a.author)} · ${C(a.year)}</div><p>${C(a.note)}</p><a href="${C(a.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">Open source ${x("ExternalLink",14)}</a></details>`}).join("")}</div>`}const fo={"fire-service":{title:"What if more households cannot pay?",context:"900 subscribers pay $100 each. That covers $90,000 for standby crews. A donor adds $20,000. Each unpaid call costs another $1,000. Other calls pay their own running costs.",label:"Unpaid calls this year",start:17,names:["Costs","Available funds"],results:["The crew has funds left for more calls.","The last call uses up the reserve.","The promise to dispatch has a funding gap."]},"welfare-comparisons":{title:"Can the sum change its verdict?",context:"Anna rates A at 2 and B at 0. Ben rates A at 0 and B at 1. Multiply both of Ben’s numbers by the same positive factor. Nobody changes their preference.",label:"Scale for Ben’s ratings",start:0,names:["Sum for A","Sum for B"],results:["Adding the ratings now favors B. Only Ben’s unit has changed.","Adding the ratings gives a tie. Both people still have a strict preference.","Adding the ratings favors A."]},predation:{title:"How long before rivals return?",context:"A ferry line sacrifices $120 in profit to run a rival out. It earns an extra $30 a quarter until another boat arrives. Assume no interest or gains on other routes.",label:"Quarters without a rival",start:2,names:["Extra profit","Initial sacrifice"],results:["The price war leaves a loss.","The firm just recovers its loss.","The price war pays in this example."]},cartels:{title:"Would you cut the price?",context:"Keep earning $6 each round or take $10 today and earn $2 each round after rivals retaliate. Compare discounted averages with immediate detection and permanent retaliation.",label:"Weight on next round",start:65,names:["Keep agreement","Undercut once"],results:["Undercutting pays more.","Both choices pay the same.","Keeping the agreement pays more."]},charity:{title:"What replaces the missing $100?",context:"A town withdraws $100 in relief. Count only new cash after subtracting gifts diverted from other recipients. Existing donations stay in both budgets.",label:"Additional gifts",start:35,names:["New gifts","Relief withdrawn"],results:["The cash budget shrinks.","The fund replaces the full amount.","The cash budget grows."]},insurance:{title:"Will the premiums cover expected claims?",context:"All 100 members expecting $900 in claims stay. Up to 100 members expecting $100 each renew. Everyone pays $600 a year. Ignore overhead and reserves.",label:"Lower-risk members renewing",start:45,names:["Annual premiums","Expected claims"],results:["Expected claims exceed revenue.","The pool just breaks even in expectation.","Revenue exceeds expected claims."]}};function sl(t){if(!Object.hasOwn(fo,t.id))return;const e=t.id;return{...fo[e],rows:Xe.examples[e]}}function h1(t){const e=sl(t);return`<section class="critique-test"><h2>Test the argument</h2><p>${C(t.test)}</p>
  ${e?`<div class="critique-example"><div class="model-eyebrow">${x("ChartSpline",16)} Worked example</div><h2>${e.title}</h2><p>${e.context}</p>
    <label for="example-input">${e.label} <output for="example-input"></output></label>
    <input type="range" min="0" max="${e.rows.length-1}" step="1" value="${e.start}" id="example-input">
    ${e.names.map(n=>`<div class="amount-row"><span>${n}</span><b></b><div><i></i></div></div>`).join("")}
    <div id="example-result" role="status"></div>
    <button class="example-proof" data-theorem-id="${t.proof}">${x("ShieldCheck",16)} Inspect the Lean calculation ${Yt}</button>
    ${t.id==="welfare-comparisons"?`<button class="example-proof ordinal-proof" data-theorem-id="Debate.ordinal_conflict">${x("ShieldCheck",16)} Why the rankings alone cannot decide ${Yt}</button>`:""}</div>`:""}
    <a class="critique-reading" href="#read/${t.readings[0]}">${x("BookOpen",17)} Read the full analysis ${Yt}</a></section>`}function p1(t){const e=sl(t);if(!e)return;const n=w("#example-input"),a=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:t.id==="cartels"?2:0}),r=Math.max(...e.rows.flat()),i=()=>{const o=Number(n.value);n.style.setProperty("--pos",100*o/(e.rows.length-1)+"%");const l=e.rows[o],c=t.id==="welfare-comparisons"?o+1+"×":t.id==="cartels"?o+"%":t.id==="charity"?a.format(o):String(o);w(".critique-example output").textContent=c,n.setAttribute("aria-valuetext",c),document.querySelectorAll(".amount-row").forEach((h,m)=>{h.querySelector("b").textContent=t.id==="welfare-comparisons"?String(l[m]):a.format(t.id==="cartels"?l[m]/100:l[m]),h.querySelector("i").style.width=100*l[m]/r+"%"}),w("#example-result").textContent=e.results[1+Math.sign(l[0]-l[1])]};n.oninput=i,i()}const vo=t=>Ti.find(e=>e.id===t),Vt=x("ArrowRight",17),m1=t=>`<a href="#note/${t.id}">${C(t.title)} ${Vt}</a>`,ol=t=>`<a class="node-tag" href="#tag/${encodeURIComponent(t)}">#${C(t)}</a>`,Wn=(t,e)=>e.article?C(t):C(t).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g,'<a href="#note/$1">$2</a>'),f1={Economics:"ChartSpline",Law:"Landmark",Philosophy:"Brain",Ethics:"Scale"};function v1(t){return t.map(e=>`<a href="#note/${e.id}" class="question"><span class="subject" title="${e.topic}">${x(f1[e.topic],19)}</span><strong>${C(e.title)}</strong><small>${e.level}</small>${Vt}</a>`).join("")}function ll(t){const e=xi.filter(n=>n.topic===t||n.tags.some(a=>a.toLowerCase()===t.toLowerCase()));w("#main").innerHTML=`<div class="wrap cortex tag-index">
    <a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a><h1>#${C(t)}</h1>
    <div>${e.length?v1(e):"No matching tag."}</div>
    <h2>Related tags</h2><div class="node-tags">${[...new Set(e.flatMap(n=>[n.topic,...n.tags]))].filter(n=>n!==t).map(ol).join("")}</div></div>`}function b1(t){return`<div class="brain-crumb"><a href="#brain">${x("Brain",16)} Brain</a><span>/</span><a href="#tag/${t.topic}">${t.topic}</a><span>/</span>${t.level}
    <div><button id="node-share" title="Copy link" aria-label="Copy link">${x("Link",17)}</button>${wt("note/"+t.id)}</div></div>`}function g1(){w("#node-share").onclick=async()=>{try{await navigator.clipboard.writeText(location.href),w("#node-share").innerHTML=x("Check",17)+" Copied"}catch{window.prompt("Copy this link",location.href)}}}function y1(t){return t.next.map(([e,n])=>`<a href="#note/${e}">${C(n)} ${Vt}</a>`).join("")}function cl(){w("#main").innerHTML=`<div class="wrap cortex tag-index question-unavailable"><a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a><h1>Question unavailable</h1><p>The linked article may have been withdrawn or may still be loading. If the question arrives from Nostr, it will appear here.</p><span data-nostr-status></span></div>`}function as(t){const e=t.article?ki(t.title+" "+t.claim):"",n=Nl.get(t.id),a=Ve.filter(h=>h.notes.includes(t.id)),r=No(t),i=[...new Set([...t.readings,...Io.filter(h=>h.notes?.includes(t.id)).map(h=>h.id)])],o=t.simulator&&vo(t.simulator),l=t.article&&Ai(t.article)?.event.pubkey,c=l?"Signed on Nostr · "+hn(l).slice(0,12)+"…"+hn(l).slice(-5):"Library article";w("#main").innerHTML=`<div class="cortex wrap node-page">
    ${b1(t)}
    <div class="node-columns">
    <article>
      ${t.article?`<a class="node-origin" href="#read/${t.article}">${x(l?"ShieldCheck":"BookOpen",15)} ${c} · Read article ${Vt}</a>`:""}
      ${n?d1(n):""}
      <h1 ${e}>${C(t.title)}</h1>
      <div class="node-tags">${t.tags.map(ol).join("")}</div>
      <p class="first-claim" ${e}>${Wn(t.claim,t)}</p>
      <section class="node-objection"><h2>Objection</h2><p ${e}>${Wn(t.objection,t)}</p></section>
      <section><h2>The reply</h2><p ${e}>${Wn(t.reply,t)}</p></section>
      <section><h2>Where it stops</h2><p ${e}>${Wn(t.limit,t)}</p></section>
      ${n?h1(n):""}
      <div class="node-actions">
        ${t.article?"":`<a href="#read/question-${t.id}">${x("BookOpen",16)} Read as article</a>`}
        ${o?`<a class="run" href="${_a(o)}">${x("ChartSpline",17)} Run the simulator</a>`:""}
        ${t.proof&&!t.proof.startsWith("Debate.")?`<button data-theorem-id="${t.proof}">${x("ShieldCheck",17)} View Lean proof</button>`:""}
        <a href="#map/${t.id}">${x("Network",16)} Map connections</a>
      </div>
    </article>
    <aside><h2>Still disagree?</h2><div class="node-links follow">${y1(t)}</div>
      ${a.length?`<h3>Evidence</h3><div class="node-links">${a.map(h=>`<a href="#archive/${h.id}">${C(h.title)} ${Vt}</a>`).join("")}</div>`:""}
      ${Wl(t.id)}
      ${Gl(t.id)}
      ${n1(t.id)}
      ${Vh(t.id)}
      ${n?u1(n):""}
      <h3>Go deeper</h3><div class="node-links">${i.map(vo).filter(Boolean).map(h=>`<a href="${_a(h)}">${C(h.title)} ${Vt}</a>`).join("")}</div>
    </aside>
    </div>
    ${r.length?`<section class="backlinks"><h2>Backlinks <span>${r.length}</span></h2><div class="node-links">${r.map(m1).join("")}</div></section>`:""}
  </div>`,g1(),n&&p1(n)}function rs(t){const e=t.article?ki(t.title+" "+t.claim):"",n=No(t),a=Ml(t),r=(l,c)=>`<div class="map-side"><h3>${c}</h3>
    ${l.map(h=>`<a class="map-link" href="#map/${h.id}">${C(h.title)}</a>`).join("")||"<p>No incoming links yet.</p>"}
  </div>`;w("#main").innerHTML=`<div class="wrap cortex map-page">
    <a class="up-link" href="#brain/questions">${x("ArrowLeft",15)} All questions</a>
    <div class="brain-heading"><h1>Argument map</h1><button id="map-find">${x("Search",16)} Find a question</button></div>
    <p>Select any connected question to trace its links. Open the center note to examine the objection and reply.</p>
    <section class="map-view"><svg aria-hidden="true" id="wires"></svg>${r(n,"Backlinks")}
      <article id="map-center"><span>${t.topic} · ${t.level}</span><h2 ${e}>${C(t.title)}</h2><p ${e}>${Wn(t.claim,t)}</p>
      <a class="open-node" href="#note/${t.id}">Open note ${Vt}</a></article>
      ${r(a,"Leads to")}</section>
  </div>`,w("#map-find").onclick=()=>El(!0);const i=w("#wires"),o=()=>{const l=i.getBoundingClientRect(),c=w("#map-center").getBoundingClientRect(),h=c.top+c.height/2-l.top;i.innerHTML=[...document.querySelectorAll(".map-link")].map(m=>{const f=m.getBoundingClientRect(),y=f.left<c.left,b=(y?f.right:f.left)-l.left,$=f.top+f.height/2-l.top,A=(y?c.left:c.right)-l.left,S=(b+A)/2;return`<path d="M${b} ${$} C${S} ${$} ${S} ${h} ${A} ${h}" fill="none" stroke="#88713b"/><circle cx="${b}" cy="${$}" r="3" fill="#ffc51d"/>`}).join("")};bi=new ResizeObserver(o),bi.observe(w(".map-view"))}let bi;function is(){bi?.disconnect()}function w1(t){const e=Mi[t];return`<section class="full-study">
  <h3><span>Full study</span> · <span>${Po[e.fit]}</span></h3>
  <h4>${C(e.heading[0])}</h4>
  <p>${C(e.verdict[0])}</p>
  <details>
    <summary>Check the comparison ${x("ChevronDown",15)}</summary>
    <p>${C(e.gap[0])}</p>
    <h3>What the study measured</h3><p>${C(e.finding[0])}</p>
    <h3>What remains open</h3><p>${C(e.limit[0])}</p>
    <a class="review-index" href="#read/${t}/evidence">Read this passage in context ${x("ArrowRight",16)}</a>
  </details>
  <footer>
    <a target="_blank" rel="noopener noreferrer" href="${C(e.url)}" translate="no" lang="${e.lang}">${C(e.title)} ${x("ExternalLink",14)}</a>
    <small translate="no">${C(e.author)} · ${e.year} · ${C(e.journal)}</small>
    <small><span>${Zl[e.version]}</span> · <span translate="no">${e.lang.toUpperCase()} · <a target="_blank" rel="noopener noreferrer" href="https://doi.org/${C(e.doi)}">DOI ${C(e.doi)}</a></span></small>
    <small>${C(e.locator[0])}</small>
  </footer>
  </section>`}function bo(t,e,n){return`<div><strong>${t}</strong>${e.map((a,r)=>`<span class="${n===r?"rated":""}"><b>${r}</b> ${a}</span>`).join("")}</div>`}function x1(t,e){const n=Xn.get(t.id),a=Ho(n);return`<h2 tabindex="-1">${C(n.title)}</h2>
 <h3>The objection</h3><p>${C(n.objection)}</p>
 <h3>${n.gap||n.evidence?"What the earlier reading missed":"What the earlier reading covered"}</h3>
 <p>${C(n.diagnosis)}</p>
 <h3>Revised answer</h3><p class="review-reply">${C(n.reply)}</p>
 <a class="review-index" href="#read/${t.id}/review">Jump to the new section ${x("ArrowRight",16)}</a>
 ${w1(t.id)}
 <div class="claim-question"><h3>What would help decide?</h3><p>${C(n.test)}</p></div>
 <nav class="claim-links">
 <a href="#read/debate-${t.id}">${x("BookOpen",16)} Read as article</a>
 <a class="claim-primary" href="#read/${t.id}">Read the full argument ${x("ArrowRight",16)}</a>
 <a href="#claims/${t.id}">${x("ArrowLeft",16)} ${C(t.title)}</a>
 </nav>
 <details class="claim-source">
 <summary>${x("BookOpen",17)}<span>Compare two studies</span>${x("ChevronDown",16)}</summary>
 ${a.map(r=>e(r,!0)).join("")}
 </details>
 <details class="claim-source review-method">
 <summary>${x("LayoutGrid",17)}<span>How we chose the cases</span><small translate="no">${n.gap} + ${n.evidence}</small>${x("ChevronDown",16)}</summary>
 <p>${fs[0]}</p>
 <section>${bo("Impact on the argument",Xl,n.gap)}${bo("Gap in the evidence",Kl,n.evidence)}</section>
 ${fs.slice(1).map(r=>`<p>${C(r)}</p>`).join("")}
 </details>`}const yn=x("ArrowRight",16),go=t=>String(t).padStart(2,"0"),wn=(t,e)=>(e?"#claims/"+e.id+"/":"#claims/")+t.id,k1=matchMedia("(max-width: 760px)");let dt="",Ht="",Pt="",jt,yo;const wo=["All claims",Un,Ra,...nn.filter(t=>t!==Ra&&t!==Un)],xo=[{id:"costs",label:"All"},...Bo];function Or(t,e){return`<div class="claim-study">
      <strong>${C(t.title)}</strong>
      ${e&&/abstract/i.test(t.locator)?`<span class="abstract-note">${Do.has(t.url)?"Abstract cited earlier, full text checked here":"Abstract cited earlier"}</span>`:""}
      <a target="_blank" rel="noopener noreferrer" href="${C(t.url).replaceAll('"',"&quot;")}" translate="no">${C(t.author)} · ${C(t.year)} ${x("ExternalLink",14)}</a>
      <small>${C(t.locator)}</small>
      <p>${C(t.finding)}</p><p>${C(t.limit)}</p>
      ${e?`<a href="#archive/${t.id}">${x("Landmark",16)} Check the evidence ${yn}</a>`:`<a href="#note/${t.notes[0]}">${x("Brain",15)} Related question ${yn}</a>`}
    </div>`}function $1(t,e,n){const a=Oo.find(m=>m.id===t.id),r=Ve.find(m=>m.id===t.record),{comparison:i}=t,o=i&&Ve.find(m=>m.id===i.record),l=e.indexOf(t),c=m=>{const f=e[(l+m+e.length)%e.length];return`<a href="${wn(f,n)}" aria-label="${m<0?"Previous claim":"Next claim"}">${m<0?x("ArrowLeft",17):yn}</a>`},h=`<div class="claim-tools">
    <span class="claim-subject">${C(t.subject)}</span>
    <div>${e.length>1?c(-1)+'<small translate="no">'+go(l+1)+" / "+go(e.length)+"</small>"+c(1):""}
    <button id="copy-claim" aria-label="Copy case link" title="Copy case link">${x("Link",17)}</button></div>
  </div>`;return n?h+x1(t,Or):h+`<h2 tabindex="-1">${C(t.title)}</h2>
  <h3>The strongest case</h3>
  <p>${C(t.defense)}</p>
  <h3>${o?"What the evidence shows":"Where it falls short"}</h3>
  <p>${C(t.reply??a.answer)}</p>
  <div class="claim-question"><h3>A question to press</h3><p>${C(t.question)}</p></div>
  <a class="claim-objection" href="${wn(t,Fr[0])}"><small>New evidence</small><span>${C(Xn.get(t.id).title)}</span>${yn}</a>
  <nav class="claim-links">
    <a class="claim-primary" href="#read/${t.id}">Read the full argument ${yn}</a>
    ${o?`<a href="#note/${r.notes[0]}">${x("Brain",15)} Related question</a>`:`<a href="#archive/${r.id}">${x("Landmark",16)} Check the evidence</a>`}
  </nav>
  <details class="claim-source">
    <summary>${x("BookOpen",17)}<span>${o?"Compare two studies":"Source and limitations"}</span>${x("ChevronDown",16)}</summary>
    ${t.comparison?`<p class="claim-compare">${C(t.comparison.guide)}</p>`:""}
    ${Or(r,!!o)}
    ${o?Or(o,!0):""}
  </details>`}function S1(t,e){const n=w("#copy-claim");n.onclick=async()=>{const a=new URL(location.href);a.hash=wn(t,e);try{await navigator.clipboard.writeText(a.href),n.innerHTML=x("Check",17),n.setAttribute("aria-label","Case link copied"),window.setTimeout(()=>{n.innerHTML=x("Link",17),n.setAttribute("aria-label","Copy case link")},1600)}catch{window.prompt(n.title,a.href)}}}function ss(t,e){const n=Fr.find(T=>T.id===t),a=T=>Xn.get(T.id);function r(){const T=Ul(dt,Pt,jt);return n?T.filter(N=>n.includes(a(N))&&(!Ht||(Ht==="abstract"?Ho(a(N)).some(B=>/abstract/i.test(B.locator)):Mi[N.id].fit===Ht))).sort((N,B)=>vr(a(B))-vr(a(N))):T}let i=qo.get(n?e:t);(n!==yo||!i||!r().includes(i))&&(jt=Bo.find(T=>T.id===t)?.id,dt=t==="history"?Ra:t==="costs"||jt?Un:"",Pt=Ht=""),yo=n,w("#main").innerHTML=`<div class="cortex wrap claim-guide">
  <div class="claim-mast">
    <div><a class="up-link" href="${n?"#claims":"#brain/questions"}">${x("ArrowLeft",15)} ${n?"Debate guide":"All questions"}</a>
      <h1>${n?"Counterarguments":"Socialism &amp; the state"}</h1>
      <p>${n?Jl:"Claims are paraphrases. Follow each argument to the original sources."}</p>
      ${n?"":`<a class="review-index" href="#claims/review">Counterarguments ${yn}</a>`}
    </div>
    <div class="claim-art" aria-hidden="true">${ia("courts")}</div>
  </div>
  <div class="claim-groups" role="group" aria-label="Debate claims">
    ${wo.map(T=>`<button data-group="${nn.indexOf(T)}">${C(T)}</button>`).join("")}
    <select aria-label="Debate claims">${wo.map(T=>`<option value="${nn.indexOf(T)}">${C(T)}</option>`).join("")}</select>
  </div>
  <div class="claim-columns">
   <aside>
    ${n?`<nav class="review-tabs" aria-label="Counterarguments">${Fr.map(T=>`<a href="#claims/${T.id}" ${n===T?'aria-current="page"':""}><span>${T.label}</span><b translate="no">${Array.from(Xn.values()).filter(T.includes).length}</b></a>`).join("")}</nav>`:""}
    <nav class="claim-topics" aria-label="Who pays?" hidden>
      ${xo.map(T=>`<a href="#claims/${T.id}">${C(T.label)}</a>`).join("")}
    </nav>
    ${n?`<select id="study-fit" aria-label="Relevance to the objection">
      <option value="">All study types</option>
      ${Object.entries(Po).map(([T,N])=>`<option value="${T}">${N}</option>`).join("")}
      <option value="abstract">Abstract cited earlier</option>
    </select>`:""}
    <div class="claim-search">
     ${x("Search",18)}
     <input id="query" type="search" aria-label="Find a claim" placeholder="Search claims or names…" autocomplete="off">
     <button id="browse-claims" aria-controls="claim-list" aria-expanded="false" aria-label="Browse claims">${x("LayoutGrid",19)}</button>
    </div>
    <nav id="claim-list" aria-label="Debate claims"></nav>
   </aside>
   <article id="claim-detail" aria-live="polite"></article>
  </div>
 </div>`;const o=w("#query");o.value=Pt;const l=w("#claim-list"),c=w("#claim-detail"),h=w("#browse-claims"),m=document.querySelectorAll(".claim-groups button"),f=w(".claim-groups select"),y=w(".claim-topics"),b=document.querySelector("#study-fit");b&&(b.onchange=()=>{Ht=b.value,$(!0),A(!0)});const $=T=>{h.setAttribute("aria-expanded",String(T)),l.classList.toggle("expanded",T)};function A(T=!1){b&&(b.value=Ht),f.value=String(nn.indexOf(dt)),m.forEach(E=>E.setAttribute("aria-pressed",String((nn[Number(E.dataset.group)]??"")===dt))),y.hidden=!!n||dt!==Un,y.querySelectorAll("a").forEach((E,z)=>E.setAttribute("aria-current",xo[z].id===(jt??"costs")?"page":"false"));const N=r();if((!i||!N.includes(i))&&(i=N[0]),T){const E=dt===Un?"#claims/"+(jt??"costs"):dt===Ra?"#claims/history":"";history.replaceState({...history.state,fromLink:null},"",n?i?wn(i,n):"#claims/"+n.id:!Pt&&E&&i===N[0]?E:i?wn(i):"#claims")}if(l.innerHTML=N.map(E=>`<a class="claim-row" href="${wn(E,n)}" ${i===E?'aria-current="page"':""}>
    <small>${C(E.subject)}${n?`<b translate="no">${vr(a(E))} / 4</b>`:""}</small><span>${C(n?a(E).title:E.title)}</span></a>`).join(""),!i){c.innerHTML='<div class="claim-empty"><p>No matching claims.</p><button>Clear filters</button></div>',w(".claim-empty button").onclick=()=>{Ht=dt=Pt=o.value="",jt=void 0,$(!1),A(!0)};return}const B=l.querySelector("[aria-current]");k1.matches||(l.scrollTop=Math.max(0,B.offsetTop-l.clientHeight/2+B.offsetHeight/2)),c.innerHTML=$1(i,N,n),S1(i,n)}h.onclick=()=>$(!l.classList.contains("expanded")),l.onclick=T=>{T.target.closest("a")&&$(!1)},o.onfocus=()=>$(!0),o.oninput=()=>{Pt=o.value,$(!0),A(!0)},o.onkeydown=T=>{T.key==="Escape"&&$(!1),T.key==="Enter"&&i&&($(!1),w("#claim-detail h2").focus())};function S(T){dt=nn[T]??"",jt=void 0,Pt=o.value="",i=void 0,$(!1),A(!0)}m.forEach(T=>T.onclick=()=>S(Number(T.dataset.group))),f.onchange=()=>S(Number(f.value)),A()}const ur={"Historical document":["Historical documents","ScrollText"],"Historical study":["Historical studies","Landmark"],Paper:["Papers","FileText"],Statistics:["Statistics","ChartNoAxesColumn"]},dl=new Map(xi.map(t=>[t.id,t])),A1=Object.keys(ur);let Dn="",Fn="";function Br(t){return t.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replaceAll("þ","th").replaceAll("ð","d").replaceAll("ø","o").replaceAll("æ","ae").replace(/[^a-z0-9]+/g," ").trim()}function gi(t,e){return`<a class="archive-source" href="${C(t.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">
    ${e} ${x("ExternalLink",15)}<span class="archive-hidden"> for ${C(t.title)} (opens in a new tab)</span>
  </a>`}function ul(){return`<nav class="archive-more" aria-label="More reading">
    <a href="#sources">${x("BookOpen",16)} Full bibliography</a>
    <a href="#library">${x("LibraryBig",16)} Essay library</a>
  </nav>`}function T1(t){return`<li class="archive-entry">
    <a class="archive-summary" href="#archive/${t.id}">
      <span class="archive-meta">
        <time>${C(t.year)}</time>
        <span>${x(ur[t.kind][1],15)} ${t.kind}</span>
      </span>
      <span class="archive-description">
        <strong>${C(t.title)} ${x("ArrowRight",18)}</strong>
        <span>${C(t.author)}</span>
      </span>
    </a>
    ${gi(t,"Source")}
  </li>`}function C1(){const t=Ve.map(i=>{const o=i.notes.map(c=>dl.get(c)?.title),l=Br([i.title,i.author,i.year,i.kind,i.locator,i.finding,i.limit,i.series?.unit,...i.series?.values.flat()??[],...i.notes,...o].join(" "));return{record:i,text:l}});w("#main").innerHTML=`<div class="archive wrap">
    <div class="archive-heading">
      <h1>Evidence archive</h1>
      ${ul()}
    </div>
    <p class="archive-intro">Trace an argument to the original source and see what the evidence can establish.</p>
    <div class="archive-toolbar">
      <div class="archive-finder" role="search">
        ${x("Search",18)}<input type="search" id="archive-query" placeholder="Search by topic, author, or year" aria-label="Search the archive" autocomplete="off">
        <button id="archive-empty" aria-label="Clear search">${x("X",16)}</button>
      </div>
      <nav class="archive-cases" aria-label="Historical case notes">
        <span>Historical cases</span>
        <a href="#note/cospaia">Cospaia ${x("ArrowUpRight",15)}</a>
        <a href="#note/iceland">Iceland ${x("ArrowUpRight",15)}</a>
      </nav>
    </div>
    <div class="archive-controls">
      <div class="archive-filters" role="group" aria-label="Record type">
        <button data-category="">All</button>
        ${A1.map(i=>`<button data-category="${i}">${ur[i][0]}</button>`).join("")}
      </div>
      <span id="archive-count" role="status"></span>
    </div>
    <ul class="archive-list"></ul>
    <div class="archive-none" hidden>
      <p>No records match these filters.</p>
      <button id="archive-reset">${x("RotateCcw",15)} Reset filters</button>
    </div>
  </div>`;const e=w("#archive-query"),n=document.querySelectorAll(".archive-filters button"),a=()=>{const i=Br(Dn).split(" ").filter(Boolean),o=t.filter(({record:l,text:c})=>(!Fn||Fn===l.kind)&&i.every(h=>c.includes(h)||Br(Yn(l.title)).includes(h)));n.forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.category===Fn))),w("#archive-empty").hidden=!Dn,w("#archive-count").textContent=`${o.length} ${o.length===1?"record":"records"}`,w(".archive-list").innerHTML=o.map(({record:l})=>T1(l)).join(""),w(".archive-none").hidden=o.length>0};e.value=Dn,e.oninput=()=>{Dn=e.value,a()};const r=()=>{Dn=e.value="",a(),e.focus()};w("#archive-empty").onclick=r,w("#archive-reset").onclick=()=>{Fn="",r()},n.forEach(i=>{i.onclick=()=>{Fn=i.dataset.category,a()}}),a()}function N1({unit:t,values:e}){const n=Math.max(...e.map(([,c])=>c))||1,a=Math.max(...e.map(([,c])=>String(c).split(".")[1]?.length??0)),r=c=>new Intl.NumberFormat(c,{minimumFractionDigits:a,maximumFractionDigits:a}),i=r("en-US"),o=r("cs-CZ");return`<figure class="archive-comparison" style="--value-width:${Math.max(5,i.format(n).length,o.format(n).length)}ch">
    <figcaption>${C(t)}</figcaption>
    <dl>${e.map(([c,h])=>`<div>
      <dt>${C(c)}</dt>
      <dd><span aria-hidden="true"><i style="width:${h/n*100}%"></i></span>
        <bdi data-cs="${o.format(h)}">${i.format(h)}</bdi>
      </dd>
    </div>`).join("")}</dl>
  </figure>`}function M1(t){if(!t.series)return"";const n=[["Group","Value","Measure","Author","Year","Source URL","Location","Limit"],...t.series.values.map(([a,r])=>[a,String(r),t.series.unit,t.author,t.year,t.url,t.locator,t.limit])].map(a=>a.map(r=>'"'+r.replaceAll('"','""')+'"').join(",")).join(`\r
`);return`<a download="${t.id}.csv" class="read-link" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(n)}">${x("Download",16)} Download data (.csv)</a>`}function E1(t){const e=Ro.get(t.id)??[],n=Do.get(t.url),a=t.notes.map(r=>dl.get(r)).filter(r=>r!==void 0);w("#main").innerHTML=`<article id="${t.id}" class="archive archive-record wrap">
    <div class="archive-heading">
      <a href="#archive">${x("ArrowLeft",17)} Evidence archive</a>
      ${ul()}
    </div>
    <div class="archive-label">${x(ur[t.kind][1],17)} ${t.kind} <span>·</span> ${C(t.year)}</div>
    <h1>${C(t.title)}</h1>
    <p class="archive-author">${C(t.author)}</p>
    <a class="reading-link" href="#read/evidence-${t.id}">${x("BookOpen",16)} Read as article</a>
    <div class="archive-body">
      <div>
        <section>
          <h2>What the source tells us</h2>
          <p>${C(t.finding)}</p>
        </section>
        ${t.series?N1(t.series)+M1(t):""}
        <section>
          <h2>Limits of the evidence</h2>
          <p>${C(t.limit)}</p>
        </section>
      </div>
      <aside>
        <div class="archive-locator">
          <h2>Where to look</h2>
          <p>${C(t.locator)}</p>
          ${gi(t,"Open source")}
          ${n?`<h2>Full study</h2><p>${C(n.locator[0])}</p>
            ${n.url===t.url?"":gi({...t,url:n.url},"Full study")}
            <a class="review-index" href="#claims/review/${n.id}">${C(n.heading[0])} ${x("ArrowRight",16)}</a>`:""}
        </div>
        <nav class="archive-related" aria-label="Related arguments">
          ${e.length?`<h2>Argument studies</h2>${e.map(([r,i])=>`<a href="#studies/${r}">${C(i)} ${x("ArrowRight",16)}</a>`).join("")}`:""}
          <h2>Related questions</h2>
          ${a.map(r=>`<a href="#note/${r.id}">${C(r.title)} ${x("ArrowRight",16)}</a>`).join("")}
        </nav>
      </aside>
    </div>
  </article>`}function os(t){const e=Ve.find(n=>n.id===t);e?E1(e):C1()}let na;function I1(t){return t==="studio"&&!na?Il(()=>import("./studio-K6TOmhXQ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(e=>{na=e}):Fo()}const yi=w("#main");let mt="";function ls(t){_l(t);const e=Dr(t);if(e)return Hh(e);yi.innerHTML=`<div class="page wrap reader"><div class="crumb"><a href="#library">← Library</a></div>
    <h1>Article unavailable</h1><p class="lead">This article is missing from the local library. If it arrives from Nostr, it will open here automatically.</p><span data-nostr-status></span></div>`}function _1(){document.title=`${document.querySelector("main h1,#model-title")?.textContent||"Library"} · Praxeum`}function R1(){is(),P0(),Nh(),xh(),tt(),na?.leaveStudio(),mt=""}function q1(t,e,n,a){mt=t,Ua();const r=e==="simulator"?je.findIndex(c=>c.id===n):-1,i=e==="simulator"&&wi.find(c=>c.id===n),o=e==="simulator"&&n==="cycle",l=(e==="note"||e==="map")&&ra(n);if(e==="studio")na.showStudio(n,a);else if(e==="studio-wiki")Qh(n);else if(e==="definitions")Ql(n);else if(e==="collection")Ci(n,a);else if(e==="studies")Ni(n);else if(e==="books")ns(n);else if(e==="critiques")dr();else if(e==="claims")ss(n,a);else if(e==="debates")lr();else if(e==="debate")cr(n,a);else if(l&&e==="note")as(l);else if(l)rs(l);else if(e==="map"||e==="note")cl();else if(e==="tag"&&n)try{ll(decodeURIComponent(n))}catch{location.replace("#brain")}else mt==="brain"?location.replace("#brain"):mt==="archive"?os(n):e==="read"?ls(n):i?cc(i,a):r>=0?Mh(r):e==="simulator"&&(n==="exit-ledger"||n==="uncertain-choice")?pc(n,a):e==="simulator"&&n==="rental-access"?vc(a):o?$h():e==="simulator"&&n==="road-funding"?uh(a):e==="simulator"&&n==="ecp"?vh():mt==="sources"?el():mt==="proofs"?Rh():Vn(mt,n)}window.addEventListener("praxeum-language",()=>{const t=Fo();if(!t)return ko();t.then(()=>{Eo()==="cs"&&(ko(),Rl())})});function ko(){const[t,e,n]=location.hash.slice(1).split("/");if(!(!t||t==="brain"||t.startsWith("studio")))if(Ua(),t==="read"){const a=document.querySelector("#comment-body")?.value,r=yi.querySelector(".reader .lead");ls(e);const i=yi.querySelector(".reader .lead");r&&i&&(r.setAttribute("data-written",i.getAttribute("data-written")??"en"),r.replaceChildren(...i.childNodes),i.replaceWith(r));const o=document.querySelector("#comment-body");o&&a&&(o.value=a),$i()}else if(t==="library"||t==="saved")Vn(t,e);else if(t==="note"||t==="map"){const a=ra(e);is(),a&&(t==="note"?as(a):rs(a))}else(ps("cs").size||ps("en").size)&&(t==="studies"&&e?Ni(e):t==="books"&&e?ns(e):t==="archive"&&e?os(e):t==="collection"&&e?Ci(e,n):t==="claims"?ss(e,n):t==="debate"?cr(e,n):t==="debates"?lr():t==="critiques"&&dr())}window.addEventListener("nostr-content",t=>{const[e,n,a]=location.hash.slice(1).split("/");if(!e||e==="brain")return;const r=t.detail,i=Dr(n);if(r&&Ua(),e==="read"&&i===Dr(n))return fi(n);if(!r||e==="studio-wiki")return;if(e==="studio")return na?.refreshStudio();const o=document.activeElement,l=document.querySelector("#query"),c=o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement?o:null,h=window.scrollY;if(e==="read")ls(n);else if(e==="studies")Ni(n);else if(e==="books")ns(n);else if(e==="archive")os(n);else if(e==="collection")Ci(n,a);else if(e==="claims")ss(n,a);else if(e==="debate")cr(n,a);else if(e==="debates")lr();else if(e==="critiques")dr();else if(e==="sources"){if(el(),l?.value){const m=document.querySelector("#query");m.value=l.value,m.dispatchEvent(new Event("input"))}}else if(e==="library"||e==="saved")Vn(e,n);else if(e==="note"||e==="map"){const m=ra(n);is(),m?e==="note"?as(m):rs(m):cl()}else if(e==="tag"&&n)try{ll(decodeURIComponent(n))}catch{return}else return;if(c?.id&&!c.isConnected){const m=document.getElementById(c.id);m?.focus({preventScroll:!0}),c.selectionStart!==null&&m?.setSelectionRange(c.selectionStart,c.selectionEnd)}window.scrollTo(0,h),$i(),_1()});document.addEventListener("click",t=>{const e=t.target.closest("button,a");if(!e)return;const{save:n,anchor:a,theoremId:r,up:i}=e.dataset;if(n&&(ql(n),mt==="saved"&&Vn("saved")),r&&Ih(r),i!==void 0&&window.scrollTo(0,0),a){t.preventDefault();const o=document.getElementById(a);if(o){document.querySelectorAll(".return-link").forEach(c=>c.hidden=!0);const l=o.querySelector(".return-link");l&&(l.hidden=!1,l.onclick=()=>{l.hidden=!0,e.focus({preventScroll:!0}),e.scrollIntoView({block:"center"})}),o.tabIndex=-1,o.focus({preventScroll:!0}),o.scrollIntoView({block:"start"})}}e.getAttribute("href")==="#library"&&(document.querySelector("#grid")||e.classList.contains("wordmark"))&&(Yl(),location.hash==="#library"&&Vn(mt))});const H1=Object.freeze(Object.defineProperty({__proto__:null,leave:R1,prepare:I1,refreshHome:Ua,show:q1},Symbol.toStringTag,{value:"Module"}));export{Wh as a,jh as b,Ph as f,H1 as p};
