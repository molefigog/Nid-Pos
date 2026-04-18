import{c as Bt,aL as mt,aM as jt,s as Rt,aN as Vt,g as Ut,r as a,a as Q,aC as Wt,a8 as Kt,aO as Yt,aP as Jt,aQ as Zt,w as ht,o as ft,a1 as St,a4 as Tt,k as Gt,h as kt,a9 as Xt,b as te,a5 as ee,m as oe,ag as Ct}from"./index-DNtEUbcv.js";import{v as ae,f as _t,u as ne,p as qt,g as se,h as re,i as le,j as At,s as ie,c as Mt}from"./QTable-BCF-S16z.js";import{g as ce,a as P}from"./api-config-iZQr7yQC.js";import{u as de}from"./use-quasar-Dzy4kqb9.js";import{d as ue}from"./pinia-j9acig4_.js";const ye=Bt({name:"QTooltip",inheritAttrs:!1,props:{...ne,...Vt,...mt,maxHeight:{type:String,default:null},maxWidth:{type:String,default:null},transitionShow:{...mt.transitionShow,default:"jump-down"},transitionHide:{...mt.transitionHide,default:"jump-up"},anchor:{type:String,default:"bottom middle",validator:_t},self:{type:String,default:"top middle",validator:_t},offset:{type:Array,default:()=>[14,14],validator:ae},scrollTarget:Rt,delay:{type:Number,default:0},hideDelay:{type:Number,default:0},persistent:Boolean},emits:[...jt],setup(o,{slots:S,emit:n,attrs:k}){let T,x;const M=Ut(),{proxy:{$q:l}}=M,g=a(null),C=a(!1),d=Q(()=>qt(o.anchor,l.lang.rtl)),s=Q(()=>qt(o.self,l.lang.rtl)),p=Q(()=>o.persistent!==!0),{registerTick:D,removeTick:j}=Wt(),{registerTimeout:z}=Kt(),{transitionProps:dt,transitionStyle:tt}=Yt(o),{localScrollTarget:et,changeScrollEvent:ut,unconfigureScrollTarget:I}=se(o,it),{anchorEl:$,canShow:ot,anchorEvents:E}=re({showing:C,configureAnchorEl:gt}),{show:at,hide:F}=Jt({showing:C,canShow:ot,handleShow:st,handleHide:U,hideOnRouteChange:p,processOnMount:!0});Object.assign(E,{delayShow:rt,delayHide:lt});const{showPortal:R,hidePortal:V,renderPortal:nt}=Zt(M,g,pt,"tooltip");if(l.platform.is.mobile===!0){const u={anchorEl:$,innerRef:g,onClickOutside(_){return F(_),_.target.classList.contains("q-dialog__backdrop")&&ee(_),!0}},O=Q(()=>o.modelValue===null&&o.persistent!==!0&&C.value===!0);ht(O,_=>{(_===!0?le:At)(u)}),ft(()=>{At(u)})}function st(u){R(),D(()=>{x=new MutationObserver(()=>N()),x.observe(g.value,{attributes:!1,childList:!0,characterData:!0,subtree:!0}),N(),it()}),T===void 0&&(T=ht(()=>l.screen.width+"|"+l.screen.height+"|"+o.self+"|"+o.anchor+"|"+l.lang.rtl,N)),z(()=>{R(!0),n("show",u)},o.transitionDuration)}function U(u){j(),V(),W(),z(()=>{V(!0),n("hide",u)},o.transitionDuration)}function W(){x!==void 0&&(x.disconnect(),x=void 0),T!==void 0&&(T(),T=void 0),I(),St(E,"tooltipTemp")}function N(){ie({targetEl:g.value,offset:o.offset,anchorEl:$.value,anchorOrigin:d.value,selfOrigin:s.value,maxHeight:o.maxHeight,maxWidth:o.maxWidth})}function rt(u){if(l.platform.is.mobile===!0){Mt(),document.body.classList.add("non-selectable");const O=$.value,_=["touchmove","touchcancel","touchend","click"].map(v=>[O,v,"delayHide","passiveCapture"]);Tt(E,"tooltipTemp",_)}z(()=>{at(u)},o.delay)}function lt(u){l.platform.is.mobile===!0&&(St(E,"tooltipTemp"),Mt(),setTimeout(()=>{document.body.classList.remove("non-selectable")},10)),z(()=>{F(u)},o.hideDelay)}function gt(){if(o.noParentEvent===!0||$.value===null)return;const u=l.platform.is.mobile===!0?[[$.value,"touchstart","delayShow","passive"]]:[[$.value,"mouseenter","delayShow","passive"],[$.value,"mouseleave","delayHide","passive"]];Tt(E,"anchor",u)}function it(){if($.value!==null||o.scrollTarget!==void 0){et.value=Gt($.value,o.scrollTarget);const u=o.noParentEvent===!0?N:F;ut(et.value,u)}}function ct(){return C.value===!0?kt("div",{...k,ref:g,class:["q-tooltip q-tooltip--style q-position-engine no-pointer-events",k.class],style:[k.style,tt.value],role:"tooltip"},te(S.default)):null}function pt(){return kt(Xt,dt.value,ct)}return ft(W),Object.assign(M.proxy,{updatePosition:N}),nt}}),ge=ue("cart",()=>{const o=a([]),S=a(""),n=a(""),k=a(""),T=a([]),x=d=>{const s=o.value.find(p=>p.id===d.id);s?s.qty+=1:o.value.push({...d,qty:1})},M=(d,s)=>{const p=o.value.find(D=>D.id===d);p&&(p.qty=s)},l=d=>{console.log("Removing productId:",d),console.log("Before remove:",o.value),o.value=o.value.filter(s=>s.id!==d),console.log("After remove:",o.value)},g=()=>{o.value=[],S.value="",n.value="",k.value=""},C=Q(()=>o.value.reduce((d,s)=>d+s.qty*s.price,0));return{items:o,quotation_number:S,customer:n,amountPaid:k,selectedPayments:T,addToCart:x,updateQty:M,removeFromCart:l,clearCart:g,totalAmount:C}});function xe(){const o=ce(),S=o.replace(/\/api\/?$/,"/"),n=ge(),k=a(new Date().toISOString().substr(0,10)),T=a([]),x=a(""),M=a({}),l=a(!1),g=a(null),C=a(null),d=a({}),s=de(),p=a(""),D=a(""),j=a(0),z=a(!1),dt=a(!1),tt=a(!1),et=a(!1),ut=a(!1),I=a([]),$=a(null),ot=a(null),E=a(null),at=a(null),F=a(null),R=a(null),V=a(null),nt=a(null),st=a(null),U=a(""),W=a(null),N=a([]),rt=a(""),lt=a(""),gt=a({barcode:"",name:"",price:"",qty:1}),it=[{name:"partNo",label:"Part No.",align:"left"},{name:"details",label:"Part Details",align:"left"},{name:"qty",label:"Qty",align:"left"},{name:"amount",label:"Amount L",align:"left"},{name:"total",label:"Total",align:"left"},{name:"actions",label:"Actions",align:"left"}],ct=Q(()=>n.items),pt=Q(()=>n.totalAmount),u=async(e="")=>{try{const t=await P.get(`${o}items`,{params:{search:e}});T.value=t.data.products||[]}catch(t){console.error("Product search failed:",t)}},O=e=>{e.total=(e.qty||0)*(e.amount||0)},_=(e,t,i)=>{!e||typeof e!="object"||(t.selectedProduct=e,t.partNo=e.barcode,t.details=e.name,t.amountManuallySet||(t.amount=parseFloat(e.price||0)),t.qty=t.qty||1,O(t),Ct(()=>{M[`qty-${i}`]?.focus?.()}))},v=e=>{Ct(()=>{e.value?.focus()})},bt=e=>{const t=e.key.toLowerCase();if(t==="enter"){e.preventDefault(),xt();return}if(e.ctrlKey)switch(e.preventDefault(),t){case"a":return v(F);case"s":return v(R);case"d":return v(V);case"f":return v(nt);case";":return v(at);case"w":return v(ot);case"'":return v(E);case"/":return v(W);case"q":return v(st)}t==="delete"&&(e.preventDefault(),yt())};async function It(){const e=x.value.trim();if(!e){I.value=[];return}try{const{data:t}=await P.get(`${o}qoutes/search`,{params:{search:e}});I.value=t||[]}catch(t){console.error("Quote search failed:",t),I.value=[]}}const vt=e=>{console.log("Loading quote:",e),g.value=e.id,p.value=e.customer||"",D.value=e.qoutation_number||"",k.value=e.date||new Date().toISOString().slice(0,10),n.items=e.items.map(t=>({id:t.selectedProduct?.id||t.partNo,barcode:t.partNo,name:t.details,price:parseFloat(t.amount),qty:t.qty})),Dt(),x.value="",I.value=[],s.notify({type:"my-notif",icon:"check",message:`Quote number #${e.qoutation_number}`,caption:"loaded into Cart",color:"primary"})},yt=()=>{p.value="",D.value="",n.clearCart(),l.value=!1};function Et(e){const t=I.value.find(i=>i.id===e);t&&vt(t)}const xt=async()=>{d.value={},l.value=!0;try{const e={customer:p.value,total:n.totalAmount,items:n.items.map(r=>({partNo:r.barcode||r.partNo,details:r.name||r.details,qty:r.qty,amount:parseFloat(r.price),total:parseFloat(r.qty*r.price),amountManuallySet:!1,selectedProduct:{...r}}))};console.log("Payload being sent:",e),console.log("Cart items:",n.value);const t=g.value?`${o}qoutes/${g.value}`:`${o}qoutes_save`,i=g.value?"put":"post";await P[i](t,e),z.value=!0,dt.value=!0,n.items=[],j.value=0,p.value="",g.value=null,C.value=null,l.value=!1}catch(e){e.response&&e.response.status===422?(d.value=e.response.data.errors||{},l.value=!1):(console.error("Failed to store quote:",e.message||e.response?.data||e),console.error("Validation errors:",e.response.data.errors),s.dialog({title:"Error",message:"Failed to save quote. Please try again.",ok:"OK",persistent:!0}))}},Nt=async()=>{if(d.value={},n.amountPaid<j.value){s.dialog({title:"Insufficient Payment",message:"Insufficient amount paid!",ok:"OK",persistent:!0});return}l.value=!0;try{const e={customer:p.value,total:n.totalAmount,change:U.value-n.totalAmount,cash_paid:U.value,payment_methods:N.value,quote_id:g.value||null,items:n.items.map(t=>({partNo:t.barcode||t.partNo,details:t.name||t.details,qty:t.qty,amount:parseFloat(t.price),total:parseFloat(t.qty*t.price),amountManuallySet:!1,selectedProduct:{...t}}))};console.log("Payload being sent:",e),console.log("Cart items:",n.items),await P.post(`${o}transactions`,e),tt.value=!0,n.items=[],j.value=0,p.value="",g.value=null,C.value=null,l.value=!1}catch(e){e.response&&e.response.status===422?(d.value=e.response.data.errors||{},l.value=!1):(console.error("Failed to store transaction:",e),s.dialog({title:"Error",message:"Transaction failed. Please try again.",ok:"OK",persistent:!0}))}};function Dt(){ct.value.forEach(O)}function zt(){localStorage.setItem("cartz",JSON.stringify({quotation_number:n.quotation_number,customer:n.customer,items:n.items}))}const Qt=async()=>{try{const t=(await P.get(`${o}qoute`)).data;rt.value=t.qoutation_number,lt.value=t.time}catch(e){console.error("Failed to fetch quote:",e)}};oe(()=>{window.addEventListener("keydown",bt);const e=localStorage.getItem("cartz");if(e)try{const t=JSON.parse(e);n.quotation_number=t.quotation_number||"",n.customer=t.customer||"",n.items=t.items||[]}catch(t){console.error("Error restoring cart:",t)}Qt()});const Ft=async()=>{try{const[e,t]=await Promise.all([P.get(`${o}transactions/latest`),P.get(`${o}company`)]),i=e.data,r=t.data,c=new Date(i.created_at),m=c.getHours()%12||12,h=String(c.getMinutes()).padStart(2,"0"),w=c.getHours()>=12?"PM":"AM",K=String(c.getDate()).padStart(2,"0"),Y=c.toLocaleString("en-US",{month:"short"}).toUpperCase(),J=c.getFullYear(),Z=`${m}:${h} ${w} ${K} ${Y} ${J}`,q=Number(i.total),A=q/1.15,L=q-A,G=["cash","eft","speedpoint","cheque","mpesa","ecocash"],y={cash:"Cash",eft:"EFT",speedpoint:"Speedpoint",cheque:"Cheque",mpesa:"M-Pesa",ecocash:"EcoCash"},f=i.payment_methods||[],H=G.map(B=>`<span style="display:inline-block; width: 120px;">${f.includes(B)?"☑":"☐"} ${y[B]}</span>`).join(""),b=window.open("","_blank","width=900,height=700");if(!b){s.notify({message:"Popup blocked. Please allow popups.",color:"warning"});return}const X=Ht(i,r,Z,A,L,q,H);b.document.open(),b.document.write(X),b.document.close(),setTimeout(()=>{b.focus(),b.print();let B=0;const wt=20,Pt=setInterval(()=>{B++;try{b.closed?clearInterval(Pt):b.close()}catch{}B>=wt&&clearInterval(Pt)},500)},500)}catch(e){s.notify({message:`Error: ${e.message}`,color:"negative",timeout:3e3})}},Ot=async()=>{try{const[e,t]=await Promise.all([P.get(`${o}qoute`),P.get(`${o}company`)]),i=e.data,r=t.data,c=new Date(i.created_at),m=c.getHours()%12||12,h=String(c.getMinutes()).padStart(2,"0"),w=c.getHours()>=12?"PM":"AM",K=String(c.getDate()).padStart(2,"0"),Y=c.toLocaleString("en-US",{month:"short"}).toUpperCase(),J=c.getFullYear(),Z=`${m}:${h} ${w} ${K} ${Y} ${J}`,q=Number(i.total),A=q/1.15,L=q-A,G=$t(i,r,Z,A,L,q),y=window.open("","_blank","width=900,height=700");if(!y){s.notify({message:"Popup blocked. Please allow popups.",color:"warning"});return}y.document.open(),y.document.write(G),y.document.close(),setTimeout(()=>{y.focus(),y.print();let f=0;const H=20,b=setInterval(()=>{f++;try{y.closed?clearInterval(b):y.close()}catch{}f>=H&&clearInterval(b)},500)},500)}catch(e){s.notify({message:`Error: ${e.message}`,color:"negative",timeout:3e3})}},Lt=async e=>{try{const[t,i]=await Promise.all([P.get(`${o}qoute/${e}`),P.get(`${o}company`)]),r=t.data,c=i.data,m=new Date(r.created_at),h=m.getHours()%12||12,w=String(m.getMinutes()).padStart(2,"0"),K=m.getHours()>=12?"PM":"AM",Y=String(m.getDate()).padStart(2,"0"),J=m.toLocaleString("en-US",{month:"short"}).toUpperCase(),Z=m.getFullYear(),q=`${h}:${w} ${K} ${Y} ${J} ${Z}`,A=Number(r.total),L=A/1.15,G=A-L,y=$t(r,c,q,L,G,A),f=window.open("","_blank","width=900,height=700");if(!f){s.notify({message:"Popup blocked. Please allow popups.",color:"warning"});return}f.document.open(),f.document.write(y),f.document.close(),setTimeout(()=>{f.focus(),f.print();let H=0;const b=20,X=setInterval(()=>{H++;try{f.closed?clearInterval(X):f.close()}catch{}H>=b&&clearInterval(X)},500)},500)}catch(t){s.notify({message:`Error: ${t.message}`,color:"negative",timeout:3e3})}};function Ht(e,t,i,r,c,m,h){return`<!DOCTYPE html><html><head><title>${e.invoice_number}</title>
        <style>
            * {box-sizing: border-box;}
            body {font-family: Arial, sans-serif;font-size: 12px; margin: 6px;position: relative;background: white;}
            body::before {content: "";position: fixed;top: 0;left: 0;width: 100%;height: 100%;
                          background: url('${S+t.logo}') no-repeat center center;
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
                    <div><img src="${S+t.logo}" alt="Logo">
                    </div>
                    <div style="text-align: right;">
                        <strong><span style="font-size: 20px;">${t.name}</span></strong><br />
                        ${t.address}<br/>
                        Contact: ${t.contact}<br/>
                        Tel: ${t.tel}<br />
                        Email: ${t.email}<br />
                        VAT Number: ${t.vat}<br/>
                    </div>
                </div>
                <p style="display: flex; gap: 20px; align-items: center;font-size: 12px;">
                    <span>Tax Invoice #:  <strong>${e.invoice_number}</strong></span>
                    <span>Client:  <strong>${e.customer}</strong></span>
                    <span>Date:  <strong>${i}</strong></span>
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
                        ${e.items.map(w=>`
                        <tr>
                            <td style=" text-align: left;">${w.partNo}</td>
                            <td style=" text-align: left;">${w.details}</td>
                            <td style=" text-align: left;">${w.qty}</td>
                            <td style=" text-align: right;">${w.amount.toFixed(2)}</td>
                            <td style=" text-align: right;">${w.total.toFixed(2)}</td>
                        </tr>
                        `).join("")}
                    </tbody>
                </table>

            </div>
            <div class="footer">
                    <p><strong>Paid By:</strong></p>
                    <p>${h}</p>
                <hr />

                <div class="footer-content">
                    <div>
                        Bank: <strong>${t.bank}</strong><br />
                        Account Name: <span  style="font-size: 10px; font-weight: bold;">${t.acc_name}</span><br />
                        Account Number: <strong>${t.acc}</strong><br />
                        Branch Name: <strong>${t.branch_name}</strong><br />
                        Branch Code: <strong>${t.branch_code}</strong><br />


                    </div>
                    <div style="text-align: right;">
                       Sub Total:     M${r.toFixed(2)}<br />
                       VAT 15%:     M${c.toFixed(2)}<br />
                       Total Incl. VAT:     M<strong>${m.toFixed(2)}</strong><br />
                       Paid:      <span style="font-size: 13px; font-weight: bold;" >M${e.cash_paid}</span><br/>
                       ${e.change<0?`Balance: M${Math.abs(e.change)}`:e.change>0?`Change: M${e.change}`:""}

                    </div>
                </div>

            </div>
        </body></html>`}function $t(e,t,i,r,c,m){return`<!DOCTYPE html><html><head><title>${e.qoutation_number}</title>
        <style>
            * {box-sizing: border-box;}
            body {font-family: Arial, sans-serif;font-size: 12px; margin: 6px;position: relative;background: white;}
            body::before {content: "";position: fixed;top: 0;left: 0;width: 100%;height: 100%;
                          background: url('${S+t.logo}') no-repeat center center;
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
      <div>
        <img src="${S+t.logo}" alt="Logo" />
      </div>
      <div style="text-align: right;">
        <strong><span style="font-size: 20px;">${t.name}</span></strong><br />
        ${t.address}<br />
        Contact: ${t.contact}<br />
        Tel: ${t.tel}<br />
        Email: ${t.email}<br />
        VAT Number: ${t.vat}<br />
      </div>
    </div>

    <p style="display: flex; gap: 20px; align-items: center; font-size: 12px;">
      <span>Quote #: <strong>${e.qoutation_number}</strong></span>
      <span>Client: <strong>${e.customer}</strong></span>
      <span>Date: <strong>${i}</strong></span>
    </p>

    <table class="main-table" style="margin-top: 20px; width: 100%; border-collapse: collapse;">
      <thead>
        <tr>
          <th style="width: 20%; text-align: left;">Part No.</th>
          <th style="width: 40%; text-align: left;">Details</th>
          <th style="width: 10%; text-align: left;">Qty</th>
          <th style="width: 15%; text-align: right;">Price (M)</th>
          <th style="width: 15%; text-align: right;">Total (M)</th>
        </tr>
      </thead>
      <tbody>
        ${e.items.map(h=>`
          <tr>
            <td style="text-align: left;">${h.partNo}</td>
            <td style="text-align: left;">${h.details}</td>
            <td style="text-align: left;">${h.qty}</td>
            <td style="text-align: right;">${h.amount.toFixed(2)}</td>
            <td style="text-align: right;">${h.total.toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  </div>

  <div class="footer" style="margin-top: 20px;">
    <hr />
    <div class="footer-content" style="display: flex; justify-content: space-between; gap: 40px;">
      <div>
        Bank: <strong>${t.bank}</strong><br />
        Branch Name: <strong>${t.branch_name}</strong><br />
        Branch Code: <strong>${t.branch_code}</strong><br />
        Account Name: <strong>${t.acc_name}</strong><br />
        Account Number: <strong>${t.acc}</strong>
      </div>
      <div style="text-align: right;">
        Sub Total: M${r.toFixed(2)}<br />
        VAT 15%: M${c.toFixed(2)}<br />
        Total Incl. VAT: M<strong>${m.toFixed(2)}</strong><br /><br />
        Paid: M_________________
      </div>
    </div>
  </div>
</body>
</html>`}return ft(()=>{window.removeEventListener("keydown",bt)}),ht(()=>[n.quotation_number,n.customer,n.items,n.amountPaid],zt,{deep:!0}),{date:k,searchResults:T,items:ct,refs:M,columns:it,total:pt,customer:p,errors:d,$q:s,qoutation_number:D,fetchProducts:u,onProductSelected:_,storeQuote:xt,searchQuotes:It,selectedQuote:$,quotes:I,loadQuoteToBasket:vt,onQuoteSelected:Et,searchQuery:x,storeTransaction:Nt,resetCart:yt,loading:l,showSuccessDialog:z,showSuccessDialog1:tt,showPrintButton1:et,printQuote:Ot,searchInput:ot,searchInput1:E,clientInput:at,CodeInput:F,DescInput:R,PriceInput:V,QtyInput:nt,QuantityInput:st,printInvoice:Ft,amountPaid:U,AmountInput:W,selectedPayments:N,quotationNumber:rt,time:lt,itemToCart:ut,customItem:gt,baseImageUrl:S,printQuote3:Lt}}export{ye as Q,ge as a,xe as u};
