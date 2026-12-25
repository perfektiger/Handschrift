import{n as e,t}from"./es-CCk8zOX_.js";import{c,o,s}from"./index-Qc_xP7zl.js";var a=e=>String(Math.round(e*100)/100),r=e=>[1,3,5].map(t=>a(parseInt(e.slice(t,t+2),16)/255)).join(` `);async function i(i,n,l){let u=await t.create(),d=n.hoehe;u.setTitle(l),u.setProducer(`Handschrift`),u.setCreator(`Handschrift`);let f=(e,t)=>`${a(t)} w
${function(e,t){let c=[],o=0,s=0;for(let[,r,i]of e.matchAll(/([MLQh])([^MLQh]*)/g)){let e=i.trim().split(/\s+/).map(Number),[n,l]=e;if(r===`M`||r===`L`)c.push(`${a(n)} ${a(t-l)} ${r===`M`?`m`:`l`}`),o=n,s=l;else if(r===`h`)o+=n,c.push(`${a(o)} ${a(t-s)} l`);else{let[,,r,i]=e;c.push(`${a(o+(n-o)*2/3)} ${a(t-s-(l-s)*2/3)} ${a(r+(n-r)*2/3)} ${a(t-i-(l-i)*2/3)} ${a(r)} ${a(t-i)} c`),o=r,s=i}}return c.join(`
`)}(e,d)}
S`,p=n.vorlage,m=null,h=``;if(p?.bytes){let[e,c,o,s]=p.kasten,[a,r,i,n,l,f]=p.matrix;m=(await u.embedPage((await t.load(p.bytes)).getPage(0),{left:e,bottom:c,right:o,top:s},[1,0,0,1,0,0])).ref,h=[a,-r,i,-n,l,d-f].map(e=>String(Math.round(e*1e5)/1e5)).join(` `)}else p&&(m=(await u.embedPng(p.bild)).ref,h=`${a(n.breite)} 0 0 ${a(d)} 0 0`);let g=u.context.register(u.context.flateStream(`q ${r(n.grund)} rg 0 0 ${a(n.breite)} ${a(d)} re f${m?` q ${h} cm /Vorlage Do Q`:``} 1 J 1 j
${n.linien.map(e=>`${r(e.farbe)} RG ${f(e.d,e.b)}`).join(`
`)}
Q`));for(let t of i){let a=u.addPage([n.breite,d]);m&&a.node.setXObject(e.of(`Vorlage`),m),t.marker.length&&a.node.setExtGState(e.of(`Marker`),u.context.obj({Type:`ExtGState`,CA:s})),a.node.addContentStream(g),a.node.addContentStream(u.context.register(u.context.flateStream(`${t.marker.length?`q /Marker gs 0 J 1 j
${t.marker.map(e=>`${r(c[e.farbe])} RG ${f(o(e.strich),e.b)}`).join(`
`)}
Q
`:``}${t.skizzen?.length?`q 1 J 1 j
${t.skizzen.map(e=>`${r(e.farbe)} RG ${e.pfade.map(e=>f(e.d,e.b)).join(`
`)}`).join(`
`)}
Q
`:``}q 1 J 1 j ${r(n.tinte)} RG
${t.pfade.map(e=>(e.zweit?`${r(n.tinte2)} RG `:``)+f(e.d,e.b)).join(`
`)}
Q`)))}return u.save()}export{i as schreibePdf};