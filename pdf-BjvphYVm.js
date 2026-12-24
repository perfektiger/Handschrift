import{n,t}from"./es-bga1gEpT.js";var e=n=>String(Math.round(n*100)/100),r=n=>[1,3,5].map(t=>e(parseInt(n.slice(t,t+2),16)/255)).join(` `);async function i(i,a,o){let s=await t.create(),c=a.hoehe;s.setTitle(o),s.setProducer(`Handschrift`),s.setCreator(`Handschrift`);let l=(n,t)=>`${e(t)} w
${function(n,t){let r=[],i=0,a=0;for(let[,o,s]of n.matchAll(/([MLQh])([^MLQh]*)/g)){let n=s.trim().split(/\s+/).map(Number),[c,l]=n;if(o===`M`||o===`L`)r.push(`${e(c)} ${e(t-l)} ${o===`M`?`m`:`l`}`),i=c,a=l;else if(o===`h`)i+=c,r.push(`${e(i)} ${e(t-a)} l`);else{let[,,o,s]=n;r.push(`${e(i+(c-i)*2/3)} ${e(t-a-(l-a)*2/3)} ${e(o+(c-o)*2/3)} ${e(t-s-(l-s)*2/3)} ${e(o)} ${e(t-s)} c`),i=o,a=s}}return r.join(`
`)}(n,c)}
S`,u=a.vorlage,d=null,f=``;if(u?.bytes){let[n,e,r,i]=u.kasten,[a,o,l,p,m,h]=u.matrix;d=(await s.embedPage((await t.load(u.bytes)).getPage(0),{left:n,bottom:e,right:r,top:i},[1,0,0,1,0,0])).ref,f=[a,-o,l,-p,m,c-h].map(n=>String(Math.round(n*1e5)/1e5)).join(` `)}else u&&(d=(await s.embedPng(u.bild)).ref,f=`${e(a.breite)} 0 0 ${e(c)} 0 0`);let p=s.context.register(s.context.flateStream(`q ${r(a.grund)} rg 0 0 ${e(a.breite)} ${e(c)} re f${d?` q ${f} cm /Vorlage Do Q`:``} 1 J 1 j
${a.linien.map(n=>`${r(n.farbe)} RG ${l(n.d,n.b)}`).join(`
`)}
Q`));for(let t of i){let e=s.addPage([a.breite,c]);d&&e.node.setXObject(n.of(`Vorlage`),d),e.node.addContentStream(p),e.node.addContentStream(s.context.register(s.context.flateStream(`q 1 J 1 j ${r(a.tinte)} RG
${t.pfade.map(n=>l(n.d,n.b)).join(`
`)}
Q`)))}return s.save()}export{i as schreibePdf};