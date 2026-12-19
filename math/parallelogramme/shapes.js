// Dessin des quadrilatères (SVG) : codage des côtés, angles droits, flèches de parallélisme, diagonales.
// Utilisation : <svg data-shape="parallelogram"></svg> puis drawShapes().
const SHAPES = {
  parallelogram: {pts:[[70,30],[230,30],[190,150],[30,150]], ticks:[1,2,1,2], par:[1,2,1,2], angles:true, diagHalf:true},
  rectangle:     {pts:[[40,30],[220,30],[220,150],[40,150]], ticks:[1,2,1,2], par:[1,2,1,2], right:true, diagHalf:true, diagEq:true},
  rhombus:       {pts:[[130,28],[215,95],[130,162],[45,95]], ticks:[1,1,1,1], par:[1,2,1,2], angles:true, diagHalf:true, perp:true},
  square:        {pts:[[60,25],[200,25],[200,165],[60,165]], ticks:[1,1,1,1], par:[1,2,1,2], right:true, diagHalf:true, diagEq:true, perp:true}
};
const LBL = ["أ","ب","ج","د"];
const C = {line:"#1f4e79", fill:"#e9f3ff", diag:"#7c5cff", tick:"#ff6b6b", par:"#2ec4a6", a1:"#ff9f1c", a2:"#3a86ff"};

function sub(a,b){return [a[0]-b[0],a[1]-b[1]]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function mul(a,k){return [a[0]*k,a[1]*k]}
function len(a){return Math.hypot(a[0],a[1])}
function unit(a){const l=len(a)||1;return [a[0]/l,a[1]/l]}
function mid(a,b){return mul(add(a,b),.5)}

// petits traits de codage au milieu d'un segment
function ticksPath(p,q,n,size=7,gap=5){
  const m=mid(p,q),u=unit(sub(q,p)),v=[-u[1],u[0]];let d="";
  for(let i=0;i<n;i++){const o=add(m,mul(u,(i-(n-1)/2)*gap));const a=add(o,mul(v,size)),b=add(o,mul(v,-size));d+=`M${a}L${b}`;}
  return d;
}
// chevrons de parallélisme
function parPath(p,q,n,size=6){
  const m=mid(p,q),u=unit(sub(q,p)),v=[-u[1],u[0]];let d="";
  for(let i=0;i<n;i++){const o=add(add(m,mul(u,-16)),mul(u,i*6-(n-1)*3));const t=add(o,mul(u,size));d+=`M${add(o,mul(v,size))}L${t}L${add(o,mul(v,-size))}`;}
  return d;
}
function rightAngle(p,a,b,s=12){
  const u=unit(sub(a,p)),v=unit(sub(b,p));const p1=add(p,mul(u,s)),p2=add(add(p,mul(u,s)),mul(v,s)),p3=add(p,mul(v,s));
  return `M${p1}L${p2}L${p3}`;
}
function angleArc(p,a,b,r=18){
  const u=unit(sub(a,p)),v=unit(sub(b,p));const s=add(p,mul(u,r)),e=add(p,mul(v,r));
  const cross=u[0]*v[1]-u[1]*v[0];
  return `M${p}L${s}A${r} ${r} 0 0 ${cross>0?1:0} ${e}Z`;
}

function shapeSVG(key,opt={}){
  const S=Object.assign({},SHAPES[key],opt), P=S.pts;
  const m=mid(P[0],P[2]);let g="";
  g+=`<polygon points="${P.join(" ")}" fill="${C.fill}" stroke="none"/>`;
  if(S.angles&&!S.right) P.forEach((p,i)=>{g+=`<path d="${angleArc(p,P[(i+1)%4],P[(i+3)%4])}" fill="${i%2?C.a2:C.a1}" opacity=".45"/>`;});
  if(S.diag!==false){
    g+=`<path d="M${P[0]}L${P[2]}M${P[1]}L${P[3]}" stroke="${C.diag}" stroke-width="2" stroke-dasharray="6 5"/>`;
    if(S.diagHalf){
      const k=S.diagEq?[1,1]:[1,2];
      [[0,2],[1,3]].forEach(([i,j],t)=>{g+=`<path d="${ticksPath(P[i],m,k[t]*(S.diagEq?1:1),5,4)}${ticksPath(m,P[j],k[t],5,4)}" stroke="${C.diag}" stroke-width="2"/>`;});
    }
    if(S.perp) g+=`<path d="${rightAngle(m,P[1],P[2],10)}" fill="none" stroke="${C.diag}" stroke-width="2"/>`;
    g+=`<circle cx="${m[0]}" cy="${m[1]}" r="3.5" fill="${C.diag}"/><text x="${m[0]}" y="${m[1]-9}" font-size="15" font-weight="700" fill="${C.diag}" text-anchor="middle">م</text>`;
  }
  g+=`<polygon points="${P.join(" ")}" fill="none" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>`;
  if(S.right) P.forEach((p,i)=>{g+=`<path d="${rightAngle(p,P[(i+1)%4],P[(i+3)%4])}" fill="none" stroke="${C.tick}" stroke-width="2"/>`;});
  if(S.ticks) P.forEach((p,i)=>{g+=`<path d="${ticksPath(p,P[(i+1)%4],S.ticks[i])}" stroke="${C.tick}" stroke-width="2.5"/>`;});
  if(S.par&&S.showPar) P.forEach((p,i)=>{g+=`<path d="${parPath(p,P[(i+1)%4],S.par[i])}" fill="none" stroke="${C.par}" stroke-width="2.5"/>`;});
  P.forEach((p,i)=>{const o=add(p,mul(unit(sub(p,m)),16));g+=`<text x="${o[0]}" y="${o[1]+6}" font-size="18" font-weight="800" fill="${C.line}" text-anchor="middle">${LBL[i]}</text>`;});
  return g;
}
function drawShapes(root=document){
  root.querySelectorAll("svg[data-shape]").forEach(svg=>{
    svg.setAttribute("viewBox","0 0 260 190");
    const opt={};
    if(svg.dataset.nodiag!==undefined) opt.diag=false;
    if(svg.dataset.par!==undefined) opt.showPar=true;
    svg.innerHTML=shapeSVG(svg.dataset.shape,opt);
  });
}
document.addEventListener("DOMContentLoaded",()=>drawShapes());
