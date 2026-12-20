// Editable vector schematics for the two Research themes. Run from the project root with Node.
import {writeFileSync} from 'node:fs';
const PI=Math.PI, {sin,cos}=Math;
const round=x=>+x.toFixed(2);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pt=a=>a.map(round).join(',');
const path=(d,colour,w=1,other='')=>'<path d="'+d+'" stroke="'+colour+'" stroke-width="'+w+'" '+other+'/>';
const solid=(d,fill,edge='none',w=1,op=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+w+'" opacity="'+op+'"/>';
const trace=(points)=>'M'+points.map(pt).join('L');
const dot=(x,y,r,col,op=1)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+round(r)+'" fill="'+col+'" opacity="'+round(op)+'"/>';
const grad=(name,cs,dir='x')=>'<linearGradient id="'+name+'" '+(dir==='x'?'':'x1="0" y1="0" x2="0" y2="1"')+'>'+cs.map((c,i)=>'<stop offset="'+round(i/(cs.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const ink='#092338', mist='#a1c8da', sea='#69e9eb', pale='#d9f7f9',gold='#ffbc63';
const steel=['#182f46','#6791a6','#b0cdd9','#42667f','#223c55','#14283a','#41657d'];
const copper=['#8e3d26','#ec853e','#ffbf6c','#ff9552','#ba5428','#702d20'];
let seed=408;
const rn=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
function save(name,title,desc,content){
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 500" width="1040" height="500" fill="none" stroke-linejoin="round" stroke-linecap="round" role="img" aria-labelledby="title desc">
<title id="title">${title}</title><desc id="desc">${desc}</desc>
<defs>
<radialGradient id="blue" r="72%"><stop stop-color="#0e3048"/><stop offset="1" stop-color="#041426"/></radialGradient>
<radialGradient id="flare"><stop stop-color="#ff693a" stop-opacity=".19"/><stop offset="1" stop-color="#ff743a" stop-opacity="0"/></radialGradient>
<pattern id="section" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" stroke="#9fc2d4" stroke-width="1.5"/></pattern>
${grad('steel',steel,'y')}${grad('metal',steel)}${grad('copper',copper,'y')}
${grad('burn',['#56ebef','#ffdd80','#ff9839','#ff6b27','#ffac42'])}
${grad('bright',['#aeffff','#fff3ac','#ffd172','#ffa653','#ffdf8b'])}
<radialGradient id="film"><stop stop-color="#9cffff" stop-opacity=".92"/><stop offset=".4" stop-color="#28d7eb" stop-opacity=".63"/><stop offset="1" stop-color="#189bc6" stop-opacity="0"/></radialGradient>
${grad('flow',['#dbffff','#47f6f3','#15b4d1','#78f7ff'],'y')}
<radialGradient id="cool" gradientUnits="userSpaceOnUse" cx="193" cy="-65" r="94">
<stop stop-color="#aefbff"/><stop offset=".28" stop-color="#41b6bf"/><stop offset=".54" stop-color="#458799" stop-opacity=".78"/><stop offset=".85" stop-color="#65978c" stop-opacity=".22"/><stop offset="1" stop-color="#649580" stop-opacity="0"/>
</radialGradient>
<linearGradient id="flame-depth"><stop stop-color="#5bdbea"/><stop offset=".35" stop-color="#e7ae56"/><stop offset=".72" stop-color="#fa7436"/><stop offset="1" stop-color="#e78543" stop-opacity="0"/></linearGradient>

${grad('air',['#337289','#78eff9','#559bc8'])}
${grad('jet',['#e7ffff','#68f9f7','#0bb2d8'])}
</defs>
<rect width="1040" height="500" fill="url(#blue)"/>
${content}
</svg>`;
writeFileSync('assets/img/'+name+'.svg',svg.replaceAll('><','>\n<'));
}
const callout=(x,y,label,points,align='start')=>`<g><path d="${trace(points)}" stroke="#abcadd" stroke-width="1.6"/>${dot(...points.at(-1),4,pale)}<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="24" letter-spacing=".45" text-anchor="${align}" fill="#d5edf8">${label}</text></g>`;
// Turbulent flame brush. The contours and triangular cells are illustrative.
const fade=(alpha)=>'opacity="'+round(alpha)+'"';
const glow=(x,y,rx,ry,id)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="url(#'+id+')"/>';
function flows(){
let out=glow(525,234,342,213,'flare');
const layers=[[811,5],[874,6],[937,4],[996,3]].map(([x,n])=>Array.from({length:n},(_,j)=>[x,250+(j-(n-1)/2)*37]));
// A local patch of unstructured mesh narrows to five model inputs.
const net=layers[0];
let local=711;
function rand(){local=local*16807%2147483647;return local/2147483647;}
const rows=Array.from({length:9},(_,j)=>Array.from({length:9},(_,i)=>{
 const u=i/8,v=(j-4)/4;
 return [545+u*238+(j%2?12:0)+(rand()-.5)*20,250+v*(137-57*u)+19*sin(6*u+v)*(1-u)+(rand()-.5)*16];
}));
for(let j=0;j<rows.length;j++){
 for(let i=0;i<rows[j].length;i++){
  const a=rows[j][i],alpha=(.055+.38*i/8)*(1-.11*Math.abs(j-4));
  let edges=[];
  if(i<8)edges.push(rows[j][i+1]);
  if(j<8){edges.push(rows[j+1][i]);if(j%2 ? i<8 : i>0)edges.push(rows[j+1][i+(j%2?1:-1)]);}
  if(i===8)edges.push(net[Math.floor(j/2)]);
  for(const b of edges)out+=path(trace([a,b]),'#e8c896',1.35,fade(alpha));
  if(i>2)out+=dot(...a,1.7,'#ffe3a2',alpha*1.4);
 }
}
// Axial section of the injector and the air passages, mirrored around the centre line.
let half='';
for(let i=0;i<9;i++){
 let y=160+i*6;
 half+=path('M0 '+y+'H120 C185 '+y+' 204 '+(y+29)+' 279 '+(y+33)+'S399 '+(y-27)+' 455 '+(y-12),'url(#air)',1.8,'opacity=".59"');
}
for(const d of ['M-4 108H119L241 150H287V182H229L125 151H-4Z','M-5 216H157L221 231H265L275 242H197L158 235H-5Z']){
 half+=solid(d,'#294961',mist,2.6)+solid(d,'url(#section)','#aed1df',1.3,.62);
}
half+=solid('M-4 91H124L244 135H312V150H241L119 108H-4Z','url(#steel)',mist,1.5);
half+=solid('M72 83H102V113H72Z M252 127H280V151H252Z','url(#metal)',mist,1.5);
half+=solid('M287 150H312L316 175L287 182Z','url(#steel)',mist,2);
half+=solid('M-2 204H146L224 222H259L265 231H221L157 216H-2Z','url(#steel)',mist,1.7);
half+=solid('M94 152L118 152L160 205H131Z','url(#metal)',mist,1.8);
half+=path('M5 120H108L228 163H270',pale,1.4);
half+=path('M20 179H77M64 173L77 179L64 185',sea,2.5);
out+=half+'<g transform="translate(0,500) scale(1,-1)">'+half+'</g>';
out+=path('M0 250H276','#36c1d6',10)+path('M0 247H269','#b2fbff',2.5);
for(let i=0;i<18;i++){
 const u=i/17-.5;
 out+=path('M265 250 Q320 '+(250+u*26)+' '+(321+rn()*47)+' '+(250+u*57),sea,1.7,'opacity=".77"');
}
for(let i=0;i<224;i++){
 const d=40+Math.pow(rn(),1.6)*195,x=264+d,y=250+(rn()-.5)*(.81*d+6);
 out+=dot(x,y,(3.3-d/108)*(.34+rn()*.82),i%2?sea:'#c7faff',.35+.64*rn());
}
// Apply several local rotations to smooth sheets of different widths.
// The two shear layers are deliberately independent.
function sheet(lower){
 const eddies=lower ?
 [[414,324,35,-1.9],[485,327,47,3.9],[558,366,41,-3.6],[643,340,56,3.01],[723,338,26,-2.9],[449,297,20,-2.5]] :
 [[410,158,42,2.3],[480,160,32,-2.4],[554,130,53,-4.06],[610,118,33,2.9],[672,142,49,-3.3],[734,161,25,2.9],[516,101,17,-2.2]];
 function deform(x,y){
  for(const [cx,cy,r,a] of eddies){
   let u=x-cx,v=y-cy,t=a*Math.exp(-(u*u+v*v)/(r*r));
   x=cx+u*cos(t)-v*sin(t); y=cy+v*cos(t)+u*sin(t);
  }
  return [x,y];
 }
 function line(h){
  let pts=[];
  for(let j=0;j<=480;j++){
   let t=j/480,x=282+487*t;
   const phase=lower?1.8:0;
   const wrinkle=(4*sin(t*42+phase)+3*sin(71*t+2*phase)+1.5*sin(t*137))*(.25+.75*sin(t*PI));
   const width=11+47*sin(PI*t)+18*t;
   let y=250+(lower?1:-1)*(14+(lower?96:113)*sin(t*PI*(lower?.81:.87))+11*sin(10*t+phase)*t+h*width+wrinkle);
   const [xx,yy]=deform(x,y);
   const z=(.20+.52*sin(t*PI));
   pts.push([xx+z*(2*sin(yy/10)+2.1*cos(xx/6+yy/8)),yy+z*(4*sin(xx/9+yy/12)+2.3*cos(xx/4.4+phase))]);
  }
  return trace(pts.filter((p,i)=>i===0||i===480||i%3===0||Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1])>1.85));
 }
 let body='';
 const main=line(.19);
 body+=path(main,'url(#burn)',23,fade(.056))+path(main,'url(#burn)',13,fade(.18));
 for(let i=0;i<=19;i++){
  let h=(i-11)/16;
  body+=path(line(h),'url(#burn)',i%4===0?2.5:1.3,fade(.24+.67*Math.exp(-Math.pow((h-.2)*3,2))));
 }
 body+=path(main,'url(#bright)',3.4,fade(.98));
 return body;
}
// Lines inside the brush carry the spray into the meshed region.
for(let j=0;j<16;j++){
 let u=(j-7.5)/7.5;
 let d='M298 250 C380 '+round(250+64*u)+' 404 '+round(245+41*u)+' 475 '+round(233+36*u)+'S590 '+round(235+58*u)+' 710 '+round(235+60*u);
 out+=path(d,'url(#flame-depth)',1.55,fade(.22+.26*Math.abs(u)));
}
for(let i=0;i<102;i++){
 let x=357+rand()*215;
 out+=dot(x,246+(rand()-.5)*(x-260)*.48,rand()*1.75+.55,x>483?gold:'#cbf8f4',.18+.59*rand());
}
out+=sheet(false)+sheet(true);
for(let i=0;i<3;i++)for(const p of layers[i])for(const q of layers[i+1])out+=path(trace([p,q]),i===0?'#ffb057':sea,1.45,fade(.49));
layers.forEach((layer,j)=>layer.forEach(([x,y])=>{
 const col=j?sea:'#ffae51';
 out+=dot(x,y,11,ink)+dot(x,y,9.6,col)+dot(x,y,7,'#14354c')+dot(x,y,4.4,j===3?pale:col);
}));
const labels=callout(64,56,'Injector',[[170,49],[209,49],[254,132]])+
 callout(395,51,'Flame front',[[539,44],[571,44],[574,71]])+
 callout(66,456,'Fuel spray',[[201,448],[305,448],[363,264]])+
 callout(762,439,'Neural network',[[746,431],[727,431],[727,394],[874,343]]);
pair('reactive-flow-modelling','Computational reactive flows and AI modelling','A fuel spray and wrinkled flame fronts lead into a triangular mesh and a neural network. Conceptual drawing.',out,labels);
}
function pair(name,title,desc,art,labels){
 save(name,title,desc,art);
 save(name+'-labelled',title,desc,art+labels);
}
flows();
function motor(){
 const e=(x,rx,ry,fill,stroke,w=1.5)=>`<ellipse cx="${x}" cy="0" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
 const proj=(t,r,z=0)=>[z+.74*r*cos(t),r*sin(t)];
 const arc=(a,b,r,z=0,n=8)=>Array.from({length:n+1},(_,i)=>proj(a+(b-a)*i/n,r,z));
 const sector=(a,b,ro,ri,z=0)=>trace([...arc(a,b,ro,z),...arc(b,a,ri,z)])+'Z';
 const cyl=(x,z,r,col)=>solid('M'+x+' '+(-r)+'H'+z+'V'+r+'H'+x+'A'+(.74*r)+' '+r+' 0 0 1 '+x+' '+(-r)+'Z',col,'#89abbc',2);
 const rim=(x,r,col)=>path('M'+x+' '+(-r)+'a'+(.74*r)+' '+r+' 0 0 0 0 '+2*r,col,1.2);
 let core=cyl(-239,0,194,'url(#steel)');
 // Axial ribs and closely spaced stacked laminations.
 for(let i=0;i<=54;i++){
  const x=-234+i*4.3;
  core+=rim(x,194,i%6?'#19344c':'#a6ccdc');
 }
 for(let i=0;i<13;i++){
  let t=PI/2+(i+.5)*PI/13;
  let surf=[proj(t-.032,196,-231),proj(t-.032,196),proj(t+.032,196),proj(t+.032,196,-231)];
  core+=solid(trace(surf)+'Z','#284562','#9dbbcb',1.2)+path(trace(surf.slice(0,2)),mist,2.1);
 }
 core+=rim(-225,194,pale)+rim(-12,194,pale);
 core+=e(0,144,194,'#3c5d72','#c5e0e6',2.6)+e(0,136,184,'#152f46','#a6ccdc',2);
 // The bore is empty to expose the winding overhang.
 core+=e(0,86,116,'#050f20','#a2cddd',2);
 for(let i=0;i<13;i++){
  let u=-PI/2+(i+.5)*PI/13;
  const near=proj(u,115);
  core+=path(trace([[-near[0],near[1]],near]),'#254357',1.4);
 }
 const count=36,step=PI*2/count;
 for(let i=0;i<count;i++){
  let a=i*step,b=a+step;
  core+=solid(sector(a,b,183,170),'#38566b','#91b1c1',1.2);
  core+=solid(sector(a+.012,b-.012,171,116),'#233f55','#92b1c3',1.25);
  core+=solid(sector(a+.044,b-.044,170,125),'#0a1a2b','#b8c9cb',1.4);
  core+=solid(sector(a+.055,b-.055,166,132),'#c16836','#ffbd75',1.2);
 }
 // Staggered rectangular conductors on two radial layers in the end winding.
 function hairpin(i,r,extend,shift){
  let t=i*step+.5*step+shift;
  const p=(z,u,l=0)=>pt(proj(t+u*step,r+l,z));
  const d='M'+p(0,0)+' L'+p(22,0)+' C'+p(47,0)+' '+p(51,.8)+' '+p(extend-8,1.65)+' Q'+p(extend,2)+' '+p(extend-7,2.35,-5)+' C'+p(54,3.12,-9)+' '+p(40,4,-12)+' '+p(24,4,-12)+' L'+p(0,4,-12);
  return path(d,'#341e20',16)+path(d,'#92391a',13)+path(d,'url(#copper)',10)+path(d,'url(#cool)',10)+path(d,'#ffbd77',2.3,'transform="translate(0 -3)" opacity=".87"');
 }
 const order=Array.from({length:count},(_,i)=>i).sort((a,b)=>cos((a+2.5)*step)-cos((b+2.5)*step));
 for(let i of order)core+=hairpin(i,143,94,0);
 for(let i of order)core+=hairpin(i,165,110,0);
 let out='<g transform="translate(477 265) rotate(8)">'+core+'</g>';
 // A continuous jet, one impact patch and thin films following adjacent conductors.
 // The colour shift represents cooling qualitatively.

 const films=[
 'M657 197 Q633 169 604 156',
 'M680 217 C667 210 638 177 605 173',
 'M681 227 C666 218 636 192 592 190',
 'M675 227 Q632 209 603 212',
 'M676 226 Q633 247 603 237',
 'M684 236 C664 241 642 266 607 262',
 'M690 245 C677 251 655 279 619 287',
 'M688 273 Q677 286 652 300'
 ];
 for(let [i,curve] of films.entries()){
  let k=1-Math.abs(i-3.5)/5;
  out+=path(curve,'#35c3d7',8*k,fade(.72*k));
  out+=path(curve,'#bdffff',2.6*k,fade(.91*k));
 }
 const film='M641 193 C666 202 677 212 683 216 Q701 234 694 258 Q690 276 667 289 Q693 260 679 245 Q667 236 641 237 Q621 234 612 224 Q641 231 658 221 Q658 206 641 193Z';
 out+=solid(film,'#56e4e8','#b0ffff',1.2,.49);
 out+=path('M642 193 Q672 209 676 219 M683 224 Q707 253 672 284','#a6ffff',2.2,fade(.86));
 out+=path('M678 224 Q691 201 676 179 M683 226 Q703 219 716 230 M679 229 Q699 236 703 262',sea,2.4);
 for(const [x,y,r] of [[705,195,3],[721,231,2.6],[708,265,3.2],[683,185,2.4],[674,173,3.1],[710,241,1.9],[713,224,2.3],[713,255,1.6],[720,251,1.7],[695,287,3.3],[705,271,1.6]]){
  out+=dot(x,y,r,'#51d2db',.89)+dot(x-1,y-1,r*.47,pale);
 }
 // Machined outlet with a single circular orifice.
 const x=887,y=133,dx=675-x,dy=225-y;
 let angle=Math.atan2(dy,dx)*180/PI,len=round(Math.hypot(dy,dx));
 out+='<g transform="translate('+x+' '+y+') rotate('+angle+')">';
 out+=solid('M-245 -24H-57V24H-245Z','url(#steel)',mist,1.8);
 out+=solid('M-113 -32H-60V32H-113Z','url(#steel)',mist,1.9);
 for(let j=0;j<6;j++)out+=path('M'+(-107+j*8)+' -31v62','#0d2939',2);
 out+=solid('M-60 -26H-43L-15 -14H0V14H-15L-43 26H-60Z','url(#steel)',mist,2);
 out+=e(0,5,14,'#031729','#cce6e7',2);
 out+=solid('M0 -7 Q98 -6 '+len+' -10 Q'+(len+8)+' 0 '+len+' 11 Q115 6 0 7Z','url(#flow)','#a5ffff',1.2,.94);
 out+=path('M0 4 Q105 3 223 5',pale,2.7);
 out+=path('M21 -2 Q99 -4 192 -3','#137f9f',1.3,fade(.68));
 out+='</g>';
 out+=glow(675,225,42,39,'film');
 out+=path('M654 216 Q672 228 682 227 Q690 228 697 238',pale,2.35);
 const labels=callout(63,452,'Stator core',[[211,445],[255,445],[293,364]])+
 callout(730,67,'Oil jet',[[805,60],[832,60],[802,170]])+
 callout(792,398,'Oil film',[[773,391],[740,391],[677,269]])+
 callout(340,34,'End windings',[[511,27],[542,27],[584,124]]);
 pair('motor-cooling','Thermal management of electric motors','An oil jet strikes the copper end windings of a motor stator. A thin coolant film spreads across neighbouring hairpins.',out,labels);
}
motor();
