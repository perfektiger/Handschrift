import{n as e,t}from"./es-CCk8zOX_.js";import{a,o,s}from"./index-Qc_xP7zl.js";var n=e=>String(Math.round(e*100)/100),r=e=>[1,3,5].map(t=>n(parseInt(e.slice(t,t+2),16)/255)).join(` `);async function i(i,c,l){let u=await t.create(),d=c.hoehe;u.setTitle(l),u.setProducer(`Handschrift`),u.setCreator(`Handschrift`);let f=(e,t)=>`${n(t)} w
${function(e,t){let a=[],o=0,s=0;for(let[,r,i]of e.matchAll(/([MLQh])([^MLQh]*)/g)){let e=i.trim().split(/\s+/).map(Number),[c,l]=e;if(r===`M`||r===`L`)a.push(`${n(c)} ${n(t-l)} ${r===`M`?`m`:`l`}`),o=c,s=l;else if(r===`h`)o+=c,a.push(`${n(o)} ${n(t-s)} l`);else{let[,,r,i]=e;a.push(`${n(o+(c-o)*2/3)} ${n(t-s-(l-s)*2/3)} ${n(r+(c-r)*2/3)} ${n(t-i-(l-i)*2/3)} ${n(r)} ${n(t-i)} c`),o=r,s=i}}return a.join(`
`)}(e,d)}
S`,p=c.vorlage,m=null,h=``;if(p?.bytes){let[e,a,o,s]=p.kasten,[n,r,i,c,l,f]=p.matrix;m=(await u.embedPage((await t.load(p.bytes)).getPage(0),{left:e,bottom:a,right:o,top:s},[1,0,0,1,0,0])).ref,h=[n,-r,i,-c,l,d-f].map(e=>String(Math.round(e*1e5)/1e5)).join(` `)}else p&&(m=(await u.embedPng(p.bild)).ref,h=`${n(c.breite)} 0 0 ${n(d)} 0 0`);let g=u.context.register(u.context.flateStream(`q ${r(c.grund)} rg 0 0 ${n(c.breite)} ${n(d)} re f${m?` q ${h} cm /Vorlage Do Q`:``} 1 J 1 j
${c.linien.map(e=>`${r(e.farbe)} RG ${f(e.d,e.b)}`).join(`
`)}
Q`));for(let t of i){let n=u.addPage([c.breite,d]);m&&n.node.setXObject(e.of(`Vorlage`),m),t.marker.length&&n.node.setExtGState(e.of(`Marker`),u.context.obj({Type:`ExtGState`,CA:o})),n.node.addContentStream(g),n.node.addContentStream(u.context.register(u.context.flateStream(`${t.marker.length?`q /Marker gs 0 J 1 j
${t.marker.map(e=>`${r(s[e.farbe])} RG ${f(a(e.strich),e.b)}`).join(`
`)}
Q
`:``}${t.skizzen?.length?`q 1 J 1 j
${t.skizzen.map(e=>`${r(e.farbe)} RG ${e.pfade.map(e=>f(e.d,e.b)).join(`
`)}`).join(`
`)}
Q
`:``}q 1 J 1 j ${r(c.tinte)} RG
${t.pfade.map(e=>(e.zweit?`${r(c.tinte2)} RG `:``)+f(e.d,e.b)).join(`
`)}
Q`)))}return u.save()}export{i as schreibePdf};