/* Optical mark recognition. All image processing is local. */
const RG=(()=>{
const W=850,H=1100,markers=[[45,45],[805,45],[805,1055],[45,1055]],qr={x:657,y:102,step:6,n:21},letters='ABCDEF';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function matrix(id){let q=new QRCode(1,1);q.addData(id);q.make();return q.modules.map(row=>row.map(Boolean))}
function layout(n,k){let cols=Math.min(4,Math.ceil(n/25)),rows=Math.ceil(n/cols),cw=760/cols,dy=Math.min(29,710/rows);return Array.from({length:n},(_,i)=>{const col=Math.floor(i/rows),row=i%rows,x=45+col*cw,y=290+row*dy;return {x,y,bubbles:Array.from({length:k},(_,a)=>[x+45+a*Math.min(23,(cw-55)/k),y])}})}
function svg(test,student,answers=[]){let q=matrix(student.id),s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 1100" width="850" height="1100" font-family="Arial,sans-serif"><rect width="850" height="1100" fill="white"/>';
const t=(x,y,txt,size=16,weight=400,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" '+extra+'>'+escape(txt)+'</text>';
for(const [x,y] of markers)s+='<rect x="'+(x-21)+'" y="'+(y-21)+'" width="42" height="42" fill="black"/>';
s+=t(84,57,'RAMGRADE',28,800)+t(84,80,'DONOVAN CATHOLIC SCHOOL  /  ANSWER SHEET',12,700)+t(84,120,'STUDENT',12,700)+t(84,151,student.name,Math.min(27,Math.floor(510/(Math.max(1,student.name.length)*.63))),700)+t(84,178,'SUBJECT',12,700)+t(84,201,test.subject,Math.min(19,Math.floor(510/(Math.max(1,test.subject.length)*.63))),600)+t(84,227,test.title,Math.min(18,Math.floor(510/(Math.max(1,test.title.length)*.63))),700)+t(657,249,'ID: '+student.id,12,400)+t(84,260,'Fill each answer completely. Choose one option per question.',14,400);
for(let r=0;r<qr.n;r++)for(let c=0;c<qr.n;c++)if(q[r][c])s+='<rect x="'+(qr.x+c*qr.step)+'" y="'+(qr.y+r*qr.step)+'" width="'+qr.step+'" height="'+qr.step+'" fill="black"/>';
s+='<line x1="45" x2="805" y1="271" y2="271" stroke="#333"/>';
layout(test.count,test.choices).forEach((p,i)=>{s+=t(p.x,p.y+5,String(i+1).padStart(2,'0'),13,700);p.bubbles.forEach(([x,y],j)=>{const fill=(answers[i]||'').includes(letters[j]);s+='<circle cx="'+x+'" cy="'+y+'" r="9.1" fill="'+(fill?'#111':'white')+'" stroke="#111" stroke-width="1.15"/>';if(!fill)s+=t(x,y+3.3,letters[j],8.5,400,'text-anchor="middle" fill="#666"')})});
s+=t(84,1059,'Keep the four corner markers and QR code clean. Do not fold.',13,400)+ '</svg>';return s}
function solve(a,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(a[j][i])>Math.abs(a[p][i]))p=j;[a[p],a[i]]=[a[i],a[p]];[b[p],b[i]]=[b[i],b[p]];let d=a[i][i];if(Math.abs(d)<1e-10)return null;for(let k=i;k<n;k++)a[i][k]/=d;b[i]/=d;for(let j=0;j<n;j++)if(j!==i){let f=a[j][i];for(let k=i;k<n;k++)a[j][k]-=f*a[i][k];b[j]-=f*b[i]}}return b}
function homography(points){let a=[],b=[];markers.forEach(([x,y],i)=>{let [u,v]=points[i];a.push([x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]);b.push(u,v)});const z=solve(a,b);if(!z)return null;return (x,y)=>{let d=z[6]*x+z[7]*y+1;return [(z[0]*x+z[1]*y+z[2])/d,(z[3]*x+z[4]*y+z[5])/d]}}
function scan(im,entries){if(!entries.length)return {error:'Save a roster and answer key first.'};const {width:w,height:h,data}=im,g=new Uint8Array(w*h);for(let i=0,j=0;i<g.length;i++,j+=4)g[i]=(data[j]*77+data[j+1]*150+data[j+2]*29)>>8;
let threshold=115;const seen=new Uint8Array(g.length),queue=new Int32Array(g.length),cand=[];const min=Math.max(5,Math.round(Math.min(w,h)*.009)),max=Math.min(w,h)*.11;
for(let i=0;i<g.length;i++){if(g[i]>threshold||seen[i])continue;let head=0,tail=1;queue[0]=i;seen[i]=1;let l=w,r=0,t=h,b=0,sx=0,sy=0;while(head<tail){let p=queue[head++],x=p%w,y=(p/w)|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);sx+=x;sy+=y;for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&!seen[q]&&g[q]<=threshold){seen[q]=1;queue[tail++]=q}}let bw=r-l+1,bh=b-t+1,compact=tail/(bw*bh);if(bw>=min&&bh>=min&&bw<max&&bh<max&&bw/bh>.48&&bw/bh<2.08&&compact>.57&&tail>=min*min*.7)cand.push({p:[sx/tail,sy/tail],size:tail})}
if(cand.length<4)return {error:'Looking for all four black corner markers…'};
cand.sort((a,b)=>b.size-a.size);const pool=cand.slice(0,16),quads=[];
const ordered=p=>{let cx=p.reduce((s,a)=>s+a[0],0)/4,cy=p.reduce((s,a)=>s+a[1],0)/4;return p.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx))};
for(let a=0;a<pool.length-3;a++)for(let b=a+1;b<pool.length-2;b++)for(let c=b+1;c<pool.length-1;c++)for(let d=c+1;d<pool.length;d++){let group=[pool[a],pool[b],pool[c],pool[d]],sizes=group.map(x=>x.size);if(Math.max(...sizes)/Math.min(...sizes)>5)continue;let p=ordered(group.map(x=>x.p)),cross=p.map((x,i)=>{let y=p[(i+1)%4],z=p[(i+2)%4];return (y[0]-x[0])*(z[1]-y[1])-(y[1]-x[1])*(z[0]-y[0])});if(!cross.every(x=>x>0))continue;let area=Math.abs(p.reduce((s,x,i)=>{let y=p[(i+1)%4];return s+x[0]*y[1]-x[1]*y[0]},0))/2;if(area<w*h*.10)continue;quads.push({p,area})}
quads.sort((a,b)=>b.area-a.area);
const at=(f,x,y)=>{let [u,v]=f(x,y);u=Math.round(u);v=Math.round(v);return u>=0&&u<w&&v>=0&&v<h?g[v*w+u]:255};
let best=null;
for(const {p} of quads.slice(0,22))for(let rot=0;rot<4;rot++){let f=homography(p.map((_,i)=>p[(i+rot)%4]));if(!f)continue;let qbits=[];for(let y=0;y<qr.n;y++)for(let x=0;x<qr.n;x++)qbits.push(at(f,qr.x+(x+.5)*qr.step,qr.y+(y+.5)*qr.step)<threshold);
let scores=entries.map(e=>({e,dist:e.bits.reduce((s,v,i)=>s+(v!==qbits[i]),0)})).sort((a,b)=>a.dist-b.dist);if(scores[0].dist<=48&&(!scores[1]||scores[1].dist-scores[0].dist>=15)&&(!best||scores[0].dist<best.dist))best={...scores[0],f};if(best&&best.dist===0)break}
if(!best)return {error:'Corners found. Move closer or straighten the sheet so its QR code is readable.'};
let {e,f}=best,marks=layout(e.test.count,e.test.choices).map(p=>{let densities=p.bubbles.map(([x,y])=>{let dark=0,total=0;for(let dx=-6;dx<=6;dx+=2)for(let dy=-6;dy<=6;dy+=2)if(dx*dx+dy*dy<=36){total++;if(at(f,x+dx,y+dy)<threshold)dark++}return dark/total});let ranked=densities.map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v);let filled=ranked.filter(a=>a.v>=.56),amb=filled.length>1||(filled.length===1&&ranked[1]?.v>=.36)||(filled.length===0&&ranked[0].v>=.36);return {answer:filled.length===1?letters[filled[0].i]:'',amb,densities}});
return {student:e.student,test:e.test,marks,qrError:best.dist}
}
return {svg,layout,matrix,scan,letters,W,H};
})();if(typeof module!=='undefined')module.exports=RG;
