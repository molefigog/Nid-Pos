import{r as c,a as ke,m as $e,o as Qe,w as Ce,v as qe,aR as Se,ag as M,C as I,D as f,E as p,G as m,F as i,K as le,L as z,H as ne,M as B,W as O,J as a,O as Ve,R as Ie,S as Pe,T as Ae,U as T,V as P,Q as $,Y as De,Z as Le,_ as Fe,$ as Te,aK as Ee,am as Ne}from"./index-DNtEUbcv.js";import{Q as Y,a as Re,b as Ue,d as se}from"./QTable-BCF-S16z.js";import{Q as Me}from"./QMarkupTable-Gm_V2l1d.js";import{Q as ze}from"./QPage-CDqKoYzM.js";import{g as Be,a as E}from"./api-config-iZQr7yQC.js";import{u as Oe}from"./use-quasar-Dzy4kqb9.js";import{_ as Ke}from"./_plugin-vue_export-helper-DlAUqK2U.js";function je(){const y=Be(),A=y.replace(/\/api\/?$/,"/"),Q=c(new Date().toISOString().substr(0,10)),D=c([]),d=c([]),w=c(""),L=c({}),_=c(null),N=c(null),C=c({}),b=Oe(),h=c(""),k=c(""),K=c(0),j=c(!1),g=c([]),F=c(null),R=c(null),v=c(null),H=[{name:"details",label:"Part Details",align:"left"},{name:"qty",label:"Qty",align:"left"},{name:"amount",label:"Amount L",align:"left"},{name:"total",label:"Total",align:"left"},{name:"actions",label:"Actions",align:"left"}],U=ke(()=>d.value.reduce((e,o)=>e+(o.total||0),0)),J=async(e="")=>{try{const o=await E.get(`${y}items`,{params:{search:e}});D.value=o.data.products||[]}catch(o){console.error("Product search failed:",o)}},x=e=>{e.total=(e.qty||0)*(e.amount||0)},l=(e,o,s)=>{!e||typeof e!="object"||(o.selectedProduct=e,o.partNo=e.barcode,o.details=e.name,o.amountManuallySet||(o.amount=parseFloat(e.price||0)),o.qty=o.qty||1,x(o),M(()=>{L[`qty-${s}`]?.focus?.()}))},t=(e="",o="",s=0,S=0)=>{const r=qe({partNo:e,details:o,qty:s,amount:S,total:s*S,amountManuallySet:S>0});return Se(()=>{r.total=(r.qty||0)*(r.amount||0)}),r},n=()=>{const e=d.value.length;d.value.push(t()),M(()=>{q(e)})},q=e=>{const o=L.value[`details-${e}`];o?o.focus():console.warn("Unable to find part input for row",e)},re=()=>{M(()=>{v.value?.focus()})},ie=()=>{M(()=>{R.value?.focus()})},G=e=>{if(e.key==="Enter"){e.preventDefault(),ee();return}if(e.ctrlKey&&e.key==="ArrowDown"){if(d.value.length-1<0)return;e.preventDefault(),n()}if(e.ctrlKey&&e.key==="'"&&(e.preventDefault(),re()),e.ctrlKey&&e.key==="/"&&(e.preventDefault(),ie()),e.key==="Delete"){e.preventDefault(),X();return}};async function de(){const e=w.value.trim();if(!e){g.value=[];return}try{const{data:o}=await E.get(`${y}qoutes/search`,{params:{search:e}});g.value=o||[]}catch(o){console.error("Quote search failed:",o),g.value=[]}}const Z=e=>{console.log("Loading quote:",e),_.value=e.id,h.value=e.customer||"",k.value=e.qoutation_number||"",Q.value=e.date||new Date().toISOString().slice(0,10),d.value=[],e.items&&Array.isArray(e.items)&&(d.value=e.items.map(o=>t(o.partNo,o.details,o.qty,o.amount))),te(),w.value="",g.value=[],b.notify({message:`Loaded quote #${e.qoutation_number}`,color:"green",icon:"check"})},X=()=>{d.value=[],h.value="",k.value=""};function ce(e){const o=g.value.find(s=>s.id===e);o&&Z(o)}const ee=async()=>{C.value={};try{const e=d.value.filter(r=>r.details||r.qty||r.price);if(e.length===0){b.dialog({title:"Empty Quote",message:"There are no valid items to include in the quote!",ok:"OK",persistent:!0});return}const o={items:e,total:U.value,customer:h.value},s=_.value?`${y}qoutes/${_.value}`:`${y}qoutes_save`,S=_.value?"put":"post";await E[S](s,o),d.value=[],K.value=0,_.value=null,N.value=null}catch(e){e.response&&e.response.status===422?C.value=e.response.data.errors||{}:(console.error("Failed to store quote:",e.message||e.response?.data||e),b.dialog({title:"Error",message:"Failed to save quote. Please try again.",ok:"OK",persistent:!0}))}};function te(){d.value.forEach(x)}$e(()=>{window.addEventListener("keydown",G);const e=localStorage.getItem("carts");if(e)try{const o=JSON.parse(e);k.value=o.qoutation_number||"",h.value=o.customer||"",o.items&&Array.isArray(o.items)&&(d.value=o.items.map(s=>t(s.partNo,s.details,s.qty,s.amount)),te())}catch(o){console.error("Failed to parse saved cart:",o)}d.value.length===0&&n()});const ue=async(e=!1)=>{try{const s=(await E.get(`${y}qoute`)).data,r=(await E.get(`${y}company`)).data,V=new Date(s.created_at),me=V.getHours()%12||12,pe=String(V.getMinutes()).padStart(2,"0"),ge=V.getHours()>=12?"PM":"AM",fe=String(V.getDate()).padStart(2,"0"),be=V.toLocaleString("en-US",{month:"short"}).toUpperCase(),he=V.getFullYear(),ye=`${me}:${pe} ${ge} ${fe} ${be} ${he}`,W=Number(s.total),oe=W/1.15,ve=W-oe,ae=`<!DOCTYPE html><html><head><title>Quotation</title>
        <style>
            * {box-sizing: border-box;}
            body {font-family: Arial, sans-serif;font-size: 12px; margin: 6px;position: relative;background: white;}
            body::before {content: "";position: fixed;top: 0;left: 0;width: 100%;height: 100%;
                          background: url('__LOGO_BASE64_PLACEHOLDER__') no-repeat center center;
                          background-size: 80%; opacity: 0.08;z-index: 0;}
            .content { position: relative;z-index: 1; }
            .header {display: flex;justify-content: space-between;margin-bottom: 20px;
              background: url("data:image/svg+xml,%3Csvg viewBox='0 0 500 80' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,40 C150,100 350,0 500,40 L500,00 L0,0 Z' fill='%23ededed' stroke='none'/%3E%3C/svg%3E");
              background-repeat: no-repeat no-repeat;
              background-position: center center;
              background-size: cover;
            }
            .header img { max-height: 100px;}
            h4, h6 { margin: 4px 0;}
            table.main-table {width: 100%;border-collapse: collapse; font-size: 12px;margin-top: 20px;}
            .main-table th, .main-table td {padding: 2px;}
            .main-table th { background: #e7e7e7; color: black;}
            .main-table td { border-top: 1px solid #dddddd; }
            .main-table th,
            .main-table td {border-left: none; border-right: none;}
            .main-table tr td:first-child,
            .main-table tr th:first-child {border-left: 1px solid #adadad;}
            .main-table tr td:last-child,
            .main-table tr th:last-child {border-right: 1px solid #adadad;}
            .main-table tr:last-child td {border-bottom: none;}
            .totals-table {width: 38%; float: right; border-collapse: collapse; font-size: 13px;}
            .totals-table td {padding: 2px; border-left: none; border-right: none; text-align: right;}
            .totals-table tr:last-child td {font-weight: bold;}
            .footer {position: fixed;bottom: 6px;left: 6px;right: 6px;font-size: 12px;}
            .footer hr {margin: 6px 0;border: none;border-top: 1px solid #adadad;}
            .footer-content {display: flex; justify-content: space-between; gap: 40px;}
        </style></head><body>
            <div class="content">
                <div class="header">
                    <div><img src="${A+r.logo}" alt="Logo">
                    </div>
                    <div style="text-align: right;">
                        <strong><span style="font-size: 20px;">${r.name}</span></strong><br />
                        ${r.address}<br / VAT: ${r.vat_number}<br />
                        Contact: ${r.contact}<br />
                        Contact: ${r.tel}<br />
                        Email: ${r.email}
                    </div>
                </div>
                <p style="display: flex; gap: 20px; align-items: center;font-size: 16px;">
                    <span>Quote #: ${s.qoutation_number}</span>
                    <span>Client: ${s.customer}</span>
                    <span>Date: ${ye}</span>
                </p>
                <table class="main-table">
                    <thead style="border-bottom: 1px solid #000;">
                        <tr>
                            <th style="width: 20%; text-align: left;">Part No.</th>
                            <th style="width: 40%; text-align: left;">Details</th>
                            <th style="width: 10%; text-align: left;">Qty</th>
                            <th style="width: 15%; text-align: right;">Price (M)</th>
                            <th style="width: 15%; text-align: right;">Total (M)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${s.items.map(u=>`
                        <tr>
                            <td style=" text-align: left;">${u.partNo}</td>
                            <td style=" text-align: left;">${u.details}</td>
                            <td style=" text-align: left;">${u.qty}</td>
                            <td style=" text-align: right;">${u.amount.toFixed(2)}</td>
                            <td style=" text-align: right;">${u.total.toFixed(2)}</td>
                        </tr>
                        `).join("")}
                    </tbody>
                </table>

            </div>
            <div class="footer">
                <hr />
                896696
                <div class="footer-content">
                    <div>
                        Bank: <strong>${r.bank}</strong><br />
                        Branch Name: <strong>${r.branch_name}</strong><br />
                        Branch Code: <strong>${r.branch_code}</strong><br />
                        Account Name: <strong>${r.acc_name}</strong><br />
                        Account Number: <strong>${r.acc}</strong>
                    </div>
                    <div style="text-align: right;">
                       VAT Excl. : M${oe.toFixed(2)}<br />
                       VAT 15% : M${ve.toFixed(2)}<br />
                       Total Incl. VAT: M<strong>${W.toFixed(2)}</strong><br />
                       <br/>
                       Paid: M_________________<br/>

                    </div>
                </div>

            </div>
        </body></html>`,xe=!!window.electron;if(e||!xe){const u=window.open("","_blank");u.document.write(ae),u.document.close(),u.focus(),u.onload=()=>{u.print(),u.close()}}else window.electron.send("generate-pdf",{htmlContent:ae,filename:`quotation-${s.qoutation_number}.pdf`}),window.electron.receive("pdf-generated",({success:u,path:we,error:_e})=>{u?b.notify({message:`PDF saved to:
${we}`,timeout:2e3}):b.notify({message:`Failed to save PDF:
${_e}`,timeout:2e3})})}catch(o){console.error(o),b.notify({message:"Failed to generate quotation.",timeout:2e3})}};return Qe(()=>{window.removeEventListener("keydown",G)}),Ce([k,h,d],([e,o,s])=>{localStorage.setItem("carts",JSON.stringify({qoutation_number:e,customer:o,items:s}))},{deep:!0}),{date:Q,searchResults:D,items:d,refs:L,columns:H,total:U,customer:h,errors:C,qoutation_number:k,fetchProducts:J,onProductSelected:l,addRow:n,storeQuote:ee,searchQuotes:de,selectedQuote:F,quotes:g,loadQuoteToBasket:Z,onQuoteSelected:ce,searchQuery:w,resetCart:X,showSuccessDialog:j,printQuote:ue,searchInput:R,clientInput:v}}const He={class:"row q-col-gutter-sm"},Je={key:0,class:"q-mt-md col-12 scroll-area"},We={class:"bg-teal-6 text-white q-pa-xs",style:{"font-weight":"900"}},Ye={class:"text-uppercase"},Ge={key:1,class:"col-12 text-grey text-center q-mt-md"},Ze={class:"col-grow overflow-auto"},Xe={key:4},et={class:"row q-col-gutter-sm justify-center"},tt={class:"col-sm-2"},ot={class:"text-weight-bold"},at={class:"row q-gutter-xs"},lt={class:"col-sm-2"},nt={style:{"font-size":"30px"}},st={__name:"QuotationsPage",setup(y){const{customer:A,qoutation_number:Q,errors:D,searchResults:d,items:w,refs:L,columns:_,total:N,fetchProducts:C,onProductSelected:b,addRow:h,storeQuote:k,searchQuotes:K,loadQuoteToBasket:j,searchQuery:g,quotes:F,resetCart:R,showSuccessDialog:v,printQuote:H,searchInput:U,clientInput:J}=je();return(x,l)=>(f(),I(ze,{class:"column no-wrap text-small",onKeyup:Ee(Ne(a(h),["ctrl"]),["enter"]),style:{"min-height":"640px"}},{default:p(()=>[m("div",{class:le(["q-pa-sm q-gutter-sm",x.$q.dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{position:"sticky",top:"0","z-index":"1000"}},[m("div",He,[i(B,{filled:"",dense:"",modelValue:a(Q),"onUpdate:modelValue":l[0]||(l[0]=t=>O(Q)?Q.value=t:null),label:"Quotation",type:"text",class:"col",readonly:""},null,8,["modelValue"]),i(B,{ref_key:"clientInput",ref:J,filled:"",dense:"",modelValue:a(A),"onUpdate:modelValue":l[1]||(l[1]=t=>O(A)?A.value=t:null),name:"customer",type:"text",class:"col",placeholder:"Enter customer name",error:!!a(D).customer,"error-message":a(D).customer?.[0],style:{width:"250px"}},null,8,["modelValue","error","error-message"]),i(B,{ref_key:"searchInput",ref:U,filled:"",dense:"",modelValue:a(g),"onUpdate:modelValue":[l[2]||(l[2]=t=>O(g)?g.value=t:null),a(K)],label:"Search quote",class:"col",debounce:"300"},null,8,["modelValue","onUpdate:modelValue"]),a(F).length&&!x.isLoading?(f(),z("div",Je,[i(Me,{bordered:"",separator:""},{default:p(()=>[(f(!0),z(Ve,null,Ie(a(F),t=>(f(),I(Pe,{key:t.id,clickable:"",onClick:n=>a(j)(t)},{default:p(()=>[i(Ae,null,{default:p(()=>[i(Y,null,{default:p(()=>[l[9]||(l[9]=T(" Quote: ")),m("span",We,P(t.qoutation_number),1)]),_:2},1024),i(Y,{caption:""},{default:p(()=>[T("Total: LSL "+P(t.total),1)]),_:2},1024),i(Y,{caption:""},{default:p(()=>[l[10]||(l[10]=T(" Customer: ")),m("span",Ye,P(t.customer),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["onClick"]))),128))]),_:1})])):ne("",!0),!a(F).length&&!x.isLoading&&a(g)?(f(),z("div",Ge,l[11]||(l[11]=[m("em",null,"No results found",-1)]))):ne("",!0)])],2),m("div",Ze,[i(Re,{title:"Part Details",rows:a(w),columns:a(_),"row-key":"partNo",flat:"",dense:"",separator:"cell",class:"q-mx-md text-small","rows-per-page-options":[18],pagination:{rowsPerPage:18}},{"body-cell":p(t=>[i(Ue,{props:t},{default:p(()=>[t.col.name==="actions"&&a(w).length>1?(f(),I($,{key:0,size:"sm",color:"negative",icon:"delete",flat:"",dense:"",onClick:n=>a(w).splice(t.rowIndex,1)},null,8,["onClick"])):t.col.name==="partNo"?(f(),I(se,{key:1,modelValue:t.row.selectedProduct,"onUpdate:modelValue":[n=>t.row.selectedProduct=n,n=>a(b)(n,t.row)],options:a(d),"option-label":"barcode","option-value":"barcode","use-input":"","fill-input":"","hide-selected":"","input-debounce":"300",dense:"",borderless:"",class:"text-small",onFilter:l[3]||(l[3]=(n,q)=>{a(C)(n),q(()=>{})})},null,8,["modelValue","onUpdate:modelValue","options"])):t.col.name==="details"?(f(),I(se,{key:2,modelValue:t.row.details,"onUpdate:modelValue":[n=>t.row.details=n,n=>a(b)(n,t.row)],ref:n=>a(L)[`details-${t.rowIndex}`]=n,"use-input":"","fill-input":"","hide-selected":"","input-debounce":"300",dense:"",borderless:"",class:"text-small",options:a(d),"option-label":"name","option-value":"name",placeholder:"Type at least 2 characters",onFilter:l[4]||(l[4]=(n,q)=>{n.length>=2?(a(C)(n),q(()=>{})):(a(d).value=[],q(()=>{}))})},null,8,["modelValue","onUpdate:modelValue","options"])):["qty","amount"].includes(t.col.name)?(f(),I(B,{key:3,modelValue:t.row[t.col.name],"onUpdate:modelValue":n=>t.row[t.col.name]=n,modelModifiers:{number:!0},dense:"",borderless:"",class:"text-small",type:"number",onInput:()=>{x.updateRowTotal(t.row),t.col.name==="amount"&&(t.row.amountManuallySet=!0)}},null,8,["modelValue","onUpdate:modelValue","onInput"])):(f(),z("div",Xe,P(t.row[t.col.name]?.toFixed?t.row[t.col.name].toFixed(2):t.row[t.col.name]),1))]),_:2},1032,["props"])]),_:1},8,["rows","columns"])]),m("div",{class:le(["floating-bottom q-pa-sm q-gutter-sm rounded-borders",x.$q.dark.isActive?"bg-dark text-white":"bg-white text-black"]),style:{height:"auto",padding:"6px"}},[m("div",et,[m("div",tt,[l[12]||(l[12]=T(" Total: LSL ")),m("span",ot,P(a(N).toFixed(2)),1)]),m("div",at,[i($,{label:"Save Quote",icon:"save",color:"primary",onClick:a(k)},null,8,["onClick"]),i($,{label:"Print Recent Quote",icon:"receipt",color:"primary",onClick:l[5]||(l[5]=t=>v.value=!0)}),i($,{label:"Reset Cart",icon:"delete",color:"primary",onClick:a(R)},null,8,["onClick"]),i($,{round:"",color:"primary",icon:"add",onClick:a(h)},null,8,["onClick"])]),m("div",lt,[l[13]||(l[13]=T(" Total: LSL ")),m("span",nt,P(a(N).toFixed(2)),1)])])],2),i(De,{modelValue:a(v),"onUpdate:modelValue":l[8]||(l[8]=t=>O(v)?v.value=t:null),persistent:""},{default:p(()=>[i(Le,null,{default:p(()=>[i(Fe),i(Te,{align:"right",class:"q-gutter-sm q-pa-md"},{default:p(()=>[i($,{unelevated:"",label:"Close",icon:"cancel",color:"primary",onClick:l[6]||(l[6]=t=>v.value=!1)}),i($,{unelevated:"",label:"print",icon:"picture_as_pdf",color:"primary",onClick:l[7]||(l[7]=t=>a(H)(!1))})]),_:1})]),_:1})]),_:1},8,["modelValue"])]),_:1},8,["onKeyup"]))}},gt=Ke(st,[["__scopeId","data-v-fb440a8a"]]);export{gt as default};
