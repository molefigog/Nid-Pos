import{r as h,m as bt,C as F,D as p,E as s,F as o,G as l,K as k,J as a,L as m,H as V,M as C,N as R,O as M,R as D,S as H,T as j,U as d,V as n,W as c,Q as g,X as y,Y as W,Z as xt,_ as yt,$ as _t,I as wt}from"./index-DNtEUbcv.js";import{Q as P,a as kt,b as L}from"./QTable-BCF-S16z.js";import{Q as G}from"./QMarkupTable-Gm_V2l1d.js";import{u as Vt,a as Ct,Q as K}from"./useCart2-DIXq5s0O.js";import{Q as Pt}from"./QBtnGroup-B5jDfRIf.js";import{Q as Qt}from"./QPage-CDqKoYzM.js";import{Q as St}from"./QPageContainer-DZypONdS.js";import{g as qt,a as N}from"./api-config-iZQr7yQC.js";import{v as It}from"./visibilityStore-CX-ujuI1.js";import{_ as Ut}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./use-quasar-Dzy4kqb9.js";import"./pinia-j9acig4_.js";const Tt={class:"row q-col-gutter-sm"},zt={class:"col",style:{position:"relative"}},$t={key:0,class:"dropdown-panel"},At={class:"text-bold"},Ot={class:"col"},Ft={key:0,class:"dropdown-panel",style:{width:"250px"}},Mt={class:"bg-teal-6 text-white q-pa-xs",style:{"font-weight":"900"}},Dt={class:"text-uppercase"},Lt={class:"col-12 col-md-9",style:{"max-height":"450px","overflow-y":"auto"}},Nt={class:"row q-col-gutter-sm items-start"},Bt={class:"col-sm-2"},Et={style:{"font-size":"24px"}},Rt={class:"col-8"},Ht={class:"row q-col-gutter-sm q-mb-sm"},jt={key:0,class:"text-negative text-caption q-mt-xs"},Wt={class:"row justify-center q-col-gutter-sm q-mt-sm"},Gt={class:"col-sm-2"},Kt={style:{"font-size":"24px"}},Yt={style:{position:"relative","padding-top":"20px",overflow:"visible"}},Jt={class:"bg-white text-black",style:{position:"relative",padding:"20px","max-height":"90vh","overflow-y":"auto"}},Xt={id:"invoice-POS"},Zt={style:{"max-width":"400px",margin:"0 auto"}},te={class:"info"},ee={class:"heading centered"},le={class:"table_data"},oe={colspan:"3"},ae={style:{"text-align":"right","vertical-align":"bottom"}},se={class:"total",style:{"text-align":"right"}},ne={class:"total",style:{"text-align":"right"}},ie={class:"total",style:{"text-align":"right"}},re={key:0},de={class:"total",style:{"text-align":"right"}},ue={key:1},pe={class:"total",style:{"text-align":"right"}},ce={class:"change mt-3",style:{"font-size":"10px"}},me={style:{"text-align":"left"},colspan:"2"},ge={style:{"text-align":"right"}},he={class:"info"},ve={class:"heading centered"},fe={class:"text-center q-mt-md"},be={__name:"PosPage",setup(xe){const{items:Y,total:I,customer:U,errors:v,searchQuotes:J,quotes:B,loading:X,loadQuoteToBasket:Z,searchQuery:T,storeTransaction:tt,searchInput:et,searchInput1:lt,clientInput:ot,QuantityInput:at,printInvoice:st,$q:_,amountPaid:Q,AmountInput:nt,selectedPayments:r,showSuccessDialog1:w}=Vt(),z=qt(),$=Ct(),S=h(""),b=h([]),q=h(!1),u=h(null),A=h(null),E=h(""),O=h(0),f=h(0),it=async(i="")=>{if(i.trim().length<1){b.value=[];return}try{const t=await N.get(`${z}items`,{params:{search:i}});b.value=t.data.products||[]}catch(t){console.error("Product search failed:",t)}},rt=i=>{if(!i||i.trim().length===0){b.value=[];return}it(i)},dt=i=>{if(It.checkStock&&i.stock===0){_.dialog({title:"Error",message:"This product is out of stock.",ok:"OK",persistent:!0});return}$.addToCart(i),S.value="",b.value=[]},ut=async()=>{try{const i=await N.get(`${z}transactions/latest`);u.value=i.data;const t=await N.get(`${z}company`);A.value=t.data;const e=new Date(u.value.created_at),x=e.getHours()%12||12,mt=String(e.getMinutes()).padStart(2,"0"),gt=e.getHours()>=12?"PM":"AM",ht=String(e.getDate()).padStart(2,"0"),vt=e.toLocaleString("en-US",{month:"short"}).toUpperCase(),ft=e.getFullYear();E.value=`${x}:${mt} ${gt} ${ht} ${vt} ${ft}`,f.value=Number(u.value.total),O.value=f.value/1.15,q.value=!0}catch(i){console.error("Error loading invoice:",i)}},pt=()=>{const i=document.getElementById("invoice-POS").innerHTML,t=window.open("","","height=600,width=400");t.document.write(`
    <html>
      <head>
        <title>Invoice</title>
       <style>
       @media print {
  .change {
    font-size: 10px !important;
  }

  * {
    font-size: 12px;
    line-height: 18px;
  }

  body {
    margin: 0.5cm;
    margin-bottom: 1.6cm;
  }

  td,
  th {
    padding: 1px 0;
  }

  #invoice-POS table tr {
    border-bottom: 2px dotted #05070b;
  }

  .invoice_logo {
    text-align: center;
  }

  @page {
    margin: 0;
  }
}

.pos_page {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  min-height: 100vh;
}

#invoice-POS h1,
#invoice-POS h2,
#invoice-POS h3,
#invoice-POS h4,
#invoice-POS h5,
#invoice-POS h6 {
  color: #05070b;
  font-weight: bolder;
}
#pos .pos-detail {
  height: 42vh !important;
}
#pos .pos-detail .table-responsive {
  max-height: 40vh !important;
  height: 40vh !important;
  border-bottom: none !important;
}

#pos .pos-detail .table-responsive tr {
  font-size: 14px;
}

#pos .card-order {
  min-height: 100%;
}

#pos .card-order .main-header {
  position: relative;
}

#pos .grandtotal {
  text-align: center;
  height: 40px;
  background-color: #7ec8ca;
  margin-bottom: 20px;
  font-size: 1.2rem;
  font-weight: 800;
  padding: 5px;
}
#pos .list-grid .list-item .list-thumb img {
  width: 100% !important;
  height: 100px !important;
  max-height: 100px !important;
  object-fit: cover;
}

#pos .list-grid {
  height: 100%;
  min-height: 100%;
  overflow: scroll;
}

#pos .brand-Active {
  border: 2px solid;
}

.centred {
  text-align: center;
  align-content: center;
}

@media (min-width: 1024px) {
  #pos .list-grid {
    height: 100vh;
    min-height: 100vh;
    overflow: scroll;
  }
}

#pos .card.o-hidden {
  width: 19%;
  max-width: 19%;
  min-width: 130px;
}
#pos .input-customer {
  position: relative;
  display: flex;
  flex-wrap: unset;
  align-items: stretch;
  width: 100%;
}

#pos .card.o-hidden:hover {
  cursor: pointer;
  border: 1px solid;
}

* {
  font-size: 14px;
  line-height: 20px;
  font-family: 'Ubuntu', sans-serif;
  text-transform: capitalize;
}

td,
th,
tr,
table {
  border-collapse: collapse;
}
tr {
  border-bottom: 2px dotted #05070b;
}

table {
  width: 100%;
}
tfoot tr th:first-child {
  text-align: left;
}

.total {
  font-weight: bold;
  font-size: 12px;
}

.change {
  font-size: 10px;
  margin-top: 25px;
}
.centered {
  text-align: center;
  align-content: center;
}

#invoice-POS {
  max-width: 400px;
  margin: 0px auto;
}

#top .logo {
  height: 100px;
  width: 100px;
  background-size: 100px 100px;
}

.info {
  margin-bottom: 15px;
}

.info > h2 {
  text-align: center;
  font-size: 1.5rem;
}
.title {
  float: right;
}
.title p {
  text-align: right;
}
table {
  width: 100%;
  border-collapse: collapse;
}
#invoice-POS table tr {
  border-bottom: 2px dotted #05070b;
}

.invoice_logo {
  text-align: center;
}

.invoice_logo img {
  text-align: center;
}

.tabletitle {
  font-size: 0.5em;
  background: #eee;
}
#legalcopy {
  margin-top: 5mm;
}
#legalcopy p {
  text-align: center;
}
#bar {
  text-align: center;
}

.quantity {
  max-width: 95px;
  width: 95px;
}

.quantity input {
  text-align: center;
  border: none;
}

.quantity .form-control:focus {
  color: #374151;
  background-color: unset;
  border-color: #e1d5fd;
  outline: 0;
  box-shadow: unset;
}

.quantity span {
  padding: 8px;
}

       </style>
      </head>
      <body>
        ${i}
      </body>
    </html>
  `),t.document.close(),setTimeout(()=>{t.focus(),t.print(),t.close()},500)};bt(()=>{document.addEventListener("click",i=>{i.target.closest(".col")||(S.value="")})});const ct=[{name:"partNo",label:"Part No.",field:"barcode",align:"left"},{name:"details",label:"Part Details",field:"name",align:"left"},{name:"qty",label:"Qty",field:"qty",align:"left"},{name:"amount",label:"Amount L",field:"price",align:"left"},{name:"total",label:"Total",field:"total",align:"right"},{name:"actions",label:"Actions",field:"id",align:"center"}];return(i,t)=>(p(),F(St,{class:"row justify-center"},{default:s(()=>[o(Qt,{class:"q-pa-md",style:{"max-width":"1200px",width:"100%"}},{default:s(()=>[l("div",{class:k(["absolute-top q-pa-sm q-gutter-sm",a(_).dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{"z-index":"1000"}},[l("div",Tt,[l("div",zt,[o(C,{ref_key:"searchInput",ref:et,class:"col",modelValue:S.value,"onUpdate:modelValue":[t[0]||(t[0]=e=>S.value=e),rt],type:"text",placeholder:"Search product",debounce:"300",filled:"",clearable:"",dense:"",autofocus:""},{append:s(()=>[o(R,{name:""})]),_:1},8,["modelValue"]),b.value.length>0?(p(),m("div",$t,[o(G,{bordered:"",separator:"",class:k(a(_).dark.isActive?"bg-dark text-white":"bg-white text-black")},{default:s(()=>[(p(!0),m(M,null,D(b.value,e=>(p(),F(H,{key:e.id,clickable:"",onClick:x=>dt(e)},{default:s(()=>[o(j,null,{default:s(()=>[o(P,{caption:"",class:"text-bold"},{default:s(()=>[d(n(e.barcode)+" - "+n(e.name),1)]),_:2},1024),o(P,{caption:""},{default:s(()=>[d("M"+n(e.price)+" - In Stock ",1),l("span",At,n(e.stock),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1},8,["class"])])):V("",!0)]),o(C,{ref_key:"AmountInput",ref:nt,filled:"",dense:"",outlined:"",modelValue:a(Q),"onUpdate:modelValue":t[1]||(t[1]=e=>c(Q)?Q.value=e:null),type:"number",label:"Amount Paid",class:"col",error:!!a(v).cash_paid,"error-message":a(v).cash_paid?.[0],style:{width:"200px"}},null,8,["modelValue","error","error-message"]),o(C,{ref_key:"clientInput",ref:ot,filled:"",dense:"",modelValue:a(U),"onUpdate:modelValue":t[2]||(t[2]=e=>c(U)?U.value=e:null),name:"customer",type:"text",class:"col",placeholder:"Client name",error:!!a(v).customer,"error-message":a(v).customer?.[0],style:{width:"250px"},required:""},null,8,["modelValue","error","error-message"]),l("div",Ot,[o(C,{ref_key:"searchInput1",ref:lt,filled:"",dense:"",modelValue:a(T),"onUpdate:modelValue":[t[3]||(t[3]=e=>c(T)?T.value=e:null),a(J)],placeholder:"Search quote",debounce:"300"},{append:s(()=>[o(R,{name:""})]),default:s(()=>[a(B).length>0?(p(),m("div",Ft,[o(G,{bordered:"",separator:"",class:k(a(_).dark.isActive?"bg-dark text-white":"bg-white text-black")},{default:s(()=>[(p(!0),m(M,null,D(a(B),e=>(p(),F(H,{key:e.id,clickable:"",onClick:()=>{a(Z)(e),i.menu=!1}},{default:s(()=>[o(j,null,{default:s(()=>[o(P,null,{default:s(()=>[t[15]||(t[15]=d(" Quote: ")),l("span",Mt,n(e.qoutation_number),1)]),_:2},1024),o(P,{caption:""},{default:s(()=>[d("Total: LSL "+n(e.total),1)]),_:2},1024),o(P,{caption:""},{default:s(()=>[t[16]||(t[16]=d(" Customer: ")),l("span",Dt,n(e.customer),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1},8,["class"])])):V("",!0)]),_:1},8,["modelValue","onUpdate:modelValue"])])]),l("div",Lt,[o(kt,{rows:a(Y),columns:ct,"row-key":"id",flat:"",dense:"",separator:"cell",style:{"max-height":"450px",overflow:"auto"},class:"my-sticky-header-column-table","rows-per-page-options":[18],pagination:{rowsPerPage:18}},{"body-cell-qty":s(e=>[o(L,{props:e},{default:s(()=>[o(C,{ref_key:"QuantityInput",ref:at,type:"number",modelValue:e.row.qty,"onUpdate:modelValue":[x=>e.row.qty=x,x=>a($).updateQty(e.row.id,e.row.qty)],modelModifiers:{number:!0},dense:"",borderless:"",class:"text-small",min:"1",style:{width:"80px"}},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["props"])]),"body-cell-total":s(e=>[o(L,{props:e,class:"text-right"},{default:s(()=>[d(" M"+n((e.row.qty*e.row.price).toFixed(2)),1)]),_:2},1032,["props"])]),"body-cell-actions":s(e=>[o(L,{props:e,class:"text-center"},{default:s(()=>[o(g,{icon:"cancel",dense:"",flat:"",onClick:x=>a($).removeFromCart(e.row.id)},null,8,["onClick"])]),_:2},1032,["props"])]),_:1},8,["rows"])])],2),l("div",{class:k(["absolute-bottom q-pa-sm q-gutter-sm rounded-borders",a(_).dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{height:"auto",padding:"6px"}},[l("div",Nt,[l("div",Bt,[t[17]||(t[17]=d(" Total:")),l("span",Et," M"+n(a(I)),1)]),l("div",Rt,[l("div",{class:k({"q-field--error":!!a(v).payment_methods})},[l("div",Ht,[o(y,{modelValue:a(r),"onUpdate:modelValue":t[4]||(t[4]=e=>c(r)?r.value=e:null),val:"cash",label:"Cash"},null,8,["modelValue"]),o(y,{modelValue:a(r),"onUpdate:modelValue":t[5]||(t[5]=e=>c(r)?r.value=e:null),val:"eft",label:"EFT"},null,8,["modelValue"]),o(y,{modelValue:a(r),"onUpdate:modelValue":t[6]||(t[6]=e=>c(r)?r.value=e:null),val:"speedpoint",label:"Speedpoint"},null,8,["modelValue"]),o(y,{modelValue:a(r),"onUpdate:modelValue":t[7]||(t[7]=e=>c(r)?r.value=e:null),val:"cheque",label:"Cheque"},null,8,["modelValue"]),o(y,{modelValue:a(r),"onUpdate:modelValue":t[8]||(t[8]=e=>c(r)?r.value=e:null),val:"mpesa",label:"M-Pesa"},null,8,["modelValue"]),o(y,{modelValue:a(r),"onUpdate:modelValue":t[9]||(t[9]=e=>c(r)?r.value=e:null),val:"ecocash",label:"EcoCash"},null,8,["modelValue"])]),a(v).payment_methods?(p(),m("div",jt,n(a(v).payment_methods[0]),1)):V("",!0)],2),l("div",Wt,[o(Pt,{push:""},{default:s(()=>[o(g,{push:"",label:"Pay M"+a(I),color:"primary",icon:"paid",loading:a(X),onClick:a(tt)},null,8,["label","loading","onClick"]),o(g,{push:"",label:"-"}),o(g,{push:"",label:"Options ",icon:"more_vert",color:"primary",onClick:t[10]||(t[10]=e=>w.value=!0)},{default:s(()=>[o(K,null,{default:s(()=>t[18]||(t[18]=[d("Recent Quote Printing Options ")])),_:1})]),_:1})]),_:1})])]),l("div",Gt,[t[19]||(t[19]=d(" Change:")),l("span",Kt," M"+n((a(Q)-a(I)).toFixed(2)),1)])])],2),o(W,{modelValue:a(w),"onUpdate:modelValue":t[12]||(t[12]=e=>c(w)?w.value=e:null)},{default:s(()=>[l("div",Yt,[o(g,{dense:"",round:"",unelevated:"",icon:"close",color:"negative",onClick:t[11]||(t[11]=e=>w.value=!1),class:"q-absolute glossy",style:{top:"33px",left:"330px",transform:"translate(50%, -50%)","z-index":"10","box-shadow":"rgba(0, 0, 0, 0.2) 0px 2px 8px"}},{default:s(()=>[o(K,null,{default:s(()=>t[20]||(t[20]=[d("Close")])),_:1})]),_:1}),o(xt,{flat:"",bordered:"",class:"q-pa-md"},{default:s(()=>[o(yt),o(_t,{align:"right",class:"q-gutter-sm"},{default:s(()=>[o(g,{label:"POS-80 print",icon:"receipt_long",color:"primary",onClick:ut}),o(g,{label:"Print or Save PDF",icon:"picture_as_pdf",color:"primary",onClick:a(st)},null,8,["onClick"])]),_:1})]),_:1})])]),_:1},8,["modelValue"]),o(W,{modelValue:q.value,"onUpdate:modelValue":t[14]||(t[14]=e=>q.value=e),size:"sm",scrollable:""},{default:s(()=>[l("div",Jt,[o(g,{flat:"",icon:"close",onClick:t[13]||(t[13]=e=>q.value=!1)}),o(wt,{color:"grey"}),l("div",Xt,[l("div",Zt,[l("div",te,[l("h2",ee,n(A.value.name),1),l("p",null,[l("span",null,[d("VAT No: "+n(A.value.vat),1),t[21]||(t[21]=l("br",null,null,-1))]),l("span",null,[d("Sale#: "+n(u.value.invoice_number),1),t[22]||(t[22]=l("br",null,null,-1))]),l("span",null,[d("Client: "+n(u.value.customer),1),t[23]||(t[23]=l("br",null,null,-1))])])]),l("table",le,[l("tbody",null,[(p(!0),m(M,null,D(u.value.items,e=>(p(),m("tr",{key:e.partNo},[l("td",oe,[l("span",null,n(e.details),1),t[24]||(t[24]=l("br",null,null,-1)),l("span",null,n(e.qty)+" x "+n(e.amount.toFixed(2)),1)]),l("td",ae,n(e.total.toFixed(2)),1)]))),128)),l("tr",null,[t[25]||(t[25]=l("td",{colspan:"3",class:"total"},"Subtotal",-1)),l("td",se,n(O.value.toFixed(2)),1)]),l("tr",null,[t[26]||(t[26]=l("td",{colspan:"3",class:"total"},"VAT (15%)",-1)),l("td",ne,n((f.value-O.value).toFixed(2)),1)]),l("tr",null,[t[27]||(t[27]=l("td",{colspan:"3",class:"total"},"Total",-1)),l("td",ie,n(f.value.toFixed(2)),1)]),u.value.paid<f.value?(p(),m("tr",re,[t[28]||(t[28]=l("td",{colspan:"3",class:"total"},"Paid",-1)),l("td",de,n(u.value.paid.toFixed(2)),1)])):V("",!0),u.value.paid<f.value?(p(),m("tr",ue,[t[29]||(t[29]=l("td",{colspan:"3",class:"total"},"Due",-1)),l("td",pe,n((f.value-u.value.paid).toFixed(2)),1)])):V("",!0)])]),l("table",ce,[t[30]||(t[30]=l("thead",null,[l("tr",{style:{background:"#eee"}},[l("th",{style:{"text-align":"left"},colspan:"2"},"cash-paid:"),l("th",{style:{"text-align":"right"},colspan:"1"},"Change:")])],-1)),l("tbody",null,[l("tr",null,[l("td",me,n(u.value.cash_paid),1),l("td",ge,n(u.value.change),1)])])]),l("div",he,[l("p",ve,[l("span",null,[d("Date: "+n(E.value),1),t[31]||(t[31]=l("br",null,null,-1))])])])])]),l("div",fe,[o(g,{color:"primary",outline:"",icon:"print",onClick:pt},{default:s(()=>t[32]||(t[32]=[d(" Print ")])),_:1})])])]),_:1},8,["modelValue"])]),_:1})]),_:1}))}},Te=Ut(be,[["__scopeId","data-v-1c4eb89e"]]);export{Te as default};
