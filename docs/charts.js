const get=id=>document.getElementById(id);
const plot=get("plot"), ctx=plot.getContext("2d");
function reset(){
 const w=plot.clientWidth,h=plot.clientHeight,scale=Math.min(3,window.devicePixelRatio||1);
 plot.width=w*scale;plot.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
 return [w,h];
}
function surface(){
 const [w,h]=reset(),amp=get('amplitude')?Number(get('amplitude').value):.22;
 const points=[],k=Math.min(w/3.1,h/1.99);let sum=0,max=0;
 for(let row=0;row<=32;row++){
  const line=[];
  for(let col=0;col<=32;col++){
   const x=col/16-1,y=row/16-1;
   const e=amp*Math.exp(-((x-.375)**2+(y+.25)**2)/.08);
   const z=.28*Math.cos(1.5*x)*Math.cos(2.1*y)+.07*x+e;
   line.push([w*.5+k*(.84*x-.54*y),h*.55+k*(.54*x+.84*y)*.51-k*.92*z,e]);
   sum+=e;max=Math.max(max,e);
  }
  points.push(line);
 }
 for(let j=1;j<=32;j++)for(let i=1;i<=32;i++){
  const q=[points[j-1][i-1],points[j-1][i],points[j][i],points[j][i-1]];
  const f=Math.sqrt(q.reduce((a,b)=>a+b[2],0)/1.6);
  ctx.fillStyle='rgb('+[42+213*f,145+67*f,148-81*f].join(',')+')';
  ctx.beginPath();q.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill();
  ctx.strokeStyle='#10363b';ctx.lineWidth=.72;ctx.stroke();
  ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);ctx.lineTo(q[2][0],q[2][1]);ctx.lineWidth=.3;ctx.stroke();
 }
 if(get('mean')){
  get('mean').textContent=(sum/1089).toFixed(3);
  get('peak').textContent=max.toFixed(3);
  get('amp').textContent=amp.toFixed(2);
 }
 plot.setAttribute("aria-label","Synthetic surface. Mean shift "+(sum/1089).toFixed(3)+", peak "+max.toFixed(3));
}
function solar(){
 const [w,h]=reset(),t=Number(get('slot').value),r=readings[t];
 const all=readings.flatMap(x=>x.slice(1)),min=Math.floor(Math.min(...all))-1,max=Math.ceil(Math.max(...all))+1;
 const X=i=>35+(w-52)*i/95,Y=y=>16+(max-y)*(h-49)/(max-min);
 const slot=s=>Number(s.slice(0,2))*4+Number(s.slice(3))/15;
 ctx.font='12px Segoe UI, sans-serif';ctx.fillStyle='#c6dedc';ctx.strokeStyle='#345359';ctx.lineWidth=1;
 for(let i=0;i<=4;i++){
  const v=Math.round(min+(max-min)*i/4);
  ctx.fillText(v,3,Y(v)+4);ctx.beginPath();ctx.moveTo(32,Y(v));ctx.lineTo(w-12,Y(v));ctx.stroke()
 }
 for(let i of [0,24,48,72,95])ctx.fillText(i===95?'23:45':String(i/4).padStart(2,'0')+':00',X(i)-16,h-9);
 const colors=['','#f7f8eb','#f7b455','#6ae5cc'];
 for(let j of [3,2,1]){
  ctx.strokeStyle=colors[j];ctx.lineWidth=j===1?2.3:1.6;ctx.beginPath();let last=-10;
  for(let v of readings){
   const idx=slot(v[0]);if(idx===last+1)ctx.lineTo(X(idx),Y(v[j]));else ctx.moveTo(X(idx),Y(v[j]));last=idx
  }ctx.stroke();
 }
 const x=X(slot(r[0]));ctx.strokeStyle='#9cacb1';ctx.lineWidth=1;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x,8);ctx.lineTo(x,h-28);ctx.stroke();ctx.setLineDash([]);
 for(let j=1;j<=3;j++){
  ctx.fillStyle=colors[j];ctx.beginPath();ctx.arc(x,Y(r[j]),4,0,2*Math.PI);ctx.fill();
  get('v'+j).textContent=r[j].toFixed(3)
 }
 get('time').textContent=r[0]+' UTC';get('error').textContent='Forecast error at '+r[0]+' (observed minus forecast): '+(r[1]-r[2]).toFixed(3)+' kW.';
}
const draw=get('slot')?solar:surface;
window.addEventListener('resize',draw);
document.querySelectorAll('#slot, #amplitude').forEach(el=>el.oninput=draw);
if(get('reset'))get('reset').onclick=()=>{document.querySelector('#slot, #amplitude').value=get('slot')?0:.22;draw()};
draw();
