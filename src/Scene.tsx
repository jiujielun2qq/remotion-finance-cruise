import React from 'react'
import {Paint,Screen,smooth} from './Lens'

// frame, world x, world y, zoom, roll
const stops=[
 [0,-88,0,1.04,-.01],[41,-42,-9,1.13,.02],[69,136,-371,1.76,-.064],
 [111,132,-389,1.82,-.02],[147,134,404,1.84,.035],[173,133,417,1.89,.055],
 [210,-369,213,1.81,-.09],[240,-359,208,1.86,-.068],[272,4,-22,.88,.01],
 [359,0,-15,.914,0]]
function camera(f:number){
 const j=stops.findIndex(s=>s[0]>=f)
 if(j<1)return j===0?stops[0]:stops[stops.length-1]
 const a=stops[j-1],b=stops[j],q=smooth(f,a[0],b[0])
 return a.map((v,i)=>v+(b[i]-v)*q)
}
const paint:Paint=(c,f)=>{
 c.fillStyle='#042d1e';c.fillRect(0,0,720,1280)
 const [,x,y,z,r]=camera(f)
 for(const [u,v,rad] of [[115,285,609],[716,890,472],[525,170,416]]){
  const g=c.createRadialGradient(u-x*.14,v-y*.1,0,u,v,rad)
  g.addColorStop(0,'#75951452');g.addColorStop(1,'#526a1200')
  c.fillStyle=g;c.fillRect(0,0,720,1280)
 }
 c.translate(360,640);c.rotate(r);c.scale(z,z);c.translate(-x,-y)
 function box(x:number,y:number,w:number,h:number,r:number,color:string){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function text(s:string,x:number,y:number,size=11,bold=false,align:CanvasTextAlign='left',color='#191c13'){
  c.font=(bold?'bold ':'')+size+'px Arial,sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)
 }
 function panel(cx:number,cy:number,w:number,h:number,angle:number,draw:()=>void){
  c.save();c.translate(cx,cy);c.rotate(angle);c.translate(-w/2,-h/2)
  c.shadowColor='#001e1655';c.shadowBlur=28;box(0,0,w,h,12,'#fffefb');c.shadowBlur=0
  draw();c.restore()
 }
 panel(132,-360,348,198,.015,()=>{
  text('Top Income Sources',14,23,11,true);text('This year  ⌄',330,23,9,false,'right','#867f6a')
  ;['Acme Corp','Gamma LLC','Beta Studio'].forEach((s,i)=>{
   const h=51+51*i
   text(s,14,h);text(['+$50,268','+$41,831','+$34,572'][i],334,h,11,false,'right')
   box(14,h+9,320,4,2,'#eeeede');box(14,h+9,[320,260,211][i],4,2,'#8ac315')
   text(['18 payments','26 payments','22 payments'][i],14,h+26,8,false,'left','#666754')
  })
 })
 panel(133,415,323,303,.01,()=>{
  text('Rivera Creative',17,26,13,true);text('INVOICE',305,26,12,true,'right')
  text('INV-2025-001  /  Pending',305,39,7,false,'right','#84754a')
  box(13,55,296,70,5,'#f7f8f5')
  ;[['Bill to','Acme Corp','New York, NY','contact@acme.com'],['From','Alex Rivera','San Francisco, CA','alex@rivera.co']].forEach((rows,i)=>rows.forEach((v,j)=>text(v,25+i*151,73+j*13,8,j===1)))
  ;['Issue date','Due date','2025-06-01','2025-06-30'].forEach((v,i)=>text(v,17+i%2*92,146+15*Math.floor(i/2),8,i<2))
  ;[177,207,234].forEach(h=>box(15,h,290,1,0,'#eee'))
  ;['Description','Qty','Rate','Amount','Brand identity design','1','$3,500','$3,500'].forEach((s,i)=>text(s,[18,171,222,305][i%4],i<4?195:225,8,false,i%4?'right':'left',i<4?'#777':'#111'))
  text('Subtotal       $3,500',304,253,8,false,'right');text('Tax (0%)              $0',304,266,8,false,'right');text('Total        $3,500',304,283,11,true,'right')
 })
 panel(-369,228,320,285,-.011,()=>{
  text('Recent Transactions',16,23,11,true);text('View all  ↗',300,23,9,false,'right','#877f60')
  ;['Gamma LLC','Zoho','Beta Studio','Marketing','Acme Corp'].forEach((v,i)=>{
   const y=59+47*i,credit=i%2===0
   box(15,y-11,19,19,6,credit?'#eaf3df':'#ffedeb')
   text(credit?'↙':'↗',24,y+2,12,true,'center',credit?'#558812':'#d35251')
   text(v,43,y,11,true);text(credit?'Income':'Expense',43,y+12,8,false,'left','#888')
   text(['+$4,246','−$741','+$1,036','−$581','+$4,757'][i],302,y+3,11,false,'right',credit?'#242711':'#b95454')
   box(15,y+24,286,.8,0,'#eee')
  })
 })
 panel(-306,-323,169,205,.1,()=>{
  ;['#7bc525','#4375fa','#f5a237'].forEach((color,i)=>{c.strokeStyle=color;c.lineWidth=12;c.beginPath();c.arc(85,71,49,i*2.094,(i+1)*2.094);c.stroke();box(13,140+i*19,12,7,3,color);text(['Revenue','Marketing','Sales'][i],32,147+i*19,9)})
  text('$13,853',85,75,14,true,'center')
 })
 panel(432,-79,186,146,-.04,()=>{text('Cash flow',14,21,11,true);box(12,37,162,76,7,'#3975fd');text('Monthly report',17,132,9)})
 function title(s:string,x:number,y:number,v:number){
  if(v<=0)return
  c.save();c.globalAlpha=v;c.shadowBlur=18;c.shadowColor='#bbff68cc'
  text(s,x,y+12*(1-v),f>250?49:29,true,'center','#e6ff8c');c.restore()
 }
 title('Track Income',133,-494,smooth(f,50,70)-smooth(f,109,128))
 title('Manage Invoices',133,229,smooth(f,131,149)-smooth(f,172,189))
 title('Organize Transactions',-369,50,smooth(f,191,210)-smooth(f,239,251))
 const v=smooth(f,253,279)
 title('Understand',0,-18,v);title('Business',0,50,v)
 if(f<54){c.save();c.translate(-45,2);c.rotate(.38);c.shadowBlur=26;c.shadowColor='#faff37';box(-31,-8,62,16,8,'#d5eb68');c.restore()}
}
export const Scene=()=> <Screen w={720} h={1280} paint={paint} strength={.085} shade={.09}/>

