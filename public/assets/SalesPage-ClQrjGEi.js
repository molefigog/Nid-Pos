import{ap as E,r,a as v,w as R,m as N,C as Q,D as h,E as g,F as l,G as o,Q as w,M as _,L as k,H as A,O,R as F,V as n,I as L,Z as j,ag as U}from"./index-DNtEUbcv.js";import{Q as Z}from"./QPage-CDqKoYzM.js";import{Q as H}from"./QPageContainer-DZypONdS.js";import{g as G,a as V}from"./api-config-iZQr7yQC.js";import{C as W}from"./auto-DSp63Eeb.js";const Y={class:"q-mb-sm"},J={class:"q-mt-md",style:{"overflow-x":"auto"}},K={style:{width:"100%","border-collapse":"collapse"},class:"main-table"},X={key:0},tt={style:{"text-align":"center"}},et={style:{"text-align":"center"}},at={style:{"text-align":"center"}},ot={style:{"text-align":"center"}},lt={style:{"text-align":"center"}},st={class:"ellipsis"},nt={class:"row items-center q-mb-sm q-gutter-sm"},rt={class:"col-6 col-md text-h6"},bt={__name:"SalesPage",setup(dt){const x=G(),C=x.replace(/\/api\/?$/,"/"),I=E(),c=r([]),d=r(""),M=r(""),T=r(""),s=r(new Date().toISOString().slice(0,10)),p=r(new Date().toISOString().slice(0,7));let y=null;const $=async()=>{try{const a=await V.get(`${x}transactions`);c.value=a.data}catch(a){console.error("Failed to fetch sales",a)}},m=v(()=>c.value.filter(a=>{const t=a.created_at.slice(0,10)===s.value,u=!d.value||a.invoice_number?.toLowerCase().includes(d.value.toLowerCase());return t&&u})),f=v(()=>m.value.reduce((a,e)=>a+parseFloat(e.total),0).toFixed(2)),q=()=>{d.value="",M.value="",T.value="",s.value=new Date().toISOString().slice(0,10),$()},z=a=>{I.push(`/sales/${a}`)},B=v(()=>{let a=`
    <h2>Sales on ${s.value}: M${f.value}</h2>
    <table style="width: 100%; border-collapse: collapse;" class="main-table">
      <thead>
        <tr>
          <th style="border: 1px solid #ccc; padding: 4px;">ID</th>
          <th style="border: 1px solid #ccc; padding: 4px;">Invoice #</th>
          <th style="border: 1px solid #ccc; padding: 4px;">Total (M)</th>
          <th style="border: 1px solid #ccc; padding: 4px;">Paid By</th>
        </tr>
      </thead>
      <tbody>
  `;return m.value.forEach(e=>{a+=`
      <tr>
        <td style="border: 1px solid #ccc; padding: 4px;">${e.id}</td>
        <td style="border: 1px solid #ccc; padding: 4px;">${e.invoice_number}</td>
        <td style="border: 1px solid #ccc; padding: 4px;">M${e.total}</td>
        <td style="border: 1px solid #ccc; padding: 4px;">${e.payment_methods}</td>
      </tr>
    `}),a+="</tbody></table>",a});async function P(){const a=window.open("","_blank","width=900,height=700");if(!a){alert("Popup blocked. Please allow popups for this site.");return}try{const t=(await V.get(`${x}company`)).data;a.document.open(),a.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Sales on ${s.value}</title>
          <style>
            * { box-sizing: border-box; }
            body { font-family: Arial, sans-serif; font-size: 12px; margin: 6px; position: relative; background: white; }
            body::before {
              content: "";
              position: fixed;
              top: 0; left: 0; width: 100%; height: 100%;
              background: url('${C+t.logo}') no-repeat center center;
              background-size: 80%;
              opacity: 0.08;
              z-index: 0;
            }
            .content { position: relative; z-index: 1; }
            .header {
              display: flex;
              justify-content: space-between;
              margin-bottom: 20px;
              background: url("data:image/svg+xml,%3Csvg viewBox='0 0 500 80' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,40 C150,100 350,0 500,40 L500,00 L0,0 Z' fill='%23ededed' stroke='none'/%3E%3C/svg%3E");
              background-repeat: no-repeat;
              background-position: center center;
              background-size: cover;
            }
            .header img { max-height: 100px; }
            h4, h6 { margin: 4px 0; }
            table.main-table {
              width: 100%;
              border-collapse: collapse;
              font-size: 12px;
              margin-top: 20px;
            }
            .main-table th, .main-table td { padding: 2px; }
            .main-table th { background: #e7e7e7; color: black; }
            .main-table td { border-top: 1px solid #dddddd; }
            .main-table th, .main-table td {
              border-left: none;
              border-right: none;
            }
            .main-table tr td:first-child,
            .main-table tr th:first-child { border-left: 1px solid #adadad; }
            .main-table tr td:last-child,
            .main-table tr th:last-child { border-right: 1px solid #adadad; }
            .main-table tr:last-child td { border-bottom: none; }
            .totals-table {
              width: 38%;
              float: right;
              border-collapse: collapse;
              font-size: 13px;
            }
            .totals-table td {
              padding: 2px;
              border-left: none;
              border-right: none;
              text-align: right;
            }
            .totals-table tr:last-child td { font-weight: bold; }
            .footer {
              position: fixed;
              bottom: 6px;
              left: 6px;
              right: 6px;
              font-size: 12px;
            }
            .footer hr {
              margin: 6px 0;
              border: none;
              border-top: 1px solid #adadad;
            }
            .footer-content {
              display: flex;
              justify-content: space-between;
              gap: 40px;
            }
          </style>
        </head>
        <body>
          <div class="content">
            <div class="header">
              <div><img src="${C+t.logo}" alt="Logo"></div>
              <div style="text-align: right;">
                <strong><span style="font-size: 20px;">${t.name}</span></strong><br />
                ${t.address}<br />
                Contact: ${t.contact}<br />
                Tel: ${t.tel}<br />
                Email: ${t.email}<br />
                VAT Number: ${t.vat}<br />
              </div>
            </div>
            ${B.value}
          </div>
          <div class="footer">
            <hr />
            <div class="footer-content">
              <div>
                Bank: <strong>${t.bank}</strong><br />
                Branch Name: <strong>${t.branch_name}</strong><br />
                Branch Code: <strong>${t.branch_code}</strong><br />
                Account Name: <strong>${t.acc_name}</strong><br />
                Account Number: <strong>${t.acc}</strong>
              </div>
              <div style="text-align: right;">
                <strong><span style="font-size: 20px;">Total: M${f.value}</span></strong><br />
              </div>
            </div>
          </div>
        </body>
      </html>
    `),a.document.close(),a.focus(),setTimeout(()=>{a.print(),a.close()},500)}catch(e){console.error("Failed to fetch company details:",e),alert("Could not fetch company data for printing.")}}const S=async()=>{await U();const a=c.value.filter(b=>{const i=new Date(b.created_at);return i.toISOString().slice(0,7)===p.value&&i.getDay()!==0}),e={};a.forEach(b=>{const i=b.created_at.slice(0,10);e[i]=(e[i]||0)+parseFloat(b.total)});const t=Object.keys(e),u=Object.values(e);y&&y.destroy();const D=document.getElementById("monthlyChart")?.getContext("2d");D&&(y=new W(D,{type:"bar",data:{labels:t,datasets:[{label:"Daily Sales (No Sundays)",data:u,backgroundColor:"#1976D2"}]},options:{responsive:!0,plugins:{legend:{display:!1}},scales:{x:{ticks:{maxRotation:90,minRotation:45}},y:{beginAtZero:!0}}}}))};return R([c,p],()=>S(),{flush:"post"}),N(async()=>{await $(),await S()}),(a,e)=>(h(),Q(H,{class:"row justify-center"},{default:g(()=>[l(Z,{class:"q-pa-md",style:{"max-width":"1200px",width:"100%"}},{default:g(()=>[e[6]||(e[6]=o("div",{class:"text-h6 q-mb-sm"},"Sales",-1)),o("div",Y,[l(w,{onClick:q,label:"Clear Date Range",color:"secondary",flat:"",class:"full-width"})]),l(_,{modelValue:s.value,"onUpdate:modelValue":e[0]||(e[0]=t=>s.value=t),label:"Select Date for Summary",type:"date",filled:"",dense:"",class:"q-mb-sm full-width"},null,8,["modelValue"]),o("div",J,[l(_,{modelValue:d.value,"onUpdate:modelValue":e[1]||(e[1]=t=>d.value=t),placeholder:"Search invoice #",filled:"",dense:"",class:"q-mb-sm full-width"},null,8,["modelValue"]),o("table",K,[e[4]||(e[4]=o("thead",null,[o("tr",null,[o("th",{style:{border:"1px solid #ccc",padding:"6px"}},"ID"),o("th",{style:{border:"1px solid #ccc",padding:"6px"}},"Invoice #"),o("th",{style:{border:"1px solid #ccc",padding:"6px"}},"Total (M)"),o("th",{style:{border:"1px solid #ccc",padding:"6px"}},"Paid By"),o("th",{style:{border:"1px solid #ccc",padding:"6px"}},"Actions")])],-1)),o("tbody",null,[m.value?.length===0?(h(),k("tr",X,e[3]||(e[3]=[o("td",{colspan:"5",style:{"text-align":"center",padding:"12px"}},"No sales found for selected date",-1)]))):A("",!0),(h(!0),k(O,null,F(m.value,t=>(h(),k("tr",{key:t.id},[o("td",tt,n(t.id),1),o("td",et,n(t.invoice_number),1),o("td",at,"M"+n(t.total),1),o("td",ot,n(t.payment_methods),1),o("td",lt,[l(w,{color:"primary",size:"10px",onClick:u=>z(t.id)},{default:g(()=>[o("div",st," View "+n(t.customer)+" Receipt ",1)]),_:2},1032,["onClick"])])]))),128))])])]),l(L,{class:"q-my-sm"}),o("div",nt,[o("div",rt,"Total on "+n(s.value)+": M"+n(f.value),1),l(w,{label:"Print",icon:"print",color:"primary",onClick:P})]),l(j,{class:"q-pa-sm q-mt-md"},{default:g(()=>[l(_,{modelValue:p.value,"onUpdate:modelValue":e[2]||(e[2]=t=>p.value=t),label:"Select Month",type:"month",filled:"",dense:"",class:"q-mb-sm full-width"},null,8,["modelValue"]),e[5]||(e[5]=o("canvas",{id:"monthlyChart",style:{width:"100%",height:"auto","max-height":"250px"}},null,-1))]),_:1})]),_:1})]),_:1}))}};export{bt as default};
