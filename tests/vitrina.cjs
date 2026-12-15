const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const names=["estadoInventario","limiteCarrito","resumenCarrito","normalizarFavoritos","resumenEntregaFenix"];
const functions=names.map(name=>{const start=html.indexOf('function '+name+'(');assert.ok(start>=0,name);const end=['limiteCarrito','normalizarFavoritos'].includes(name)?html.indexOf('\n',start):html.indexOf('\n}',start)+2;return html.slice(start,end);}).join('\n');
const f=new Function(functions+'\nreturn { '+names.join(',')+' };')();
const tests=[
['Stock agotado',()=>assert.equal(f.limiteCarrito({stock:0}),0)],
['Stock disponible',()=>assert.equal(f.limiteCarrito({stock:5}),5)],
['Bajo pedido',()=>assert.equal(f.limiteCarrito({stock:null}),99)],
['Límite máximo',()=>assert.equal(f.limiteCarrito({stock:200}),99)],
['Agotado explícito',()=>assert.equal(f.limiteCarrito({stock:5,disponibilidad:'agotado'}),0)],
['Favoritos únicos',()=>assert.deepEqual(f.normalizarFavoritos(['A','A',null,'B','']),['A','B'])],
['Favoritos inválidos',()=>assert.deepEqual(f.normalizarFavoritos(null),[])],
['Subtotal catálogo vigente',()=>assert.equal(f.resumenCarrito([{id:'A',quantity:3,price:1}],[{id:'A',precio:60500}]).subtotal,181500)],
['Referencia ausente',()=>assert.equal(f.resumenCarrito([{id:'X',quantity:1}],[]).subtotal,0)],
['Recogida',()=>assert.deepEqual(f.resumenEntregaFenix(10000,{modalidad:'recogida'}),{subtotal:10000,envio:0,total:10000,pendienteConfirmacion:true})],
['Domicilio sin precio inventado',()=>assert.equal(f.resumenEntregaFenix(10000,{modalidad:'local'}).total,null)],
['Envío nacional pendiente',()=>assert.equal(f.resumenEntregaFenix(10000,{modalidad:'nacional'}).envio,null)],
['Checkout deshabilitado',()=>assert.match(html,/const FENIX_CHECKOUT_HABILITADO\s*=\s*false\s*;/)]
];
for(const [name,test] of tests){test();console.log('OK '+name)}
console.log(tests.length+' pruebas superadas');
