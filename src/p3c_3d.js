// ===== 3D 타몬: 둥근 도형을 매끄럽게 붙여서 빛과 그림자로 그리는 3D 엔진 =====
const R3={ok:false,cache:{},queue:[],busy:false,VER:"v5"};
(function(){
 const SZ=window.R3SZ||256;let gl,prog,tex,cv,uN,uYaw,uTex;
 const VS=`#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p;gl_Position=vec4(p,0,1);}`;
 const FS=`#version 300 es
precision highp float;precision highp sampler2D;
in vec2 uv;out vec4 o;uniform sampler2D uT;uniform int uN;uniform float uYaw;
vec4 T(int i,int j){return texelFetch(uT,ivec2(j,i),0);}
float sdE(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-5);}
float sdRC(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a;float l2=dot(ba,ba);float rr=r1-r2;float a2=l2-rr*rr;float il2=1./l2;vec3 pa=p-a;float y=dot(pa,ba);float z=y-l2;vec3 xv=pa*l2-ba*y;float x2=dot(xv,xv);float y2=y*y*l2;float z2=z*z*l2;float k=sign(rr)*rr*rr*x2;
 if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;return(sqrt(x2*a2*il2)+y*rr)*il2-r1;}
float sdRB(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sdTo(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
float prim(int i,vec3 p){vec4 a=T(i,0),b=T(i,1),r0=T(i,3);int t=int(a.w+.5);
 if(t==1)return sdRC(p,a.xyz,b.xyz,b.w,r0.w);vec4 r1=T(i,4),r2=T(i,5);vec3 q=p-a.xyz;q=vec3(dot(r0.xyz,q),dot(r1.xyz,q),dot(r2.xyz,q));
 if(t==0)return sdE(q,b.xyz);if(t==2)return sdRB(q,b.xyz,b.w);return sdTo(q,b.xy);}
float map(vec3 p,out vec3 col,out vec2 m){float d=1e5;col=vec3(1);m=vec2(0);
 for(int i=0;i<64;i++){if(i>=uN)break;vec4 bs=T(i,6);float db=length(p-bs.xyz)-bs.w;vec4 c=T(i,2);float k=c.w;
  if(k<-1e-4){if(db>.02)continue;}else if(db>d+k+.02)continue;
  float di=prim(i,p);vec2 mi=vec2(T(i,4).w,T(i,5).w);
  if(k>1e-4){float h=clamp(.5+.5*(d-di)/k,0.,1.);d=mix(d,di,h)-k*h*(1.-h);col=mix(col,c.rgb,h);m=mix(m,mi,h);}
  else if(k<-1e-4){float kk=-k;float h=clamp(.5-.5*(d+di)/kk,0.,1.);d=mix(d,-di,h)+kk*h*(1.-h);col=mix(col,c.rgb,h);m=mix(m,mi,h);}
  else if(di<d){d=di;col=c.rgb;m=mi;}}
 return d;}
float md(vec3 p){vec3 c;vec2 m;return map(p,c,m);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(md(p+e.xyy)-md(p-e.xyy),md(p+e.yxy)-md(p-e.yxy),md(p+e.yyx)-md(p-e.yyx)));}
float sha(vec3 ro,vec3 rd){float r=1.,t=.03;for(int i=0;i<22;i++){float h=md(ro+rd*t);r=min(r,10.*h/t);t+=clamp(h,.02,.2);if(r<.01||t>3.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<=5;i++){float h=.04*float(i);o+=(h-md(p+n*h))*s;s*=.7;}return clamp(1.-2.2*o,0.,1.);}
void main(){vec3 ta=vec3(0,-.12,0);vec3 ro=vec3(sin(uYaw)*5.,1.15,cos(uYaw)*5.);vec3 ww=normalize(ta-ro),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww);
 vec3 rd=normalize(uv.x*uu+uv.y*vv+4.0*ww);
 vec3 L=normalize(vec3(-.55,.9,.75));
 float t=0.;vec3 col;vec2 m;bool hit=false;
 for(int i=0;i<110;i++){vec3 p=ro+rd*t;float d=map(p,col,m);if(d<.0015){hit=true;break;}t+=d*.9;if(t>9.)break;}
 if(hit){vec3 p=ro+rd*t;vec3 n=nor(p);float dif=clamp(dot(n,L),0.,1.);float wrap=clamp(dot(n,L)*.55+.45,0.,1.);float s=sha(p+n*.01,L);float a=ao(p,n);
  float sky=.55+.45*n.y;float rim=pow(1.-clamp(dot(n,-rd),0.,1.),3.);vec3 h=normalize(L-rd);float sp=pow(clamp(dot(n,h),0.,1.),16.+m.x*90.)*(.08+m.x*.9);
  vec3 lin=col*(1.05*wrap*mix(.55,1.,s)+.38*sky*a*vec3(.9,.95,1.1))+vec3(1,.97,.9)*sp*s+rim*.3*a*vec3(.95,.97,1.);
  lin=mix(lin,col,m.y);lin=pow(lin,vec3(.95));o=vec4(clamp(lin,0.,1.),1.);return;}
 if(rd.y<0.){float tp=(-1.-ro.y)/rd.y;vec3 p=ro+rd*tp;float s=sha(p+vec3(0,.01,0),L);float d=md(p);float a=(1.-s)*.28+exp(-max(d,0.)*5.)*.32;a*=smoothstep(1.6,.6,length(p.xz));o=vec4(.12,.08,.3,a);return;}
 o=vec4(0);}`;
 try{cv=document.createElement("canvas");cv.width=cv.height=SZ;gl=cv.getContext("webgl2",{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false});if(!gl)return;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
  prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw gl.getProgramInfoLog(prog);
  gl.useProgram(prog);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(prog,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  uN=gl.getUniformLocation(prog,"uN");uYaw=gl.getUniformLocation(prog,"uYaw");uTex=gl.getUniformLocation(prog,"uT");R3.ok=true}catch(e){R3.ok=false;R3.err=String(e)}
 const hex=h=>{const c=parseInt(h.slice(1),16);return[(c>>16)/255,(c>>8&255)/255,(c&255)/255]};
 function rotCols(r){const [x,y,z]=(r||[0,0,0]).map(v=>v*Math.PI/180);const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);
  // R = Rz*Ry*Rx ; 역행렬(=전치)의 행 = R의 열
  const R=[[cz*cy,cz*sy*sx-sz*cx,cz*sy*cx+sz*sx],[sz*cy,sz*sy*sx+cz*cx,sz*sy*cx-cz*sx],[-sy,cy*sx,cy*cx]];return[[R[0][0],R[1][0],R[2][0]],[R[0][1],R[1][1],R[2][1]],[R[0][2],R[1][2],R[2][2]]]}
 R3.draw=function(P,yaw=-.3){const N=Math.min(P.length,64),d=new Float32Array(7*4*N);
  P.slice(0,N).forEach((q,i)=>{const o=i*28,c=hex(q.c),rc=rotCols(q.rot);let bc,br;
   if(q.t===1){bc=q.a.map((v,j)=>(v+q.b[j])/2);br=Math.hypot(q.a[0]-q.b[0],q.a[1]-q.b[1],q.a[2]-q.b[2])/2+Math.max(q.r1,q.r2)}else{bc=q.a;br=q.t===0?Math.max(...q.b):q.t===2?Math.hypot(...q.b)+0:q.b[0]+q.b[1]}
   d.set([...q.a,q.t,...q.b.slice(0,3),q.t===2?q.r1:(q.t===1?q.r1:0),...c,q.k,...rc[0],q.t===1?q.r2:0,...rc[1],q.g||0,...rc[2],q.em||0,...bc,br+.01],o)});
  gl.viewport(0,0,SZ,SZ);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,7,N,0,gl.RGBA,gl.FLOAT,d);
  gl.uniform1i(uTex,0);gl.uniform1i(uN,N);gl.uniform1f(uYaw,yaw);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);let u=cv.toDataURL("image/webp",.92);if(!u.startsWith("data:image/webp"))u=cv.toDataURL("image/png");return u};
})();

// ===== 모델 만들기 도구 =====
function MB(){const P=[];const o={P,
 E(a,r,c,k=.06,rot,g=.25,em=0){P.push({t:0,a,b:r,c,k,rot,g,em});return o},
 S(a,r,c,k=.06,g=.25,em=0){return o.E(a,[r,r,r],c,k,null,g,em)},
 C(a,b,r1,r2,c,k=.06,g=.25,em=0){P.push({t:1,a,b,r1,r2,c,k,g,em});return o},
 B(a,h,r,c,k=.04,rot,g=.2,em=0){P.push({t:2,a,b:h,r1:r,c,k,rot,g,em});return o},
 T(a,R,r,c,k=.04,rot,g=.25,em=0){P.push({t:3,a,b:[R,r,0],c,k,rot,g,em});return o},
 X(f){f(1);f(-1);return o},
 // 눈: 포켓몬처럼 여러 가지 모양
 eyes(x,y,z,s,st="oval",skin="#ffffff",o2={}){const ec=o2.c||"#1c1630";o.X(q=>{const ex=(o2.cx||0)+x*q;
  if(st==="happy"){o.C([ex-s*.5,y-s*.15,z],[ex,y+s*.28,z+.01],s*.14,s*.14,ec,0,.2).C([ex,y+s*.28,z+.01],[ex+s*.5,y-s*.15,z],s*.14,s*.14,ec,0,.2);return}
  if(st==="glow"){o.E([ex,y,z],[s*.5,s*.68,s*.3],o2.gc||"#fff27a",0,null,0,1);return}
  const r=st==="bead"?[s*.42,s*.48,s*.3]:[s*.5,s*.72,s*.32];o.E([ex,y,z-s*.12],r,ec,0,null,1);
  o.S([ex+s*.14,y+s*(st==="bead"?.16:.28),z+s*.1],s*(st==="bead"?.15:.19),"#ffffff",0,0,1);
  if(st==="sleepy")o.E([ex,y+s*.42,z-s*.02],[s*.64,s*.5,s*.4],skin,0,null,.2);
  if(st==="fierce")o.E([ex+q*s*.1,y+s*.58,z-s*.02],[s*.8,s*.42,s*.42],skin,0,[0,0,-q*24],.2)});return o},
 mouth(x,y,z,s,st="v"){const mc="#3a1a2a";
  if(st==="v")o.C([x-s*.35,y+s*.08,z-.01],[x,y-s*.06,z],s*.07,s*.07,mc,0).C([x,y-s*.06,z],[x+s*.35,y+s*.08,z-.01],s*.07,s*.07,mc,0);
  else if(st==="w"){[[-.55,.08,-.28,-.06],[-.28,-.06,0,.06],[0,.06,.28,-.06],[.28,-.06,.55,.08]].forEach(v=>o.C([x+s*v[0],y+s*v[1],z-.015],[x+s*v[2],y+s*v[3],z-.015],s*.06,s*.06,mc,0))}
  else if(st==="o")o.E([x,y,z-.02],[s*.14,s*.18,s*.08],mc,0);
  else if(st==="open"){o.E([x,y,z],[s*.32,s*.24,s*.2],"#7a2040",-0.004);o.E([x,y-s*.12,z-s*.08],[s*.18,s*.09,s*.12],"#ff7f9a",0)}
  else if(st==="smile"){const pts=[[-.4,.1],[-.2,-.05],[0,-.1],[.2,-.05],[.4,.1]];for(let i=0;i<4;i++)o.C([x+s*pts[i][0],y+s*pts[i][1],z-.01],[x+s*pts[i+1][0],y+s*pts[i+1][1],z-.01],s*.06,s*.06,mc,0)}
  return o},
 cheeks(x,y,z,s,c="#ff8aa6"){return o.X(q=>o.E([x*q,y,z],[s,s*.6,s*.25],c,.02,null,.1))}
};return o}
const zon=(cz,r,dx,dy)=>cz+r*Math.sqrt(Math.max(0,1-dx*dx/(r*r)-dy*dy/(r*r)));
const FIB=(n,i)=>{const y=1-(i+.5)/n*2,r=Math.sqrt(1-y*y),t=i*2.39996;return[Math.cos(t)*r,y,Math.sin(t)*r]};

const M3={
teddy(f){const C=["#c98f55","#f2b8c8","#aaa2d6"][f]||"#c98f55",L=shade(C,.45),m=MB();
 m.E([0,-.5,0],[.5,.46,.44],C,.1).X(s=>m.E([s*.27,-.9,.12],[.19,.12,.24],C,.06).E([s*.27,-.92,.34],[.11,.07,.04],L,0)).X(s=>m.C([s*.38,-.3,.05],[s*.6,-.55,.2],.14,.12,C,.07));
 m.E([0,-.5,.36],[.27,.25,.1],L,.05).B([.17,-.4,.41],[.09,.09,.03],.02,f?"#ffe58a":"#9fd3ff",0,[0,0,12]).E([-.08,-.6,.43],[.055,.055,.03],"#fff3d6",0);
 m.S([0,.2,0],.54,C,.14);
 if(f===1)m.X(s=>m.E([s*.2,.92,-.05],[.12,.38,.09],C,.05,[0,0,-s*12]).E([s*.2+s*.0,.9,.03],[.06,.27,.04],"#ffc4d4",0,[0,0,-s*12]));
 else if(f===2){m.X(s=>m.C([s*.3,.6,0],[s*.44,.98,-.02],.17,.03,C,.05).C([s*.31,.64,.1],[s*.41,.88,.07],.08,.02,"#ffc4d4",0));m.C([.35,-.75,-.32],[.75,-.25,-.35],.08,.06,C,.05).C([.75,-.25,-.35],[.68,.08,-.3],.06,.07,C,.05)}
 else m.X(s=>m.S([s*.42,.64,-.05],.18,C,.05).E([s*.42,.64,.11],[.1,.1,.04],L,0));
 m.E([0,.05,.44],[.22,.15,.14],L,.06).E([0,.13,.58],[.08,.055,.05],"#3a2420",0,null,.9);
 m.eyes(.2,.27,zon(0,.54,.2,.07),.13,"oval",C).mouth(0,-.02,.585,.22,f===2?"w":"v");
 m.X(s=>m.E([s*.13,-.1,.44],[.12,.08,.06],"#ff6b81",0,[0,0,s*20])).S([0,-.1,.48],.05,"#ff8fa0",0);return m.P},
kora(){const C="#ff9a3a",B="#ffe39a",m=MB();
 const tail=[[.32,-.82,-.25,.17],[.6,-.85,-.35,.15],[.85,-.72,-.32,.13],[.94,-.48,-.22,.11],[.85,-.28,-.14,.09],[.66,-.3,-.06,.075]];
 for(let i=0;i<tail.length-1;i++)m.C(tail[i].slice(0,3),tail[i+1].slice(0,3),tail[i][3],tail[i+1][3],i%2?"#ff6a2a":C,.04);
 m.E([0,-.58,-.05],[.48,.4,.46],C,.12).E([0,-.58,.28],[.3,.3,.14],B,.07);
 m.X(s=>m.C([s*.34,-.72,.1],[s*.5,-.93,.28],.12,.1,C,.06).S([s*.44,-.97,.42],.05,"#ffd27a",0).S([s*.55,-.97,.4],.05,"#ffd27a",0).S([s*.62,-.97,.32],.05,"#ffd27a",0));
 m.X(s=>m.C([s*.36,-.38,.18],[s*.56,-.62,.42],.1,.08,C,.06));
 m.E([0,.1,.12],[.6,.4,.46],C,.16).X(s=>m.S([s*.38,.36,.24],.19,C,.08));
 for(let i=0;i<7;i++){const a=(25+i*21.7)*Math.PI/180;m.C([0,.44,-.08],[Math.cos(a)*.48,.44+Math.sin(a)*.42,-.12],.07,.025,i%2?"#ffb52e":"#ffd23f",.03,.4)}
 m.E([0,.48,-.06],[.22,.14,.1],"#ffd23f",.05);
 m.eyes(.38,.4,zon(.24,.19,0,.04)+.02,.15,"oval",C).cheeks(.4,.05,.48,.08);
 m.mouth(0,.0,.57,.7,"smile");return m.P},
chairy(){const W="#c98b53",D="#9c6a3c",m=MB();
 m.B([0,.38,-.42],[.55,.42,.07],.07,W,0).X(s=>m.C([s*.46,-.2,-.42],[s*.46,.0,-.42],.07,.07,W,.03));
 m.E([-.12,.55,-.34],[.09,.08,.02],"#ff8fa3",0).E([.12,.55,-.34],[.09,.08,.02],"#ff8fa3",0).C([0,.42,-.34],[0,.42,-.34],.04,.04,"#ff8fa3",0);
 m.C([-.4,.3,-.34],[.4,.36,-.34],.012,.012,D,0).C([-.4,.15,-.34],[.4,.12,-.34],.012,.012,D,0);
 m.B([0,-.38,0],[.6,.22,.5],.12,W,0).B([0,-.1,.02],[.58,.08,.46],.08,"#ff7b8f",.03);
 m.X(s=>m.C([s*.45,-.58,.34],[s*.48,-.92,.38],.08,.09,W,.03).C([s*.45,-.58,-.34],[s*.48,-.92,-.38],.08,.09,D,.03).E([s*.48,-.95,.44],[.12,.07,.15],"#ffffff",.03));
 m.X(s=>m.C([s*.6,-.3,0],[s*.86,.0,.08],.07,.06,W,.04));
 m.eyes(.22,-.33,.505,.12,"oval",W).mouth(0,-.47,.51,.3,"open");return m.P},
closut(){const H="#7ea6ff",m=MB();
 m.E([0,-.22,0],[.55,.62,.5],H,.12).X(s=>m.S([s*.42,-.78,.14],.2,H,.1).S([s*.18,-.84,.3],.17,H,.1)).S([0,-.8,-.18],.22,H,.1);
 m.S([0,.4,0],.5,H,.12).E([0,.36,.42],[.3,.27,.28],"#1a1434",-0.03).T([0,.37,.4],.3,.05,"#5a7fe0",.03,[90,0,0]);
 m.eyes(.12,.38,.25,.13,"glow",H).E([0,.24,.26],[.06,.03,.02],"#fff27a",0,null,0,1);
 m.X(s=>m.C([s*.1,.1,.48],[s*.12,-.16,.5],.02,.02,"#ffffff",0).S([s*.12,-.18,.5],.035,"#ffffff",0));
 m.B([0,-.38,.46],[.24,.12,.05],.05,"#6a90ee",.02);
 m.X(s=>m.C([s*.48,-.05,.05],[s*.84,-.34,.16],.13,.11,H,.06).S([s*.88,-.4,.18],.1,"#ffd75e",.03));
 m.C([.3,-.84,.4],[.48,-.97,.46],.07,.07,"#ff9fbd",.02).B([-.48,-.9,.34],[.18,.06,.1],.04,"#ffd75e",.04,[0,0,10]);return m.P},
riple(f){const cols=["#b9a2ff","#ff92b5","#ffd84a","#fff2e0","#8fd0ff"],C=cols[f]||cols[0],m=MB();
 m.S([0,-.2,0],.58,C,0);for(let i=0;i<14;i++){const v=FIB(14,i);m.S([v[0]*.5,-.2+v[1]*.5,v[2]*.5],.2,C,.16)}
 m.X(s=>m.C([s*.2,-.62,0],[s*.24,-.9,.05],.045,.045,shade(C,-.35),0).E([s*.24,-.94,.1],[.1,.06,.13],shade(C,-.35),.02));
 m.C([0,.42,0],[.1,.62,.05],.045,.03,C,.03);
 const z=.69;m.eyes(.17,-.08,z,.13,"bead",C).mouth(0,-.24,z+.02,.16,"w").cheeks(.33,-.2,z-.04,.06);
 if(f===1)m.X(s=>m.E([s*.12,.5,0],[.16,.04,.08],"#3fbf6a",.02,[0,0,s*-20])).C([0,.5,0],[0,.66,0],.025,.02,"#2f8a46",0);
 if(f===2)m.E([.38,.32,.3],[.17,.17,.04],"#fff6b0",.0,[0,35,0]).T([.38,.32,.3],.16,.025,"#ffd200",0,[90,35,0]);
 if(f===3)m.S([0,.52,0],.1,"#ffffff",.0,.6).C([0,.52,0],[0,.74,0],.1,.01,"#ffffff",.05,.6);
 if(f===4)m.S([.32,.42,.1],.1,"#ffffff",0).S([.44,.45,.1],.12,"#ffffff",.05).S([.56,.42,.1],.09,"#ffffff",.05);
 return m.P},
krepa(){const m=MB();
 m.C([0,-.62,0],[0,.0,0],.42,.38,"#ff5e7e",0,.35).C([0,-.48,0],[0,-.18,0],.445,.415,"#fff4e8",0).T([0,-.42,0],.445,.02,"#ff8a65",0).T([0,-.24,0],.425,.02,"#ff8a65",0);
 [["#3fb7ff",-.2,-.32],["#ffcf3f",0,0],["#3fcf7a",.2,.32]].forEach(([c,x,dx])=>m.C([x,.22,0],[x+dx*.4,.82,0],.16,.03,c,.02,.35));
 m.X(s=>m.C([s*.38,-.22,0],[s*.78,-.02,.12],.1,.1,s>0?"#b07cff":"#ffcf3f",.03,.35).C([s*.18,-.82,0],[s*.2,-.96,.06],.12,.12,s>0?"#3fcf7a":"#3fb7ff",.03,.35));
 m.eyes(.15,.02,.37,.12,"fierce","#ff5e7e").mouth(0,-.1,.42,.2,"open");return m.P},
water(){const C="#4ebdff",F="#9ad8ff",m=MB();
 m.E([0,-.05,0],[.55,.48,.48],C,0,null,.5).E([0,-.25,.22],[.4,.25,.28],"#dcf6ff",.08);
 m.E([.72,.12,-.42],[.1,.28,.05],F,.05,[0,-40,-35],.5).E([.72,-.22,-.42],[.1,.28,.05],F,.05,[0,-40,35],.5);
 m.E([0,.45,-.08],[.07,.2,.2],F,.05).X(s=>m.E([s*.52,-.18,.12],[.05,.17,.12],F,.04,[0,0,s*40]));
 m.E([0,-.18,.48],[.1,.06,.06],"#ff9fb8",.02);
 m.S([-.16,.62,.05],.09,"#e6f8ff",0,.95).S([0,.7,0],.11,"#e6f8ff",0,.95).S([.16,.62,.05],.08,"#e6f8ff",0,.95);
 m.eyes(.22,.08,zon(0,.48,.22,.13)-.02,.14,"oval",C);return m.P},
flitty(){const C="#5fd6bd",m=MB();
 m.C([0,-.72,0],[0,-.08,.05],.5,.38,C,0).E([0,-.5,.34],[.3,.34,.12],"#dcfff6",.07);
 m.C([.25,-.86,-.3],[.7,-.86,-.5],.22,.1,C,.08).C([.7,-.86,-.5],[.98,-.6,-.48],.1,.02,"#a98bff",.04);
 m.S([0,.28,.12],.42,C,.14).E([0,.16,.47],[.17,.11,.1],"#ffffff",.05).E([0,.23,.56],[.06,.04,.03],"#2a1f3d",0,null,.9);
 m.X(s=>m.S([s*.09,.13,.56],.015,"#2a1f3d",0).S([s*.13,.17,.54],.015,"#2a1f3d",0).E([s*.46,-.52,.18],[.1,.28,.14],C,.06,[0,0,s*35]));
 [[.3,-.3,.4],[-.28,-.62,.42],[.36,-.75,.36],[-.32,.38,.36]].forEach(p=>m.E(p,[.07,.07,.025],"#a98bff",0));
 m.eyes(.18,.36,zon(.12,.42,.18,.08),.12,"oval",C).mouth(0,.08,.56,.18,"w");return m.P},
sandy(){const C="#f1c977",m=MB();
 m.S([0,-.45,0],.4,C,0).S([.2,-.35,.1],.28,C,.14).S([-.2,-.56,.14],.28,C,.14).S([.05,-.22,-.1],.28,C,.14).S([-.18,-.3,-.05],.25,C,.12);
 [[.25,-.5,.33],[-.3,-.35,.3],[.1,-.7,.36],[-.05,-.1,.3]].forEach(p=>m.S(p,.025,"#b88a3e",0));
 m.E([0,-.02,0],[.2,.07,.18],"#ffb8c8",.03).X(s=>m.C([s*.05,-.02,.15],[s*.12,.03,.05],.02,.02,"#e07a96",0));
 m.X(s=>m.C([s*.38,-.45,.12],[s*.55,-.58,.22],.06,.05,C,.04).C([s*.15,-.8,.05],[s*.17,-.97,.08],.06,.06,shade(C,-.2),0));
 m.eyes(.14,-.36,.42,.11,"bead",C).mouth(0,-.5,.44,.14,"v");return m.P},
sandycastle(){const C="#efc46c",m=MB();
 m.B([0,-.35,0],[.32,.6,.3],.05,C,0);[[-.24,-.22],[.24,-.22],[-.24,.22],[.24,.22]].forEach(([x,z])=>m.B([x,.32,z],[.07,.08,.07],.02,C,0));
 m.X(s=>{m.B([s*.56,-.55,0],[.2,.42,.2],.05,C,.04);m.B([s*.68,-.08,.12],[.05,.06,.05],.02,C,0).B([s*.44,-.08,.12],[.05,.06,.05],.02,C,0);m.B([s*.56,-.45,.2],[.05,.07,.05],.03,"#6a4a2a",-0.004)});
 m.C([0,.25,0],[0,.78,0],.015,.015,"#8a5a2a",0).B([.13,.68,0],[.12,.07,.01],.01,"#ff6b81",0);
 m.B([0,-.84,.3],[.1,.15,.1],.08,"#6a4a2a",-0.004);
 m.X(s=>m.E([s*.62,-.88,.24],[.06,.04,.03],"#ffb6c8",0));
 m.eyes(.13,-.12,.3,.12,"oval",C).mouth(0,-.36,.3,.26,"open");return m.P},
lopo(){const m=MB();
 m.E([0,-.32,0],[.48,.64,.46],"#fbf8ff",0,null,.8).E([0,.0,0],[.5,.36,.48],"#fff0f8",.15,null,.8);
 [[.25,-.15,.37,"#bfe6ff"],[-.3,-.45,.33,"#bfe6ff"],[.1,-.75,.36,"#bfe6ff"],[-.18,.18,.38,"#ffd6ec"]].forEach(p=>m.E(p.slice(0,3),[.08,.08,.03],p[3],0));
 const cr=[[-.42,.05],[-.27,.15],[-.12,.03],[.03,.15],[.18,.03],[.33,.14]];for(let i=0;i<5;i++)m.C([cr[i][0],cr[i][1],zon(0,.47,cr[i][0],0)-.01],[cr[i+1][0],cr[i+1][1],zon(0,.47,cr[i+1][0],0)-.01],.018,.018,"#a8a0c8",0);
 m.X(s=>m.E([s*.45,-.75,.15],[.13,.06,.16],"#7fd3a8",.03,[0,0,-s*20]).E([s*.2,-.96,.2],[.12,.05,.14],"#7fd3a8",.02));
 m.eyes(.15,-.12,.45,.12,"oval","#fbf8ff").mouth(0,-.3,.46,.16,"v");return m.P},
turtle(){const S="#2c63c9",C="#4aa8ff",m=MB();
 m.E([0,-.45,-.1],[.75,.42,.6],S,0,null,.5).T([0,-.6,-.1],.68,.06,"#ffe08a",.02);
 [[0,-.06,-.1],[.36,-.16,-.1],[-.36,-.16,-.1],[0,-.2,.28],[.3,-.3,.22],[-.3,-.3,.22],[0,-.18,-.45]].forEach(p=>m.E(p,[.16,.06,.14],"#5a8ff0",.02));
 m.C([0,-.4,.2],[0,.02,.42],.2,.2,C,.08).S([0,.15,.45],.32,C,.08);
 m.S([0,-.12,.64],.12,"#ffffff",.04).X(s=>m.S([s*.12,-.08,.6],.1,"#ffffff",.04)).S([0,-.27,.6],.09,"#ffffff",.04);
 m.X(s=>m.C([s*.07,.34,.69],[s*.22,.37,.63],.035,.025,"#f4f7ff",0).E([s*.75,-.66,.32],[.3,.06,.15],C,.05,[0,s*30,-s*15]).E([s*.56,-.76,-.62],[.2,.05,.12],C,.04,[0,-s*30,0]));
 m.eyes(.13,.23,.7,.11,"sleepy",C).mouth(0,.04,.74,.14,"v");return m.P},
acorn(){const m=MB();
 m.C([0,-.82,0],[0,-.28,0],.16,.42,"#c47a3c",0,.45).E([0,-.02,0],[.5,.28,.48],"#7a4a26",.05);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;m.S([Math.cos(a)*.38,.03,Math.sin(a)*.36],.07,"#8a5a32",.03)}
 m.C([0,.22,0],[.05,.42,0],.04,.03,"#4a2a10",0).E([.18,.42,0],[.15,.04,.08],"#5fcf6f",0,[0,0,-20]);
 m.X(s=>m.C([s*.36,-.38,.05],[s*.52,-.52,.14],.05,.045,"#c47a3c",.04).E([s*.12,-.95,.08],[.08,.05,.1],"#7a4a26",0));
 m.eyes(.15,-.32,.38,.1,"bead","#c47a3c").mouth(0,-.46,.37,.14,"v");return m.P},
dandy(){const m=MB();
 m.C([0,-.96,0],[0,-.32,0],.08,.12,"#4fbf5f",0).X(s=>m.E([s*.22,-.6,.05],[.2,.05,.08],"#6fd57a",.04,[0,0,-s*25]));
 m.S([0,.15,0],.34,"#ffffff",0);for(let i=0;i<18;i++){const v=FIB(18,i);m.S([v[0]*.4,.15+v[1]*.4,v[2]*.4],.12,"#f6f4ff",.05)}
 m.eyes(.12,.17,.45,.1,"bead","#ffffff").mouth(0,.04,.47,.12,"o");return m.P},
puddle(){const C="#4fa8ff",m=MB();
 m.E([0,-.9,0],[.85,.09,.65],C,0,null,.95).E([0,-.62,.1],[.38,.3,.32],C,.25,null,.95).C([0,-.3,.1],[0,.05,.1],.12,.02,"#9fd8ff",.05,.95);
 m.E([.45,-.8,.32],[.15,.03,.08],"#6fd57a",0,[0,30,0]);
 m.eyes(.14,-.56,.39,.11,"oval",C).mouth(0,-.72,.4,.18,"open");return m.P},
eraser(){const m=MB();
 m.B([0,-.52,0],[.55,.35,.3],.1,"#ff9fb8",0).B([.32,-.52,0],[.25,.36,.31],.1,"#7fb2ff",0);
 m.X(s=>m.C([s*.3,-.85,0],[s*.32,-.98,.05],.06,.06,"#c4466a",0));m.S([.75,-.96,.3],.04,"#ff9fb8",0).S([-.72,-.97,.2],.03,"#ff9fb8",0);
 m.eyes(.12,-.44,.31,.11,"fierce","#ff9fb8",{cx:-.22}).mouth(-.22,-.6,.31,.16,"v");return m.P},
pencil(){const m=MB();
 m.B([0,-.32,0],[.25,.5,.25],.07,"#ffcf3f",0,null,.4).C([0,.17,0],[0,.62,0],.24,.02,"#ffe0b8",0).C([0,.5,0],[0,.64,0],.07,.01,"#3a2a5a",0);
 m.B([0,-.84,0],[.26,.06,.26],.04,"#cfd4e0",0,null,.8).B([0,-.94,0],[.24,.05,.24],.05,"#ff9fb8",0);
 m.X(s=>m.C([s*.26,-.35,.05],[s*.45,-.5,.15],.04,.035,"#ffcf3f",.03));
 m.eyes(.1,-.15,.27,.1,"oval","#ffcf3f").mouth(0,-.3,.27,.14,"v");return m.P},
bell(){const m=MB();
 m.C([0,-.55,0],[0,.12,0],.6,.32,"#ffd23f",0,.9).T([0,-.62,0],.58,.08,"#ffb02e",.03,null,.9).T([0,.48,0],.12,.04,"#c48a00",.02,[90,0,0],.9).S([0,-.86,.12],.13,"#ff8a3d",0);
 m.eyes(.2,-.2,.46,.13,"happy","#ffd23f").mouth(0,-.38,.5,.24,"open").cheeks(.33,-.33,.48,.07);return m.P},
shroom(){const m=MB();
 m.C([0,-.95,0],[0,-.35,0],.3,.25,"#fff5e8",0).E([0,-.05,0],[.75,.42,.7],"#ff5e6e",.05,null,.5).E([0,-.2,0],[.6,.1,.55],"#ffe0c8",.03);
 [[0,.35,0,.12],[-.4,.18,.3,.1],[.4,.15,.32,.11],[.05,.1,.5,.08],[-.6,0,.0,.08],[.6,-.02,-.05,.07]].forEach(p=>m.S(p.slice(0,3),p[3],"#ffffff",.02));
 m.eyes(.12,-.55,.27,.1,"bead","#fff5e8").mouth(0,-.68,.28,.12,"v");return m.P},
pinecone(){const m=MB();
 m.E([0,-.38,0],[.45,.6,.42],"#8a5028",0);[-.75,-.5,-.25,0].forEach((y,r)=>{for(let i=0;i<5;i++){const a=(-60+i*30+r*15)*Math.PI/180;m.E([Math.sin(a)*.4,y,Math.cos(a)*.38],[.13,.07,.1],"#b8783e",.02,[-30,-a*57,0])}});
 m.E([0,-.35,.33],[.25,.18,.1],"#e9c69a",.05);m.C([0,.2,0],[0,.42,0],.04,.01,"#5fcf6f",0);
 m.eyes(.1,-.32,.42,.08,"bead","#e9c69a").mouth(0,-.43,.43,.1,"w");return m.P},
glowy(){const m=MB();
 m.S([0,-.25,0],.42,"#ffe14a",0,.3,.35).X(s=>m.E([s*.45,.1,-.2],[.32,.18,.05],"#e6f6ff",0,[0,-s*30,s*25],.8).C([s*.1,.15,.1],[s*.28,.5,.1],.025,.02,"#5a4a2a",0).S([s*.28,.52,.1],.06,"#ffe14a",0,.3,1));
 m.eyes(.15,-.18,.38,.12,"oval","#ffe14a").mouth(0,-.35,.4,.16,"v");return m.P},
onigiri(){const m=MB();
 m.E([0,.02,0],[.28,.28,.26],"#ffffff",0).E([-.38,-.62,0],[.34,.34,.28],"#ffffff",.35).E([.38,-.62,0],[.34,.34,.28],"#ffffff",.35);
 m.B([0,-.75,.15],[.26,.2,.16],.04,"#26364a",0,null,.6);[[.2,-.2,.24],[-.25,-.35,.25],[.05,0,.26]].forEach(p=>m.E(p,[.02,.035,.01],"#efe6c8",0));
 m.eyes(.15,-.3,.3,.11,"oval","#ffffff").mouth(0,-.44,.3,.18,"open");return m.P},
sakura(){const m=MB();
 for(let i=0;i<5;i++){const a=(90+i*72)*Math.PI/180;m.E([Math.cos(a)*.42,-.15+Math.sin(a)*.42,-.04],[.27,.18,.07],"#ffb0cc",.06,[0,0,a*57-90+90])}
 m.S([0,-.15,0],.28,"#ffe1ea",.04).C([0,-.55,-.05],[0,-.96,0],.04,.05,"#6fd57a",0).E([.14,-.82,0],[.12,.04,.06],"#6fd57a",0,[0,0,25]);
 m.eyes(.1,-.12,.25,.09,"happy","#ffe1ea").mouth(0,-.24,.27,.12,"w");return m.P},
dumpling(){const m=MB();
 m.E([0,-.62,0],[.7,.38,.55],"#fff4e0",0);for(let i=0;i<7;i++){const x=-.48+i*.16;m.S([x,-.3+Math.cos(x*2)*.04,0],.1,"#fff0d8",.08)}
 m.eyes(.22,-.56,.55,.13,"happy","#fff4e0").mouth(0,-.7,.55,.2,"w").cheeks(.4,-.66,.5,.07);return m.P},
lantern(){const m=MB();
 m.E([0,-.15,0],[.6,.55,.6],"#ff4d5e",0,null,.4,.15).B([0,.42,0],[.28,.06,.28],.05,"#ffc21a",0,null,.7).B([0,-.72,0],[.28,.06,.28],.05,"#ffc21a",0,null,.7);
 [0,45,-45].forEach(r=>m.T([0,-.15,0],.6,.012,"#c42a3e",0,[90,0,r]));m.C([0,-.78,0],[0,-.98,0],.05,.03,"#ffc21a",0).T([0,.56,0],.08,.025,"#c48a00",0,[90,0,0]);
 m.eyes(.2,-.08,.56,.13,"oval","#ff4d5e").mouth(0,-.28,.58,.22,"open");return m.P},
bubbletea(){const m=MB();
 m.C([0,-.88,0],[0,.12,0],.36,.45,"#f0d6b6",0,.7).E([0,.2,0],[.48,.12,.48],"#ffffff",.03,null,.7).C([.1,.25,0],[.26,.85,.05],.05,.05,"#ff6b81",0);
 for(let i=0;i<6;i++){const a=(200+i*28)*Math.PI/180;m.S([Math.cos(a)*.33,-.78,-Math.sin(a)*.33],.08,"#4a2f2a",0,.8)}
 m.eyes(.14,-.25,.43,.11,"oval","#f0d6b6").mouth(0,-.4,.43,.15,"v");return m.P},
pineapplecake(){const m=MB();
 m.B([0,-.55,0],[.55,.38,.45],.15,"#ffc04a",0).B([0,-.5,.42],[.3,.18,.04],.06,"#fff0b8",.03);
 [[-.15,-.25],[0,0],[.15,.25]].forEach(([dx,rz])=>m.C([dx*.6,-.2,0],[dx*2.2,.28,0],.08,.02,"#5fcf6f",.04));
 m.eyes(.15,-.45,.47,.1,"bead","#fff0b8").mouth(0,-.58,.48,.14,"w");return m.P},
nonla(){const m=MB();
 m.S([0,-.62,0],.36,"#9fc4ff",0).E([0,-.28,0],[.85,.05,.85],"#f2d488",0).E([0,-.16,0],[.55,.13,.55],"#f2d488",.15).E([0,.04,0],[.32,.15,.32],"#f2d488",.15).S([0,.24,0],.08,"#f2d488",.12).T([0,-.25,0],.5,.03,"#ff6b81",.0);
 m.X(s=>m.C([s*.15,-.9,0],[s*.16,-.98,.05],.07,.07,"#7aa8ff",0));m.eyes(.12,-.58,.33,.1,"bead","#9fc4ff").mouth(0,-.7,.33,.12,"v");return m.P},
pho(){const m=MB();
 m.E([0,-.42,0],[.72,.56,.72],"#ffffff",0,null,.6).B([0,.15,0],[1,.5,1],0,"#f2cf8a",-0.003).T([0,-.62,0],.66,.03,"#5f9bff",0);
 m.C([-.4,-.36,.1],[.3,-.35,-.2],.03,.03,"#fff6dc",0).C([-.3,-.53,-.3],[.35,-.52,.25],.03,.03,"#fff6dc",0).E([-.25,-.52,-.1],[.12,.02,.07],"#5fcf6f",0).E([.2,-.52,.1],[.1,.025,.1],"#ffb8a0",0);
 m.C([.2,-.32,-.05],[.55,.45,-.15],.025,.02,"#b07a46",0).C([.3,-.32,-.1],[.68,.4,-.2],.025,.02,"#b07a46",0);
 m.eyes(.22,-.55,.66,.15,"happy","#ffffff").mouth(0,-.72,.63,.22,"open");return m.P},
mango(){const m=MB();
 m.E([0,-.42,0],[.5,.56,.45],"#ffb42e",0,[0,0,-15],.5).E([.18,-.1,.05],[.3,.3,.3],"#ff7a2e",.3).E([.15,.28,0],[.2,.05,.1],"#5fcf6f",.02,[0,0,25]);
 m.eyes(.17,-.38,.42,.12,"fierce","#ffb42e").mouth(0,-.54,.43,.18,"open");return m.P},
tuktuk(){const m=MB();
 m.B([0,-.45,0],[.6,.35,.45],.15,"#3fc49a",0,null,.5).B([0,.15,0],[.66,.06,.5],.05,"#ffd23f",0).X(s=>m.C([s*.55,-.12,.4],[s*.55,.12,.4],.03,.03,"#ffd23f",0).S([s*.42,-.52,.45],.06,"#fff6a0",0,.3,1).T([s*.5,-.82,-.2],.14,.07,"#3a3550",0,[0,0,90]));
 m.T([0,-.82,.42],.14,.07,"#3a3550",0,[0,0,90]).B([0,-.28,.44],[.38,.15,.03],.05,"#d9f6ff",0,null,.9);
 m.eyes(.15,-.27,.48,.11,"oval","#d9f6ff").mouth(0,-.58,.46,.16,"v");return m.P},
coconut(){const m=MB();
 m.S([0,-.45,0],.52,"#8a5230",0).E([0,-.45,.38],[.3,.25,.16],"#fff8ec",.03);
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;m.E([Math.cos(a)*.3,.15,Math.sin(a)*.3],[.32,.04,.1],"#4fbf5f",.02,[0,-a*57,Math.cos(a)*-20+15])}
 m.eyes(.12,-.4,.52,.1,"oval","#fff8ec").mouth(0,-.54,.52,.14,"open");return m.P},
jeepney(){const m=MB();
 m.B([0,-.45,0],[.75,.32,.42],.12,"#ff8fc8",0,null,.5).B([0,-.5,0],[.77,.05,.44],.03,"#ffd23f",0).B([0,-.06,0],[.8,.05,.46],.04,"#b07cff",0).B([0,-.32,.41],[.4,.12,.03],.04,"#e6f6ff",0,null,.9);
 m.B([0,-.63,.43],[.25,.07,.03],.03,"#cfd4e0",0,null,.9).C([0,.0,.2],[0,.22,.2],.05,.01,"#ffd23f",0);
 m.X(s=>{m.T([s*.5,-.82,.3],.14,.07,"#3a3550",0,[0,0,90]);m.T([s*.5,-.82,-.3],.14,.07,"#3a3550",0,[0,0,90])});
 m.eyes(.15,-.32,.45,.1,"oval","#e6f6ff");return m.P},
starry(){const m=MB();m.S([0,-.38,0],.34,"#ffe14a",0,.6);
 [90,162,234,306,18].forEach(d=>{const a=d*Math.PI/180;m.C([0,-.38,0],[Math.cos(a)*.62,-.38+Math.sin(a)*.62,0],.3,.08,"#ffe14a",.08,.6)});
 m.eyes(.13,-.32,.32,.11,"oval","#ffe14a").mouth(0,-.47,.33,.18,"open").cheeks(.24,-.45,.29,.05);return m.P},
donut(){const m=MB();
 m.T([0,-.5,0],.42,.22,"#d9a06a",0,[90,0,0]).T([0,-.48,.06],.42,.19,"#ff9fcb",0,[90,0,0],.6);
 [[-.3,-.35,.22,"#3fd0ff",30],[.32,-.32,.22,"#ffd23f",-20],[-.4,-.62,.22,"#5fcf6f",60],[.4,-.6,.22,"#ffffff",10],[.0,-.85,.22,"#b07cff",80],[.25,-.82,.22,"#ff6b5e",-40]].forEach(p=>m.C([p[0]-.04,p[1],p[2]],[p[0]+.04,p[1]+.02,p[2]],.018,.018,p[3],0));
 m.eyes(.15,-.13,.24,.1,"bead","#ff9fcb").mouth(0,-.22,.22,.12,"v");return m.P},
baguette(){const m=MB();
 m.C([0,-.88,0],[0,.32,0],.25,.25,"#e2a85e",0,.35);[-.55,-.3,-.05].forEach(y=>m.C([-.15,y,.235],[.12,y+.12,.235],.035,.035,"#fff0d0",.01));
 m.E([0,.55,0],[.32,.08,.3],"#3a2f5a",.03,[0,0,-10]).S([0,.64,0],.04,"#3a2f5a",.02);
 m.eyes(.1,.12,.24,.09,"sleepy","#e2a85e").mouth(0,.0,.25,.1,"w");return m.P},
macaron(){const m=MB();
 m.E([0,-.75,0],[.6,.2,.55],"#9fe0c8",0).E([0,-.53,0],[.58,.07,.53],"#fffaf0",.02).E([0,-.28,0],[.62,.24,.56],"#ffa6c9",.02,null,.5);
 m.eyes(.18,-.22,.5,.1,"oval","#ffa6c9").mouth(0,-.33,.52,.14,"smile");return m.P},
cloudy(){const m=MB();
 m.S([0,-.25,0],.45,"#ffffff",0).S([-.45,-.4,0],.32,"#ffffff",.15).S([.45,-.4,0],.32,"#f4f6ff",.15).S([-.2,.1,-.05],.3,"#ffffff",.15).S([.25,.1,-.05],.33,"#ffffff",.15);
 m.eyes(.16,-.22,.43,.1,"bead","#ffffff").mouth(0,-.36,.45,.12,"o").cheeks(.3,-.32,.4,.06);return m.P},
candy(){const m=MB();m.S([0,-.4,0],.45,"#f6b8ff",0,.7);
 for(let i=0;i<16;i++){const v=FIB(16,i);if(v[2]>.75&&Math.abs(v[0])<.5&&v[1]<.4)continue;m.C([v[0]*.3,-.4+v[1]*.3,v[2]*.3],[v[0]*.6,-.4+v[1]*.6,v[2]*.6],.14,.06,["#f6b8ff","#ffd6f0","#c8b0ff","#b8f0ff"][i%4],.06,.7)}
 m.eyes(.14,-.34,.44,.11,"fierce","#f6b8ff").mouth(0,-.5,.45,.16,"open");return m.P},
pebble(){const m=MB();
 m.E([0,-.62,0],[.62,.36,.5],"#b4accb",0,null,.6).C([.1,-.28,0],[.12,-.12,0],.03,.025,"#3f9b5a",0).E([.22,-.1,0],[.12,.03,.06],"#5fcf6f",0,[0,0,-20]);
 m.eyes(.2,-.56,.46,.11,"sleepy","#b4accb").mouth(0,-.7,.48,.12,"v");return m.P},
sprout(){const m=MB();
 m.S([0,-.5,0],.45,"#8fe09a",0).C([0,-.1,0],[0,.12,0],.05,.04,"#3f9b5a",.03).X(s=>m.E([s*.22,.15,0],[.25,.07,.12],"#5fcf6f",.02,[0,0,-s*30]));
 m.eyes(.15,-.45,.4,.11,"bead","#8fe09a").mouth(0,-.6,.42,.16,"smile").cheeks(.28,-.56,.36,.06);return m.P},
player(){const m=MB();
 m.C([0,-.9,0],[0,-.35,0],.28,.3,"#3d7bff",0).X(s=>m.C([s*.12,-.95,.02],[s*.14,-.75,.02],.1,.1,"#2a3a7a",0).C([s*.3,-.45,.05],[s*.42,-.7,.1],.08,.07,"#3d7bff",.04));
 m.B([0,-.5,-.28],[.22,.25,.1],.08,"#ff6b5e",.02);m.S([0,.02,0],.34,"#ffd9b8",.06);
 m.E([0,.2,-.02],[.36,.16,.36],"#ff4d5e",.02).E([0,.16,.28],[.25,.04,.18],"#ff4d5e",0);
 m.eyes(.12,.0,.31,.09,"bead","#ffd9b8").mouth(0,-.12,.33,.1,"v");return m.P}
};
// 모델 키우기 (발은 땅에 그대로)
function scaleModel(P,s){const pt=v=>[v[0]*s,(v[1]+1)*s-1,v[2]*s];return P.map(p=>{const q={...p,a:pt(p.a)};if(p.t===1){q.b=pt(p.b);q.r1=p.r1*s;q.r2=p.r2*s}else{q.b=p.b.map(x=>x*s);if(p.r1!=null)q.r1=p.r1*s}return q})}
// 2D 그림을 3D로 바꿔 쓰기 (WebGL2가 안 되면 2D 그림을 그대로 써요)
const _mon2d=monSVG;
function monKey(sp,form){return sp+":"+(form||0)}
monSVG=function(sp,form=0){if(!R3.ok)return sp==="player"?`<svg viewBox="0 0 200 200"><circle cx="100" cy="70" r="34" fill="#ffd9b8"/><path d="M62 60a38 30 0 0 1 76 0Z" fill="#ff4d5e"/><rect x="70" y="102" width="60" height="70" rx="26" fill="#3d7bff"/></svg>`:_mon2d(sp,form);const k=monKey(sp,form),src=R3.cache[k];
 return`<img class="m3d" data-k="${k}" alt="" draggable="false" src="${src||"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="}">`};
try{const c=JSON.parse(localStorage.getItem("tinymon.3d")||"{}");if(c.v===R3.VER)Object.assign(R3.cache,c.m)}catch(e){}
let _r3save=null;
function r3pump(){if(R3.busy)return;const imgs=[...document.querySelectorAll("img.m3d")].filter(i=>!R3.cache[i.dataset.k]);if(!imgs.length)return;R3.busy=true;const k=imgs[0].dataset.k;
 setTimeout(()=>{try{const [sp,f]=k.split(":");const S=SPECIES[sp];R3.cache[k]=R3.draw(sp==="player"?scaleModel(M3.player(f),1.3):S.art==="gen"?scaleModel(GEN(S.gen),S.gen.sz||1.1):M3[S.art](+f))}catch(e){R3.cache[k]="data:image/svg+xml;utf8,"+encodeURIComponent(_mon2d(...k.split(":")))}
  document.querySelectorAll(`img.m3d[data-k="${k}"]`).forEach(i=>i.src=R3.cache[k]);R3.busy=false;
  clearTimeout(_r3save);_r3save=setTimeout(()=>{try{localStorage.setItem("tinymon.3d",JSON.stringify({v:R3.VER,m:R3.cache}))}catch(e){}},1500);requestAnimationFrame(r3pump)},16)}
if(R3.ok){new MutationObserver(()=>requestAnimationFrame(r3pump)).observe(document.documentElement,{childList:true,subtree:true})}
