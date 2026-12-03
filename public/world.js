// CyberQuest's original dependency-free WebGL 3D engine.
const TAU=Math.PI*2;
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};
const mul=(a,b)=>{const r=new Float32Array(16);for(let c=0;c<4;c++)for(let i=0;i<4;i++)r[c*4+i]=a[i]*b[c*4]+a[i+4]*b[c*4+1]+a[i+8]*b[c*4+2]+a[i+12]*b[c*4+3];return r;};
const proj=(f,a,n,far)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0]);};
const look=(eye,target)=>{const z=unit(sub(eye,target)),x=unit(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);};
function transform(x,y,z,sx,sy,sz,ry=0,rz=0){const c=Math.cos(ry),s=Math.sin(ry),a=Math.cos(rz),b=Math.sin(rz);return new Float32Array([c*a*sx,b*sx,-s*a*sx,0,-c*b*sy,a*sy,s*b*sy,0,s*sz,0,c*sz,0,x,y,z,1]);}
function color(v){if(Array.isArray(v))return v;const n=parseInt(v.replace('#',''),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
const vs=`attribute vec3 aP; attribute vec3 aN; uniform mat4 uM,uVP; uniform vec3 uScale; varying vec3 n; varying vec3 p; void main(){vec4 w=uM*vec4(aP,1.); p=w.xyz;n=normalize(mat3(uM)*(aN/(uScale*uScale)));gl_Position=uVP*w;}`;
const fs=`precision mediump float; uniform vec3 uColor;uniform float uGlow;varying vec3 n;varying vec3 p;void main(){vec3 nor=normalize(n);float d=max(dot(nor,normalize(vec3(-.5,1.,.7))),0.);float light=.58+d*.48;vec3 c=mix(uColor*light,uColor*1.1,uGlow);float fog=smoothstep(25.,68.,length(p.xz));gl_FragColor=vec4(mix(c,vec3(.63,.82,.87),fog*.3),1.);}`;
function meshVerts(name,low=false){
 const out=[];const tri=(a,b,c,na,nb,nc)=>{const n=unit(cross(sub(b,a),sub(c,a)));out.push(...a,...(na||n),...b,...(nb||n),...c,...(nc||n));};
 const quad=(a,b,c,d,n)=>{tri(a,b,c,n,n,n);tri(a,c,d,n,n,n);};
 if(name==='box'){
 const p=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
 [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]].forEach(f=>quad(...f.map(i=>p[i])));
 }else if(name==='sphere'){
 const lat=low?6:12,lon=low?10:18;const pt=(i,j)=>{const t=Math.PI*i/lat,a=TAU*j/lon;return [.5*Math.sin(t)*Math.cos(a),.5*Math.cos(t),.5*Math.sin(t)*Math.sin(a)];};
 for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);tri(a,c,b,unit(a),unit(c),unit(b));tri(a,d,c,unit(a),unit(d),unit(c));}
 }else{
 const segments=name==='hex'?6:name==='diamond'?4:(low?10:24);
 const top=name==='cone'?0:name==='diamond'?0:.5;
 for(let i=0;i<segments;i++){const a=TAU*i/segments,b=TAU*(i+1)/segments;
 const p=[Math.cos(a)*.5,-.5,Math.sin(a)*.5],q=[Math.cos(b)*.5,-.5,Math.sin(b)*.5],r=[Math.cos(b)*top,.5,Math.sin(b)*top],s=[Math.cos(a)*top,.5,Math.sin(a)*top];
 quad(p,s,r,q);tri([0,-.5,0],p,q);if(top)tri([0,.5,0],r,s);
 }
 }return new Float32Array(out);
}
function createRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:false});if(!gl)throw Error('WebGL tidak tersedia');
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const aP=gl.getAttribLocation(program,'aP'),aN=gl.getAttribLocation(program,'aN'),uniform={};for(const k of ['uM','uVP','uColor','uScale','uGlow'])uniform[k]=gl.getUniformLocation(program,k);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.enableVertexAttribArray(aP);gl.enableVertexAttribArray(aN);
 const shapes={};
 for(const name of ['box','sphere','cyl','cone','hex','diamond']){const verts=meshVerts(name),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.STATIC_DRAW);shapes[name]={buf,count:verts.length/6};}
 let matrix,aspect=1,last=null;
 function begin(w,h,eye,target){const dpr=Math.min(window.devicePixelRatio||1,1.55),ww=Math.max(1,Math.round(w*dpr)),hh=Math.max(1,Math.round(h*dpr));if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh;}gl.viewport(0,0,ww,hh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);aspect=ww/hh;matrix=mul(proj(.76,aspect,.1,160),look(eye,target));gl.uniformMatrix4fv(uniform.uVP,false,matrix);last=null;}
 function draw(obj){const [name,x,y,z,sx,sy,sz,hex,ry=0,rz=0,glow=0]=obj;const shape=shapes[name];if(last!==name){gl.bindBuffer(gl.ARRAY_BUFFER,shape.buf);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(aN,3,gl.FLOAT,false,24,12);last=name;}gl.uniformMatrix4fv(uniform.uM,false,transform(x,y,z,sx,sy,sz,ry,rz));gl.uniform3fv(uniform.uScale,[sx,sy,sz]);gl.uniform3fv(uniform.uColor,color(hex));gl.uniform1f(uniform.uGlow,glow);gl.drawArrays(gl.TRIANGLES,0,shape.count);}
 function project(x,y,z,w,h){const m=matrix;if(!m)return null;const p=[x,y,z,1],v=[0,1,2,3].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]);return v[3]>0?{x:(v[0]/v[3]*.5+.5)*w,y:(.5-v[1]/v[3]*.5)*h}:null;}
 return {begin,draw,project,end(){},software:false};
}
// CPU fallback: real perspective projection, triangle geometry, backface culling
// and depth-sorted painter rendering. No external graphics dependencies.
function createSoftwareRenderer(canvas){
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)throw Error('Canvas tidak tersedia');
 const shapes={};for(const name of ['box','sphere','cyl','cone','hex','diamond'])shapes[name]=meshVerts(name,true);
 const cache=new WeakMap();
 let matrix,eye,forward,w,h,polys=[],ground=[];
 function projectPoint(p){const m=matrix,x=p[0],y=p[1],z=p[2];const ww=m[3]*x+m[7]*y+m[11]*z+m[15];if(ww<=.05)return null;return [(m[0]*x+m[4]*y+m[8]*z+m[12])/ww*w*.5+w*.5,h*.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/ww*h*.5,ww];}
 function project(x,y,z){const p=projectPoint([x,y,z]);return p?{x:p[0],y:p[1]}:null;}
 function begin(W,H,E,target){w=W;h=H;eye=E;forward=unit(sub(target,E));const dpr=Math.min(window.devicePixelRatio||1,1.2),ww=Math.max(1,Math.round(w*dpr)),hh=Math.max(1,Math.round(h*dpr));if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh;}ctx.setTransform(ww/w,0,0,hh/h,0,0);ctx.clearRect(0,0,w,h);matrix=mul(proj(.76,w/h,.1,160),look(eye,target));polys=[];ground=[];}
 function faces(obj){
 let cached=cache.get(obj);if(cached)return cached;
 const [name,x,y,z,sx,sy,sz,hex,ry=0,rz=0,glow=0]=obj,geo=shapes[name],m=transform(x,y,z,sx,sy,sz,ry,rz),rgb=color(hex),fs=[];
 const point=(j)=>[m[0]*geo[j]+m[4]*geo[j+1]+m[8]*geo[j+2]+m[12],m[1]*geo[j]+m[5]*geo[j+1]+m[9]*geo[j+2]+m[13],m[2]*geo[j]+m[6]*geo[j+1]+m[10]*geo[j+2]+m[14]];
 for(let j=0;j<geo.length;j+=18){const a=point(j),b=point(j+6),c=point(j+12),raw=cross(sub(b,a),sub(c,a));if(Math.hypot(...raw)<1e-6)continue;const n=unit(raw),center=a.map((v,k)=>(v+b[k]+c[k])/3),shade=.58+Math.max(0,dot(n,[-.38,.76,.53]))*.46,light=shade*(1-glow)+1.08*glow;const fill='rgb('+rgb.map(v=>Math.min(255,Math.round(v*light*255))).join(',')+')';fs.push({a,b,c,n,center,fill});}
 // The large base and tile traces are a separate background pass so that the
 // painter algorithm cannot cover raised objects with a very large ground face.
 cached={fs,isGround:y<=.04&&sy<=1.5};cache.set(obj,cached);return cached;
 }
 function draw(obj){const data=faces(obj),list=data.isGround?ground:polys;for(const f of data.fs){if(dot(f.n,sub(eye,f.center))<=0)continue;const a=projectPoint(f.a),b=projectPoint(f.b),c=projectPoint(f.c);if(!a||!b||!c)continue;if(Math.max(a[0],b[0],c[0])<0||Math.min(a[0],b[0],c[0])>w||Math.max(a[1],b[1],c[1])<0||Math.min(a[1],b[1],c[1])>h)continue;list.push({a,b,c,z:(a[2]+b[2]+c[2])/3,fill:f.fill});}}
 function end(){// The base is drawn in insertion order: platform below roads below tile traces.
 const paint=p=>{ctx.fillStyle=p.fill;ctx.strokeStyle=p.fill;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.a[0],p.a[1]);ctx.lineTo(p.b[0],p.b[1]);ctx.lineTo(p.c[0],p.c[1]);ctx.closePath();ctx.fill();ctx.stroke();};
 for(const p of ground)paint(p);polys.sort((a,b)=>b.z-a.z);for(const p of polys)paint(p);}
 return {begin,draw,project,end,software:true};
}
const palette={navy:'#263956',dark:'#354b6b',mint:'#8bf4ca',white:'#f7fcff',sky:'#b9e8ef',steel:'#829bbf',floor:'#a4d9db',edge:'#638bac'};
export const crystalPositions=[[-4,-9],[4,-9],[-10,-2],[10,-2],[-4,9],[4,9],[-10,2],[10,2],[-3,-3],[3,3],[3,-3],[-3,3]];
export const spawn={x:0,z:5};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function createWorld({canvas,markers,missions,onNear,onCrystal,getCollected,getProgress,canMove}){
 let renderer;
 try{renderer=createRenderer(canvas);}catch(err){console.info('CyberQuest: renderer perspektif CPU aktif.');try{renderer=createSoftwareRenderer(canvas);}catch{const replacement=canvas.cloneNode();canvas.replaceWith(replacement);canvas=replacement;renderer=createSoftwareRenderer(canvas);}}
 const staticItems=[];
 const item=(type,x,y,z,sx,sy,sz,c,ry=0,rz=0,g=0)=>[type,x,y,z,sx,sy,sz,c,ry,rz,g];
 const S=(...args)=>staticItems.push(item(...args));
 const B=(...args)=>S('box',...args);
 const C=(...args)=>S('cyl',...args);
 const sp=(...args)=>S('sphere',...args);
 const ground='#a8dbdd',road='#d6f0ee',dark='#344e72';
 // Multi-layer floating motherboard island.
 B(0,-1.1,0,27.6,1.5,26.4,'#536e9b');
 B(0,-.43,0,28,0.65,27,'#6aabb9');
 B(0,-.08,0,27.7,.17,26.7,ground);
 B(0,.015,0,5.1,.075,26.4,road);
 B(0,.018,0,27.4,.08,4.8,road);
 // Tile seams, gold motherboard traces, and deck lights.
 for(let i=-12;i<=12;i+=3){B(i,.018,0,.035,.028,26.2,'#86c2c7');B(0,.018,i,27,.028,.035,'#86c2c7');}
 for(const z of [-12.8,12.8])for(let x=-12;x<=12;x+=3){B(x,.16,z,1.5,.2,.28,'#e9faff');B(x,.29,z,.55,.06,.32,'#6ef7d6',0,0,.7);}
 for(const x of [-13.3,13.3])for(let z=-11;z<=11;z+=3){B(x,.13,z,.28,.25,1.35,'#e9faff');}
 for(const z of [-11,11]){B(0,.035,z,15,.05,.095,'#e6b567');for(const x of [-7,7])B(x,.035,z>0?9:-9,.09,.05,4,'#e6b567');}
 // Landing pad + final shield monument.
 C(0,.09,0,5.3,.19,5.3,'#7097b4');C(0,.22,0,4.6,.12,4.6,'#eefbfe');C(0,.3,0,3.55,.1,3.55,'#65d4c4');
 C(0,.58,0,1.45,.5,1.45,dark);S('hex',0,1.2,0,1.8,.57,1.8,'#223954');S('hex',0,1.6,0,1.45,.3,1.45,'#91fff0',0,0,.8);
 // Side zone pads and kiosks. Each is a distinct low-poly computer landmark.
 for(const m of missions){
 const [x,z]=m.pos,c=m.color;
 B(x,.09,z,7.1,.24,6.3,'#769fb7');B(x,.24,z,6.8,.16,6.0,'#effbfe');
 B(x,.35,z-1.85,5.55,.18,1.5,c);
 B(x,.55,z-1.8,4.3,.22,1.24,'#31496b');
 B(x,1.55,z-2.05,4.2,1.9,.65,'#415c83');
 B(x,1.64,z-1.69,3.7,1.48,.11,'#172c49');
 B(x,1.64,z-1.61,3.37,1.16,.045,c,0,0,.4);
 for(let i=0;i<3;i++)B(x-.95+i*.8,1.68,z-1.57,.52,.18,.06,'#f5ffff',0,0,.6);
 B(x,.55,z-2.12,.54,.35,.8,'#aac9da');
 for(const dx of [-2.75,2.75]){
 C(x+dx,.55,z-1.9,.52,.55,.52,dark);
 C(x+dx,1.1,z-1.9,.23,.8,.23,'#d1e5ee');
 sp(x+dx,1.6,z-1.9,.62,.62,.62,c,0,0,.6);
 }
 // Signature sculpture at outer corner.
 const ax=x+(x<0?-2.1:2.1),az=z+.7;
 if(m.id==='social'){
 for(let i=0;i<3;i++){B(ax-.4+i*.36,1.05+i*.18,az,1.15,.6,.48,i%2?c:'#e4f7ff',0,0,.2);B(ax-.65+i*.36,.71+i*.18,az,.18,.3,.3,i%2?c:'#e4f7ff',0,-.4);}
 }else if(m.id==='privacy'){
 for(let i=0;i<3;i++){C(ax, .53+i*.53,az,1.32,.48,1.32,c);C(ax,.79+i*.53,az,1.34,.07,1.34,dark);}
 }else if(m.id==='phishing'){
 B(ax,1.11,az,1.4,1.2,.8,'#f887a4');B(ax,1.18,az+.42,1.17,.44,.08,'#384d75');B(ax,1.67,az,.18,.48,.18,'#405c82',0,.5);sp(ax+.12,1.91,az,.32,.32,.32,'#ffde82',0,0,.5);
 }else{
 S('hex',ax,1.05,az,1.52,1.65,1.52,'#73d6af');S('hex',ax,1.2,az,1.0,1.25,1.05,'#c4ffdf');B(ax,1.15,az+.55,.22,.55,.13,dark);
 }
 }
 // Server towers, potted circuit trees, and floating island accents.
 for(const [x,z] of [[-12,0],[12,0],[0,-12],[0,12],[-12,-12],[12,-12],[-12,12],[12,12]]){
 B(x,.19,z,1.15,.34,1.15,'#789cb2');B(x,.65,z,.91,.72,.8,dark);B(x,1.02,z,1.0,.12,.9,'#d8eff7');
 for(let i=0;i<2;i++){B(x-.21+i*.42,.78,z+.414,.22,.13,.035,'#69f6c1',0,0,.9);}
 }
 for(const [x,z] of [[-5,-5],[5,-5],[-5,5],[5,5],[-12,-5],[12,5],[-5,12],[5,-12]]){
 C(x,.25,z,.95,.5,.95,'#e0f2f5');C(x,.88,z,.16,1.05,.16,'#345b74');sp(x,1.6,z,1.35,1.3,1.35,'#68bfae');sp(x+.34,1.89,z,.85,.78,.85,'#9ef0cb');sp(x-.36,1.79,z,.8,.74,.8,'#8ce1d7');
 }
 // Space debris beyond main deck, decorative neighboring microchips.
 for(const [x,z,y] of [[-20,-7,-3],[19,-12,-4],[-21,13,-5],[18,16,-4],[0,-23,-5],[5,23,-6]]){
 B(x,y,z,3.0,.85,3,'#7097bb',.18);B(x,y+.52,z,2.9,.23,2.9,'#b5e6e4',.18);B(x,y+.88,z,1.28,.62,1.35,'#506f9a',.18);
 }
 const player={...spawn,angle:0};let target=null,time=0,near=null,frame=0,old=performance.now(),camera=[0,1,0];
 const keys=new Set(),touch=new Set();const down=e=>{if(['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target?.tagName)&&!['BUTTON'].includes(e.target?.tagName))return;const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){if(canMove())e.preventDefault();keys.add(k);target=null;}};
 const up=e=>keys.delete(e.key.toLowerCase());
 addEventListener('keydown',down);addEventListener('keyup',up);addEventListener('blur',()=>{keys.clear();touch.clear()});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);onNear(null);});
 const R=(...a)=>renderer.draw(item(...a));
 function robot(x,z,ang,t,accent,isPlayer=false){
 const bob=Math.sin(t*6)*.035, walk=isPlayer&&moving?Math.sin(t*12)*.19:0;
 const P=(dx,y,dz)=>[x+dx*Math.cos(ang)+dz*Math.sin(ang),y+bob,z-dx*Math.sin(ang)+dz*Math.cos(ang)];
 const D=(name,dx,y,dz,sx,sy,sz,c,rz=0,g=0)=>{const [xx,yy,zz]=P(dx,y,dz);R(name,xx,yy,zz,sx,sy,sz,c,ang,rz,g)};
 R('cyl',x,.09,z,1.4,.025,1.1,'#85aeb4');
 // Soft chunky feet and rounded capsule torso.
 for(const side of [-1,1]){D('sphere',side*.3,.25,walk*side,.53,.39,.72,'#263a5c');D('sphere',side*.31,.55,walk*side,.37,.43,.39,'#b4dbe5');}
 D('sphere',0,.98,0,1.02,1.05,.82,accent);
 D('sphere',0,1.01,.38,.58,.55,.17,'#e8fffc');
 D('box',0,1.03,.48,.27,.26,.06,'#49a8ad',0,.65);
 for(const side of [-1,1]){
 D('sphere',side*.60,1.03,0,.39,.59,.46,'#e7f5fa',side*-.33);
 D('sphere',side*.70,.81,.04,.36,.36,.38,accent);
 }
 D('sphere',0,1.73,0,1.32,1.05,.95,'#eff8ff');
 D('sphere',0,1.73,.4,1.10,.78,.29,'#1d3458');
 for(const side of [-1,1]){D('sphere',side*.24,1.77,.54,.18,.24,.065,'#75ffe0',0,.85);D('sphere',side*.64,1.75,0,.25,.38,.32,accent);}
 D('sphere',0,1.54,.54,.27,.065,.065,'#75ffe0',0,.8);
 D('cyl',0,2.32,0,.105,.38,.105,'#5d7895');
 D('sphere',0,2.56,0,.25,.25,.25,accent,0,.9);
 if(isPlayer){D('sphere',0,.97,-.45,.78,.77,.35,'#4c7293');D('box',0,.97,-.63,.28,.33,.05,'#75ffe0',0,.8);}
 }
 let moving=false;
 const positions=[...missions.map(m=>({id:m.id,x:m.pos[0],z:m.pos[1]})),{id:'final',x:0,z:0}];
 function render(now){
 if(renderer.software&&now-old<31){frame=requestAnimationFrame(render);return;}const elapsed=Math.max(0,(now-old)/1000),dt=Math.min(.12,elapsed);old=now;time+=dt;
 let dx=0,dz=0;
 if(canMove()){
 const has=(...ks)=>ks.some(k=>keys.has(k)||touch.has(k));
 // Screen-oriented movement with camera at diagonal.
 const sx=(has('d','arrowright')?1:0)-(has('a','arrowleft')?1:0),sy=(has('s','arrowdown')?1:0)-(has('w','arrowup')?1:0);
 if(sx||sy){dx=(sx+sy)*.707;dz=(-sx+sy)*.707;target=null;}
 else if(target){const d=dist(player,target);if(d>.18){dx=(target.x-player.x)/d;dz=(target.z-player.z)/d;}else target=null;}
 const n=Math.hypot(dx,dz);moving=n>.01;
 if(moving){
 const step=target?Math.min(elapsed*6.3,dist(player,target)):dt*6.3;
 const startX=player.x,startZ=player.z;
 player.x=Math.max(-12.1,Math.min(12.1,player.x+dx/n*step));player.z=Math.max(-11.5,Math.min(11.5,player.z+dz/n*step));player.angle=Math.atan2(dx,dz);
 const vx=player.x-startX,vz=player.z-startZ,den=vx*vx+vz*vz;
 if(den>0)crystalPositions.forEach(([x,z],i)=>{const a=Math.max(0,Math.min(1,((x-startX)*vx+(z-startZ)*vz)/den));if(Math.hypot(x-startX-a*vx,z-startZ-a*vz)<.7&&!getCollected().includes(i))onCrystal(i);});
 }
 crystalPositions.forEach(([x,z],i)=>{if(!getCollected().includes(i)&&Math.hypot(x-player.x,z-player.z)<.7)onCrystal(i)});
 }else {moving=false;keys.clear();touch.clear();}
 const candidates=positions.map(p=>({...p,d:dist(player,p)})).sort((a,b)=>a.d-b.d);
 const nn=candidates[0].d<2.65?candidates[0].id:null;
 if(nn!==near){near=nn;onNear(nn);}
 const parent=canvas.parentElement,w=parent.clientWidth,h=parent.clientHeight;
 const aspect=w/h,wide=aspect>1.25;
 const camScale=wide?1.12:1.06;
 const tX=wide?player.x*.18:player.x*.72,tZ=wide?player.z*.18:player.z*.72;
 camera[0]+=(tX-camera[0])*Math.min(1,dt*5);camera[2]+=(tZ-camera[2])*Math.min(1,dt*5);
 // Fit desktop, follow more closely on narrow displays.
 const base=wide?25:16,eye=[camera[0]+base*camScale,base*.98*camScale,camera[2]+base*camScale];
 renderer.begin(w,h,eye,[camera[0],0,camera[2]]);
 for(const o of staticItems)renderer.draw(o);
 const progress=getProgress();
 const finalReady=progress.completed===4;
 // Holographic core, floating rotating crystal, orbital indicators.
 const hue=finalReady?'#67fbd0':'#acbbd4';
 const yy=2.65+Math.sin(time*2)*.17;
 R('diamond',0,yy+.38,0,1.8,.85,1.8,hue,time*.8,0,.65);R('diamond',0,yy-.38,0,1.8,.85,1.8,hue,time*.8,Math.PI,.7);
 for(let i=0;i<4;i++){const a=time*.75+i*TAU/4;R('sphere',Math.cos(a)*1.45,2.35,Math.sin(a)*1.45,.22,.22,.22,hue,0,0,.9);}
 for(const m of missions){
 const [x,z]=m.pos;const done=progress.practice[m.id];
 R('cyl',x,.47,z+.25,2.7,.08,2.7,done?'#9aeeca':m.color,0,0,.3);
 robot(x,z-.10,.55,time+(x+z)*.1,m.color,false);
 if(done){R('sphere',x,3.05,z-.1,.38,.38,.38,'#75ffd0',0,0,1);}
 }
 crystalPositions.forEach(([x,z],i)=>{if(getCollected().includes(i))return;const y=.75+Math.sin(time*3+i)*.16;R('cyl',x,.08,z,.67,.02,.67,'#79b7b8');R('diamond',x,y+.23,z,.58,.48,.58,'#ffdf75',time*1.6+i,0,.75);R('diamond',x,y-.23,z,.58,.48,.58,'#ffc360',time*1.6+i,Math.PI,.7)});
 robot(player.x,player.z,player.angle,time,'#57d9c4',true);
 renderer.end();
 // Marker positions are attached to 3D scene projections, not decorative flat sprites.
 for(const p of positions){const marker=markers.querySelector('[data-zone="'+p.id+'"]');const s=renderer.project(p.x,p.id==='final'?4.0:3.15,p.z,w,h);if(marker&&s){marker.style.left=s.x+'px';marker.style.top=s.y+'px';marker.hidden=s.x<16||s.x>w-16||s.y<12||s.y>h-10;marker.classList.toggle('near',near===p.id);}}
 const marker=markers.querySelector('.player-tag'),s=renderer.project(player.x,3.0,player.z,w,h);if(marker&&s){marker.style.left=s.x+'px';marker.style.top=s.y+'px';marker.hidden=s.x<0||s.x>w||s.y<0||s.y>h;}
 frame=requestAnimationFrame(render);
 }
 frame=requestAnimationFrame(render);
 return {player,go(id){const p=positions.find(v=>v.id===id);if(p){target={x:p.x,z:p.z+1.45};}},reset(){Object.assign(player,spawn,{angle:0});target=null;},touch(k,on){if(on){touch.add(k);target=null;}else touch.delete(k);},get near(){return near;},destroy(){cancelAnimationFrame(frame);removeEventListener('keydown',down);removeEventListener('keyup',up);}};
}
