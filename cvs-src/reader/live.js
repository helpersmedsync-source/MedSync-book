/* Live 3D engine from the team's sample lecture (cvs/demo/mitral-stenosis.html), patched by tools/patch_live.py */
/* Live heart: one WebGL2 stage, shapes change with the text */
const Live=(()=>{
const V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ease=u=>{u=cl(u);return u*u*u*(u*(u*6-15)+10)},win=(p,a,b,e)=>ease((p-a)/e)*(1-ease((p-b+e)/e));
const cyc=p=>{const w=(a,b,e)=>Math.max(win(p,a,b,e),win(p-1,a,b,e));return{VS:ease((p-.62)/.14)*(1-ease((p-.84)/.16)),AS:w(.46,.62,.07),MIT:w(-.06,.62,.09),AO:w(.66,.93,.07)}};
const m4mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const cat=(K,n=14)=>{const o=[];for(let i=0;i<K.length-1;i++){const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)];for(let s=0;s<n;s++){const u=s/n,u2=u*u,u3=u2*u;o.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u2+(3*b[k]-a[k]-3*c[k]+d[k])*u3)))}}o.push(K[K.length-1]);return o};
const along=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(...V3.sub(P[i],P[i-1])));const T=L[L.length-1];return{T,at:u=>{const x=cl(u)*T;let lo=0,hi=L.length-1;while(hi-lo>1){const m=(lo+hi)>>1;L[m]<=x?lo=m:hi=m}return V3.mix(P[lo],P[hi],(x-L[lo])/(L[hi]-L[lo]||1))}}};

const VS=`#version 300 es
precision highp float;precision highp int;precision highp isampler2D;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;layout(location=3)in vec3 aT;layout(location=4)in vec3 aC2;layout(location=5)in vec4 aI;layout(location=6)in vec4 aIC;
uniform mat4 uV,uP,uL;uniform vec4 uM;uniform isampler2D uT;uniform int uNT,uRows;uniform float uW[9],uS[9];uniform float uMixC;uniform bool uSh;uniform vec4 uBc[3],uBa[3],uBx[3],uRt[2];
out vec3 vP,vN,vO,vW;out vec4 vC;out vec2 vT;flat out float vR;out vec3 vL;
vec3 oc(vec2 e){vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));if(v.z<0.)v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.);return normalize(v);}
void main(){vec3 p=aP,n=aN,dn=vec3(0);
 for(int i=0;i<uNT;i++){float w=uW[i];if(abs(w)<.002)continue;ivec4 t=texelFetch(uT,ivec2(gl_VertexID&2047,(gl_VertexID>>11)+i*uRows),0);p+=vec3(t.xyz)*(uS[i]*w/2047.);if(!uSh){int q=t.w+32768;dn+=(oc(vec2(float((q>>8)-128),float((q&255)-128))/127.)-n)*min(w,1.);}}
 int rg=int(aT.z+.5);for(int i=0;i<3;i++){vec4 c=uBc[i],a=uBa[i],x=uBx[i];if(c.w<.001)continue;if(a.z>.5&&abs(float(rg)-a.z)>.5)continue;vec3 d=aP-c.xyz;float ds;vec3 dir;if(x.w>.5){float ax=dot(d,x.xyz);dir=d-x.xyz*ax;ds=abs(ax);}else{dir=d;ds=length(d);}float f=1.-smoothstep(c.w*.35,c.w,ds);if(x.w>.5)f*=1.-smoothstep(x.w-.5,x.w-.4,length(dir));p+=normalize(dir+1e-5)*a.x*f+n*a.y*f;}
 vO=aP*uM.w*max(aI.w,.0001);p=p*aI.w+aI.xyz;vec3 w=p*uM.w+uM.xyz;vW=w;
 if(uSh){gl_Position=uL*vec4(w,1);return;}
 vec4 v=uV*vec4(w,1);vP=v.xyz;vN=mat3(uV)*normalize(n+dn);vec3 cc=mix(aC.rgb,aC2,uMixC);for(int i=0;i<2;i++){if(uRt[i].w>.5&&abs(float(int(aT.z+.5))-uRt[i].w)<.5)cc=mix(cc,uRt[i].rgb,.78);}vC=vec4(mix(cc,aIC.rgb,aIC.a),aC.a);vT=aT.xy;vR=aT.z;vec4 l=uL*vec4(w+normalize(n+dn)*.02,1);vL=l.xyz*.5+.5;gl_Position=uP*v;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler3D;precision highp sampler2DShadow;
in vec3 vP,vN,vO,vW;in vec4 vC;in vec2 vT;flat in float vR;in vec3 vL;uniform sampler3D uN;uniform sampler2DShadow uD;uniform float uDet,uFade,uHi,uHiA,uTime,uGlow;uniform vec3 uPage;uniform bool uSh;uniform vec4 uHo[2],uHs[2];
layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;
float no(vec3 p){vec3 f=floor(p),u=p-f;u=u*u*(3.-2.*u);return texture(uN,(f+u+.5)/32.).r;}
void main(){
 for(int i=0;i<2;i++){if(uHo[i].w>.001){vec3 d=(vW-uHo[i].xyz)/uHs[i].xyz;if(dot(d,d)<uHo[i].w*uHo[i].w)discard;}}
 if(uSh){o0=vec4(1);return;}
 vec3 o=vO+40.;float t=vT.x,ao=vT.y,h=0.,mu=1.,rd=0.,pl=0.,n1=no(o*10.),n2=no(o*26.),n3=no(o*61.),gm=.72+.56*n2;
 float w1=max(1.-abs(t-1.),0.),w2=max(1.-abs(t-2.),0.),w3=max(1.-abs(t-3.),0.),w4=max(1.-abs(t-4.),0.);
 if(w1>.02){float wr=(n2-.5)*.9,q=no(o*6.3+vec3(wr,wr,-wr)),cp=smoothstep(.945,.99,1.-abs(2.*q-1.)),q2=no(o*13.+vec3(-wr,wr,wr)),c2=smoothstep(.94,.99,1.-abs(2.*q2-1.))*.6;cp=max(cp,c2)*smoothstep(.5,.72,no(o*3.1));h+=w1*(.0058*n1+.0042*n2+.0022*n3);mu+=w1*((n1-.5)*.26+(n2-.5)*.16+(n3-.5)*.10);rd+=w1*(cp*.16+max(n1-.6,0.)*.6);}
 if(w2>.02){float wv=.05*(n1-.5),a=o.x*.55+o.y*.83,b=o.y*.55-o.x*.83+wv,f1=no(vec3(a*5.,b*44.,o.z*30.)),f2=no(vec3(a*11.,b*105.,o.z*70.));h+=w2*(.0085*f1+.004*f2+.003*n2);mu+=w2*((f1-.5)*.5+(f2-.5)*.28+(n1-.5)*.25);pl+=w2*smoothstep(.7,.92,f1)*.3;}
 if(w3>.02){float q=no(o*17.),l=sqrt(abs(2.*q-1.)+.001);h+=w3*(.013*l+.0025*n3);mu+=w3*((l-.6)*.34+(n2-.5)*.14);}
 if(w4>.02){float q=no(o*37.);h+=w4*(.009*n1+.011*q+.004*n3);mu+=w4*((q-.5)*.55+(n1-.5)*.35);rd+=w4*smoothstep(.58,.8,n1)*.55;}
 float dk=min(uDet*1.1,1.);mu=sqrt(max(1.+(mu-1.)*dk,.2));rd=clamp(rd*dk,0.,.85);pl*=dk;
 vec3 c=vC.rgb*mu*(1.-vec3(.22,.62,.58)*rd);c+=(vec3(.88,.60,.54)-c)*pl;float gl=vC.a*mix(1.,gm,dk);
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(-vP);
 vec3 dx=dFdx(vP),dy=dFdy(vP);float hx=dFdx(h)*uDet,hy=dFdy(h)*uDet;vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);float gm2=length(g)/max(abs(det),1e-9);if(gm2>1e-5)n=normalize(n-g/max(abs(det),1e-9)*min(1.,.95/gm2)*.8);
 vec3 L=normalize(vec3(-.55,.80,.85)),lf=normalize(vec3(.75,-.05,.55)),lr=normalize(vec3(.55,.45,-.62)),l2=normalize(vec3(-.8,-.1,-.55));
 float sh=0.;for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1)*2.-1.;sh+=texture(uD,vec3(vL.xy+q*.0011,vL.z-.0025));}sh*=.25;if(vL.x<0.||vL.y<0.||vL.x>1.||vL.y>1.)sh=1.;
 c*=c;float nl=dot(n,L);vec3 d=max((nl+vec3(.32,.12,.10))/vec3(1.32,1.12,1.10),0.);float sr=sh*.7+.3,s2=sh*.72+.28,fl=max(dot(n,lf),0.),he=n.y*.5+.5,A=ao*(.35+.65*ao);vec3 am=vec3(.30+.26*he,.30+.26*he,.31+.27*he)*A;
 vec3 r=c*(d*vec3(sr,s2,s2)*vec3(1.78,1.66,1.5)+fl*vec3(.18,.19,.26)*A+am);
 float nv=max(dot(n,v),0.),f=1.-nv,f2=f*f,fr=f2*f2*f;vec3 hv=normalize(v+L);float nh=max(dot(n,hv),0.),p16=pow(nh,16.),p32=p16*p16,p128=pow(p32,4.),p512=pow(p128,4.);float sp=(p512*1.9*gl+p128*.75*gl+p32*.2+p16*.05)*gl*sh;
 vec3 R=reflect(-v,n);float bx=smoothstep(.25,.62,R.y)*smoothstep(-.55,-.15,R.x),b2=smoothstep(.55,.85,R.x)*smoothstep(-.5,.2,R.y);float rf=(bx*.2+b2*.11)*gl*gl*(.35+2.2*fr)*A*(.45+.55*sh);
 float rm=max(dot(n,lr),0.)*f2*A,rm2=max(dot(n,l2),0.)*f2*A;
 r+=sp*vec3(1.,.96,.9)+rf+rm*vec3(.75,1.05,1.35)*(.25+c)+rm2*.35*(.2+c);
 float lu=dot(r,vec3(.3,.56,.14));r=max(mix(vec3(lu),r,1.1),0.);
 float on=uHi>0.&&abs(vR-uHi)<.5?1.:0.;
 r=r*(r*.55+1.)/(r*(r*.55+.62)+.4)*.97;r=sqrt(clamp(r,0.,1.));
 if(uHiA>.001){float g2=dot(r,vec3(.3,.59,.11));vec3 q=mix(mix(vec3(g2),r,.25),uPage,.55);r=mix(r,mix(q,min(r*(1.06+.07*sin(uTime*5.)),1.),on),uHiA);}
 r=mix(r,vec3(1.,.25,.15),uGlow);
 o0=vec4(mix(r,uPage,uFade),1.);o1=vec4(n.xy*.5+.5,vR/32.,1.-uFade);}`;
const QV=`#version 300 es
out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;u=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const QF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D uC,uG,uZ;uniform vec2 uR;uniform vec3 uPage;uniform float uInk,uIw;
float z(vec2 p){float d=texture(uZ,p).r;return d>.99999?99.:2.*.5*40./(40.5-(d*2.-1.)*39.5);}
vec3 C(vec2 p){return texture(uC,p).rgb;}
void main(){vec2 e=1./uR;float z0=z(u);vec3 c=C(u);
 vec3 a=C(u+e*vec2(-1,-1)),b=C(u+e*vec2(1,-1)),d=C(u+e*vec2(-1,1)),f=C(u+e);vec3 l=vec3(.3,.59,.11);float A=dot(a,l),B=dot(b,l),D=dot(d,l),F=dot(f,l),M=dot(c,l),mn=min(M,min(min(A,B),min(D,F))),mx=max(M,max(max(A,B),max(D,F)));
 if(mx-mn>max(.04,mx*.1)){vec2 g=vec2(-((A+B)-(D+F)),(A+D)-(B+F));float k=1./(min(abs(g.x),abs(g.y))+max((A+B+D+F)*.03,.008));g=clamp(g*k,-5.,5.)*e;vec3 p=.5*(C(u+g*(1./3.-.5))+C(u+g*(2./3.-.5))),q=p*.5+.25*(C(u-g*.5)+C(u+g*.5));float lb=dot(q,l);c=lb<mn||lb>mx?p:q;}
 if(z0<90.){float m=0.;vec2 n0=texture(uG,u).xy;float s=uIw;vec2 w=e*s;
  for(int i=0;i<4;i++){vec2 k=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(1,1):vec2(1,-1);k*=w;float za=min(z(u+k),z0+.6),zb=min(z(u-k),z0+.6);m=max(m,clamp((za+zb-2.*z0-.018)*24.,0.,1.));vec2 na=texture(uG,u+k).xy-texture(uG,u-k).xy;if(za<z0+.5&&zb<z0+.5)m=max(m,clamp((length(na)-.36)*1.1,0.,.4));}
  m*=uInk*texture(uG,u).a;c*=vec3(1.-m*.62,1.-m*.8,1.-m*.8);}
 o=vec4(c,1);}`;

function inflate(buf){return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
async function load(gz){const ab=await inflate(gz),u=new Uint8Array(ab),n=new DataView(ab).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n))),B=u.subarray(4+n);
 const rd=(o,n,k)=>{const r=new Int32Array(n*k);for(let c=0;c<k;c++){const nb=B[o++];let a=0;for(let i=0;i<n;i++){let z=B[o+i];if(nb>1)z|=B[o+n+i]<<8;if(nb>2)z|=B[o+2*n+i]<<16;a+=(z>>>1)^-(z&1);r[i*k+c]=a}o+=n*nb}return r};
 const M={};for(const m of meta){const g={n:m.n,m};const p=rd(m.pos,m.n,3);g.P=new Float32Array(m.n*3);for(let i=0;i<m.n;i++)for(let k=0;k<3;k++)g.P[i*3+k]=m.lo[k]+p[i*3+k]*m.s/65535;g.N=new Int8Array(rd(m.nrm,m.n,2));g.C=new Uint8Array(rd(m.col,m.n,4));const tx=rd(m.tx,m.n,2),rg=m.reg!==undefined?rd(m.reg,m.n,1):null;g.T=new Uint8Array(m.n*4);for(let i=0;i<m.n;i++){g.T[i*4]=tx[i*2];g.T[i*4+1]=tx[i*2+1];g.T[i*4+2]=rg?rg[i]:0}
  if(m.col2!==undefined)g.C2=new Uint8Array(rd(m.col2,m.n,3));g.I=new Uint32Array(rd(m.idx,m.t*3,1));
  if(m.tg){const rows=Math.ceil(m.n/2048);g.rows=rows;g.X=new Int16Array(2048*rows*m.tg.length*4);g.keys=[];g.S=[];m.tg.forEach((t,j)=>{g.keys.push(t.k);g.S.push(t.s);const d=rd(t.d,m.n,3),q=rd(t.n,m.n,2),o=j*rows*2048*4;for(let i=0;i<m.n;i++){g.X[o+i*4]=d[i*3];g.X[o+i*4+1]=d[i*3+1];g.X[o+i*4+2]=d[i*3+2];g.X[o+i*4+3]=(((q[i*2]+128)<<8)|(q[i*2+1]+128))-32768}})}
  M[m.name]=g}return M}
const oct=(x,y)=>{x/=127;y/=127;let z=1-Math.abs(x)-Math.abs(y);if(z<0){const a=(1-Math.abs(y))*(x>=0?1:-1);y=(1-Math.abs(x))*(y>=0?1:-1);x=a}const l=Math.hypot(x,y,z);return[x/l,y/l,z/l]};

class Stage{
 constructor(cv,models,page){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('no webgl2');this.page=page;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pg=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,a));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,b));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
  this.A=pg(VS,FS);this.Q=pg(QV,QF);this.empty=gl.createVertexArray();
  const r=new Uint8Array(32768);let s=7;for(let i=0;i<r.length;i++){s=(s*1103515245+12345)&0x7fffffff;r[i]=s>>16}this.noise=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,this.noise);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,32,32,32,0,gl.RED,gl.UNSIGNED_BYTE,r);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,a,gl.LINEAR);
  this.sd=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.sd);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,1024,1024);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
  this.sf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.sd,0);gl.drawBuffers([gl.NONE]);
  this.S={};for(const k in models)this.S[k]=this.stat(models[k]);this.D=this.dyn(16000,60000);this.scale=1;this.w=0;this.list=[]}
 buf(d,t=this.gl.ARRAY_BUFFER,u=this.gl.STATIC_DRAW){const gl=this.gl,b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,u);return b}
 stat(g){const gl=this.gl,va=gl.createVertexArray();gl.bindVertexArray(va);const at=(i,d,n,t,nm)=>{this.buf(d);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,nm,0,0)};
  const N=new Int8Array(g.n*4);for(let i=0;i<g.n;i++){const q=oct(g.N[i*2],g.N[i*2+1]);N[i*4]=q[0]*127;N[i*4+1]=q[1]*127;N[i*4+2]=q[2]*127}
  const T=new Float32Array(g.n*3);for(let i=0;i<g.n;i++){T[i*3]=g.T[i*4]/60;T[i*3+1]=g.T[i*4+1]/255;T[i*3+2]=g.T[i*4+2]}
  at(0,g.P,3,gl.FLOAT,false);this.buf(N);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.BYTE,true,4,0);at(2,g.C,4,gl.UNSIGNED_BYTE,true);at(3,T,3,gl.FLOAT,false);if(g.C2)at(4,g.C2,3,gl.UNSIGNED_BYTE,true);this.buf(g.I,gl.ELEMENT_ARRAY_BUFFER);gl.bindVertexArray(null);
  const o={va,n:g.I.length,tex:null,keys:g.keys||[],S:g.S||[],rows:g.rows||0};if(g.X){o.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o.tex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16I,2048,g.rows*g.keys.length);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,2048,g.rows*g.keys.length,gl.RGBA_INTEGER,gl.SHORT,g.X);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST)}return o}
 dyn(nv,ni){const gl=this.gl,va=gl.createVertexArray();gl.bindVertexArray(va);const st=13,f=new Float32Array(nv*st),ix=new Uint32Array(ni),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,f.byteLength,gl.DYNAMIC_DRAW);[[0,3,0],[1,3,3],[2,4,6],[3,3,10]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st*4,o*4)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix.byteLength,gl.DYNAMIC_DRAW);gl.bindVertexArray(null);return{va,vb,ib,f,ix,nv:0,ni:0,st}}
 cells(n){const gl=this.gl;const P=[],I=[],a=10,b=6;for(let j=0;j<=b;j++)for(let i=0;i<a;i++){const t=j/b*Math.PI,f=i/a*6.2832;P.push(Math.sin(t)*Math.cos(f),Math.cos(t)*.5,Math.sin(t)*Math.sin(f))}for(let j=0;j<b;j++)for(let i=0;i<a;i++){const p=j*a+i,q=j*a+(i+1)%a;I.push(p,q,p+a,q,q+a,p+a)}
  const va=gl.createVertexArray();gl.bindVertexArray(va);this.buf(new Float32Array(P));for(const i of[0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)}this.buf(new Uint16Array(I),gl.ELEMENT_ARRAY_BUFFER);const d=new Float32Array(n*8),b2=this.buf(d,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW);for(const[i,o]of[[5,0],[6,16]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,o);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);return this.K={va,n:I.length,d,b:b2,c:0}}
 size(w,h,dpr){const gl=this.gl;const W=Math.round(w*dpr),Hh=Math.round(h*dpr);if(this.cv.width!==W||this.cv.height!==Hh){this.cv.width=W;this.cv.height=Hh}const q=Math.max(.5,this.scale),a=Math.round(W*q),b=Math.round(Hh*q);if(a===this.w&&b===this.h)return;this.w=a;this.h=b;
  if(this.tx)this.tx.forEach(t=>gl.deleteTexture(t));this.fb=this.fb||gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);this.tx=[gl.RGBA8,gl.RGBA8,gl.DEPTH_COMPONENT24].map((f,i)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,a,b);const l=i===0?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,l);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,l);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,i<2?gl.COLOR_ATTACHMENT0+i:gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);return t});gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1])}
 camera(t,d,yaw,pit,sx,sy,asp,roll=0){const cy=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);const f=[-s*cp,-sp,-cy*cp],e=V3.sub(t,V3.mul(f,d)),r0=V3.norm(V3.cross(f,[0,1,0])),u0=V3.cross(r0,f),cr=Math.cos(roll),sr=Math.sin(roll),r=V3.add(V3.mul(r0,cr),V3.mul(u0,sr)),u=V3.add(V3.mul(u0,cr),V3.mul(r0,-sr));
  this.V=new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-V3.dot(r,e),-V3.dot(u,e),V3.dot(f,e),1]);const k=1/Math.tan(.31),n=.5,F=40;this.P=new Float32Array([k/asp,0,0,0,0,k,0,0,-sx,-sy,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]);this.VP=m4mul(this.P,this.V);
  const L=V3.norm(V3.add(V3.add(V3.mul(r,-.55),V3.mul(u,.8)),V3.mul(f,-.85))),lx=V3.norm(V3.cross(L,[.01,1,.02])),ly=V3.cross(L,lx),R=this.sr||2.2,z=.5/R*1.2;this.Lm=new Float32Array([lx[0]/R,ly[0]/R,-L[0]*z,0,lx[1]/R,ly[1]/R,-L[1]*z,0,lx[2]/R,ly[2]/R,-L[2]*z,0,-V3.dot(lx,t)/R,-V3.dot(ly,t)/R,V3.dot(L,t)*z,1])}
 proj(p,w,h){const m=this.VP,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],q=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(x/q*.5+.5)*w,(.5-y/q*.5)*h]}
 draw(list,o){const gl=this.gl,{p,u}=this.A;gl.useProgram(p);gl.enable(gl.DEPTH_TEST);
  const D=this.D;if(D.ni){gl.bindBuffer(gl.ARRAY_BUFFER,D.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.f,0,D.nv*D.st);gl.bindVertexArray(D.va);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,D.ix,0,D.ni)}const K=this.K;if(K&&K.c){gl.bindBuffer(gl.ARRAY_BUFFER,K.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,K.d,0,K.c*8)}
  gl.uniformMatrix4fv(u.uV,false,this.V);gl.uniformMatrix4fv(u.uP,false,this.P);gl.uniformMatrix4fv(u.uL,false,this.Lm);gl.uniform1i(u.uT,0);gl.uniform1i(u.uN,1);gl.uniform1i(u.uD,2);gl.uniform3fv(u.uPage,this.page);gl.uniform1f(u.uTime,o.time);gl.uniform1f(u.uHi,o.hi||0);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_3D,this.noise);
  const go=sh=>{for(const it of list){if(it.fade>=.995||sh&&(it.fade>.5||it.cells))continue;const g=it.g;gl.uniform4f(u.uM,...(it.m||[0,0,0,1]));gl.uniform1f(u.uMixC,it.mix||0);gl.uniform1f(u.uDet,it.det??1);gl.uniform1f(u.uFade,it.fade||0);gl.uniform1f(u.uHiA,it.nohi?0:o.hiA||0);gl.uniform1f(u.uGlow,it.glow||0);const Z=Live.Z;gl.uniform4fv(u.uBc,it.bc||Z.b);gl.uniform4fv(u.uBa,it.ba||Z.b);gl.uniform4fv(u.uBx,it.bx||Z.b);gl.uniform4fv(u.uRt,it.rt||Z.r);gl.uniform4fv(u.uHo,it.ho||Z.r);gl.uniform4fv(u.uHs,it.hs||Z.s);gl.uniform1i(u.uNT,g.tex&&it.w?g.keys.length:0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,g.tex||this.dum());if(g.tex&&it.w){gl.uniform1i(u.uRows,g.rows);gl.uniform1fv(u.uS,new Float32Array(g.S));gl.uniform1fv(u.uW,new Float32Array(g.keys.map(k=>it.w[k]||0)))}
   gl.bindVertexArray(g.va);gl.vertexAttrib4f(2,.8,.1,.1,.6);gl.vertexAttrib3f(3,0,1,0);gl.vertexAttrib3f(4,.5,.5,.5);if(it.cells){gl.drawElementsInstanced(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0,g.c)}else{gl.vertexAttrib4f(5,0,0,0,1);gl.vertexAttrib4f(6,0,0,0,0);gl.drawElements(gl.TRIANGLES,it.dyn?it.to-it.from:g.n,gl.UNSIGNED_INT,it.dyn?it.from*4:0)}}};
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);gl.viewport(0,0,1024,1024);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.uSh,1);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,this.dumS());go(true);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,this.sd);gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);gl.viewport(0,0,this.w,this.h);gl.clearBufferfv(gl.COLOR,0,[...this.page,1]);gl.clearBufferfv(gl.COLOR,1,[.5,.5,0,0]);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.uSh,0);go(false);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,this.cv.width,this.cv.height);gl.disable(gl.DEPTH_TEST);gl.useProgram(this.Q.p);const q=this.Q.u;this.tx.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.uniform1i(q.uC,0);gl.uniform1i(q.uG,1);gl.uniform1i(q.uZ,2);gl.uniform2f(q.uR,this.w,this.h);gl.uniform1f(q.uInk,o.ink??.72);gl.uniform1f(q.uIw,Math.max(1,Math.round(this.w/this.cv.clientWidth*.9+.3)));gl.bindVertexArray(this.empty);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null)}
 dum(){if(this._d)return this._d;const gl=this.gl;this._d=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this._d);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16I,1,1);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST);return this._d}
 dumS(){if(this._s)return this._s;const gl=this.gl;this._s=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this._s);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,1,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST);return this._s}
 pick(x,y){const gl=this.gl,o=new Uint8Array(4),k=this.w/this.cv.clientWidth;gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);gl.readBuffer(gl.COLOR_ATTACHMENT1);gl.readPixels(Math.round(x*k),Math.round(this.h-y*k),1,1,gl.RGBA,gl.UNSIGNED_BYTE,o);return o[3]?Math.round(o[2]/255*32):-1}
}
/* ---- parts drawn fresh every frame: valves, chordae, clots, vessels */
class Build{
 constructor(D){this.D=D;this.reset()}
 reset(){this.D.nv=0;this.D.ni=0}
 grid(nu,nv,fn,c,t,reg=0,wrapU=false,wrapV=false,pole=null){const{f,ix,st}=this.D,b=this.D.nv,P=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)P.push(fn(i/(wrapU?nu:nu-1),j/(wrapV?nv:nv-1)));
  const at=(i,j)=>P[(wrapV?(j+nv)%nv:cl(j,0,nv-1))*nu+(wrapU?(i+nu)%nu:cl(i,0,nu-1))];
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=P[j*nu+i];let n=V3.cross(V3.sub(at(i+1,j),at(i-1,j)),V3.sub(at(i,j+1),at(i,j-1)));if(Math.hypot(...n)<1e-9&&pole)n=V3.sub(p,pole);n=V3.norm(n);const k=(b+j*nu+i)*st,q=typeof c==='function'?c(i/(nu-1),j/(nv-1)):c;f[k]=p[0];f[k+1]=p[1];f[k+2]=p[2];f[k+3]=n[0];f[k+4]=n[1];f[k+5]=n[2];f[k+6]=q[0];f[k+7]=q[1];f[k+8]=q[2];f[k+9]=q[3];f[k+10]=t;f[k+11]=q[4]??1;f[k+12]=reg}
  let m=this.D.ni;for(let j=0;j<(wrapV?nv:nv-1);j++)for(let i=0;i<(wrapU?nu:nu-1);i++){const a=b+j*nu+i,d=b+j*nu+(i+1)%nu,e=b+((j+1)%nv)*nu+i,g=b+((j+1)%nv)*nu+(i+1)%nu;ix[m++]=a;ix[m++]=d;ix[m++]=e;ix[m++]=d;ix[m++]=g;ix[m++]=e}this.D.ni=m;this.D.nv+=nu*nv}
 tube(P,R,c,t,s=7,reg=0){const F=[];let pu=[0,0,1];for(let i=0;i<P.length;i++){const d=V3.norm(V3.sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)]));let x=V3.cross(d,pu);if(Math.hypot(...x)<.05)x=V3.cross(d,[.3,1,.2]);x=V3.norm(x);const y=V3.cross(x,d);pu=y;F.push([x,y])}
  this.grid(s,P.length,(u,v)=>{const i=Math.round(v*(P.length-1)),a=-u*6.2832,r=typeof R==='function'?R(v):R;return V3.add(P[i],V3.add(V3.mul(F[i][0],Math.cos(a)*r),V3.mul(F[i][1],Math.sin(a)*r)))},c,t,reg,true)}
 blob(c,r,seed,col,t,amp=.16){const n=(a,b)=>Math.sin(a*3.1+seed)*Math.cos(b*2.7+seed*1.7)+.6*Math.sin(a*6.3-seed*2+b*5.1)+.4*Math.cos(b*9.7+a*8.3+seed);this.grid(22,13,(u,v)=>{const a=u*6.2832,b=v*Math.PI,s=1+amp*Math.sin(b)*n(Math.cos(a)*1.3,b+Math.sin(a));return[c[0]+Math.sin(b)*Math.cos(a)*r[0]*s,c[1]+Math.cos(b)*r[1]*s,c[2]+Math.sin(b)*Math.sin(a)*r[2]*s]},col,t,t===4&&col[0]<.45?12:0,true,false,c)}
 /* two-leaflet valve. o open 0..1, s scarring 0..1 */
 av(c,R,o,s,pm,ax,reg){const rx=mix(mix(.003,.010,s),mix(R*.72,R*.20,s),o),rz=mix(mix(R*.90,R*.55,s),mix(R*.80,R*.58,s),o),th=mix(.0062,.0185,s),A=[.91,.80,.66,.62],B=[.95,.89,.73,.42];const col=[0,1,2,3].map(i=>mix(A[i],B[i],s));
  const edge=f=>{const cx=Math.cos(f),sz=Math.sin(f),w=mix(.42+.58*Math.pow(Math.abs(cx),.8),.93+.07*Math.abs(cx),s),h=mix(mix(.074,.094,s),mix(.172,.168,s),o)*w;const bow=(1-o)*.014*(1-s)*Math.sign(cx)*-Math.sin(sz*1.5);return[cx*rx+bow*Math.abs(cx)*2,-h,sz*rz]};
  const mid=f=>{const cx=Math.cos(f),sz=Math.sin(f);const r=mix(mix(.64,.80,o),mix(.80,.84,o),s),h=mix(mix(.020,.088,o),.082,s)*(.5+.5*Math.abs(cx));return[cx*R*r,-h,sz*R*mix(.97,.86,s)]};
  const pt=(f,u)=>{const a=[Math.cos(f)*R*1.06,.004,Math.sin(f)*R*1.06],m=mid(f),e=edge(f),i=1-u;return[0,1,2].map(k=>i*i*a[k]+2*i*u*(m[k]*2-(a[k]+e[k])*.5)*.5+2*i*u*m[k]*.5+u*u*e[k])};
  const X=f=>V3.add(c,[f[0]+ax*f[1],f[1]-ax*f[0]*.3,f[2]]);
  this.grid(46,15,(a,b)=>{const f=-a*6.2832,k=Math.round(b*14);let u,sd;if(k<7){u=k/7;sd=1}else{u=(14-k)/7;sd=-1}if(k===7)sd=0;const p=pt(f,u),q=pt(f,Math.min(1,u+.04)),q0=pt(f,Math.max(0,u-.04)),g=pt(f+.05,u),g0=pt(f-.05,u);let n=V3.norm(V3.cross(V3.sub(q,q0),V3.sub(g,g0)));const nod=s*(.5*Math.sin(f*7+1)+.5*Math.sin(f*11+u*9))*.35;const roll=1+s*.75*ease((u-.72)/.28)+nod;const off=sd>0?th*(.5-.42*u):-th*roll;return X(V3.add(p,V3.mul(n,off*(sd?1:0))))},(a,b)=>{const u=b<.5?b*2:2-b*2,d=.86+.14*u;return[col[0]*d,col[1]*d*(1-.10*(1-u)*(1-s)),col[2]*d*(1-.14*(1-u)*(1-s)),col[3],b<.5?.95:.8]},mix(1,1.4,s),reg,true);
  const ct=mix(.0034,.0088,s),N=s>.5?10:10;for(let i=0;i<2;i++){const side=i?1:-1;for(let k=0;k<N;k++){const v=(k/(N-1)-.5)*2,f=(side>0?0:Math.PI)+v*1.25*side,e0=pt(f,k%3===1?.62:.90),e=[e0[0]+Math.cos(f)*th*1.25,e0[1]-th*.5,e0[2]+Math.sin(f)*th*1.25],P=pm[i],w=mix(.030,.016,s),b=[P[0]+v*w*.5,P[1]+.004+.012*(1-v*v),P[2]+v*w*-side*.9];const a=X(e),m=V3.mix(a,b,.5);m[0]+=side*.010*(1-s);const L=[];for(let j=0;j<6;j++){const t=j/5;L.push(V3.add(V3.add(V3.mul(a,(1-t)*(1-t)),V3.mul(m,2*t*(1-t))),V3.mul(b,t*t)))}this.tube(L,x=>ct*(1+.5*Math.pow(Math.abs(x-.5)*2,3))*(k%3===1?.8:1),[.93,.86,.74,.55],1,5,reg)}}}
 /* three-cusp valve on axis a, radius R */
 semi(c,a,R,o,col=[.91,.81,.68,.62]){const z=V3.norm(a),x=V3.norm(V3.cross(z,[0,0,1])),y=V3.cross(z,x);for(let k=0;k<3;k++){const f0=k*2.0944+.5;const W=(r,f,h)=>V3.add(c,V3.add(V3.add(V3.mul(x,Math.cos(f)*r),V3.mul(y,Math.sin(f)*r)),V3.mul(z,h)));
   this.grid(13,15,(s,b)=>{const kk=Math.round(b*14);let v=kk<7?kk/7:(14-kk)/7,sd=kk<7?1:-1;if(kk===7)sd=0;const q=s*2-1,f=f0+q*1.04,ah=.085*q*q*q*q-.045*(1-q*q),A=W(R*1.02,f,ah),cr=Math.abs(q),cf=f0+Math.sign(q)*1.04;const C=W(R*cr*.99+.002,cf,.085-.03*(1-cr)),O=W(R*(.80+.19*cr*cr),f,.105-.02*(1-cr)),E=V3.mix(C,O,o);const m=V3.mix(A,E,.5),bl=mix(.034,.012,o)*(1-q*q);const i=1-v,M=V3.add(m,V3.mul(z,-bl*1.3));const p=V3.add(V3.add(V3.mul(A,i*i),V3.mul(M,2*i*v)),V3.mul(E,v*v));const rad=V3.norm(V3.sub(W(1,f,0),c));return V3.add(p,V3.mul(V3.add(z,V3.mul(rad,-.5)),sd*.0042))},col,1,0)}}
}
return{V3,mix,cl,ease,cyc,cat,along,load,Stage,Build,Z:{b:new Float32Array(12),r:new Float32Array(8),s:new Float32Array([1,1,1,0,1,1,1,0])}}})();
