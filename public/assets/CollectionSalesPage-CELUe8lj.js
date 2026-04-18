import{i as Q,r,a as _,w as P,m as B,C as N,D as R,E as g,G as d,F as l,M as y,Q as S,I as j,V as I,ag as A}from"./index-DNtEUbcv.js";import{a as E,b as U}from"./QTable-BCF-S16z.js";import{Q as L}from"./QPage-CDqKoYzM.js";import{g as z,a as G}from"./api-config-iZQr7yQC.js";import{u as Z}from"./use-quasar-Dzy4kqb9.js";import{C as H}from"./auto-DSp63Eeb.js";import"./QMarkupTable-Gm_V2l1d.js";const J={class:"q-mb-md"},K={class:"row items-center q-mb-md"},W={class:"col text-h6"},se={__name:"CollectionSalesPage",setup(X){const M=z(),$=Z(),w=Q("openCollectionsModal"),c=r([]),m=r(""),f=r(""),v=r(""),s=r(new Date().toISOString().slice(0,10)),u=r(new Date().toISOString().slice(0,7));let b=null;const V=[{name:"id",label:"ID",field:"id",align:"left"},{name:"customer",label:"Customer Name",field:"customer",align:"left"},{name:"date",label:"Receipt Date",field:"original_receipt_date",align:"left"},{name:"invoice_number",label:"Invoice #",field:"invoice_number",align:"left"},{name:"total",label:"Total (M)",field:"total",align:"right",format:t=>`M${t}`},{name:"actions",label:"Actions",align:"center"}],D=async()=>{try{const t=await G.get(`${M}collections_index`);c.value=t.data}catch(t){console.error("Failed to fetch sales",t)}},h=_(()=>c.value.filter(t=>{const e=new Date(t.created_at).toISOString().slice(0,10),a=f.value?new Date(f.value).toISOString().slice(0,10):null,n=v.value?new Date(v.value).toISOString().slice(0,10):null,p=(!a||e>=a)&&(!n||e<=n),i=!m.value||t.invoice_number?.toLowerCase().includes(m.value.toLowerCase()),o=s.value===e;return p&&i&&o})),C=_(()=>h.value.reduce((t,e)=>t+parseFloat(e.total),0).toFixed(2)),k=()=>{f.value="",v.value="",D()};function T(t){w?w(t):console.warn("openCollectionsModal not provided")}const q=()=>{const t=`
    <html><head><style>
      body { font-family: Arial; font-size: 11px; padding: 10px; }
      table { border-collapse: collapse; width: 100%; font-size: 10px; margin-top: 10px; }
      th, td { padding: 6px; border-bottom: 1px solid #ddd; text-align: left; }
      th { background: #f0f0f0; }
      h4 { margin: 10px 0; }
    </style></head><body>
      <h4>Sales for ${s.value}</h4>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Invoice #</th>
            <th>Total (M)</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          ${h.value.map(e=>{const a=new Date(e.created_at).toLocaleTimeString();return`<tr>
                      <td>${e.id}</td>
                      <td>${e.invoice_number}</td>
                      <td>M${e.total}</td>
                      <td>${a}</td>
                    </tr>`}).join("")}
        </tbody>
      </table>
      <h4>Total Sales: M${C.value}</h4>
    </body></html>
  `;window.electron.send("generate-pdf",{htmlContent:t,filename:`sales-${s.value}.pdf`}),window.electron.receive("pdf-generated",({success:e,path:a,error:n})=>{$.notify({title:e?"Success":"Error",message:e?`PDF saved to:
${a}`:`Failed to save PDF:
${n}`,timeout:2e3})})},x=async()=>{await A();const t=c.value.filter(i=>{const o=new Date(i.created_at),F=o.toISOString().slice(0,7)===u.value,O=o.getDay()!==0;return F&&O}),e={};t.forEach(i=>{const o=new Date(i.created_at).toISOString().slice(0,10);e[o]||(e[o]=0),e[o]+=parseFloat(i.total)});const a=Object.keys(e),n=Object.values(e);b&&b.destroy();const p=document.getElementById("monthlyChart")?.getContext("2d");p&&(b=new H(p,{type:"bar",data:{labels:a,datasets:[{label:"Daily Sales (No Sundays)",data:n,backgroundColor:"#1976D2"}]},options:{responsive:!0,plugins:{legend:{display:!1}},scales:{x:{ticks:{maxRotation:90,minRotation:45}},y:{beginAtZero:!0}}}}))};return P([c,u],x),B(async()=>{await D(),await x()}),(t,e)=>(R(),N(L,{class:"q-pa-md"},{default:g(()=>[e[3]||(e[3]=d("div",{class:"text-h6 q-mb-md"},"Sales",-1)),l(y,{modelValue:m.value,"onUpdate:modelValue":e[0]||(e[0]=a=>m.value=a),label:"Search by Invoice #",filled:"",dense:"",debounce:"300",class:"q-mb-md"},null,8,["modelValue"]),l(y,{modelValue:u.value,"onUpdate:modelValue":e[1]||(e[1]=a=>u.value=a),label:"Select Month",type:"month",filled:"",dense:"",class:"q-mb-md"},null,8,["modelValue"]),e[4]||(e[4]=d("div",null,[d("canvas",{id:"monthlyChart",height:"100"})],-1)),d("div",J,[l(S,{onClick:k,label:"Clear Date Range",color:"secondary",flat:""})]),l(y,{modelValue:s.value,"onUpdate:modelValue":e[2]||(e[2]=a=>s.value=a),label:"Select Date for Summary",type:"date",filled:"",dense:"",class:"q-mb-md"},null,8,["modelValue"]),l(E,{title:"Filtered Sales",rows:h.value,columns:V,"row-key":"id",flat:"",bordered:"",dense:""},{"body-cell-actions":g(a=>[l(U,{align:"center"},{default:g(()=>[l(S,{flat:"",label:"View",color:"primary",onClick:n=>T(a.row.id)},null,8,["onClick"])]),_:2},1024)]),_:1},8,["rows"]),l(j,{class:"q-my-md"}),d("div",K,[d("div",W,"Total on "+I(s.value)+": M"+I(C.value),1),l(S,{label:"Save as PDF",icon:"picture_as_pdf",color:"primary",onClick:q,class:"q-ml-auto"})])]),_:1}))}};export{se as default};
