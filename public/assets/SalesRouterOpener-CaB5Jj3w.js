import{ap as at,aq as lt,r as V,a as ot,m as nt,o as st,C as rt,D as f,E as n,F as e,Q as h,Z as z,_ as x,G as l,V as u,S as M,T as g,U as Q,L as v,O as A,R as E,$ as P,Y as it,M as y,X as dt,aj as ut,ao as T}from"./index-DNtEUbcv.js";import{Q as ct,a as pt}from"./QMarkupTable-Gm_V2l1d.js";import{Q as mt}from"./QForm-CFWFtttK.js";import{Q as gt}from"./QPage-CDqKoYzM.js";import{Q as ft}from"./QPageContainer-DZypONdS.js";import{C as bt}from"./ClosePopup-C3Z1F23A.js";import{g as ht,a as b}from"./api-config-iZQr7yQC.js";import{u as xt}from"./use-quasar-Dzy4kqb9.js";const vt={class:"text-h6"},yt={class:"q-mt-sm"},$t={style:{"text-align":"left"}},_t={style:{"text-align":"left"}},wt={style:{"text-align":"right"}},kt={style:{"text-align":"right"}},Ct={style:{"text-align":"right"}},Bt={__name:"SalesRouterOpener",setup(Vt){const $=xt(),m=ht(),D=at(),q=lt(),r=V({items:[]}),_=V(!1),R=m.replace(/\/api\/?$/,"/"),N=q.params.id,s=V({invoice_number:"",reason:"",transaction_id:"",amount:0,items_returned:[]}),U=async(o="pdf")=>{try{const a=(await b.get(`${m}transactions/${N}`)).data,w=(await b.get(`${m}company`)).data,c=new Date(a.created_at),k=c.getHours()%12||12,p=String(c.getMinutes()).padStart(2,"0"),O=c.getHours()>=12?"PM":"AM",H=String(c.getDate()).padStart(2,"0"),Y=c.toLocaleString("en-US",{month:"short"}).toUpperCase(),W=c.getFullYear(),Z=`${k}:${p} ${O} ${H} ${Y} ${W}`,C=Number(a.total),B=C/1.15,G=C-B,X=["cash","eft","speedpoint","cheque","mpesa","ecocash"],J={cash:"Cash",eft:"EFT",speedpoint:"Speedpoint",cheque:"Cheque",mpesa:"M-Pesa",ecocash:"EcoCash"},K=a.payment_methods||[],tt=X.map(d=>`<span style="display:inline-block; width: 120px;">${K.includes(d)?"☑":"☐"} ${J[d]}</span>`).join(""),et=L(a,w,Z,B,G,C,tt);if(o==="a4"||o==="pdf"){const d=window.open("","_blank","width=900,height=700");if(!d){$.notify({message:"Popup blocked. Please allow popups for this site.",color:"negative",timeout:3e3});return}d.document.open(),d.document.write(et),d.document.close(),d.onload=()=>{d.focus(),d.print()}}else o==="pos"&&$.notify({message:"POS printing is only supported in Electron version.",color:"warning",timeout:3e3})}catch(t){$.notify({message:`Error: ${t.message}`,color:"negative",timeout:3e3})}};function L(o,t,a,i,w,c,k){return`<!DOCTYPE html><html><head><title>${o.invoice_number}</title>
        <style>
            * {box-sizing: border-box;}
            body {font-family: Arial, sans-serif;font-size: 12px; margin: 6px;position: relative;background: white;}
            body::before {content: "";position: fixed;top: 0;left: 0;width: 100%;height: 100%;
                          background: url('${R+t.logo}') no-repeat center center;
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
                    <div><img src="${R+t.logo}" alt="Logo">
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
                    <span>Tax Invoice #:  <strong>${o.invoice_number}</strong></span>
                    <span>Client:  <strong>${o.customer}</strong></span>
                    <span>Date:  <strong>${a}</strong></span>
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
                        ${o.items.map(p=>`
                        <tr>
                            <td style=" text-align: left;">${p.partNo}</td>
                            <td style=" text-align: left;">${p.details}</td>
                            <td style=" text-align: left;">${p.qty}</td>
                            <td style=" text-align: right;">${p.amount.toFixed(2)}</td>
                            <td style=" text-align: right;">${p.total.toFixed(2)}</td>
                        </tr>
                        `).join("")}
                    </tbody>
                </table>

            </div>
            <div class="footer">
                    <p><strong>Paid By:</strong></p>
                    <p>${k}</p>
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
                       Sub Total:     M${i.toFixed(2)}<br />
                       VAT 15%:     M${w.toFixed(2)}<br />
                       Total Incl. VAT:     M<strong>${c.toFixed(2)}</strong><br />
                       Paid:      <span style="font-size: 13px; font-weight: bold;" >M${o.cash_paid}</span><br/>
                       ${o.change<0?`Balance: M${Math.abs(o.change)}`:o.change>0?`Change: M${o.change}`:""}

                    </div>
                </div>

            </div>
        </body></html>`}const S=async()=>{if(!s.value.reason||!s.value.amount||!s.value.items_returned.length){T.create({message:"Please complete all fields.",color:"success",icon:"error"});return}try{const o={...s.value};await b.post(`${m}refunds`,o),o.reason==="return"&&o.items_returned.forEach(async t=>{const a=r.value.items.find(i=>i.name===t);a&&(await b.put(`${m}products/${a.product_id}/restock`,{quantity:a.quantity}),r.value.items=r.value.items.filter(i=>i.name!==t))}),_.value=!1,T.create({message:"Refund processed.",color:"success",icon:"tick"})}catch(o){console.error(o),T.create({message:"Error processing refund.",color:"success",icon:"error"})}},F=async()=>{const o=await b.get(`${m}transactions/${q.params.id}`);r.value=o.data},j=()=>{D.back()};ot(()=>r.value.items.reduce((o,t)=>o+t.quantity*t.price,0).toFixed(2));let I=null;return nt(()=>{F(),I=setInterval(F,1e4)}),st(()=>{clearInterval(I)}),(o,t)=>(f(),rt(ft,{class:"row justify-center"},{default:n(()=>[e(gt,{class:"q-pa-md",style:{"max-width":"1200px",width:"100%"}},{default:n(()=>[e(h,{flat:"",icon:"arrow_back",label:"Back",class:"q-mb-md",onClick:j}),e(z,{flat:"",bordered:"",class:"q-pa-md"},{default:n(()=>[e(x,null,{default:n(()=>[l("div",vt,"Invoice #"+u(r.value.invoice_number),1),l("div",yt,[e(ct,{bordered:"",separator:""},{default:n(()=>[e(M,null,{default:n(()=>[e(g,null,{default:n(()=>t[7]||(t[7]=[l("strong",null,"Total:",-1)])),_:1}),e(g,null,{default:n(()=>[Q("M"+u(r.value.total),1)]),_:1})]),_:1}),e(M,null,{default:n(()=>[e(g,null,{default:n(()=>t[8]||(t[8]=[l("strong",null,"Cash Paid:",-1)])),_:1}),e(g,null,{default:n(()=>[Q("M"+u(r.value.cash_paid),1)]),_:1})]),_:1}),e(M,null,{default:n(()=>[e(g,null,{default:n(()=>t[9]||(t[9]=[l("strong",null,"Change:",-1)])),_:1}),e(g,null,{default:n(()=>[Q("M"+u(r.value.change),1)]),_:1})]),_:1})]),_:1})])]),_:1}),e(x,null,{default:n(()=>[t[12]||(t[12]=l("div",{class:"text-subtitle1 q-mb-sm"},"Items:",-1)),e(pt,{dense:"",separator:"cell",bordered:"",flat:""},{default:n(()=>[t[11]||(t[11]=l("thead",null,[l("tr",null,[l("th",{style:{"text-align":"left"}},"Name"),l("th",{style:{"text-align":"left"}},"Quantity"),l("th",{style:{"text-align":"right"}},"Price"),l("th",{style:{"text-align":"right"}},"Total")])],-1)),l("tbody",null,[(f(!0),v(A,null,E(r.value.items,(a,i)=>(f(),v("tr",{key:i},[l("td",$t,u(a.details),1),l("td",_t,u(a.qty),1),l("td",wt,"M"+u(a.amount.toFixed(2)),1),l("td",kt,"M"+u(a.total.toFixed(2)),1)]))),128)),l("tr",null,[t[10]||(t[10]=l("td",{colspan:"3",style:{"text-align":"right"}},[l("strong",null,"Total")],-1)),l("td",Ct,[l("strong",null,"M"+u(parseFloat(r.value.total).toFixed(2)),1)])])])]),_:1}),e(P,null,{default:n(()=>[l("p",null,"Time Stamp: "+u(new Date(r.value.created_at).toLocaleString()),1)]),_:1})]),_:1}),e(P,{align:"right"},{default:n(()=>[e(h,{label:"Print",icon:"picture_as_pdf",color:"primary",onClick:t[0]||(t[0]=a=>U("pdf"))})]),_:1})]),_:1}),e(it,{modelValue:_.value,"onUpdate:modelValue":t[6]||(t[6]=a=>_.value=a),persistent:""},{default:n(()=>[e(z,{style:{"min-width":"400px"}},{default:n(()=>[e(x,null,{default:n(()=>t[13]||(t[13]=[l("div",{class:"text-h6"},"Process Refund",-1)])),_:1}),e(x,null,{default:n(()=>[e(mt,{onSubmit:S},{default:n(()=>[e(y,{modelValue:s.value.invoice_number,"onUpdate:modelValue":t[1]||(t[1]=a=>s.value.invoice_number=a),label:"Invoice Number",readonly:!0},null,8,["modelValue"]),e(y,{modelValue:s.value.transaction_id,"onUpdate:modelValue":t[2]||(t[2]=a=>s.value.transaction_id=a),label:"Transaction ID",readonly:!0},null,8,["modelValue"]),e(y,{modelValue:s.value.amount,"onUpdate:modelValue":t[3]||(t[3]=a=>s.value.amount=a),label:"Amount",type:"number",required:""},null,8,["modelValue"]),e(y,{modelValue:s.value.reason,"onUpdate:modelValue":t[4]||(t[4]=a=>s.value.reason=a),label:"Reason for Refund",required:""},null,8,["modelValue"]),l("div",null,[t[14]||(t[14]=l("label",null,"Items Returned:",-1)),(f(!0),v(A,null,E(r.value.items,a=>(f(),v("div",{key:a.product_id},[e(dt,{modelValue:s.value.items_returned,"onUpdate:modelValue":t[5]||(t[5]=i=>s.value.items_returned=i),label:a.name,val:a.name},null,8,["modelValue","label","val"])]))),128))]),e(P,{align:"right"},{default:n(()=>[ut(e(h,{flat:"",label:"Cancel",color:"primary"},null,512),[[bt]]),e(h,{label:"Confirm Refund",color:"negative",onClick:S})]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["modelValue"])]),_:1})]),_:1}))}};export{Bt as default};
