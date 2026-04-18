import{ap as Z,r as x,a as J,m as W,o as tt,C as et,D as c,E as l,F as e,Q as f,Z as P,_ as g,G as a,V as d,S as $,T as p,U as V,L as b,O as R,R as S,$ as T,Y as at,M as y,X as lt,aj as nt}from"./index-DNtEUbcv.js";import{Q as ot,a as rt}from"./QMarkupTable-Gm_V2l1d.js";import{Q as st}from"./QForm-CFWFtttK.js";import{Q as it}from"./QPage-CDqKoYzM.js";import{C as dt}from"./ClosePopup-C3Z1F23A.js";import{g as ut,a as C}from"./api-config-iZQr7yQC.js";import{u as mt}from"./use-quasar-Dzy4kqb9.js";const pt={class:"text-h6"},ct={class:"q-mt-sm"},$t={__name:"CollectionRouterOpener",props:{id:{type:[String,Number],required:!0}},setup(q){const v=ut(),h=mt(),A=v.replace(/\/api\/?$/,"/"),D=Z(),u=x({items:[]}),_=x(!1),M=q,o=x({invoice_number:"",reason:"",transaction_id:"",amount:0,items_returned:[]}),Q=async()=>{const s=await C.get(`${v}collections/${M.id}`);u.value=s.data},U=()=>{D.back()},B=async()=>{try{const t=(await C.get(`${v}collections/${M.id}`)).data,r=(await C.get(`${v}company`)).data,k=t.total,w=(k/1.15).toFixed(2),N=(k-w).toFixed(2),m=new Date(t.created_at),L=m.getHours()%12||12,j=String(m.getMinutes()).padStart(2,"0"),z=m.getHours()>=12?"PM":"AM",O=String(m.getDate()).padStart(2,"0"),H=m.toLocaleString("en-US",{month:"short"}).toUpperCase(),Y=m.getFullYear(),G=`${L}:${j} ${z} ${O} ${H} ${Y}`,K=`
      <html><head><style>
        body { font-family: Arial, sans-serif; padding: 10px; font-size: 11px; }
        h4, h6 { margin: 5px 0; font-size: 13px; }
        table { border-collapse: collapse; width: 100%; margin-top: 10px; font-size: 10px; }
        th, td { padding: 4px 6px; text-align: left; }
        th { background-color: #f2f2f2; border-bottom: 1px solid #000; }
        tr:last-child td { border-top: 1px solid #000; }
        img { max-height: 60px; }
        .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .footer { position: fixed; bottom: 10px; left: 10px; right: 10px; }
        hr { margin: 10px 0; }
      </style></head><body>
        <div class="header-row">
          <div><img src="${A+r.logo}" alt="Logo" /></div>
          <div style="text-align:right;">
            <div><strong>${r.name}</strong></div>
            <div>${r.address}</div>
            <div>VAT: ${r.vat_number}</div>
            <div>Contact: ${r.contact}</div>
            <div>Email: ${r.email}</div>
          </div>
        </div>

        <h6 style="text-align:center;">Tax Invoice</h6>
        <h4>Invoice #: ${t.invoice_number}</h4>

        <table><thead><tr>
          <th>Product</th><th>Price (M)</th><th>Qty</th><th>Total (M)</th>
        </tr></thead><tbody>
          ${t.items.map(i=>`
            <tr>
              <td>${i.name}</td>
              <td>${i.price}</td>
              <td>${i.quantity}</td>
              <td>${(i.price*i.quantity).toFixed(2)}</td>
            </tr>
          `).join("")}
        </tbody></table>

        <div class="footer">
          <hr />
          <p><strong>Subtotal (Excl. VAT):</strong> M${w}</p>
          <p><strong>VAT (15%):</strong> M${N}</p>
          <p><strong>Total (Incl. VAT):</strong> M${t.total}</p>
          <p><strong>Cash Paid:</strong> M${t.cash_paid}
             <span style="float:right;">${G}</span>
          </p>
          <p><strong>Change:</strong> M${t.change}</p>
        </div>
      </body></html>`;window.electron.send("generate-pdf",{htmlContent:K,filename:`Invoice-${t.invoice_number}.pdf`}),window.electron.receive("pdf-generated",({success:i,path:X,error:F})=>{i?h.notify({title:i?"Success":"Error",message:i?`PDF saved to:
${X}`:`Failed to save PDF:
${F}`,timeout:2e3}):h.notify({title:"Error",message:`Failed to save PDF:
${F}`,timeout:2e3})})}catch(s){console.error(s),h.dialog({title:"Error",message:"Failed to generate invoice PDF.",ok:"OK",persistent:!0})}},E=J(()=>u.value.items.reduce((s,t)=>s+t.quantity*t.price,0).toFixed(2));let I=null;return W(()=>{Q(),I=setInterval(Q,1e4)}),tt(()=>{clearInterval(I)}),(s,t)=>(c(),et(it,{class:"q-pa-md"},{default:l(()=>[e(f,{flat:"",icon:"arrow_back",label:"Back",class:"q-mb-md",onClick:U}),e(P,{flat:"",bordered:"",class:"q-pa-md"},{default:l(()=>[e(g,null,{default:l(()=>[a("div",pt,"Invoice #"+d(u.value.invoice_number),1),a("div",ct,[e(ot,{bordered:"",separator:""},{default:l(()=>[e($,null,{default:l(()=>[e(p,null,{default:l(()=>t[6]||(t[6]=[a("strong",null,"Total:",-1)])),_:1}),e(p,null,{default:l(()=>[V("M"+d(u.value.total),1)]),_:1})]),_:1}),e($,null,{default:l(()=>[e(p,null,{default:l(()=>t[7]||(t[7]=[a("strong",null,"Cash Paid:",-1)])),_:1}),e(p,null,{default:l(()=>[V("M"+d(u.value.cash_paid),1)]),_:1})]),_:1}),e($,null,{default:l(()=>[e(p,null,{default:l(()=>t[8]||(t[8]=[a("strong",null,"Change:",-1)])),_:1}),e(p,null,{default:l(()=>[V("M"+d(u.value.change),1)]),_:1})]),_:1})]),_:1})])]),_:1}),e(g,null,{default:l(()=>[t[11]||(t[11]=a("div",{class:"text-subtitle1 q-mb-sm"},"Items:",-1)),e(rt,{dense:"",bordered:"",flat:""},{default:l(()=>[t[10]||(t[10]=a("thead",null,[a("tr",null,[a("th",null,"Name"),a("th",null,"Quantity"),a("th",null,"Price"),a("th",null,"Total")])],-1)),a("tbody",null,[(c(!0),b(R,null,S(u.value.items,(n,r)=>(c(),b("tr",{key:r},[a("td",null,d(n.name),1),a("td",null,d(n.quantity),1),a("td",null,"M"+d(n.price),1),a("td",null,"M"+d((n.quantity*n.price).toFixed(2)),1)]))),128)),a("tr",null,[t[9]||(t[9]=a("td",{colspan:"3"},[a("strong",null,"Total")],-1)),a("td",null,[a("strong",null,"M"+d(E.value),1)])])])]),_:1})]),_:1}),e(T,{align:"right"},{default:l(()=>[e(f,{color:"primary",label:"Print Invoice",onClick:B})]),_:1})]),_:1}),e(at,{modelValue:_.value,"onUpdate:modelValue":t[5]||(t[5]=n=>_.value=n),persistent:""},{default:l(()=>[e(P,{style:{"min-width":"400px"}},{default:l(()=>[e(g,null,{default:l(()=>t[12]||(t[12]=[a("div",{class:"text-h6"},"Process Refund",-1)])),_:1}),e(g,null,{default:l(()=>[e(st,{onSubmit:s.processRefund},{default:l(()=>[e(y,{modelValue:o.value.invoice_number,"onUpdate:modelValue":t[0]||(t[0]=n=>o.value.invoice_number=n),label:"Invoice Number",readonly:!0},null,8,["modelValue"]),e(y,{modelValue:o.value.transaction_id,"onUpdate:modelValue":t[1]||(t[1]=n=>o.value.transaction_id=n),label:"Transaction ID",readonly:!0},null,8,["modelValue"]),e(y,{modelValue:o.value.amount,"onUpdate:modelValue":t[2]||(t[2]=n=>o.value.amount=n),label:"Amount",type:"number",required:""},null,8,["modelValue"]),e(y,{modelValue:o.value.reason,"onUpdate:modelValue":t[3]||(t[3]=n=>o.value.reason=n),label:"Reason for Refund",required:""},null,8,["modelValue"]),a("div",null,[t[13]||(t[13]=a("label",null,"Items Returned:",-1)),(c(!0),b(R,null,S(u.value.items,n=>(c(),b("div",{key:n.product_id},[e(lt,{modelValue:o.value.items_returned,"onUpdate:modelValue":t[4]||(t[4]=r=>o.value.items_returned=r),label:n.name,val:n.name},null,8,["modelValue","label","val"])]))),128))]),e(T,{align:"right"},{default:l(()=>[nt(e(f,{flat:"",label:"Cancel",color:"primary"},null,512),[[dt]]),e(f,{label:"Confirm Refund",color:"negative",onClick:s.processRefund},null,8,["onClick"])]),_:1})]),_:1},8,["onSubmit"])]),_:1})]),_:1})]),_:1},8,["modelValue"])]),_:1}))}};export{$t as default};
