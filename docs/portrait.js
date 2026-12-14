/* Procedural illustration. Shape is built from analytic curves, with no personal inputs. */
(() => {
 const c=document.querySelector('#portrait'); if(!c)return;
 const g=c.getContext("2d"), slider=document.getElementById('turn');
 function render(){
  const w=c.clientWidth,h=c.clientHeight,r=Math.min(2,devicePixelRatio||1);
  c.width=w*r; c.height=h*r;g.scale(r,r);
  const k=Math.min(w*.49,h*.376), yaw=Number(slider.value)*Math.PI/180,co=Math.cos(yaw),si=Math.sin(yaw);
  const point=(a,b)=>{
   const y=Math.sin(b), x=.747*Math.cos(b)*Math.sin(a)*(1-.21*Math.max(0,y))*(1+.05*Math.cos(6*y));
   const G=(u,v,s,t)=>Math.exp(-(((Math.abs(x)-u)/s)**2+((y-v)/t)**2));
   let z=.88*Math.cos(b)*Math.cos(a);
   z+=Math.max(0,Math.cos(a))*(
    .12*G(.31,-.20,.20,.085)-.104*G(.28,-.057,.177,.10)+.07*G(.27,-.052,.137,.043)
    +.09*G(.39,.12,.18,.19)+.185*G(0,.106,.087,.273)+.217*G(0,.24,.108,.092)
    +.103*G(.105,.27,.071,.05)-.044*G(.074,.30,.024,.018)+.079*G(.13,.436,.236,.20)
    +.080*G(.051,.468,.126,.036)+.084*G(0,.532,.15,.039)-.032*G(.009,.495,.20,.014)
    +.15*G(0,.757,.21,.145))+.038*Math.sin(b*3.5);
   let X=co*x+si*z,Y=y*.99+(z*co-x*si)*.07,Z=co*z-si*x-y*.07;
   return [w*.5+k*(X-.18*si),h*.525+k*Y*1.11,Z,x,y];
  };
  const m=84,n=61, rows=[],faces=[];
  for(let j=0;j<=n;j++){
   let row=[];
   for(let i=0;i<=m;i++)row.push(point(-Math.PI+2*Math.PI*i/m,-Math.PI/2+Math.PI*j/n));
   rows.push(row)
  }
  g.lineWidth=.53;
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){
   const a=rows[j][i],b=rows[j][i+1],d=rows[j+1][i],e=rows[j+1][i+1];
   const dx=b[0]-a[0],dy=b[1]-a[1],dz=(b[2]-a[2])*k,ex=d[0]-a[0],ey=d[1]-a[1],ez=(d[2]-a[2])*k;
   let nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
   if(nz<0)continue;
   const l=Math.hypot(nx,ny,nz)||1;
   const f=Math.max(0,(-.59*nx-.50*ny+.65*nz)/l);
   faces.push([a,b,e,d,f,(a[2]+b[2]+d[2]+e[2])/4]);
  }
  faces.sort((a,b)=>a[5]-b[5]);
  for(const [a,b,e,d,f] of faces){
   g.fillStyle='rgb('+[13+86*f*f,54+131*f,65+99*f].map(Math.round)+')';
   g.strokeStyle='rgba(6,38,46,.9)';
   g.beginPath();g.moveTo(...a.slice(0,2));for(const p of [b,e,d])g.lineTo(...p.slice(0,2));g.closePath();g.fill();g.stroke();
   g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(e[0],e[1]);g.strokeStyle='rgba(6,38,46,.37)';g.stroke();
  }
  document.getElementById('angle').textContent=slider.value+'\u00b0';
 }
 slider.addEventListener('input',render);addEventListener('resize',render);render();
})();
