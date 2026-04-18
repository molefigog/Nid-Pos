import{r,w as oe,m as he,ag as N,o as ye,C as ne,D as b,E as s,G as d,F as o,K as H,J as se,M as K,L as S,O as be,R as xe,S as $e,T as ke,U as g,V as p,Q as y,H as we,X as x,Y as _e,Z as Ce,_ as Pe,$ as Ve}from"./index-DNtEUbcv.js";import{Q as j,a as Se,b as C}from"./QTable-BCF-S16z.js";import{Q as qe}from"./QMarkupTable-Gm_V2l1d.js";import{Q as Me}from"./QTr-D1UP5CRC.js";import{Q as Te}from"./QBtnGroup-B5jDfRIf.js";import{Q as Ie}from"./QPage-CDqKoYzM.js";import{g as Ee,a as q}from"./api-config-iZQr7yQC.js";import{u as Qe}from"./use-quasar-Dzy4kqb9.js";const Ae={class:"q-mt-md col-12"},De={key:0},Fe={key:1,class:"text-grey"},Ue={class:"q-mt-md",style:{flex:"1","overflow-y":"auto"}},Oe={class:"row q-col-gutter-sm items-start"},Le={class:"col-sm-2"},ze={style:{"font-size":"30px"}},Be={class:"col-8"},Ne={class:"row q-col-gutter-sm q-mb-sm"},He={key:0,class:"text-negative text-caption q-mt-xs"},Ke={class:"row justify-center q-col-gutter-sm q-mt-sm"},je={class:"col-sm-2"},Re={style:{"font-size":"30px"}},ot={__name:"CollectionPage",setup(Je){const $=Ee(),R=$.replace(/\/api\/?$/,"/"),f=r({}),c=Qe(),M=r(null),J=r(null),k=r(""),w=r([]),u=r([]),Y=r(""),G=r(""),Z=r(""),v=r(""),h=r(0),m=r([]),le=r(!1),P=r(!1),ie=r(!1),re=[{name:"name",label:"Product",field:"name",align:"left"},{name:"price",label:"Price",field:"price",align:"left"},{name:"quantity",label:"Quantity",align:"left"},{name:"total",label:"Total",align:"left"},{name:"actions",label:"Actions",align:"left"}],de=async()=>{if(!k.value){w.value=[];return}try{const a=await q.get(`${$}items`,{params:{search:k.value}});w.value=a.data.products}catch(a){console.error("Error fetching products:",a)}},ce=a=>{if(a.stock===0){c.dialog({title:"Error",message:"This product is out of stock.",ok:"OK",persistent:!0});return}const e=u.value.find(t=>t.id===a.id);e?e.quantity<a.stock?e.quantity+=1:c.dialog({title:"Error",message:"Not enough stock for this product.",ok:"OK",persistent:!0}):u.value.push({...a,quantity:1}),k.value="",w.value=[],le.value=!1,_()},ue=(a,e)=>{const t=u.value.find(n=>n.id===a);t&&(t.quantity=Math.max(1,e)),_()},me=(a,e)=>{e>a.stock?(a.quantity=a.stock,c.dialog({type:"warning",message:`Only ${a.stock} in stock.`,timeout:3e3,position:"top"})):e<1?a.quantity=1:a.quantity=e,ue(a.id,a.quantity)},pe=a=>{u.value=u.value.filter(e=>e.id!==a),_()},_=()=>{h.value=u.value.reduce((a,e)=>a+e.price*e.quantity,0)},X=async()=>{if(f.value={},!u.value||u.value.length===0){c.dialog({title:"Empty Cart",message:"There are no items in the cart!",ok:"OK",persistent:!0});return}if(v.value<h.value){c.dialog({title:"Insufficient Payment",message:"Insufficient amount paid!",ok:"OK",persistent:!0});return}try{const a=v.value-h.value,e={items:u.value,total:h.value,change:a,cash_paid:v.value,customer:Y.value,invoice_number:Z.value,original_receipt_date:G.value,payment_methods:m.value};await q.post(`${$}collections`,e),P.value=!0,ie.value=!0,u.value=[],v.value=0,h.value=0,Z.value="",Y.value="",G.value="",localStorage.removeItem("cart"),localStorage.removeItem("amountPaid")}catch(a){a.response&&a.response.status===422?f.value=a.response.data.errors||{}:(console.error("Failed to store transaction:",a),c.Dialog({title:"Error",message:"Transaction failed. Please try again.",ok:"OK",persistent:!0}))}},W=async()=>{try{const e=(await q.get(`${$}transactions/latest`)).data,t=e.company,n=new Date(e.created_at),T=n.getHours()%12||12,I=String(n.getMinutes()).padStart(2,"0"),E=n.getHours()>=12?"PM":"AM",Q=String(n.getDate()).padStart(2,"0"),A=n.toLocaleString("en-US",{month:"short"}).toUpperCase(),D=n.getFullYear(),F=`${T}:${I} ${E} ${Q} ${A} ${D}`,U=["cash","eft","speedpoint","cheque","mpesa","ecocash"],O={cash:"Cash",eft:"EFT",speedpoint:"Speedpoint",cheque:"Cheque",mpesa:"M-Pesa",ecocash:"EcoCash"},L=e.payment_methods||[],z=U.map(l=>`<span style="display:inline-block; width: 120px;">${L.includes(l)?"☑":"☐"} ${O[l]}</span>`).join(""),B=`<!DOCTYPE html><html><head><title>Invoice</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      font-size: 12px;
      margin: 6px;
      position: relative;
      background: white;
    }

    body::before {
      content: "";
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('__LOGO_BASE64_PLACEHOLDER__') no-repeat center center;
      background-size: 80%;
      opacity: 0.05;
      z-index: 0;
    }

    .content {
      position: relative;
      z-index: 1;
    }

    .header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      background: url("data:image/svg+xml,%3Csvg viewBox='0 0 500 80' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,40 C150,100 350,0 500,40 L500,00 L0,0 Z' fill='%23ededed' stroke='none'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: center center;
      background-size: cover;
      padding: 10px;
    }

    .header img {
      max-height: 100px;
    }

    h4, h6 {
      margin: 5px 0;
      font-size: 13px;
    }

    table {
      border-collapse: collapse;
      width: 100%;
      margin-top: 10px;
      font-size: 10px;
    }

    th, td {
      padding: 4px 6px;
      text-align: left;
    }

    th {
      background-color: #f2f2f2;
      border-bottom: 1px solid #000;
    }

    tr:last-child td {
      border-top: 1px solid #000;
    }

    img {
      max-height: 60px;
    }

    .footer {
      position: fixed;
      bottom: 6px;
      left: 6px;
      right: 6px;
      font-size: 12px;
      background: white;
      padding-top: 6px;
    }

    .footer hr {
      margin: 6px 0;
      border: none;
      border-top: 1px solid #adadad;
    }

    .footer-content {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }

    hr {
      margin: 10px 0;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <img src="${R+t.logo}" alt="Logo">
    </div>
    <div style="text-align: right;">
      <strong><span style="font-size: 20px;">${t.name}</span></strong><br />
      ${t.address}<br />
      VAT: ${t.vat_number}<br />
      Contact: ${t.contact}<br />
      Tel: ${t.tel}<br />
      Email: ${t.email}
    </div>
  </div>

  <div class="content">
    <h6 style="text-align:center;">Tax Invoice</h6>
    <h4>Invoice #: ${e.invoice_number}</h4>

    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Price (M)</th>
          <th>Qty</th>
          <th>Total (M)</th>
        </tr>
      </thead>
      <tbody>
        ${e.items.map(l=>`
          <tr>
            <td>${l.name}</td>
            <td>${l.price}</td>
            <td>${l.quantity}</td>
            <td>${(l.price*l.quantity).toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  </div>

  <div class="footer">
    <p><strong>Payment Methods:</strong></p>
    <p>${z}</p>
    <hr />
    <div class="footer-content">
      <span>${F}</span>
      <span><strong>Subtotal (Excl. VAT):</strong> M${t.vat.exclusive}</span>
      <span><strong>VAT (15%):</strong> M${t.vat.amount}</span>
      <span><strong>Total (Incl. VAT):</strong> M${e.total}</span>
      <span><strong>Cash Paid:</strong> M${e.cash_paid}</span>
      <span><strong>Change:</strong> M${e.change}</span>
    </div>
  </div>
</body>
</html>`;window.electron.send("generate-pdf",{htmlContent:B,filename:`${e.invoice_number}.pdf`}),window.electron.receive("pdf-generated",({success:l,path:i,error:V})=>{l?c.notify({title:"Success",message:`PDF saved to:
${i}`,timeout:2e3}):c.notify({title:"Error",message:`Failed to save PDF:
${V}`,timeout:2e3})})}catch(a){console.error(a),c.notify({title:"Error",message:"Failed to generate invoice PDF.",timeout:2e3})}},ve=async()=>{try{const e=(await q.get(`${$}transactions/latest`)).data,t=e.company,n=new Date(e.created_at),T=n.getHours()%12||12,I=String(n.getMinutes()).padStart(2,"0"),E=n.getHours()>=12?"PM":"AM",Q=String(n.getDate()).padStart(2,"0"),A=n.toLocaleString("en-US",{month:"short"}).toUpperCase(),D=n.getFullYear(),F=`${T}:${I} ${E} ${Q} ${A} ${D}`,U=["cash","eft","speedpoint","cheque","mpesa","ecocash"],O={cash:"Cash",eft:"EFT",speedpoint:"Speedpoint",cheque:"Cheque",mpesa:"M-Pesa",ecocash:"EcoCash"},L=e.payment_methods||[],z=U.map(i=>`${L.includes(i)?"☑":"☐"} ${O[i]}`).join(" | "),B=`
  <html><head>
    <style>
      body {
        font-family: Arial, sans-serif;
        font-size: 14px;
        width: 58mm;
        padding: 0;
        margin: 0;
      }
      .center { text-align: center; }
      .right { text-align: right; }
      .line { border-top: 1px dashed #000; margin: 5px 0; }
      img { max-width: 100px; display: block; margin: 0 auto 5px auto; }
      .printer-name {
        font-size: 16px;
        font-weight: bold;
        text-align: center;
        margin: 10px 0;
      }
    </style>
  </head><body>
    <div class="center">
      <img src="${R+t.logo}" alt="Logo">
      <strong>${t.name}</strong><br/>
      ${t.address}<br/>
      VAT: ${t.vat_number}<br/>
      Tel: ${t.contact}<br/>
      ${t.email}<br/>
    </div>

    <div class="line"></div>

    <!-- Show selected printer clearly -->
    <div class="printer-name">Printer: ${l}</div>

    <div>Invoice #: ${e.invoice_number}</div>
    <div>Date: ${F}</div>
    <div class="line"></div>

    ${e.items.map(i=>`
      ${i.name}<br/>
      ${i.quantity} x M${i.price}  =  M${i.price*i.quantity}
    `).join("<br/>")}

    <div class="line"></div>

    <div><strong>Payment Methods:</strong></div>
    <div>${z}</div>

    <div class="line"></div>

    <div>Subtotal (Excl. VAT): M${t.vat.exclusive}</div>
    <div>VAT (15%): M${t.vat.amount}</div>
    <div><strong>Total (Incl. VAT): M${e.total}</strong></div>

    <div>Cash Paid: M${e.cash_paid}</div>
    <div>Change: M${e.change}</div>

    <div class="line"></div>
  </body></html>
`;let l="POS-80";try{const i=localStorage.getItem("posPrinter");i&&(l=JSON.parse(i),typeof l!="string"&&(l="POS-80"))}catch{l="POS-80"}window.electron.send("print-direct2",{htmlContent:B,printerName:l}),window.electron.receive("print-status",({success:i,error:V})=>{i?c.notify({message:"Receipt printed successfully",timeout:2e3}):c.notify({message:`Print failed: ${V}`,timeout:2e3})})}catch(a){console.error(a),c.notify({message:"Failed to print invoice.",timeout:2e3})}},ee=localStorage.getItem("cart"),te=localStorage.getItem("amountPaid");ee&&(u.value=JSON.parse(ee)),te&&(v.value=parseFloat(te)),_(),oe(u,a=>{localStorage.setItem("cart",JSON.stringify(a)),_()},{deep:!0});const ge=()=>{N(()=>{J.value?.focus()})},fe=()=>{N(()=>{M.value?.focus()})},ae=a=>{a.ctrlKey&&a.key==="'"&&(a.preventDefault(),ge()),a.ctrlKey&&a.key==="/"&&(a.preventDefault(),fe()),a.key==="Enter"&&(a.preventDefault(),X())};return he(()=>{window.addEventListener("keydown",ae),N(()=>{M.value?.focus()})}),ye(()=>{window.removeEventListener("keydown",ae)}),oe(v,a=>{localStorage.setItem("amountPaid",a)}),(a,e)=>(b(),ne(Ie,{class:"column no-wrap text-small"},{default:s(()=>[d("div",{class:H(["row q-col-gutter-sm",se(c).dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{position:"sticky",top:"0","z-index":"1000"}},[o(K,{ref_key:"searchInput",ref:M,filled:"",dense:"",modelValue:k.value,"onUpdate:modelValue":[e[0]||(e[0]=t=>k.value=t),de],label:"Search Item",class:"col",debounce:"300"},null,8,["modelValue"]),o(K,{ref_key:"amountPaidInput",ref:J,filled:"",dense:"",outlined:"",modelValue:v.value,"onUpdate:modelValue":e[1]||(e[1]=t=>v.value=t),type:"number",label:"Amount Paid",class:"col",error:!!f.value.cash_paid,"error-message":f.value.cash_paid?.[0],style:{width:"200px"}},null,8,["modelValue","error","error-message"])],2),d("div",Ae,[w.value.length?(b(),S("div",De,[o(qe,{bordered:"",separator:""},{default:s(()=>[(b(!0),S(be,null,xe(w.value,t=>(b(),ne($e,{key:t.id,clickable:"",onClick:n=>ce(t)},{default:s(()=>[o(ke,null,{default:s(()=>[o(j,null,{default:s(()=>[g(p(t.name)+" ("+p(t.barcode)+")",1)]),_:2},1024),o(j,{caption:""},{default:s(()=>[g("Price: "+p(t.price),1)]),_:2},1024),o(j,{caption:""},{default:s(()=>[g("In Stock: "+p(t.stock),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1})])):(b(),S("div",Fe,e[12]||(e[12]=[d("em",null,"No results",-1)])))]),d("div",Ue,[o(Se,{rows:u.value,columns:re,"row-key":"id","virtual-scroll":"",flat:"",bordered:"","hide-pagination":"","rows-per-page-options":[0]},{body:s(t=>[o(Me,{props:t},{default:s(()=>[o(C,null,{default:s(()=>[g(p(t.row.name),1)]),_:2},1024),o(C,null,{default:s(()=>[g("M"+p(t.row.price),1)]),_:2},1024),o(C,null,{default:s(()=>[o(K,{modelValue:t.row.quantity,"onUpdate:modelValue":[n=>t.row.quantity=n,n=>me(t.row,n)],modelModifiers:{number:!0},type:"number",filled:"",dense:"",min:"1",max:t.row.stock,style:{width:"70px"}},null,8,["modelValue","onUpdate:modelValue","max"])]),_:2},1024),o(C,null,{default:s(()=>[g("M"+p((t.row.quantity*t.row.price).toFixed(2)),1)]),_:2},1024),o(C,null,{default:s(()=>[o(y,{onClick:n=>pe(t.row.id),color:"negative",icon:"delete",flat:"",round:""},null,8,["onClick"])]),_:2},1024)]),_:2},1032,["props"])]),_:1},8,["rows"])]),d("div",{class:H(["floating-bottom q-pa-sm q-gutter-sm rounded-borders",se(c).dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{height:"auto",padding:"6px"}},[d("div",Oe,[d("div",Le,[e[13]||(e[13]=g(" Total:")),d("span",ze," M"+p(h.value),1)]),d("div",Be,[d("div",{class:H({"q-field--error":!!f.value.payment_methods})},[d("div",Ne,[o(x,{modelValue:m.value,"onUpdate:modelValue":e[2]||(e[2]=t=>m.value=t),val:"cash",label:"Cash"},null,8,["modelValue"]),o(x,{modelValue:m.value,"onUpdate:modelValue":e[3]||(e[3]=t=>m.value=t),val:"eft",label:"EFT"},null,8,["modelValue"]),o(x,{modelValue:m.value,"onUpdate:modelValue":e[4]||(e[4]=t=>m.value=t),val:"speedpoint",label:"Speedpoint"},null,8,["modelValue"]),o(x,{modelValue:m.value,"onUpdate:modelValue":e[5]||(e[5]=t=>m.value=t),val:"cheque",label:"Cheque"},null,8,["modelValue"]),o(x,{modelValue:m.value,"onUpdate:modelValue":e[6]||(e[6]=t=>m.value=t),val:"mpesa",label:"M-Pesa"},null,8,["modelValue"]),o(x,{modelValue:m.value,"onUpdate:modelValue":e[7]||(e[7]=t=>m.value=t),val:"ecocash",label:"EcoCash"},null,8,["modelValue"])]),f.value.payment_methods?(b(),S("div",He,p(f.value.payment_methods[0]),1)):we("",!0)],2),d("div",Ke,[o(Te,{push:""},{default:s(()=>[o(y,{push:"",label:"CheckOut",color:"primary",icon:"paid",onClick:X}),o(y,{push:"",label:"-"}),o(y,{push:"",label:"Re-Print",color:"primary",icon:"print",onClick:e[8]||(e[8]=t=>W(!1))})]),_:1})])]),d("div",je,[e[14]||(e[14]=g(" Change:")),d("span",Re," M"+p((v.value-h.value).toFixed(2)),1)])])],2),o(_e,{modelValue:P.value,"onUpdate:modelValue":e[11]||(e[11]=t=>P.value=t),persistent:""},{default:s(()=>[o(Ce,null,{default:s(()=>[o(Pe,null,{default:s(()=>e[15]||(e[15]=[d("div",{class:"text-h6"},"Transaction Successful",-1)])),_:1}),o(Ve,{align:"right",class:"q-gutter-sm q-pa-md"},{default:s(()=>[o(y,{unelevated:"",label:"Close",icon:"cancel",color:"primary",onClick:e[9]||(e[9]=t=>P.value=!1)}),o(y,{unelevated:"",label:"PDF",icon:"picture_as_pdf",color:"primary",onClick:e[10]||(e[10]=t=>W(!1))}),o(y,{unelevated:"",label:"Print",icon:"print",color:"primary",onClick:ve})]),_:1})]),_:1})]),_:1},8,["modelValue"])]),_:1}))}};export{ot as default};
