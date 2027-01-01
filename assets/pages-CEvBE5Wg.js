import{b as xi,e as Ze,$ as x,i as k,a as N,d as ha,m as aa,s as xt,c as ki,p as xl,l as kl,n as vn,f as $l,g as $i,h as It,j as os,w as Si,t as mo,k as Jt,S as Sl,o as Al,v as fo,u as vo,q as Tl,r as Nl,x as Cl,y as Ml,z as Il,A as bo,B as go,C as El,D as ls,E as Ai,F as _l,G as Rl,H as Ti,I as Ia,J as Ya,K as yo,L as wo,M as Tn,N as Ea,O as _a,P as Va,Q as xo,R as ql,T as ko,U as Ll,V as Ol,W as Bl}from"./index-CzrnW97k.js";import{saveButton as kt,changeSaved as zl}from"./saved-CRTrCqRa.js";import{t as Je,c as Nn,m as Ue,h as $o,a as Ra,b as So,d as Ao,r as Dl,s as Fl,i as Hl,o as To,e as Ni,f as No,g as Pl,j as qa,k as ra,l as jl,n as Co,p as bn,q as Ci,u as Mo,v as Mi,w as Wl,x as Ul,y as Io,z as Gl,A as Ql,B as Yl,C as La,D as Vl}from"./view-BBR5Amxc.js";import{r as Kn,f as Ii,c as Eo,t as Xl,b as cs,a as Vt,i as Kl,d as _o,e as Ro,g as ds,h as Zl,s as Jl,j as qo,v as ec,k as Fr,l as Lo,m as tc,n as Yn,o as Oa,p as on,q as fr,u as nc}from"./bookData-_2qLH1xA.js";import{d as ac}from"./index-CAY5cESZ.js";import"./links-DtwadCcc.js";const rc={"orchard-sale":[0],"gallery-gifts":[1],"award-limit":[0],"wage-bargain":[0]},Pe=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," "),ic=t=>(t>0?"+":"")+Pe(t),pt=(t,e)=>{const n=x("#"+t);n.textContent!==e&&(n.textContent=e)};function Hr(t,e){if(e.length!==t.axes.length)return;let n=0;for(const[a,r]of t.axes.entries()){const i=r.indexOf(e[a]);if(i<0)return;n=n*r.length+i}return t.rows[n]}function sc(t){const e=Nn[t];return`<div class="investigation-totals" aria-live="polite">
    <div><span>${e.results[2]}</span><strong id="case-difference" translate="no"></strong></div>
    <div><span>${e.results[3]}</span><strong id="case-extra" translate="no"></strong></div>
    </div>
    <div class="investigation-key">${e.results.slice(0,2).map((n,a)=>`<span>${n} <b id="case-value-${a}" translate="no"></b></span>`).join("")}</div>
    <svg id="case-plot" viewBox="0 0 540 192" aria-hidden="true" translate="no"></svg>
    <label class="investigation-axis"><span>Plot against</span><select id="case-axis">${e.labels.map((n,a)=>`<option value="${a}">${n}</option>`).join("")}</select></label>`}function oc(t,e,n){const a=t.axes[n],r=a.map(A=>{const T=e.slice();return T[n]=A,Hr(t,T)}),i=r.flatMap(A=>A.slice(0,2)),o=Math.min(0,...i),l=Math.max(0,...i),c=Math.max(1,Math.ceil((l-o)/4)),h=Math.floor(o/c)*c,m=Math.max(h+c,Math.ceil(l/c)*c),f=A=>45+469*A/(a.length-1),w=A=>158-145*(A-h)/(m-h),g=a.indexOf(e[n]),v=Array.from({length:1+(m-h)/c},(A,T)=>h+T*c),S=new Set(Array.from({length:5},(A,T)=>Math.round(T*(a.length-1)/4)));x("#case-plot").innerHTML=`<g fill="currentColor">
    ${v.map(A=>`<path d="M45 ${w(A)}h469" stroke="${A===0?"#b9af97":"var(--line)"}"/><text x="37" y="${w(A)+4}" text-anchor="end">${Pe(A)}</text>`).join("")}
    ${[...S].map(A=>`<text x="${f(A)}" y="181" text-anchor="middle">${Pe(a[A])}</text>`).join("")}</g>
    <path d="M${f(g)} 6V159" stroke="currentColor" stroke-dasharray="3 4"/>
    ${[1,0].map(A=>`<polyline fill="none" stroke="${A?"var(--ink)":"#b37a0c"}" stroke-width="${A?3:2.6}" points="${r.map((T,C)=>`${f(C)},${w(T[A])}`).join(" ")}"/>
      <circle cx="${f(g)}" cy="${w(r[g][A])}" r="${A?6:4.5}" stroke="var(--white)" fill="${A?"var(--ink)":"#b37a0c"}"/>`).join("")}`}function lc(t){const{results:e}=Nn[t];return t==="reading-rights"?`<div class="rank-count"><span>Compatible rankings</span><strong id="case-count"></strong></div>
  <svg class="case-cycle" viewBox="0 0 360 176" aria-hidden="true">
    <defs><marker id="case-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#aa7214"/></marker></defs>
    <path class="cycle-edge" d="M145 48 94 118"/><path class="cycle-edge" d="M266 118 215 48"/><path class="cycle-edge" d="M116 142H244"/>
    ${["Nobody","Ada","Ben"].map((n,a)=>`<g transform="translate(${[180,65,295][a]} ${[26,142,142][a]})"><rect x="-47" y="-22" width="94" height="44" rx="22"/><text y="6" text-anchor="middle">${n}</text></g>`).join("")}
  </svg>
  <div class="rank-title">Best to worst</div>
  <div id="case-orders" aria-live="polite"></div>`:`<h2>In this example</h2><dl class="logic-findings" aria-live="polite">${e.map((n,a)=>`<div><dt>${n}</dt><dd id="case-rule-${a}"></dd></div>`).join("")}</dl>`}const cc=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];function dc(t,e,n){return t==="reading-rights"?(pt("case-count",Pe(n[0])+" / 6"),document.querySelectorAll(".cycle-edge").forEach((a,r)=>a.classList.toggle("on",!!e[r])),x("#case-orders").innerHTML=cc.map((a,r)=>n[r+1]?`<div>${a.map(i=>`<span>${Nn[t].results[i]}</span>`).join(" › ")}</div>`:"").join("")||"<span>No consistent ranking</span>",Math.min(2,n[0])):(n.forEach((a,r)=>{const i=x("#case-rule-"+r);i.classList.toggle("yes",!!a),i.innerHTML=k(a?"Check":"Minus",15)+`<span>${a?"Applies":"Does not apply"}</span>`}),t==="invited-route"?n[2]?2:n[1]?1:0:t==="repair-invoice"?n[1]?2:n[2]?1:0:n[1]?2:n[3]?1:0)}function uc(t,e=""){const{id:n,note:a,article:r,proof:i}=t,o=Je.investigations[n],l=Nn[n],c=o.axes.every(I=>I.length===2),h=xi.find(I=>I.id===a),m=Ze.find(I=>I.notes.includes(a)&&I.notes[0]===a),f=e.match(/^(-?\d{1,3})-(-?\d{1,3})-(-?\d{1,3})(?:-(-?\d{1,3}))?$/)?.slice(1).filter(I=>I!=null).map(Number),w=f&&Hr(o,f)?f:l.presets[0][1];x("#main").innerHTML=`<div class="page wrap lab investigation">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${h.topic} ${kt(n)}</div>
    <h1>${l.title}</h1>
    <p class="lab-intro">${l.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">
        ${c?lc(n):sc(n)}
        <p id="case-verdict" role="status"></p>
      </section>
      <section class="lab-inputs">
        <h2>Change assumptions</h2>
        <div class="lab-cases">${l.presets.map(([I],L)=>`<button data-example="${L}">${I}</button>`).join("")}</div>
        ${l.labels.map((I,L)=>{const D=o.axes[L];return c?`<label class="case-toggle"><span>${I}</span><input type="checkbox" id="case-${L}"></label>`:`<label for="case-${L}"><span>${I}</span><output for="case-${L}" id="case-n-${L}" translate="no"></output></label>
             <input id="case-${L}" type="range" min="${D[0]}" step="${D[1]-D[0]}" max="${D[D.length-1]}">`}).join("")}
        <div class="case-share"><span>${c?"Stated assumptions":"Hypothetical figures"}</span>
        <button id="case-copy">${k("Link",14)} <span>Copy scenario</span></button></div>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${l.method}</p>
        ${c?"":'<div id="case-equation" translate="no"></div>'}
        <h3>What remains open</h3><p>${l.limit}</p>
      </details>
      <button data-theorem-id="${i}">${k("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">
      <a href="#note/${a}">The original question ${k("ArrowRight",15)}</a>
      <a href="#read/${r}">Read the analysis ${k("ArrowRight",15)}</a>
      ${m?`<a href="#archive/${N(m.id)}">Evidence behind the article ${k("ArrowRight",15)}</a>`:""}
    </nav>
  </div>`;const g=l.labels.map((I,L)=>x("#case-"+L)),v=document.querySelectorAll(".investigation [data-example]"),S=x("#case-copy span"),A=()=>g.map(I=>c?Number(I.checked):I.valueAsNumber),T=()=>Number(x("#case-axis").value);function C(){const I=A(),L=Hr(o,I);if(v.forEach((V,te)=>V.setAttribute("aria-pressed",String(l.presets[te][1].every((G,Qe)=>G===I[Qe])))),S.textContent="Copy scenario",c){pt("case-verdict",l.explain[dc(n,I,L)]);return}g.forEach((V,te)=>{const[G,Qe]=[Number(V.min),Number(V.max)],Se=Pe(I[te])+(rc[n]?.includes(te)?"%":"");V.style.setProperty("--pos",(I[te]-G)*100/(Qe-G)+"%"),V.setAttribute("aria-valuetext",Se),pt("case-n-"+te,Se)});const[D,j,F]=L,H=D-j;pt("case-value-0",Pe(D)),pt("case-value-1",Pe(j)),pt("case-difference",ic(H)),pt("case-extra",Pe(F)),pt("case-verdict",l.explain[1+Math.sign(H)]),pt("case-equation",`${Pe(D)} − ${j<0?"("+Pe(j)+")":Pe(j)} = ${Pe(H)}`),oc(o,I,T())}function O(I){g.forEach((L,D)=>{c?L.checked=!!I[D]:L.valueAsNumber=I[D]}),C()}if(g.forEach(I=>I.oninput=C),v.forEach((I,L)=>I.onclick=()=>O(l.presets[L][1])),!c){x("#case-axis").onchange=C;const I=document.querySelector("#case-plot");I.onclick=L=>{const D=I.getBoundingClientRect(),j=((L.clientX-D.left)*540/D.width-45)/469,F=T(),H=o.axes[F];g[F].valueAsNumber=H[Math.round(Math.max(0,Math.min(1,j))*(H.length-1))],C()}}x("#case-copy").onclick=async()=>{const I=new URL(location.href);I.hash="simulator/"+n+"/"+A().join("-");try{await navigator.clipboard.writeText(I.href),S.textContent="Copied"}catch{window.prompt(S.textContent||"",I.href)}},O(w)}const ye=t=>String(t).replace("-","−").replace(/\B(?=(\d{3})+(?!\d))/g," ");function xe(t,e){const n=x("#"+t);n.textContent!==e&&(n.textContent=e)}const hc={title:"Should the workshop expand?",intro:"A small workshop can earn a sure 4,000 Kč or expand. Set its profit in each demand scenario and see when three ways of deciding disagree.",controlsTitle:"Your forecast",steps:["Expected profit after expansion","Perfect forecast minus best fixed decision"],cases:[["Cautious",[1,10,20]],["Optimistic",[1,10,60]],["Break-even",[2,6,50]]],controls:[["Weak demand",0,4,1,"Kč"],["Strong demand",5,14,1,"Kč"],["Chance of strong demand",0,100,5,"%"]],figure:`<div class="decision-totals" aria-live="polite">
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
    </div>`,draw([t,e,n]){const a=Je.ambiguity[t][e-5],[r,i,o,l]=a[n/5],c=(w,g)=>w>g?"Expand":w<g?"Stay small":"Tie";xe("exp-profit",ye(r*10)+" Kč"),xe("exp-info",ye(i*10)+" Kč"),xe("dec-first",`${100-n}% × ${ye(t*1e3)} + ${n}% × ${ye(e*1e3)} = ${ye(r*10)} Kč`);const h=(100-n)*4+n*e;xe("dec-second",`${ye(h*10)} − ${ye(Math.max(400,r)*10)} = ${ye(i*10)} Kč`),xe("exp-rule",c(r,400)),xe("exp-floor",c(t,4)),xe("exp-regret",c(o,l)),xe("max-regret",ye(l*1e3)+" / "+ye(o*1e3)+" Kč");const m=w=>51+4.4*w,f=w=>157-w/10;x("#decision-plot").innerHTML=`<g fill="currentColor">
      ${[0,400,800,1200,1400].map(w=>`<path d="M51 ${f(w)}h440" stroke="var(--line)"/><text x="43" y="${f(w)+4}" text-anchor="end">${ye(w*10)}</text>`).join("")}
      ${[0,25,50,75,100].map(w=>`<text x="${m(w)}" y="179" text-anchor="middle">${w}%</text>`).join("")}</g>
      <path d="M${m(n)} 10V157" stroke="currentColor" stroke-dasharray="3 4"/>
      <path d="M51 ${f(400)}h440" stroke="var(--ink)" stroke-width="2"/>
      <polyline stroke="#ad7916" fill="none" stroke-width="2.6" points="${a.map(([w],g)=>`${m(g*5)},${f(w)}`).join(" ")}"/>
      <circle cx="${m(n)}" cy="${f(400)}" r="6" fill="var(--ink)"/>
      <circle cx="${m(n)}" cy="${f(r)}" r="4.5" stroke="var(--white)" fill="#ad7916"/>`},notes:["These are hypothetical profits in Kč. Expected profit weights each outcome by your stated chance. It assumes a risk-neutral owner. The graph varies that chance while holding both payoffs fixed.","The second rule chooses the higher guaranteed profit. The third minimizes the largest missed gain relative to the better decision in each state. Both rules retain both scenarios even at a forecast of 0% or 100%. Only pure choices are allowed.","A perfect forecast lets you expand only in strong demand. Its value is the most a risk-neutral owner would pay before learning the outcome. The calculation cannot supply a probability, measure the value of basic science or choose your decision rule."],proof:"Ambiguity.weighted_tradeoff",extraProofs:[["Ambiguity.minimax_choice","Compare regrets"],["Ambiguity.fee_limit","Maximum forecast fee"],["Ambiguity.disagreement","When rules disagree"]],reading:[["read/robust-choice","Choosing under uncertainty"],["note/uncertainty","One-off events"],["read/science-funding","Funding discovery"]]};function pc(){return`<svg class="districts" viewBox="0 0 539 46" aria-hidden="true">
    ${Array.from({length:12},(t,e)=>`<g transform="translate(${e*45} 0)" stroke="currentColor" fill="currentColor">
      <path d="M2 41h40M4 38h36M5 18h34L22 6Z" stroke-width="1.7"/>
      <path d="M9 35V21m9 14V21m8 14V21m9 14V21" stroke-width="5"/>
      <path d="M13 16 22 10 31 16Z" stroke="var(--white)" stroke-width=".8" fill="none"/>
    </g>`).join("")}
  </svg>`}const mc={title:"Who pays when a region leaves?",intro:"Twelve equally populated districts share assets worth 120 million Kč and debt of 72 million Kč. Can each side keep the same net wealth per person?",controlsTitle:"Departing region",steps:["Transfer from the departing region in millions of Kč. A negative result reverses the payment.","Cash needed beyond the limit, in millions of Kč"],cases:[["Asset rich",[4,60,24]],["Proportional",[4,40,24]],["Debt heavy",[4,20,36]]],controls:[["Districts leaving",1,11,1," / 12"],["Assets assigned",0,120,10,""],["Debt assigned",0,72,6,""]],figure:`<div class="decision-totals" aria-live="polite">
      <div><span id="pay-direction"></span><strong id="pay-amount"></strong></div>
      <div><span>Cash shortfall</span><strong id="pay-short"></strong></div>
    </div>
    <div class="decision-key"><span>Departing</span><span>Remaining</span></div>
    ${pc()}
    <div class="share"><span>Assets</span><div><i id="share-assets"></i></div></div>
    <div class="share"><span>Debt</span><div><i id="share-debt"></i></div></div>
    <table class="decision-ledger">
      <thead><tr><th>Millions of Kč</th><th scope="col">Departing</th><th scope="col">Remaining</th></tr></thead>
      <tbody>${["Opening net assets","Required change","Target net assets"].map((t,e)=>`<tr><th scope="row">${t}</th><td id="net-${e}-a"></td><td id="net-${e}-b"></td></tr>`).join("")}</tbody>
    </table>
    <p id="pay-status" role="status"></p>`,draw([t,e,n]){const[a,r,i,o,l]=Je.division[t-1][e/10][n/6],c=Math.max(0,Math.abs(i)-12);xe("pay-direction",i>0?"Departing region pays":i<0?"Remaining region pays":"No payment required"),xe("pay-amount",ye(Math.abs(i))),xe("pay-short",ye(c)),xe("dec-first",`${e} − ${n} − (4 × ${t}) = ${ye(i)}`),xe("dec-second",`max(0, ${Math.abs(i)} − 12) = ${c}`),xe("pay-status",c?"The payer needs more cash or a different division of assets.":"The payment fits the cash limit."),document.querySelectorAll(".districts g").forEach((h,m)=>h.classList.toggle("leaving",m<t)),x("#share-assets").style.width=100*e/120+"%",x("#share-debt").style.width=100*n/72+"%",[[a,r],[-i,i],[o,l]].forEach((h,m)=>h.forEach((f,w)=>xe(`net-${m}-${w?"b":"a"}`,(m===1&&f>0?"+":"")+ye(f))))},notes:["All values are in millions of Kč. Each district gets a target of four, its share of total net assets. Take the assets assigned to the departing region, subtract its debt, then subtract its target. A positive remainder goes to the remaining region. A negative one reverses the payment.","Each side can pay at most 12 in cash. This is a separate liquidity constraint. The last row shows the target even if the transfer cannot be made. A different asset split may remove the need for cash.","This hypothetical settlement assumes agreed valuations, transferable claims and no transaction costs. It leaves creditor consent, restitution, minority rights and the justice of equal shares open. It does not reconstruct the Czech and Slovak settlement."],proof:"Division.unique_payment",extraProofs:[["Division.cash_constraint","Cash constraint"],["Division.swap_sides","Reverse the split"],["Division.conservation","Conservation of net assets"]],reading:[["read/dividing-assets","The Czechoslovak split"],["note/secession","Secession and dissent"],["read/orderly-exit","Transition and restitution"]]};function fc(t,e=""){const n=t==="uncertain-choice",a=n?hc:mc;x("#main").innerHTML=`<div class="page wrap lab decision">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${n?"Economics":"Law"} ${kt(t)}</div>
    <h1>${a.title}</h1>
    <p class="lab-intro">${a.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">${a.figure}</section>
      <section class="lab-inputs">
        <h2>${a.controlsTitle}</h2>
        <div class="lab-cases">${a.cases.map(([w],g)=>`<button data-decision-case="${g}">${w}</button>`).join("")}</div>
        ${a.controls.map(([w,g,v,S],A)=>`<label for="dec-${A}"><span>${w}</span><output id="dec-${A}-value" for="dec-${A}" translate="no"></output></label>
          <input type="range" min="${g}" max="${v}" step="${S}" id="dec-${A}">`).join("")}
        <div class="decision-limit">${n?'<span>Maximum regret, expand / stay small</span><b translate="no" id="max-regret"></b>':"<span>Cash limit per side</span><b>12</b><span>Millions of Kč</span>"}</div>
        <button id="decision-copy">${k("Link",15)} <span>Copy scenario</span></button>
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
        ${a.notes.slice(1).map(w=>`<p>${w}</p>`).join("")}
        <div class="decision-proofs">${a.extraProofs.map(([w,g])=>`<button data-theorem-id="${w}">${k("CodeXml",16)} ${g}</button>`).join("")}</div>
      </details>
      <button data-theorem-id="${a.proof}">${k("ShieldCheck",16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">${a.reading.map(([w,g])=>`<a href="#${w}">${g} ${k("ArrowRight",15)}</a>`).join("")}</nav>
  </div>`;const r=a.controls.map((w,g)=>x("#dec-"+g)),i=document.querySelectorAll("[data-decision-case]"),o=()=>r.map(w=>w.valueAsNumber),l=x("#decision-copy span");function c(){const w=o();r.forEach((g,v)=>{const[,S,A,,T]=a.controls[v];g.style.setProperty("--pos",(w[v]-S)*100/(A-S)+"%");const C=T==="Kč"?ye(w[v]*1e3)+" Kč":w[v]+T;xe(g.id+"-value",C),g.setAttribute("aria-valuetext",C)}),i.forEach((g,v)=>g.setAttribute("aria-pressed",String(a.cases[v][1].every((S,A)=>S===w[A])))),l.textContent="Copy scenario",a.draw(w)}function h(w){r.forEach((g,v)=>g.valueAsNumber=w[v]),c()}r.forEach(w=>w.oninput=c),i.forEach((w,g)=>w.onclick=()=>h(a.cases[g][1])),x("#decision-copy").onclick=async()=>{const w=new URL(location.href);w.hash="simulator/"+t+"/"+o().join("-");try{await navigator.clipboard.writeText(w.href),l.textContent="Copied"}catch{window.prompt(l.textContent||"",w.href)}};const m=e.split("-").map(Number),f=/^\d{1,3}-\d{1,3}-\d{1,3}$/.test(e)&&a.controls.every(([,w,g,v],S)=>m[S]>=w&&m[S]<=g&&(m[S]-w)%v===0);h(f?m:a.cases[0][1])}const ln=[["Fewer openings",12,4,9],["Same access",12,4,16],["More openings",6,3,21]],Pr=[["renewals","Extra renewals",20],["withdrawals","Homes leaving the rental pool",10],["additions","New rental homes",30]];function vc(){return`<svg class="rental-street" aria-hidden="true" viewBox="0 0 688 174" fill="none" stroke="#92876e" stroke-width=".75">
    <defs><pattern id="rent-hatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0"/></pattern></defs>
    ${Array.from({length:13},(e,n)=>{const a=[134,147,139,145,131,141,148][n%7],r=n%3!==1,i=Array.from({length:10},(o,l)=>{const c=l%2?31:9,h=a-39-Math.floor(l/2)*22;return`<g transform="translate(${c} ${h})"><rect class="pane" width="12" height="15" rx=".7"/><path d="M-1 16h14M6 0v15M0 5H12" /></g>`}).join("");return`<g transform="translate(${6+52*n} ${166-a})">
      <path fill="#f3ecdc" d="M0 0h52v${a}H0Z"/>
      <path fill="url(#rent-hatch)" d="${r?"M0 0L26 -16L52 0Z":"M0 0L5 -12H47L52 0Z"}"/>
      ${r?'<circle cx="26" cy="-6" r="2.9" fill="#fdf9f1"/>':'<path d="M13 -12v12m26 -12v12M14 -9h24"/>'}
      <path d="M0 3H52M0 ${a-21}h52M4 4V${a}M48 4V${a}"/>
      <path fill="#d2c4a8" d="M19 ${a}v-11a7 7 0 0 1 14 0v11M26 ${a}v-17" />
      ${i}
    </g>`}).join("")}<path d="M0 166H688M4 169H684"/>
  </svg>`}function bc(t){const e=t.split("-").map(Number);return/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(t)&&Pr.every(([,,n],a)=>e[a]<=n)?e:ln[0].slice(1).map(Number)}function gc(t=""){x("#main").innerHTML=`<div class="page wrap rental lab">
    <div class="crumb"><a href="#simulators">Simulators</a> / Housing ${kt("rental-access")}</div>
    <h1>Who can move in?</h1>
    <p class="lab-intro">Start with 100 rental homes. Normally 70 households renew their leases and 30 homes open up. What happens if more tenants stay?</p>
    <div class="lab-grid">
      <section class="lab-figure">
        <div class="rental-result" aria-live="polite" aria-atomic="true">
          <div><h2>Openings for newcomers</h2><strong id="rent-open"></strong><span>30 at baseline</span></div>
          <div><b id="rent-change"></b><span>Change from baseline</span></div>
        </div>
        ${vc()}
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
        <div class="lab-cases">${ln.map(([l],c)=>`<button data-rent-case="${c}">${l}</button>`).join("")}</div>
        ${Pr.map(([l,c,h])=>`<label for="rent-${l}"><span>${c}</span><output id="rent-${l}-value" for="rent-${l}"></output></label>
          <input type="range" min="0" max="${h}" id="rent-${l}">`).join("")}
        <button class="action" id="rent-match">Restore 30 openings</button>
        <button id="rent-reset">${k("RotateCcw",14)} Reset to baseline</button>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>Each window represents one potential rental home. Read from left to right, starting at the bottom of each building. Empty outlines are outside the rental pool. The picture counts units, without tracking individual addresses.</p>
        <p>One household occupies one home. Withdrawals come from homes without a renewal. All additions are ready this period and all remaining units are offered. The sliders describe a hypothetical scenario. They do not estimate how tenants or landlords respond to rent control.</p>
        <p>Openings equal 30 plus new homes, minus withdrawals and extra renewals. Maintaining 30 openings takes exactly one additional rental for each extra renewal and each withdrawal. A larger stock and fewer openings coexist when net additions are positive but smaller than extra renewals.</p>
        <p>The model leaves rents, affordability, displacement and the value of a stable lease open. Compare them in the linked research.</p>
        <button data-theorem-id="Housing.break_even">${k("CodeXml",16)} Construction threshold</button>
      </details>
      <button data-theorem-id="Housing.more_stock_fewer_openings">${k("ShieldCheck",16)} View Lean proof</button>
      <button id="rent-copy">${k("Link",15)} <span>Copy scenario</span></button>
    </div>
    <nav class="rental-reading lab-reading" aria-label="Housing research">
      <a href="#read/rent-control">Who gains from rent control? ${k("ArrowRight",15)}</a>
      <a href="#read/housing-supply">Follow a moving chain ${k("ArrowRight",15)}</a>
      <a href="#read/czech-housing">Czech housing data ${k("ArrowRight",15)}</a>
      <a href="#read/private-zoning">Private zoning ${k("ArrowRight",15)}</a>
    </nav>
  </div>`;const e=Pr.map(([l])=>x("#rent-"+l)),n=document.querySelectorAll(".rental-street .pane"),a=document.querySelectorAll("[data-rent-case]"),r=()=>e.map(l=>l.valueAsNumber);function i(){const[l,c,h]=r(),[m,f,w,g]=Je.housing[l][c][h];for(const v of e)v.style.setProperty("--pos",100*v.valueAsNumber/Number(v.max)+"%"),x("#"+v.id+"-value").textContent=v.value;a.forEach((v,S)=>v.setAttribute("aria-pressed",String(ln[S][1]===l&&ln[S][2]===c&&ln[S][3]===h))),n.forEach((v,S)=>v.setAttribute("data-home",S<f?"stay":S<m?"open":"out")),x("#rent-open").textContent=String(w),x("#rent-change").textContent=(w>30?"+":"")+(w-30),x("#rent-stay").textContent=String(f),x("#rent-free").textContent=String(w),x("#rent-stock").textContent=String(m),x("#rent-threshold").textContent=String(g),x("#rent-interpret").textContent=h===g?g===0?"The block matches the baseline.":"Construction exactly offsets withdrawals and extra renewals.":h>g?"New homes more than offset withdrawals and extra renewals.":m>100?"The block has more rental homes, yet fewer are available to newcomers.":m===100?"The block has the same number of rental homes, but more households stay.":"The rental pool shrinks and fewer homes become available.",x("#rent-copy span").textContent="Copy scenario"}function o(l){e.forEach((c,h)=>c.valueAsNumber=l[h]),i()}e.forEach(l=>l.oninput=i),a.forEach((l,c)=>l.onclick=()=>o(ln[c].slice(1).map(Number))),x("#rent-reset").onclick=()=>o([0,0,0]),x("#rent-match").onclick=()=>{const[l,c]=r();o([l,c,Je.housing[l][c][0][3]])},x("#rent-copy").onclick=async()=>{const l=new URL(location.href);l.hash="simulator/rental-access/"+r().join("-");const c=x("#rent-copy span");try{await navigator.clipboard.writeText(l.href),c.textContent="Copied"}catch{window.prompt(c.textContent||"",l.href)}},o(bc(t))}const yc=`import Std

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
`,wc=`import Std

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
`,xc=`import Std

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
`,kc=`import Std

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
`,$c=`import Std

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
`,Sc=`import Std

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
`,Ac=`import Std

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
`,Tc=`import Std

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
`,Nc=`import Std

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
`,Cc=`import Economics.Marginal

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
`,Mc=`import Std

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
`,Ic=`import Economics.Calculation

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
`,Ec=`import Std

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
`,_c=`import Std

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
`,Rc=`import Std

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
`,qc=`import Std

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
`,Lc=`import Std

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
`,Oc=`import Std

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
`,Bc=`import Std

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
`,Dc=`import Std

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
`,Fc=`import Std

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
`;class _ extends Error{constructor(e,n){var a="KaTeX parse error: "+e,r,i,o=n&&n.loc;if(o&&o.start<=o.end){var l=o.lexer.input;r=o.start,i=o.end,r===l.length?a+=" at end of input: ":a+=" at position "+(r+1)+": ";var c=l.slice(r,i).replace(/[^]/g,"$&̲"),h;r>15?h="…"+l.slice(r-15,r):h=l.slice(0,r);var m;i+15<l.length?m=l.slice(i,i+15)+"…":m=l.slice(i),a+=h+c+m}super(a),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,_.prototype),this.position=r,r!=null&&i!=null&&(this.length=i-r),this.rawMessage=e}}var Hc=/([A-Z])/g,Pc=t=>t.replace(Hc,"-$1").toLowerCase(),jc={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},Wc=/[&><"']/g,$e=t=>String(t).replace(Wc,e=>jc[e]),Na=t=>t.type==="ordgroup"||t.type==="color"?t.body.length===1?Na(t.body[0]):t:t.type==="font"?Na(t.body):t,Uc=new Set(["mathord","textord","atom"]),$t=t=>Uc.has(Na(t).type),Gc=t=>{var e=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);return e?e[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1])?null:e[1].toLowerCase():"_relative"},jr={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:t=>"#"+t},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(t,e)=>(e.push(t),e)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:t=>Math.max(0,t),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:t=>Math.max(0,t),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:t=>Math.max(0,t),cli:"-e, --max-expand <n>",cliProcessor:t=>t==="Infinity"?1/0:parseInt(t)},globalGroup:{type:"boolean",cli:!1}};function Qc(t){if(typeof t!="string")return t.enum[0];switch(t){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function Yc(t){if(t.default!==void 0)return t.default;var e=Array.isArray(t.type)?t.type[0]:t.type;return Qc(e)}function Vc(t,e,n,a){var r=n[e];t[e]=r!==void 0?a.processor?a.processor(r):r:Yc(a)}class Ei{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var n of Object.keys(jr)){var a=jr[n];a&&Vc(this,n,e,a)}}reportNonstrict(e,n,a){var r=this.strict;if(typeof r=="function"&&(r=r(e,n,a)),!(!r||r==="ignore")){if(r===!0||r==="error")throw new _("LaTeX-incompatible input and strict mode is set to 'error': "+(n+" ["+e+"]"),a);r==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]"))}}useStrictBehavior(e,n,a){var r=this.strict;if(typeof r=="function")try{r=r(e,n,a)}catch{r="error"}return!r||r==="ignore"?!1:r===!0||r==="error"?!0:r==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+r+"': "+n+" ["+e+"]")),!1)}isTrusted(e){if("url"in e&&e.url&&!e.protocol){var n=Gc(e.url);if(n==null)return!1;e.protocol=n}var a=typeof this.trust=="function"?this.trust(e):this.trust;return!!a}}class Nt{constructor(e,n,a){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=n,this.cramped=a}sup(){return nt[Xc[this.id]]}sub(){return nt[Kc[this.id]]}fracNum(){return nt[Zc[this.id]]}fracDen(){return nt[Jc[this.id]]}cramp(){return nt[ed[this.id]]}text(){return nt[td[this.id]]}isTight(){return this.size>=2}}var _i=0,Ba=1,gn=2,bt=3,Zn=4,je=5,Cn=6,Ie=7,nt=[new Nt(_i,0,!1),new Nt(Ba,0,!0),new Nt(gn,1,!1),new Nt(bt,1,!0),new Nt(Zn,2,!1),new Nt(je,2,!0),new Nt(Cn,3,!1),new Nt(Ie,3,!0)],Xc=[Zn,je,Zn,je,Cn,Ie,Cn,Ie],Kc=[je,je,je,je,Ie,Ie,Ie,Ie],Zc=[gn,bt,Zn,je,Cn,Ie,Cn,Ie],Jc=[bt,bt,je,je,Ie,Ie,Ie,Ie],ed=[Ba,Ba,bt,bt,je,je,Ie,Ie],td=[_i,Ba,gn,bt,gn,bt,gn,bt],U={DISPLAY:nt[_i],TEXT:nt[gn],SCRIPT:nt[Zn],SCRIPTSCRIPT:nt[Cn]},Wr=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function nd(t){for(var e=0;e<Wr.length;e++)for(var n=Wr[e],a=0;a<n.blocks.length;a++){var r=n.blocks[a];if(t>=r[0]&&t<=r[1])return n.name}return null}var Ca=[];Wr.forEach(t=>t.blocks.forEach(e=>Ca.push(...e)));function Oo(t){for(var e=0;e<Ca.length;e+=2)if(t>=Ca[e]&&t<=Ca[e+1])return!0;return!1}var fe=t=>t+" "+t,rn=80,ad=function(e,n){return"M95,"+(622+e+n)+`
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
M`+(834+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},rd=function(e,n){return"M263,"+(601+e+n)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},id=function(e,n){return"M983 "+(10+e+n)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+n+"h400000v"+(40+e)+"h-400000z"},sd=function(e,n){return"M424,"+(2398+e+n)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+n+`
h400000v`+(40+e)+"h-400000z"},od=function(e,n){return"M473,"+(2713+e+n)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+n+"h400000v"+(40+e)+"H1017.7z"},ld=function(e){var n=e/2;return"M400000 "+e+" H0 L"+n+" 0 l65 45 L145 "+(e-80)+" H400000z"},cd=function(e,n,a){var r=a-54-n-e;return"M702 "+(e+n)+"H400000"+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+n+"H400000v"+(40+e)+"H742z"},dd=function(e,n,a){n=1e3*n;var r="";switch(e){case"sqrtMain":r=ad(n,rn);break;case"sqrtSize1":r=rd(n,rn);break;case"sqrtSize2":r=id(n,rn);break;case"sqrtSize3":r=sd(n,rn);break;case"sqrtSize4":r=od(n,rn);break;case"sqrtTall":r=cd(n,rn,a)}return r},ud=function(e,n){switch(e){case"⎜":return fe("M291 0 H417 V"+n+" H291z");case"∣":return fe("M145 0 H188 V"+n+" H145z");case"∥":return fe("M145 0 H188 V"+n+" H145z")+fe("M367 0 H410 V"+n+" H367z");case"⎟":return fe("M457 0 H583 V"+n+" H457z");case"⎢":return fe("M319 0 H403 V"+n+" H319z");case"⎥":return fe("M263 0 H347 V"+n+" H263z");case"⎪":return fe("M384 0 H504 V"+n+" H384z");case"⏐":return fe("M312 0 H355 V"+n+" H312z");case"‖":return fe("M257 0 H300 V"+n+" H257z")+fe("M478 0 H521 V"+n+" H478z");default:return""}},us={doubleleftarrow:`M262 157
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
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:fe("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:fe("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:fe("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:fe("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:fe("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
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
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:fe("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:fe("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:fe("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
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
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},hd=function(e,n){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+n+` v1759 v84 h347 v-84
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
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function pd(t){return"toText"in t}class Rn{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){for(var e="",n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e}toText(){return this.children.map(e=>{if(pd(e))return e.toText();throw new Error("Expected MathDomNode with toText, got "+e.constructor.name)}).join("")}}var Ur={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},md={ex:!0,em:!0,mu:!0},Bo=function(e){return typeof e!="string"&&(e=e.unit),e in Ur||e in md||e==="ex"},se=function(e,n){var a;if(e.unit in Ur)a=Ur[e.unit]/n.fontMetrics().ptPerEm/n.sizeMultiplier;else if(e.unit==="mu")a=n.fontMetrics().cssEmPerMu;else{var r;if(n.style.isTight()?r=n.havingStyle(n.style.text()):r=n,e.unit==="ex")a=r.fontMetrics().xHeight;else if(e.unit==="em")a=r.fontMetrics().quad;else throw new _("Invalid unit: '"+e.unit+"'");r!==n&&(a*=r.sizeMultiplier/n.sizeMultiplier)}return Math.min(e.number*a,n.maxSize)},q=function(e){return+e.toFixed(4)+"em"},Lt=function(e){return e.filter(n=>n).join(" ")},Ri=function(e){var n="";for(var a of Object.keys(e)){var r=e[a];r!==void 0&&(n+=Pc(a)+":"+r+";")}return n},zo=function(e,n,a){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=a||{},n){n.style.isTight()&&this.classes.push("mtight");var r=n.getColor();r&&(this.style.color=r)}},Do=function(e){var n=document.createElement(e);n.className=Lt(this.classes),Object.assign(n.style,this.style);for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n},fd=/[\s"'>/=\x00-\x1f]/,Fo=function(e){var n="<"+e;this.classes.length&&(n+=' class="'+$e(Lt(this.classes))+'"');var a=Ri(this.style);a&&(n+=' style="'+$e(a)+'"');for(var r of Object.keys(this.attributes)){if(fd.test(r))throw new _("Invalid attribute name '"+r+"'");n+=" "+r+'="'+$e(this.attributes[r])+'"'}n+=">";for(var i=0;i<this.children.length;i++)n+=this.children[i].toMarkup();return n+="</"+e+">",n};class qn{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,zo.call(this,e,a,r),this.children=n||[]}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return Do.call(this,"span")}toMarkup(){return Fo.call(this,"span")}}class Xa{constructor(e,n,a,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,zo.call(this,n,r),this.children=a||[],this.setAttribute("href",e)}setAttribute(e,n){this.attributes[e]=n}hasClass(e){return this.classes.includes(e)}toNode(){return Do.call(this,"a")}toMarkup(){return Fo.call(this,"a")}}class vd{constructor(e,n,a){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=n,this.src=e,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=a}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement("img");return e.src=this.src,e.alt=this.alt,e.className="mord",Object.assign(e.style,this.style),e}toMarkup(){var e='<img src="'+$e(this.src)+'"'+(' alt="'+$e(this.alt)+'"'),n=Ri(this.style);return n&&(e+=' style="'+$e(n)+'"'),e+="'/>",e}}var bd={î:"ı̂",ï:"ı̈",í:"ı́",ì:"ı̀"};class ze{constructor(e,n,a,r,i,o,l,c){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=n||0,this.depth=a||0,this.italic=r||0,this.skew=i||0,this.width=o||0,this.classes=l||[],this.style=c||{},this.maxFontSize=0;var h=nd(this.text.charCodeAt(0));h&&this.classes.push(h+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=bd[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),n=null;return this.italic>0&&(n=document.createElement("span"),n.style.marginRight=q(this.italic)),this.classes.length>0&&(n=n||document.createElement("span"),n.className=Lt(this.classes)),Object.keys(this.style).length>0&&(n=n||document.createElement("span"),Object.assign(n.style,this.style)),n?(n.appendChild(e),n):e}toMarkup(){var e=!1,n="<span";this.classes.length&&(e=!0,n+=' class="',n+=$e(Lt(this.classes)),n+='"');var a="";this.italic>0&&(a+="margin-right:"+q(this.italic)+";"),a+=Ri(this.style),a&&(e=!0,n+=' style="'+$e(a)+'"');var r=$e(this.text);return e?(n+=">",n+=r,n+="</span>",n):r}}class gt{constructor(e,n){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=n||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);for(var r=0;r<this.children.length;r++)n.appendChild(this.children[r].toNode());return n}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var n of Object.keys(this.attributes))e+=" "+n+'="'+$e(this.attributes[n])+'"';e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</svg>",e}}class Ot{constructor(e,n){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=n}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"path");return this.alternate?n.setAttribute("d",this.alternate):n.setAttribute("d",us[this.pathName]),n}toMarkup(){return this.alternate?'<path d="'+$e(this.alternate)+'"/>':'<path d="'+$e(us[this.pathName])+'"/>'}}class Gr{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"line");for(var a of Object.keys(this.attributes))n.setAttribute(a,this.attributes[a]);return n}toMarkup(){var e="<line";for(var n of Object.keys(this.attributes))e+=" "+n+'="'+$e(this.attributes[n])+'"';return e+="/>",e}}function gd(t){if(t instanceof ze)return t;throw new Error("Expected symbolNode but got "+String(t)+".")}function yd(t){if(t instanceof qn)return t;throw new Error("Expected span<HtmlDomNode> but got "+String(t)+".")}var wd=t=>t instanceof qn||t instanceof Xa||t instanceof Rn,at={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},pa={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},hs={Å:"A",Ð:"D",Þ:"o",å:"a",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};function xd(t,e){at[t]=e}function qi(t,e,n){if(!at[e])throw new Error("Font metrics not found for font: "+e+".");var a=t.charCodeAt(0),r=at[e][a];if(!r&&t[0]in hs&&(a=hs[t[0]].charCodeAt(0),r=at[e][a]),!r&&n==="text"&&Oo(a)&&(r=at[e][77]),r)return{depth:r[0],height:r[1],italic:r[2],skew:r[3],width:r[4]}}var vr={};function kd(t){var e;if(t>=5?e=0:t>=3?e=1:e=2,!vr[e]){var n=vr[e]={cssEmPerMu:pa.quad[e]/18};for(var a in pa)pa.hasOwnProperty(a)&&(n[a]=pa[a][e])}return vr[e]}var ne={math:{},text:{}};function s(t,e,n,a,r,i){ne[t][r]={font:e,group:n,replace:a},i&&a&&(ne[t][a]=ne[t][r])}var d="math",M="text",u="main",b="ams",ae="accent-token",z="bin",Ee="close",Ln="inner",P="mathord",pe="op-token",De="open",ia="punct",y="rel",St="spacing",$="textord";s(d,u,y,"≡","\\equiv",!0);s(d,u,y,"≺","\\prec",!0);s(d,u,y,"≻","\\succ",!0);s(d,u,y,"∼","\\sim",!0);s(d,u,y,"⊥","\\perp");s(d,u,y,"⪯","\\preceq",!0);s(d,u,y,"⪰","\\succeq",!0);s(d,u,y,"≃","\\simeq",!0);s(d,u,y,"∣","\\mid",!0);s(d,u,y,"≪","\\ll",!0);s(d,u,y,"≫","\\gg",!0);s(d,u,y,"≍","\\asymp",!0);s(d,u,y,"∥","\\parallel");s(d,u,y,"⋈","\\bowtie",!0);s(d,u,y,"⌣","\\smile",!0);s(d,u,y,"⊑","\\sqsubseteq",!0);s(d,u,y,"⊒","\\sqsupseteq",!0);s(d,u,y,"≐","\\doteq",!0);s(d,u,y,"⌢","\\frown",!0);s(d,u,y,"∋","\\ni",!0);s(d,u,y,"∝","\\propto",!0);s(d,u,y,"⊢","\\vdash",!0);s(d,u,y,"⊣","\\dashv",!0);s(d,u,y,"∋","\\owns");s(d,u,ia,".","\\ldotp");s(d,u,ia,"⋅","\\cdotp");s(d,u,ia,"⋅","·");s(M,u,$,"⋅","·");s(d,u,$,"#","\\#");s(M,u,$,"#","\\#");s(d,u,$,"&","\\&");s(M,u,$,"&","\\&");s(d,u,$,"ℵ","\\aleph",!0);s(d,u,$,"∀","\\forall",!0);s(d,u,$,"ℏ","\\hbar",!0);s(d,u,$,"∃","\\exists",!0);s(d,u,$,"∇","\\nabla",!0);s(d,u,$,"♭","\\flat",!0);s(d,u,$,"ℓ","\\ell",!0);s(d,u,$,"♮","\\natural",!0);s(d,u,$,"♣","\\clubsuit",!0);s(d,u,$,"℘","\\wp",!0);s(d,u,$,"♯","\\sharp",!0);s(d,u,$,"♢","\\diamondsuit",!0);s(d,u,$,"ℜ","\\Re",!0);s(d,u,$,"♡","\\heartsuit",!0);s(d,u,$,"ℑ","\\Im",!0);s(d,u,$,"♠","\\spadesuit",!0);s(d,u,$,"§","\\S",!0);s(M,u,$,"§","\\S");s(d,u,$,"¶","\\P",!0);s(M,u,$,"¶","\\P");s(d,u,$,"†","\\dag");s(M,u,$,"†","\\dag");s(M,u,$,"†","\\textdagger");s(d,u,$,"‡","\\ddag");s(M,u,$,"‡","\\ddag");s(M,u,$,"‡","\\textdaggerdbl");s(d,u,Ee,"⎱","\\rmoustache",!0);s(d,u,De,"⎰","\\lmoustache",!0);s(d,u,Ee,"⟯","\\rgroup",!0);s(d,u,De,"⟮","\\lgroup",!0);s(d,u,z,"∓","\\mp",!0);s(d,u,z,"⊖","\\ominus",!0);s(d,u,z,"⊎","\\uplus",!0);s(d,u,z,"⊓","\\sqcap",!0);s(d,u,z,"∗","\\ast");s(d,u,z,"⊔","\\sqcup",!0);s(d,u,z,"◯","\\bigcirc",!0);s(d,u,z,"∙","\\bullet",!0);s(d,u,z,"‡","\\ddagger");s(d,u,z,"≀","\\wr",!0);s(d,u,z,"⨿","\\amalg");s(d,u,z,"&","\\And");s(d,u,y,"⟵","\\longleftarrow",!0);s(d,u,y,"⇐","\\Leftarrow",!0);s(d,u,y,"⟸","\\Longleftarrow",!0);s(d,u,y,"⟶","\\longrightarrow",!0);s(d,u,y,"⇒","\\Rightarrow",!0);s(d,u,y,"⟹","\\Longrightarrow",!0);s(d,u,y,"↔","\\leftrightarrow",!0);s(d,u,y,"⟷","\\longleftrightarrow",!0);s(d,u,y,"⇔","\\Leftrightarrow",!0);s(d,u,y,"⟺","\\Longleftrightarrow",!0);s(d,u,y,"↦","\\mapsto",!0);s(d,u,y,"⟼","\\longmapsto",!0);s(d,u,y,"↗","\\nearrow",!0);s(d,u,y,"↩","\\hookleftarrow",!0);s(d,u,y,"↪","\\hookrightarrow",!0);s(d,u,y,"↘","\\searrow",!0);s(d,u,y,"↼","\\leftharpoonup",!0);s(d,u,y,"⇀","\\rightharpoonup",!0);s(d,u,y,"↙","\\swarrow",!0);s(d,u,y,"↽","\\leftharpoondown",!0);s(d,u,y,"⇁","\\rightharpoondown",!0);s(d,u,y,"↖","\\nwarrow",!0);s(d,u,y,"⇌","\\rightleftharpoons",!0);s(d,b,y,"≮","\\nless",!0);s(d,b,y,"","\\@nleqslant");s(d,b,y,"","\\@nleqq");s(d,b,y,"⪇","\\lneq",!0);s(d,b,y,"≨","\\lneqq",!0);s(d,b,y,"","\\@lvertneqq");s(d,b,y,"⋦","\\lnsim",!0);s(d,b,y,"⪉","\\lnapprox",!0);s(d,b,y,"⊀","\\nprec",!0);s(d,b,y,"⋠","\\npreceq",!0);s(d,b,y,"⋨","\\precnsim",!0);s(d,b,y,"⪹","\\precnapprox",!0);s(d,b,y,"≁","\\nsim",!0);s(d,b,y,"","\\@nshortmid");s(d,b,y,"∤","\\nmid",!0);s(d,b,y,"⊬","\\nvdash",!0);s(d,b,y,"⊭","\\nvDash",!0);s(d,b,y,"⋪","\\ntriangleleft");s(d,b,y,"⋬","\\ntrianglelefteq",!0);s(d,b,y,"⊊","\\subsetneq",!0);s(d,b,y,"","\\@varsubsetneq");s(d,b,y,"⫋","\\subsetneqq",!0);s(d,b,y,"","\\@varsubsetneqq");s(d,b,y,"≯","\\ngtr",!0);s(d,b,y,"","\\@ngeqslant");s(d,b,y,"","\\@ngeqq");s(d,b,y,"⪈","\\gneq",!0);s(d,b,y,"≩","\\gneqq",!0);s(d,b,y,"","\\@gvertneqq");s(d,b,y,"⋧","\\gnsim",!0);s(d,b,y,"⪊","\\gnapprox",!0);s(d,b,y,"⊁","\\nsucc",!0);s(d,b,y,"⋡","\\nsucceq",!0);s(d,b,y,"⋩","\\succnsim",!0);s(d,b,y,"⪺","\\succnapprox",!0);s(d,b,y,"≆","\\ncong",!0);s(d,b,y,"","\\@nshortparallel");s(d,b,y,"∦","\\nparallel",!0);s(d,b,y,"⊯","\\nVDash",!0);s(d,b,y,"⋫","\\ntriangleright");s(d,b,y,"⋭","\\ntrianglerighteq",!0);s(d,b,y,"","\\@nsupseteqq");s(d,b,y,"⊋","\\supsetneq",!0);s(d,b,y,"","\\@varsupsetneq");s(d,b,y,"⫌","\\supsetneqq",!0);s(d,b,y,"","\\@varsupsetneqq");s(d,b,y,"⊮","\\nVdash",!0);s(d,b,y,"⪵","\\precneqq",!0);s(d,b,y,"⪶","\\succneqq",!0);s(d,b,y,"","\\@nsubseteqq");s(d,b,z,"⊴","\\unlhd");s(d,b,z,"⊵","\\unrhd");s(d,b,y,"↚","\\nleftarrow",!0);s(d,b,y,"↛","\\nrightarrow",!0);s(d,b,y,"⇍","\\nLeftarrow",!0);s(d,b,y,"⇏","\\nRightarrow",!0);s(d,b,y,"↮","\\nleftrightarrow",!0);s(d,b,y,"⇎","\\nLeftrightarrow",!0);s(d,b,y,"△","\\vartriangle");s(d,b,$,"ℏ","\\hslash");s(d,b,$,"▽","\\triangledown");s(d,b,$,"◊","\\lozenge");s(d,b,$,"Ⓢ","\\circledS");s(d,b,$,"®","\\circledR");s(M,b,$,"®","\\circledR");s(d,b,$,"∡","\\measuredangle",!0);s(d,b,$,"∄","\\nexists");s(d,b,$,"℧","\\mho");s(d,b,$,"Ⅎ","\\Finv",!0);s(d,b,$,"⅁","\\Game",!0);s(d,b,$,"‵","\\backprime");s(d,b,$,"▲","\\blacktriangle");s(d,b,$,"▼","\\blacktriangledown");s(d,b,$,"■","\\blacksquare");s(d,b,$,"⧫","\\blacklozenge");s(d,b,$,"★","\\bigstar");s(d,b,$,"∢","\\sphericalangle",!0);s(d,b,$,"∁","\\complement",!0);s(d,b,$,"ð","\\eth",!0);s(M,u,$,"ð","ð");s(d,b,$,"╱","\\diagup");s(d,b,$,"╲","\\diagdown");s(d,b,$,"□","\\square");s(d,b,$,"□","\\Box");s(d,b,$,"◊","\\Diamond");s(d,b,$,"¥","\\yen",!0);s(M,b,$,"¥","\\yen",!0);s(d,b,$,"✓","\\checkmark",!0);s(M,b,$,"✓","\\checkmark");s(d,b,$,"ℶ","\\beth",!0);s(d,b,$,"ℸ","\\daleth",!0);s(d,b,$,"ℷ","\\gimel",!0);s(d,b,$,"ϝ","\\digamma",!0);s(d,b,$,"ϰ","\\varkappa");s(d,b,De,"┌","\\@ulcorner",!0);s(d,b,Ee,"┐","\\@urcorner",!0);s(d,b,De,"└","\\@llcorner",!0);s(d,b,Ee,"┘","\\@lrcorner",!0);s(d,b,y,"≦","\\leqq",!0);s(d,b,y,"⩽","\\leqslant",!0);s(d,b,y,"⪕","\\eqslantless",!0);s(d,b,y,"≲","\\lesssim",!0);s(d,b,y,"⪅","\\lessapprox",!0);s(d,b,y,"≊","\\approxeq",!0);s(d,b,z,"⋖","\\lessdot");s(d,b,y,"⋘","\\lll",!0);s(d,b,y,"≶","\\lessgtr",!0);s(d,b,y,"⋚","\\lesseqgtr",!0);s(d,b,y,"⪋","\\lesseqqgtr",!0);s(d,b,y,"≑","\\doteqdot");s(d,b,y,"≓","\\risingdotseq",!0);s(d,b,y,"≒","\\fallingdotseq",!0);s(d,b,y,"∽","\\backsim",!0);s(d,b,y,"⋍","\\backsimeq",!0);s(d,b,y,"⫅","\\subseteqq",!0);s(d,b,y,"⋐","\\Subset",!0);s(d,b,y,"⊏","\\sqsubset",!0);s(d,b,y,"≼","\\preccurlyeq",!0);s(d,b,y,"⋞","\\curlyeqprec",!0);s(d,b,y,"≾","\\precsim",!0);s(d,b,y,"⪷","\\precapprox",!0);s(d,b,y,"⊲","\\vartriangleleft");s(d,b,y,"⊴","\\trianglelefteq");s(d,b,y,"⊨","\\vDash",!0);s(d,b,y,"⊪","\\Vvdash",!0);s(d,b,y,"⌣","\\smallsmile");s(d,b,y,"⌢","\\smallfrown");s(d,b,y,"≏","\\bumpeq",!0);s(d,b,y,"≎","\\Bumpeq",!0);s(d,b,y,"≧","\\geqq",!0);s(d,b,y,"⩾","\\geqslant",!0);s(d,b,y,"⪖","\\eqslantgtr",!0);s(d,b,y,"≳","\\gtrsim",!0);s(d,b,y,"⪆","\\gtrapprox",!0);s(d,b,z,"⋗","\\gtrdot");s(d,b,y,"⋙","\\ggg",!0);s(d,b,y,"≷","\\gtrless",!0);s(d,b,y,"⋛","\\gtreqless",!0);s(d,b,y,"⪌","\\gtreqqless",!0);s(d,b,y,"≖","\\eqcirc",!0);s(d,b,y,"≗","\\circeq",!0);s(d,b,y,"≜","\\triangleq",!0);s(d,b,y,"∼","\\thicksim");s(d,b,y,"≈","\\thickapprox");s(d,b,y,"⫆","\\supseteqq",!0);s(d,b,y,"⋑","\\Supset",!0);s(d,b,y,"⊐","\\sqsupset",!0);s(d,b,y,"≽","\\succcurlyeq",!0);s(d,b,y,"⋟","\\curlyeqsucc",!0);s(d,b,y,"≿","\\succsim",!0);s(d,b,y,"⪸","\\succapprox",!0);s(d,b,y,"⊳","\\vartriangleright");s(d,b,y,"⊵","\\trianglerighteq");s(d,b,y,"⊩","\\Vdash",!0);s(d,b,y,"∣","\\shortmid");s(d,b,y,"∥","\\shortparallel");s(d,b,y,"≬","\\between",!0);s(d,b,y,"⋔","\\pitchfork",!0);s(d,b,y,"∝","\\varpropto");s(d,b,y,"◀","\\blacktriangleleft");s(d,b,y,"∴","\\therefore",!0);s(d,b,y,"∍","\\backepsilon");s(d,b,y,"▶","\\blacktriangleright");s(d,b,y,"∵","\\because",!0);s(d,b,y,"⋘","\\llless");s(d,b,y,"⋙","\\gggtr");s(d,b,z,"⊲","\\lhd");s(d,b,z,"⊳","\\rhd");s(d,b,y,"≂","\\eqsim",!0);s(d,u,y,"⋈","\\Join");s(d,b,y,"≑","\\Doteq",!0);s(d,b,z,"∔","\\dotplus",!0);s(d,b,z,"∖","\\smallsetminus");s(d,b,z,"⋒","\\Cap",!0);s(d,b,z,"⋓","\\Cup",!0);s(d,b,z,"⩞","\\doublebarwedge",!0);s(d,b,z,"⊟","\\boxminus",!0);s(d,b,z,"⊞","\\boxplus",!0);s(d,b,z,"⋇","\\divideontimes",!0);s(d,b,z,"⋉","\\ltimes",!0);s(d,b,z,"⋊","\\rtimes",!0);s(d,b,z,"⋋","\\leftthreetimes",!0);s(d,b,z,"⋌","\\rightthreetimes",!0);s(d,b,z,"⋏","\\curlywedge",!0);s(d,b,z,"⋎","\\curlyvee",!0);s(d,b,z,"⊝","\\circleddash",!0);s(d,b,z,"⊛","\\circledast",!0);s(d,b,z,"⋅","\\centerdot");s(d,b,z,"⊺","\\intercal",!0);s(d,b,z,"⋒","\\doublecap");s(d,b,z,"⋓","\\doublecup");s(d,b,z,"⊠","\\boxtimes",!0);s(d,b,y,"⇢","\\dashrightarrow",!0);s(d,b,y,"⇠","\\dashleftarrow",!0);s(d,b,y,"⇇","\\leftleftarrows",!0);s(d,b,y,"⇆","\\leftrightarrows",!0);s(d,b,y,"⇚","\\Lleftarrow",!0);s(d,b,y,"↞","\\twoheadleftarrow",!0);s(d,b,y,"↢","\\leftarrowtail",!0);s(d,b,y,"↫","\\looparrowleft",!0);s(d,b,y,"⇋","\\leftrightharpoons",!0);s(d,b,y,"↶","\\curvearrowleft",!0);s(d,b,y,"↺","\\circlearrowleft",!0);s(d,b,y,"↰","\\Lsh",!0);s(d,b,y,"⇈","\\upuparrows",!0);s(d,b,y,"↿","\\upharpoonleft",!0);s(d,b,y,"⇃","\\downharpoonleft",!0);s(d,u,y,"⊶","\\origof",!0);s(d,u,y,"⊷","\\imageof",!0);s(d,b,y,"⊸","\\multimap",!0);s(d,b,y,"↭","\\leftrightsquigarrow",!0);s(d,b,y,"⇉","\\rightrightarrows",!0);s(d,b,y,"⇄","\\rightleftarrows",!0);s(d,b,y,"↠","\\twoheadrightarrow",!0);s(d,b,y,"↣","\\rightarrowtail",!0);s(d,b,y,"↬","\\looparrowright",!0);s(d,b,y,"↷","\\curvearrowright",!0);s(d,b,y,"↻","\\circlearrowright",!0);s(d,b,y,"↱","\\Rsh",!0);s(d,b,y,"⇊","\\downdownarrows",!0);s(d,b,y,"↾","\\upharpoonright",!0);s(d,b,y,"⇂","\\downharpoonright",!0);s(d,b,y,"⇝","\\rightsquigarrow",!0);s(d,b,y,"⇝","\\leadsto");s(d,b,y,"⇛","\\Rrightarrow",!0);s(d,b,y,"↾","\\restriction");s(d,u,$,"‘","`");s(d,u,$,"$","\\$");s(M,u,$,"$","\\$");s(M,u,$,"$","\\textdollar");s(d,u,$,"%","\\%");s(M,u,$,"%","\\%");s(d,u,$,"_","\\_");s(M,u,$,"_","\\_");s(M,u,$,"_","\\textunderscore");s(d,u,$,"∠","\\angle",!0);s(d,u,$,"∞","\\infty",!0);s(d,u,$,"′","\\prime");s(d,u,$,"△","\\triangle");s(d,u,$,"Γ","\\Gamma",!0);s(d,u,$,"Δ","\\Delta",!0);s(d,u,$,"Θ","\\Theta",!0);s(d,u,$,"Λ","\\Lambda",!0);s(d,u,$,"Ξ","\\Xi",!0);s(d,u,$,"Π","\\Pi",!0);s(d,u,$,"Σ","\\Sigma",!0);s(d,u,$,"Υ","\\Upsilon",!0);s(d,u,$,"Φ","\\Phi",!0);s(d,u,$,"Ψ","\\Psi",!0);s(d,u,$,"Ω","\\Omega",!0);s(d,u,$,"A","Α");s(d,u,$,"B","Β");s(d,u,$,"E","Ε");s(d,u,$,"Z","Ζ");s(d,u,$,"H","Η");s(d,u,$,"I","Ι");s(d,u,$,"K","Κ");s(d,u,$,"M","Μ");s(d,u,$,"N","Ν");s(d,u,$,"O","Ο");s(d,u,$,"P","Ρ");s(d,u,$,"T","Τ");s(d,u,$,"X","Χ");s(d,u,$,"¬","\\neg",!0);s(d,u,$,"¬","\\lnot");s(d,u,$,"⊤","\\top");s(d,u,$,"⊥","\\bot");s(d,u,$,"∅","\\emptyset");s(d,b,$,"∅","\\varnothing");s(d,u,P,"α","\\alpha",!0);s(d,u,P,"β","\\beta",!0);s(d,u,P,"γ","\\gamma",!0);s(d,u,P,"δ","\\delta",!0);s(d,u,P,"ϵ","\\epsilon",!0);s(d,u,P,"ζ","\\zeta",!0);s(d,u,P,"η","\\eta",!0);s(d,u,P,"θ","\\theta",!0);s(d,u,P,"ι","\\iota",!0);s(d,u,P,"κ","\\kappa",!0);s(d,u,P,"λ","\\lambda",!0);s(d,u,P,"μ","\\mu",!0);s(d,u,P,"ν","\\nu",!0);s(d,u,P,"ξ","\\xi",!0);s(d,u,P,"ο","\\omicron",!0);s(d,u,P,"π","\\pi",!0);s(d,u,P,"ρ","\\rho",!0);s(d,u,P,"σ","\\sigma",!0);s(d,u,P,"τ","\\tau",!0);s(d,u,P,"υ","\\upsilon",!0);s(d,u,P,"ϕ","\\phi",!0);s(d,u,P,"χ","\\chi",!0);s(d,u,P,"ψ","\\psi",!0);s(d,u,P,"ω","\\omega",!0);s(d,u,P,"ε","\\varepsilon",!0);s(d,u,P,"ϑ","\\vartheta",!0);s(d,u,P,"ϖ","\\varpi",!0);s(d,u,P,"ϱ","\\varrho",!0);s(d,u,P,"ς","\\varsigma",!0);s(d,u,P,"φ","\\varphi",!0);s(d,u,z,"∗","*",!0);s(d,u,z,"+","+");s(d,u,z,"−","-",!0);s(d,u,z,"⋅","\\cdot",!0);s(d,u,z,"∘","\\circ",!0);s(d,u,z,"÷","\\div",!0);s(d,u,z,"±","\\pm",!0);s(d,u,z,"×","\\times",!0);s(d,u,z,"∩","\\cap",!0);s(d,u,z,"∪","\\cup",!0);s(d,u,z,"∖","\\setminus",!0);s(d,u,z,"∧","\\land");s(d,u,z,"∨","\\lor");s(d,u,z,"∧","\\wedge",!0);s(d,u,z,"∨","\\vee",!0);s(d,u,$,"√","\\surd");s(d,u,De,"⟨","\\langle",!0);s(d,u,De,"∣","\\lvert");s(d,u,De,"∥","\\lVert");s(d,u,Ee,"?","?");s(d,u,Ee,"!","!");s(d,u,Ee,"⟩","\\rangle",!0);s(d,u,Ee,"∣","\\rvert");s(d,u,Ee,"∥","\\rVert");s(d,u,y,"=","=");s(d,u,y,":",":");s(d,u,y,"≈","\\approx",!0);s(d,u,y,"≅","\\cong",!0);s(d,u,y,"≥","\\ge");s(d,u,y,"≥","\\geq",!0);s(d,u,y,"←","\\gets");s(d,u,y,">","\\gt",!0);s(d,u,y,"∈","\\in",!0);s(d,u,y,"","\\@not");s(d,u,y,"⊂","\\subset",!0);s(d,u,y,"⊃","\\supset",!0);s(d,u,y,"⊆","\\subseteq",!0);s(d,u,y,"⊇","\\supseteq",!0);s(d,b,y,"⊈","\\nsubseteq",!0);s(d,b,y,"⊉","\\nsupseteq",!0);s(d,u,y,"⊨","\\models");s(d,u,y,"←","\\leftarrow",!0);s(d,u,y,"≤","\\le");s(d,u,y,"≤","\\leq",!0);s(d,u,y,"<","\\lt",!0);s(d,u,y,"→","\\rightarrow",!0);s(d,u,y,"→","\\to");s(d,b,y,"≱","\\ngeq",!0);s(d,b,y,"≰","\\nleq",!0);s(d,u,St," ","\\ ");s(d,u,St," ","\\space");s(d,u,St," ","\\nobreakspace");s(M,u,St," ","\\ ");s(M,u,St," "," ");s(M,u,St," ","\\space");s(M,u,St," ","\\nobreakspace");s(d,u,St,"","\\nobreak");s(d,u,St,"","\\allowbreak");s(d,u,ia,",",",");s(d,u,ia,";",";");s(d,b,z,"⊼","\\barwedge",!0);s(d,b,z,"⊻","\\veebar",!0);s(d,u,z,"⊙","\\odot",!0);s(d,u,z,"⊕","\\oplus",!0);s(d,u,z,"⊗","\\otimes",!0);s(d,u,$,"∂","\\partial",!0);s(d,u,z,"⊘","\\oslash",!0);s(d,b,z,"⊚","\\circledcirc",!0);s(d,b,z,"⊡","\\boxdot",!0);s(d,u,z,"△","\\bigtriangleup");s(d,u,z,"▽","\\bigtriangledown");s(d,u,z,"†","\\dagger");s(d,u,z,"⋄","\\diamond");s(d,u,z,"⋆","\\star");s(d,u,z,"◃","\\triangleleft");s(d,u,z,"▹","\\triangleright");s(d,u,De,"{","\\{");s(M,u,$,"{","\\{");s(M,u,$,"{","\\textbraceleft");s(d,u,Ee,"}","\\}");s(M,u,$,"}","\\}");s(M,u,$,"}","\\textbraceright");s(d,u,De,"{","\\lbrace");s(d,u,Ee,"}","\\rbrace");s(d,u,De,"[","\\lbrack",!0);s(M,u,$,"[","\\lbrack",!0);s(d,u,Ee,"]","\\rbrack",!0);s(M,u,$,"]","\\rbrack",!0);s(d,u,De,"(","\\lparen",!0);s(d,u,Ee,")","\\rparen",!0);s(M,u,$,"<","\\textless",!0);s(M,u,$,">","\\textgreater",!0);s(d,u,De,"⌊","\\lfloor",!0);s(d,u,Ee,"⌋","\\rfloor",!0);s(d,u,De,"⌈","\\lceil",!0);s(d,u,Ee,"⌉","\\rceil",!0);s(d,u,$,"\\","\\backslash");s(d,u,$,"∣","|");s(d,u,$,"∣","\\vert");s(M,u,$,"|","\\textbar",!0);s(d,u,$,"∥","\\|");s(d,u,$,"∥","\\Vert");s(M,u,$,"∥","\\textbardbl");s(M,u,$,"~","\\textasciitilde");s(M,u,$,"\\","\\textbackslash");s(M,u,$,"^","\\textasciicircum");s(d,u,y,"↑","\\uparrow",!0);s(d,u,y,"⇑","\\Uparrow",!0);s(d,u,y,"↓","\\downarrow",!0);s(d,u,y,"⇓","\\Downarrow",!0);s(d,u,y,"↕","\\updownarrow",!0);s(d,u,y,"⇕","\\Updownarrow",!0);s(d,u,pe,"∐","\\coprod");s(d,u,pe,"⋁","\\bigvee");s(d,u,pe,"⋀","\\bigwedge");s(d,u,pe,"⨄","\\biguplus");s(d,u,pe,"⋂","\\bigcap");s(d,u,pe,"⋃","\\bigcup");s(d,u,pe,"∫","\\int");s(d,u,pe,"∫","\\intop");s(d,u,pe,"∬","\\iint");s(d,u,pe,"∭","\\iiint");s(d,u,pe,"∏","\\prod");s(d,u,pe,"∑","\\sum");s(d,u,pe,"⨂","\\bigotimes");s(d,u,pe,"⨁","\\bigoplus");s(d,u,pe,"⨀","\\bigodot");s(d,u,pe,"∮","\\oint");s(d,u,pe,"∯","\\oiint");s(d,u,pe,"∰","\\oiiint");s(d,u,pe,"⨆","\\bigsqcup");s(d,u,pe,"∫","\\smallint");s(M,u,Ln,"…","\\textellipsis");s(d,u,Ln,"…","\\mathellipsis");s(M,u,Ln,"…","\\ldots",!0);s(d,u,Ln,"…","\\ldots",!0);s(d,u,Ln,"⋯","\\@cdots",!0);s(d,u,Ln,"⋱","\\ddots",!0);s(d,u,$,"⋮","\\varvdots");s(M,u,$,"⋮","\\varvdots");s(d,u,ae,"ˊ","\\acute");s(d,u,ae,"ˋ","\\grave");s(d,u,ae,"¨","\\ddot");s(d,u,ae,"~","\\tilde");s(d,u,ae,"ˉ","\\bar");s(d,u,ae,"˘","\\breve");s(d,u,ae,"ˇ","\\check");s(d,u,ae,"^","\\hat");s(d,u,ae,"⃗","\\vec");s(d,u,ae,"˙","\\dot");s(d,u,ae,"˚","\\mathring");s(d,u,P,"","\\@imath");s(d,u,P,"","\\@jmath");s(d,u,$,"ı","ı");s(d,u,$,"ȷ","ȷ");s(M,u,$,"ı","\\i",!0);s(M,u,$,"ȷ","\\j",!0);s(M,u,$,"ß","\\ss",!0);s(M,u,$,"æ","\\ae",!0);s(M,u,$,"œ","\\oe",!0);s(M,u,$,"ø","\\o",!0);s(M,u,$,"Æ","\\AE",!0);s(M,u,$,"Œ","\\OE",!0);s(M,u,$,"Ø","\\O",!0);s(M,u,ae,"ˊ","\\'");s(M,u,ae,"ˋ","\\`");s(M,u,ae,"ˆ","\\^");s(M,u,ae,"˜","\\~");s(M,u,ae,"ˉ","\\=");s(M,u,ae,"˘","\\u");s(M,u,ae,"˙","\\.");s(M,u,ae,"¸","\\c");s(M,u,ae,"˚","\\r");s(M,u,ae,"ˇ","\\v");s(M,u,ae,"¨",'\\"');s(M,u,ae,"˝","\\H");s(M,u,ae,"◯","\\textcircled");var Ho={"--":!0,"---":!0,"``":!0,"''":!0};s(M,u,$,"–","--",!0);s(M,u,$,"–","\\textendash");s(M,u,$,"—","---",!0);s(M,u,$,"—","\\textemdash");s(M,u,$,"‘","`",!0);s(M,u,$,"‘","\\textquoteleft");s(M,u,$,"’","'",!0);s(M,u,$,"’","\\textquoteright");s(M,u,$,"“","``",!0);s(M,u,$,"“","\\textquotedblleft");s(M,u,$,"”","''",!0);s(M,u,$,"”","\\textquotedblright");s(d,u,$,"°","\\degree",!0);s(M,u,$,"°","\\degree");s(M,u,$,"°","\\textdegree",!0);s(d,u,$,"£","\\pounds");s(d,u,$,"£","\\mathsterling",!0);s(M,u,$,"£","\\pounds");s(M,u,$,"£","\\textsterling",!0);s(d,b,$,"✠","\\maltese");s(M,b,$,"✠","\\maltese");var ps='0123456789/@."';for(var br=0;br<ps.length;br++){var ms=ps.charAt(br);s(d,u,$,ms,ms)}var fs='0123456789!@*()-=+";:?/.,';for(var gr=0;gr<fs.length;gr++){var vs=fs.charAt(gr);s(M,u,$,vs,vs)}var za="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(var yr=0;yr<za.length;yr++){var ma=za.charAt(yr);s(d,u,P,ma,ma),s(M,u,$,ma,ma)}s(d,b,$,"C","ℂ");s(M,b,$,"C","ℂ");s(d,b,$,"H","ℍ");s(M,b,$,"H","ℍ");s(d,b,$,"N","ℕ");s(M,b,$,"N","ℕ");s(d,b,$,"P","ℙ");s(M,b,$,"P","ℙ");s(d,b,$,"Q","ℚ");s(M,b,$,"Q","ℚ");s(d,b,$,"R","ℝ");s(M,b,$,"R","ℝ");s(d,b,$,"Z","ℤ");s(M,b,$,"Z","ℤ");s(d,u,P,"h","ℎ");s(M,u,P,"h","ℎ");var W;for(var Te=0;Te<za.length;Te++){var oe=za.charAt(Te);W=String.fromCharCode(55349,56320+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56372+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56424+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56580+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56684+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56736+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56788+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56840+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56944+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),Te<26&&(W=String.fromCharCode(55349,56632+Te),s(d,u,P,oe,W),s(M,u,$,oe,W),W=String.fromCharCode(55349,56476+Te),s(d,u,P,oe,W),s(M,u,$,oe,W))}W="𝕜";s(d,u,P,"k",W);s(M,u,$,"k",W);for(var Pt=0;Pt<10;Pt++){var Ct=Pt.toString();W=String.fromCharCode(55349,57294+Pt),s(d,u,P,Ct,W),s(M,u,$,Ct,W),W=String.fromCharCode(55349,57314+Pt),s(d,u,P,Ct,W),s(M,u,$,Ct,W),W=String.fromCharCode(55349,57324+Pt),s(d,u,P,Ct,W),s(M,u,$,Ct,W),W=String.fromCharCode(55349,57334+Pt),s(d,u,P,Ct,W),s(M,u,$,Ct,W)}var Qr="ÐÞþ";for(var wr=0;wr<Qr.length;wr++){var fa=Qr.charAt(wr);s(d,u,P,fa,fa),s(M,u,$,fa,fa)}var Yr={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},bs={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},gs={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},$d={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Qt={mathClass:"",textClass:"",font:""},ys={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},ws={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},xs={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Vr={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Xr={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},ks={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Kr={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},$s=[Yr,Yr,bs,bs,gs,gs,$d,Qt,Qt,Qt,ys,ys,ws,ws,xs,xs,Vr,Vr,Xr,Xr,ks,ks,Qt,Qt,Kr,Kr],Sd=[Yr,Qt,Vr,Xr,Kr],Ad=t=>{var e=t.charCodeAt(0),n=t.charCodeAt(1),a=(e-55296)*1024+(n-56320)+65536;if(119808<=a&&a<120484){var r=Math.floor((a-119808)/26);return $s[r]}else if(120782<=a&&a<=120831){var i=Math.floor((a-120782)/10);return Sd[i]}else{if(a===120485||a===120486)return $s[0];if(120486<a&&a<120782)return Qt;throw new _("Unsupported character: "+t)}},Ka=function(e,n,a){if(ne[a][e]){var r=ne[a][e].replace;r&&(e=r)}return{value:e,metrics:qi(e,n,a)}},Me=function(e,n,a,r,i){var o=Ka(e,n,a),l=o.metrics;e=o.value;var c;if(l){var h=l.italic;(a==="text"||r&&r.font==="mathit")&&(h=0),c=new ze(e,l.height,l.depth,h,l.skew,l.width,i)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+n+"' and mode '"+a+"'")),c=new ze(e,0,0,0,0,0,i);if(r){c.maxFontSize=r.sizeMultiplier,r.style.isTight()&&c.classes.push("mtight");var m=r.getColor();m&&(c.style.color=m)}return c},Li=function(e,n,a,r){return r===void 0&&(r=[]),a.font==="boldsymbol"&&Ka(e,"Main-Bold",n).metrics?Me(e,"Main-Bold",n,a,r.concat(["mathbf"])):e==="\\"||ne[n][e].font==="main"?Me(e,"Main-Regular",n,a,r):Me(e,"AMS-Regular",n,a,r.concat(["amsrm"]))},Td=function(e,n,a){return a!=="textord"&&Ka(e,"Math-BoldItalic",n).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Za=function(e,n,a){var r=e.mode,i=e.text,o=["mord"],{font:l,fontFamily:c,fontWeight:h,fontShape:m}=n,f=r==="math"||r==="text"&&!!l,w=f?l:c,g="",v="";if(i.charCodeAt(0)===55349){var S=Ad(i);g=S.font,v=S[r+"Class"]}if(g)return Me(i,g,r,n,o.concat(v));if(w){var A,T;if(w==="boldsymbol"){var C=Td(i,r,a);A=C.fontName,T=[C.fontClass]}else f?(A=Zr[l].fontName,T=[l]):(A=va(c,h,m),T=[c,h,m]);if(Ka(i,A,r).metrics)return Me(i,A,r,n,o.concat(T));if(Ho.hasOwnProperty(i)&&A.slice(0,10)==="Typewriter"){for(var O=[],I=0;I<i.length;I++)O.push(Me(i[I],A,r,n,o.concat(T)));return At(O)}}if(a==="mathord")return Me(i,"Math-Italic",r,n,o.concat(["mathnormal"]));if(a==="textord"){var L=ne[r][i]&&ne[r][i].font;if(L==="ams"){var D=va("amsrm",h,m);return Me(i,D,r,n,o.concat("amsrm",h,m))}else if(L==="main"||!L){var j=va("textrm",h,m);return Me(i,j,r,n,o.concat(h,m))}else{var F=va(L,h,m);return Me(i,F,r,n,o.concat(F,h,m))}}else throw new Error("unexpected type: "+a+" in makeOrd")},Nd=(t,e)=>{if(Lt(t.classes)!==Lt(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize||t.italic!==0&&t.hasClass("mathnormal"))return!1;if(t.classes.length===1){var n=t.classes[0];if(n==="mbin"||n==="mord")return!1}for(var a of Object.keys(t.style))if(t.style[a]!==e.style[a])return!1;for(var r of Object.keys(e.style))if(t.style[r]!==e.style[r])return!1;return!0},Po=t=>{for(var e=0;e<t.length-1;e++){var n=t[e],a=t[e+1];n instanceof ze&&a instanceof ze&&Nd(n,a)&&(n.text+=a.text,n.height=Math.max(n.height,a.height),n.depth=Math.max(n.depth,a.depth),n.italic=a.italic,t.splice(e+1,1),e--)}return t},Oi=function(e){for(var n=0,a=0,r=0,i=0;i<e.children.length;i++){var o=e.children[i];o.height>n&&(n=o.height),o.depth>a&&(a=o.depth),o.maxFontSize>r&&(r=o.maxFontSize)}e.height=n,e.depth=a,e.maxFontSize=r},E=function(e,n,a,r){var i=new qn(e,n,a,r);return Oi(i),i},Bt=(t,e,n,a)=>new qn(t,e,n,a),Mn=function(e,n,a){var r=E([e],[],n);return r.height=Math.max(a||n.fontMetrics().defaultRuleThickness,n.minRuleThickness),r.style.borderBottomWidth=q(r.height),r.maxFontSize=1,r},Cd=function(e,n,a,r){var i=new Xa(e,n,a,r);return Oi(i),i},At=function(e){var n=new Rn(e);return Oi(n),n},In=function(e,n){return e instanceof Rn?E([],[e],n):e},Md=function(e){if(e.positionType==="individualShift"){for(var n=e.children,a=[n[0]],r=-n[0].shift-n[0].elem.depth,i=r,o=1;o<n.length;o++){var l=-n[o].shift-i-n[o].elem.depth,c=l-(n[o-1].elem.height+n[o-1].elem.depth);i=i+l,a.push({type:"kern",size:c}),a.push(n[o])}return{children:a,depth:r}}var h;if(e.positionType==="top"){for(var m=e.positionData,f=0;f<e.children.length;f++){var w=e.children[f];m-=w.type==="kern"?w.size:w.elem.height+w.elem.depth}h=m}else if(e.positionType==="bottom")h=-e.positionData;else{var g=e.children[0];if(g.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")h=-g.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")h=-g.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:h}},X=function(e,n){for(var{children:a,depth:r}=Md(e),i=0,o=0;o<a.length;o++){var l=a[o];if(l.type==="elem"){var c=l.elem;i=Math.max(i,c.maxFontSize,c.height)}}i+=2;var h=E(["pstrut"],[]);h.style.height=q(i);for(var m=[],f=r,w=r,g=r,v=0;v<a.length;v++){var S=a[v];if(S.type==="kern")g+=S.size;else{var A=S.elem,T=S.wrapperClasses||[],C=S.wrapperStyle||{},O=E(T,[h,A],void 0,C);O.style.top=q(-i-g-A.depth),S.marginLeft&&(O.style.marginLeft=S.marginLeft),S.marginRight&&(O.style.marginRight=S.marginRight),m.push(O),g+=A.height+A.depth}f=Math.min(f,g),w=Math.max(w,g)}var I=E(["vlist"],m);I.style.height=q(w);var L;if(f<0){var D=E([],[]),j=E(["vlist"],[D]);j.style.height=q(-f);var F=E(["vlist-s"],[new ze("​")]);L=[E(["vlist-r"],[I,F]),E(["vlist-r"],[j])]}else L=[E(["vlist-r"],[I])];var H=E(["vlist-t"],L);return L.length===2&&H.classes.push("vlist-t2"),H.height=w,H.depth=-f,H},jo=(t,e)=>{var n=E(["mspace"],[],e),a=se(t,e);return n.style.marginRight=q(a),n},va=(t,e,n)=>{var a,r;switch(t){case"amsrm":a="AMS";break;case"textrm":a="Main";break;case"textsf":a="SansSerif";break;case"texttt":a="Typewriter";break;default:a=t}return e==="textbf"&&n==="textit"?r="BoldItalic":e==="textbf"?r="Bold":n==="textit"?r="Italic":r="Regular",a+"-"+r},Zr={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Wo={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Uo=function(e,n){var[a,r,i]=Wo[e],o=new Ot(a),l=new gt([o],{width:q(r),height:q(i),style:"width:"+q(r),viewBox:"0 0 "+1e3*r+" "+1e3*i,preserveAspectRatio:"xMinYMin"}),c=Bt(["overlay"],[l],n);return c.height=i,c.style.height=q(i),c.style.width=q(r),c},ie={number:3,unit:"mu"},jt={number:4,unit:"mu"},ut={number:5,unit:"mu"},Id={mord:{mop:ie,mbin:jt,mrel:ut,minner:ie},mop:{mord:ie,mop:ie,mrel:ut,minner:ie},mbin:{mord:jt,mop:jt,mopen:jt,minner:jt},mrel:{mord:ut,mop:ut,mopen:ut,minner:ut},mopen:{},mclose:{mop:ie,mbin:jt,mrel:ut,minner:ie},mpunct:{mord:ie,mop:ie,mrel:ut,mopen:ie,mclose:ie,mpunct:ie,minner:ie},minner:{mord:ie,mop:ie,mbin:jt,mrel:ut,mopen:ie,mpunct:ie,minner:ie}},Ed={mord:{mop:ie},mop:{mord:ie,mop:ie},mbin:{},mrel:{},mopen:{},mclose:{mop:ie},mpunct:{},minner:{mop:ie}},Go={},Da={},Fa={};function B(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:o}=t,l={type:e,numArgs:a.numArgs,argTypes:a.argTypes,allowedInArgument:!!a.allowedInArgument,allowedInText:!!a.allowedInText,allowedInMath:a.allowedInMath===void 0?!0:a.allowedInMath,numOptionalArgs:a.numOptionalArgs||0,infix:!!a.infix,primitive:!!a.primitive,handler:r},c=0;c<n.length;++c)Go[n[c]]=l;e&&(i&&(Da[e]=i),o&&(Fa[e]=o))}function nn(t){var{type:e,htmlBuilder:n,mathmlBuilder:a}=t;B({type:e,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:a})}var Ha=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},ue=function(e){return e.type==="ordgroup"?e.body:[e]},_d=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),Rd=new Set(["rightmost","mrel","mclose","mpunct"]),qd={display:U.DISPLAY,text:U.TEXT,script:U.SCRIPT,scriptscript:U.SCRIPTSCRIPT},Ld={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},ve=function(e,n,a,r){r===void 0&&(r=[null,null]);for(var i=[],o=0;o<e.length;o++){var l=K(e[o],n);if(l instanceof Rn){var c=l.children;i.push(...c)}else i.push(l)}if(Po(i),!a)return i;var h=n;if(e.length===1){var m=e[0];m.type==="sizing"?h=n.havingSize(m.size):m.type==="styling"&&(h=n.havingStyle(qd[m.style]))}var f=E([r[0]||"leftmost"],[],n),w=E([r[1]||"rightmost"],[],n),g=a==="root";return Jr(i,(v,S)=>{var A=S.classes[0],T=v.classes[0];A==="mbin"&&Rd.has(T)?S.classes[0]="mord":T==="mbin"&&_d.has(A)&&(v.classes[0]="mord")},{node:f},w,g),Jr(i,(v,S)=>{var A,T,C=ti(S),O=ti(v),I=C&&O?v.hasClass("mtight")?(A=Ed[C])==null?void 0:A[O]:(T=Id[C])==null?void 0:T[O]:null;if(I)return jo(I,h)},{node:f},w,g),i},Jr=function(e,n,a,r,i){r&&e.push(r);for(var o=0;o<e.length;o++){var l=e[o],c=Qo(l);if(c){Jr(c.children,n,a,null,i);continue}var h=!l.hasClass("mspace");if(h){var m=n(l,a.node);m&&(a.insertAfter?a.insertAfter(m):(e.unshift(m),o++))}h?a.node=l:i&&l.hasClass("newline")&&(a.node=E(["leftmost"])),a.insertAfter=(f=>w=>{e.splice(f+1,0,w),o++})(o)}r&&e.pop()},Qo=function(e){return e instanceof Rn||e instanceof Xa||e instanceof qn&&e.hasClass("enclosing")?e:null},ei=function(e,n){var a=Qo(e);if(a){var r=a.children;if(r.length){if(n==="right")return ei(r[r.length-1],"right");if(n==="left")return ei(r[0],"left")}}return e},ti=function(e,n){if(!e)return null;n&&(e=ei(e,n));var a=e.classes[0];return Ld[a]||null},Jn=function(e,n){var a=["nulldelimiter"].concat(e.baseSizingClasses());return E(n.concat(a))},K=function(e,n,a){if(!e)return E();if(Da[e.type]){var r=Da[e.type](e,n);if(a&&n.size!==a.size){r=E(n.sizingClasses(a),[r],n);var i=n.sizeMultiplier/a.sizeMultiplier;r.height*=i,r.depth*=i}return r}else throw new _("Got group of unknown type: '"+e.type+"'")};function ba(t,e){var n=E(["base"],t,e),a=E(["strut"]);return a.style.height=q(n.height+n.depth),n.depth&&(a.style.verticalAlign=q(-n.depth)),n.children.unshift(a),n}function ni(t,e){var n=null;t.length===1&&t[0].type==="tag"&&(n=t[0].tag,t=t[0].body);var a=ve(t,e,"root"),r;a.length===2&&a[1].hasClass("tag")&&(r=a.pop());for(var i=[],o=[],l=0;l<a.length;l++)if(o.push(a[l]),a[l].hasClass("mbin")||a[l].hasClass("mrel")||a[l].hasClass("allowbreak")){for(var c=!1;l<a.length-1&&a[l+1].hasClass("mspace")&&!a[l+1].hasClass("newline");)l++,o.push(a[l]),a[l].hasClass("nobreak")&&(c=!0);c||(i.push(ba(o,e)),o=[])}else a[l].hasClass("newline")&&(o.pop(),o.length>0&&(i.push(ba(o,e)),o=[]),i.push(a[l]));o.length>0&&i.push(ba(o,e));var h;n?(h=ba(ve(n,e,!0),e),h.classes=["tag"],i.push(h)):r&&i.push(r);var m=E(["katex-html"],i);if(m.setAttribute("aria-hidden","true"),h){var f=h.children[0];f.style.height=q(m.height+m.depth),m.depth&&(f.style.verticalAlign=q(-m.depth))}return m}function Yo(t){return new Rn(t)}class R{constructor(e,n,a){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=n||[],this.classes=a||[]}setAttribute(e,n){this.attributes[e]=n}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&e.setAttribute(n,this.attributes[n]);this.classes.length>0&&(e.className=Lt(this.classes));for(var a=0;a<this.children.length;a++)if(this.children[a]instanceof he&&this.children[a+1]instanceof he){for(var r=this.children[a].toText()+this.children[++a].toText();this.children[a+1]instanceof he;)r+=this.children[++a].toText();e.appendChild(new he(r).toNode())}else e.appendChild(this.children[a].toNode());return e}toMarkup(){var e="<"+this.type;for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&(e+=" "+n+'="',e+=$e(this.attributes[n]),e+='"');this.classes.length>0&&(e+=' class ="'+$e(Lt(this.classes))+'"'),e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}}class he{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return $e(this.toText())}toText(){return this.text}}class Vo{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character=" ":e>=.1666&&e<=.1667?this.character=" ":e>=.2222&&e<=.2223?this.character=" ":e>=.2777&&e<=.2778?this.character="  ":e>=-.05556&&e<=-.05555?this.character=" ⁣":e>=-.1667&&e<=-.1666?this.character=" ⁣":e>=-.2223&&e<=-.2222?this.character=" ⁣":e>=-.2778&&e<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",q(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+q(this.width)+'"/>'}toText(){return this.character?this.character:" "}}var Od=new Set(["\\imath","\\jmath"]),Bd=new Set(["mrow","mtable"]),Ge=function(e,n,a){return ne[n][e]&&ne[n][e].replace&&e.charCodeAt(0)!==55349&&!(Ho.hasOwnProperty(e)&&a&&(a.fontFamily&&a.fontFamily.slice(4,6)==="tt"||a.font&&a.font.slice(4,6)==="tt"))&&(e=ne[n][e].replace),new he(e)},Bi=function(e){return e.length===1?e[0]:new R("mrow",e)},zd={mathit:"italic",boldsymbol:t=>t.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},zi=(t,e)=>{if(t.mode==="text"){if(e.fontFamily==="texttt")return"monospace";if(e.fontFamily==="textsf")return e.fontShape==="textit"&&e.fontWeight==="textbf"?"sans-serif-bold-italic":e.fontShape==="textit"?"sans-serif-italic":e.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(e.fontShape==="textit"&&e.fontWeight==="textbf")return"bold-italic";if(e.fontShape==="textit")return"italic";if(e.fontWeight==="textbf")return"bold"}var n=e.font;if(!n||n==="mathnormal")return null;var a=t.mode,r=zd[n];if(r)return typeof r=="function"?r(t):r;var i=t.text;if(Od.has(i))return null;if(ne[a][i]){var o=ne[a][i].replace;o&&(i=o)}var l=Zr[n].fontName;return qi(i,l,a)?Zr[n].variant:null};function xr(t){if(!t)return!1;if(t.type==="mi"&&t.children.length===1){var e=t.children[0];return e instanceof he&&e.text==="."}else if(t.type==="mo"&&t.children.length===1&&t.getAttribute("separator")==="true"&&t.getAttribute("lspace")==="0em"&&t.getAttribute("rspace")==="0em"){var n=t.children[0];return n instanceof he&&n.text===","}else return!1}var Fe=function(e,n,a){if(e.length===1){var r=ee(e[0],n);return a&&r instanceof R&&r.type==="mo"&&(r.setAttribute("lspace","0em"),r.setAttribute("rspace","0em")),[r]}for(var i=[],o,l=0;l<e.length;l++){var c=ee(e[l],n);if(c instanceof R&&o instanceof R){if(c.type==="mtext"&&o.type==="mtext"&&c.getAttribute("mathvariant")===o.getAttribute("mathvariant")){o.children.push(...c.children);continue}else if(c.type==="mn"&&o.type==="mn"){o.children.push(...c.children);continue}else if(xr(c)&&o.type==="mn"){o.children.push(...c.children);continue}else if(c.type==="mn"&&xr(o))c.children=[...o.children,...c.children],i.pop();else if((c.type==="msup"||c.type==="msub")&&c.children.length>=1&&(o.type==="mn"||xr(o))){var h=c.children[0];h instanceof R&&h.type==="mn"&&(h.children=[...o.children,...h.children],i.pop())}else if(o.type==="mi"&&o.children.length===1){var m=o.children[0];if(m instanceof he&&m.text==="̸"&&(c.type==="mo"||c.type==="mi"||c.type==="mn")){var f=c.children[0];f instanceof he&&f.text.length>0&&(f.text=f.text.slice(0,1)+"̸"+f.text.slice(1),i.pop())}}}i.push(c),o=c}return i},zt=function(e,n,a){return Bi(Fe(e,n,a))},ee=function(e,n){if(!e)return new R("mrow");if(Fa[e.type])return Fa[e.type](e,n);throw new _("Got group of unknown type: '"+e.type+"'")};function Ss(t,e,n,a,r){var i=Fe(t,n),o;i.length===1&&i[0]instanceof R&&Bd.has(i[0].type)?o=i[0]:o=new R("mrow",i);var l=new R("annotation",[new he(e)]);l.setAttribute("encoding","application/x-tex");var c=new R("semantics",[o,l]),h=new R("math",[c]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),a&&h.setAttribute("display","block");var m=r?"katex":"katex-mathml";return E([m],[h])}var Dd=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],As=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Ts=function(e,n){return n.size<2?e:Dd[e-1][n.size-1]};class mt{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=e.style,this.color=e.color,this.size=e.size||mt.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=As[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this._fontMetrics=void 0}extend(e){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(n,e),new mt(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:Ts(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:As[e-1]})}havingBaseStyle(e){e=e||this.style.text();var n=Ts(mt.BASESIZE,e);return this.size===n&&this.textSize===mt.BASESIZE&&this.style===e?this:this.extend({style:e,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==mt.BASESIZE?["sizing","reset-size"+this.size,"size"+mt.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=kd(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}mt.BASESIZE=6;var Xo=function(e){return new mt({style:e.displayMode?U.DISPLAY:U.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},Ko=function(e,n){if(n.displayMode){var a=["katex-display"];n.leqno&&a.push("leqno"),n.fleqn&&a.push("fleqn"),e=E(a,[e])}return e},Fd=function(e,n,a){var r=Xo(a),i;if(a.output==="mathml")return Ss(e,n,r,a.displayMode,!0);if(a.output==="html"){var o=ni(e,r);i=E(["katex"],[o])}else{var l=Ss(e,n,r,a.displayMode,!1),c=ni(e,r);i=E(["katex"],[l,c])}return Ko(i,a)},Hd=function(e,n,a){var r=Xo(a),i=ni(e,r),o=E(["katex"],[i]);return Ko(o,a)},Pd={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},Ja=function(e){var n=new R("mo",[new he(Pd[e.replace(/^\\/,"")])]);return n.setAttribute("stretchy","true"),n},jd={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},Wd=new Set(["widehat","widecheck","widetilde","utilde"]),er=function(e,n){function a(){var l=4e5,c=e.label.slice(1);if(Wd.has(c)&&"base"in e){var h=e.base.type==="ordgroup"?e.base.body.length:1,m,f,w;if(h>5)c==="widehat"||c==="widecheck"?(m=420,l=2364,w=.42,f=c+"4"):(m=312,l=2340,w=.34,f="tilde4");else{var g=[1,1,2,2,3,3][h];c==="widehat"||c==="widecheck"?(l=[0,1062,2364,2364,2364][g],m=[0,239,300,360,420][g],w=[0,.24,.3,.3,.36,.42][g],f=c+g):(l=[0,600,1033,2339,2340][g],m=[0,260,286,306,312][g],w=[0,.26,.286,.3,.306,.34][g],f="tilde"+g)}var v=new Ot(f),S=new gt([v],{width:"100%",height:q(w),viewBox:"0 0 "+l+" "+m,preserveAspectRatio:"none"});return{span:Bt([],[S],n),minWidth:0,height:w}}else{var A=[],T=jd[c];if(!T)throw new Error('No SVG data for "'+c+'".');var[C,O,I]=T,L=I/1e3,D=C.length,j,F;if(D===1){if(T.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+c+'".');j=["hide-tail"],F=[T[3]]}else if(D===2)j=["halfarrow-left","halfarrow-right"],F=["xMinYMin","xMaxYMin"];else if(D===3)j=["brace-left","brace-center","brace-right"],F=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+D+" children.");for(var H=0;H<D;H++){var V=new Ot(C[H]),te=new gt([V],{width:"400em",height:q(L),viewBox:"0 0 "+l+" "+I,preserveAspectRatio:F[H]+" slice"}),G=Bt([j[H]],[te],n);if(D===1)return{span:G,minWidth:O,height:L};G.style.height=q(L),A.push(G)}return{span:E(["stretchy"],A,n),minWidth:O,height:L}}}var{span:r,minWidth:i,height:o}=a();return r.height=o,r.style.height=q(o),i>0&&(r.style.minWidth=q(i)),r},Ud=function(e,n,a,r,i){var o,l=e.height+e.depth+a+r;if(/fbox|color|angl/.test(n)){if(o=E(["stretchy",n],[],i),n==="fbox"){var c=i.color&&i.getColor();c&&(o.style.borderColor=c)}}else{var h=[];/^[bx]cancel$/.test(n)&&h.push(new Gr({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(n)&&h.push(new Gr({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var m=new gt(h,{width:"100%",height:q(l)});o=Bt([],[m],i)}return o.height=l,o.style.height=q(l),o},Gd={bin:1,close:1,inner:1,open:1,punct:1,rel:1},Qd={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function Yd(t){return t in Gd}function Q(t,e){if(!t||t.type!==e)throw new Error("Expected node of type "+e+", but got "+(t?"node of type "+t.type:String(t)));return t}function tr(t){var e=nr(t);if(!e)throw new Error("Expected node of symbol group type, but got "+(t?"node of type "+t.type:String(t)));return e}function nr(t){return t&&(t.type==="atom"||Qd.hasOwnProperty(t.type))?t:null}var Zo=t=>{if(t instanceof ze)return t;if(wd(t)&&t.children.length===1)return Zo(t.children[0])},Di=(t,e)=>{var n,a,r;t&&t.type==="supsub"?(a=Q(t.base,"accent"),n=a.base,t.base=n,r=yd(K(t,e)),t.base=a):(a=Q(t,"accent"),n=a.base);var i=K(n,e.havingCrampedStyle()),o=a.isShifty&&$t(n),l=0;if(o){var c,h;l=(c=(h=Zo(i))==null?void 0:h.skew)!=null?c:0}var m=a.label==="\\c",f=m?i.height+i.depth:Math.min(i.height,e.fontMetrics().xHeight),w;if(a.isStretchy)w=er(a,e),w=X({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:w,wrapperClasses:["svg-align"],wrapperStyle:l>0?{width:"calc(100% - "+q(2*l)+")",marginLeft:q(2*l)}:void 0}]});else{var g,v;a.label==="\\vec"?(g=Uo("vec",e),v=Wo.vec[1]):(g=Za({mode:a.mode,text:a.label},e,"textord"),g=gd(g),g.italic=0,v=g.width,m&&(f+=g.depth)),w=E(["accent-body"],[g]);var S=a.label==="\\textcircled";S&&(w.classes.push("accent-full"),f=i.height);var A=l;S||(A-=v/2),w.style.left=q(A),a.label==="\\textcircled"&&(w.style.top=".2em"),w=X({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-f},{type:"elem",elem:w}]})}var T=E(["mord","accent"],[w],e);return r?(r.children[0]=T,r.height=Math.max(T.height,r.height),r.classes[0]="mord",r):T},Jo=(t,e)=>{var n=t.isStretchy?Ja(t.label):new R("mo",[Ge(t.label,t.mode)]),a=new R("mover",[ee(t.base,e),n]);return a.setAttribute("accent","true"),a},Vd=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));B({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(t,e)=>{var n=Ha(e[0]),a=!Vd.test(t.funcName),r=!a||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:a,isShifty:r,base:n}},htmlBuilder:Di,mathmlBuilder:Jo});B({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(t,e)=>{var n=e[0],a=t.parser.mode;return a==="math"&&(t.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+t.funcName+" works only in text mode"),a="text"),{type:"accent",mode:a,label:t.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:Di,mathmlBuilder:Jo});B({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"accentUnder",mode:n.mode,label:a,base:r}},htmlBuilder:(t,e)=>{var n=K(t.base,e),a=er(t,e),r=t.label==="\\utilde"?.12:0,i=X({positionType:"top",positionData:n.height,children:[{type:"elem",elem:a,wrapperClasses:["svg-align"]},{type:"kern",size:r},{type:"elem",elem:n}]});return E(["mord","accentunder"],[i],e)},mathmlBuilder:(t,e)=>{var n=Ja(t.label),a=new R("munder",[ee(t.base,e),n]);return a.setAttribute("accentunder","true"),a}});var ga=t=>{var e=new R("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};B({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a,funcName:r}=t;return{type:"xArrow",mode:a.mode,label:r,body:e[0],below:n[0]}},htmlBuilder(t,e){var n=e.style,a=e.havingStyle(n.sup()),r=In(K(t.body,a,e),e),i=t.label.slice(0,2)==="\\x"?"x":"cd";r.classes.push(i+"-arrow-pad");var o;t.below&&(a=e.havingStyle(n.sub()),o=In(K(t.below,a,e),e),o.classes.push(i+"-arrow-pad"));var l=er(t,e),c=-e.fontMetrics().axisHeight+.5*l.height,h=-e.fontMetrics().axisHeight-.5*l.height-.111;(r.depth>.25||t.label==="\\xleftequilibrium")&&(h-=r.depth);var m;if(o){var f=-e.fontMetrics().axisHeight+o.height+.5*l.height+.111;m=X({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]},{type:"elem",elem:o,shift:f}]})}else m=X({positionType:"individualShift",children:[{type:"elem",elem:r,shift:h},{type:"elem",elem:l,shift:c,wrapperClasses:["svg-align"]}]});return E(["mrel","x-arrow"],[m],e)},mathmlBuilder(t,e){var n=Ja(t.label);n.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var a;if(t.body){var r=ga(ee(t.body,e));if(t.below){var i=ga(ee(t.below,e));a=new R("munderover",[n,i,r])}else a=new R("mover",[n,r])}else if(t.below){var o=ga(ee(t.below,e));a=new R("munder",[n,o])}else a=ga(),a=new R("mover",[n,a]);return a}});function e0(t,e){var n=ve(t.body,e,!0);return E([t.mclass],n,e)}function t0(t,e){var n,a=Fe(t.body,e);return t.mclass==="minner"?n=new R("mpadded",a):t.mclass==="mord"?t.isCharacterBox?(n=a[0],n.type="mi"):n=new R("mi",a):(t.isCharacterBox?(n=a[0],n.type="mo"):n=new R("mo",a),t.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):t.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):t.mclass==="mopen"||t.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):t.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}B({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"mclass",mode:n.mode,mclass:"m"+a.slice(5),body:ue(r),isCharacterBox:$t(r)}},htmlBuilder:e0,mathmlBuilder:t0});var ar=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};B({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(t,e){var{parser:n}=t;return{type:"mclass",mode:n.mode,mclass:ar(e[0]),body:ue(e[1]),isCharacterBox:$t(e[1])}}});B({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(t,e){var{parser:n,funcName:a}=t,r=e[1],i=e[0],o;a!=="\\stackrel"?o=ar(r):o="mrel";var l={type:"op",mode:r.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:a!=="\\stackrel",body:ue(r)},c={type:"supsub",mode:i.mode,base:l,sup:a==="\\underset"?null:i,sub:a==="\\underset"?i:null};return{type:"mclass",mode:n.mode,mclass:o,body:[c],isCharacterBox:$t(c)}},htmlBuilder:e0,mathmlBuilder:t0});B({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"pmb",mode:n.mode,mclass:ar(e[0]),body:ue(e[0])}},htmlBuilder(t,e){var n=ve(t.body,e,!0),a=E([t.mclass],n,e);return a.style.textShadow="0.02em 0.01em 0.04px",a},mathmlBuilder(t,e){var n=Fe(t.body,e),a=new R("mstyle",n);return a.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),a}});var Xd={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},Ns=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),Cs=t=>t.type==="textord"&&t.text==="@",Kd=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;function Zd(t,e,n){var a=Xd[t];switch(a){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(a,[e[0]],[e[1]]);case"\\uparrow":case"\\downarrow":{var r=n.callFunction("\\\\cdleft",[e[0]],[]),i={type:"atom",text:a,mode:"math",family:"rel"},o=n.callFunction("\\Big",[i],[]),l=n.callFunction("\\\\cdright",[e[1]],[]),c={type:"ordgroup",mode:"math",body:[r,o,l]};return n.callFunction("\\\\cdparent",[c],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Jd(t){var e=[];for(t.gullet.beginGroup(),t.gullet.macros.set("\\cr","\\\\\\relax"),t.gullet.beginGroup();;){e.push(t.parseExpression(!1,"\\\\")),t.gullet.endGroup(),t.gullet.beginGroup();var n=t.fetch().text;if(n==="&"||n==="\\\\")t.consume();else if(n==="\\end"){e[e.length-1].length===0&&e.pop();break}else throw new _("Expected \\\\ or \\cr or \\end",t.nextToken)}for(var a=[],r=[a],i=0;i<e.length;i++){for(var o=e[i],l=Ns(),c=0;c<o.length;c++)if(!Cs(o[c]))l.body.push(o[c]);else{a.push(l),c+=1;var h=tr(o[c]).text,m=new Array(2);if(m[0]={type:"ordgroup",mode:"math",body:[]},m[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(h))if("<>AV".includes(h))for(var f=0;f<2;f++){for(var w=!0,g=c+1;g<o.length;g++){if(Kd(o[g],h)){w=!1,c=g;break}if(Cs(o[g]))throw new _("Missing a "+h+" character to complete a CD arrow.",o[g]);m[f].body.push(o[g])}if(w)throw new _("Missing a "+h+" character to complete a CD arrow.",o[c])}else throw new _('Expected one of "<>AV=|." after @',o[c]);var v=Zd(h,m,t),S={type:"styling",body:[v],mode:"math",style:"display",resetFont:!0};a.push(S),l=Ns()}i%2===0?a.push(l):a.shift(),a=[],r.push(a)}t.gullet.endGroup(),t.gullet.endGroup();var A=new Array(r[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:r,arraystretch:1,addJot:!0,rowGaps:[null],cols:A,colSeparationType:"CD",hLinesBeforeRow:new Array(r.length+1).fill([])}}B({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"cdlabel",mode:n.mode,side:a.slice(4),label:e[0]}},htmlBuilder(t,e){var n=e.havingStyle(e.style.sup()),a=In(K(t.label,n,e),e);return a.classes.push("cd-label-"+t.side),a.style.bottom=q(.8-a.depth),a.height=0,a.depth=0,a},mathmlBuilder(t,e){var n=new R("mrow",[ee(t.label,e)]);return n=new R("mpadded",[n]),n.setAttribute("width","0"),t.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new R("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});B({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(t,e){var{parser:n}=t;return{type:"cdlabelparent",mode:n.mode,fragment:e[0]}},htmlBuilder(t,e){var n=In(K(t.fragment,e),e);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(t,e){return new R("mrow",[ee(t.fragment,e)])}});B({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(t,e){for(var{parser:n}=t,a=Q(e[0],"ordgroup"),r=a.body,i="",o=0;o<r.length;o++){var l=Q(r[o],"textord");i+=l.text}var c=parseInt(i),h;if(isNaN(c))throw new _("\\@char has non-numeric argument "+i);if(c<0||c>=1114111)throw new _("\\@char with invalid code point "+i);return c<=65535?h=String.fromCharCode(c):(c-=65536,h=String.fromCharCode((c>>10)+55296,(c&1023)+56320)),{type:"textord",mode:n.mode,text:h}}});var n0=(t,e)=>{var n=ve(t.body,e.withColor(t.color),!1);return At(n)},a0=(t,e)=>{var n=Fe(t.body,e.withColor(t.color)),a=new R("mstyle",n);return a.setAttribute("mathcolor",t.color),a};B({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(t,e){var{parser:n}=t,a=Q(e[0],"color-token").color,r=e[1];return{type:"color",mode:n.mode,color:a,body:ue(r)}},htmlBuilder:n0,mathmlBuilder:a0});B({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(t,e){var{parser:n,breakOnTokenText:a}=t,r=Q(e[0],"color-token").color;n.gullet.macros.set("\\current@color",r);var i=n.parseExpression(!0,a);return{type:"color",mode:n.mode,color:r,body:i}},htmlBuilder:n0,mathmlBuilder:a0});B({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(t,e,n){var{parser:a}=t,r=a.gullet.future().text==="["?a.parseSizeGroup(!0):null,i=!a.settings.displayMode||!a.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:a.mode,newLine:i,size:r&&Q(r,"size").value}},htmlBuilder(t,e){var n=E(["mspace"],[],e);return t.newLine&&(n.classes.push("newline"),t.size&&(n.style.marginTop=q(se(t.size,e)))),n},mathmlBuilder(t,e){var n=new R("mspace");return t.newLine&&(n.setAttribute("linebreak","newline"),t.size&&n.setAttribute("height",q(se(t.size,e)))),n}});var ai={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},r0=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new _("Expected a control sequence",t);return e},eu=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},i0=(t,e,n,a)=>{var r=t.gullet.macros.get(n.text);r==null&&(n.noexpand=!0,r={tokens:[n],numArgs:0,unexpandable:!t.gullet.isExpandable(n.text)}),t.gullet.macros.set(e,r,a)};B({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(t){var{parser:e,funcName:n}=t;e.consumeSpaces();var a=e.fetch();if(ai[a.text])return(n==="\\global"||n==="\\\\globallong")&&(a.text=ai[a.text]),Q(e.parseFunction(),"internal");throw new _("Invalid token after macro prefix",a)}});B({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=e.gullet.popToken(),r=a.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(r))throw new _("Expected a control sequence",a);for(var i=0,o,l=[[]];e.gullet.future().text!=="{";)if(a=e.gullet.popToken(),a.text==="#"){if(e.gullet.future().text==="{"){o=e.gullet.future(),l[i].push("{");break}if(a=e.gullet.popToken(),!/^[1-9]$/.test(a.text))throw new _('Invalid argument number "'+a.text+'"');if(parseInt(a.text)!==i+1)throw new _('Argument number "'+a.text+'" out of order');i++,l.push([])}else{if(a.text==="EOF")throw new _("Expected a macro definition");l[i].push(a.text)}var{tokens:c}=e.gullet.consumeArg();return o&&c.unshift(o),(n==="\\edef"||n==="\\xdef")&&(c=e.gullet.expandTokens(c),c.reverse()),e.gullet.macros.set(r,{tokens:c,numArgs:i,delimiters:l},n===ai[n]),{type:"internal",mode:e.mode}}});B({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=r0(e.gullet.popToken());e.gullet.consumeSpaces();var r=eu(e);return i0(e,a,r,n==="\\\\globallet"),{type:"internal",mode:e.mode}}});B({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:n}=t,a=r0(e.gullet.popToken()),r=e.gullet.popToken(),i=e.gullet.popToken();return i0(e,a,i,n==="\\\\globalfuture"),e.gullet.pushToken(i),e.gullet.pushToken(r),{type:"internal",mode:e.mode}}});var Wn=function(e,n,a){var r=ne.math[e]&&ne.math[e].replace,i=qi(r||e,n,a);if(!i)throw new Error("Unsupported symbol "+e+" and font size "+n+".");return i},Fi=function(e,n,a,r){var i=a.havingBaseStyle(n),o=E(r.concat(i.sizingClasses(a)),[e],a),l=i.sizeMultiplier/a.sizeMultiplier;return o.height*=l,o.depth*=l,o.maxFontSize=i.sizeMultiplier,o},s0=function(e,n,a){var r=n.havingBaseStyle(a),i=(1-n.sizeMultiplier/r.sizeMultiplier)*n.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=q(i),e.height-=i,e.depth+=i},tu=function(e,n,a,r,i,o){var l=Me(e,"Main-Regular",i,r),c=Fi(l,n,r,o);return s0(c,r,n),c},nu=function(e,n,a,r){return Me(e,"Size"+n+"-Regular",a,r)},o0=function(e,n,a,r,i,o){var l=nu(e,n,i,r),c=Fi(E(["delimsizing","size"+n],[l],r),U.TEXT,r,o);return a&&s0(c,r,U.TEXT),c},kr=function(e,n,a){var r;n==="Size1-Regular"?r="delim-size1":r="delim-size4";var i=E(["delimsizinginner",r],[E([],[Me(e,n,a)])]);return{type:"elem",elem:i}},$r=function(e,n,a){var r=at["Size4-Regular"][e.charCodeAt(0)]?at["Size4-Regular"][e.charCodeAt(0)][4]:at["Size1-Regular"][e.charCodeAt(0)][4],i=new Ot("inner",ud(e,Math.round(1e3*n))),o=new gt([i],{width:q(r),height:q(n),style:"width:"+q(r),viewBox:"0 0 "+1e3*r+" "+Math.round(1e3*n),preserveAspectRatio:"xMinYMin"}),l=Bt([],[o],a);return l.height=n,l.style.height=q(n),l.style.width=q(r),{type:"elem",elem:l}},ri=.008,ya={type:"kern",size:-1*ri},au=new Set(["|","\\lvert","\\rvert","\\vert"]),ru=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),l0=function(e,n,a,r,i,o){var l,c,h,m,f="",w=0;l=h=m=e,c=null;var g="Size1-Regular";e==="\\uparrow"?h=m="⏐":e==="\\Uparrow"?h=m="‖":e==="\\downarrow"?l=h="⏐":e==="\\Downarrow"?l=h="‖":e==="\\updownarrow"?(l="\\uparrow",h="⏐",m="\\downarrow"):e==="\\Updownarrow"?(l="\\Uparrow",h="‖",m="\\Downarrow"):au.has(e)?(h="∣",f="vert",w=333):ru.has(e)?(h="∥",f="doublevert",w=556):e==="["||e==="\\lbrack"?(l="⎡",h="⎢",m="⎣",g="Size4-Regular",f="lbrack",w=667):e==="]"||e==="\\rbrack"?(l="⎤",h="⎥",m="⎦",g="Size4-Regular",f="rbrack",w=667):e==="\\lfloor"||e==="⌊"?(h=l="⎢",m="⎣",g="Size4-Regular",f="lfloor",w=667):e==="\\lceil"||e==="⌈"?(l="⎡",h=m="⎢",g="Size4-Regular",f="lceil",w=667):e==="\\rfloor"||e==="⌋"?(h=l="⎥",m="⎦",g="Size4-Regular",f="rfloor",w=667):e==="\\rceil"||e==="⌉"?(l="⎤",h=m="⎥",g="Size4-Regular",f="rceil",w=667):e==="("||e==="\\lparen"?(l="⎛",h="⎜",m="⎝",g="Size4-Regular",f="lparen",w=875):e===")"||e==="\\rparen"?(l="⎞",h="⎟",m="⎠",g="Size4-Regular",f="rparen",w=875):e==="\\{"||e==="\\lbrace"?(l="⎧",c="⎨",m="⎩",h="⎪",g="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(l="⎫",c="⎬",m="⎭",h="⎪",g="Size4-Regular"):e==="\\lgroup"||e==="⟮"?(l="⎧",m="⎩",h="⎪",g="Size4-Regular"):e==="\\rgroup"||e==="⟯"?(l="⎫",m="⎭",h="⎪",g="Size4-Regular"):e==="\\lmoustache"||e==="⎰"?(l="⎧",m="⎭",h="⎪",g="Size4-Regular"):(e==="\\rmoustache"||e==="⎱")&&(l="⎫",m="⎩",h="⎪",g="Size4-Regular");var v=Wn(l,g,i),S=v.height+v.depth,A=Wn(h,g,i),T=A.height+A.depth,C=Wn(m,g,i),O=C.height+C.depth,I=0,L=1;if(c!==null){var D=Wn(c,g,i);I=D.height+D.depth,L=2}var j=S+O+I,F=Math.max(0,Math.ceil((n-j)/(L*T))),H=j+F*L*T,V=r.fontMetrics().axisHeight;a&&(V*=r.sizeMultiplier);var te=H/2-V,G=[];if(f.length>0){var Qe=H-S-O,Se=Math.round(H*1e3),_e=hd(f,Math.round(Qe*1e3)),Ye=new Ot(f,_e),et=q(w/1e3),ct=q(Se/1e3),Ve=new gt([Ye],{width:et,height:ct,viewBox:"0 0 "+w+" "+Se}),Re=Bt([],[Ve],r);Re.height=Se/1e3,Re.style.width=et,Re.style.height=ct,G.push({type:"elem",elem:Re})}else{if(G.push(kr(m,g,i)),G.push(ya),c===null){var Oe=H-S-O+2*ri;G.push($r(h,Oe,r))}else{var Ht=(H-S-O-I)/2+2*ri;G.push($r(h,Ht,r)),G.push(ya),G.push(kr(c,g,i)),G.push(ya),G.push($r(h,Ht,r))}G.push(ya),G.push(kr(l,g,i))}var Ae=r.havingBaseStyle(U.TEXT),tt=X({positionType:"bottom",positionData:te,children:G});return Fi(E(["delimsizing","mult"],[tt],Ae),U.TEXT,r,o)},Sr=80,Ar=.08,Tr=function(e,n,a,r,i){var o=dd(e,r,a),l=new Ot(e,o),c=new gt([l],{width:"400em",height:q(n),viewBox:"0 0 400000 "+a,preserveAspectRatio:"xMinYMin slice"});return Bt(["hide-tail"],[c],i)},iu=function(e,n){var a=n.havingBaseSizing(),r=p0("\\surd",e*a.sizeMultiplier,h0,a),i=a.sizeMultiplier,o=Math.max(0,n.minRuleThickness-n.fontMetrics().sqrtRuleThickness),l,c,h,m,f;return r.type==="small"?(m=1e3+1e3*o+Sr,e<1?i=1:e<1.4&&(i=.7),c=(1+o+Ar)/i,h=(1+o)/i,l=Tr("sqrtMain",c,m,o,n),l.style.minWidth="0.853em",f=.833/i):r.type==="large"?(m=(1e3+Sr)*Vn[r.size],h=(Vn[r.size]+o)/i,c=(Vn[r.size]+o+Ar)/i,l=Tr("sqrtSize"+r.size,c,m,o,n),l.style.minWidth="1.02em",f=1/i):(c=e+o+Ar,h=e+o,m=Math.floor(1e3*e+o)+Sr,l=Tr("sqrtTall",c,m,o,n),l.style.minWidth="0.742em",f=1.056),l.height=h,l.style.height=q(c),{span:l,advanceWidth:f,ruleWidth:(n.fontMetrics().sqrtRuleThickness+o)*i}},c0=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),su=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),d0=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Vn=[0,1.2,1.8,2.4,3],u0=function(e,n,a,r,i){if(e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle"),c0.has(e)||d0.has(e))return o0(e,n,!1,a,r,i);if(su.has(e))return l0(e,Vn[n],!1,a,r,i);throw new _("Illegal delimiter: '"+e+"'")},ou=[{type:"small",style:U.SCRIPTSCRIPT},{type:"small",style:U.SCRIPT},{type:"small",style:U.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],lu=[{type:"small",style:U.SCRIPTSCRIPT},{type:"small",style:U.SCRIPT},{type:"small",style:U.TEXT},{type:"stack"}],h0=[{type:"small",style:U.SCRIPTSCRIPT},{type:"small",style:U.SCRIPT},{type:"small",style:U.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],cu=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";var n=e.type;throw new Error("Add support for delim type '"+n+"' here.")},p0=function(e,n,a,r){for(var i=Math.min(2,3-r.style.size),o=i;o<a.length;o++){var l=a[o];if(l.type==="stack")break;var c=Wn(e,cu(l),"math"),h=c.height+c.depth;if(l.type==="small"){var m=r.havingBaseStyle(l.style);h*=m.sizeMultiplier}if(h>n)return l}return a[a.length-1]},ii=function(e,n,a,r,i,o){e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle");var l;d0.has(e)?l=ou:c0.has(e)?l=h0:l=lu;var c=p0(e,n,l,r);return c.type==="small"?tu(e,c.style,a,r,i,o):c.type==="large"?o0(e,c.size,a,r,i,o):l0(e,n,a,r,i,o)},Nr=function(e,n,a,r,i,o){var l=r.fontMetrics().axisHeight*r.sizeMultiplier,c=901,h=5/r.fontMetrics().ptPerEm,m=Math.max(n-l,a+l),f=Math.max(m/500*c,2*m-h);return ii(e,f,!0,r,i,o)},Ms={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},du=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Is(t){return"isMiddle"in t}function rr(t,e){var n=nr(t);if(n&&du.has(n.text))return n;throw n?new _("Invalid delimiter '"+n.text+"' after '"+e.funcName+"'",t):new _("Invalid delimiter type '"+t.type+"'",t)}B({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(t,e)=>{var n=rr(e[0],t);return{type:"delimsizing",mode:t.parser.mode,size:Ms[t.funcName].size,mclass:Ms[t.funcName].mclass,delim:n.text}},htmlBuilder:(t,e)=>t.delim==="."?E([t.mclass]):u0(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(Ge(t.delim,t.mode));var n=new R("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var a=q(Vn[t.size]);return n.setAttribute("minsize",a),n.setAttribute("maxsize",a),n}});function Es(t){if(!t.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}B({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=t.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new _("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:rr(e[0],t).text,color:n}}});B({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=rr(e[0],t),a=t.parser;++a.leftrightDepth;var r=a.parseExpression(!1);--a.leftrightDepth,a.expect("\\right",!1);var i=Q(a.parseFunction(),"leftright-right");return{type:"leftright",mode:a.mode,body:r,left:n.text,right:i.delim,rightColor:i.color}},htmlBuilder:(t,e)=>{Es(t);for(var n=ve(t.body,e,!0,["mopen","mclose"]),a=0,r=0,i=!1,o=0;o<n.length;o++){var l=n[o];Is(l)?i=!0:(a=Math.max(n[o].height,a),r=Math.max(n[o].depth,r))}a*=e.sizeMultiplier,r*=e.sizeMultiplier;var c;if(t.left==="."?c=Jn(e,["mopen"]):c=Nr(t.left,a,r,e,t.mode,["mopen"]),n.unshift(c),i)for(var h=1;h<n.length;h++){var m=n[h];if(Is(m)){var f=m.isMiddle;n[h]=Nr(f.delim,a,r,f.options,t.mode,[])}}var w;if(t.right===".")w=Jn(e,["mclose"]);else{var g=t.rightColor?e.withColor(t.rightColor):e;w=Nr(t.right,a,r,g,t.mode,["mclose"])}return n.push(w),E(["minner"],n,e)},mathmlBuilder:(t,e)=>{Es(t);var n=Fe(t.body,e);if(t.left!=="."){var a=new R("mo",[Ge(t.left,t.mode)]);a.setAttribute("fence","true"),n.unshift(a)}if(t.right!=="."){var r=new R("mo",[Ge(t.right,t.mode)]);r.setAttribute("fence","true"),t.rightColor&&r.setAttribute("mathcolor",t.rightColor),n.push(r)}return Bi(n)}});B({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var n=rr(e[0],t);if(!t.parser.leftrightDepth)throw new _("\\middle without preceding \\left",n);return{type:"middle",mode:t.parser.mode,delim:n.text}},htmlBuilder:(t,e)=>{var n;return t.delim==="."?n=Jn(e,[]):(n=u0(t.delim,1,e,t.mode,[]),n.isMiddle={delim:t.delim,options:e}),n},mathmlBuilder:(t,e)=>{var n=t.delim==="\\vert"||t.delim==="|"?Ge("|","text"):Ge(t.delim,t.mode),a=new R("mo",[n]);return a.setAttribute("fence","true"),a.setAttribute("lspace","0.05em"),a.setAttribute("rspace","0.05em"),a}});var ir=(t,e)=>{var n=In(K(t.body,e),e),a=t.label.slice(1),r=e.sizeMultiplier,i,o,l=$t(t.body);if(a==="sout")i=E(["stretchy","sout"]),i.height=e.fontMetrics().defaultRuleThickness/r,o=-.5*e.fontMetrics().xHeight;else if(a==="phase"){var c=se({number:.6,unit:"pt"},e),h=se({number:.35,unit:"ex"},e),m=e.havingBaseSizing();r=r/m.sizeMultiplier;var f=n.height+n.depth+c+h;n.style.paddingLeft=q(f/2+c);var w=Math.floor(1e3*f*r),g=ld(w),v=new gt([new Ot("phase",g)],{width:"400em",height:q(w/1e3),viewBox:"0 0 400000 "+w,preserveAspectRatio:"xMinYMin slice"});i=Bt(["hide-tail"],[v],e),i.style.height=q(f),o=n.depth+c+h}else{/cancel/.test(a)?l||n.classes.push("cancel-pad"):a==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var S,A,T=0;/box/.test(a)?(T=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),S=e.fontMetrics().fboxsep+(a==="colorbox"?0:T),A=S):a==="angl"?(T=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),S=4*T,A=Math.max(0,.25-n.depth)):(S=l?.2:0,A=S),i=Ud(n,a,S,A,e),/fbox|boxed|fcolorbox/.test(a)?(i.style.borderStyle="solid",i.style.borderWidth=q(T)):a==="angl"&&T!==.049&&(i.style.borderTopWidth=q(T),i.style.borderRightWidth=q(T)),o=n.depth+A,t.backgroundColor&&(i.style.backgroundColor=t.backgroundColor,t.borderColor&&(i.style.borderColor=t.borderColor))}var C;if(t.backgroundColor)C=X({positionType:"individualShift",children:[{type:"elem",elem:i,shift:o},{type:"elem",elem:n,shift:0}]});else{var O=/cancel|phase/.test(a)?["svg-align"]:[];C=X({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:i,shift:o,wrapperClasses:O}]})}return/cancel/.test(a)&&(C.height=n.height,C.depth=n.depth),/cancel/.test(a)&&!l?E(["mord","cancel-lap"],[C],e):E(["mord"],[C],e)},sr=(t,e)=>{var n,a=new R(t.label.includes("colorbox")?"mpadded":"menclose",[ee(t.body,e)]);switch(t.label){case"\\cancel":a.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":a.setAttribute("notation","downdiagonalstrike");break;case"\\phase":a.setAttribute("notation","phasorangle");break;case"\\sout":a.setAttribute("notation","horizontalstrike");break;case"\\fbox":a.setAttribute("notation","box");break;case"\\angl":a.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,a.setAttribute("width","+"+2*n+"pt"),a.setAttribute("height","+"+2*n+"pt"),a.setAttribute("lspace",n+"pt"),a.setAttribute("voffset",n+"pt"),t.label==="\\fcolorbox"){var r=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);a.setAttribute("style","border: "+q(r)+" solid "+t.borderColor)}break;case"\\xcancel":a.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&a.setAttribute("mathbackground",t.backgroundColor),a};B({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=Q(e[0],"color-token").color,o=e[1];return{type:"enclose",mode:a.mode,label:r,backgroundColor:i,body:o}},htmlBuilder:ir,mathmlBuilder:sr});B({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(t,e,n){var{parser:a,funcName:r}=t,i=Q(e[0],"color-token").color,o=Q(e[1],"color-token").color,l=e[2];return{type:"enclose",mode:a.mode,label:r,backgroundColor:o,borderColor:i,body:l}},htmlBuilder:ir,mathmlBuilder:sr});B({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\fbox",body:e[0]}}});B({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:ir,mathmlBuilder:sr});B({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t;n.mode==="math"&&n.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var r=e[0];return{type:"enclose",mode:n.mode,label:a,body:r}},htmlBuilder:ir,mathmlBuilder:sr});B({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"enclose",mode:n.mode,label:"\\angl",body:e[0]}}});var m0={};function st(t){for(var{type:e,names:n,props:a,handler:r,htmlBuilder:i,mathmlBuilder:o}=t,l={type:e,numArgs:a.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:r},c=0;c<n.length;++c)m0[n[c]]=l;i&&(Da[e]=i),o&&(Fa[e]=o)}var f0={};function p(t,e){f0[t]=e}class Le{constructor(e,n,a){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=n,this.end=a}static range(e,n){return n?!e||!e.loc||!n.loc||e.loc.lexer!==n.loc.lexer?null:new Le(e.loc.lexer,e.loc.start,n.loc.end):e&&e.loc}}class Be{constructor(e,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=n}range(e,n){return new Be(n,Le.range(this,e))}}function _s(t){var e=[];t.consumeSpaces();var n=t.fetch().text;for(n==="\\relax"&&(t.consume(),t.consumeSpaces(),n=t.fetch().text);n==="\\hline"||n==="\\hdashline";)t.consume(),e.push(n==="\\hdashline"),t.consumeSpaces(),n=t.fetch().text;return e}var or=t=>{var e=t.parser.settings;if(!e.displayMode)throw new _("{"+t.envName+"} can be used only in display mode.")},uu=new Set(["gather","gather*"]);function Hi(t){if(!t.includes("ed"))return!t.includes("*")}function Dt(t,e,n){var{hskipBeforeAndAfter:a,addJot:r,cols:i,arraystretch:o,colSeparationType:l,autoTag:c,singleRow:h,emptySingleRow:m,maxNumCols:f,leqno:w}=e;if(t.gullet.beginGroup(),h||t.gullet.macros.set("\\cr","\\\\\\relax"),!o){var g=t.gullet.expandMacroAsText("\\arraystretch");if(g==null)o=1;else if(o=parseFloat(g),!o||o<0)throw new _("Invalid \\arraystretch: "+g)}t.gullet.beginGroup();var v=[],S=[v],A=[],T=[],C=c!=null?[]:void 0;function O(){c&&t.gullet.macros.set("\\@eqnsw","1",!0)}function I(){C&&(t.gullet.macros.get("\\df@tag")?(C.push(t.subparse([new Be("\\df@tag")])),t.gullet.macros.set("\\df@tag",void 0,!0)):C.push(!!c&&t.gullet.macros.get("\\@eqnsw")==="1"))}for(O(),T.push(_s(t));;){var L=t.parseExpression(!1,h?"\\end":"\\\\");t.gullet.endGroup(),t.gullet.beginGroup();var D={type:"ordgroup",mode:t.mode,body:L};n&&(D={type:"styling",mode:t.mode,style:n,resetFont:!0,body:[D]}),v.push(D);var j=t.fetch().text;if(j==="&"){if(f&&v.length===f){if(h||l)throw new _("Too many tab characters: &",t.nextToken);t.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}t.consume()}else if(j==="\\end"){I(),v.length===1&&D.type==="styling"&&D.body.length===1&&D.body[0].type==="ordgroup"&&D.body[0].body.length===0&&(S.length>1||!m)&&S.pop(),T.length<S.length+1&&T.push([]);break}else if(j==="\\\\"){t.consume();var F=void 0;t.gullet.future().text!==" "&&(F=t.parseSizeGroup(!0)),A.push(F?F.value:null),I(),T.push(_s(t)),v=[],S.push(v),O()}else throw new _("Expected & or \\\\ or \\cr or \\end",t.nextToken)}return t.gullet.endGroup(),t.gullet.endGroup(),{type:"array",mode:t.mode,addJot:r,arraystretch:o,body:S,cols:i,rowGaps:A,hskipBeforeAndAfter:a,hLinesBeforeRow:T,colSeparationType:l,tags:C,leqno:w}}function Pi(t){return t.slice(0,1)==="d"?"display":"text"}var ot=function(e,n){var a,r,i=e.body.length,o=e.hLinesBeforeRow,l=0,c=new Array(i),h=[],m=Math.max(n.fontMetrics().arrayRuleWidth,n.minRuleThickness),f=1/n.fontMetrics().ptPerEm,w=5*f;if(e.colSeparationType&&e.colSeparationType==="small"){var g=n.havingStyle(U.SCRIPT).sizeMultiplier;w=.2778*(g/n.sizeMultiplier)}var v=e.colSeparationType==="CD"?se({number:3,unit:"ex"},n):12*f,S=3*f,A=e.arraystretch*v,T=.7*A,C=.3*A,O=0;function I(da){for(var ua=0;ua<da.length;++ua)ua>0&&(O+=.25),h.push({pos:O,isDashed:da[ua]})}for(I(o[0]),a=0;a<e.body.length;++a){var L=e.body[a],D=T,j=C;l<L.length&&(l=L.length);var F={cells:new Array(L.length),height:0,depth:0,pos:0};for(r=0;r<L.length;++r){var H=K(L[r],n);j<H.depth&&(j=H.depth),D<H.height&&(D=H.height),F.cells[r]=H}var V=e.rowGaps[a],te=0;V&&(te=se(V,n),te>0&&(te+=C,j<te&&(j=te),te=0)),e.addJot&&a<e.body.length-1&&(j+=S),F.height=D,F.depth=j,O+=D,F.pos=O,O+=j+te,c[a]=F,I(o[a+1])}var G=O/2+n.fontMetrics().axisHeight,Qe=e.cols||[],Se=[],_e,Ye,et=[];if(e.tags&&e.tags.some(da=>da))for(a=0;a<i;++a){var ct=c[a],Ve=ct.pos-G,Re=e.tags[a],Oe=void 0;Re===!0?Oe=E(["eqn-num"],[],n):Re===!1?Oe=E([],[],n):Oe=E([],ve(Re,n,!0),n),Oe.depth=ct.depth,Oe.height=ct.height,et.push({type:"elem",elem:Oe,shift:Ve})}for(r=0,Ye=0;r<l||Ye<Qe.length;++r,++Ye){for(var Ht,Ae=Qe[Ye],tt=!0;((an=Ae)==null?void 0:an.type)==="separator";){var an;if(tt||(_e=E(["arraycolsep"],[]),_e.style.width=q(n.fontMetrics().doubleRuleSep),Se.push(_e)),Ae.separator==="|"||Ae.separator===":"){var zn=Ae.separator==="|"?"solid":"dashed",dt=E(["vertical-separator"],[],n);dt.style.height=q(O),dt.style.borderRightWidth=q(m),dt.style.borderRightStyle=zn,dt.style.margin="0 "+q(-m/2);var Dn=O-G;Dn&&(dt.style.verticalAlign=q(-Dn)),Se.push(dt)}else throw new _("Invalid separator type: "+Ae.separator);Ye++,Ae=Qe[Ye],tt=!1}if(!(r>=l)){var Tt=void 0;if(r>0||e.hskipBeforeAndAfter){var oa,Y;Tt=(oa=(Y=Ae)==null?void 0:Y.pregap)!=null?oa:w,Tt!==0&&(_e=E(["arraycolsep"],[]),_e.style.width=q(Tt),Se.push(_e))}var re=[];for(a=0;a<i;++a){var me=c[a],be=me.cells[r];if(be){var He=me.pos-G;be.depth=me.depth,be.height=me.height,re.push({type:"elem",elem:be,shift:He})}}var hr=X({positionType:"individualShift",children:re}),pr=E(["col-align-"+(((Ht=Ae)==null?void 0:Ht.align)||"c")],[hr]);if(Se.push(pr),r<l-1||e.hskipBeforeAndAfter){var la,rs;Tt=(la=(rs=Ae)==null?void 0:rs.postgap)!=null?la:w,Tt!==0&&(_e=E(["arraycolsep"],[]),_e.style.width=q(Tt),Se.push(_e))}}}var ca=E(["mtable"],Se);if(h.length>0){for(var bl=Mn("hline",n,m),gl=Mn("hdashline",n,m),mr=[{type:"elem",elem:ca,shift:0}];h.length>0;){var is=h.pop(),ss=is.pos-G;is.isDashed?mr.push({type:"elem",elem:gl,shift:ss}):mr.push({type:"elem",elem:bl,shift:ss})}ca=X({positionType:"individualShift",children:mr})}if(et.length===0)return E(["mord"],[ca],n);var yl=X({positionType:"individualShift",children:et}),wl=E(["tag"],[yl],n);return At([ca,wl])},hu={c:"center ",l:"left ",r:"right "},lt=function(e,n){for(var a=[],r=new R("mtd",[],["mtr-glue"]),i=new R("mtd",[],["mml-eqn-num"]),o=0;o<e.body.length;o++){for(var l=e.body[o],c=[],h=0;h<l.length;h++)c.push(new R("mtd",[ee(l[h],n)]));e.tags&&e.tags[o]&&(c.unshift(r),c.push(r),e.leqno?c.unshift(i):c.push(i)),a.push(new R("mtr",c))}var m=new R("mtable",a),f=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);m.setAttribute("rowspacing",q(f));var w="",g="";if(e.cols&&e.cols.length>0){var v=e.cols,S="",A=!1,T=0,C=v.length;v[0].type==="separator"&&(w+="top ",T=1),v[v.length-1].type==="separator"&&(w+="bottom ",C-=1);for(var O=T;O<C;O++){var I=v[O];I.type==="align"?(g+=hu[I.align],A&&(S+="none "),A=!0):I.type==="separator"&&A&&(S+=I.separator==="|"?"solid ":"dashed ",A=!1)}m.setAttribute("columnalign",g.trim()),/[sd]/.test(S)&&m.setAttribute("columnlines",S.trim())}if(e.colSeparationType==="align"){for(var L=e.cols||[],D="",j=1;j<L.length;j++)D+=j%2?"0em ":"1em ";m.setAttribute("columnspacing",D.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?m.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?m.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?m.setAttribute("columnspacing","0.5em"):m.setAttribute("columnspacing","1em");var F="",H=e.hLinesBeforeRow;w+=H[0].length>0?"left ":"",w+=H[H.length-1].length>0?"right ":"";for(var V=1;V<H.length-1;V++)F+=H[V].length===0?"none ":H[V][0]?"dashed ":"solid ";return/[sd]/.test(F)&&m.setAttribute("rowlines",F.trim()),w!==""&&(m=new R("menclose",[m]),m.setAttribute("notation",w.trim())),e.arraystretch&&e.arraystretch<1&&(m=new R("mstyle",[m]),m.setAttribute("scriptlevel","1")),m},v0=function(e,n){e.envName.includes("ed")||or(e);var a=[],r=e.envName.includes("at")?"alignat":"align",i=e.envName==="split",o=Dt(e.parser,{cols:a,addJot:!0,autoTag:i?void 0:Hi(e.envName),emptySingleRow:!0,colSeparationType:r,maxNumCols:i?2:void 0,leqno:e.parser.settings.leqno},"display"),l=0,c=0,h={type:"ordgroup",mode:e.mode,body:[]};if(n[0]&&n[0].type==="ordgroup"){for(var m="",f=0;f<n[0].body.length;f++){var w=Q(n[0].body[f],"textord");m+=w.text}l=Number(m),c=l*2}var g=!c;o.body.forEach(function(T){for(var C=1;C<T.length;C+=2){var O=Q(T[C],"styling"),I=Q(O.body[0],"ordgroup");I.body.unshift(h)}if(g)c<T.length&&(c=T.length);else{var L=T.length/2;if(l<L)throw new _("Too many math in a row: "+("expected "+l+", but got "+L),T[0])}});for(var v=0;v<c;++v){var S="r",A=0;v%2===1?S="l":v>0&&g&&(A=1),a[v]={type:"align",align:S,pregap:A,postgap:0}}return o.colSeparationType=g?"align":"alignat",o};st({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var n=nr(e[0]),a=n?[e[0]]:Q(e[0],"ordgroup").body,r=a.map(function(o){var l=tr(o),c=l.text;if("lcr".includes(c))return{type:"align",align:c};if(c==="|")return{type:"separator",separator:"|"};if(c===":")return{type:"separator",separator:":"};throw new _("Unknown column alignment: "+c,o)}),i={cols:r,hskipBeforeAndAfter:!0,maxNumCols:r.length};return Dt(t.parser,i,Pi(t.envName))},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],n="c",a={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(t.envName.charAt(t.envName.length-1)==="*"){var r=t.parser;if(r.consumeSpaces(),r.fetch().text==="["){if(r.consume(),r.consumeSpaces(),n=r.fetch().text,!"lcr".includes(n))throw new _("Expected l or c or r",r.nextToken);r.consume(),r.consumeSpaces(),r.expect("]"),r.consume(),a.cols=[{type:"align",align:n}]}}var i=Dt(t.parser,a,Pi(t.envName)),o=Math.max(0,...i.body.map(l=>l.length));return i.cols=new Array(o).fill({type:"align",align:n}),e?{type:"leftright",mode:t.mode,body:[i],left:e[0],right:e[1],rightColor:void 0}:i},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},n=Dt(t.parser,e,"script");return n.colSeparationType="small",n},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var n=nr(e[0]),a=n?[e[0]]:Q(e[0],"ordgroup").body,r=a.map(function(l){var c=tr(l),h=c.text;if("lc".includes(h))return{type:"align",align:h};throw new _("Unknown column alignment: "+h,l)});if(r.length>1)throw new _("{subarray} can contain only one column");var i={cols:r,hskipBeforeAndAfter:!1,arraystretch:.5},o=Dt(t.parser,i,"script");if(o.body.length>0&&o.body[0].length>1)throw new _("{subarray} can contain only one column");return o},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=Dt(t.parser,e,Pi(t.envName));return{type:"leftright",mode:t.mode,body:[n],left:t.envName.includes("r")?".":"\\{",right:t.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:v0,htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){uu.has(t.envName)&&or(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:Hi(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return Dt(t.parser,e,"display")},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:v0,htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){or(t);var e={autoTag:Hi(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return Dt(t.parser,e,"display")},htmlBuilder:ot,mathmlBuilder:lt});st({type:"array",names:["CD"],props:{numArgs:0},handler(t){return or(t),Jd(t.parser)},htmlBuilder:ot,mathmlBuilder:lt});p("\\nonumber","\\gdef\\@eqnsw{0}");p("\\notag","\\nonumber");B({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(t,e){throw new _(t.funcName+" valid only within array environment")}});var Rs=m0;B({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];if(r.type!=="ordgroup")throw new _("Invalid environment name",r);for(var i="",o=0;o<r.body.length;++o)i+=Q(r.body[o],"textord").text;if(a==="\\begin"){if(!Rs.hasOwnProperty(i))throw new _("No such environment: "+i,r);var l=Rs[i],{args:c,optArgs:h}=n.parseArguments("\\begin{"+i+"}",l),m={mode:n.mode,envName:i,parser:n},f=l.handler(m,c,h);n.expect("\\end",!1);var w=n.nextToken,g=Q(n.parseFunction(),"environment");if(g.name!==i)throw new _("Mismatch: \\begin{"+i+"} matched by \\end{"+g.name+"}",w);return f}return{type:"environment",mode:n.mode,name:i,nameGroup:r}}});var b0=(t,e)=>{var n=t.font,a=e.withFont(n);return K(t.body,a)},g0=(t,e)=>{var n=t.font,a=e.withFont(n);return ee(t.body,a)},qs={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};B({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=Ha(e[0]),i=a;return i in qs&&(i=qs[i]),{type:"font",mode:n.mode,font:i.slice(1),body:r}},htmlBuilder:b0,mathmlBuilder:g0});B({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"mclass",mode:n.mode,mclass:ar(a),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:a}],isCharacterBox:$t(a)}}});B({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,breakOnTokenText:r}=t,{mode:i}=n,o=n.parseExpression(!0,r);return{type:"font",mode:i,font:"math"+a.slice(1),body:{type:"ordgroup",mode:n.mode,body:o}}},htmlBuilder:b0,mathmlBuilder:g0});var pu=(t,e)=>{var n=e.style,a=n.fracNum(),r=n.fracDen(),i;i=e.havingStyle(a);var o=K(t.numer,i,e);if(t.continued){var l=8.5/e.fontMetrics().ptPerEm,c=3.5/e.fontMetrics().ptPerEm;o.height=o.height<l?l:o.height,o.depth=o.depth<c?c:o.depth}i=e.havingStyle(r);var h=K(t.denom,i,e),m,f,w;t.hasBarLine?(t.barSize?(f=se(t.barSize,e),m=Mn("frac-line",e,f)):m=Mn("frac-line",e),f=m.height,w=m.height):(m=null,f=0,w=e.fontMetrics().defaultRuleThickness);var g,v,S;n.size===U.DISPLAY.size?(g=e.fontMetrics().num1,f>0?v=3*w:v=7*w,S=e.fontMetrics().denom1):(f>0?(g=e.fontMetrics().num2,v=w):(g=e.fontMetrics().num3,v=3*w),S=e.fontMetrics().denom2);var A;if(m){var C=e.fontMetrics().axisHeight;g-o.depth-(C+.5*f)<v&&(g+=v-(g-o.depth-(C+.5*f))),C-.5*f-(h.height-S)<v&&(S+=v-(C-.5*f-(h.height-S)));var O=-(C-.5*f);A=X({positionType:"individualShift",children:[{type:"elem",elem:h,shift:S},{type:"elem",elem:m,shift:O},{type:"elem",elem:o,shift:-g}]})}else{var T=g-o.depth-(h.height-S);T<v&&(g+=.5*(v-T),S+=.5*(v-T)),A=X({positionType:"individualShift",children:[{type:"elem",elem:h,shift:S},{type:"elem",elem:o,shift:-g}]})}i=e.havingStyle(n),A.height*=i.sizeMultiplier/e.sizeMultiplier,A.depth*=i.sizeMultiplier/e.sizeMultiplier;var I;n.size===U.DISPLAY.size?I=e.fontMetrics().delim1:n.size===U.SCRIPTSCRIPT.size?I=e.havingStyle(U.SCRIPT).fontMetrics().delim2:I=e.fontMetrics().delim2;var L,D;return t.leftDelim==null?L=Jn(e,["mopen"]):L=ii(t.leftDelim,I,!0,e.havingStyle(n),t.mode,["mopen"]),t.continued?D=E([]):t.rightDelim==null?D=Jn(e,["mclose"]):D=ii(t.rightDelim,I,!0,e.havingStyle(n),t.mode,["mclose"]),E(["mord"].concat(i.sizingClasses(e)),[L,E(["mfrac"],[A]),D],e)},mu=(t,e)=>{var n=new R("mfrac",[ee(t.numer,e),ee(t.denom,e)]);if(!t.hasBarLine)n.setAttribute("linethickness","0px");else if(t.barSize){var a=se(t.barSize,e);n.setAttribute("linethickness",q(a))}if(t.leftDelim!=null||t.rightDelim!=null){var r=[];if(t.leftDelim!=null){var i=new R("mo",[new he(t.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),r.push(i)}if(r.push(n),t.rightDelim!=null){var o=new R("mo",[new he(t.rightDelim.replace("\\",""))]);o.setAttribute("fence","true"),r.push(o)}return Bi(r)}return n},y0=(t,e)=>{if(!e)return t;var n={type:"styling",mode:t.mode,style:e,body:[t]};return n};B({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=e[1],o,l=null,c=null;switch(a){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":o=!0;break;case"\\\\atopfrac":o=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":o=!1,l="(",c=")";break;case"\\\\bracefrac":o=!1,l="\\{",c="\\}";break;case"\\\\brackfrac":o=!1,l="[",c="]";break;default:throw new Error("Unrecognized genfrac command")}var h=a==="\\cfrac",m=null;return h||a.startsWith("\\d")?m="display":a.startsWith("\\t")&&(m="text"),y0({type:"genfrac",mode:n.mode,numer:r,denom:i,continued:h,hasBarLine:o,leftDelim:l,rightDelim:c,barSize:null},m)},htmlBuilder:pu,mathmlBuilder:mu});B({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(t){var{parser:e,funcName:n,token:a}=t,r;switch(n){case"\\over":r="\\frac";break;case"\\choose":r="\\binom";break;case"\\atop":r="\\\\atopfrac";break;case"\\brace":r="\\\\bracefrac";break;case"\\brack":r="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:r,token:a}}});var Ls=["display","text","script","scriptscript"],Os=function(e){var n=null;return e.length>0&&(n=e,n=n==="."?null:n),n};B({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(t,e){var{parser:n}=t,a=e[4],r=e[5],i=Ha(e[0]),o=i.type==="atom"&&i.family==="open"?Os(i.text):null,l=Ha(e[1]),c=l.type==="atom"&&l.family==="close"?Os(l.text):null,h=Q(e[2],"size"),m,f=null;h.isBlank?m=!0:(f=h.value,m=f.number>0);var w=null,g=e[3];if(g.type==="ordgroup"){if(g.body.length>0){var v=Q(g.body[0],"textord");w=Ls[Number(v.text)]}}else g=Q(g,"textord"),w=Ls[Number(g.text)];return y0({type:"genfrac",mode:n.mode,numer:a,denom:r,continued:!1,hasBarLine:m,barSize:f,leftDelim:o,rightDelim:c},w)}});B({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(t,e){var{parser:n,funcName:a,token:r}=t;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:Q(e[0],"size").value,token:r}}});B({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0],i=Q(e[1],"infix").size;if(!i)throw new Error("\\\\abovefrac expected size, but got "+String(i));var o=e[2],l=i.number>0;return{type:"genfrac",mode:n.mode,numer:r,denom:o,continued:!1,hasBarLine:l,barSize:i,leftDelim:null,rightDelim:null}}});var w0=(t,e)=>{var n=e.style,a,r;t.type==="supsub"?(a=t.sup?K(t.sup,e.havingStyle(n.sup()),e):K(t.sub,e.havingStyle(n.sub()),e),r=Q(t.base,"horizBrace")):r=Q(t,"horizBrace");var i=K(r.base,e.havingBaseStyle(U.DISPLAY)),o=er(r,e),l;if(r.isOver?l=X({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:o,wrapperClasses:["svg-align"]}]}):l=X({positionType:"bottom",positionData:i.depth+.1+o.height,children:[{type:"elem",elem:o,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),a){var c=E(["minner",r.isOver?"mover":"munder"],[l],e);r.isOver?l=X({positionType:"firstBaseline",children:[{type:"elem",elem:c},{type:"kern",size:.2},{type:"elem",elem:a}]}):l=X({positionType:"bottom",positionData:c.depth+.2+a.height+a.depth,children:[{type:"elem",elem:a},{type:"kern",size:.2},{type:"elem",elem:c}]})}return E(["minner",r.isOver?"mover":"munder"],[l],e)},fu=(t,e)=>{var n=Ja(t.label);return new R(t.isOver?"mover":"munder",[ee(t.base,e),n])};B({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(t,e){var{parser:n,funcName:a}=t;return{type:"horizBrace",mode:n.mode,label:a,isOver:a.includes("\\over"),base:e[0]}},htmlBuilder:w0,mathmlBuilder:fu});B({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[1],r=Q(e[0],"url").url;return n.settings.isTrusted({command:"\\href",url:r})?{type:"href",mode:n.mode,href:r,body:ue(a)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var n=ve(t.body,e,!1);return Cd(t.href,[],n,e)},mathmlBuilder:(t,e)=>{var n=zt(t.body,e);return n instanceof R||(n=new R("mrow",[n])),n.setAttribute("href",t.href),n}});B({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=Q(e[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:a}))return n.formatUnsupportedCmd("\\url");for(var r=[],i=0;i<a.length;i++){var o=a[i];o==="~"&&(o="\\textasciitilde"),r.push({type:"textord",mode:"text",text:o})}var l={type:"text",mode:n.mode,font:"\\texttt",body:r};return{type:"href",mode:n.mode,href:a,body:ue(l)}}});B({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(t,e){var{parser:n}=t;return{type:"hbox",mode:n.mode,body:ue(e[0])}},htmlBuilder(t,e){var n=ve(t.body,e.withFont(""),!1);return At(n)},mathmlBuilder(t,e){return new R("mrow",Fe(t.body,e.withFont("")))}});B({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a,token:r}=t,i=Q(e[0],"raw").string,o=e[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var l,c={};switch(a){case"\\htmlClass":c.class=i,l={command:"\\htmlClass",class:i};break;case"\\htmlId":c.id=i,l={command:"\\htmlId",id:i};break;case"\\htmlStyle":c.style=i,l={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var h=i.split(","),m=0;m<h.length;m++){var f=h[m],w=f.indexOf("=");if(w<0)throw new _("\\htmlData key/value '"+f+"' missing equals sign");var g=f.slice(0,w),v=f.slice(w+1);c["data-"+g.trim()]=v}l={command:"\\htmlData",attributes:c};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(l)?{type:"html",mode:n.mode,attributes:c,body:ue(o)}:n.formatUnsupportedCmd(a)},htmlBuilder:(t,e)=>{var n=ve(t.body,e,!1),a=["enclosing"];t.attributes.class&&a.push(...t.attributes.class.trim().split(/\s+/));var r=E(a,n,e);for(var i in t.attributes)i!=="class"&&t.attributes.hasOwnProperty(i)&&r.setAttribute(i,t.attributes[i]);return r},mathmlBuilder:(t,e)=>zt(t.body,e)});B({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"htmlmathml",mode:n.mode,html:ue(e[0]),mathml:ue(e[1])}},htmlBuilder:(t,e)=>{var n=ve(t.html,e,!1);return At(n)},mathmlBuilder:(t,e)=>zt(t.mathml,e)});var Cr=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var n=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!n)throw new _("Invalid size: '"+e+"' in \\includegraphics");var a={number:+(n[1]+n[2]),unit:n[3]};if(!Bo(a))throw new _("Invalid unit: '"+a.unit+"' in \\includegraphics.");return a};B({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(t,e,n)=>{var{parser:a}=t,r={number:0,unit:"em"},i={number:.9,unit:"em"},o={number:0,unit:"em"},l="";if(n[0])for(var c=Q(n[0],"raw").string,h=c.split(","),m=0;m<h.length;m++){var f=h[m].split("=");if(f.length===2){var w=f[1].trim();switch(f[0].trim()){case"alt":l=w;break;case"width":r=Cr(w);break;case"height":i=Cr(w);break;case"totalheight":o=Cr(w);break;default:throw new _("Invalid key: '"+f[0]+"' in \\includegraphics.")}}}var g=Q(e[0],"url").url;return l===""&&(l=g,l=l.replace(/^.*[\\/]/,""),l=l.substring(0,l.lastIndexOf("."))),a.settings.isTrusted({command:"\\includegraphics",url:g})?{type:"includegraphics",mode:a.mode,alt:l,width:r,height:i,totalheight:o,src:g}:a.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var n=se(t.height,e),a=0;t.totalheight.number>0&&(a=se(t.totalheight,e)-n);var r=0;t.width.number>0&&(r=se(t.width,e));var i={height:q(n+a)};r>0&&(i.width=q(r)),a>0&&(i.verticalAlign=q(-a));var o=new vd(t.src,t.alt,i);return o.height=n,o.depth=a,o},mathmlBuilder:(t,e)=>{var n=new R("mglyph",[]);n.setAttribute("alt",t.alt);var a=se(t.height,e),r=0;if(t.totalheight.number>0&&(r=se(t.totalheight,e)-a,n.setAttribute("valign",q(-r))),n.setAttribute("height",q(a+r)),t.width.number>0){var i=se(t.width,e);n.setAttribute("width",q(i))}return n.setAttribute("src",t.src),n}});B({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=Q(e[0],"size");if(n.settings.strict){var i=a[1]==="m",o=r.value.unit==="mu";i?(o||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" supports only mu units, "+("not "+r.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" works only in math mode")):o&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:r.value}},htmlBuilder(t,e){return jo(t.dimension,e)},mathmlBuilder(t,e){var n=se(t.dimension,e);return new Vo(n)}});B({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"lap",mode:n.mode,alignment:a.slice(5),body:r}},htmlBuilder:(t,e)=>{var n;t.alignment==="clap"?(n=E([],[K(t.body,e)]),n=E(["inner"],[n],e)):n=E(["inner"],[K(t.body,e)]);var a=E(["fix"],[]),r=E([t.alignment],[n,a],e),i=E(["strut"]);return i.style.height=q(r.height+r.depth),r.depth&&(i.style.verticalAlign=q(-r.depth)),r.children.unshift(i),r=E(["thinbox"],[r],e),E(["mord","vbox"],[r],e)},mathmlBuilder:(t,e)=>{var n=new R("mpadded",[ee(t.body,e)]);if(t.alignment!=="rlap"){var a=t.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",a+"width")}return n.setAttribute("width","0px"),n}});B({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){var{funcName:n,parser:a}=t,r=a.mode;a.switchMode("math");var i=n==="\\("?"\\)":"$",o=a.parseExpression(!1,i);return a.expect(i),a.switchMode(r),{type:"styling",mode:a.mode,style:"text",resetFont:!0,body:o}}});B({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){throw new _("Mismatched "+t.funcName)}});var Bs=(t,e)=>{switch(e.style.size){case U.DISPLAY.size:return t.display;case U.TEXT.size:return t.text;case U.SCRIPT.size:return t.script;case U.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};B({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(t,e)=>{var{parser:n}=t;return{type:"mathchoice",mode:n.mode,display:ue(e[0]),text:ue(e[1]),script:ue(e[2]),scriptscript:ue(e[3])}},htmlBuilder:(t,e)=>{var n=Bs(t,e),a=ve(n,e,!1);return At(a)},mathmlBuilder:(t,e)=>{var n=Bs(t,e);return zt(n,e)}});var x0=(t,e,n,a,r,i,o)=>{t=E([],[t]);var l=n&&$t(n),c,h;if(e){var m=K(e,a.havingStyle(r.sup()),a);h={elem:m,kern:Math.max(a.fontMetrics().bigOpSpacing1,a.fontMetrics().bigOpSpacing3-m.depth)}}if(n){var f=K(n,a.havingStyle(r.sub()),a);c={elem:f,kern:Math.max(a.fontMetrics().bigOpSpacing2,a.fontMetrics().bigOpSpacing4-f.height)}}var w;if(h&&c){var g=a.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+t.depth+o;w=X({positionType:"bottom",positionData:g,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:q(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:q(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else if(c){var v=t.height-o;w=X({positionType:"top",positionData:v,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:q(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t}]})}else if(h){var S=t.depth+o;w=X({positionType:"bottom",positionData:S,children:[{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:q(i)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]})}else return t;var A=[w];if(c&&i!==0&&!l){var T=E(["mspace"],[],a);T.style.marginRight=q(i),A.unshift(T)}return E(["mop","op-limits"],A,a)},k0=new Set(["\\smallint"]),On=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=Q(t.base,"op"),r=!0):i=Q(t,"op");var o=e.style,l=!1;o.size===U.DISPLAY.size&&i.symbol&&!k0.has(i.name)&&(l=!0);var c,h;if(i.symbol){var m=l?"Size2-Regular":"Size1-Regular",f="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(f=i.name.slice(1),i.name=f==="oiint"?"\\iint":"\\iiint"),c=Me(i.name,m,"math",e,["mop","op-symbol",l?"large-op":"small-op"]),h=c.italic,f.length>0){var w=Uo(f+"Size"+(l?"2":"1"),e);c=X({positionType:"individualShift",children:[{type:"elem",elem:c,shift:0},{type:"elem",elem:w,shift:l?.08:0}]}),i.name="\\"+f,c.classes.unshift("mop"),c.italic=h}}else if(i.body){var g=ve(i.body,e,!0);g.length===1&&g[0]instanceof ze?(c=g[0],c.classes[0]="mop"):c=E(["mop"],g,e)}else{for(var v=[],S=1;S<i.name.length;S++)v.push(Li(i.name[S],i.mode,e));c=E(["mop"],v,e)}var A=0,T=0;if((c instanceof ze||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var C;A=(c.height-c.depth)/2-e.fontMetrics().axisHeight,T=(C=c.italic)!=null?C:0}return r?x0(c,n,a,e,o,T,A):(A&&(c.style.position="relative",c.style.top=q(A)),c)},sa=(t,e)=>{var n;if(t.symbol)n=new R("mo",[Ge(t.name,t.mode)]),k0.has(t.name)&&n.setAttribute("largeop","false");else if(t.body)n=new R("mo",Fe(t.body,e));else{n=new R("mi",[new he(t.name.slice(1))]);var a=new R("mo",[Ge("⁡","text")]);t.parentIsSupSub?n=new R("mrow",[n,a]):n=Yo([n,a])}return n},vu={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};B({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=a;return r.length===1&&(r=vu[r]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:On,mathmlBuilder:sa});B({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:ue(a)}},htmlBuilder:On,mathmlBuilder:sa});var bu={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};B({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:On,mathmlBuilder:sa});B({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(t){var{parser:e,funcName:n}=t;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:On,mathmlBuilder:sa});B({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(t){var{parser:e,funcName:n}=t,a=n;return a.length===1&&(a=bu[a]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:On,mathmlBuilder:sa});var $0=(t,e)=>{var n,a,r=!1,i;t.type==="supsub"?(n=t.sup,a=t.sub,i=Q(t.base,"operatorname"),r=!0):i=Q(t,"operatorname");var o;if(i.body.length>0){for(var l=i.body.map(f=>{var w="text"in f?f.text:void 0;return typeof w=="string"?{type:"textord",mode:f.mode,text:w}:f}),c=ve(l,e.withFont("mathrm"),!0),h=0;h<c.length;h++){var m=c[h];m instanceof ze&&(m.text=m.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}o=E(["mop"],c,e)}else o=E(["mop"],[],e);return r?x0(o,n,a,e,e.style,0,0):o},gu=(t,e)=>{for(var n=Fe(t.body,e.withFont("mathrm")),a=!0,r=0;r<n.length;r++){var i=n[r];if(!(i instanceof Vo))if(i instanceof R)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var o=i.children[0];i.children.length===1&&o instanceof he?o.text=o.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):a=!1;break}default:a=!1}else a=!1}if(a){var l=n.map(m=>m.toText()).join("");n=[new he(l)]}var c=new R("mi",n);c.setAttribute("mathvariant","normal");var h=new R("mo",[Ge("⁡","text")]);return t.parentIsSupSub?new R("mrow",[c,h]):Yo([c,h])};B({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(t,e)=>{var{parser:n,funcName:a}=t,r=e[0];return{type:"operatorname",mode:n.mode,body:ue(r),alwaysHandleSupSub:a==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:$0,mathmlBuilder:gu});p("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");nn({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?At(ve(t.body,e,!1)):E(["mord"],ve(t.body,e,!0),e)},mathmlBuilder(t,e){return zt(t.body,e,!0)}});B({type:"overline",names:["\\overline"],props:{numArgs:1},handler(t,e){var{parser:n}=t,a=e[0];return{type:"overline",mode:n.mode,body:a}},htmlBuilder(t,e){var n=K(t.body,e.havingCrampedStyle()),a=Mn("overline-line",e),r=e.fontMetrics().defaultRuleThickness,i=X({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*r},{type:"elem",elem:a},{type:"kern",size:r}]});return E(["mord","overline"],[i],e)},mathmlBuilder(t,e){var n=new R("mo",[new he("‾")]);n.setAttribute("stretchy","true");var a=new R("mover",[ee(t.body,e),n]);return a.setAttribute("accent","true"),a}});B({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"phantom",mode:n.mode,body:ue(a)}},htmlBuilder:(t,e)=>{var n=ve(t.body,e.withPhantom(),!1);return At(n)},mathmlBuilder:(t,e)=>{var n=Fe(t.body,e);return new R("mphantom",n)}});p("\\hphantom","\\smash{\\phantom{#1}}");B({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:n}=t,a=e[0];return{type:"vphantom",mode:n.mode,body:a}},htmlBuilder:(t,e)=>{var n=E(["inner"],[K(t.body,e.withPhantom())]),a=E(["fix"],[]);return E(["mord","rlap"],[n,a],e)},mathmlBuilder:(t,e)=>{var n=Fe(ue(t.body),e),a=new R("mphantom",n),r=new R("mpadded",[a]);return r.setAttribute("width","0px"),r}});B({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(t,e){var{parser:n}=t,a=Q(e[0],"size").value,r=e[1];return{type:"raisebox",mode:n.mode,dy:a,body:r}},htmlBuilder(t,e){var n=K(t.body,e),a=se(t.dy,e);return X({positionType:"shift",positionData:-a,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new R("mpadded",[ee(t.body,e)]),a=t.dy.number+t.dy.unit;return n.setAttribute("voffset",a),n}});B({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(t){var{parser:e}=t;return{type:"internal",mode:e.mode}}});B({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(t,e,n){var{parser:a}=t,r=n[0],i=Q(e[0],"size"),o=Q(e[1],"size");return{type:"rule",mode:a.mode,shift:r&&Q(r,"size").value,width:i.value,height:o.value}},htmlBuilder(t,e){var n=E(["mord","rule"],[],e),a=se(t.width,e),r=se(t.height,e),i=t.shift?se(t.shift,e):0;return n.style.borderRightWidth=q(a),n.style.borderTopWidth=q(r),n.style.bottom=q(i),n.width=a,n.height=r+i,n.depth=-i,n.maxFontSize=r*1.125*e.sizeMultiplier,n},mathmlBuilder(t,e){var n=se(t.width,e),a=se(t.height,e),r=t.shift?se(t.shift,e):0,i=e.color&&e.getColor()||"black",o=new R("mspace");o.setAttribute("mathbackground",i),o.setAttribute("width",q(n)),o.setAttribute("height",q(a));var l=new R("mpadded",[o]);return r>=0?l.setAttribute("height",q(r)):(l.setAttribute("height",q(r)),l.setAttribute("depth",q(-r))),l.setAttribute("voffset",q(r)),l}});function S0(t,e,n){for(var a=ve(t,e,!1),r=e.sizeMultiplier/n.sizeMultiplier,i=0;i<a.length;i++){var o=a[i].classes.indexOf("sizing");o<0?Array.prototype.push.apply(a[i].classes,e.sizingClasses(n)):a[i].classes[o+1]==="reset-size"+e.size&&(a[i].classes[o+1]="reset-size"+n.size),a[i].height*=r,a[i].depth*=r}return At(a)}var zs=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],yu=(t,e)=>{var n=e.havingSize(t.size);return S0(t.body,n,e)};B({type:"sizing",names:zs,props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!1,n);return{type:"sizing",mode:r.mode,size:zs.indexOf(a)+1,body:i}},htmlBuilder:yu,mathmlBuilder:(t,e)=>{var n=e.havingSize(t.size),a=Fe(t.body,n),r=new R("mstyle",a);return r.setAttribute("mathsize",q(n.sizeMultiplier)),r}});B({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(t,e,n)=>{var{parser:a}=t,r=!1,i=!1,o=n[0]&&Q(n[0],"ordgroup");if(o)for(var l,c=0;c<o.body.length;++c){var h=o.body[c];if(l=tr(h).text,l==="t")r=!0;else if(l==="b")i=!0;else{r=!1,i=!1;break}}else r=!0,i=!0;var m=e[0];return{type:"smash",mode:a.mode,body:m,smashHeight:r,smashDepth:i}},htmlBuilder:(t,e)=>{var n=E([],[K(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return n;if(t.smashHeight&&(n.height=0),t.smashDepth&&(n.depth=0),t.smashHeight&&t.smashDepth)return E(["mord","smash"],[n],e);if(n.children)for(var a=0;a<n.children.length;a++)t.smashHeight&&(n.children[a].height=0),t.smashDepth&&(n.children[a].depth=0);var r=X({positionType:"firstBaseline",children:[{type:"elem",elem:n}]});return E(["mord"],[r],e)},mathmlBuilder:(t,e)=>{var n=new R("mpadded",[ee(t.body,e)]);return t.smashHeight&&n.setAttribute("height","0px"),t.smashDepth&&n.setAttribute("depth","0px"),n}});B({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,n){var{parser:a}=t,r=n[0],i=e[0];return{type:"sqrt",mode:a.mode,body:i,index:r}},htmlBuilder(t,e){var n=K(t.body,e.havingCrampedStyle());n.height===0&&(n.height=e.fontMetrics().xHeight),n=In(n,e);var a=e.fontMetrics(),r=a.defaultRuleThickness,i=r;e.style.id<U.TEXT.id&&(i=e.fontMetrics().xHeight);var o=r+i/4,l=n.height+n.depth+o+r,{span:c,ruleWidth:h,advanceWidth:m}=iu(l,e),f=c.height-h;f>n.height+n.depth+o&&(o=(o+f-n.height-n.depth)/2);var w=c.height-n.height-o-h;n.style.paddingLeft=q(m);var g=X({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+w)},{type:"elem",elem:c},{type:"kern",size:h}]});if(t.index){var v=e.havingStyle(U.SCRIPTSCRIPT),S=K(t.index,v,e),A=.6*(g.height-g.depth),T=X({positionType:"shift",positionData:-A,children:[{type:"elem",elem:S}]}),C=E(["root"],[T]);return E(["mord","sqrt"],[C,g],e)}else return E(["mord","sqrt"],[g],e)},mathmlBuilder(t,e){var{body:n,index:a}=t;return a?new R("mroot",[ee(n,e),ee(a,e)]):new R("msqrt",[ee(n,e)])}});var si={display:U.DISPLAY,text:U.TEXT,script:U.SCRIPT,scriptscript:U.SCRIPTSCRIPT};function wu(t){return t in si}B({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t,e){var{breakOnTokenText:n,funcName:a,parser:r}=t,i=r.parseExpression(!0,n),o=a.slice(1,a.length-5);if(!wu(o))throw new Error("Unknown style: "+o);return{type:"styling",mode:r.mode,style:o,body:i}},htmlBuilder(t,e){var n=si[t.style],a=e.havingStyle(n);return t.resetFont&&(a=a.withFont("")),S0(t.body,a,e)},mathmlBuilder(t,e){var n=si[t.style],a=e.havingStyle(n);t.resetFont&&(a=a.withFont(""));var r=Fe(t.body,a),i=new R("mstyle",r),o={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},l=o[t.style];return i.setAttribute("scriptlevel",l[0]),i.setAttribute("displaystyle",l[1]),i}});var xu=function(e,n){var a=e.base;if(a)if(a.type==="op"){var r=a.limits&&(n.style.size===U.DISPLAY.size||a.alwaysHandleSupSub);return r?On:null}else if(a.type==="operatorname"){var i=a.alwaysHandleSupSub&&(n.style.size===U.DISPLAY.size||a.limits);return i?$0:null}else{if(a.type==="accent")return $t(a.base)?Di:null;if(a.type==="horizBrace"){var o=!e.sub;return o===a.isOver?w0:null}else return null}else return null};nn({type:"supsub",htmlBuilder(t,e){var n=xu(t,e);if(n)return n(t,e);var{base:a,sup:r,sub:i}=t,o=K(a,e),l,c,h=e.fontMetrics(),m=0,f=0,w=a&&$t(a);if(r){var g=e.havingStyle(e.style.sup());l=K(r,g,e),w||(m=o.height-g.fontMetrics().supDrop*g.sizeMultiplier/e.sizeMultiplier)}if(i){var v=e.havingStyle(e.style.sub());c=K(i,v,e),w||(f=o.depth+v.fontMetrics().subDrop*v.sizeMultiplier/e.sizeMultiplier)}var S;e.style===U.DISPLAY?S=h.sup1:e.style.cramped?S=h.sup3:S=h.sup2;var A=e.sizeMultiplier,T=q(.5/h.ptPerEm/A),C=null;if(c){var O=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");if(o instanceof ze||O){var I;C=q(-((I=o.italic)!=null?I:0))}}var L;if(l&&c){m=Math.max(m,S,l.depth+.25*h.xHeight),f=Math.max(f,h.sub2);var D=h.defaultRuleThickness,j=4*D;if(m-l.depth-(c.height-f)<j){f=j-(m-l.depth)+c.height;var F=.8*h.xHeight-(m-l.depth);F>0&&(m+=F,f-=F)}var H=[{type:"elem",elem:c,shift:f,marginRight:T,marginLeft:C},{type:"elem",elem:l,shift:-m,marginRight:T}];L=X({positionType:"individualShift",children:H})}else if(c){f=Math.max(f,h.sub1,c.height-.8*h.xHeight);var V=[{type:"elem",elem:c,marginLeft:C,marginRight:T}];L=X({positionType:"shift",positionData:f,children:V})}else if(l)m=Math.max(m,S,l.depth+.25*h.xHeight),L=X({positionType:"shift",positionData:-m,children:[{type:"elem",elem:l,marginRight:T}]});else throw new Error("supsub must have either sup or sub.");var te=ti(o,"right")||"mord";return E([te],[o,E(["msupsub"],[L])],e)},mathmlBuilder(t,e){var n=!1,a,r;t.base&&t.base.type==="horizBrace"&&(r=!!t.sup,r===t.base.isOver&&(n=!0,a=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var i=[ee(t.base,e)];t.sub&&i.push(ee(t.sub,e)),t.sup&&i.push(ee(t.sup,e));var o;if(n)o=a?"mover":"munder";else if(t.sub)if(t.sup){var h=t.base;h&&h.type==="op"&&h.limits&&e.style===U.DISPLAY||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(e.style===U.DISPLAY||h.limits)?o="munderover":o="msubsup"}else{var c=t.base;c&&c.type==="op"&&c.limits&&(e.style===U.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||e.style===U.DISPLAY)?o="munder":o="msub"}else{var l=t.base;l&&l.type==="op"&&l.limits&&(e.style===U.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||e.style===U.DISPLAY)?o="mover":o="msup"}return new R(o,i)}});nn({type:"atom",htmlBuilder(t,e){return Li(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var n=new R("mo",[Ge(t.text,t.mode)]);if(t.family==="bin"){var a=zi(t,e);a==="bold-italic"&&n.setAttribute("mathvariant",a)}else t.family==="punct"?n.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&n.setAttribute("stretchy","false");return n}});var A0={mi:"italic",mn:"normal",mtext:"normal"};nn({type:"mathord",htmlBuilder(t,e){return Za(t,e,"mathord")},mathmlBuilder(t,e){var n=new R("mi",[Ge(t.text,t.mode,e)]),a=zi(t,e)||"italic";return a!==A0[n.type]&&n.setAttribute("mathvariant",a),n}});nn({type:"textord",htmlBuilder(t,e){return Za(t,e,"textord")},mathmlBuilder(t,e){var n=Ge(t.text,t.mode,e),a=zi(t,e)||"normal",r;return t.mode==="text"?r=new R("mtext",[n]):/[0-9]/.test(t.text)?r=new R("mn",[n]):t.text==="\\prime"?r=new R("mo",[n]):r=new R("mi",[n]),a!==A0[r.type]&&r.setAttribute("mathvariant",a),r}});var Mr={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},Ir={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};nn({type:"spacing",htmlBuilder(t,e){if(Ir.hasOwnProperty(t.text)){var n=Ir[t.text].className||"";if(t.mode==="text"){var a=Za(t,e,"textord");return a.classes.push(n),a}else return E(["mspace",n],[Li(t.text,t.mode,e)],e)}else{if(Mr.hasOwnProperty(t.text))return E(["mspace",Mr[t.text]],[],e);throw new _('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var n;if(Ir.hasOwnProperty(t.text))n=new R("mtext",[new he(" ")]);else{if(Mr.hasOwnProperty(t.text))return new R("mspace");throw new _('Unknown type of space "'+t.text+'"')}return n}});var Ds=()=>{var t=new R("mtd",[]);return t.setAttribute("width","50%"),t};nn({type:"tag",mathmlBuilder(t,e){var n=new R("mtable",[new R("mtr",[Ds(),new R("mtd",[zt(t.body,e)]),Ds(),new R("mtd",[zt(t.tag,e)])])]);return n.setAttribute("width","100%"),n}});var Fs={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Hs={"\\textbf":"textbf","\\textmd":"textmd"},ku={"\\textit":"textit","\\textup":"textup"},Ps=(t,e)=>{var n=t.font;if(n){if(Fs[n])return e.withTextFontFamily(Fs[n]);if(Hs[n])return e.withTextFontWeight(Hs[n]);if(n==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(ku[n])};B({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(t,e){var{parser:n,funcName:a}=t,r=e[0];return{type:"text",mode:n.mode,body:ue(r),font:a}},htmlBuilder(t,e){var n=Ps(t,e),a=ve(t.body,n,!0);return E(["mord","text"],a,n)},mathmlBuilder(t,e){var n=Ps(t,e);return zt(t.body,n)}});B({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:n}=t;return{type:"underline",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=K(t.body,e),a=Mn("underline-line",e),r=e.fontMetrics().defaultRuleThickness,i=X({positionType:"top",positionData:n.height,children:[{type:"kern",size:r},{type:"elem",elem:a},{type:"kern",size:3*r},{type:"elem",elem:n}]});return E(["mord","underline"],[i],e)},mathmlBuilder(t,e){var n=new R("mo",[new he("‾")]);n.setAttribute("stretchy","true");var a=new R("munder",[ee(t.body,e),n]);return a.setAttribute("accentunder","true"),a}});B({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(t,e){var{parser:n}=t;return{type:"vcenter",mode:n.mode,body:e[0]}},htmlBuilder(t,e){var n=K(t.body,e),a=e.fontMetrics().axisHeight,r=.5*(n.height-a-(n.depth+a));return X({positionType:"shift",positionData:r,children:[{type:"elem",elem:n}]})},mathmlBuilder(t,e){var n=new R("mpadded",[ee(t.body,e)],["vcenter"]);return new R("mrow",[n])}});B({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(t,e,n){throw new _("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var n=js(t),a=[],r=e.havingStyle(e.style.text()),i=0;i<n.length;i++){var o=n[i];o==="~"&&(o="\\textasciitilde"),a.push(Me(o,"Typewriter-Regular",t.mode,r,["mord","texttt"]))}return E(["mord","text"].concat(r.sizingClasses(e)),Po(a),r)},mathmlBuilder(t,e){var n=new he(js(t)),a=new R("mtext",[n]);return a.setAttribute("mathvariant","monospace"),a}});var js=t=>t.body.replace(/ /g,t.star?"␣":" "),Et=Go,T0=`[ \r
	]`,$u="\\\\[a-zA-Z@]+",Su="\\\\[^\uD800-\uDFFF]",Au="("+$u+")"+T0+"*",Tu=`\\\\(
|[ \r	]+
?)[ \r	]*`,oi="[̀-ͯ]",Nu=new RegExp(oi+"+$"),Cu="("+T0+"+)|"+(Tu+"|")+"([!-\\[\\]-‧‪-퟿豈-￿]"+(oi+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(oi+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Au)+("|"+Su+")");class Ws{constructor(e,n){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=n,this.tokenRegex=new RegExp(Cu,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,n){this.catcodes[e]=n}lex(){var e=this.input,n=this.tokenRegex.lastIndex;if(n===e.length)return new Be("EOF",new Le(this,n,n));var a=this.tokenRegex.exec(e);if(a===null||a.index!==n)throw new _("Unexpected character: '"+e[n]+"'",new Be(e[n],new Le(this,n,n+1)));var r=a[6]||a[3]||(a[2]?"\\ ":" ");if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=i+1,this.lex()}return new Be(r,new Le(this,n,this.tokenRegex.lastIndex))}}class Mu{constructor(e,n){e===void 0&&(e={}),n===void 0&&(n={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=n,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new _("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var n in e)e.hasOwnProperty(n)&&(e[n]==null?delete this.current[n]:this.current[n]=e[n])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,n,a){if(a===void 0&&(a=!1),a){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=n)}else{var i=this.undefStack[this.undefStack.length-1];i&&!i.hasOwnProperty(e)&&(i[e]=this.current[e])}n==null?delete this.current[e]:this.current[e]=n}}var Iu=f0;p("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});p("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});p("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});p("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});p("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var n=t.future();return e[0].length===1&&e[0][0].text===n.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});p("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");p("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var Us={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};p("\\char",function(t){var e=t.popToken(),n,a=0;if(e.text==="'")n=8,e=t.popToken();else if(e.text==='"')n=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")a=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new _("\\char` missing argument");a=e.text.charCodeAt(0)}else n=10;if(n){if(a=Us[e.text],a==null||a>=n)throw new _("Invalid base-"+n+" digit "+e.text);for(var r;(r=Us[t.future().text])!=null&&r<n;)a*=n,a+=r,t.popToken()}return"\\@char{"+a+"}"});var ji=(t,e,n,a)=>{var r=t.consumeArg().tokens;if(r.length!==1)throw new _("\\newcommand's first argument must be a macro name");var i=r[0].text,o=t.isDefined(i);if(o&&!e)throw new _("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!o&&!n)throw new _("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var l=0;if(r=t.consumeArg().tokens,r.length===1&&r[0].text==="["){for(var c="",h=t.expandNextToken();h.text!=="]"&&h.text!=="EOF";)c+=h.text,h=t.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new _("Invalid number of arguments: "+c);l=parseInt(c),r=t.consumeArg().tokens}return o&&a||t.macros.set(i,{tokens:r,numArgs:l}),""};p("\\newcommand",t=>ji(t,!1,!0,!1));p("\\renewcommand",t=>ji(t,!0,!1,!1));p("\\providecommand",t=>ji(t,!0,!0,!0));p("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(n=>n.text).join("")),""});p("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(n=>n.text).join("")),""});p("\\show",t=>{var e=t.popToken(),n=e.text;return console.log(e,t.macros.get(n),Et[n],ne.math[n],ne.text[n]),""});p("\\bgroup","{");p("\\egroup","}");p("~","\\nobreakspace");p("\\lq","`");p("\\rq","'");p("\\aa","\\r a");p("\\AA","\\r A");p("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}");p("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");p("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");p("ℬ","\\mathscr{B}");p("ℰ","\\mathscr{E}");p("ℱ","\\mathscr{F}");p("ℋ","\\mathscr{H}");p("ℐ","\\mathscr{I}");p("ℒ","\\mathscr{L}");p("ℳ","\\mathscr{M}");p("ℛ","\\mathscr{R}");p("ℭ","\\mathfrak{C}");p("ℌ","\\mathfrak{H}");p("ℨ","\\mathfrak{Z}");p("\\Bbbk","\\Bbb{k}");p("\\llap","\\mathllap{\\textrm{#1}}");p("\\rlap","\\mathrlap{\\textrm{#1}}");p("\\clap","\\mathclap{\\textrm{#1}}");p("\\mathstrut","\\vphantom{(}");p("\\underbar","\\underline{\\text{#1}}");p("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');p("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");p("\\ne","\\neq");p("≠","\\neq");p("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");p("∉","\\notin");p("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");p("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");p("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");p("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");p("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");p("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");p("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");p("⟂","\\perp");p("‼","\\mathclose{!\\mkern-0.8mu!}");p("∌","\\notni");p("⌜","\\ulcorner");p("⌝","\\urcorner");p("⌞","\\llcorner");p("⌟","\\lrcorner");p("©","\\copyright");p("®","\\textregistered");p("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');p("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');p("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');p("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');p("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");p("⋮","\\vdots");p("\\varGamma","\\mathit{\\Gamma}");p("\\varDelta","\\mathit{\\Delta}");p("\\varTheta","\\mathit{\\Theta}");p("\\varLambda","\\mathit{\\Lambda}");p("\\varXi","\\mathit{\\Xi}");p("\\varPi","\\mathit{\\Pi}");p("\\varSigma","\\mathit{\\Sigma}");p("\\varUpsilon","\\mathit{\\Upsilon}");p("\\varPhi","\\mathit{\\Phi}");p("\\varPsi","\\mathit{\\Psi}");p("\\varOmega","\\mathit{\\Omega}");p("\\substack","\\begin{subarray}{c}#1\\end{subarray}");p("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");p("\\boxed","\\fbox{$\\displaystyle{#1}$}");p("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");p("\\implies","\\DOTSB\\;\\Longrightarrow\\;");p("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");p("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");p("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Gs={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},Eu=new Set(["bin","rel"]);p("\\dots",function(t){var e="\\dotso",n=t.expandAfterFuture().text;return n in Gs?e=Gs[n]:(n.slice(0,4)==="\\not"||n in ne.math&&Eu.has(ne.math[n].group))&&(e="\\dotsb"),e});var Wi={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};p("\\dotso",function(t){var e=t.future().text;return e in Wi?"\\ldots\\,":"\\ldots"});p("\\dotsc",function(t){var e=t.future().text;return e in Wi&&e!==","?"\\ldots\\,":"\\ldots"});p("\\cdots",function(t){var e=t.future().text;return e in Wi?"\\@cdots\\,":"\\@cdots"});p("\\dotsb","\\cdots");p("\\dotsm","\\cdots");p("\\dotsi","\\!\\cdots");p("\\dotsx","\\ldots\\,");p("\\DOTSI","\\relax");p("\\DOTSB","\\relax");p("\\DOTSX","\\relax");p("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");p("\\,","\\tmspace+{3mu}{.1667em}");p("\\thinspace","\\,");p("\\>","\\mskip{4mu}");p("\\:","\\tmspace+{4mu}{.2222em}");p("\\medspace","\\:");p("\\;","\\tmspace+{5mu}{.2777em}");p("\\thickspace","\\;");p("\\!","\\tmspace-{3mu}{.1667em}");p("\\negthinspace","\\!");p("\\negmedspace","\\tmspace-{4mu}{.2222em}");p("\\negthickspace","\\tmspace-{5mu}{.277em}");p("\\enspace","\\kern.5em ");p("\\enskip","\\hskip.5em\\relax");p("\\quad","\\hskip1em\\relax");p("\\qquad","\\hskip2em\\relax");p("\\tag","\\@ifstar\\tag@literal\\tag@paren");p("\\tag@paren","\\tag@literal{({#1})}");p("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new _("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});p("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");p("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");p("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");p("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");p("\\newline","\\\\\\relax");p("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var N0=q(at["Main-Regular"][84][1]-.7*at["Main-Regular"][65][1]);p("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+N0+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");p("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+N0+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");p("\\hspace","\\@ifstar\\@hspacer\\@hspace");p("\\@hspace","\\hskip #1\\relax");p("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");p("\\ordinarycolon",":");p("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");p("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');p("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');p("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');p("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');p("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');p("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');p("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');p("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');p("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');p("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');p("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');p("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');p("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');p("∷","\\dblcolon");p("∹","\\eqcolon");p("≔","\\coloneqq");p("≕","\\eqqcolon");p("⩴","\\Coloneqq");p("\\ratio","\\vcentcolon");p("\\coloncolon","\\dblcolon");p("\\colonequals","\\coloneqq");p("\\coloncolonequals","\\Coloneqq");p("\\equalscolon","\\eqqcolon");p("\\equalscoloncolon","\\Eqqcolon");p("\\colonminus","\\coloneq");p("\\coloncolonminus","\\Coloneq");p("\\minuscolon","\\eqcolon");p("\\minuscoloncolon","\\Eqcolon");p("\\coloncolonapprox","\\Colonapprox");p("\\coloncolonsim","\\Colonsim");p("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");p("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");p("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");p("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");p("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");p("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");p("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");p("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");p("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");p("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");p("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");p("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}");p("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}");p("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}");p("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}");p("\\nleqq","\\html@mathml{\\@nleqq}{≰}");p("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}");p("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}");p("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}");p("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}");p("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}");p("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}");p("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}");p("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}");p("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}");p("\\imath","\\html@mathml{\\@imath}{ı}");p("\\jmath","\\html@mathml{\\@jmath}{ȷ}");p("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");p("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");p("⟦","\\llbracket");p("⟧","\\rrbracket");p("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");p("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");p("⦃","\\lBrace");p("⦄","\\rBrace");p("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");p("⦵","\\minuso");p("\\darr","\\downarrow");p("\\dArr","\\Downarrow");p("\\Darr","\\Downarrow");p("\\lang","\\langle");p("\\rang","\\rangle");p("\\uarr","\\uparrow");p("\\uArr","\\Uparrow");p("\\Uarr","\\Uparrow");p("\\N","\\mathbb{N}");p("\\R","\\mathbb{R}");p("\\Z","\\mathbb{Z}");p("\\alef","\\aleph");p("\\alefsym","\\aleph");p("\\Alpha","\\mathrm{A}");p("\\Beta","\\mathrm{B}");p("\\bull","\\bullet");p("\\Chi","\\mathrm{X}");p("\\clubs","\\clubsuit");p("\\cnums","\\mathbb{C}");p("\\Complex","\\mathbb{C}");p("\\Dagger","\\ddagger");p("\\diamonds","\\diamondsuit");p("\\empty","\\emptyset");p("\\Epsilon","\\mathrm{E}");p("\\Eta","\\mathrm{H}");p("\\exist","\\exists");p("\\harr","\\leftrightarrow");p("\\hArr","\\Leftrightarrow");p("\\Harr","\\Leftrightarrow");p("\\hearts","\\heartsuit");p("\\image","\\Im");p("\\infin","\\infty");p("\\Iota","\\mathrm{I}");p("\\isin","\\in");p("\\Kappa","\\mathrm{K}");p("\\larr","\\leftarrow");p("\\lArr","\\Leftarrow");p("\\Larr","\\Leftarrow");p("\\lrarr","\\leftrightarrow");p("\\lrArr","\\Leftrightarrow");p("\\Lrarr","\\Leftrightarrow");p("\\Mu","\\mathrm{M}");p("\\natnums","\\mathbb{N}");p("\\Nu","\\mathrm{N}");p("\\Omicron","\\mathrm{O}");p("\\plusmn","\\pm");p("\\rarr","\\rightarrow");p("\\rArr","\\Rightarrow");p("\\Rarr","\\Rightarrow");p("\\real","\\Re");p("\\reals","\\mathbb{R}");p("\\Reals","\\mathbb{R}");p("\\Rho","\\mathrm{P}");p("\\sdot","\\cdot");p("\\sect","\\S");p("\\spades","\\spadesuit");p("\\sub","\\subset");p("\\sube","\\subseteq");p("\\supe","\\supseteq");p("\\Tau","\\mathrm{T}");p("\\thetasym","\\vartheta");p("\\weierp","\\wp");p("\\Zeta","\\mathrm{Z}");p("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");p("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");p("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");p("\\bra","\\mathinner{\\langle{#1}|}");p("\\ket","\\mathinner{|{#1}\\rangle}");p("\\braket","\\mathinner{\\langle{#1}\\rangle}");p("\\Bra","\\left\\langle#1\\right|");p("\\Ket","\\left|#1\\right\\rangle");var C0=t=>e=>{var n=e.consumeArg().tokens,a=e.consumeArg().tokens,r=e.consumeArg().tokens,i=e.consumeArg().tokens,o=e.macros.get("|"),l=e.macros.get("\\|");e.macros.beginGroup();var c=f=>w=>{t&&(w.macros.set("|",o),r.length&&w.macros.set("\\|",l));var g=f;if(!f&&r.length){var v=w.future();v.text==="|"&&(w.popToken(),g=!0)}return{tokens:g?r:a,numArgs:0}};e.macros.set("|",c(!1)),r.length&&e.macros.set("\\|",c(!0));var h=e.consumeArg().tokens,m=e.expandTokens([...i,...h,...n]);return e.macros.endGroup(),{tokens:m.reverse(),numArgs:0}};p("\\bra@ket",C0(!1));p("\\bra@set",C0(!0));p("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");p("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");p("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");p("\\angln","{\\angl n}");p("\\blue","\\textcolor{##6495ed}{#1}");p("\\orange","\\textcolor{##ffa500}{#1}");p("\\pink","\\textcolor{##ff00af}{#1}");p("\\red","\\textcolor{##df0030}{#1}");p("\\green","\\textcolor{##28ae7b}{#1}");p("\\gray","\\textcolor{gray}{#1}");p("\\purple","\\textcolor{##9d38bd}{#1}");p("\\blueA","\\textcolor{##ccfaff}{#1}");p("\\blueB","\\textcolor{##80f6ff}{#1}");p("\\blueC","\\textcolor{##63d9ea}{#1}");p("\\blueD","\\textcolor{##11accd}{#1}");p("\\blueE","\\textcolor{##0c7f99}{#1}");p("\\tealA","\\textcolor{##94fff5}{#1}");p("\\tealB","\\textcolor{##26edd5}{#1}");p("\\tealC","\\textcolor{##01d1c1}{#1}");p("\\tealD","\\textcolor{##01a995}{#1}");p("\\tealE","\\textcolor{##208170}{#1}");p("\\greenA","\\textcolor{##b6ffb0}{#1}");p("\\greenB","\\textcolor{##8af281}{#1}");p("\\greenC","\\textcolor{##74cf70}{#1}");p("\\greenD","\\textcolor{##1fab54}{#1}");p("\\greenE","\\textcolor{##0d923f}{#1}");p("\\goldA","\\textcolor{##ffd0a9}{#1}");p("\\goldB","\\textcolor{##ffbb71}{#1}");p("\\goldC","\\textcolor{##ff9c39}{#1}");p("\\goldD","\\textcolor{##e07d10}{#1}");p("\\goldE","\\textcolor{##a75a05}{#1}");p("\\redA","\\textcolor{##fca9a9}{#1}");p("\\redB","\\textcolor{##ff8482}{#1}");p("\\redC","\\textcolor{##f9685d}{#1}");p("\\redD","\\textcolor{##e84d39}{#1}");p("\\redE","\\textcolor{##bc2612}{#1}");p("\\maroonA","\\textcolor{##ffbde0}{#1}");p("\\maroonB","\\textcolor{##ff92c6}{#1}");p("\\maroonC","\\textcolor{##ed5fa6}{#1}");p("\\maroonD","\\textcolor{##ca337c}{#1}");p("\\maroonE","\\textcolor{##9e034e}{#1}");p("\\purpleA","\\textcolor{##ddd7ff}{#1}");p("\\purpleB","\\textcolor{##c6b9fc}{#1}");p("\\purpleC","\\textcolor{##aa87ff}{#1}");p("\\purpleD","\\textcolor{##7854ab}{#1}");p("\\purpleE","\\textcolor{##543b78}{#1}");p("\\mintA","\\textcolor{##f5f9e8}{#1}");p("\\mintB","\\textcolor{##edf2df}{#1}");p("\\mintC","\\textcolor{##e0e5cc}{#1}");p("\\grayA","\\textcolor{##f6f7f7}{#1}");p("\\grayB","\\textcolor{##f0f1f2}{#1}");p("\\grayC","\\textcolor{##e3e5e6}{#1}");p("\\grayD","\\textcolor{##d6d8da}{#1}");p("\\grayE","\\textcolor{##babec2}{#1}");p("\\grayF","\\textcolor{##888d93}{#1}");p("\\grayG","\\textcolor{##626569}{#1}");p("\\grayH","\\textcolor{##3b3e40}{#1}");p("\\grayI","\\textcolor{##21242c}{#1}");p("\\kaBlue","\\textcolor{##314453}{#1}");p("\\kaGreen","\\textcolor{##71B307}{#1}");var M0={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class _u{constructor(e,n,a){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=n,this.expansionCount=0,this.feed(e),this.macros=new Mu(Iu,n.macros),this.mode=a,this.stack=[]}feed(e){this.lexer=new Ws(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var n,a,r;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;n=this.popToken(),{tokens:r,end:a}=this.consumeArg(["]"])}else({tokens:r,start:n,end:a}=this.consumeArg());return this.pushToken(new Be("EOF",a.loc)),this.pushTokens(r),new Be("",Le.range(n,a))}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var n=[],a=e&&e.length>0;a||this.consumeSpaces();var r=this.future(),i,o=0,l=0;do{if(i=this.popToken(),n.push(i),i.text==="{")++o;else if(i.text==="}"){if(--o,o===-1)throw new _("Extra }",i)}else if(i.text==="EOF")throw new _("Unexpected end of input in a macro argument, expected '"+(e&&a?e[l]:"}")+"'",i);if(e&&a)if((o===0||o===1&&e[l]==="{")&&i.text===e[l]){if(++l,l===e.length){n.splice(-l,l);break}}else l=0}while(o!==0||a);return r.text==="{"&&n[n.length-1].text==="}"&&(n.pop(),n.shift()),n.reverse(),{tokens:n,start:r,end:i}}consumeArgs(e,n){if(n){if(n.length!==e+1)throw new _("The length of delimiters doesn't match the number of args!");for(var a=n[0],r=0;r<a.length;r++){var i=this.popToken();if(a[r]!==i.text)throw new _("Use of the macro doesn't match its definition",i)}}for(var o=[],l=0;l<e;l++)o.push(this.consumeArg(n&&n[l+1]).tokens);return o}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new _("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var n=this.popToken(),a=n.text,r=n.noexpand?null:this._getExpansion(a);if(r==null||e&&r.unexpandable){if(e&&r==null&&a[0]==="\\"&&!this.isDefined(a))throw new _("Undefined control sequence: "+a);return this.pushToken(n),!1}this.countExpansion(1);var i=r.tokens,o=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){i=i.slice();for(var l=i.length-1;l>=0;--l){var c=i[l];if(c.text==="#"){if(l===0)throw new _("Incomplete placeholder at end of macro body",c);if(c=i[--l],c.text==="#")i.splice(l+1,1);else if(/^[1-9]$/.test(c.text))i.splice(l,2,...o[+c.text-1]);else throw new _("Not a valid argument number",c)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new Be(e)]):void 0}expandTokens(e){var n=[],a=this.stack.length;for(this.pushTokens(e);this.stack.length>a;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&(r.noexpand=!1,r.treatAsRelax=!1),n.push(r)}return this.countExpansion(n.length),n}expandMacroAsText(e){var n=this.expandMacro(e);return n&&n.map(a=>a.text).join("")}_getExpansion(e){var n=this.macros.get(e);if(n==null)return n;if(e.length===1){var a=this.lexer.catcodes[e];if(a!=null&&a!==13)return}var r=typeof n=="function"?n(this):n;if(typeof r=="string"){var i=0;if(r.includes("#"))for(var o=r.replace(/##/g,"");o.includes("#"+(i+1));)++i;for(var l=new Ws(r,this.settings),c=[],h=l.lex();h.text!=="EOF";)c.push(h),h=l.lex();c.reverse();var m={tokens:c,numArgs:i};return m}return r}isDefined(e){return this.macros.has(e)||Et.hasOwnProperty(e)||ne.math.hasOwnProperty(e)||ne.text.hasOwnProperty(e)||M0.hasOwnProperty(e)}isExpandable(e){var n=this.macros.get(e);return n!=null?typeof n=="string"||typeof n=="function"||!n.unexpandable:Et.hasOwnProperty(e)&&!Et[e].primitive}}var Qs=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,wa=Object.freeze({"₊":"+","₋":"-","₌":"=","₍":"(","₎":")","₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"β","ᵧ":"γ","ᵨ":"ρ","ᵩ":"ϕ","ᵪ":"χ","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g",ʰ:"h","ⁱ":"i",ʲ:"j","ᵏ":"k",ˡ:"l","ᵐ":"m",ⁿ:"n","ᵒ":"o","ᵖ":"p",ʳ:"r",ˢ:"s","ᵗ":"t","ᵘ":"u","ᵛ":"v",ʷ:"w",ˣ:"x",ʸ:"y","ᶻ":"z","ᵝ":"β","ᵞ":"γ","ᵟ":"δ","ᵠ":"ϕ","ᵡ":"χ","ᶿ":"θ"}),Er={"́":{text:"\\'",math:"\\acute"},"̀":{text:"\\`",math:"\\grave"},"̈":{text:'\\"',math:"\\ddot"},"̃":{text:"\\~",math:"\\tilde"},"̄":{text:"\\=",math:"\\bar"},"̆":{text:"\\u",math:"\\breve"},"̌":{text:"\\v",math:"\\check"},"̂":{text:"\\^",math:"\\hat"},"̇":{text:"\\.",math:"\\dot"},"̊":{text:"\\r",math:"\\mathring"},"̋":{text:"\\H"},"̧":{text:"\\c"}},Ys={á:"á",à:"à",ä:"ä",ǟ:"ǟ",ã:"ã",ā:"ā",ă:"ă",ắ:"ắ",ằ:"ằ",ẵ:"ẵ",ǎ:"ǎ",â:"â",ấ:"ấ",ầ:"ầ",ẫ:"ẫ",ȧ:"ȧ",ǡ:"ǡ",å:"å",ǻ:"ǻ",ḃ:"ḃ",ć:"ć",ḉ:"ḉ",č:"č",ĉ:"ĉ",ċ:"ċ",ç:"ç",ď:"ď",ḋ:"ḋ",ḑ:"ḑ",é:"é",è:"è",ë:"ë",ẽ:"ẽ",ē:"ē",ḗ:"ḗ",ḕ:"ḕ",ĕ:"ĕ",ḝ:"ḝ",ě:"ě",ê:"ê",ế:"ế",ề:"ề",ễ:"ễ",ė:"ė",ȩ:"ȩ",ḟ:"ḟ",ǵ:"ǵ",ḡ:"ḡ",ğ:"ğ",ǧ:"ǧ",ĝ:"ĝ",ġ:"ġ",ģ:"ģ",ḧ:"ḧ",ȟ:"ȟ",ĥ:"ĥ",ḣ:"ḣ",ḩ:"ḩ",í:"í",ì:"ì",ï:"ï",ḯ:"ḯ",ĩ:"ĩ",ī:"ī",ĭ:"ĭ",ǐ:"ǐ",î:"î",ǰ:"ǰ",ĵ:"ĵ",ḱ:"ḱ",ǩ:"ǩ",ķ:"ķ",ĺ:"ĺ",ľ:"ľ",ļ:"ļ",ḿ:"ḿ",ṁ:"ṁ",ń:"ń",ǹ:"ǹ",ñ:"ñ",ň:"ň",ṅ:"ṅ",ņ:"ņ",ó:"ó",ò:"ò",ö:"ö",ȫ:"ȫ",õ:"õ",ṍ:"ṍ",ṏ:"ṏ",ȭ:"ȭ",ō:"ō",ṓ:"ṓ",ṑ:"ṑ",ŏ:"ŏ",ǒ:"ǒ",ô:"ô",ố:"ố",ồ:"ồ",ỗ:"ỗ",ȯ:"ȯ",ȱ:"ȱ",ő:"ő",ṕ:"ṕ",ṗ:"ṗ",ŕ:"ŕ",ř:"ř",ṙ:"ṙ",ŗ:"ŗ",ś:"ś",ṥ:"ṥ",š:"š",ṧ:"ṧ",ŝ:"ŝ",ṡ:"ṡ",ş:"ş",ẗ:"ẗ",ť:"ť",ṫ:"ṫ",ţ:"ţ",ú:"ú",ù:"ù",ü:"ü",ǘ:"ǘ",ǜ:"ǜ",ǖ:"ǖ",ǚ:"ǚ",ũ:"ũ",ṹ:"ṹ",ū:"ū",ṻ:"ṻ",ŭ:"ŭ",ǔ:"ǔ",û:"û",ů:"ů",ű:"ű",ṽ:"ṽ",ẃ:"ẃ",ẁ:"ẁ",ẅ:"ẅ",ŵ:"ŵ",ẇ:"ẇ",ẘ:"ẘ",ẍ:"ẍ",ẋ:"ẋ",ý:"ý",ỳ:"ỳ",ÿ:"ÿ",ỹ:"ỹ",ȳ:"ȳ",ŷ:"ŷ",ẏ:"ẏ",ẙ:"ẙ",ź:"ź",ž:"ž",ẑ:"ẑ",ż:"ż",Á:"Á",À:"À",Ä:"Ä",Ǟ:"Ǟ",Ã:"Ã",Ā:"Ā",Ă:"Ă",Ắ:"Ắ",Ằ:"Ằ",Ẵ:"Ẵ",Ǎ:"Ǎ",Â:"Â",Ấ:"Ấ",Ầ:"Ầ",Ẫ:"Ẫ",Ȧ:"Ȧ",Ǡ:"Ǡ",Å:"Å",Ǻ:"Ǻ",Ḃ:"Ḃ",Ć:"Ć",Ḉ:"Ḉ",Č:"Č",Ĉ:"Ĉ",Ċ:"Ċ",Ç:"Ç",Ď:"Ď",Ḋ:"Ḋ",Ḑ:"Ḑ",É:"É",È:"È",Ë:"Ë",Ẽ:"Ẽ",Ē:"Ē",Ḗ:"Ḗ",Ḕ:"Ḕ",Ĕ:"Ĕ",Ḝ:"Ḝ",Ě:"Ě",Ê:"Ê",Ế:"Ế",Ề:"Ề",Ễ:"Ễ",Ė:"Ė",Ȩ:"Ȩ",Ḟ:"Ḟ",Ǵ:"Ǵ",Ḡ:"Ḡ",Ğ:"Ğ",Ǧ:"Ǧ",Ĝ:"Ĝ",Ġ:"Ġ",Ģ:"Ģ",Ḧ:"Ḧ",Ȟ:"Ȟ",Ĥ:"Ĥ",Ḣ:"Ḣ",Ḩ:"Ḩ",Í:"Í",Ì:"Ì",Ï:"Ï",Ḯ:"Ḯ",Ĩ:"Ĩ",Ī:"Ī",Ĭ:"Ĭ",Ǐ:"Ǐ",Î:"Î",İ:"İ",Ĵ:"Ĵ",Ḱ:"Ḱ",Ǩ:"Ǩ",Ķ:"Ķ",Ĺ:"Ĺ",Ľ:"Ľ",Ļ:"Ļ",Ḿ:"Ḿ",Ṁ:"Ṁ",Ń:"Ń",Ǹ:"Ǹ",Ñ:"Ñ",Ň:"Ň",Ṅ:"Ṅ",Ņ:"Ņ",Ó:"Ó",Ò:"Ò",Ö:"Ö",Ȫ:"Ȫ",Õ:"Õ",Ṍ:"Ṍ",Ṏ:"Ṏ",Ȭ:"Ȭ",Ō:"Ō",Ṓ:"Ṓ",Ṑ:"Ṑ",Ŏ:"Ŏ",Ǒ:"Ǒ",Ô:"Ô",Ố:"Ố",Ồ:"Ồ",Ỗ:"Ỗ",Ȯ:"Ȯ",Ȱ:"Ȱ",Ő:"Ő",Ṕ:"Ṕ",Ṗ:"Ṗ",Ŕ:"Ŕ",Ř:"Ř",Ṙ:"Ṙ",Ŗ:"Ŗ",Ś:"Ś",Ṥ:"Ṥ",Š:"Š",Ṧ:"Ṧ",Ŝ:"Ŝ",Ṡ:"Ṡ",Ş:"Ş",Ť:"Ť",Ṫ:"Ṫ",Ţ:"Ţ",Ú:"Ú",Ù:"Ù",Ü:"Ü",Ǘ:"Ǘ",Ǜ:"Ǜ",Ǖ:"Ǖ",Ǚ:"Ǚ",Ũ:"Ũ",Ṹ:"Ṹ",Ū:"Ū",Ṻ:"Ṻ",Ŭ:"Ŭ",Ǔ:"Ǔ",Û:"Û",Ů:"Ů",Ű:"Ű",Ṽ:"Ṽ",Ẃ:"Ẃ",Ẁ:"Ẁ",Ẅ:"Ẅ",Ŵ:"Ŵ",Ẇ:"Ẇ",Ẍ:"Ẍ",Ẋ:"Ẋ",Ý:"Ý",Ỳ:"Ỳ",Ÿ:"Ÿ",Ỹ:"Ỹ",Ȳ:"Ȳ",Ŷ:"Ŷ",Ẏ:"Ẏ",Ź:"Ź",Ž:"Ž",Ẑ:"Ẑ",Ż:"Ż",ά:"ά",ὰ:"ὰ",ᾱ:"ᾱ",ᾰ:"ᾰ",έ:"έ",ὲ:"ὲ",ή:"ή",ὴ:"ὴ",ί:"ί",ὶ:"ὶ",ϊ:"ϊ",ΐ:"ΐ",ῒ:"ῒ",ῑ:"ῑ",ῐ:"ῐ",ό:"ό",ὸ:"ὸ",ύ:"ύ",ὺ:"ὺ",ϋ:"ϋ",ΰ:"ΰ",ῢ:"ῢ",ῡ:"ῡ",ῠ:"ῠ",ώ:"ώ",ὼ:"ὼ",Ύ:"Ύ",Ὺ:"Ὺ",Ϋ:"Ϋ",Ῡ:"Ῡ",Ῠ:"Ῠ",Ώ:"Ώ",Ὼ:"Ὼ"};class lr{constructor(e,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new _u(e,n,this.mode),this.settings=n,this.leftrightDepth=0,this.nextToken=null}expect(e,n){if(n===void 0&&(n=!0),this.fetch().text!==e)throw new _("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var n=this.nextToken;this.consume(),this.gullet.pushToken(new Be("}")),this.gullet.pushTokens(e);var a=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,a}parseExpression(e,n){for(var a=[];;){this.mode==="math"&&this.consumeSpaces();var r=this.fetch();if(lr.endOfExpression.has(r.text)||n&&r.text===n||e&&Et[r.text]&&Et[r.text].infix)break;var i=this.parseAtom(n);if(i){if(i.type==="internal")continue}else break;a.push(i)}return this.mode==="text"&&this.formLigatures(a),this.handleInfixNodes(a)}handleInfixNodes(e){for(var n=-1,a,r=0;r<e.length;r++){var i=e[r];if(i.type==="infix"){if(n!==-1)throw new _("only one infix operator per group",i.token);n=r,a=i.replaceWith}}if(n!==-1&&a){var o,l,c=e.slice(0,n),h=e.slice(n+1);c.length===1&&c[0].type==="ordgroup"?o=c[0]:o={type:"ordgroup",mode:this.mode,body:c},h.length===1&&h[0].type==="ordgroup"?l=h[0]:l={type:"ordgroup",mode:this.mode,body:h};var m;return a==="\\\\abovefrac"?m=this.callFunction(a,[o,e[n],l],[]):m=this.callFunction(a,[o,l],[]),[m]}else return e}handleSupSubscript(e){var n=this.fetch(),a=n.text;this.consume(),this.consumeSpaces();var r;do{var i;r=this.parseGroup(e)}while(((i=r)==null?void 0:i.type)==="internal");if(!r)throw new _("Expected group after '"+a+"'",n);return r}formatUnsupportedCmd(e){for(var n=[],a=0;a<e.length;a++)n.push({type:"textord",mode:"text",text:e[a]});var r={type:"text",mode:this.mode,body:n},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[r]};return i}parseAtom(e){var n=this.parseGroup("atom",e);if(n?.type==="internal"||this.mode==="text")return n;for(var a,r;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(n&&n.type==="op"){var o=i.text==="\\limits";n.limits=o,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=i.text==="\\limits");else throw new _("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(a)throw new _("Double superscript",i);a=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(r)throw new _("Double subscript",i);r=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(a)throw new _("Double superscript",i);var l={type:"textord",mode:this.mode,text:"\\prime"},c=[l];for(this.consume();this.fetch().text==="'";)c.push(l),this.consume();this.fetch().text==="^"&&c.push(this.handleSupSubscript("superscript")),a={type:"ordgroup",mode:this.mode,body:c}}else if(wa[i.text]){var h=Qs.test(i.text),m=[];for(m.push(new Be(wa[i.text])),this.consume();;){var f=this.fetch().text;if(!wa[f]||Qs.test(f)!==h)break;m.unshift(new Be(wa[f])),this.consume()}var w=this.subparse(m);h?r={type:"ordgroup",mode:"math",body:w}:a={type:"ordgroup",mode:"math",body:w}}else break}return a||r?{type:"supsub",mode:this.mode,base:n,sup:a,sub:r}:n}parseFunction(e,n){var a=this.fetch(),r=a.text,i=Et[r];if(!i)return null;if(this.consume(),n&&n!=="atom"&&!i.allowedInArgument)throw new _("Got function '"+r+"' with no arguments"+(n?" as "+n:""),a);if(this.mode==="text"&&!i.allowedInText)throw new _("Can't use function '"+r+"' in text mode",a);if(this.mode==="math"&&i.allowedInMath===!1)throw new _("Can't use function '"+r+"' in math mode",a);var{args:o,optArgs:l}=this.parseArguments(r,i);return this.callFunction(r,o,l,a,e)}callFunction(e,n,a,r,i){var o={funcName:e,parser:this,token:r,breakOnTokenText:i},l=Et[e];if(l&&l.handler)return l.handler(o,n,a);throw new _("No function handler for "+e)}parseArguments(e,n){var a=n.numArgs+n.numOptionalArgs;if(a===0)return{args:[],optArgs:[]};for(var r=[],i=[],o=0;o<a;o++){var l=n.argTypes&&n.argTypes[o],c=o<n.numOptionalArgs;("primitive"in n&&n.primitive&&l==null||n.type==="sqrt"&&o===1&&i[0]==null)&&(l="primitive");var h=this.parseGroupOfType("argument to '"+e+"'",l,c);if(c)i.push(h);else if(h!=null)r.push(h);else throw new _("Null argument, please report this as a bug")}return{args:r,optArgs:i}}parseGroupOfType(e,n,a){switch(n){case"color":return this.parseColorGroup(a);case"size":return this.parseSizeGroup(a);case"url":return this.parseUrlGroup(a);case"math":case"text":return this.parseArgumentGroup(a,n);case"hbox":{var r=this.parseArgumentGroup(a,"text");return r!=null?{type:"styling",mode:r.mode,body:[r],style:"text",resetFont:!0}:null}case"raw":{var i=this.parseStringGroup("raw",a);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(a)throw new _("A primitive argument cannot be optional");var o=this.parseGroup(e);if(o==null)throw new _("Expected group as "+e,this.fetch());return o}case"original":case null:case void 0:return this.parseArgumentGroup(a);default:throw new _("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(e,n){var a=this.gullet.scanArgument(n);if(a==null)return null;for(var r="",i;(i=this.fetch()).text!=="EOF";)r+=i.text,this.consume();return this.consume(),a.text=r,a}parseRegexGroup(e,n){for(var a=this.fetch(),r=a,i="",o;(o=this.fetch()).text!=="EOF"&&e.test(i+o.text);)r=o,i+=r.text,this.consume();if(i==="")throw new _("Invalid "+n+": '"+a.text+"'",a);return a.range(r,i)}parseColorGroup(e){var n=this.parseStringGroup("color",e);if(n==null)return null;var a=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!a)throw new _("Invalid color: '"+n.text+"'",n);var r=a[0];return/^[0-9a-f]{6}$/i.test(r)&&(r="#"+r),{type:"color-token",mode:this.mode,color:r}}parseSizeGroup(e){var n,a=!1;if(this.gullet.consumeSpaces(),!e&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",e),!n)return null;!e&&n.text.length===0&&(n.text="0pt",a=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!r)throw new _("Invalid size: '"+n.text+"'",n);var i={number:+(r[1]+r[2]),unit:r[3]};if(!Bo(i))throw new _("Invalid unit: '"+i.unit+"'",n);return{type:"size",mode:this.mode,value:i,isBlank:a}}parseUrlGroup(e){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",e);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var a=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:a}}parseArgumentGroup(e,n){var a=this.gullet.scanArgument(e);if(a==null)return null;var r=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var o={type:"ordgroup",mode:this.mode,loc:a.loc,body:i};return n&&this.switchMode(r),o}parseGroup(e,n){var a=this.fetch(),r=a.text,i;if(r==="{"||r==="\\begingroup"){this.consume();var o=r==="{"?"}":"\\endgroup";this.gullet.beginGroup();var l=this.parseExpression(!1,o),c=this.fetch();this.expect(o),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:Le.range(a,c),body:l,semisimple:r==="\\begingroup"||void 0}}else if(i=this.parseFunction(n,e)||this.parseSymbol(),i==null&&r[0]==="\\"&&!M0.hasOwnProperty(r)){if(this.settings.throwOnError)throw new _("Undefined control sequence: "+r,a);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var n=e.length-1,a=0;a<n;++a){var r=e[a];if(r.type==="textord"){var i=r.text,o=e[a+1];if(!(!o||o.type!=="textord")){if(i==="-"&&o.text==="-"){var l=e[a+2];a+1<n&&l&&l.type==="textord"&&l.text==="-"?(e.splice(a,3,{type:"textord",mode:"text",loc:Le.range(r,l),text:"---"}),n-=2):(e.splice(a,2,{type:"textord",mode:"text",loc:Le.range(r,o),text:"--"}),n-=1)}(i==="'"||i==="`")&&o.text===i&&(e.splice(a,2,{type:"textord",mode:"text",loc:Le.range(r,o),text:i+i}),n-=1)}}}}parseSymbol(){var e=this.fetch(),n=e.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var a=n.slice(5),r=a.charAt(0)==="*";if(r&&(a=a.slice(1)),a.length<2||a.charAt(0)!==a.slice(-1))throw new _(`\\verb assertion failed --
                    please report what input caused this bug`);return a=a.slice(1,-1),{type:"verb",mode:"text",body:a,star:r}}Ys.hasOwnProperty(n[0])&&!ne[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',e),n=Ys[n[0]]+n.slice(1));var i=Nu.exec(n);i&&(n=n.substring(0,i.index),n==="i"?n="ı":n==="j"&&(n="ȷ"));var o;if(ne[this.mode][n]){this.settings.strict&&this.mode==="math"&&Qr.includes(n)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',e);var l=ne[this.mode][n].group,c=Le.range(e),h;Yd(l)?h={type:"atom",mode:this.mode,family:l,loc:c,text:n}:h={type:l,mode:this.mode,loc:c,text:n},o=h}else if(n.charCodeAt(0)>=128)this.settings.strict&&(Oo(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',e):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),e)),o={type:"textord",mode:"text",loc:Le.range(e),text:n};else return null;if(this.consume(),i)for(var m=0;m<i[0].length;m++){var f=i[0][m];if(!Er[f])throw new _("Unknown accent ' "+f+"'",e);var w=Er[f][this.mode]||Er[f].text;if(!w)throw new _("Accent "+f+" unsupported in "+this.mode+" mode",e);o={type:"accent",mode:this.mode,loc:Le.range(e),label:w,isStretchy:!1,isShifty:!0,base:o}}return o}}lr.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var Ui=function(e,n){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var a=new lr(e,n);delete a.gullet.macros.current["\\df@tag"];var r=a.parse();if(delete a.gullet.macros.current["\\current@color"],delete a.gullet.macros.current["\\color"],a.gullet.macros.get("\\df@tag")){if(!n.displayMode)throw new _("\\tag works only in display equations");r=[{type:"tag",mode:"text",body:r,tag:a.subparse([new Be("\\df@tag")])}]}return r},I0=function(e,n,a){n.textContent="";var r=Gi(e,a).toNode();n.appendChild(r)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),I0=function(){throw new _("KaTeX doesn't work in quirks mode.")});var Ru=function(e,n){var a=Gi(e,n).toMarkup();return a},qu=function(e,n){var a=new Ei(n);return Ui(e,a)},E0=function(e,n,a){if(a.throwOnError||!(e instanceof _))throw e;var r=E(["katex-error"],[new ze(n)]);return r.setAttribute("title",e.toString()),r.setAttribute("style","color:"+a.errorColor),r},Gi=function(e,n){var a=new Ei(n);try{var r=Ui(e,a);return Fd(r,e,a)}catch(i){return E0(i,e,a)}},Lu=function(e,n){var a=new Ei(n);try{var r=Ui(e,a);return Hd(r,e,a)}catch(i){return E0(i,e,a)}},Ou="0.16.47",Bu={Span:qn,Anchor:Xa,SymbolNode:ze,SvgNode:gt,PathNode:Ot,LineNode:Gr},zu={version:Ou,render:I0,renderToString:Ru,ParseError:_,SETTINGS_SCHEMA:jr,__parse:qu,__renderToDomTree:Gi,__renderToHTMLTree:Lu,__setFontMetrics:xd,__defineSymbol:s,__defineFunction:B,__defineMacro:p,__domTree:Bu};function en(t){return zu.renderToString(t,{output:"htmlAndMathml",throwOnError:!0})}const Du=`Mozilla Public License Version 2.0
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
`,Fu="Lean (version 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94, Release)",Hu="5f83d99a0a67f35fef020c64a88b7196dce822ceca4570c2767ba189869da41d",Pu=JSON.parse('{"Allocation.coin_band":["propext","Classical.choice","Quot.sound"],"Allocation.coin_friction":["propext","Quot.sound"],"Allocation.timing_reversal":["propext","Classical.choice","Quot.sound"],"Allocation.timing_both":["propext","Classical.choice","Quot.sound"],"Allocation.carry_threshold":["propext","Quot.sound"],"Allocation.carry_supply":["propext","Classical.choice","Quot.sound"],"Allocation.carry_unprofitable":[],"Allocation.water_rebound":["propext","Classical.choice","Quot.sound"],"Allocation.water_deficit":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_wedge":["propext","Classical.choice","Quot.sound"],"Allocation.horizon_resale":[],"Allocation.learning_window":["propext","Classical.choice","Quot.sound"],"Allocation.learning_limit":["propext","Quot.sound"],"Ambiguity.weighted_tradeoff":["propext","Classical.choice","Quot.sound"],"Ambiguity.floor_comparison":["propext","Classical.choice","Quot.sound"],"Ambiguity.regrets":["propext","Classical.choice","Quot.sound"],"Ambiguity.minimax_choice":["propext","Classical.choice","Quot.sound"],"Ambiguity.information_bound":["propext","Quot.sound"],"Ambiguity.fee_limit":["propext","Classical.choice","Quot.sound"],"Ambiguity.disagreement":[],"Bargaining.vacancy_gap":["propext","Classical.choice","Quot.sound"],"Bargaining.vacancy_staff":["propext","Quot.sound"],"Bargaining.union_fewer_hires":["propext","Classical.choice","Quot.sound"],"Bargaining.union_bottleneck":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_bargain":["propext","Quot.sound"],"Bargaining.tax_overshift":["propext","Classical.choice","Quot.sound"],"Bargaining.tax_split":["propext","Quot.sound"],"Bargaining.pension_buffer":["propext","Classical.choice","Quot.sound"],"Bargaining.pension_transition":["propext","Quot.sound"],"Bargaining.art_crowding":["propext","Classical.choice","Quot.sound"],"Bargaining.art_full_offset":["propext","Quot.sound"],"Calculation.marginal_change":["propext","Quot.sound"],"Calculation.score_order":["propext","Classical.choice","Quot.sound"],"Calculation.best_feasible":["propext","Classical.choice","Quot.sound"],"Calculation.unique_best":["propext","Classical.choice","Quot.sound"],"Calculation.optimal":["propext","Classical.choice","Quot.sound"],"Calculation.indistinguishable_reports":["propext","Classical.choice","Quot.sound"],"Calculation.market_clears":["propext","Quot.sound"],"Capital.den_pos":["propext","Quot.sound"],"Capital.presentValue_strict":["propext","Quot.sound"],"Capital.cents_nonincreasing":["propext","Quot.sound"],"Capital.zero_premium_exact":["propext"],"Capital.zero_premium":["propext"],"Ceiling.clearing_price_iff":["propext","Classical.choice","Quot.sound"],"Ceiling.binding_shortage":["propext","Classical.choice","Quot.sound"],"Ceiling.nonbinding_clears":["propext","Classical.choice","Quot.sound"],"Cycle.eligible_count":["propext","Quot.sound"],"Cycle.market_clears":["propext","Quot.sound"],"Cycle.rate_wedge":["propext","Classical.choice","Quot.sound"],"Cycle.marginal_project":["propext","Classical.choice","Quot.sound"],"Cycle.bust_size":["propext","Quot.sound"],"Cycle.bust_iff":["propext","Classical.choice","Quot.sound"],"Cycle.savings_comparison":["propext","Quot.sound"],"Cycle.boom_endpoint":["propext"],"Cycle.rollover_endpoint":["propext"],"Debate.recoupment":["propext","Classical.choice","Quot.sound"],"Debate.patience":["propext","Classical.choice","Quot.sound"],"Debate.replacement":["propext","Classical.choice","Quot.sound"],"Debate.enrollment":["propext","Classical.choice","Quot.sound"],"Debate.dispatch_cover":["propext","Classical.choice","Quot.sound"],"Debate.ranking_switch":["propext","Classical.choice","Quot.sound"],"Debate.ordinal_conflict":[],"Division.conservation":["propext","Quot.sound"],"Division.unique_payment":["propext","Classical.choice","Quot.sound"],"Division.paired_shift":["propext","Quot.sound"],"Division.swap_sides":["propext","Quot.sound"],"Division.cash_constraint":["propext","Classical.choice","Quot.sound"],"Division.debt_shift":["propext","Quot.sound"],"Examples.examples_ranked":[],"Exchange.mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Exchange.gain_sum":["propext","Quot.sound"],"Exchange.exists_mutualGain_iff":["propext","Classical.choice","Quot.sound"],"Feedback.local_direction":["propext","Classical.choice","Quot.sound"],"Feedback.improving":["propext","Quot.sound"],"Feedback.distance_bound":["propext","Classical.choice","Quot.sound"],"Feedback.convergence":["propext","Classical.choice","Quot.sound"],"Feedback.omitted_benefit":["propext","Classical.choice","Quot.sound"],"Feedback.transfer_cutoff":["propext","Classical.choice","Quot.sound"],"Feedback.external_quote":["propext","Quot.sound"],"Feedback.frozen_quote":["propext","Quot.sound"],"Housing.partition":["propext","Quot.sound"],"Housing.flow_balance":["propext","Quot.sound"],"Housing.break_even":["propext","Classical.choice","Quot.sound"],"Housing.more_stock_fewer_openings":["propext","Classical.choice","Quot.sound"],"Housing.controls_feasible":["propext","Quot.sound"],"Institutions.toll_break_even":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_comparison":["propext","Classical.choice","Quot.sound"],"Institutions.bridge_reversal":["propext","Classical.choice","Quot.sound"],"Institutions.contract_counterexample":[],"Liberties.surplus_rescue":["propext","Classical.choice","Quot.sound"],"Liberties.contested_split":["propext","Classical.choice","Quot.sound"],"Liberties.draft_incidence":["propext","Classical.choice","Quot.sound"],"Liberties.sanction_ceiling":["propext","Quot.sound"],"Liberties.entry_cost":["propext","Classical.choice","Quot.sound"],"Liberties.hidden_action":[],"Liberties.route_veto":[],"Liberties.tax_margin":["propext","Classical.choice","Quot.sound"],"Liberties.waiting_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.spending_break_even":["propext","Classical.choice","Quot.sound"],"Liberties.unpaid_balance":["propext","Classical.choice","Quot.sound"],"Liberties.nested_majorities":["propext","Classical.choice","Quot.sound"],"Liberties.substitution_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.double_booking":["propext","Classical.choice","Quot.sound"],"Liberties.last_gate":[],"Liberties.emergency_exception":[],"Liberties.rights_cycle":[],"Liberties.dependent_claim":[],"Liberties.cleaning_transfer":["propext","Quot.sound"],"Liberties.reporting_bound":["propext","Quot.sound"],"Liberties.entertainment_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.school_stability":["propext","Classical.choice","Quot.sound"],"Liberties.pumping_dilemma":["propext","Classical.choice","Quot.sound"],"Liberties.loss_interval":["propext","Classical.choice","Quot.sound"],"Liberties.audience_threshold":["propext","Classical.choice","Quot.sound"],"Liberties.rival_standards":["propext","Quot.sound"],"Marginal.least_served":["propext","Quot.sound"],"Marginal.diminishing":["propext"],"Marginal.strict_iff":["propext","Quot.sound"],"Markets.repair_displacement":["propext","Classical.choice","Quot.sound"],"Markets.derived_bids":["propext","Classical.choice","Quot.sound"],"Markets.specialist_threshold":["propext","Classical.choice","Quot.sound"],"Markets.destructive_transfer":["propext","Classical.choice","Quot.sound"],"Markets.tied_packages":["propext"],"Markets.learning_gap":["propext","Classical.choice","Quot.sound"],"Markets.comparative_advantage":["propext","Quot.sound"],"Markets.pooled_profit":["propext","Classical.choice","Quot.sound"],"Markets.hiring_reversal":["propext","Classical.choice","Quot.sound"],"Markets.benefit_cutoff":["propext","Classical.choice","Quot.sound"],"Markets.tariff_incidence":["propext","Quot.sound"],"Markets.search_incentive":["propext","Classical.choice","Quot.sound"],"Markets.poaching_offer":["propext","Quot.sound"],"Markets.pension_transition":["propext","Quot.sound"],"Markets.priority_conflict":["propext","Classical.choice","Quot.sound"],"Markets.recycling_reversal":["propext","Classical.choice","Quot.sound"],"Markets.automatic_saving":["propext","Classical.choice","Quot.sound"],"Markets.information_value":["propext","Classical.choice","Quot.sound"],"Markets.shared_repairs":["propext","Quot.sound"],"Markets.credit_selection":["propext","Classical.choice","Quot.sound"],"Markets.occupation_gap":["propext","Classical.choice","Quot.sound"],"Markets.transfer_wealth":["propext","Classical.choice","Quot.sound"],"Money.deposit_creation":["propext","Quot.sound"],"Money.export_threshold":["propext","Classical.choice","Quot.sound"],"Money.withdrawal_gap":["propext","Quot.sound"],"Money.vault_coverage":[],"Money.clearing":["propext","Quot.sound"],"Money.pooling":["propext","Quot.sound"],"Money.nominal_loss":[],"Money.debtor_gain":["propext","Quot.sound"],"Money.basket":["propext","Classical.choice","Quot.sound"],"Money.unit_change":["propext"],"Money.rent_unique":[],"Money.gross_return":["propext","Quot.sound"],"Money.technique_reversal":[],"Money.carry_cost":["propext","Classical.choice","Quot.sound"],"Money.storage_balance":["propext","Quot.sound"],"Money.tax_cut":["propext","Classical.choice","Quot.sound"],"Money.replacement":["propext","Classical.choice","Quot.sound"],"Money.spare_capacity":["propext","Classical.choice","Quot.sound"],"Money.seniority":["propext","Quot.sound"],"Money.deadline":["propext","Classical.choice","Quot.sound"],"Money.early_options":["propext","Quot.sound"],"Prices.local_cut":["propext","Quot.sound"],"Prices.total_nonincreasing":["propext","Quot.sound"],"Prices.aggregate_cut":["propext","Quot.sound"],"Reasoning.missing_outcomes":["propext"],"Reasoning.unseen_regime":["propext","Classical.choice","Quot.sound"],"Reasoning.hidden_quality":["propext","Classical.choice","Quot.sound"],"Reasoning.compensation_gap":["propext","Quot.sound"],"Reasoning.sunk_cost":["propext","Classical.choice","Quot.sound"],"Reasoning.majority_cycle":[],"Reasoning.vote_trade":["propext","Classical.choice","Quot.sound"],"Reasoning.missing_pledges":["propext","Classical.choice","Quot.sound"],"Reasoning.informed_vote":["propext","Classical.choice","Quot.sound"],"Reasoning.dispatch_coordination":["propext","Classical.choice","Quot.sound"],"Reasoning.common_rule":[],"Reasoning.resale_wedge":["propext","Classical.choice","Quot.sound"],"Reasoning.common_quote":["propext","Classical.choice","Quot.sound"],"Reasoning.profitable_but_unfunded":["propext","Quot.sound"],"Reasoning.proxy_reversal":["propext","Classical.choice","Quot.sound"],"Reasoning.retained_exit":["propext","Classical.choice","Quot.sound"],"Reasoning.robust_comparison":["propext","Quot.sound"],"Reasoning.capital_upkeep":["propext","Quot.sound"],"Reasoning.coordination_trap":["propext"],"Reasoning.reflexive_forecast":[],"Roads.refund_if_short":["propext","Quot.sound"],"Roads.pivotal_gain":["propext","Classical.choice","Quot.sound"],"Roads.free_rider":["propext","Quot.sound"],"Roads.seed_monotone":["propext","Quot.sound"],"Roads.nash_iff":["propext","Classical.choice","Quot.sound"],"Roads.strict_nash_iff":["propext","Classical.choice","Quot.sound"],"Standing.route_veto":[],"Standing.route_easement":[],"Standing.remedy_threshold":["propext","Classical.choice","Quot.sound"],"Standing.remedy_ceiling":["propext","Quot.sound"],"Standing.invoice_test":["propext"],"Standing.invoice_independent":[],"Standing.trend_sign":["propext","Classical.choice","Quot.sound"],"Standing.trend_ambiguity":["propext","Classical.choice","Quot.sound"],"Standing.standing_separation":["propext"],"Standing.standing_counterexample":[],"Standing.liberty_cycle":["propext","Quot.sound"],"Standing.liberty_orders":[],"Standing.liberty_relax":[]}'),En={version:Fu,sourceHash:Hu,audit:Pu},ju=`Portrait credits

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
`,Wu=`Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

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
`,Uu=`Google Inc.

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
`,Gu=`ISC License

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
`,Qu=`The MIT License (MIT)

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
`,Yu=`This is free and unencumbered software released into the public domain.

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

For more information, please refer to <https://unlicense.org>`,Vu=`Copyright Eemeli Aro <eemeli@gmail.com>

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
`,Xu=`The MIT License (MIT)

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
THE SOFTWARE.`,Ku=`The MIT License (MIT)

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
`,Zu=Object.assign({"../../Economics/Allocation.lean":yc,"../../Economics/Ambiguity.lean":wc,"../../Economics/Bargaining.lean":xc,"../../Economics/Calculation.lean":kc,"../../Economics/Capital.lean":$c,"../../Economics/Ceiling.lean":Sc,"../../Economics/Cycle.lean":Ac,"../../Economics/Debate.lean":Tc,"../../Economics/Division.lean":Nc,"../../Economics/Examples.lean":Cc,"../../Economics/Exchange.lean":Mc,"../../Economics/Feedback.lean":Ic,"../../Economics/Housing.lean":Ec,"../../Economics/Institutions.lean":_c,"../../Economics/Liberties.lean":Rc,"../../Economics/Marginal.lean":qc,"../../Economics/Markets.lean":Lc,"../../Economics/Money.lean":Oc,"../../Economics/Prices.lean":Bc,"../../Economics/Reasoning.lean":zc,"../../Economics/Roads.lean":Dc,"../../Economics/Standing.lean":Fc}),_0=En.audit,R0=Object.keys(_0);function q0(t){return`<div class="work"><h3>${t.full} · ${t.year}</h3>
    <a target="_blank" rel="noopener noreferrer" href="${t.url}">${t.book} ${k("ExternalLink",16)}</a>
    <p>${t.chapter}</p></div>`}function Ju(){return`<section class="entries books"><details class="panel"><summary>Portraits and credits</summary>
      <p>The editorial illustrations were generated for Praxeum.</p>
      <pre class="credits">${N(ju).replace(/https?:\/\/\S+/g,t=>`<a target="_blank" rel="noopener noreferrer" href="${t}">${t}</a>`)}</pre></details>
    <details class="panel"><summary>Local translation and model licenses</summary>
      <p>Translation runs in the browser with <a target="_blank" rel="noopener noreferrer" href="https://github.com/browsermt/bergamot-translator">Bergamot</a> and <a target="_blank" rel="noopener noreferrer" href="https://github.com/mozilla/firefox-translations-models">Mozilla’s Czech and English models</a> when a local native translator is unavailable. The bundled worker adapts loading for standalone files. <a target="_blank" rel="noopener noreferrer" href="https://github.com/AgoraPool/Praxeum/blob/main/scripts/translation-assets.mjs">Source and build changes</a></p>
      <pre class="credits">${N(Du)}</pre></details>
    <details class="panel"><summary>Fonts and software licenses</summary><pre class="credits">${N(["Inter",Wu,"Source Serif 4",Uu,"Lucide",Gu,"KaTeX",Qu,"nostr-tools",Yu,"yaml",Vu,"@noble/curves and @noble/hashes",Xu,"@scure/base",Ku].join(`

`))}</pre></details></section>`}function eh(t){return`<div class="manual"><h3>${t.title}</h3><p>${t.claim}</p>
    <div class="formula">${en(t.definition)}</div>
    <h3>Assumptions</h3><ul>${t.assumptions.map(e=>`<li>${e}</li>`).join("")}</ul>
    <div class="scope"><h3>Scope</h3><p>${t.limit}</p></div>
    ${q0(t)}</div>`}function th(t,e){const n=t.view(e);return`<p class="table-note">${t.title} · ${t.params.map((a,r)=>a.name+" "+a.values[e[r+1]-a.min]).join(" · ")}</p>
    <table><thead><tr><th>${t.xLabel}</th>${n.note?"<th>Use</th>":""}${n.labels.map(a=>`<th>${a}</th>`).join("")}</tr></thead>
      <tbody>${n.points.map((a,r)=>`<tr class="${r===(n.posted??e[0]-t.min)?"current":""}">
        <td>${r+t.min}</td>${n.note?`<td>${n.note(r)}</td>`:""}
        ${a.map(i=>`<td>${(n.format||String)(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${t.id==="rothbard"?'<p class="table-note">The highlight marks the posted price after applying the ceiling.</p>':""}`}function nh(t){return N(t).replace(/(\/-[\s\S]*?-\/|--[^\n]*)|\b(import|namespace|set_option|theorem|def|end|instance|abbrev|by|have|let|obtain|exact|apply|rw|unfold|intro|constructor|omega|calc|induction|with|simp|fun|decide|refine|by_cases|show)\b/g,(e,n)=>n?`<span class="comment">${e}</span>`:`<b>${e}</b>`)}function ah(t,e){const n=t.view(e).theorem,a=t.module==="Marginal"?[t.module,"Examples"]:[t.module];return`<h3>${t.title}</h3><p>${t.claim}</p>
    <div class="proof-select"><label for="file">Lean module</label><div class="field"><select id="file">
    ${a.map(r=>`<option value="${r}">${r}.lean</option>`).join("")}</select>${k("ChevronDown",16)}</div>
    ${xt}</div>
    <div id="code-view" data-theorem="${n}"></div>
    <details class="audit"><summary>Verification details</summary>
      <p>${N(En.version)}. Checked at trust level 0 with warnings as errors. No custom axioms or unfinished proofs.</p>
      <p>Lean reports these standard foundations for each theorem in this model.</p>
      <ul>${R0.filter(r=>a.includes(r.split(".")[0])).map(r=>`<li><code>${r}</code> — ${_0[r].join(", ")||"none"}</li>`).join("")}</ul>
      <p>Source SHA-256</p><code>${En.sourceHash}</code></details>`}function li(){const t=x("#file").value,e=Zu["../../Economics/"+t+".lean"],n=x("#code-view").dataset.theorem,a=t===n.split(".")[0]?n.split(".")[1]:R0.find(c=>c.startsWith(t+"."))?.split(".")[1],i=e.split(/(?=^theorem )/m).map(c=>`<span ${c.startsWith("theorem "+a+" ")||c.startsWith("theorem "+a+`
`)?'class="highlight"':""}>${nh(c)}</span>`);x("#code-view").innerHTML=`<div class="code-head"><span>${t}.${a}</span>
    <button data-copy title="Copy file" aria-label="Copy file">${k("Copy",16)}</button>
    <button data-download title="Download Lean file" aria-label="Download Lean file">${k("Download",16)}</button></div>
    <pre tabindex="0" class="code"><code>${i.join("")}</code></pre>`;const o=x(".code"),l=o.querySelector(".highlight");l&&(o.scrollTop=l.offsetTop-60),x("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(e),x("[data-copy]").innerHTML=k("Check",16)+" Copied"}catch{const c=document.createRange();c.selectNodeContents(o),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(c),x("[data-copy]").textContent="Press Ctrl/Cmd+C"}},x("[data-download]").onclick=()=>{const c=document.createElement("a");c.href=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),c.download=t+".lean",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),2e3)}}function rh(t,e,n){let a="",r="";switch(t){case"proof":a="Lean proof",r=ah(e,n);break;case"model":a="Model assumptions",r=eh(e);break;case"source":a="Source",r=q0(e)+`<div class="scope"><h3>Model interpretation</h3><p>${e.limit}</p></div>`;break;case"table":a="Data table",r=th(e,n);break;default:return}aa(t,a,r),t==="proof"&&(li(),x("#file").onchange=li)}ha.addEventListener("click",t=>{if(t.target===ha){const e=ha.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&ha.close()}});const{cost:Pa,ticket:cr,rows:Ft,values:yt,seeds:Bn}=Je.roads,ce=t=>"$"+t.toLocaleString("en-US"),_t=t=>(t>0?"+":t<0?"−":"")+ce(Math.abs(t)),Qi=[["Pivotal",6,1,7,1],["Free ride",7,1,7,0],["Shortfall",4,1,7,1]],Yi=[["neighbors","Neighbors pledging",Ft.length,"Each can commit "+ce(cr)+"."],["seed","Sponsor pledge",Bn.length,"A fixed offer from a local business."],["value","Value to you",yt.length,"What the repair is worth to your household."]];function yn(t,e){return`<button class="lemma-link" data-theorem-id="Roads.${t}">${k("CodeXml",16)}${e} ${k("ArrowUpRight",14)}</button>`}function ih(){return`<svg id="road-map" viewBox="0 0 640 220" role="img">
    <defs>
      <g id="road-tree" stroke="#38382f" stroke-linecap="round">
        <path d="M0 29C-13 30-10 4 0 3C10 2 15 29 0 29Z" fill="#e9e5d6"/>
        <path d="M0 42V14M0 25L5 19M0 21L-4 17" fill="none"/>
      </g>
    </defs>
    ${Ft.map((e,n)=>{const a=68+n%5*126,r=n<5?13:144;return`<g transform="translate(${a} ${r})" class="road-home">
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
  </svg>`}function sh(){return`<section class="panel road-scene">
    <div class="panel-top"><h2>Our street</h2><strong id="road-status"></strong></div>
    ${ih()}
    <div class="road-key"><span> Pledged</span><span>Passed</span></div>
    <div class="road-total"><strong id="road-total"></strong><span id="road-gap"></span></div>
    <div class="road-meter" aria-hidden="true"><div></div></div>
    <div class="road-decision" role="group" aria-label="Your decision">
      ${["Pass","Pledge "+ce(cr)].map((t,e)=>`
        <button data-road-choice="${e}"><strong>${t}</strong><span id="road-net-${e}"></span></button>`).join("")}
    </div>
    <p id="road-settlement" aria-live="polite"></p>
  </section>`}function oh(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="road-reset">${k("RotateCcw",15)}Reset</button></div>
    <div class="presets">${Qi.map(([t],e)=>`<button data-road-preset="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Yi.map(([t,e,n,a])=>`<div class="lever">
      <label for="road-${t}">${e}<output id="road-${t}-out" for="road-${t}"></output></label>
      <input id="road-${t}" type="range" min="0" max="${n-1}" aria-describedby="road-${t}-help">
      <p id="road-${t}-help">${a}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="road-result" aria-live="polite"></div>
  </section>`}function lh(){return`<section class="panel projects road-comparison">
    <div class="panel-top"><h2>When does paying help you?</h2>
      <button class="reset" id="road-table">${k("Table2",16)}Data table</button></div>
    <p>Each bar shows how much you gain or lose by pledging instead of passing. Select a number of neighbors to try that case.</p>
    <div class="road-chart" role="group" aria-label="Net change from pledging, by neighbors who pledge">
      ${Ft.map((t,e)=>`<button data-road-count="${e}"><span><i></i><b></b></span><strong>${e}</strong></button>`).join("")}
    </div>
    <p class="road-axis">Neighbors pledging</p>
    <div class="road-breakdown">
      <div><h3>Below the target</h3><p>If your pledge still leaves a gap, everyone gets a refund. Even someone who values the repair highly can be indifferent about paying.</p>
      ${yn("refund_if_short","Refund rule")}</div>
      <div><h3>At the tipping point</h3><p>Your pledge makes the difference. You gain if the repair is worth more to you than the payment.</p>
      ${yn("pivotal_gain","Pivotal pledge")}</div>
      <div><h3>Already covered</h3><p>You can use the repaired road either way. Passing saves you the entire pledge. This is the free-rider incentive.</p>
      ${yn("free_rider","Free riding")}</div>
    </div>
  </section>`}function ch(t,e,n){aa("table","Road repair outcomes",`<p>Sponsor ${ce(Bn[t])} · Value to you ${ce(yt[e])}</p>
    <div class="data-scroll"><table><thead><tr><th>Neighbors</th><th>Pass net</th><th>Pledge net</th><th>Change</th><th>Repair if you pledge</th></tr></thead>
    <tbody>${Ft.map((a,r)=>{const{choices:[i,o],gain:l}=a[t][e];return`<tr class="${r===n?"current":""}"><td>${r}</td><td>${_t(i.net)}</td><td>${_t(o.net)}</td><td>${_t(l)}</td><td>${o.built?"Yes":"No"}</td></tr>`}).join("")}</tbody></table></div>`)}function dh(t,e,n){Ft.forEach((a,r)=>{const{gain:i}=a[t][e],o=x('[data-road-count="'+r+'"]');o.setAttribute("aria-pressed",String(r===n)),o.setAttribute("aria-label",`${r} ${r===1?"neighbor":"neighbors"}, ${_t(i)} change`),o.style.setProperty("--height",Math.abs(i)/yt.at(-1)*100+"%"),o.dataset.sign=i<0?"loss":i>0?"gain":"tie",o.querySelector("b").textContent=_t(i)})}function xa(t){const[e,n,a,r]=t,{choices:i,gain:o}=Ft[e][n][a],l=i[r],c=[e+" of 9",ce(Bn[n]),ce(yt[a])];Yi.forEach(([v],S)=>{const A=x("#road-"+v);A.value=String(t[S]),A.style.setProperty("--pos",t[S]/+A.max*100+"%"),A.setAttribute("aria-valuetext",c[S]),x("#road-"+v+"-out").textContent=c[S]}),Qi.forEach((v,S)=>x('[data-road-preset="'+S+'"]').setAttribute("aria-pressed",String(t.every((A,T)=>A===v[T+1]))));const h=x("#road-map");h.classList.toggle("repaired",l.built),h.setAttribute("aria-label",`${e} neighbors pledged. You ${r?"pledged":"passed"}. ${l.built?"Road repaired":"Potholes remain"}.`),h.querySelectorAll(".road-home").forEach((v,S)=>v.classList.toggle("pledged",S===9?!!r:S<e)),x("#road-status").textContent=l.built?"Repair funded":"No repair",x("#road-total").textContent=`${ce(l.promised)} pledged · ${ce(Pa)} goal`,x("#road-gap").textContent=l.built?l.reserve?ce(l.reserve)+" in reserve":"Goal met":ce(l.short)+" short",x(".road-meter div").style.width=Math.min(100,100*l.promised/Pa)+"%",i.forEach(({net:v},S)=>{x('[data-road-choice="'+S+'"]').setAttribute("aria-pressed",String(S===r)),x("#road-net-"+S).textContent=_t(v)+" net"}),x("#road-settlement").textContent=l.built?`You pay ${ce(l.paid)} and get a repair worth ${ce(yt[a])} to you.`:"Everyone gets a full refund. You pay nothing and the potholes remain.";const[m,f]=i,[w,g]=m.built?["You can ride for free",`Others cover the bill. Passing saves you ${ce(cr)} without changing the repair.`]:f.built?["Your pledge decides it",o===0?"The repair is worth exactly what you would pay. You break even either way.":`Pledging gets the road fixed. You ${o>0?"gain":"lose"} ${ce(Math.abs(o))} compared with passing.`]:["One pledge falls short",`Even with your pledge, the fund is ${ce(f.short)} short. Either choice leaves you with ${ce(0)} net.`];x("#road-result").innerHTML=`<strong>${w}</strong><p>${g}</p>`,dh(n,a,e)}let ja;function L0(){ja?.abort(),ja=void 0}function uh(){return`<section class="panel road-game">
    <h2>What if everyone decides at once?</h2>
    <p>Now fix the value at $150 for every household and remove the sponsor. Choose a total number of pledges. Would anyone gain by changing their own decision while the other nine stay put?</p>
    <h3>Total pledges from all ten households</h3>
    <div class="game-counts" role="group" aria-label="Total pledges">${Je.roads.equilibria.map((t,e)=>`<button data-pledges="${e}">${e}</button>`).join("")}</div>
    <div id="game-verdict" aria-live="polite"></div>
    <div class="proof-links">${xt}${yn("nash_iff","Nash equilibria")}${yn("strict_nash_iff","Strict equilibria")}</div>
  </section>`}function Vs(t){const[e,n]=Je.roads.equilibria[t],a=(o,l)=>{const c=Ft[o]?.[Bn.indexOf(0)][yt.indexOf(150)];return c?`<strong>${_t(c.choices[l].net)} ${k("ArrowRight",17)} ${_t(c.choices[1-l].net)}</strong>`:`<span>${l?"Nobody pledged":"Everybody pledged"}</span>`},r=n?"Strict Nash equilibrium":e?"Weak Nash equilibrium":"A household can gain by switching",i=n?"Any one signer would lose $50 by pulling out. Either passer would lose $100 by joining. Any eight households can be the signers.":e?"One more pledge would still fall short. Nobody can gain by switching alone, even though all ten would benefit from a funded repair.":t===7?"One more pledge would fund the repair. A passer can gain $50 by joining.":"The repair still happens if one signer pulls out. That household would save $100.";document.querySelectorAll("[data-pledges]").forEach((o,l)=>o.setAttribute("aria-pressed",String(l===t))),x("#game-verdict").innerHTML=`<div class="game-payouts">
    <div>One signer withdraws${a(t-1,1)}</div><div>One passer joins${a(t,0)}</div></div>
    <h3>${r}</h3><p>${i}</p>`}function hh(t){if(!t||!/^\d-\d{1,3}-\d{1,3}-[01]$/.test(t))return;const[e,n,a,r]=t.split("-").map(Number),i=Bn.indexOf(n),o=yt.indexOf(a);if(!(e>=Ft.length||i<0||o<0))return[e,i,o,r]}function ph(t){L0(),ja=new AbortController;const{signal:e}=ja;x("#main").innerHTML=`<div class="page wrap cycle roads">
    <div class="crumb"><a href="#simulators">Simulators</a> / Road funding ${kt("road-funding")}</div>
    <div class="cycle-title"><div><h1>Who pays for the road?</h1>
      <p>Ten households share a road. The repair costs ${ce(Pa)}. If pledges fall short, everyone gets their money back.</p>
      <div class="road-links"><a href="#note/roads">Who builds roads? ${k("ArrowRight",14)}</a>
      <a href="#note/free-rider">The free-rider problem ${k("ArrowRight",14)}</a>
      <button id="road-share">${k("Link",14)} Copy scenario</button></div>
    </div></div>
    <div class="experiment">${sh()}${oh()}</div>
    ${lh()}
    ${uh()}
    <details class="panel premises"><summary>Contract terms and limits of the proof</summary>
      <p>Each household can pledge ${ce(cr)} or pass. A sponsor adds a fixed pledge. If total promises reach ${ce(Pa)}, the organizer collects every pledge in full. Any surplus stays in a maintenance reserve with no extra value in this exercise. Otherwise all pledges are refunded in full.</p>
      <p>Your net benefit equals your dollar value for a completed repair minus your actual payment. You know everyone else’s pledges and can use the road for free. The model omits uncertainty, generosity, reputation, repeated dealings and the cost of enforcing a contract.</p>
      <p>A larger sponsor pledge can only help reach the target when household pledges stay fixed. It can also remove your reason to pay. These results leave open how many neighbors would actually contribute and how a community would organize or maintain its roads.</p>
      <div class="proof-links">${xt}${yn("seed_monotone","Sponsor pledge")}</div>
    </details>
    <a class="reading-banner" href="#read/assurance-contracts">${k("BookOpen",24)}<div><strong>How do assurance contracts work?</strong><span>Explore what a refund can change when neighbors share the benefits.</span></div>${k("ArrowRight",20)}</a>
  </div>`;const n=hh(t);document.querySelectorAll("[data-pledges]").forEach((l,c)=>l.onclick=()=>Vs(c)),Vs(n&&n[1]===0&&yt[n[2]]===150?n[0]+n[3]:8);let a=[];const r=x("#road-share");r.onclick=async()=>{const[l,c,h,m]=a,f=new URL(location.href);f.hash="simulator/road-funding/"+[l,Bn[c],yt[h],m].join("-");try{await navigator.clipboard.writeText(f.href),r.textContent="Link copied",window.setTimeout(()=>r.innerHTML=k("Link",14)+" Copy scenario",1800)}catch{window.prompt("Copy the scenario link",f.href)}};function i(){if(!n)return o(0);a=[...n],xa(a)}function o(l){const[,...c]=Qi[l];a=c,xa(a)}x("#road-reset").addEventListener("click",i,{signal:e}),x("#road-table").addEventListener("click",()=>ch(a[1],a[2],a[0]),{signal:e}),Yi.forEach(([l],c)=>{const h=x("#road-"+l);h.addEventListener("input",()=>{a[c]=h.valueAsNumber,xa(a)},{signal:e})});for(const[l,c]of[["preset",-1],["count",0],["choice",3]]){const h="data-road-"+l;document.querySelectorAll("["+h+"]").forEach(m=>{m.addEventListener("click",()=>{const f=Number(m.getAttribute(h));c===-1?o(f):(a[c]=f,xa(a))},{signal:e})})}i()}const Vi=Je.ecp,dr=[["Rail boom",7,0,8],["Capacity cut",7,0,2],["Public benefit",2,4,8]],Xi=[["Rail’s first bid","Bridges start at $32. Each successive lot is worth $2 less to its buyer.",8],["Public benefit per rail lot","An assumed benefit to others, omitted from private bids.",4],["Rail capacity","Bridges can use all the steel that rail cannot take.",8]],Wa=[["Market prices",["Current bids","Old bids","Price the benefit"]],["Central planning",["Local feedback","Fixed quota","Full information"]],["Project Cybersyn",["Capacity alerts","Bid feedback","Full feedback"]],["Walmart",["Outside quote","Frozen at $24"]]],Ke=[7,0,8],le=[0,0,0,0];let ke=1,Mt=4,tn=0;const Ki=()=>Vi[Ke[0]][Ke[1]][Ke[2]],Ce=t=>x("#"+t);function ci(t,e){const n=Ce(t);n.value=String(e),n.style.setProperty("--pos",100*e/+n.max+"%")}const un=(t,e)=>`<button class="lemma-link" data-theorem-id="${t}">${k("CodeXml",16)}${e} ${k("ArrowUpRight",14)}</button>`,ea=t=>`${t} rail · ${8-t} bridge${t===7?"":"s"}`;function mh(t){const[e,n]=Wa[t];return`<div class="allocation" id="rule-${t}">
    <div><label for="signal-${t}">${e}</label>
    <div class="choose-rule"><select id="signal-${t}" aria-label="${e} signal">${n.map((a,r)=>`<option value="${r}">${a}</option>`).join("")}</select>${k("ChevronDown",14)}</div></div>
    <div><div class="steel-strip" aria-hidden="true">${"<i></i>".repeat(8)}</div><span class="split-count"></span></div>
    <strong class="split-value"></strong><span class="split-loss"></span>
  </div>`}function fh(){return`<section class="panel board">
    <div class="panel-top"><h2>Who gets the steel?</h2><button class="reset" id="ecp-data">${k("Table2",16)}Data table</button></div>
    <p>Change the information each system receives using the menus below.</p>
    <div class="allocation headings"><span>System &amp; signal</span><div class="steel-key"><span>Rail</span><span>Bridges</span></div><span>Value</span><span>Gap</span></div>
    ${Wa.map((t,e)=>mh(e)).join("")}
    <div class="timebar">
      <button class="play" id="feedback-play"></button>
      <label id="round-label" for="round"></label>
      <input id="round" type="range" min="0" max="4" aria-label="Feedback round"/>
      <div class="stepper"><button id="prev-round" aria-label="Previous round">${k("Minus",16)}</button><button id="next-round" aria-label="Next round">${k("Plus",16)}</button></div>
    </div>
    <p id="adjustment"></p>
  </section>`}function vh(){return`<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="reset-ecp">${k("RotateCcw",15)}Reset</button></div>
    <div class="presets">${dr.map(([t],e)=>`<button data-setup="${e}">${t}</button>`).join("")}</div>
    <div class="levers-body">${Xi.map(([t,e,n],a)=>`<div class="lever">
      <label for="ecp-${a}">${t}<output id="param-${a}" for="ecp-${a}"></output></label>
      <input type="range" min="0" max="${n}" id="ecp-${a}" aria-describedby="unit-${a}"/>
      <p id="unit-${a}">${e}</p>
    </div>`).join("")}</div>
    <div class="outcome" id="ecp-result" aria-live="polite"></div>
  </section>`}function bh(){return`<div class="panel puzzle">
    <div class="panel-top"><h2>Same inventory, different demand</h2>${xt}</div>
    <p>Try a separate test. You know there are eight lots and either crew can use all eight. You have to choose one split for two possible worlds. The bridge bid starts at $32 in both. There’s no extra public benefit.</p>
    <div class="worlds">${[2,6].map((t,e)=>`<div><h3>Rail starts at $${16+4*t}</h3>
      <div class="loss-plot" id="world-${e}" role="group" aria-label="Loss by number of rail lots at a first bid of $${16+4*t}">${Vi[t][0][8].scores.map((n,a)=>`<button data-guess="${a}" style="--height:${100*n[2]/72}%" title="${ea(a)} · $${n[2]} gap" aria-label="${ea(a)}, gap $${n[2]}"><i></i><span>${a}</span></button>`).join("")}</div>
      <p id="loss-${e}"></p></div>`).join("")}</div>
    <div class="puzzle-control"><label id="guess-label" for="guess"></label><input id="guess" type="range" min="0" max="8" aria-label="Steel lots to rail in both worlds"/></div>
    <p class="puzzle-answer" id="puzzle-answer" aria-live="polite"></p>
    <p>Each bar shows the value forgone at that rail allocation. With the same report, a deterministic rule gives the same answer twice. This limit applies to a ministry and a company alike. A signal distinguishing the worlds breaks the premise.</p>
    ${un("Calculation.indistinguishable_reports","Inspect the $8 bound")}
  </div>`}function gh(){x("#main").innerHTML=`<div class="page wrap ecp cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Economic calculation ${kt("ecp")}</div>
    <div class="steel-title"><h1>The Economic Calculation Problem</h1>
    <p>Eight lots of steel. Two competing uses. Can local reports do the work of prices?</p>
    <div><a href="#note/calculation">Follow the argument ${k("ArrowRight",15)}</a><a href="#read/calculation-debate">Academic critique ${k("ArrowRight",15)}</a></div></div>
    <div class="experiment">${fh()}${vh()}</div>
    <section class="panel signals"><div class="panel-top"><h2>What each system knows</h2>${xt}</div>
    <p>These rules are hypothetical. Chile’s Cybersyn and Walmart illustrate different uses of information. The steel experiment simplifies both.</p>
    <div class="signal-grid">${Wa.map(([t],e)=>`<div><h3>${t}</h3><p id="explain-${e}"></p><div id="more-${e}"></div></div>`).join("")}</div></section>
    ${bh()}
    <details class="panel premises"><summary>Scoring, proof assumptions and limits</summary>
      <p>Use a common dollar yardstick. If x lots go to rail, the other 8 − x go to bridges. Sum the first x rail bids and first 8 − x bridge bids. Add the public benefit once per rail lot. The gap is the best feasible value minus the value of the chosen split. Transfers and the common stock cost do not change this ranking.</p>
      <p>Let t equal the first rail bid minus $16, divided by four. Let e equal the benefit per rail lot divided by four. Each additional lot used by either side earns $2 less than the last. With capacity c, the gain from moving one feasible lot to rail and the best rail quantity are</p>
      <div class="formula">${en(String.raw`\Delta V(x)=4(t+e-x)-2`)}</div>
      <div class="formula">${en(String.raw`x^*=\min(t+e,c,8)`)}</div>
      <p>Positive gains stop at the unique peak. No dynamics for finding the market quote are assumed. The quoted price supports the split if indifferent buyers decline extra units. A feedback round permits one reassignment, with no delay or manipulation of the comparisons. Rounds count messages and revisions, with no assumption about elapsed time or the cost of price discovery.</p>
      <p>These examples take the bids, outside benefit, feasible projects and common evaluation rule as given. Their discovery and legitimacy are at issue in the calculation debate. The score need not measure welfare. A public benefit is a stipulated weight, and bids reflect ability to pay. The setup omits complementary inputs, entrepreneurship and changing expectations.</p>
      <div class="proof-links">${un("Calculation.marginal_change","Marginal gain")}${un("Calculation.unique_best","Unique optimum")}${un("Feedback.omitted_benefit","Missing benefits")}${un("Feedback.local_direction","Local reports")}</div>
    </details>
    <a class="reading-banner" href="#read/calculation-debate">${k("BookOpen",24)}<div><strong>Can socialism solve the calculation problem?</strong><span>Lange, computational planning, shadow prices, worker councils and the Austrian response.</span></div>${k("ArrowRight",20)}</a>
  </div>`,Xi.forEach((t,e)=>Ce("ecp-"+e).oninput=()=>{rt(),Ke[e]=Ce("ecp-"+e).valueAsNumber,Yt()}),Wa.forEach((t,e)=>Ce("signal-"+e).onchange=()=>{rt(),le[e]=Number(Ce("signal-"+e).value),Yt()}),dr.forEach((t,e)=>x('[data-setup="'+e+'"]').onclick=()=>Xs(e)),x("#reset-ecp").onclick=()=>{Mt=4,ka(),Xs(0)},x("#ecp-data").onclick=yh,x("#prev-round").onclick=()=>_r(ke-1),x("#next-round").onclick=()=>_r(ke+1),Ce("round").oninput=()=>_r(Ce("round").valueAsNumber),x("#feedback-play").onclick=()=>{if(tn){rt();return}ke===4&&(ke=0),tn=window.setInterval(()=>{ke++,ke===4&&rt(),Yt()},1050),Yt()},Ce("guess").oninput=()=>{Mt=Ce("guess").valueAsNumber,ka()},document.querySelectorAll("[data-guess]").forEach(t=>t.onclick=()=>{Mt=Number(t.dataset.guess),ka()}),Yt(),ka()}function rt(){clearInterval(tn),tn=0,document.querySelector("#feedback-play")&&O0()}function O0(){const t=x("#feedback-play");t.innerHTML=k(tn?"Pause":"Play",15),t.title=tn?"Pause feedback":"Play feedback",t.setAttribute("aria-label",t.title)}document.addEventListener("visibilitychange",()=>{document.hidden&&rt()});document.addEventListener("click",t=>{tn&&t.target.closest("[data-theorem-id],#about")&&rt()});function _r(t){rt(),ke=t,Yt()}function Xs(t){rt();const[,e,n,a]=dr[t];Ke.splice(0,3,e,n,a),le.fill(0),ke=t===2?4:1,Yt()}function Ks(){const{markets:t,reports:e,best:n,quota:a,frozen:r}=Ki(),[i,,o]=t[le[0]];return[i,[e[0][ke],a,n][le[1]],[a,e[1][ke],e[0][ke]][le[2]],le[3]===0?o:r]}function Yt(){const{scores:t,markets:e,quota:n,best:a}=Ki(),[r,i,o]=Ke,[,l]=e[le[0]],c=le[1]===0||le[2]!==0,h=["$"+(16+4*r),"$"+i*4,String(o)];Xi.forEach((S,A)=>{ci("ecp-"+A,Ke[A]),Ce("ecp-"+A).setAttribute("aria-valuetext",h[A]),x("#param-"+A).textContent=h[A]}),dr.forEach((S,A)=>x('[data-setup="'+A+'"]').setAttribute("aria-pressed",String(Ke.every((T,C)=>T===S[C+1])))),Ks().forEach((S,A)=>{const[,T,C]=t[S],O="#rule-"+A+" ";Ce("signal-"+A).value=String(le[A]),x(O+".steel-strip").querySelectorAll("i").forEach((I,L)=>I.classList.toggle("rail",L<S)),x(O+".split-count").innerHTML=ea(S)+(A===0||A===3?`<span> · $${A===3&&le[3]?24:l} per lot</span>`:""),x(O+".split-value").textContent="$"+T,x(O+".split-loss").textContent="$"+C,x(O+".split-loss").classList.toggle("met",C===0)}),ci("round",ke),x("#round-label").textContent="Feedback · "+ke+" / 4",Ce("round").disabled=!c,Ce("prev-round").disabled=!c||ke===0,Ce("next-round").disabled=!c||ke===4,Ce("feedback-play").disabled=!c,O0(),x("#adjustment").textContent=c?"Each feedback round moves at most one lot. Other rules apply immediately.":"Select a feedback rule above to play the revision process.",x("#ecp-result").innerHTML=`<strong>Best split · ${ea(a)}</strong><p>Value totals bids plus any public benefit. The gap measures the loss against the best feasible split of $${t[a][1]}.</p>`;const[m,f,w,g]=Ks();[[`${["Current rail and bridge bids","The old $32 starting bid for both uses","Rail bids including the public benefit"][le[0]]} support a quote of $${l} per lot. Rail gets ${m}. ${t[m][2]?"The chosen bids leave $"+t[m][2]+" of possible value unrealized.":"The split maximizes the selected score."}`,"Calculation.market_clears","Supporting price"],[[`Starting from ${n} rail lots, the board asks whether one reassignment improves the full score. After ${ke} rounds it assigns ${f} to rail. Accurate answers suffice in four rounds.`,"The board keeps four lots for each side, rerouting the excess if capacity binds. It receives no news of changed priorities.",`The board knows every bid, benefit and constraint. Enumerating all ${o+1} feasible splits gives the maximum directly. Who supplies these inputs remains open.`][le[1]],le[1]===0?"Feedback.convergence":le[1]===1?"Calculation.indistinguishable_reports":"Calculation.optimal",["Convergence","Missing information","Optimality"][le[1]]],[`A capacity alert diverts ${4-n} of the original four rail lots. ${["The network sees no further change in priorities.","Now add local comparisons of bids alone.","Now add local comparisons including the public benefit."][le[2]]} Rail ends up with ${w}. The added channels are hypothetical.`,"#note/cybersyn","Chile’s telex network"],[`A head office sees bridge returns and ${le[3]?"a fixed $24 transfer price":"the market row’s $"+l+" quote"}. It reserves bridge lots worth more than that, sends ${g} to rail and redirects overflow. ${le[3]?"The old price reproduces the quota.":"Try freezing the outside price."}`,le[3]?"Feedback.frozen_quote":"Feedback.external_quote","Internal allocation"]].forEach(([S,A,T],C)=>{x("#explain-"+C).textContent=S;const O=x("#more-"+C);O.dataset.for!==A&&(O.dataset.for=A,O.innerHTML=A.startsWith("#")?`<a href="${A}">${T} ${k("ArrowRight",14)}</a>`:un(A,T),C===3&&O.insertAdjacentHTML("beforeend",'<a href="#note/walmart">Walmart '+k("ArrowRight",14)+"</a>"))})}function ka(){ci("guess",Mt),x("#guess-label").textContent=ea(Mt),document.querySelectorAll("[data-guess]").forEach(e=>e.setAttribute("aria-pressed",String(Number(e.dataset.guess)===Mt)));const t=[2,6].map((e,n)=>{const a=Vi[e][0][8],r=a.scores[Mt][2];return x("#loss-"+n).innerHTML=`<strong>$${r} gap</strong> · Best at ${a.best} rail lots`,r});x("#puzzle-answer").textContent=Mt===4?"You found the smallest possible worst loss. Both worlds lose $8.":`The larger loss is $${Math.max(...t)}. Try to get both gaps below $8 by picking another bar.`}function yh(){rt();const{scores:t,best:e}=Ki();aa("table","Every feasible split",`<p>First rail bid $${16+4*Ke[0]} · Benefit $${4*Ke[1]} · Rail capacity ${Ke[2]}</p>
    <div class="data-scroll"><table><thead><tr><th>Rail</th><th>Bridges</th><th>Bids</th><th>Value</th><th>Gap</th></tr></thead><tbody>
    ${t.map((n,a)=>`<tr class="${a===e?"current":""}"><td>${a}</td><td>${8-a}</td>${n.map(r=>`<td>$${r}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>The highlight marks the best split under the selected benefit.</p>`)}const hn=36,B0=13,Rr="#201f1b",Zs="#de9800";function Js(t,e){const n=t.getBoundingClientRect();return Math.min(12,Math.max(0,Math.round((e-n.left-hn)*12/(n.width-B0-hn))))}function wh(t,e,n){const a=t.clientWidth,r=t.clientHeight,i=(a-hn-B0)/12,o=v=>hn+v*i,l=a<480,c=(r-30)/2,h=[],m=(v,S,A,T="")=>`<text x="${v}" y="${S}" ${T}>${A}</text>`,f=(v,S)=>`<path d="${v}" ${S}/>`,w=(v,S,A,T,C)=>f(`M${v},${S}L${A},${T}`,C),g=(v,S,A,T)=>`<circle cx="${v}" cy="${S}" r="${A}" fill="${T}" stroke="#fff" stroke-width="1.5"/>`;h.push(`<svg width="100%" height="100%" role="img" aria-label="Quarter ${n}. The loan rate is ${e[n][1]} percent. ${e[n][3]} projects are active. ${e[n][5]} have been abandoned." viewBox="0 0 ${a} ${r}">`);for(const[v,S]of(l?["Expansion","Peak","Rollover"]:["Funding phase","Peak funding","Loan rollover"]).entries()){const A=n<5?v===0:n<9?v===1:v===2;h.push(m(o(2+4*v),13,S,`class="${A?"now":"phase"}"`))}for(const v of[0,1]){const S=30+v*c,A=S+c-(v===0?58:32),T=v===0?8:12,C=F=>A-(A-S)*F/T,O=v===0?1:3,I=v===0?0:2,L=F=>e.map((H,V)=>`${o(V)},${C(H[F])}`),D=L(O),j=L(I);for(let F=0;F<5;F++){const H=F*T/4;h.push(w(hn,C(H),o(12),C(H),'stroke="#e1dfd7" stroke-dasharray="3 4"')),h.push(m(hn-9,C(H)+4,H+(v===0?"%":""),'style="text-anchor:end"'))}h.push(f("M"+D.join("L")+"L"+j.slice().reverse().join("L")+"Z",'fill="#ffcc2d" opacity=".24"'));for(const F of[4,8])h.push(w(o(F),S,o(F),A,'stroke="#b8b2a1" stroke-dasharray="3 3"'));h.push(w(o(n),S-6,o(n),A+4,'stroke="#292720" stroke-width="1.2" stroke-dasharray="3 3"')),h.push(f("M"+D.join("L"),`fill="none" stroke="${Rr}" stroke-width="2.8" stroke-linejoin="round"`)),h.push(f("M"+j.join("L"),`fill="none" stroke="${Zs}" stroke-width="2.7" stroke-dasharray="6 5"`));for(let F=0;F<=12;F++)F!==n&&h.push(g(o(F),C(e[F][O]),3,Rr)),F%(l?3:2)===0&&h.push(m(o(F),A+21,"Q"+F,F===n?'class="now"':""));e[n][I]!==e[n][O]&&h.push(g(o(n),C(e[n][I]),5,Zs)),h.push(g(o(n),C(e[n][O]),5.5,Rr))}h.push("</svg>"),t.innerHTML=h.join("")}const xh=Je.cycle,We=[5,0,0];let de=6,Rt=0;const eo=[["Temporary credit","Extra bank lending that expires in Q9–12."],["Voluntary saving","Extra funds backed by deferred consumption."],["Later saving","New saving that arrives as credit expires."]],Zi=[{label:"Credit boom",values:[5,0,0]},{label:"Savings boom",values:[0,5,0]},{label:"Soft landing",values:[5,0,5]}],z0=new ResizeObserver(()=>F0()),ta=()=>xh[We[0]][We[1]][We[2]],Un=t=>`<button data-theorem-id="Cycle.${t}" class="lemma-link">${k("CodeXml",16)}${t} ${k("ArrowUpRight",14)}</button>`,D0=(t,e)=>{t.value=String(e),t.style.setProperty("--pos",e/Number(t.max)*100+"%")},pn=(t,e="project")=>t+" "+e+(t===1?"":"s"),kh=()=>de===0?"Starting point":de<=4?"Expansion":de<=8?"Peak funding":"Rollover";function $h(){wt(),z0.disconnect()}function wt(){clearInterval(Rt),Rt=0,document.querySelector("#run-cycle")&&Ji()}function Ji(){const t=x("#run-cycle");t.innerHTML=k(Rt?"Pause":"Play",15),t.setAttribute("aria-label",Rt?"Pause cycle":"Play cycle"),t.title=Rt?"Pause cycle":"Play cycle"}function Sh(){if(Rt)return wt();de===12&&(de=0),Rt=window.setInterval(()=>{de++,Ua(),de===12&&wt()},950),Ji(),Ua()}document.addEventListener("click",t=>{Rt&&t.target.closest("[data-theorem-id],#about")&&wt()});document.addEventListener("visibilitychange",()=>{document.hidden&&wt()});function F0(){const t=document.getElementById("timeline");t&&wh(t,ta(),de)}function Ah(){x("#main").innerHTML=`<div class="page wrap cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Business cycles ${kt("cycle")}</div>
    <div class="cycle-title"><div class="pair">${[Ue[2],Ue[3]].map(e=>`<img class="portrait" src="${e.portrait}" alt="">`).join("")}</div>
      <div><h1>Austrian Business Cycle Theory</h1><p>Ludwig von Mises &amp; F. A. Hayek <span>·</span> An illustrative model of credit and investment</p></div>
    </div>
    <div class="experiment">
      <section class="panel path">
        <div class="panel-top"><h2>From boom to bust</h2><button class="reset" id="cycle-data">${k("Table2",16)}Data table</button></div>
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
            <button id="q-prev" aria-label="Previous quarter">${k("Minus",16)}</button>
            <button id="q-next" aria-label="Next quarter">${k("Plus",16)}</button>
          </div>
        </div>
      </section>
      <section class="panel levers">
        <div class="panel-top"><h2>Funding assumptions</h2><button id="cycle-reset" class="reset">${k("RotateCcw",15)}Reset</button></div>
        <div class="presets">${Zi.map(({label:e},n)=>`<button data-preset="${n}">${e}</button>`).join("")}</div>
        <p>Four projects have funding at the start. Compare temporary bank credit with loans backed by real saving.</p>
        <div class="levers-body">${eo.map(([e,n],a)=>`<div class="lever">
           <label for="lever-${a}">${e}<output id="out-${a}" for="lever-${a}"></output></label>
           <input type="range" id="lever-${a}" min="0" max="8" step="1" aria-describedby="hint-${a}"/>
           <p id="hint-${a}">${n}</p>
         </div>`).join("")}</div>
        <div class="outcome" id="outcome" aria-live="polite"></div>
      </section>
    </div>
    <section class="panel projects">
      <div class="panel-top"><h2 id="portfolio-title"></h2><button data-theorem-id="Cycle.marginal_project">${k("CodeXml",17)} Project rule</button></div>
      <p>Each tile shows a project’s annual yield. Only yields strictly above the loan rate qualify.</p>
      <div id="ladder"></div>
      <div class="ladder-key" id="ladder-key"></div>
      <p class="story" id="story"></p>
    </section>
    <section class="cycle-proof">
      <div class="panel-top"><h2>Why the projects fail or survive</h2>${xt}</div>
      <div id="cycle-steps"></div>
    </section>
    <details class="panel premises"><summary>Model assumptions and limits</summary>
      <p>There are twelve long projects, one per yield from 1% to 12%. Each project needs one equal loan, renewed every quarter. Rates are comparable annual quotes. Firms rank projects by yield and act as if the current quote will persist. A loan at a project’s own yield gives zero margin, so the firm passes.</p>
      <p>Four lots of real saving are available initially. At each date the bank posts the lowest nonnegative whole percentage rate at which enough loans are available for the projects that qualify. With F lots the quote is max(0, 12 − F)%. For the saving-based benchmark, omit temporary credit. This is a stylized rate schedule, not an estimate of a real economy’s natural rate.</p>
      <p>From Q0 to Q4, voluntary saving and temporary credit rise in four steps. The funding mix holds through Q8. Between Q8 and Q12, temporary lending falls to zero and later saving takes its place. The model rounds funding to whole lots. At each rollover the highest yields get priority. Entry stops at Q4. New capacity beyond the original cohort stays idle.</p>
      <p>The shaded gap shows plans that depend on temporary finance. Abandonment is the model’s proxy for realized malinvestment. It assumes no outside refinancing, no conversion of projects to other uses, and no rescue by higher future yields. A bust here means a contraction in this cohort. The model makes no forecast of GDP, employment or total losses.</p>
      <div class="proof-links">${Un("eligible_count")} ${Un("market_clears")} ${Un("boom_endpoint")} ${Un("rollover_endpoint")}</div>
    </details>
    <a class="reading-banner" href="#read/cycle-paper">${k("BookOpen",24)}<div><strong>When does cheap credit mislead investors?</strong><span>Read the paper, objections, and sources from Mises, Hayek, and their critics.</span></div>${k("ArrowRight",20)}</a>
  </div>`;const t=x("#timeline");z0.observe(t),t.onpointerdown=e=>{!e.isPrimary||e.button!==0||(t.setPointerCapture(e.pointerId),Fn(Js(t,e.clientX)))},t.onpointermove=e=>{t.hasPointerCapture(e.pointerId)&&Fn(Js(t,e.clientX))},x("#run-cycle").onclick=Sh,x("#quarter").oninput=e=>Fn(e.target.valueAsNumber),x("#q-prev").onclick=()=>Fn(de-1),x("#q-next").onclick=()=>Fn(de+1),x("#cycle-data").onclick=Th,x("#cycle-reset").onclick=()=>to(0),document.querySelectorAll("[data-preset]").forEach((e,n)=>e.onclick=()=>to(n)),eo.forEach((e,n)=>x("#lever-"+n).oninput=a=>{wt(),We[n]=a.target.valueAsNumber,di()}),Ji(),di()}function to(t){wt(),de=t===2?12:6,We.splice(0,3,...Zi[t].values),di()}function Fn(t){wt(),de=Math.min(12,Math.max(0,t)),Ua()}function di(){const[,,t]=We,[e,n,,a,r]=ta()[4],[,i,,,,o]=ta()[12];document.querySelectorAll("[data-preset]").forEach((c,h)=>c.setAttribute("aria-pressed",String(Zi[h].values.every((m,f)=>m===We[f])))),We.forEach((c,h)=>{D0(x("#lever-"+h),c),x("#out-"+h).textContent=String(c)}),x("#outcome").innerHTML=`<strong>${o?pn(o)+" abandoned":"All projects survive"} by Q12</strong>
    <p>${r?`At the peak, ${pn(r)} ${r===1?"relies":"rely"} on temporary funding. ${t?`Later saving covers ${Math.min(r,t)}.`:"No new saving arrives at rollover."}`:"No project relies on temporary funding at the peak."}</p>`;const l=[["The interest rate signal",`The benchmark is ${e}%. The bank quotes ${n}%. ${r?"Firms assume cheap loans will last and commit labor and equipment to long projects.":"Both rates coincide. Temporary credit creates no extra opening here."}`,String.raw`r_* - r = ${e} - ${n} = ${r}`,"rate_wedge"],["Exposure to malinvestment",`${pn(a)} qualify. ${r?`Yields above ${n}% through ${e}% depend on cheap credit. Equal lending backed by saving would support all ${a}.`:"All can be supported by voluntary saving. A low rate alone does not establish a mistake."}`,String.raw`E=\min(${We[0]},${e})=${r}`,"savings_comparison"],["The rollover test",`At Q12 the rate is ${i}%. ${o?`${pn(o)} ${o===1?"fails":"fail"} to qualify as credit expires. The unfinished projects represent malinvestment.`:"No commitment is lost. Remaining funding covers every project already started."}`,String.raw`B=\max(0,${r}-${t})=${o}`,"bust_size"]];x("#cycle-steps").innerHTML=l.map(([c,h,m,f],w)=>`<div class="panel">
    <h3><span class="ordinal">${w+1}</span>${c}</h3><p>${h}</p>
    <div class="formula">${en(m)}</div>${Un(f)}</div>`).join(""),Ua()}function Ua(){const[t,e,n,a,r,i,o]=ta()[de];D0(x("#quarter"),de),x("#q-label").textContent="Q"+de+" · "+kh(),x("#q-prev").disabled=de===0,x("#q-next").disabled=de===12,x("#rate").textContent=e+"%",x("#natural").textContent=t+"%",x("#live").textContent=String(a),x("#backed").textContent=String(n),x("#portfolio-title").textContent="Q"+de+" · Project viability";const l=["Backed by saving","Exposed","Abandoned","Not started"],c=[a-r,r,i,12-o];x("#ladder").innerHTML=Array.from({length:12},(h,m)=>{const f=m<a-r?0:m<a?1:m<o?2:3;return`<div class="status-${f}" aria-label="${12-m}% yield, ${l[f]}" title="${l[f]}">${12-m}%</div>`}).join(""),x("#ladder-key").innerHTML=l.map((h,m)=>`<span><i class="status-${m}"></i>${h} (${c[m]})</span>`).join(""),x("#story").textContent=de===0?"At 8%, only the four projects with yields of 9% through 12% qualify. Press play or drag either chart to trace the cohort.":`${pn(a)} ${a===1?"is":"are"} active. `+(r?`${r===1?"The project in gold needs":"The "+r+" in gold need"} continued cheap finance or more saving to survive. `:"Current saving can support all active projects. ")+(i?`So far ${pn(i)} ${i===1?"has":"have"} lost funding.`:""),F0()}function Th(){wt(),aa("table","Quarterly data",`<p>Temporary credit ${We[0]} · Voluntary saving ${We[1]} · Later saving ${We[2]}</p>
    <div class="data-scroll"><table><thead><tr>${["Q","Benchmark","Rate","Capacity","Active","Exposed","Closed","Starts to date"].map(t=>`<th>${t}</th>`).join("")}</tr></thead><tbody>
    ${ta().map((t,e)=>`<tr class="${e===de?"current":""}"><td>${e}</td>${t.map((n,a)=>`<td>${n}${a<2?"%":""}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>`)}const Ne=String.raw,Nh={Marginal:[["If one unit is lost, the household can give up its lowest-ranked use. Its score is the minimum over the uses served.",Ne`MU(q)=\min_{1\le i\le q}s_i`],["One more unit adds exactly one score to this set. Only the old minimum and the new score can determine the new minimum.",Ne`MU(q+1)=\min(MU(q),s_{q+1})`],["The minimum of two numbers never exceeds the first. It falls strictly when the new score is smaller than the old minimum.",Ne`MU(q+1)\le MU(q)`]],Capital:[["The discount factor for one year is positive. For a nonnegative premium it is at most one.",Ne`d=\frac{100}{100+r},\quad 0<d\le1`],["Each extra year applies the same factor to a positive amount. The exact value is used before rounding.",Ne`PV(t+1)=d\cdot PV(t)`],["For any two dates in increasing order, the later value has extra factors. They are below one for a positive premium and equal to one for a zero premium.",Ne`t<u\implies PV(u)\le PV(t)`]],Exchange:[["The first margin compares the buyer’s limit with the price. The second compares that price with the seller’s limit.",Ne`G_B=B-p,\quad G_S=p-S`],["Each margin is positive exactly when its first term exceeds the second. Both inequalities must hold.",Ne`B-p>0,\quad p-S>0`],["Combining the two tests gives the open interval of acceptable prices. Each implication can be reversed.",Ne`G_B>0\ \land\ G_S>0\iff S<p<B`]],Prices:[["At any price p, each shop buys the positive part of the gap between its cutoff and p.",Ne`d_i(p)=\max(0,v_i-p)`],["When price rises from p to q each shop cuts its use by the price increase, capped at its old use.",Ne`d_i(p)-d_i(q)=\min(q-p,d_i(p))`],["Both reductions are nonnegative. Adding the two local inequalities gives the same ordering for total demand.",Ne`p\le q\implies D(q)\le D(p)`]],Ceiling:[["Only price e makes the two schedules equal. Below e demand exceeds supply. Above e supply exceeds demand.",Ne`D(p)=S(p)\iff p=e`],["The posted price stays at equilibrium whenever the ceiling permits it. Otherwise it falls to the ceiling.",Ne`p=\min(e,c)`],["Since p is at most e, demand is 2e minus p and supply is p. Subtracting gives twice the gap, including zero when the ceiling does not bind.",Ne`D(p)-S(p)=2(e-p)`]]},no=["#262621","#d79b0a","#6e82a1"],ui=(t,e,n)=>Math.max(e,Math.min(t,n)),mn=t=>Math.round(t*100)/100;function ao(t,e){const n=a=>{const r=t[a][1];if(a===0)return t[1][1]-r;if(a===t.length-1)return r-t[a-1][1];const i=r-t[a-1][1],o=t[a+1][1]-r;return i*o>0?2*i*o/(i+o):0};return t.map(([a,r],i)=>{if(!i)return`M${a} ${r}`;if(!e)return`L${a} ${r}`;const[o,l]=t[i-1],c=(a-o)/3;return`C${mn(o+c)} ${mn(l+n(i-1)/3)} ${mn(a-c)} ${mn(r-n(i)/3)} ${a} ${r}`}).join(" ")}function H0(t){return t<420?[43,t-14]:[57,t-21]}function Ch(t,e,n){const a=t.getBoundingClientRect(),[r,i]=H0(a.width),o=ui((e-a.left-r)/(i-r),0,1);return Math.round((n.max-n.min)*o)+n.min}function Mh(t,e,n,a,r){const i=t.clientWidth,o=t.clientHeight;if(!i||!o)return;const[l,c]=H0(i),h=i<420,m=18,f=o-48,{points:w,labels:g,yTicks:v}=n,S=w.length,A=g.length===1,T=a-e.min,C=n.posted??T,O=v[0],I=v[v.length-1],L=Y=>mn(l+(c-l)*Y/(S-1)),D=Y=>mn(f-(Y/(n.scale||1)-O)/(I-O)*(f-m)),j=L(C),F=D(w[C][0]),H=(Y,re,me,be="middle",He="")=>`<text x="${Y}" y="${re}" text-anchor="${be}" ${He}>${me}</text>`,V=(Y,re,me,be,He="")=>`<path d="M${Y} ${re}L${me} ${be}" ${He}/>`,te=(Y,re,me,be)=>`<circle cx="${Y}" cy="${re}" r="${me}" ${be}/>`,G=[],Qe=g.map((Y,re)=>Y+" "+(n.format||String)(w[C][re])).join(", ");if(G.push(`<svg width="100%" height="100%" viewBox="0 0 ${i} ${o}" role="img" aria-label="${e.xLabel} ${C+e.min}. ${Qe}">
    <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f6bb0a" stop-opacity=".29"/><stop offset="1" stop-color="#ffca23" stop-opacity=".045"/>
    </linearGradient></defs>`),!A){const Y=h?76:94,re=(i+l-c+i-Y*g.length)/2;g.forEach((me,be)=>{const He=re+Y*be;G.push(V(He,6,He+15,6,`stroke="${no[be]}" stroke-width="2.6"`),H(He+21,10,me,"start"))})}v.forEach(Y=>{const re=D(Y*(n.scale||1));G.push(V(l,re,c,re,Y===0?'stroke="#aab5ac"':'stroke="#deddd4" stroke-dasharray="4 4"'),H(l-10,re+4,String(Y),"end"))}),G.push(V(l,m,l,f,'stroke="#b9c3ba"'));const Se=S>11?i<480?4:2:1;for(let Y=0;Y<S;Y+=Se)G.push(H(L(Y),f+21,String(Y+e.min),"middle",Y===T?'class="active-tick"':""));const _e=(m+f)/2,Ye=h?10:12;G.push(H((l+c)/2,o-3,e.xLabel,"middle",'class="axis-title"'),H(Ye,_e,e.yLabel,"middle",`class="axis-title" transform="rotate(-90 ${Ye} ${_e})"`));const et=g.map((Y,re)=>w.map((me,be)=>[L(be),D(me[re])]));A&&(G.push(`<path d="${ao(et[0],!0)} L${c} ${f} L${l} ${f}Z" fill="url(#wash)"/>`),G.push(V(l,F,j,F,'stroke="#aa7b09" stroke-dasharray="4 4" opacity=".65"'))),G.push(V(j,A?F:m+5,j,f,'stroke="#705300" stroke-width="1.25" stroke-dasharray="4 4"')),C!==T&&G.push(V(L(T),m+9,L(T),f,'stroke="#a86827" stroke-width="1.4" stroke-dasharray="4 4"'),H(L(T),m+5,"Cap","middle",'style="fill:#985917;font-weight:600"')),r&&C!==n.reference&&G.push(V(L(n.reference),m,L(n.reference),f,'stroke="#a26828" stroke-width="1.3" stroke-dasharray="4 4"'));for(const[Y,re]of et.entries()){const me=no[Y];G.push(`<path d="${ao(re,A)}" stroke="${me}" fill="none" stroke-width="${A?3.1:2.6}" stroke-linecap="round" stroke-linejoin="round"/>`),A&&re.forEach(([hr,pr],la)=>{la!==C&&G.push(te(hr,pr,h?3.1:4.15,`stroke="${me}" stroke-width="2.1" fill="#fff"`))}),r&&C!==n.reference&&G.push(te(...re[n.reference],5,'stroke="#fff" stroke-width="2" fill="#d59500"'));const[be,He]=re[C];G.push(te(be,He,A?12:9,`fill="${me}" fill-opacity=".16"`),te(be,He,A?7:5.3,`stroke="white" stroke-width="2" fill="${me}"`))}const ct=n.tip(C),Ve=ct.length*7.7+20,Re=29,Oe=Math.min(...et.map(Y=>Y[C][1])),Ht=A&&(h||C<3)?Ve*.41:0,Ae=ui(j-Ve/2+Ht,l-4,c-Ve+6),tt=Oe<Re+18+(A?0:15),an=tt?Oe+16:Oe-Re-18,zn=A&&tt&&c-j>Ve+20,dt=zn?j+17:Ae,Dn=zn?Oe-Re/2:an,Tt=ui(j,Ae+8,Ae+Ve-8),oa=tt?an:an+Re;G.push(`<g class="value-tag">
      <rect x="${dt}" y="${Dn}" width="${Ve}" height="${Re}" rx="6"/>
      <path display="${zn?"none":"inline"}" d="M${Tt-5} ${oa}l5 ${tt?-5:5}l5 ${tt?5:-5}Z"/>
      ${H(dt+Ve/2,Dn+19,ct)}
    </g></svg>`),t.innerHTML=G.join("")}const Ga=Ue.map(t=>t.defaults.slice());let it=0,qt=0,fn=-1,J=Ue[0],ge=Ga[0],wn=J.view(ge);function Ih(){Xe(),hi.disconnect()}function Eh(t){it=t;const e=Ue[t];x("#main").innerHTML=`<div class="page wrap sim-page">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${e.topic}${kt(e.id)}</div>
    <div class="tabs" role="group" aria-label="Economists">${Ue.map((a,r)=>`<button class="economist" data-select="${r}" aria-pressed="${r===it}">
        <img src="${a.portrait}" alt="" class="portrait ${a.id}"><span class="tab-text">
        <strong>${a.name}</strong><span>${a.topic}</span></span></button>`).join("")}</div>
    <div class="workspace"></div>
    <a class="more-cycle" href="#simulator/cycle">${k("ChartSpline")} Explore the Austrian business cycle model ${k("ArrowRight")}</a>
  </div>`,P0();const n=x(".economist[aria-pressed=true]");x(".tabs").scrollLeft=n.offsetLeft-x(".tabs").offsetLeft-12}function P0(){Xe(),fn=-1,J=Ue[it],ge=Ga[it],wn=J.view(ge),document.querySelectorAll(".economist").forEach((a,r)=>a.setAttribute("aria-pressed",String(it===r)));const t=J.params.map(({name:a,values:r,min:i},o)=>`<label class="parameter">
    <span>${a}</span><div class="field"><select aria-label="${a}" data-param="${o+1}">
    ${r.map((l,c)=>`<option value="${c+i}" ${c+i===ge[o+1]?"selected":""}>${l}</option>`).join("")}
    </select>${k("ChevronDown",16)}</div></label>`).join("");x(".workspace").innerHTML=`<section class="model panel" aria-labelledby="model-title">
    <div class="panel-top"><h2 id="model-title">${J.title}</h2>
      <button class="reset" data-act="reset" title="Reset model">${k("RotateCcw",15)} Reset</button></div>
    <p class="intro">${J.intro}</p>
    <div id="chart"></div>
    <div class="controls ${J.params.length>1?"two":""}">
      <div class="quantity">
        <label for="slider">${J.slider} <output id="reading" for="slider"></output></label>
        <div class="range-wrap">
          <button data-act="play" class="play"></button>
          <input type="range" min="${J.min}" max="${J.max}" step="1" value="${ge[0]}" id="slider">
          <div class="stepper">
            <button data-act="minus" aria-label="Decrease ${J.slider.toLowerCase()}">${k("Minus",16)}</button>
            <button data-act="plus" aria-label="Increase ${J.slider.toLowerCase()}">${k("Plus",16)}</button>
          </div>
        </div>
      </div>
      <div class="parameters">${t}</div>
    </div>
    </section>
    <section class="proof panel" aria-labelledby="proof-heading">
      <div class="panel-top"><h2 id="proof-heading">Visual Proof</h2>${xt}</div>
      <ol class="steps"></ol>
      <div class="conclusion"></div>
      <button class="primary" data-open="proof">${k("CodeXml",20)} View Lean proof ${k("ArrowRight",18)}</button>
    </section>
    <div class="under">
      <button data-open="model">${k("Info",16)}Model assumptions</button>
      <button data-open="table">${k("Table2",16)}Data table</button>
      <button data-open="source">${k("BookOpen",16)}${J.full} · ${J.year}</button>
    </div>`,x(".steps").innerHTML=wn.steps.map(([a],r)=>{const[i,o]=Nh[J.module][r];return`<li><span class="ordinal">${r+1}</span><div class="argument">
      <h3><button data-step="${r}" aria-expanded="false" aria-controls="reason-${r}">${a}${k("ChevronDown",15)}</button></h3>
      <p class="example"></p>
      <div class="reason" id="reason-${r}" hidden><p>${i}</p><div>${en(o)}</div></div>
      </div></li>`}).join(""),Xt(),ts();const e=x("#chart");hi.disconnect(),hi.observe(e);const n=a=>{Xe(),ge[0]=Ch(e,a.clientX,J),Xt()};e.onpointerdown=a=>{!a.isPrimary||a.button!==0||(e.setPointerCapture(a.pointerId),n(a))},e.onpointermove=a=>{e.hasPointerCapture(a.pointerId)&&n(a)},x("#slider").oninput=a=>{Xe(),ge[0]=a.currentTarget.valueAsNumber,Xt()},document.querySelectorAll("[data-param]").forEach(a=>{a.onchange=()=>{Xe(),ge[Number(a.dataset.param)]=Number(a.value),Xt()}})}document.addEventListener("click",t=>{qt&&t.target.closest("#about")&&Xe()});const hi=new ResizeObserver(()=>{document.querySelector("#chart")&&es()});function es(){Mh(x("#chart"),J,wn,ge[0],fn>0&&[0,1,3,4].includes(it))}function Xt(){wn=J.view(ge);const[t]=ge,e=x("#slider");e.value=t.toString(),e.style.setProperty("--pos",`${100*(t-J.min)/(J.max-J.min)}%`),x("#reading").textContent=(it>1?"$":"")+t,x("[data-act=minus]").disabled=t===J.min,x("[data-act=plus]").disabled=t===J.max;const n=it===0&&ge[1]===2;x(".intro").textContent=n?"With equally ranked uses, marginal utility can stay the same as supply grows.":J.intro,document.querySelectorAll(".example").forEach((a,r)=>{a.textContent=wn.steps[r][1]}),x(".conclusion").innerHTML=en(wn.formula),es()}function ts(){const t=x(".play");t.innerHTML=k(qt?"Pause":"Play",15),t.title=qt?"Pause simulation":"Play simulation",t.setAttribute("aria-label",t.title)}function Xe(){qt&&(clearInterval(qt),qt=0,document.querySelector(".play")&&ts())}function _h(){if(qt)return Xe();ge[0]===J.max&&(ge[0]=J.min,Xt()),qt=window.setInterval(()=>{ge[0]++,Xt(),ge[0]===J.max&&Xe()},1100),ts()}document.addEventListener("visibilitychange",()=>{document.hidden&&Xe()});document.addEventListener("click",t=>{const e=t.target.closest("button");if(!e)return;const{act:n,select:a,open:r,index:i}=e.dataset;if(a!==void 0&&(location.hash="simulator/"+Ue[Number(a)].id),r&&["proof","model","table","source"].includes(r)){Xe();const o=i===void 0?it:Number(i);rh(r,Ue[o],Ga[o])}if(e.dataset.step!==void 0){const o=Number(e.dataset.step);fn=o===fn?-1:o,document.querySelectorAll("[data-step]").forEach((l,c)=>{l.setAttribute("aria-expanded",String(c===fn)),x("#reason-"+c).hidden=c!==fn}),es()}n==="play"&&_h(),n==="reset"&&(Ga[it]=J.defaults.slice(),P0(),x("[data-act=reset]").focus({preventScroll:!0})),(n==="minus"||n==="plus")&&(Xe(),ge[0]+=n==="minus"?-1:1,Xt())});const pi=En.audit,j0={roads:{name:"toll_break_even",title:"How many tolls pay the bill?",result:"At a fixed positive toll, annual toll revenue covers cost precisely when paid crossings reach the cost divided by the toll, rounded up. This calculation leaves demand open.",formula:String.raw`q\ \geq\ \left\lceil C/t\right\rceil`},ip:{name:"contract_counterexample",title:"Can one promise bind a stranger?",result:"A counterexample with two people satisfies the rule that all signatories are bound while leaving a non-signatory free. A general restriction needs an additional premise, for example a statute.",formula:String.raw`(\forall x,\ A(x)\to R(x))\not\Rightarrow\forall x,\ R(x)`},calculation:{name:"bridge_reversal",title:"When does the cheaper design change?",result:"Design A uses two extra beams and saves two hours. If the beam price rises from below the hourly wage to above it, the cheaper design switches from A to B.",formula:String.raw`A-B=2(p_{\rm steel}-w)`}},mi=Object.keys(pi);function Rh(t){if(!Object.hasOwn(pi,t))return;const e=t.split(".")[0];aa("proof","Lean proof",`<div class="proof-select">
      <label for="file">Theorem</label><div class="field"><select id="theorem">${mi.filter(r=>r.startsWith(e+".")).map(r=>`<option value="${r}" ${r===t?"selected":""}>${r.split(".")[1]}</option>`).join("")}</select>${k("ChevronDown",16)}</div>
      ${xt}</div><input hidden id="file" value="${e}"/>
      <div id="code-view" data-theorem="${t}"></div>
      <details class="audit"><summary>Verification details</summary>
      <p>${N(En.version)}. Trust level 0. No unfinished proofs or custom axioms.</p>
      <p id="deps"></p><p>Source SHA-256</p><code>${En.sourceHash}</code></details>`);const n=x("#theorem"),a=()=>{x("#code-view").dataset.theorem=n.value,x("#deps").textContent="Standard foundations used by this theorem — "+(pi[n.value].join(", ")||"none"),li()};n.onchange=a,a()}function qh(t){const e=j0[t];return e?`<aside class="capsule"><div>${xt}</div><h3>${e.title}</h3>
    <p>${e.result}</p><div class="formula">${en(e.formula)}</div>
    <button class="action" data-theorem-id="Institutions.${e.name}">${k("CodeXml")}Inspect the proof</button></aside>`:""}function Lh(){const t=[{title:"The Economic Calculation Problem",module:"Calculation",url:"#simulator/ecp",summary:"How marginal bids support an allocation, and why identical physical reports can hide different opportunity costs."},{title:"Prices and local feedback",module:"Feedback",url:"#simulator/ecp",summary:"When a board converges on the best split, what a firm can infer from a quote, and when private bids omit a benefit."},{title:"Austrian Business Cycle Theory",module:"Cycle",url:"#simulator/cycle",summary:"Rate compression, commitments beyond sustainable funding, and the conditions for abandonment at rollover."},{title:"Who pays for the road?",module:"Roads",url:"#simulator/road-funding",summary:"How a refund changes the risk of pledging, when one household can tip a repair into funding and when it can ride for free."},{title:"Rental homes and openings",module:"Housing",url:"#simulator/rental-access",summary:"When can rental stock grow while fewer homes become available to new tenants?"},{title:"Choice under uncertainty",module:"Ambiguity",url:"#simulator/uncertain-choice",summary:"When do decision rules disagree, and how much is perfect information worth?"},{title:"Dividing a balance sheet",module:"Division",url:"#simulator/exit-ledger",summary:"Which payment achieves equal net wealth per person, and when is it affordable?"},{title:"Incentives, funding and welfare",module:"Debate",url:"#critiques",summary:"Compare incentives to undercut, test three funding promises and see why ordinal preferences cannot determine a sum of utilities."},{title:"Incentives and identification",module:"Reasoning",url:"#studies/R58",summary:"What an observed outcome can identify, how an incentive can reward a hidden loss and when a voluntary project can cover its costs."},{title:"Money and capital",module:"Money",url:"#studies/R10",summary:"How a loan changes a balance sheet, what redemption requires and why the same technologies can change rank twice."},{title:"Markets and labor",module:"Markets",url:"#studies/R170",summary:"How market power, freight, information and bargaining change comparisons of feasible choices."},{title:"Rights, authority and risk",module:"Liberties",url:"#studies/R6",summary:"Examples about remedies, vetoes, voting and enforcement. The choice of rights and duties is a separate argument."},...ki.map(e=>({title:Nn[e.id].title,module:e.module,url:"#simulator/"+e.id,summary:Nn[e.id].method,prefix:e.prefix})),...Ue.map(e=>({title:e.title,module:e.module,url:"#simulator/"+e.id,summary:e.claim})),...Object.entries(j0).map(([e,n])=>({title:n.title,module:"Institutions",url:"#read/"+e,summary:n.result,proof:n.name}))];x("#main").innerHTML=$o("Lean proofs",`${mi.length} theorems checked in Lean 4. Each result depends on the assumptions in its model.`)+`<div class="wrap page proof-list">
    <details class="methods"><summary>What does verification mean?</summary>
       <p>Lean checks each proof against its statement. The build rejects warnings, unfinished proofs and dependencies beyond Lean’s standard foundations. The charts use values computed in Lean. Browser rendering and written interpretations are separate from this check.</p>
       <p>The historical claims, ethical premises and economic assumptions are open to debate. Select a theorem to see the definitions, hypotheses, proof, and audit details.</p></details>
    ${t.map(e=>{const n=mi.filter(a=>{const[r,i]=a.split(".");return"prefix"in e?a.startsWith(e.prefix):e.module==="Institutions"&&"proof"in e?i===e.proof||e.proof==="bridge_reversal"&&i==="bridge_comparison":r===e.module||e.module==="Marginal"&&r==="Examples"});return`<article class="panel proof-row"><div><h2>${e.title}</h2><p>${e.summary}</p><a class="read-link" href="${e.url}">${e.url.startsWith("#studies/")?"Open study":e.module==="Institutions"?"Read the argument":e.module==="Debate"?"Explore critiques":"Open simulator"} ${k("ArrowRight",15)}</a></div>
       <div class="lemmas">${n.map(a=>`<button data-theorem-id="${a}">${k("CodeXml",16)}${a.split(".")[1]}${k("ArrowUpRight",14)}</button>`).join("")}</div></article>`}).join("")}</div>`}const Hn=2e3,W0={dateStyle:"medium",timeStyle:"short"},Oh=new Intl.DateTimeFormat("en",W0),Bh=new Intl.DateTimeFormat("cs",W0),$a=new Map,Sa=new Set;function zh(){return`<section id="comments" aria-labelledby="comments-title">
    <h2 id="comments-title">Comments <span id="comment-count">0</span></h2>
    <form id="comment-form">
      <label for="comment-body">Join the discussion</label>
      <div id="comment-notice">Anyone can read and copy your comment and public key on Nostr. You’ll need a Nostr browser extension (NIP-07) to sign when you post.</div>
      <textarea id="comment-body" rows="3" required aria-describedby="comment-notice comment-length" placeholder="Share a question or argument…" dir="auto"></textarea>
      <div class="comment-actions">
        <span id="comment-length">0 / 2,000</span>
        <button id="comment-submit" class="action" disabled type="submit">${k("MessageSquare",16)}Post comment</button>
      </div>
      <div id="comment-status" role="status" aria-live="polite"></div>
    </form>
    <div id="comment-empty">No comments yet.</div>
    <ol id="comment-list" aria-label="Comments, newest first"></ol>
  </section>`}function U0(t){const e=document.getElementById("comments");return e?.dataset.slug===t?e:null}function Dh(t){const e=document.createElement("li");e.dataset.eventId=t.id,e.innerHTML=`<div class="comment-meta">
    <details>
      <summary class="comment-author"></summary>
      <div class="author-card">
        <button type="button" class="copy-npub">${k("Copy",14)}Copy npub</button>
        <code class="author-npub"></code>
        <button type="button" class="copy-hex">${k("Copy",14)}Copy hex key</button>
        <code class="author-hex"></code>
        <div class="copy-status" role="status"></div>
      </div>
    </details>
    <time></time>
  </div>
  <div class="comment-text" dir="auto"></div>`;const n=vn(t.pubkey);e.querySelector(".comment-author").textContent=n.slice(0,12)+"…"+n.slice(-7);const a=e.querySelector(".comment-text");a.dataset.written=$l(t.content),a.textContent=t.content;const r=e.querySelector("time"),i=new Date(t.created_at*1e3);Number.isFinite(i.getTime())?(r.dateTime=i.toISOString(),r.dataset.cs=Bh.format(i),r.textContent=Oh.format(i)):r.textContent="Date unavailable";const o=e.querySelector(".copy-status");for(const[l,c]of[["npub",n],["hex",t.pubkey]])e.querySelector(".author-"+l).textContent=c,e.querySelector(".copy-"+l).onclick=async()=>{try{await navigator.clipboard.writeText(c),o.textContent=l==="npub"?"Npub copied.":"Hex key copied."}catch{o.textContent="Select the full key above to copy it manually."}};return e}function fi(t){const e=U0(t);if(!e)return;const n=kl(t),a=e.querySelector("#comment-list");e.querySelector("#comment-count").textContent=String(n.length),e.querySelector("#comment-empty").hidden=n.length>0;const r=new Map(Array.from(a.querySelectorAll("li"),l=>[l.dataset.eventId,l])),i=new Set(n.map(l=>l.id));for(const[l,c]of r)(!l||!i.has(l))&&c.remove();let o=a.firstElementChild;for(const l of n){const c=r.get(l.id)??Dh(l);c!==o&&a.insertBefore(c,o),o=c.nextElementSibling}}function Fh(t){const e=document.getElementById("comments");if(!e)return;e.dataset.slug=t;const n=e.querySelector("#comment-form"),a=n.querySelector("textarea"),r=n.querySelector("button"),i=n.querySelector("#comment-length"),o=n.querySelector("#comment-status"),l=()=>{const c=Array.from(a.value).length,h=Sa.has(t);a.readOnly=h,a.setAttribute("aria-invalid",String(c>Hn)),r.disabled=h||!a.value.trim()||c>Hn,i.textContent=c.toLocaleString("en")+" / 2,000",o.dataset.state=h?"pending":c>Hn?"error":"",o.textContent=h?"Waiting for your signature and relay confirmation…":c>Hn?"Shorten your comment to 2,000 characters.":""};a.value=$a.get(t)??"",a.oninput=()=>{a.value?$a.set(t,a.value):$a.delete(t),l()},n.onsubmit=async c=>{c.preventDefault();const h=a.value.trim();if(!h||Sa.has(t)||Array.from(a.value).length>Hn)return;Sa.add(t),l();let m="";try{await xl(t,h),$a.delete(t)}catch(v){m=v instanceof Error&&v.message?v.message:"Could not post. Check your Nostr extension and connection."}finally{Sa.delete(t)}const f=U0(t);if(!f)return;const w=f.querySelector("textarea");m||(w.value=""),w.dispatchEvent(new Event("input"));const g=f.querySelector("#comment-status");g.dataset.state=m?"error":"success",g.textContent=m||"Comment published on Nostr.",m||fi(t)},l(),fi(t)}const _n=t=>t.replace(/\/$/,""),Qa=new Map;for(const[t,e]of Xl)Qa.set(_n(e.url),t);for(const t of So)Qa.set(_n(t.url),t.id),t.alternate&&Qa.set(_n(t.alternate.url),t.id);const Hh=new Map(Ze.map(t=>[_n(t.url),t.id]));function Ph(t){const e=_n(t.url),n=Qa.get(e),a=Hh.get(e);return!n&&!a?"":`<div class="source-companions">
    ${a?`<a href="#archive/${a}">${k("ChartSpline",15)} View evidence record</a>`:""}
    ${n?`<a href="#collection/${n}">${k("BookOpen",15)} Reading guide</a>`:""}
  </div>`}function G0(t){return`<div class="citation"><span>${N(t.author)} · ${N(t.year)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${N(t.url).replaceAll('"',"&quot;")}">${N(t.title)} ${k("ExternalLink",15)}</a><p>${N(t.note)}</p></div>`}function Ma(t,e,n=""){return`<a href="#${t}" data-anchor="${t}" ${n}>${e}</a>`}function ro(t){return N(t).replace(/\[(\d+(?:,\s*\d+)*)\]/g,(e,n)=>`<sup>${n.split(",").map(a=>Ma("cite-"+a.trim(),"["+a.trim()+"]")).join(" ")}</sup>`)}function jh(t){const e=To.get(t.id),n=g=>e?.shelf==="study"&&t.sources.some(v=>v.title===g)?'translate="no" data-no-definitions':c,a=ki.find(g=>g.article===t.id),r=$i.filter(g=>g.readings.includes(t.id)||t.notes?.includes(g.id)),i=It(t.id)?.event,o=new Date((i?.created_at??0)*1e3),l=i?`<details class="nostr-signature"><summary>${k("ShieldCheck",15)}Signed on Nostr · ${vn(i.pubkey).slice(0,12)}…${vn(i.pubkey).slice(-5)} · <time data-cs="${o.toLocaleDateString("cs")}">${o.toLocaleDateString("en")}</time></summary><p>Author public key</p><code>${vn(i.pubkey)}</code><p>Nostr address</p><a href="nostr:${os(i)}">${os(i)}</a><p>Event ID</p><code>${i.id}</code></details>`:"",c=Si(t.title+" "+t.answer),h=t.sources,m=Kn.get(t.id),f=m&&Ii[t.id],w=Ni.filter(g=>t.related.includes(g.id));x("#main").innerHTML=`<div class="page wrap reader">
    <div class="crumb"><a href="#library">Library</a> / ${e?`<a href="#library/${e.shelf}">${No[e.shelf]}</a>`:'<a href="#library/reading">Readings</a>'} ${kt(t.id)}</div>
    <div class="reader-layout">
    <article>
      <div class="byline"><span>${t.topic}</span><b>·</b>${t.kind}<b>·</b>${t.level}<b>·</b>${Pl(t)} min read</div>
      <h1 ${c}>${N(t.title)}</h1>
      ${l}
      <p class="lead" ${c}>${ro(t.answer)}</p>
      ${e?`<div class="reading-actions"><a class="reading-link" href="${e.href}">${k("ArrowUpRight",16)} ${{question:"Open question",study:"Open study",evidence:"View evidence record",debate:"See the debate guide"}[e.shelf]}</a>
        ${e.proof&&!i?`<button class="reading-link" data-theorem-id="${N(e.proof)}">${k("ShieldCheck",16)} View Lean proof</button>`:""}</div>`:""}
      ${Eo.has(t.id)?`<a class="action" href="#claims/${t.id}">See the debate guide ${k("ArrowRight",16)}</a>`:""}
      ${a?`<a class="action" href="#simulator/${a.id}">Test the argument in a model →</a>`:""}
      ${["roads","public-goods","assurance-contracts"].includes(t.id)?'<a class="action" href="#simulator/road-funding">Try the road funding simulator →</a>':""}
      ${["rent-control","housing-supply","czech-housing","private-zoning"].includes(t.id)?'<a class="action" href="#simulator/rental-access">Test rental availability →</a>':""}
      ${["robust-choice","science-funding"].includes(t.id)?'<a class="action" href="#simulator/uncertain-choice">Compare decision rules →</a>':""}
      ${["orderly-exit","dividing-assets"].includes(t.id)?'<a class="action" href="#simulator/exit-ledger">Divide assets and debt →</a>':""}
      ${t.id==="cycle-paper"?'<a class="action" href="#simulator/cycle">Run the business cycle model →</a>':""}
      ${["calculation-debate","calculation","cybersyn","walmart"].includes(t.id)?'<a class="action" href="#simulator/ecp">Run the calculation experiment →</a>':""}
      ${t.sections.map((g,v)=>`<section id="part-${v}" ${g.heading===m?.section?'data-review-start tabindex="-1"':g.heading===f?.heading[0]?'data-evidence-start tabindex="-1"':""}><h2 ${n(g.heading)}>${N(g.heading)}</h2>${g.paragraphs.map(S=>`<p ${c}>${ro(S)}</p>`).join("")}</section>`).join("")}
      ${m?`<section class="next"><h2>Counterarguments</h2><a href="#claims/review/${t.id}">${N(m.title)} ${k("ArrowRight",16)}</a></section>`:""}
      ${qh(t.id)}
      ${h.length?`<section id="bibliography"><h2>Sources &amp; notes</h2><ol class="bibliography">${h.map((g,v)=>`<li id="cite-${v+1}">${G0(g)}${Ph(g)}<button class="return-link" hidden>${k("ArrowLeft",14)}Return to passage</button></li>`).join("")}</ol></section>`:""}
      ${r.length?`<section class="next"><h2>Related questions</h2>${r.map(g=>`<a href="#note/${g.id}">${N(g.title)} ${k("ArrowRight")}</a>`).join("")}</section>`:""}
      ${w.length?`<section class="next"><h2>Related reading</h2>${w.map(g=>`<a href="${qa(g)}">${N(g.title)} ${k("ArrowRight")}</a>`).join("")}</section>`:""}
      ${zh()}
    </article>
    <aside class="contents"><div class="cover">${ra(e?.cover??t.id)}</div>
      <details class="reading-terms" hidden><summary>${k("BookOpen",16)} <span>Terms in this article</span><small translate="no"></small></summary><div translate="no"></div></details>
      <h3>On this page</h3>
      ${t.sections.map((g,v)=>Ma("part-"+v,N(g.heading),n(g.heading))).join("")}
      ${h.length?Ma("bibliography","Sources & notes"):""}
      ${Ma("comments","Public comments")}
      <span data-nostr-status></span>
      <button data-up>${k("ArrowUp",15)} Back to top</button></aside>
    </div></div>`,Fh(t.id)}function Q0(){const t=new Map;function e(a,r){const i=_n(a.url);t.has(i)||t.set(i,{s:a,entries:[]}),t.get(i).entries.push(r)}for(const a of Ra)for(const r of a.sources)e(r,a.id);for(const a of Ue)e({title:a.book,author:a.full,note:a.chapter,year:String(a.year),url:a.url},a.id);for(const a of Ze)e({...a,note:a.locator},"archive/"+a.id);for(const a of So)e({author:a.author,year:a.year,title:a.title,url:a.url,note:a.publisher},"collection/"+a.id),a.alternate&&e({author:a.author,year:a.year,title:a.alternate.title,url:a.alternate.url,note:a.alternate.publisher},"collection/"+a.id);for(const[a,r]of Ao){const i=Dl(a);for(const[o]of r)e({...i,note:i.locator},"studies/"+o)}x("#main").innerHTML=$o("Sources",`Browse ${t.size} linked sources, from original texts to empirical research and competing views.`)+`<div class="wrap page sources">
    ${Fl("Search by author, title, or subject")}
    <div class="sources-list"></div>${Ju()}</div>`;const n=a=>{const r=mo(a),i=[...t.values()].filter(({s:o,entries:l})=>{const c=Jt([o.author,o.title,o.note,o.year,...l].join(" "));return r.every(h=>c.includes(h))}).sort((o,l)=>{const c=h=>r.filter(m=>Jt(h.author+" "+h.title).includes(m)).length;return c(l.s)-c(o.s)||o.s.author.localeCompare(l.s.author)});x(".sources-list").innerHTML=i.map(({s:o,entries:l})=>`<div class="source-row">${G0(o)}
      <div>${Ni.filter(c=>l.includes(c.id)).map(c=>`<a class="read-link" href="${qa(c)}">${N(c.title)} ${k("ArrowRight",15)}</a>`).join("")}${Ze.filter(c=>l.includes("archive/"+c.id)).map(c=>`<a class="read-link" href="#archive/${c.id}">View evidence record ${k("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("collection/")).map(c=>`<a class="read-link" href="#${c}">Reading guide · ${N(jl.get(c.slice(11)).title)} ${k("ArrowRight",15)}</a>`).join("")}${l.filter(c=>c.startsWith("studies/")).map(c=>`<a class="read-link" href="#${c}">${N(Co.get(c.slice(8))[1])} ${k("ArrowRight",15)}</a>`).join("")}</div></div>`).join("")||'<p class="empty">No sources found. Try an author’s surname.</p>'};Hl("",n),n("")}const Wh=30818;function Uh(t){const e=t.normalize("NFC").toLowerCase().replace(/[\p{White_Space}\uFEFF]+/gu,"-").replace(/[^\p{L}\p{M}\p{N}-]/gu,"").replace(/-+/g,"-").replace(/^-|-$/g,"").normalize("NFC");if(!e)throw new Error("Empty NIP-54 address for "+t);return e}function Gh(t){const e=t.trim().replace(/\s+/gu," ");if(!e)throw new Error("Empty wiki definition");return e.replace(/[\\`*_^~[\]{}<>#|!$:+@&"'=]|-(?=-)|\.(?=\.)/g,"\\$&").replace(/^(\d*)([-.)])(?=\s)/,"$1\\$2")}function Qh(t,e=Al()){const n=new Set,a=[];for(const r of t){const i=new Map;for(const o of["en","cs"]){const l=Uh(r[o][0]),c=i.get(l)??[];c.push(o),i.set(l,c)}for(const[o,l]of i){if(n.has(o))throw new Error("Duplicate NIP-54 address: "+o);n.add(o);const c=r[l[0]][0],h=new Set,m=l.map(f=>{const[w,g,...v]=r[f];w!==c&&h.add(w);for(const A of v)A!==c&&h.add(A);const S=Gh(g);return l.length===1?S:(f==="en"?"English — ":"Česky — ")+S});a.push({kind:Wh,created_at:e,content:m.join(`

`),tags:[["d",o],["title",c],["t",Sl],["term-id",r.id],...l.map(f=>["lang",f]),...[...h].map(f=>["alias",f])]})}}return a}const Yh=["id","title","summary","tags","notes","related","body"],Y0=[...Yh,"topic","level","kind"],io=["title","author","year","url","note"],Z=t=>x("#editor-"+t),vi=()=>x("#editor-pick"),cn=()=>x("#editor-question"),Vh={title:"Question",claim:"Claim",objection:"Objection",reply:"Reply",limit:"Limit"},Xh=[...xi].sort((t,e)=>t.title.localeCompare(e.title)),qr=t=>t.map(e=>`<option>${e}</option>`).join(""),Xn=t=>t.split(",").map(e=>e.trim()).filter(Boolean),sn=t=>t instanceof Error?t.message:"Could not finish the operation.";function V0(t){const e=document.createElement("fieldset");e.className="source-form",e.innerHTML=`<legend>Reference <span></span></legend>${io.map(n=>`<label>${n==="url"?"HTTPS URL":n[0].toUpperCase()+n.slice(1)}<input data-ref="${n}" type="text"></label>`).join("")}<button type="button" class="remove-source">${k("X",14)}Remove</button>`;for(const n of io)e.querySelector("[data-ref="+n+"]").value=t[n]??"";x("#source-fields").append(e)}function bi(){document.querySelectorAll(".source-form legend span").forEach((t,e)=>t.textContent=String(e+1))}function X0(){return Object.fromEntries(Y0.map(t=>[t,Z(t).value]))}function K0(){return Object.fromEntries(Ai.map(t=>[t,Z("brain-"+t).value]))}function Z0(){x("#editor-brain-fields").hidden=!Z("attach").checked;const t=new Set(Xn(Z("notes").value));for(const e of cn().options)e.disabled=t.has(e.value)}function J0(){return[...document.querySelectorAll(".source-form")].map(t=>Object.fromEntries([...t.querySelectorAll("[data-ref]")].map(e=>[e.dataset.ref,e.value])))}function Lr(t){return{values:{id:t?.id??"",title:t?.title??"",summary:t?.summary??"",body:t?El(t):"",topic:t?.topic??go[0],level:t?.level??bo[0],kind:t?.kind??"Explainer",tags:t?.tags.join(", ")??"",notes:t?.notes?.join(", ")??"",related:t?.related.join(", ")??""},sources:t?.sources.map(e=>({...e}))??[],brain:t?.brain,attached:!!t?.brain,locked:!!t,base:t?It(t.id)?.event.id:void 0}}function Or(t){for(const n of Y0)Z(n).value=t.values[n];for(const n of Ai)Z("brain-"+n).value=t.brain?.[n]??"";Z("attach").checked=!!t.attached;const e=x("#editor-brain");e.open=!!t.attached,Z0(),Z("id").readOnly=t.locked,t.values.id&&(Z("id").dataset.custom="yes"),x("#source-fields").replaceChildren(),t.sources.forEach(V0),bi()}function Aa(){const t=X0();if(!fo(t.id))throw new Error("Use a lowercase slug with letters, numbers and single hyphens. Simulator names are reserved.");const e=Xn(t.tags);if(e.includes("ancap-brain"))throw new Error("The tag ancap-brain is added automatically.");return _l(t.id,{title:t.title,summary:t.summary.trim()||void 0,tags:e,topic:t.topic,kind:t.kind,level:t.level,related:Xn(t.related),notes:Xn(t.notes),brain:Z("attach").checked?K0():void 0,sources:J0()},t.body)}function Kh(t){const e=t.brain;if(!e)return"";const n=(t.notes??[]).map(a=>{const r=xi.find(i=>i.id===a);return`<li><a href="#note/${r.id}">${N(r.title)}</a></li>`});return`<section class="question-preview">
    <p class="byline">Brain question</p><h2>${N(e.title)}</h2>
    ${Ai.slice(1).map(a=>`<h3>${Vh[a]}</h3><p>${N(e[a])}</p>`).join("")}
    <h3>Linked questions</h3><ul>${n.join("")}</ul></section>`}function Zh(t){return`<article><p class="byline">${t.topic} · ${t.level} · ${t.kind}</p><h1>${N(t.title)}</h1>
   <p class="lead">${N(t.answer)}</p>
   ${t.sections.map(e=>`<section><h2>${N(e.heading)}</h2>${e.paragraphs.map(n=>`<p>${N(n)}</p>`).join("")}</section>`).join("")}
   ${t.sources.length?`<section><h2>Sources &amp; notes</h2><ol>${t.sources.map(e=>`<li>${N(e.author)} · ${N(e.title)} (${N(e.year)}) — ${N(e.note)}</li>`).join("")}</ol></section>`:""}
   ${Kh(t)}</article>`}let we;function Jh(){we=void 0}function qe(t,e="info"){const n=x("#editor-status");n.dataset.state=e,n.textContent=t}function gi(){const t=vi(),e=we?.slug,n=new Set(Ra.map(a=>a.id));t.innerHTML='<option value="">New article</option>'+Ra.map(a=>`<option value="${a.id}">${N(a.title)}</option>`).join("")+Object.entries(No).filter(([a])=>a!=="reading").map(([a,r])=>`<optgroup label="${r}">${Array.from(Mo.values()).filter(i=>To.get(i.id)?.shelf===a&&!n.has(i.id)).map(i=>`<option value="${i.id}">${N(i.title)}</option>`).join("")}</optgroup>`).join(""),t.value=e??""}function e1(){if(!we||we.busy)return;gi();const t=we.slug,e=t?It(t):void 0;if(we.base!==e?.event.id){if(we.dirty){qe("Another revision arrived. Download your draft before loading the latest version.","error");return}ns(t)}}function ns(t){t&&!fo(t)&&(t=void 0);const e=t?bn(t):void 0,n=Ci.find(v=>v.id===t)??Mo.get(t??""),a=t?It(t)?.event:void 0,r={slug:t,dirty:!1,busy:!1,base:a?.id};we=r;const i=()=>"ancap-brain.studio.v1:"+ls+":"+(r.slug?"/"+r.slug:"new");x("#main").innerHTML=`<div class="wrap page studio">
    <div class="studio-head"><div><h1>Article studio</h1><p>Draft here, then sign with your Nostr extension.</p></div>
    <div><span data-nostr-status></span><small>${N(ls)}</small></div></div>
    <div class="studio-chooser">
      <select aria-label="Select article" id="editor-pick"></select>
      <a href="#studio" class="studio-btn" id="new-article">${k("Plus",16)} New article</a>
      <button id="editor-import" class="studio-btn">Import .md</button>
      <input id="editor-upload" type="file" accept=".md,text/markdown" hidden>
      <button id="editor-download" class="studio-btn">${k("Download",16)} Download .md</button>
    </div>
    <div class="studio-grid">
      <section class="panel write-pane">
        <div class="panel-top"><div class="mode-pick"><button id="editor-write" aria-pressed="true">Write</button><button id="editor-preview" aria-pressed="false">Preview</button></div><span id="editor-count"></span></div>
        <div id="write-fields">
          <label>Title<input id="editor-title" placeholder="What question are you answering?"></label>
          <label>Article slug<input id="editor-id" autocapitalize="off" spellcheck="false" placeholder="private-roads"></label>
          <label>Summary<textarea id="editor-summary" rows="2" placeholder="Defaults to the lead paragraph"></textarea></label>
          <label>Article body<textarea id="editor-body" rows="17" placeholder="Start with a short answer.&#10;&#10;## First argument&#10;&#10;Write a paragraph here."></textarea></label>
          <p>Separate paragraphs with blank lines. Use ## for section headings and [1] for the first source. The reader uses plain text for safety.</p>
          <details id="editor-brain">
            <summary>Brain questions <small>Optional</small></summary>
            <p>Link this reading to existing questions. You can also add a new question to the argument map.</p>
            <label>Add a link<select id="editor-question">
              <option value="">Choose an existing question…</option>
              ${Xh.map(v=>`<option value="${v.id}">${N(v.title)}</option>`).join("")}
            </select></label>
            <label>Brain question IDs<input id="editor-notes" placeholder="walmart, roads"></label>
            <label class="attach-question"><input type="checkbox" id="editor-attach">Include a new Brain question</label>
            <div id="editor-brain-fields" hidden>
              <p>Link at least one existing question above. Use plain text in all five fields. Allow up to 160 characters for the question and 600 for each response.</p>
              <label>Question<input id="editor-brain-title" placeholder="What would a skeptic ask?"></label>
              <label>Claim<textarea id="editor-brain-claim" rows="3" placeholder="Give a short answer."></textarea></label>
              <label>Objection<textarea id="editor-brain-objection" rows="3" placeholder="State the strongest challenge."></textarea></label>
              <label>Reply<textarea id="editor-brain-reply" rows="3" placeholder="Respond with a concrete example."></textarea></label>
              <label>Limit<textarea id="editor-brain-limit" rows="3" placeholder="Where does the argument stop?"></textarea></label>
            </div>
          </details>
          <details id="editor-refs"><summary>Sources and citations</summary><div id="source-fields"></div><button id="add-source" class="studio-btn">${k("Plus",15)} Add source</button></details>
        </div><div id="studio-preview" class="reader" hidden></div>
      </section>
      <aside><div class="panel publish-pane">
        <h2>Publication</h2>
        <label>Topic<select id="editor-topic">${qr(go)}</select></label>
        <div class="pair-fields"><label>Level<select id="editor-level">${qr(bo)}</select></label>
        <label>Format<select id="editor-kind">${qr(Rl.filter(v=>v!=="Simulator"))}</select></label></div>
        <label>Tags<input id="editor-tags" placeholder="Prices, markets, Mises"></label>
        <label>Related article IDs<input id="editor-related" placeholder="roads, calculation"></label>
        <p>Separate entries with commas. Publishing sends a public NIP-23 event to the configured relay. Sign with the same account to update an article.</p>
        <button id="editor-publish" class="action">${k("ArrowUp",16)} Sign and publish</button>
        <div id="editor-status" role="status"></div>
        <div class="studio-tools">
        <button id="editor-event">Download unsigned article · NIP-23</button>
        <button id="editor-wiki">Download unsigned definitions · NIP-54</button>
        <a id="editor-read" ${e?`href="#read/${e.id}"`:"hidden"}>Open article ${k("ArrowRight",15)}</a>
        <button id="editor-reset">Discard local draft</button>
        ${n?'<button id="editor-restore">Load repository version</button>':""}
        <button id="editor-delete" ${a?"":"hidden"}>Withdraw Nostr edition</button>
        </div>
      </div>
      <p class="studio-help">This unlisted page is accessible to anyone who knows its address. The relay decides which signatures may publish. Local drafts stay in this tab.</p></aside>
    </div>
  </div>`,gi(),vo();let o=Lr(e);!e&&t&&(o.values.id=t,o.locked=!0);let l=!1;try{const v=sessionStorage.getItem(i());if(v){const S=JSON.parse(v);S.values&&Array.isArray(S.sources)&&(o=S,r.base=o.base,l=!0,r.dirty=!0)}}catch{}Or(o);const c=()=>x("#editor-count").textContent=(Z("body").value.trim().match(/\S+/g)??[]).length+" words";c(),qe(l?"Draft restored in this tab.":a?"Editing a signed Nostr edition.":n?"Editing a repository article.":"New draft. No keys are stored here.");const h=v=>{v||(x("#studio-preview").innerHTML=Zh(Aa())),x("#write-fields").hidden=!v,x("#studio-preview").hidden=v,x("#editor-write").setAttribute("aria-pressed",String(v)),x("#editor-preview").setAttribute("aria-pressed",String(!v))};function m(){r.dirty=!0,c();try{sessionStorage.setItem(i(),JSON.stringify({values:X0(),attached:Z("attach").checked,brain:K0(),sources:J0(),base:r.base,locked:Z("id").readOnly})),qe("Draft saved in this tab.")}catch{qe("Storage unavailable. Download your draft to keep a copy.")}}const f=()=>{try{sessionStorage.removeItem(i())}catch{}};function w(v){r.busy=v,document.querySelectorAll(".studio input,.studio button,.studio select,.studio textarea").forEach(S=>S.disabled=v)}x("#editor-pick").onchange=()=>location.hash="studio"+(vi().value?"/"+vi().value:""),x(".studio-grid").oninput=v=>{if(v.target===cn()){const S=new Set(Xn(Z("notes").value));cn().value&&S.add(cn().value),Z("notes").value=[...S].join(", "),cn().value=""}(v.target===Z("attach")||v.target===Z("notes")||v.target===cn())&&Z0(),v.target===Z("title")&&!Z("id").readOnly&&!Z("id").dataset.custom&&(Z("id").value=Z("title").value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replace(/[^a-z0-9]+/g,"-").slice(0,80).replace(/^-|-$/g,"")),v.target===Z("id")&&(Z("id").dataset.custom="yes"),x("#studio-preview").hidden||h(!0),m()},x("#add-source").onclick=()=>{V0({}),bi(),m()},x("#source-fields").onclick=v=>{const S=v.target.closest(".remove-source");S&&(S.closest("fieldset").remove(),bi(),m())},x("#editor-write").onclick=()=>h(!0),x("#editor-preview").onclick=()=>{try{h(!1)}catch(v){qe(sn(v),"error")}};function g(v,S,A){const T=document.createElement("a");T.download=v,T.href=URL.createObjectURL(new Blob([S],{type:A+";charset=utf-8"})),T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),1e3)}x("#editor-wiki").onclick=()=>{const v=Qh(ac);g("definitions.jsonl",v.map(S=>JSON.stringify(S)).join(`
`)+`
`,"application/x-ndjson")},x("#editor-event").onclick=()=>{try{const v=Aa(),S=It(v.id)?.event,A=Tl(v,S?.id===r.base?S:void 0);g(v.id+".json",JSON.stringify(A,null,2)+`
`,"application/json")}catch(v){qe(sn(v),"error")}},x("#editor-download").onclick=()=>{try{const v=Aa();g(v.id+".md",Nl(v),"text/markdown")}catch(v){qe(sn(v),"error")}},x("#editor-import").onclick=()=>Z("upload").click(),Z("upload").onchange=async()=>{const v=Z("upload").files?.[0];if(v){Z("upload").value="";try{if(v.size>7e5)throw new Error("Choose a smaller Markdown file.");const S=Cl(v.name.replace(/\.md$/i,""),await v.text());if(r!==we||r.dirty&&!confirm("Replace the current draft with this file?"))return;if(r.slug&&S.id!==r.slug)throw new Error("Choose New article first, or import a file with the same slug.");const A=Lr(S);if(!r.slug&&bn(S.id))throw new Error("Select the existing article before importing an update.");A.locked=!!r.slug,r.base=A.base,Or(A),h(!0),m()}catch(S){r===we&&qe(sn(S),"error")}}},x("#editor-reset").onclick=()=>{(!r.dirty||confirm("Discard this tab’s draft and load the latest version?"))&&(f(),ns(r.slug))},n&&(x("#editor-restore").onclick=()=>{if(r.dirty&&!confirm("Replace this tab’s draft with the repository version?"))return;const v=Lr(n);r.base=v.base,Or(v),h(!0),m()}),x("#editor-publish").onclick=async()=>{try{const v=Aa();if(r.slug!==v.id&&bn(v.id))throw new Error("This slug exists. Select that article to edit it.");w(!0),qe("Waiting for your signer and relay confirmation…","pending");const S=await Ml(v,r.base);if(we!==r)return;f(),r.slug=v.id,Mi(),gi(),r.base=S.id,r.dirty=!1,Z("id").readOnly=!0,history.replaceState(history.state,"","#studio/"+v.id),x("#editor-read").hidden=!1,x("#editor-read").setAttribute("href","#read/"+v.id),x("#editor-delete").hidden=!1,qe("Published. The relay accepted the signed article.","success")}catch(v){we===r&&qe(sn(v),"error")}finally{we===r&&w(!1)}},x("#editor-delete").onclick=async()=>{const v=r.slug?It(r.slug)?.event:void 0;if(!v||!r.slug||v.id!==r.base)return qe("Reload this revision before withdrawing it.","error");if(confirm("Send a signed Nostr deletion request? A repository copy will remain visible if one exists. Other clients may retain copies."))try{if(w(!0),await Il(v),we!==r)return;r.base=void 0,x("#editor-delete").hidden=!0,x("#editor-read").hidden=!n&&!It(r.slug),m(),qe("The relay accepted the deletion request. A local draft remains.","success")}catch(S){we===r&&qe(sn(S),"error")}finally{we===r&&w(!1)}}}const na=k("ArrowRight",16),el=t=>`<span aria-hidden="true" class="engraved-seal"><span class="seal-print">${ra(t.art)}</span></span>`;function t1(t){const e=Ya(t);return e===t.cases.length?"Review debate":e?"Resume · "+e+" of "+t.cases.length+" explored":t.level+" · "+t.cases.length+" cases"}function n1(t){const e=Ti.filter(n=>n.cases.some(a=>a.note===t));return e.length?`<h3>Guided debate</h3><div class="node-links">${e.map(n=>`<a href="${Tn(n,t)}">${N(n.title)} ${na}</a>`).join("")}</div>`:""}function tl(){x("#main").innerHTML=`<div class="cortex wrap guide-index">
    <a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a>
    <h1>Guided debates</h1>
    <a class="up-link" href="#claims">${k("Scale",17)} Explore claims about socialism and the state</a>
    <p>Pick a case and decide what follows. Compare the reasoning behind each answer, then check it against the sources. Your choices stay in this browser.</p>
    <div class="guide-library">${Ti.map(t=>`<a href="${Ia(t)}" class="guide-entry">
      ${el(t)}<div><small>${t1(t)}</small><h2>${N(t.title)}</h2><p>${N(t.summary)}</p></div>${na}
    </a>`).join("")}</div></div>`}function a1(t){const e=Ze.find(n=>n.id===t.source);return`<div class="case-tools">
      <a href="#note/${t.note}">${k("Brain",16)} Read the objection</a>
      ${t.model?`<a href="#simulator/${t.model}${t.scenario?"/"+t.scenario:""}">${k("ChartSpline",16)} Run simulator</a>`:""}
      ${t.proof?`<button data-theorem-id="${t.proof}">${k("ShieldCheck",16)} Lean proof</button>`:""}
      ${t.reading?`<a href="#read/${t.reading}">${k("BookOpen",16)} Further reading</a>`:""}
    </div>
    ${e?`<a class="case-source" href="#archive/${e.id}">${k("ScrollText",17)}<span>${N(e.title)} <small> · ${N(e.author)}, ${N(e.year)}</small></span>${k("ArrowUpRight",15)}</a>`:""}`}function nl(t,e){const n=Ya(t);return`<div class="outline-top">${el(t)}<div><small>${t.level}</small><h2>${N(t.title)}</h2></div></div>
    <nav aria-label="Cases">${t.cases.map((a,r)=>`<a href="${Tn(t,a.note)}" ${e===a.note?'aria-current="step"':""} class="${Ea(t,a)!==void 0?"seen":""}"><span>${Ea(t,a)!==void 0?k("Check",14):r+1}</span>${N(a.label)}</a>`).join("")}
    ${n===t.cases.length?`<a href="${Tn(t,"recap")}" ${e==="recap"?'aria-current="step"':""}><span>${k("BookOpen",13)}</span>Takeaways</a>`:""}</nav>
    <div class="guide-progress"><progress value="${n}" max="${t.cases.length}" aria-label="Cases explored"></progress>${n} of ${t.cases.length} explored</div>`}function r1(t){return`<article class="case-body recap">
    <div class="case-number">Takeaways</div>
    <h1>${N(t.title)}</h1>
    <p>${N(t.finding)}</p>
    <h2>What remains open?</h2>
    <p>${N(t.open)}</p>
    <h2>Review your choices</h2>
    ${t.cases.map(e=>`<a class="choice-review" href="${Tn(t,e.note)}"><div><small>${N(e.label)}</small>${N(e.options[Ea(t,e)][0])}</div>${na}</a>`).join("")}
    <div class="case-paging"><button id="restart-debate">${k("RotateCcw",15)} Start over</button><a class="guide-primary" href="#debates">More debates ${na}</a></div>
  </article>`}function i1(t,e,n){return`<article class="case-body">
    <div class="case-number">Case ${n+1} of ${t.cases.length} <b>·</b> ${N(e.label)}</div>
    <h1>${N(e.question)}</h1>
    <p>${N(e.situation)}</p>
    <div class="case-options" role="group" aria-label="Compare answers">${e.options.map(([a],r)=>`<button data-option="${r}" aria-pressed="false"><span>${"ABC"[r]}</span>${N(a)}</button>`).join("")}</div>
    <div class="case-feedback" aria-live="polite"></div>
    <details class="case-references"><summary>Check the argument</summary>${a1(e)}</details>
    <div class="case-paging">
      <a href="${n?Tn(t,t.cases[n-1].note):"#debates"}">${k("ArrowLeft",16)} ${n?"Previous":"All debates"}</a>
      <a class="guide-primary" id="next-case"></a>
    </div>
  </article>`}function al(t,e){const n=Ti.find(l=>l.id===t);if(!n)return tl();const a=Ya(n)===n.cases.length,r=e==="recap"&&a,i=n.cases.find(l=>l.note===e);if(!r&&!i){const l=Ia(n);return location.hash!==l&&history.replaceState(history.state,"",l),al(n.id,l.split("/")[2])}const o=i?.note??"recap";if(x("#main").innerHTML=`<div class="cortex wrap guide">
    <div class="guide-head"><a href="#debates">${k("ArrowLeft",16)} Guided debates</a><button id="share-case">${k("Link",16)} Copy link</button></div>
    <div class="case-layout"><aside class="guide-outline">${nl(n,o)}</aside>
      ${i?i1(n,i,n.cases.indexOf(i)):r1(n)}
    </div></div>`,x("#share-case").onclick=async l=>{const c=l.currentTarget;try{await navigator.clipboard.writeText(location.href),c.textContent="Link copied"}catch{window.prompt("Copy this link",location.href)}},!i){x("#restart-debate").onclick=()=>{if(confirm("Clear your answers for this debate and start again?")){for(const l of n.cases)delete yo[n.id+"/"+l.note];wo(),location.hash=Ia(n)}};return}s1(n,i)}function s1(t,e){const n=t.cases.indexOf(e),a=Array.from(document.querySelectorAll("[data-option]")),r=()=>{const i=Ea(t,e),o=i!==void 0,l=x("#next-case"),c=n===t.cases.length-1,h=Ya(t)===t.cases.length;if(l.href=h||c?Ia(t):Tn(t,t.cases[n+1].note),!o&&c&&(l.href="#debates"),l.innerHTML=(h?"Takeaways":o?c?"Finish earlier cases":"Next case":c?"Leave for later":"Skip for now")+na,l.classList.toggle("quiet",!o),!o)return;a.forEach((f,w)=>f.setAttribute("aria-pressed",String(w===i)));const m=i===e.best;x(".case-feedback").innerHTML=`<div><h2>${m?"What follows":"Where the reasoning slips"}</h2><p>${N(e.options[i][1])}</p>
      ${m?"":`<h3>Better supported · ${"ABC"[e.best]}</h3><p>${N(e.options[e.best][0])} ${N(e.options[e.best][1])}</p>`}</div>`,x(".guide-outline").innerHTML=nl(t,e.note),x(".case-references").open=!0};a.forEach((i,o)=>i.onclick=()=>{yo[t.id+"/"+e.note]=o,wo(),r();const l=x(".case-feedback");l.getBoundingClientRect().bottom>innerHeight-30&&l.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}),r()}const xn=k("ArrowRight",16),rl={N:"New topic",P:"Previously partial",E:"Already covered"},Ta=[{key:"all",title:"Both books",rows:Vt},{key:"U",title:"Urza",rows:Vt.filter(t=>t.id.startsWith("U"))},{key:"R",title:"Rothbard",rows:Vt.filter(t=>t.id.startsWith("R"))},{key:"faq",title:"Urza’s FAQ",rows:Vt.filter(t=>Kl(t.id))}],Br=t=>Vt.filter(e=>e.previous===t).length,as=t=>t.id.startsWith("R")?"Rothbard":"Urza",dn=t=>"#books/"+t.id,o1=new Map(Vt.map(t=>[t.id,Jt([t.title,t.original,_o(t.id),as(t),t.argument,t.examination,t.locator,Va(t.question).title,...Object.keys(t.references??{})].join(" "))]));function l1(t){const e=Vt.filter(n=>n.question===t);return e.length?`<details class="book-backlinks"><summary>${k("BookOpen",16)} Book references (${e.length}) ${k("ChevronDown",15)}</summary>
    <div class="node-links">${e.map(n=>`<a href="${dn(n)}"><span>${N(n.title)}<small>${as(n)} · ${n.locator}</small></span>${xn}</a>`).join("")}</div>
    <a href="#books">Full book index ${xn}</a></details>`:""}function c1(t){const e=Va(t.question),n=Co.get(t.id),a=Object.entries(t.references??{}),r=a.reduce((c,[,h])=>c+h.length,0),i=t.id.startsWith("R"),o=i?"https://mises.org/library/book/rothbard-z":"https://kniha.urza.cz/",l=Ze.filter(c=>c.notes.includes(e.id));return`<div class="folio-source">
    <span class="engraved-seal" aria-hidden="true"><span class="seal-print">${ra(i?"praxeology":"ancap")}</span></span>
    <div><a href="${o}" target="_blank" rel="noopener noreferrer">${_o(t.id)} ${k("ArrowUpRight",14)}</a>
    <small>${t.locator} · ${rl[t.previous]}</small></div>
    <button id="copy-section" title="Copy section link" aria-label="Copy section link">${k("Link",17)}</button></div>
    <h2 tabindex="-1">${N(t.title)}</h2>
    ${t.original?`<p class="folio-original" ${i?"":'lang="cs"'}>${N(t.original)}</p>`:""}
    <h3>The argument</h3><p>${N(t.argument)}</p>
    <h3>Critical reading</h3><p>${N(t.examination)}</p>
    ${n?`<a class="folio-study" href="#studies/${t.id}">${k("BookOpen",16)} <span>In depth · ${N(n[1])}</span> ${xn}</a>`:""}
    <a class="folio-question" href="#note/${e.id}"><span><small>Explore the objection · ${e.level}</small>${N(e.title)}</span>${xn}</a>
    ${a.length?`<details class="folio-references"><summary>Original works and pages (${r})</summary>
      <p>Page references follow the editions cited in the anthology. A repeated page can refer to different passages.</p>
      <dl>${a.map(([c,h])=>`<dt>${N(c)}</dt><dd>${h.map(N).join(" · ")}</dd>`).join("")}</dl></details>`:""}
    ${l.length?`<details class="folio-references"><summary>Evidence for the related question (${l.length})</summary>
      <div class="node-links">${l.map(c=>`<a href="#archive/${c.id}">${N(c.title)} ${xn}</a>`).join("")}</div></details>`:""}`}function d1(t){const e=t&&cs.get(t);let n=Ta.find(f=>f.key===(t==="faq"?"faq":"all")),a=e||n.rows[0];x("#main").innerHTML=`<div class="wrap cortex book-index">
    <a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a>
    <div class="folio-heading"><h1>The book <em>index</em></h1>
      <p>Follow a passage from Urza or Rothbard to its argument, the strongest objection and the evidence behind the reply.</p></div>
    <div class="folio-tools">
      <div class="folio-tabs" role="group" aria-label="Browse by book">
        ${Ta.map(f=>`<button data-book="${f.key}">${f.title} <small>${f.rows.length}</small></button>`).join("")}
      </div>
      <details class="folio-method"><summary>How we assessed coverage</summary>
        <p>Compared with version 6 of the Brain, ${Br("N")} sections introduced new topics, ${Br("P")} had partial answers and ${Br("E")} already had substantial answers. The labels describe earlier coverage. Evidence quality is a separate question.</p>
        <p>We use the printed pages of Urza’s 2018 Czech edition, including the 23 questions in his FAQ. We index all 282 alphabetical entries in <i>Rothbard A to Z</i>, David Gordon’s preface and Edward W. Fuller’s introduction. The anthology’s copyright is 2018. The Mises Institute lists it online in 2019.</p>
        <p>The <a href="#studies">argument studies</a> revisit every partial and new topic in depth. Each unit gets a brief paraphrase and our critical reading. Repeated arguments share a question. Individual quotations, endnotes and acknowledgments are outside this count.</p>
      </details>
    </div>
    <div class="folio-layout"><section class="folio-nav" aria-label="Find a section">
      <label class="folio-search">${k("Search",18)}<input id="query" type="search" autocomplete="off" placeholder="Search sections…" aria-label="Search book entries"></label>
      <div class="folio-sort"><span id="folio-count" role="status"></span>
        <div class="brain-picker"><select id="book-status" aria-label="Previous coverage">
          <option value="">All coverage</option>${Object.entries(rl).map(([f,w])=>`<option value="${f}">${w}</option>`).join("")}
        </select>${k("ChevronDown",15)}</div>
      </div>
      <nav id="folio-list" aria-label="Sections"></nav></section>
      <article id="folio-body" aria-label="Book section"></article>
    </div>
  </div>`;const r=x("#query"),i=x("#book-status"),o=x("#folio-list"),l=x("#folio-body"),c=document.querySelectorAll("[data-book]");function h(f,w=!1){a=f,l.innerHTML=c1(f),l.dataset.section=f.id,o.querySelector("[aria-current]")?.removeAttribute("aria-current");const g=o.querySelector('[href="'+dn(f)+'"]');g.setAttribute("aria-current","page");const v=g.getBoundingClientRect().top-o.getBoundingClientRect().top;(v<0||v+g.offsetHeight>o.clientHeight)&&(o.scrollTop+=v-(o.clientHeight<180?0:o.clientHeight/3)),w&&(history.pushState(null,"",dn(f)),l.querySelector("h2").focus({preventScroll:!0}),window.matchMedia("(max-width: 760px)").matches&&l.scrollIntoView({block:"start"}));const S=x("#copy-section");S.onclick=async()=>{const A=new URL(dn(f),location.href).href;try{await navigator.clipboard.writeText(A),S.innerHTML=k("Check",17)+" Copied"}catch{window.prompt("Copy section link",A)}}}function m(f=!0){const w=Jt(r.value).split(" ").filter(Boolean),g=n.rows.filter(v=>(!i.value||v.previous===i.value)&&w.every(S=>o1.get(v.id).includes(S)||Jt(_a(v.title)).includes(S)));for(const v of c)v.setAttribute("aria-pressed",String(v.dataset.book===n.key));if(x("#folio-count").textContent=g.length+" "+(g.length===1?"section":"sections"),o.innerHTML=g.map(v=>`<a href="${dn(v)}"><span>${N(v.title)}<small>${as(v)} · ${v.locator}</small></span>${xn}</a>`).join(""),!g.length){l.removeAttribute("data-section"),l.innerHTML='<h2>No matching sections</h2><p>Try a shorter phrase or search both books.</p><button id="clear-books">Clear filters</button>',x("#clear-books").onclick=()=>{r.value=i.value="",n=Ta[0],m(),r.focus()};return}h(g.includes(a)?a:g[0]),f&&history.replaceState(history.state,"",dn(a))}r.oninput=i.onchange=()=>m(),c.forEach((f,w)=>{f.onclick=()=>{n=Ta[w],m()}}),o.onclick=f=>{const w=f.target.closest("a");if(!w||f.metaKey||f.ctrlKey||f.shiftKey||f.altKey||f.button!==0)return;f.preventDefault();const g=cs.get(w.hash.slice(7));h(g,!0)},m(!1)}const u1=["Logical","Empirical","Ethical","Institutional"],Kt=k("ArrowRight",16),il=t=>Ci.find(e=>e.id===t.readings[0]),h1=t=>t.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g,"$1"),p1={Logical:"Does the conclusion follow from the premises?",Institutional:"Who can enforce the rule, and at what cost?",Empirical:"What does the evidence tell us?",Ethical:"Which rights and duties should we recognize?"};let Gn=-1,kn="",$n="",ft=null;const m1={warlords:"wouldn’t warlords just take over private armies mafia feudalism","protection-cartel":"state government comes back private monopoly on violence","rich-clients":"wealthy buy judges biased bribery courts favor rich people",nonmembers:"poor people afford justice lawyer",falsifiability:"austrian economics unscientific unfalsifiable pseudoscience",rationality:"humans aren’t rational irrational",recession:"bad investments cause recessions keynesian depression business cycle",expectations:"entrepreneurs fooled again predict anticipate boom bust",exclusion:"land stolen homestead first appropriation","work-or-starve":"forced labor wage slavery coercion",neglect:"starve children babies rothbard parental duties","child-rescue":"protect kids abuse rescue",predation:"big companies corporations crush competition monopolies",cartels:"price fixing collusion monopolies",charity:"who takes care poor disabled welfare state",insurance:"preexisting conditions sick medical treatment uninsured"};function f1(t){if(kn&&t.kind!==kn)return!1;if(!$n.trim())return!0;const e=il(t).sources,n=Jt([t.prompt,_a(t.prompt),_a(t.title),t.id,m1[t.id],t.title,t.topic,t.level,...t.tags,t.claim,t.objection,t.reply,t.limit,t.test,...t.sourceNumbers.map(r=>e[r-1].author+" "+e[r-1].title)].join(" ")),a=mo($n).filter(r=>r.length>1);return a.length?a.filter(r=>n.includes(r)).length>=Math.ceil(a.length*.7):n.includes(Jt($n))}function v1(){const t=xo.map(i=>i.items.filter(f1)),e=Gn===-1?Array.from({length:Math.max(...t.map(i=>i.length))},(i,o)=>t.flatMap(l=>l.slice(o,o+1))).flat():t[Gn];document.querySelectorAll("[data-collection]").forEach((i,o)=>{i.setAttribute("aria-pressed",String(o===Gn+1)),i.querySelector("small").textContent=String(o===0?t.flat().length:t[o-1].length)}),x("#critique-count").textContent=e.length+(e.length===1?" question":" questions");const n=ft===""?"":e.find(i=>i.id===ft)?.id??e[0]?.id;x("#critique-rows").innerHTML=e.map(i=>`<details class="quick-critique" data-critique="${i.id}" ${i.id===n?"open":""}>
    <summary><span><small>${i.level} · ${i.kind}${i.proof?" · Lean 4":""}</small>${N(i.prompt)}</span>${k("Plus",19)}${k("Minus",19)}</summary>
    <div><p>${N(h1(i.claim))}</p>
    <div class="critique-links"><a href="#note/${i.id}">Examine the argument ${Kt}</a><a href="#read/${i.readings[0]}">${k("BookOpen",16)} Full reading</a></div></div>
    </details>`).join("")||'<p class="critique-empty">No questions match these filters. <button id="reset-critiques">Show all critiques</button></p>';const a=document.querySelectorAll(".quick-critique");a.forEach(i=>{i.ontoggle=()=>{if(i.open){ft=i.dataset.critique;for(const l of a)l!==i&&(l.open=!1);i.getBoundingClientRect().top<0&&i.querySelector("summary")===document.activeElement&&i.scrollIntoView({block:"nearest"})}else ft===i.dataset.critique&&(ft="")}});const r=document.getElementById("reset-critiques");r&&(r.onclick=()=>{$n=kn="",Gn=-1,ft=null,sl(),x("#query").focus()})}function sl(){x("#main").innerHTML=`<div class="wrap cortex critique-index">
    <a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a>
    <h1>Common <em>critiques</em></h1>
    <a class="up-link" href="#claims">${k("Scale",17)} Explore claims about socialism and the state</a>
    <p>Choose a question for a short answer. Open the argument to examine its assumptions, strongest objection and sources.</p>
    <div class="critique-layout">
    <aside><div class="critique-topics" role="group" aria-label="Filter by subject">
      <button data-collection="-1"><span class="collection-all">${k("LayoutGrid",19)}</span> All subjects <small></small></button>
      ${xo.map((a,r)=>`<button data-collection="${r}"><span class="engraved-seal" aria-hidden="true"><span class="seal-print">${ra(a.art)}</span></span>${N(a.title)} <small></small></button>`).join("")}
    </div>
    <a class="book-browse" href="#studies">${k("LibraryBig",16)} Argument studies ${Kt}</a>
    <a class="book-browse" href="#books">${k("BookOpen",16)} Browse both books ${Kt}</a>
    <details class="critique-method"><summary>How we use sources</summary><p>We paraphrase public debates and questions raised by Urza and Rothbard. Forum posts identify objections. The linked readings distinguish those objections from evidence, moral premises and model results.</p>
    <p>Book references use the printed pages of Urza’s 2018 Czech edition and named entries in <i>Rothbard A to Z</i>, compiled by Edward W. Fuller and edited by David Gordon. The EPUB carries a 2018 copyright. The Mises Institute lists it online in 2019.</p>
    <a href="#sources">Browse the bibliography ${Kt}</a></details></aside>
    <section aria-label="Critiques">
    <div class="critique-controls">
    <label>${k("Search",18)}<input type="search" autocomplete="off" aria-label="Search critiques" placeholder="Search critiques…" id="query"></label>
    <div class="brain-picker"><select id="critique-kind" aria-label="Type of dispute"><option value="">All disputes</option>${u1.map(a=>`<option value="${a}">${a}</option>`).join("")}</select>${k("ChevronDown",15)}</div>
    </div>
    <div class="critique-results"><span id="critique-count" role="status"></span><span id="kind-hint"></span></div>
    <div id="critique-rows"></div>
    </section>
    </div>
    </div>`;const t=x("#query"),e=x("#critique-kind");t.value=$n,e.value=kn;const n=()=>{x("#kind-hint").textContent=p1[kn]??"",v1()};t.oninput=()=>{$n=t.value,ft=null,n()},e.onchange=()=>{kn=e.value,ft=null,n()},document.querySelectorAll("[data-collection]").forEach(a=>{a.onclick=()=>{Gn=Number(a.dataset.collection),ft=null,n()}}),n()}const b1=t=>`<a class="critique-origin" href="#critiques">${k("MessageSquare",15)} Common critiques · ${t.kind} ${k("ArrowUpRight",15)}</a>`;function g1(t){const e=il(t);return`<h3>Check the sources</h3><div class="critique-sources">${t.sourceNumbers.map(n=>{const a=e.sources[n-1];return`<details><summary>${N(a.title)} ${k("ChevronDown",15)}</summary><div>${N(a.author)} · ${N(a.year)}</div><p>${N(a.note)}</p><a href="${N(a.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">Open source ${k("ExternalLink",14)}</a></details>`}).join("")}</div>`}const so={"fire-service":{title:"What if more households cannot pay?",context:"900 subscribers pay $100 each. That covers $90,000 for standby crews. A donor adds $20,000. Each unpaid call costs another $1,000. Other calls pay their own running costs.",label:"Unpaid calls this year",start:17,names:["Costs","Available funds"],results:["The crew has funds left for more calls.","The last call uses up the reserve.","The promise to dispatch has a funding gap."]},"welfare-comparisons":{title:"Can the sum change its verdict?",context:"Anna rates A at 2 and B at 0. Ben rates A at 0 and B at 1. Multiply both of Ben’s numbers by the same positive factor. Nobody changes their preference.",label:"Scale for Ben’s ratings",start:0,names:["Sum for A","Sum for B"],results:["Adding the ratings now favors B. Only Ben’s unit has changed.","Adding the ratings gives a tie. Both people still have a strict preference.","Adding the ratings favors A."]},predation:{title:"How long before rivals return?",context:"A ferry line sacrifices $120 in profit to run a rival out. It earns an extra $30 a quarter until another boat arrives. Assume no interest or gains on other routes.",label:"Quarters without a rival",start:2,names:["Extra profit","Initial sacrifice"],results:["The price war leaves a loss.","The firm just recovers its loss.","The price war pays in this example."]},cartels:{title:"Would you cut the price?",context:"Keep earning $6 each round or take $10 today and earn $2 each round after rivals retaliate. Compare discounted averages with immediate detection and permanent retaliation.",label:"Weight on next round",start:65,names:["Keep agreement","Undercut once"],results:["Undercutting pays more.","Both choices pay the same.","Keeping the agreement pays more."]},charity:{title:"What replaces the missing $100?",context:"A town withdraws $100 in relief. Count only new cash after subtracting gifts diverted from other recipients. Existing donations stay in both budgets.",label:"Additional gifts",start:35,names:["New gifts","Relief withdrawn"],results:["The cash budget shrinks.","The fund replaces the full amount.","The cash budget grows."]},insurance:{title:"Will the premiums cover expected claims?",context:"All 100 members expecting $900 in claims stay. Up to 100 members expecting $100 each renew. Everyone pays $600 a year. Ignore overhead and reserves.",label:"Lower-risk members renewing",start:45,names:["Annual premiums","Expected claims"],results:["Expected claims exceed revenue.","The pool just breaks even in expectation.","Revenue exceeds expected claims."]}};function ol(t){if(!Object.hasOwn(so,t.id))return;const e=t.id;return{...so[e],rows:Je.examples[e]}}function y1(t){const e=ol(t);return`<section class="critique-test"><h2>Test the argument</h2><p>${N(t.test)}</p>
  ${e?`<div class="critique-example"><div class="model-eyebrow">${k("ChartSpline",16)} Worked example</div><h2>${e.title}</h2><p>${e.context}</p>
    <label for="example-input">${e.label} <output for="example-input"></output></label>
    <input type="range" min="0" max="${e.rows.length-1}" step="1" value="${e.start}" id="example-input">
    ${e.names.map(n=>`<div class="amount-row"><span>${n}</span><b></b><div><i></i></div></div>`).join("")}
    <div id="example-result" role="status"></div>
    <button class="example-proof" data-theorem-id="${t.proof}">${k("ShieldCheck",16)} Inspect the Lean calculation ${Kt}</button>
    ${t.id==="welfare-comparisons"?`<button class="example-proof ordinal-proof" data-theorem-id="Debate.ordinal_conflict">${k("ShieldCheck",16)} Why the rankings alone cannot decide ${Kt}</button>`:""}</div>`:""}
    <a class="critique-reading" href="#read/${t.readings[0]}">${k("BookOpen",17)} Read the full analysis ${Kt}</a></section>`}function w1(t){const e=ol(t);if(!e)return;const n=x("#example-input"),a=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:t.id==="cartels"?2:0}),r=Math.max(...e.rows.flat()),i=()=>{const o=Number(n.value);n.style.setProperty("--pos",100*o/(e.rows.length-1)+"%");const l=e.rows[o],c=t.id==="welfare-comparisons"?o+1+"×":t.id==="cartels"?o+"%":t.id==="charity"?a.format(o):String(o);x(".critique-example output").textContent=c,n.setAttribute("aria-valuetext",c),document.querySelectorAll(".amount-row").forEach((h,m)=>{h.querySelector("b").textContent=t.id==="welfare-comparisons"?String(l[m]):a.format(t.id==="cartels"?l[m]/100:l[m]),h.querySelector("i").style.width=100*l[m]/r+"%"}),x("#example-result").textContent=e.results[1+Math.sign(l[0]-l[1])]};n.oninput=i,i()}const oo=t=>Ni.find(e=>e.id===t),Zt=k("ArrowRight",17),x1=t=>`<a href="#note/${t.id}">${N(t.title)} ${Zt}</a>`,ll=t=>`<a class="node-tag" href="#tag/${encodeURIComponent(t)}">#${N(t)}</a>`,Qn=(t,e)=>e.article?N(t):N(t).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g,'<a href="#note/$1">$2</a>'),k1={Economics:"ChartSpline",Law:"Landmark",Philosophy:"Brain",Ethics:"Scale"};function $1(t){return t.map(e=>`<a href="#note/${e.id}" class="question"><span class="subject" title="${e.topic}">${k(k1[e.topic],19)}</span><strong>${N(e.title)}</strong><small>${e.level}</small>${Zt}</a>`).join("")}function cl(t){const e=$i.filter(n=>n.topic===t||n.tags.some(a=>a.toLowerCase()===t.toLowerCase()));x("#main").innerHTML=`<div class="wrap cortex tag-index">
    <a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a><h1>#${N(t)}</h1>
    <div>${e.length?$1(e):"No matching tag."}</div>
    <h2>Related tags</h2><div class="node-tags">${[...new Set(e.flatMap(n=>[n.topic,...n.tags]))].filter(n=>n!==t).map(ll).join("")}</div></div>`}function S1(t){return`<div class="brain-crumb"><a href="#brain">${k("Brain",16)} Brain</a><span>/</span><a href="#tag/${t.topic}">${t.topic}</a><span>/</span>${t.level}
    <div><button id="node-share" title="Copy link" aria-label="Copy link">${k("Link",17)}</button>${kt("note/"+t.id)}</div></div>`}function A1(){x("#node-share").onclick=async()=>{try{await navigator.clipboard.writeText(location.href),x("#node-share").innerHTML=k("Check",17)+" Copied"}catch{window.prompt("Copy this link",location.href)}}}function T1(t){return t.next.map(([e,n])=>`<a href="#note/${e}">${N(n)} ${Zt}</a>`).join("")}function dl(){x("#main").innerHTML=`<div class="wrap cortex tag-index question-unavailable"><a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a><h1>Question unavailable</h1><p>The linked article may have been withdrawn or may still be loading. If the question arrives from Nostr, it will appear here.</p><span data-nostr-status></span></div>`}function ul(t){const e=t.article?Si(t.title+" "+t.claim):"",n=ql.get(t.id),a=Ze.filter(h=>h.notes.includes(t.id)),r=ko(t),i=[...new Set([...t.readings,...Ra.filter(h=>h.notes?.includes(t.id)).map(h=>h.id)])],o=t.simulator&&oo(t.simulator),l=t.article&&It(t.article)?.event.pubkey,c=l?"Signed on Nostr · "+vn(l).slice(0,12)+"…"+vn(l).slice(-5):"Library article";x("#main").innerHTML=`<div class="cortex wrap node-page">
    ${S1(t)}
    <div class="node-columns">
    <article>
      ${t.article?`<a class="node-origin" href="#read/${t.article}">${k(l?"ShieldCheck":"BookOpen",15)} ${c} · Read article ${Zt}</a>`:""}
      ${n?b1(n):""}
      <h1 ${e}>${N(t.title)}</h1>
      <div class="node-tags">${t.tags.map(ll).join("")}</div>
      <p class="first-claim" ${e}>${Qn(t.claim,t)}</p>
      <section class="node-objection"><h2>Objection</h2><p ${e}>${Qn(t.objection,t)}</p></section>
      <section><h2>The reply</h2><p ${e}>${Qn(t.reply,t)}</p></section>
      <section><h2>Where it stops</h2><p ${e}>${Qn(t.limit,t)}</p></section>
      ${n?y1(n):""}
      <div class="node-actions">
        ${t.article?"":`<a href="#read/question-${t.id}">${k("BookOpen",16)} Read as article</a>`}
        ${o?`<a class="run" href="${qa(o)}">${k("ChartSpline",17)} Run the simulator</a>`:""}
        ${t.proof&&!t.proof.startsWith("Debate.")?`<button data-theorem-id="${t.proof}">${k("ShieldCheck",17)} View Lean proof</button>`:""}
        <a href="#map/${t.id}">${k("Network",16)} Map connections</a>
      </div>
    </article>
    <aside><h2>Still disagree?</h2><div class="node-links follow">${T1(t)}</div>
      ${a.length?`<h3>Evidence</h3><div class="node-links">${a.map(h=>`<a href="#archive/${h.id}">${N(h.title)} ${Zt}</a>`).join("")}</div>`:""}
      ${Wl(t.id)}
      ${Ul(t.id)}
      ${l1(t.id)}
      ${n1(t.id)}
      ${n?g1(n):""}
      <h3>Go deeper</h3><div class="node-links">${i.map(oo).filter(Boolean).map(h=>`<a href="${qa(h)}">${N(h.title)} ${Zt}</a>`).join("")}</div>
    </aside>
    </div>
    ${r.length?`<section class="backlinks"><h2>Backlinks <span>${r.length}</span></h2><div class="node-links">${r.map(x1).join("")}</div></section>`:""}
  </div>`,A1(),n&&w1(n)}function hl(t){const e=t.article?Si(t.title+" "+t.claim):"",n=ko(t),a=Ll(t),r=(l,c)=>`<div class="map-side"><h3>${c}</h3>
    ${l.map(h=>`<a class="map-link" href="#map/${h.id}">${N(h.title)}</a>`).join("")||"<p>No incoming links yet.</p>"}
  </div>`;x("#main").innerHTML=`<div class="wrap cortex map-page">
    <a class="up-link" href="#brain/questions">${k("ArrowLeft",15)} All questions</a>
    <div class="brain-heading"><h1>Argument map</h1><button id="map-find">${k("Search",16)} Find a question</button></div>
    <p>Select any connected question to trace its links. Open the center note to examine the objection and reply.</p>
    <section class="map-view"><svg aria-hidden="true" id="wires"></svg>${r(n,"Backlinks")}
      <article id="map-center"><span>${t.topic} · ${t.level}</span><h2 ${e}>${N(t.title)}</h2><p ${e}>${Qn(t.claim,t)}</p>
      <a class="open-node" href="#note/${t.id}">Open note ${Zt}</a></article>
      ${r(a,"Leads to")}</section>
  </div>`,x("#map-find").onclick=()=>Ol(!0);const i=x("#wires"),o=()=>{const l=i.getBoundingClientRect(),c=x("#map-center").getBoundingClientRect(),h=c.top+c.height/2-l.top;i.innerHTML=[...document.querySelectorAll(".map-link")].map(m=>{const f=m.getBoundingClientRect(),w=f.left<c.left,g=(w?f.right:f.left)-l.left,v=f.top+f.height/2-l.top,S=(w?c.left:c.right)-l.left,A=(g+S)/2;return`<path d="M${g} ${v} C${A} ${v} ${A} ${h} ${S} ${h}" fill="none" stroke="#88713b"/><circle cx="${g}" cy="${v}" r="3" fill="#ffc51d"/>`}).join("")};yi=new ResizeObserver(o),yi.observe(x(".map-view"))}let yi;function pl(){yi?.disconnect()}function N1(t){const e=Ii[t];return`<section class="full-study">
  <h3><span>Full study</span> · <span>${qo[e.fit]}</span></h3>
  <h4>${N(e.heading[0])}</h4>
  <p>${N(e.verdict[0])}</p>
  <details>
    <summary>Check the comparison ${k("ChevronDown",15)}</summary>
    <p>${N(e.gap[0])}</p>
    <h3>What the study measured</h3><p>${N(e.finding[0])}</p>
    <h3>What remains open</h3><p>${N(e.limit[0])}</p>
    <a class="review-index" href="#read/${t}/evidence">Read this passage in context ${k("ArrowRight",16)}</a>
  </details>
  <footer>
    <a target="_blank" rel="noopener noreferrer" href="${N(e.url)}" translate="no" lang="${e.lang}">${N(e.title)} ${k("ExternalLink",14)}</a>
    <small translate="no">${N(e.author)} · ${e.year} · ${N(e.journal)}</small>
    <small><span>${ec[e.version]}</span> · <span translate="no">${e.lang.toUpperCase()} · <a target="_blank" rel="noopener noreferrer" href="https://doi.org/${N(e.doi)}">DOI ${N(e.doi)}</a></span></small>
    <small>${N(e.locator[0])}</small>
  </footer>
  </section>`}function lo(t,e,n){return`<div><strong>${t}</strong>${e.map((a,r)=>`<span class="${n===r?"rated":""}"><b>${r}</b> ${a}</span>`).join("")}</div>`}function C1(t,e){const n=Kn.get(t.id),a=Ro(n);return`<h2 tabindex="-1">${N(n.title)}</h2>
 <h3>The objection</h3><p>${N(n.objection)}</p>
 <h3>${n.gap||n.evidence?"What the earlier reading missed":"What the earlier reading covered"}</h3>
 <p>${N(n.diagnosis)}</p>
 <h3>Revised answer</h3><p class="review-reply">${N(n.reply)}</p>
 <a class="review-index" href="#read/${t.id}/review">Jump to the new section ${k("ArrowRight",16)}</a>
 ${N1(t.id)}
 <div class="claim-question"><h3>What would help decide?</h3><p>${N(n.test)}</p></div>
 <nav class="claim-links">
 <a href="#read/debate-${t.id}">${k("BookOpen",16)} Read as article</a>
 <a class="claim-primary" href="#read/${t.id}">Read the full argument ${k("ArrowRight",16)}</a>
 <a href="#claims/${t.id}">${k("ArrowLeft",16)} ${N(t.title)}</a>
 </nav>
 <details class="claim-source">
 <summary>${k("BookOpen",17)}<span>Compare two studies</span>${k("ChevronDown",16)}</summary>
 ${a.map(r=>e(r,!0)).join("")}
 </details>
 <details class="claim-source review-method">
 <summary>${k("LayoutGrid",17)}<span>How we chose the cases</span><small translate="no">${n.gap} + ${n.evidence}</small>${k("ChevronDown",16)}</summary>
 <p>${ds[0]}</p>
 <section>${lo("Impact on the argument",Zl,n.gap)}${lo("Gap in the evidence",Jl,n.evidence)}</section>
 ${ds.slice(1).map(r=>`<p>${N(r)}</p>`).join("")}
 </details>`}const Sn=k("ArrowRight",16),co=t=>String(t).padStart(2,"0"),An=(t,e)=>(e?"#claims/"+e.id+"/":"#claims/")+t.id,M1=matchMedia("(max-width: 760px)");let ht="",Wt="",Ut="",Gt,uo;const ho=["All claims",Yn,Oa,...on.filter(t=>t!==Oa&&t!==Yn)],po=[{id:"costs",label:"All"},...Lo];function zr(t,e){return`<div class="claim-study">
      <strong>${N(t.title)}</strong>
      ${e&&/abstract/i.test(t.locator)?`<span class="abstract-note">${Io.has(t.url)?"Abstract cited earlier, full text checked here":"Abstract cited earlier"}</span>`:""}
      <a target="_blank" rel="noopener noreferrer" href="${N(t.url).replaceAll('"',"&quot;")}" translate="no">${N(t.author)} · ${N(t.year)} ${k("ExternalLink",14)}</a>
      <small>${N(t.locator)}</small>
      <p>${N(t.finding)}</p><p>${N(t.limit)}</p>
      ${e?`<a href="#archive/${t.id}">${k("Landmark",16)} Check the evidence ${Sn}</a>`:`<a href="#note/${t.notes[0]}">${k("Brain",15)} Related question ${Sn}</a>`}
    </div>`}function I1(t,e,n){const a=Ci.find(m=>m.id===t.id),r=Ze.find(m=>m.id===t.record),{comparison:i}=t,o=i&&Ze.find(m=>m.id===i.record),l=e.indexOf(t),c=m=>{const f=e[(l+m+e.length)%e.length];return`<a href="${An(f,n)}" aria-label="${m<0?"Previous claim":"Next claim"}">${m<0?k("ArrowLeft",17):Sn}</a>`},h=`<div class="claim-tools">
    <span class="claim-subject">${N(t.subject)}</span>
    <div>${e.length>1?c(-1)+'<small translate="no">'+co(l+1)+" / "+co(e.length)+"</small>"+c(1):""}
    <button id="copy-claim" aria-label="Copy case link" title="Copy case link">${k("Link",17)}</button></div>
  </div>`;return n?h+C1(t,zr):h+`<h2 tabindex="-1">${N(t.title)}</h2>
  <h3>The strongest case</h3>
  <p>${N(t.defense)}</p>
  <h3>${o?"What the evidence shows":"Where it falls short"}</h3>
  <p>${N(t.reply??a.answer)}</p>
  <div class="claim-question"><h3>A question to press</h3><p>${N(t.question)}</p></div>
  <a class="claim-objection" href="${An(t,Fr[0])}"><small>New evidence</small><span>${N(Kn.get(t.id).title)}</span>${Sn}</a>
  <nav class="claim-links">
    <a class="claim-primary" href="#read/${t.id}">Read the full argument ${Sn}</a>
    ${o?`<a href="#note/${r.notes[0]}">${k("Brain",15)} Related question</a>`:`<a href="#archive/${r.id}">${k("Landmark",16)} Check the evidence</a>`}
  </nav>
  <details class="claim-source">
    <summary>${k("BookOpen",17)}<span>${o?"Compare two studies":"Source and limitations"}</span>${k("ChevronDown",16)}</summary>
    ${t.comparison?`<p class="claim-compare">${N(t.comparison.guide)}</p>`:""}
    ${zr(r,!!o)}
    ${o?zr(o,!0):""}
  </details>`}function E1(t,e){const n=x("#copy-claim");n.onclick=async()=>{const a=new URL(location.href);a.hash=An(t,e);try{await navigator.clipboard.writeText(a.href),n.innerHTML=k("Check",17),n.setAttribute("aria-label","Case link copied"),window.setTimeout(()=>{n.innerHTML=k("Link",17),n.setAttribute("aria-label","Copy case link")},1600)}catch{window.prompt(n.title,a.href)}}}function _1(t,e){const n=Fr.find(T=>T.id===t),a=T=>Kn.get(T.id);function r(){const T=nc(ht,Ut,Gt);return n?T.filter(C=>n.includes(a(C))&&(!Wt||(Wt==="abstract"?Ro(a(C)).some(O=>/abstract/i.test(O.locator)):Ii[C.id].fit===Wt))).sort((C,O)=>fr(a(O))-fr(a(C))):T}let i=Eo.get(n?e:t);(n!==uo||!i||!r().includes(i))&&(Gt=Lo.find(T=>T.id===t)?.id,ht=t==="history"?Oa:t==="costs"||Gt?Yn:"",Ut=Wt=""),uo=n,x("#main").innerHTML=`<div class="cortex wrap claim-guide">
  <div class="claim-mast">
    <div><a class="up-link" href="${n?"#claims":"#brain/questions"}">${k("ArrowLeft",15)} ${n?"Debate guide":"All questions"}</a>
      <h1>${n?"Counterarguments":"Socialism &amp; the state"}</h1>
      <p>${n?tc:"Claims are paraphrases. Follow each argument to the original sources."}</p>
      ${n?"":`<a class="review-index" href="#claims/review">Counterarguments ${Sn}</a>`}
    </div>
    <div class="claim-art" aria-hidden="true">${ra("courts")}</div>
  </div>
  <div class="claim-groups" role="group" aria-label="Debate claims">
    ${ho.map(T=>`<button data-group="${on.indexOf(T)}">${N(T)}</button>`).join("")}
    <select aria-label="Debate claims">${ho.map(T=>`<option value="${on.indexOf(T)}">${N(T)}</option>`).join("")}</select>
  </div>
  <div class="claim-columns">
   <aside>
    ${n?`<nav class="review-tabs" aria-label="Counterarguments">${Fr.map(T=>`<a href="#claims/${T.id}" ${n===T?'aria-current="page"':""}><span>${T.label}</span><b translate="no">${Array.from(Kn.values()).filter(T.includes).length}</b></a>`).join("")}</nav>`:""}
    <nav class="claim-topics" aria-label="Who pays?" hidden>
      ${po.map(T=>`<a href="#claims/${T.id}">${N(T.label)}</a>`).join("")}
    </nav>
    ${n?`<select id="study-fit" aria-label="Relevance to the objection">
      <option value="">All study types</option>
      ${Object.entries(qo).map(([T,C])=>`<option value="${T}">${C}</option>`).join("")}
      <option value="abstract">Abstract cited earlier</option>
    </select>`:""}
    <div class="claim-search">
     ${k("Search",18)}
     <input id="query" type="search" aria-label="Find a claim" placeholder="Search claims or names…" autocomplete="off">
     <button id="browse-claims" aria-controls="claim-list" aria-expanded="false" aria-label="Browse claims">${k("LayoutGrid",19)}</button>
    </div>
    <nav id="claim-list" aria-label="Debate claims"></nav>
   </aside>
   <article id="claim-detail" aria-live="polite"></article>
  </div>
 </div>`;const o=x("#query");o.value=Ut;const l=x("#claim-list"),c=x("#claim-detail"),h=x("#browse-claims"),m=document.querySelectorAll(".claim-groups button"),f=x(".claim-groups select"),w=x(".claim-topics"),g=document.querySelector("#study-fit");g&&(g.onchange=()=>{Wt=g.value,v(!0),S(!0)});const v=T=>{h.setAttribute("aria-expanded",String(T)),l.classList.toggle("expanded",T)};function S(T=!1){g&&(g.value=Wt),f.value=String(on.indexOf(ht)),m.forEach(I=>I.setAttribute("aria-pressed",String((on[Number(I.dataset.group)]??"")===ht))),w.hidden=!!n||ht!==Yn,w.querySelectorAll("a").forEach((I,L)=>I.setAttribute("aria-current",po[L].id===(Gt??"costs")?"page":"false"));const C=r();if((!i||!C.includes(i))&&(i=C[0]),T){const I=ht===Yn?"#claims/"+(Gt??"costs"):ht===Oa?"#claims/history":"";history.replaceState({...history.state,fromLink:null},"",n?i?An(i,n):"#claims/"+n.id:!Ut&&I&&i===C[0]?I:i?An(i):"#claims")}if(l.innerHTML=C.map(I=>`<a class="claim-row" href="${An(I,n)}" ${i===I?'aria-current="page"':""}>
    <small>${N(I.subject)}${n?`<b translate="no">${fr(a(I))} / 4</b>`:""}</small><span>${N(n?a(I).title:I.title)}</span></a>`).join(""),!i){c.innerHTML='<div class="claim-empty"><p>No matching claims.</p><button>Clear filters</button></div>',x(".claim-empty button").onclick=()=>{Wt=ht=Ut=o.value="",Gt=void 0,v(!1),S(!0)};return}const O=l.querySelector("[aria-current]");M1.matches||(l.scrollTop=Math.max(0,O.offsetTop-l.clientHeight/2+O.offsetHeight/2)),c.innerHTML=I1(i,C,n),E1(i,n)}h.onclick=()=>v(!l.classList.contains("expanded")),l.onclick=T=>{T.target.closest("a")&&v(!1)},o.onfocus=()=>v(!0),o.oninput=()=>{Ut=o.value,v(!0),S(!0)},o.onkeydown=T=>{T.key==="Escape"&&v(!1),T.key==="Enter"&&i&&(v(!1),x("#claim-detail h2").focus())};function A(T){ht=on[T]??"",Gt=void 0,Ut=o.value="",i=void 0,v(!1),S(!0)}m.forEach(T=>T.onclick=()=>A(Number(T.dataset.group))),f.onchange=()=>A(Number(f.value)),S()}const ur={"Historical document":["Historical documents","ScrollText"],"Historical study":["Historical studies","Landmark"],Paper:["Papers","FileText"],Statistics:["Statistics","ChartNoAxesColumn"]},ml=new Map($i.map(t=>[t.id,t])),R1=Object.keys(ur);let Pn="",jn="";function Dr(t){return t.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replaceAll("þ","th").replaceAll("ð","d").replaceAll("ø","o").replaceAll("æ","ae").replace(/[^a-z0-9]+/g," ").trim()}function wi(t,e){return`<a class="archive-source" href="${N(t.url).replaceAll('"',"&quot;")}" target="_blank" rel="noopener noreferrer">
    ${e} ${k("ExternalLink",15)}<span class="archive-hidden"> for ${N(t.title)} (opens in a new tab)</span>
  </a>`}function fl(){return`<nav class="archive-more" aria-label="More reading">
    <a href="#sources">${k("BookOpen",16)} Full bibliography</a>
    <a href="#library">${k("LibraryBig",16)} Essay library</a>
  </nav>`}function q1(t){return`<li class="archive-entry">
    <a class="archive-summary" href="#archive/${t.id}">
      <span class="archive-meta">
        <time>${N(t.year)}</time>
        <span>${k(ur[t.kind][1],15)} ${t.kind}</span>
      </span>
      <span class="archive-description">
        <strong>${N(t.title)} ${k("ArrowRight",18)}</strong>
        <span>${N(t.author)}</span>
      </span>
    </a>
    ${wi(t,"Source")}
  </li>`}function L1(){const t=Ze.map(i=>{const o=i.notes.map(c=>ml.get(c)?.title),l=Dr([i.title,i.author,i.year,i.kind,i.locator,i.finding,i.limit,i.series?.unit,...i.series?.values.flat()??[],...i.notes,...o].join(" "));return{record:i,text:l}});x("#main").innerHTML=`<div class="archive wrap">
    <div class="archive-heading">
      <h1>Evidence archive</h1>
      ${fl()}
    </div>
    <p class="archive-intro">Trace an argument to the original source and see what the evidence can establish.</p>
    <div class="archive-toolbar">
      <div class="archive-finder" role="search">
        ${k("Search",18)}<input type="search" id="archive-query" placeholder="Search by topic, author, or year" aria-label="Search the archive" autocomplete="off">
        <button id="archive-empty" aria-label="Clear search">${k("X",16)}</button>
      </div>
      <nav class="archive-cases" aria-label="Historical case notes">
        <span>Historical cases</span>
        <a href="#note/cospaia">Cospaia ${k("ArrowUpRight",15)}</a>
        <a href="#note/iceland">Iceland ${k("ArrowUpRight",15)}</a>
      </nav>
    </div>
    <div class="archive-controls">
      <div class="archive-filters" role="group" aria-label="Record type">
        <button data-category="">All</button>
        ${R1.map(i=>`<button data-category="${i}">${ur[i][0]}</button>`).join("")}
      </div>
      <span id="archive-count" role="status"></span>
    </div>
    <ul class="archive-list"></ul>
    <div class="archive-none" hidden>
      <p>No records match these filters.</p>
      <button id="archive-reset">${k("RotateCcw",15)} Reset filters</button>
    </div>
  </div>`;const e=x("#archive-query"),n=document.querySelectorAll(".archive-filters button"),a=()=>{const i=Dr(Pn).split(" ").filter(Boolean),o=t.filter(({record:l,text:c})=>(!jn||jn===l.kind)&&i.every(h=>c.includes(h)||Dr(_a(l.title)).includes(h)));n.forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.category===jn))),x("#archive-empty").hidden=!Pn,x("#archive-count").textContent=`${o.length} ${o.length===1?"record":"records"}`,x(".archive-list").innerHTML=o.map(({record:l})=>q1(l)).join(""),x(".archive-none").hidden=o.length>0};e.value=Pn,e.oninput=()=>{Pn=e.value,a()};const r=()=>{Pn=e.value="",a(),e.focus()};x("#archive-empty").onclick=r,x("#archive-reset").onclick=()=>{jn="",r()},n.forEach(i=>{i.onclick=()=>{jn=i.dataset.category,a()}}),a()}function O1({unit:t,values:e}){const n=Math.max(...e.map(([,c])=>c))||1,a=Math.max(...e.map(([,c])=>String(c).split(".")[1]?.length??0)),r=c=>new Intl.NumberFormat(c,{minimumFractionDigits:a,maximumFractionDigits:a}),i=r("en-US"),o=r("cs-CZ");return`<figure class="archive-comparison" style="--value-width:${Math.max(5,i.format(n).length,o.format(n).length)}ch">
    <figcaption>${N(t)}</figcaption>
    <dl>${e.map(([c,h])=>`<div>
      <dt>${N(c)}</dt>
      <dd><span aria-hidden="true"><i style="width:${h/n*100}%"></i></span>
        <bdi data-cs="${o.format(h)}">${i.format(h)}</bdi>
      </dd>
    </div>`).join("")}</dl>
  </figure>`}function B1(t){if(!t.series)return"";const n=[["Group","Value","Measure","Author","Year","Source URL","Location","Limit"],...t.series.values.map(([a,r])=>[a,String(r),t.series.unit,t.author,t.year,t.url,t.locator,t.limit])].map(a=>a.map(r=>'"'+r.replaceAll('"','""')+'"').join(",")).join(`\r
`);return`<a download="${t.id}.csv" class="read-link" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(n)}">${k("Download",16)} Download data (.csv)</a>`}function z1(t){const e=Ao.get(t.id)??[],n=Io.get(t.url),a=t.notes.map(r=>ml.get(r)).filter(r=>r!==void 0);x("#main").innerHTML=`<article id="${t.id}" class="archive archive-record wrap">
    <div class="archive-heading">
      <a href="#archive">${k("ArrowLeft",17)} Evidence archive</a>
      ${fl()}
    </div>
    <div class="archive-label">${k(ur[t.kind][1],17)} ${t.kind} <span>·</span> ${N(t.year)}</div>
    <h1>${N(t.title)}</h1>
    <p class="archive-author">${N(t.author)}</p>
    <a class="reading-link" href="#read/evidence-${t.id}">${k("BookOpen",16)} Read as article</a>
    <div class="archive-body">
      <div>
        <section>
          <h2>What the source tells us</h2>
          <p>${N(t.finding)}</p>
        </section>
        ${t.series?O1(t.series)+B1(t):""}
        <section>
          <h2>Limits of the evidence</h2>
          <p>${N(t.limit)}</p>
        </section>
      </div>
      <aside>
        <div class="archive-locator">
          <h2>Where to look</h2>
          <p>${N(t.locator)}</p>
          ${wi(t,"Open source")}
          ${n?`<h2>Full study</h2><p>${N(n.locator[0])}</p>
            ${n.url===t.url?"":wi({...t,url:n.url},"Full study")}
            <a class="review-index" href="#claims/review/${n.id}">${N(n.heading[0])} ${k("ArrowRight",16)}</a>`:""}
        </div>
        <nav class="archive-related" aria-label="Related arguments">
          ${e.length?`<h2>Argument studies</h2>${e.map(([r,i])=>`<a href="#studies/${r}">${N(i)} ${k("ArrowRight",16)}</a>`).join("")}`:""}
          <h2>Related questions</h2>
          ${a.map(r=>`<a href="#note/${r.id}">${N(r.title)} ${k("ArrowRight",16)}</a>`).join("")}
        </nav>
      </aside>
    </div>
  </article>`}function D1(t){const e=Ze.find(n=>n.id===t);e?z1(e):L1()}const F1=x("#main");let vt="";function vl(t){Bl(t);const e=bn(t);if(e)return jh(e);F1.innerHTML=`<div class="page wrap reader"><div class="crumb"><a href="#library">← Library</a></div>
    <h1>Article unavailable</h1><p class="lead">This article is missing from the local library. If it arrives from Nostr, it will open here automatically.</p><span data-nostr-status></span></div>`}function H1(){document.title=`${document.querySelector("main h1,#model-title")?.textContent||"Library"} · Praxeum`}function Y1(){pl(),L0(),Ih(),$h(),rt(),Jh(),vt=""}function V1(t,e,n,a){vt=t,Mi();const r=e==="simulator"?Ue.findIndex(c=>c.id===n):-1,i=e==="simulator"&&ki.find(c=>c.id===n),o=e==="simulator"&&n==="cycle",l=(e==="note"||e==="map")&&Va(n);if(e==="studio")ns(n);else if(e==="definitions")Gl(n);else if(e==="collection")Ql(n,a);else if(e==="studies")Yl(n);else if(e==="books")d1(n);else if(e==="critiques")sl();else if(e==="claims")_1(n,a);else if(e==="debates")tl();else if(e==="debate")al(n,a);else if(l&&e==="note")ul(l);else if(l)hl(l);else if(e==="map"||e==="note")dl();else if(e==="tag"&&n)try{cl(decodeURIComponent(n))}catch{location.replace("#brain")}else vt==="brain"?location.replace("#brain"):vt==="archive"?D1(n):e==="read"?vl(n):i?uc(i,a):r>=0?Eh(r):e==="simulator"&&(n==="exit-ledger"||n==="uncertain-choice")?fc(n,a):e==="simulator"&&n==="rental-access"?gc(a):o?Ah():e==="simulator"&&n==="road-funding"?ph(a):e==="simulator"&&n==="ecp"?gh():vt==="sources"?Q0():vt==="proofs"?Lh():La(vt,n)}window.addEventListener("nostr-content",t=>{const[e,n]=location.hash.slice(1).split("/");if(!e||e==="brain")return;const a=t.detail,r=bn(n);if(a&&Mi(),e==="read"&&r===bn(n))return fi(n);if(!a)return;if(e==="studio")return e1();const i=document.activeElement,o=document.querySelector("#query"),l=i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement?i:null,c=window.scrollY;if(e==="read")vl(n);else if(e==="sources"){if(Q0(),o?.value){const h=document.querySelector("#query");h.value=o.value,h.dispatchEvent(new Event("input"))}}else if(e==="library"||e==="saved")La(e,n);else if(e==="note"||e==="map"){const h=Va(n);pl(),h?e==="note"?ul(h):hl(h):dl()}else if(e==="tag"&&n)try{cl(decodeURIComponent(n))}catch{return}else return;if(l?.id&&!l.isConnected){const h=document.getElementById(l.id);h?.focus({preventScroll:!0}),l.selectionStart!==null&&h?.setSelectionRange(l.selectionStart,l.selectionEnd)}window.scrollTo(0,c),vo(),H1()});document.addEventListener("click",t=>{const e=t.target.closest("button,a");if(!e)return;const{save:n,anchor:a,theoremId:r,up:i}=e.dataset;if(n&&(zl(n),vt==="saved"&&La("saved")),r&&Rh(r),i!==void 0&&window.scrollTo(0,0),a){t.preventDefault();const o=document.getElementById(a);if(o){document.querySelectorAll(".return-link").forEach(c=>c.hidden=!0);const l=o.querySelector(".return-link");l&&(l.hidden=!1,l.onclick=()=>{l.hidden=!0,e.focus({preventScroll:!0}),e.scrollIntoView({block:"center"})}),o.tabIndex=-1,o.focus({preventScroll:!0}),o.scrollIntoView({block:"start"})}}e.getAttribute("href")==="#library"&&(document.querySelector("#grid")||e.classList.contains("wordmark"))&&(Vl(),location.hash==="#library"&&La(vt))});export{Y1 as leave,V1 as show};
