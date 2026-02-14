import{c as n,r as i,j as e,A as E,m as f,T as u,a as y}from"./index-DC9uo6F1.js";/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],M=n("archive",O);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],I=n("arrow-left",D);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",key:"178tsu"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",key:"1hqiys"}]],R=n("bell-off",L);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],T=n("bell",S);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],P=n("chef-hat",H);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],q=n("circle-check-big",U);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],F=n("printer",B);/**
 * @license lucide-react v0.556.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],j=n("refresh-cw",V),G=({onBack:N})=>{const[p,k]=i.useState([]),[A,g]=i.useState(!1),[c,$]=i.useState(!0),[o,z]=i.useState(!1),x=i.useRef(null),h=i.useRef(null);i.useEffect(()=>{h.current=new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"),h.current.volume=.7},[]);const d=async()=>{var t;try{const r=(await y.orders.list()).sort((a,b)=>new Date(b.createdAt).getTime()-new Date(a.createdAt).getTime()),l=r.find(a=>a.status==="preparing");l&&l.id!==x.current&&(c&&x.current!==null&&((t=h.current)==null||t.play().catch(()=>{})),x.current=l.id),k(r)}catch{console.error("Erro ao carregar do backend")}};i.useEffect(()=>{g(!0),d().then(()=>g(!1));const t=()=>d();window.addEventListener("db-update",t);const s=setInterval(d,1e4);return()=>{window.removeEventListener("db-update",t),clearInterval(s)}},[c]);const w=async(t,s)=>{await y.orders.updateStatus(t,s),d()},C=t=>{const s=window.open("","_blank","width=450,height=800");if(!s)return;const r=new Date(t.createdAt).toLocaleString("pt-BR"),l=t.items.map(a=>`
      <div style="margin-bottom: 12px; border-bottom: 1px solid #eee; padding-bottom: 8px;">
        <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 14px;">
          <span>${a.quantity}x ${a.flavor.name.toUpperCase()}</span>
          <span>${a.selectedSize.label}</span>
        </div>
        ${a.selectedToppings&&a.selectedToppings.length>0?`<div style="font-size: 11px; margin-top: 4px; color: #333;">
              ${a.selectedToppings.map(b=>`• ${b.toUpperCase()}`).join(" ")}
             </div>`:""}
      </div>
    `).join("");s.document.write(`
      <html>
        <head><title>Cozinha - #${t.id.slice(-6)}</title></head>
        <body onload="window.print(); window.close();" style="font-family: monospace; padding: 20px;">
          <div style="text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px;">
            <h2 style="margin: 0;">AÇAÍ DO CHINA</h2>
            <p style="margin: 5px 0;">PEDIDO: ${t.id}</p>
            <p style="margin: 0;">${r}</p>
          </div>
          <div style="margin-top: 15px;">
            <strong>CLIENTE:</strong> ${t.customerName.toUpperCase()}<br>
            <strong>TEL:</strong> ${t.whatsapp}<br>
            <strong>END:</strong> ${t.address.street}, ${t.address.number}<br>
            <strong>BAIRRO:</strong> ${t.address.neighborhood.toUpperCase()}
          </div>
          <div style="margin-top: 15px; border-top: 1px dashed #000; padding-top: 10px;">
            ${l}
          </div>
          <div style="margin-top: 15px; border-top: 2px solid #000; padding-top: 10px; text-align: right; font-size: 18px; font-weight: bold;">
            TOTAL: R$ ${t.total.toFixed(2)}
          </div>
        </body>
      </html>
    `),s.document.close()},v=p.filter(t=>t.status==="preparing"),m=p.filter(t=>t.status==="delivering"),_=p.filter(t=>t.status==="completed");return e.jsxs("div",{className:"fixed inset-0 z-[200] bg-[#1A0026] flex flex-col font-sans overflow-hidden",children:[e.jsxs("header",{className:"bg-pop-dark border-b-2 border-white/10 p-4 flex items-center justify-between shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("button",{onClick:N,className:"p-2 hover:bg-white/5 rounded-xl text-white transition-colors",children:e.jsx(I,{size:24,strokeWidth:3})}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("h1",{className:"text-xl font-display font-black text-white italic uppercase leading-none tracking-tighter",children:["GERÊNCIA ",e.jsx("span",{className:"text-pop-lime",children:"CHINA"})]}),e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:()=>z(!o),className:`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2 border ${o?"bg-pop-pink text-white border-pop-pink":"bg-white/5 text-white/40 border-white/10 hover:border-white/30"}`,children:[o?e.jsx(j,{size:14}):e.jsx(M,{size:14}),o?"Ativos":"Arquivo"]}),e.jsx("button",{onClick:()=>$(!c),className:`p-2 rounded-xl transition-all border ${c?"bg-pop-lime/10 text-pop-lime border-pop-lime/20":"bg-white/5 text-white/20 border-white/10"}`,children:c?e.jsx(T,{size:18}):e.jsx(R,{size:18})})]})]}),e.jsxs("main",{className:"flex-1 overflow-hidden p-4 bg-black/20 flex flex-col gap-4",children:[A&&e.jsx("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-pop-dark/50 backdrop-blur-sm",children:e.jsx(j,{className:"animate-spin text-pop-lime w-10 h-10"})}),e.jsx(E,{mode:"wait",children:o?e.jsxs(f.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},className:"flex-1 overflow-y-auto custom-scrollbar",children:[e.jsx("h2",{className:"text-xl font-display font-black text-white italic uppercase mb-6 px-2 opacity-50",children:"PEDIDOS FINALIZADOS"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4",children:_.map(t=>e.jsxs("div",{className:"bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 opacity-60",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("span",{className:"text-[9px] font-black text-white/40 uppercase",children:["#",t.id.slice(-6)]}),e.jsx("span",{className:"text-[9px] font-black text-green-500 uppercase font-sans",children:"CONCLUÍDO"})]}),e.jsx("h3",{className:"text-white font-black text-sm uppercase truncate font-sans",children:t.customerName}),e.jsxs("p",{className:"text-pop-lime font-black text-xs mt-1 font-sans",children:["R$ ",t.total.toFixed(2)]})]},t.id))})]},"archived"):e.jsxs("div",{className:"flex-1 flex flex-col md:flex-row gap-6 overflow-hidden",children:[e.jsxs("div",{className:"flex-1 flex flex-col min-w-0 bg-white/[0.02] rounded-[2.5rem] p-4 border border-white/5 overflow-hidden",children:[e.jsxs("div",{className:"mb-4 flex items-center justify-between px-2",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(P,{size:20,className:"text-pop-pink"}),e.jsx("h2",{className:"text-sm font-display font-black text-white italic uppercase tracking-widest",children:"COZINHA"})]}),e.jsxs("span",{className:"bg-pop-pink text-white text-[10px] font-black px-2 py-1 rounded-lg font-sans",children:[v.length," PEDIDOS"]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3",children:v.map(t=>e.jsxs(f.div,{layout:!0,className:"bg-zinc-900 border-2 border-pop-pink/20 rounded-2xl overflow-hidden hover:border-pop-pink/50 transition-all shadow-lg",children:[e.jsxs("div",{className:"bg-pop-pink/10 px-4 py-2 border-b border-white/5 flex justify-between items-center",children:[e.jsxs("span",{className:"text-[10px] font-black text-pop-pink uppercase font-sans",children:["#",t.id.slice(-6)]}),e.jsx("span",{className:"text-[10px] font-black text-white/40 font-sans",children:new Date(t.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})]}),e.jsxs("div",{className:"p-4",children:[e.jsx("h3",{className:"text-white font-black text-lg uppercase italic mb-1 font-display tracking-tight",children:t.customerName}),e.jsx("div",{className:"space-y-3 mb-6 bg-black/40 rounded-xl p-3 border border-white/5",children:t.items.map((s,r)=>e.jsxs("div",{className:"flex flex-col gap-1 border-b border-white/5 last:border-0 pb-2",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-white font-black text-xs font-sans",children:[s.quantity,"x ",s.flavor.name]}),e.jsx("span",{className:"text-pop-lime font-black text-[10px] font-sans",children:s.selectedSize.label})]}),e.jsx("div",{className:"flex flex-wrap gap-1",children:s.selectedToppings&&s.selectedToppings.map((l,a)=>e.jsx("span",{className:"text-[8px] font-black text-white/40 uppercase bg-white/5 px-1.5 py-0.5 rounded font-sans",children:l},a))})]},r))}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:()=>C(t),className:"flex-1 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase transition-colors",children:[e.jsx(F,{size:16})," Imprimir"]}),e.jsxs("button",{onClick:()=>w(t.id,"delivering"),className:"flex-[2] bg-pop-lime text-pop-dark py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase shadow-lg shadow-pop-lime/20 hover:scale-[1.02] active:scale-[0.98] transition-all",children:["Despachar ",e.jsx(u,{size:16})]})]})]})]},t.id))})]}),e.jsxs("div",{className:"flex-1 flex flex-col min-w-0 bg-white/[0.02] rounded-[2.5rem] p-4 border border-white/5 overflow-hidden",children:[e.jsxs("div",{className:"mb-4 flex items-center justify-between px-2",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(u,{size:20,className:"text-pop-lime"}),e.jsx("h2",{className:"text-sm font-display font-black text-white italic uppercase tracking-widest",children:"ENTREGA"})]}),e.jsxs("span",{className:"bg-pop-lime text-pop-dark text-[10px] font-black px-2 py-1 rounded-lg font-sans",children:[m.length," NA RUA"]})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3",children:[m.map(t=>e.jsxs(f.div,{layout:!0,className:"bg-zinc-900 border-2 border-pop-lime/20 rounded-2xl p-4",children:[e.jsxs("div",{className:"flex justify-between items-start mb-4",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("h3",{className:"text-white font-black text-sm uppercase italic truncate font-display",children:t.customerName}),e.jsxs("p",{className:"text-[10px] font-black text-white/40 uppercase mt-1 truncate font-sans",children:[t.address.neighborhood,", ",t.address.number]})]}),e.jsxs("span",{className:"text-pop-lime font-display font-black text-lg ml-2 shrink-0",children:["R$ ",t.total.toFixed(2)]})]}),e.jsxs("button",{onClick:()=>w(t.id,"completed"),className:"w-full bg-green-500/10 hover:bg-green-500 text-green-500 hover:text-white py-3 rounded-xl border border-green-500/50 flex items-center justify-center gap-2 text-xs font-black uppercase transition-all",children:["Confirmar Entrega ",e.jsx(q,{size:16})]})]},t.id)),m.length===0&&e.jsxs("div",{className:"h-full flex flex-col items-center justify-center opacity-20 pointer-events-none p-10 text-center",children:[e.jsx(u,{size:48,className:"mb-4"}),e.jsx("p",{className:"font-black uppercase text-xs",children:"Nenhum pedido em trânsito"})]})]})]})]})})]}),e.jsx("style",{children:`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `})]})};export{G as AdminPanel};
