// ===== 그림 도구 =====
let _gid=0;const GID=()=>"t"+(++_gid);
function shade(hex,a){let c=parseInt(hex.slice(1),16),r=c>>16,g=c>>8&255,b=c&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);return"#"+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
const OL=c=>shade(c,-.5);
function RG(id,c,cx=38,cy=30){return`<radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="78%"><stop offset="0" stop-color="${shade(c,.5)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.2)}"/></radialGradient>`}
function LG(id,a,b,v=1){return`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`}
const shadowE=(w=56,y=184)=>`<ellipse cx="100" cy="${y}" rx="${w}" ry="8" fill="#2a1a6a" opacity=".16"/>`;
function eye(x,y,s,k){const c="#2a1f3d";
 if(k==="happy")return`<path d="M${x-8*s} ${y+3*s}Q${x} ${y-8*s} ${x+8*s} ${y+3*s}" stroke="${c}" stroke-width="${4.2*s}" fill="none" stroke-linecap="round"/>`;
 if(k==="sleepy")return`<path d="M${x-8*s} ${y}Q${x} ${y+6*s} ${x+8*s} ${y}" stroke="${c}" stroke-width="${4*s}" fill="none" stroke-linecap="round"/>`;
 if(k==="dot")return`<ellipse cx="${x}" cy="${y}" rx="${4.5*s}" ry="${5.5*s}" fill="${c}"/><circle cx="${x+1.5*s}" cy="${y-2*s}" r="${1.6*s}" fill="#fff"/>`;
 return`<ellipse cx="${x}" cy="${y}" rx="${7.5*s}" ry="${9.5*s}" fill="${c}"/><ellipse cx="${x}" cy="${y+4*s}" rx="${5*s}" ry="${3.5*s}" fill="#5b4a8a" opacity=".6"/><circle cx="${x+2.6*s}" cy="${y-3.6*s}" r="${3.1*s}" fill="#fff"/><circle cx="${x-2.6*s}" cy="${y+3.6*s}" r="${1.4*s}" fill="#fff"/>`}
function mouth(x,y,s,k){const c="#3a1f3d";
 if(k==="w")return`<path d="M${x-7*s} ${y}q${3.5*s} ${5*s} ${7*s} 0q${3.5*s} ${5*s} ${7*s} 0" stroke="${c}" stroke-width="${2.8*s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(k==="open")return`<path d="M${x-8*s} ${y-1*s}Q${x} ${y+15*s} ${x+8*s} ${y-1*s}Z" fill="#7a2848" stroke="${c}" stroke-width="${2*s}" stroke-linejoin="round"/><path d="M${x-4.5*s} ${y+6*s}Q${x} ${y+2*s} ${x+4.5*s} ${y+6*s}Q${x} ${y+11*s} ${x-4.5*s} ${y+6*s}" fill="#ff8aa6"/>`;
 if(k==="o")return`<ellipse cx="${x}" cy="${y+2*s}" rx="${3.6*s}" ry="${4.5*s}" fill="#7a2848" stroke="${c}" stroke-width="${1.6*s}"/>`;
 if(k==="fang")return`<path d="M${x-8*s} ${y}Q${x} ${y+8*s} ${x+8*s} ${y}" stroke="${c}" stroke-width="${2.8*s}" fill="none" stroke-linecap="round"/><path d="M${x+2*s} ${y+3.4*s}l${2*s} ${4*s} ${2*s} ${-4.6*s}" fill="#fff" stroke="${c}" stroke-width="${1.2*s}" stroke-linejoin="round"/>`;
 if(k==="cat")return`<path d="M${x} ${y-3*s}v${3*s}M${x} ${y}q${-4*s} ${5*s} ${-8*s} ${1*s}M${x} ${y}q${4*s} ${5*s} ${8*s} ${1*s}" stroke="${c}" stroke-width="${2.6*s}" fill="none" stroke-linecap="round"/>`;
 return`<path d="M${x-6*s} ${y}Q${x} ${y+7*s} ${x+6*s} ${y}" stroke="${c}" stroke-width="${2.8*s}" fill="none" stroke-linecap="round"/>`}
const blush=(x1,x2,y,s=1,c="#ff7fa3")=>`<ellipse cx="${x1}" cy="${y}" rx="${8*s}" ry="${4.6*s}" fill="${c}" opacity=".5"/><ellipse cx="${x2}" cy="${y}" rx="${8*s}" ry="${4.6*s}" fill="${c}" opacity=".5"/>`;
function face(x,y,s=1,o={}){const g=(o.gap||17)*s;return eye(x-g,y,s,o.e)+eye(x+g,y,s,o.e)+(o.nob?"":blush(x-g-7*s,x+g+7*s,y+11*s,s,o.bc))+mouth(x,y+(o.my||10)*s,s,o.m)}
const spark=(x,y,s=1,c="#fff6a8")=>`<path d="M${x} ${y-9*s}Q${x+1.5*s} ${y-1.5*s} ${x+9*s} ${y}Q${x+1.5*s} ${y+1.5*s} ${x} ${y+9*s}Q${x-1.5*s} ${y+1.5*s} ${x-9*s} ${y}Q${x-1.5*s} ${y-1.5*s} ${x} ${y-9*s}Z" fill="${c}"/>`;
const gloss=(x,y,rx,ry,r=-25)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
function fuzz(cx,cy,r,n,amp){let d="";for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+.5)/n*Math.PI*2,a2=(i+1)/n*Math.PI*2;const p=(a,rr)=>`${(cx+Math.cos(a)*rr).toFixed(1)} ${(cy+Math.sin(a)*rr).toFixed(1)}`;d+=(i?"":"M"+p(a0,r))+"Q"+p(a1,r+amp)+" "+p(a2,r)}return d+"Z"}
function star5(cx,cy,R,r,rot=-90){let d="";for(let i=0;i<10;i++){const a=(rot+i*36)*Math.PI/180,rr=i%2?r:R;d+=(i?"L":"M")+(cx+Math.cos(a)*rr).toFixed(1)+" "+(cy+Math.sin(a)*rr).toFixed(1)}return d+"Z"}
const W=(defs,body)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;

// ===== 타몬 그림 =====
const ART={
teddy(f){const C=["#d9a066","#f7c6d3","#b9b2dd"][f]||"#d9a066",o=OL(C),g=GID(),m=GID();const ears=f===1?
 `<g stroke="${o}" stroke-width="3"><path d="M74 62C58 30 60 8 72 8c12 0 16 24 14 52Z" fill="url(#${g})"/><path d="M126 62c16-32 14-54 2-54-12 0-16 24-14 52Z" fill="url(#${g})"/></g><path d="M74 54c-8-20-6-36 0-36s8 18 8 34Z" fill="#ffd1dc"/><path d="M126 54c8-20 6-36 0-36s-8 18-8 34Z" fill="#ffd1dc"/>`
 :f===2?`<g stroke="${o}" stroke-width="3" stroke-linejoin="round"><path d="M60 70 62 26 92 52Z" fill="url(#${g})"/><path d="M140 70 138 26 108 52Z" fill="url(#${g})"/></g><path d="M66 58 67 38 82 52Z" fill="#ffc7d6"/><path d="M134 58 133 38 118 52Z" fill="#ffc7d6"/>`
 :`<g stroke="${o}" stroke-width="3"><circle cx="62" cy="56" r="19" fill="url(#${g})"/><circle cx="138" cy="56" r="19" fill="url(#${g})"/></g><circle cx="62" cy="56" r="9" fill="${shade(C,.35)}"/><circle cx="138" cy="56" r="9" fill="${shade(C,.35)}"/><path d="M128 44l6 6m0-6-6 6" stroke="${o}" stroke-width="2"/>`;
 return W(RG(g,C)+RG(m,shade(C,.45)),shadowE(50)+
 `<g stroke="${o}" stroke-width="3"><ellipse cx="72" cy="172" rx="20" ry="13" fill="url(#${g})"/><ellipse cx="128" cy="172" rx="20" ry="13" fill="url(#${g})"/><ellipse cx="100" cy="146" rx="44" ry="36" fill="url(#${g})"/><ellipse cx="54" cy="136" rx="14" ry="20" fill="url(#${g})" transform="rotate(30 54 136)"/><ellipse cx="146" cy="136" rx="14" ry="20" fill="url(#${g})" transform="rotate(-30 146 136)"/></g>
 <ellipse cx="72" cy="174" rx="9" ry="6" fill="${shade(C,.4)}"/><ellipse cx="128" cy="174" rx="9" ry="6" fill="${shade(C,.4)}"/>
 <rect x="112" y="140" width="20" height="18" rx="3" fill="${f===0?"#9fd3ff":"#ffe58a"}" stroke="${o}" stroke-width="1.6" stroke-dasharray="3 2.5" transform="rotate(-8 122 149)"/>
 <circle cx="92" cy="152" r="6.5" fill="#fff3d6" stroke="${o}" stroke-width="2"/><circle cx="90" cy="151" r="1.3" fill="${o}"/><circle cx="94" cy="153" r="1.3" fill="${o}"/>
 ${ears}<circle cx="100" cy="88" r="48" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 <path d="M100 42v26M100 150v28" stroke="${o}" stroke-width="2" stroke-dasharray="4 4" opacity=".55"/>
 <ellipse cx="100" cy="108" rx="21" ry="15" fill="url(#${m})" stroke="${o}" stroke-width="2"/>
 <path d="M94 100h12l-6 7Z" fill="#3a1f3d" stroke="#3a1f3d" stroke-width="2.5" stroke-linejoin="round"/>
 ${eye(80,88,1)}${eye(120,88,1)}${blush(64,136,104,1)}${mouth(100,108,1,f===2?"w":"smile")}
 <path d="M76 124c8 6 40 6 48 0l-4 10c-12 4-28 4-40 0Z" fill="#ff6b81" stroke="#c43a55" stroke-width="2"/><circle cx="100" cy="130" r="5" fill="#ff8fa0" stroke="#c43a55" stroke-width="2"/>
 ${gloss(76,62,12,6)}`)},
kora(){const C="#ffad4a",o=OL(C),g=GID(),b=GID(),t=GID();return W(RG(g,C)+RG(b,"#ffe9a0")+LG(t,"#ffc46b","#ff8a3d",0),shadowE(58)+
 `<path d="M140 160c36 6 52-18 40-40-10-18-34-12-30 4 3 11 16 10 16 2" fill="none" stroke="${o}" stroke-width="27" stroke-linecap="round"/><path d="M140 160c36 6 52-18 40-40-10-18-34-12-30 4 3 11 16 10 16 2" fill="none" stroke="url(#${t})" stroke-width="21" stroke-linecap="round"/>
 <path d="M162 158l4 9M176 146l9 4M180 124l9-3" stroke="#ff7a2e" stroke-width="6" stroke-linecap="round"/>
 <path d="M58 176c-6-30 6-62 42-64 36 2 48 34 42 64Z" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 <path d="M76 176c-2-22 6-42 24-42s26 20 24 42Z" fill="url(#${b})"/>
 <g fill="url(#${g})" stroke="${o}" stroke-width="3"><path d="M56 150c-14 6-22 18-18 26 12 2 22-6 26-14Z"/><path d="M144 150c14 6 22 18 18 26-12 2-22-6-26-14Z"/></g>
 <g fill="#ffd27a" stroke="${o}" stroke-width="2"><circle cx="36" cy="176" r="5"/><circle cx="44" cy="180" r="5"/><circle cx="164" cy="176" r="5"/><circle cx="156" cy="180" r="5"/><circle cx="70" cy="182" r="6"/><circle cx="82" cy="184" r="6"/><circle cx="118" cy="184" r="6"/><circle cx="130" cy="182" r="6"/></g>
 <ellipse cx="100" cy="82" rx="58" ry="44" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 <circle cx="100" cy="50" r="10" fill="#fff1a8" stroke="#ffcf3f" stroke-width="2"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M${100+Math.cos(a*Math.PI/180)*14} ${50+Math.sin(a*Math.PI/180)*14}l${Math.cos(a*Math.PI/180)*6} ${Math.sin(a*Math.PI/180)*6}" stroke="#ffdf5c" stroke-width="3" stroke-linecap="round"/>`).join("")}
 <circle cx="58" cy="80" r="6" fill="#ff8f3a" opacity=".6"/><circle cx="146" cy="70" r="5" fill="#ff8f3a" opacity=".6"/><circle cx="140" cy="96" r="4" fill="#ff8f3a" opacity=".6"/>
 ${eye(76,80,1.25)}${eye(124,80,1.25)}${blush(60,140,100,1)}<path d="M70 102Q100 122 130 102" stroke="#3a1f3d" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 ${gloss(72,54,14,7)}`)},
chairy(){const C="#c98b53",o=OL(C),g=GID(),k=GID();return W(LG(g,shade(C,.25),shade(C,-.15))+RG(k,"#ff7b8f"),shadowE(54)+
 `<g fill="url(#${g})" stroke="${o}" stroke-width="3"><rect x="58" y="136" width="14" height="38" rx="6"/><rect x="128" y="136" width="14" height="38" rx="6"/></g>
 <g fill="#fff" stroke="${o}" stroke-width="2.5"><ellipse cx="62" cy="178" rx="14" ry="8"/><ellipse cx="138" cy="178" rx="14" ry="8"/></g><path d="M50 176h24M126 176h24" stroke="#ff9fb3" stroke-width="3"/>
 <path d="M56 26Q100 8 144 26L150 120H50Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M64 50c14 4 22-2 40 2s28-4 32 0M66 104c20-4 40 4 66-2" stroke="${o}" stroke-width="1.8" fill="none" opacity=".35"/>
 <path d="M100 42c-6-8-18-2-12 8l12 10 12-10c6-10-6-16-12-8Z" fill="#ff8fa3" stroke="${o}" stroke-width="2"/>
 ${face(100,80,1.15,{m:"open",gap:20})}
 <path d="M44 124Q100 112 156 124L160 146Q100 160 40 146Z" fill="url(#${k})" stroke="#c43a55" stroke-width="3" stroke-linejoin="round"/>
 <circle cx="80" cy="134" r="3" fill="#c43a55"/><circle cx="100" cy="132" r="3" fill="#c43a55"/><circle cx="120" cy="134" r="3" fill="#c43a55"/>
 <g fill="url(#${g})" stroke="${o}" stroke-width="3"><path d="M50 98c-18-2-30-14-28-26 10-4 22 4 28 14Z"/><path d="M150 98c18-2 30-14 28-26-10-4-22 4-28 14Z"/></g>
 ${gloss(76,32,14,5,-10)}`)},
closut(){const C="#7ea6ff",o=OL(C),g=GID(),y=GID();return W(RG(g,C)+RG(y,"#ffd75e"),shadowE(64)+
 `<path d="M150 150c18 4 26 18 22 30" stroke="#5c3fa8" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M150 150c18 4 26 18 22 30" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" stroke-dasharray="7 7"/>
 <path d="M28 178c-6-28 10-50 30-56-4-30 20-56 44-56s50 22 44 54c22 4 34 30 28 58Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M70 116c-4-30 10-46 32-46s34 18 30 46c-6 12-56 12-62 0Z" fill="#2c2457"/>
 <path d="M66 118c4 10 64 10 70 0" stroke="${o}" stroke-width="3" fill="none"/>
 ${eye(88,98,1.1)}${eye(116,98,1.1)}<ellipse cx="80" cy="110" rx="6" ry="3" fill="#ff7fa3" opacity=".6"/><ellipse cx="124" cy="110" rx="6" ry="3" fill="#ff7fa3" opacity=".6"/>
 <path d="M26 150c18-14 40-14 52 2l-8 20c-14-10-30-8-42 0Z" fill="url(#${y})" stroke="#c9961e" stroke-width="3" stroke-linejoin="round"/><path d="M36 150l6 18M50 146l4 20M64 148l2 18" stroke="#ff8f3a" stroke-width="3"/>
 <path d="M96 140h40l6 28H92Z" fill="#ff9fb8" stroke="#d65f80" stroke-width="3" stroke-linejoin="round"/><circle cx="116" cy="152" r="4" fill="#fff"/>
 <path d="M86 68c8-14 26-14 34 0" stroke="${shade(C,.4)}" stroke-width="4" fill="none" stroke-linecap="round"/><line x1="96" y1="122" x2="96" y2="136" stroke="#fff" stroke-width="3"/><line x1="108" y1="122" x2="108" y2="134" stroke="#fff" stroke-width="3"/>
 <circle cx="160" cy="50" r="8" fill="#e9f6ff" stroke="#9fd0ff" stroke-width="2"/><circle cx="176" cy="34" r="5" fill="#e9f6ff" stroke="#9fd0ff" stroke-width="2"/>${spark(40,56,.8,"#cde7ff")}
 ${gloss(90,74,12,5)}`)},
riple(f){const cols=["#c6b2ff","#ff9fbd","#ffe066","#fff6ea","#9fd8ff"],C=cols[f]||cols[0],o=OL(C),g=GID();
 const acc=[`<path d="M100 36c-6-14 4-22 12-18-2 8-6 12-12 18Z" fill="${shade(C,-.15)}" stroke="${o}" stroke-width="2"/>`,
 `<path d="M86 38c6-8 22-8 28 0-8 6-20 6-28 0Z" fill="#3fbf6a" stroke="#1f8a46" stroke-width="2"/><path d="M100 36v-10" stroke="#1f8a46" stroke-width="3" stroke-linecap="round"/>`,
 `<circle cx="132" cy="44" r="12" fill="#fff6b0" stroke="#e0b800" stroke-width="2"/><path d="M132 32v24M120 44h24M124 36l16 16M140 36l-16 16" stroke="#ffd200" stroke-width="2"/>`,
 `<path d="M100 22c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24Z" fill="#fff" stroke="#c9c0e0" stroke-width="2"/>`,
 `<path d="M118 40a9 9 0 0 1 16-6 8 8 0 0 1 12 6 7 7 0 0 1-2 14h-24a7 7 0 0 1-2-14Z" fill="#fff" stroke="#9fc8ef" stroke-width="2"/>`][f]||"";
 const dots=f===1?[[70,90],[132,84],[80,140],[124,134],[104,150],[62,118]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="2.4" ry="3.6" fill="#fff6b0"/>`).join(""):"";
 return W(RG(g,C),shadowE(46)+
 `<g stroke="${o}" stroke-width="3"><path d="M84 150v24" /><path d="M116 150v24"/></g><g fill="${shade(C,-.25)}" stroke="${o}" stroke-width="3"><ellipse cx="80" cy="178" rx="13" ry="8"/><ellipse cx="120" cy="178" rx="13" ry="8"/></g>
 <path d="${fuzz(100,104,54,24,9)}" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="${fuzz(100,104,40,18,5)}" fill="none" stroke="${shade(C,.5)}" stroke-width="2" opacity=".7"/>
 <path d="M96 52c-4-10 8-16 12-8" stroke="${o}" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${acc}${dots}${face(100,104,1.2,{m:"w",gap:18})}${gloss(76,76,12,6)}`)},
krepa(){const g=GID();const crayon=(x,y,w,h,c,rot)=>`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${OL(c)}" stroke-width="2.5"/><rect x="${x}" y="${y+h*.28}" width="${w}" height="${h*.44}" fill="${shade(c,.6)}" stroke="${OL(c)}" stroke-width="2"/><path d="M${x+3} ${y+h*.5}l${w/6} -4 ${w/6} 4 ${w/6} -4 ${w/6} 4 ${w/6} -4" stroke="${c}" stroke-width="2" fill="none"/></g>`;
 return W(LG(g,"#ff8a65","#ff5e7e"),shadowE(56)+
 `<path d="M30 60c6-8 14 4 20-4M154 40l8 8m0-8-8 8M166 92c4-4 8 4 12 0" stroke="#7a6bff" stroke-width="3" fill="none" stroke-linecap="round"/>${spark(40,90,.7,"#ffd23f")}
 ${crayon(54,160,30,20,"#3fb7ff",-8)}${crayon(116,160,30,20,"#3fcf7a",8)}
 ${crayon(22,108,44,20,"#ffcf3f",-30)}${crayon(134,108,44,20,"#b07cff",30)}
 <path d="M66 70L100 20 134 70Z" fill="url(#${g})" stroke="#c43a55" stroke-width="3" stroke-linejoin="round"/><path d="M92 32l8-12 8 12Z" fill="#c43a55"/>
 <rect x="60" y="66" width="80" height="102" rx="14" fill="url(#${g})" stroke="#c43a55" stroke-width="3"/>
 <rect x="60" y="90" width="80" height="56" fill="#fff4e8" stroke="#c43a55" stroke-width="2.5"/>
 <path d="M62 140l8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 6 4" stroke="#ff8a65" stroke-width="2.5" fill="none"/>
 ${face(100,108,1,{m:"fang",gap:16})}
 <path d="M66 80h20M114 80h20M70 158h60" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`)},
water(){const C="#4fc3ff",o=OL(C),g=GID(),f=GID();return W(RG(g,C)+LG(f,"#a9e6ff","#4fa8ff",0),shadowE(52)+
 `<path d="M138 104c20-30 44-30 50-20-6 12-6 28 0 40-6 10-30 10-50-20Z" fill="url(#${f})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/><path d="M150 100c10-10 22-14 30-12M150 108c10 8 22 12 30 10" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/>
 <path d="M84 54c6-20 26-24 36-14-14 2-22 8-24 18Z" fill="url(#${f})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <ellipse cx="96" cy="106" rx="62" ry="52" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 <path d="M44 126c16 26 80 30 104 2-8 24-34 34-54 34-24 0-44-14-50-36Z" fill="#c9f0ff" opacity=".9"/>
 <path d="M120 70c8 12 10 26 6 40M134 80c4 10 4 20 2 28" stroke="#2f8fe0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
 <path d="M70 140c-10 14-8 26 2 30 6-8 6-20-2-30Z" fill="url(#${f})" stroke="${o}" stroke-width="2.5"/>
 <circle cx="70" cy="40" r="9" fill="#e6f8ff" stroke="#8fd3ff" stroke-width="2"/><circle cx="90" cy="28" r="7" fill="#e6f8ff" stroke="#8fd3ff" stroke-width="2"/><circle cx="54" cy="28" r="6" fill="#e6f8ff" stroke="#8fd3ff" stroke-width="2"/>
 ${face(86,102,1.2,{m:"o",gap:17})}${gloss(64,74,14,7)}`)},
flitty(){const C="#62dcc2",o=OL(C),g=GID();return W(RG(g,C),shadowE(54)+
 `<path d="M118 164c20 0 38-6 46-20l18 6-6-18c4-4 2-10-4-10-10 14-30 22-54 24Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M60 170c-14-40-8-100 40-110 44 4 52 64 36 110Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M78 168c-6-26-2-58 22-60 24 2 28 34 22 60Z" fill="#d8fff4"/>
 <path d="M60 130c-18 2-30 14-30 24 12 4 24-4 32-14Z" fill="url(#${g})" stroke="${o}" stroke-width="3"/><path d="M140 130c18 2 30 14 30 24-12 4-24-4-32-14Z" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 ${[[74,72],[128,78],[66,104],[136,108]].map(p=>`<path d="${star5(p[0],p[1],5,2.2)}" fill="#a98bff"/>`).join("")}
 ${face(100,92,1.15,{m:"cat",gap:16,my:12})}
 <g fill="#2a6b60"><circle cx="86" cy="106" r="1.8"/><circle cx="82" cy="110" r="1.8"/><circle cx="114" cy="106" r="1.8"/><circle cx="118" cy="110" r="1.8"/></g>
 ${gloss(80,72,11,6)}`)},
sandy(){const C="#f2cc7a",o=OL(C),g=GID();return W(RG(g,C),shadowE(40)+
 `<g stroke="${o}" stroke-width="3" stroke-linecap="round"><path d="M86 160l-6 18M114 160l6 18"/></g><g fill="${shade(C,-.1)}" stroke="${o}" stroke-width="2.5"><ellipse cx="78" cy="180" rx="9" ry="5"/><ellipse cx="122" cy="180" rx="9" ry="5"/></g>
 <path d="M58 110l14-40 40-12 34 22 6 44-22 36-46 4-26-24Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M72 70l20 26 54-16M92 96l-34 14M92 96l-10 64" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>
 ${[[70,130],[132,128],[120,152],[80,90],[134,96],[100,150]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#c99a3e"/>`).join("")}
 <path d="M86 58c4-18 26-20 32-4-10-4-22-2-32 4Z" fill="#ffb6c8" stroke="#e07a96" stroke-width="2"/><path d="M96 54l2-10M104 52l4-8M110 54l6-6" stroke="#e07a96" stroke-width="2"/>
 ${face(102,112,1,{m:"smile",gap:15})}${spark(150,60,.6)}`)},
sandycastle(){const C="#efc46e",o=OL(C),g=GID();const tower=(x,w,top,h)=>`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="url(#${g})" stroke="${o}" stroke-width="3"/><path d="M${x-3} ${top}h${w+6}v-10h-${(w+6)/5}v6h-${(w+6)/5}v-6h-${(w+6)/5}v6h-${(w+6)/5}v-6h-${(w+6)/5}Z" fill="url(#${g})" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`;
 return W(RG(g,C),shadowE(70)+
 `<path d="M30 180h140" stroke="${o}" stroke-width="3"/>${tower(26,36,96,84)}${tower(138,36,96,84)}${tower(62,76,62,118)}
 <path d="M100 52V20" stroke="#8a5a2a" stroke-width="3"/><path d="M100 20l26 8-26 8Z" fill="#ff6b81" stroke="#c43a55" stroke-width="2" stroke-linejoin="round"/>
 <path d="M38 124a6 6 0 0 1 12 0v12H38ZM150 124a6 6 0 0 1 12 0v12h-12Z" fill="#a8742e"/>
 <path d="M86 180v-20a14 14 0 0 1 28 0v20Z" fill="#8a5a2a" stroke="${o}" stroke-width="3"/>
 ${face(100,100,1.2,{m:"open",gap:17})}
 <path d="M40 160c4-6 12-6 14 0M146 160c4-6 12-6 14 0" stroke="#ffb6c8" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${[[74,140],[126,146],[44,108],[156,104],[80,76],[122,78]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#b8863a"/>`).join("")}
 <path d="${star5(70,158,7,3)}" fill="#ffd23f" stroke="#d9a800" stroke-width="1.5"/>`)},
lopo(){const g=GID(),p=GID();return W(`<radialGradient id="${g}" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4f0ff"/><stop offset="1" stop-color="#cfd9ff"/></radialGradient>`+LG(p,"#ffd6ec","#bfe6ff",0),shadowE(46)+
 `<ellipse cx="80" cy="176" rx="11" ry="7" fill="#7fd3a8" stroke="#3f9b72" stroke-width="2.5"/><ellipse cx="120" cy="176" rx="11" ry="7" fill="#7fd3a8" stroke="#3f9b72" stroke-width="2.5"/>
 <path d="M100 38c34 0 56 46 56 82 0 34-24 56-56 56s-56-22-56-56c0-36 22-82 56-82Z" fill="url(#${g})" stroke="#9aa6e0" stroke-width="3"/>
 <path d="M52 92l14 8 12-10 12 10 12-10 12 10 14-10 14 8" stroke="#9aa6e0" stroke-width="3" fill="none" stroke-linejoin="round"/>
 <path d="M54 88c6-30 24-50 46-50s40 20 46 50l-12 6-14-10-12 10-12-10-12 10-14-10Z" fill="url(#${p})" opacity=".7"/>
 ${[[70,140],[134,136],[118,160],[60,118]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#bfe6ff"/>`).join("")}
 ${face(100,124,1.1,{m:"smile",gap:16,e:"round"})}${spark(156,58,.8)}${spark(40,70,.6,"#ffd6ec")}${spark(164,140,.5,"#bfe6ff")}${gloss(78,64,10,14,20)}`)},
turtle(){const C="#4aa8ff",o=OL(C),g=GID(),s=GID();return W(RG(g,C)+RG(s,"#2b62c8"),shadowE(70)+
 `<g fill="url(#${g})" stroke="${o}" stroke-width="3"><path d="M50 150c-26 4-40 20-36 30 16 4 32-6 44-18Z"/><path d="M150 150c26 4 40 20 36 30-16 4-32-6-44-18Z"/><ellipse cx="70" cy="178" rx="16" ry="8"/><ellipse cx="130" cy="178" rx="16" ry="8"/></g>
 <path d="M34 152c0-48 30-76 66-76s66 28 66 76Z" fill="url(#${s})" stroke="#1c3f8a" stroke-width="3"/>
 <path d="M100 92l18 12v22l-18 12-18-12v-22Z M60 110l14 10v18M140 110l-14 10v18M82 104L66 96M118 104l16-8" stroke="#9fd0ff" stroke-width="3" fill="none" stroke-linejoin="round"/>
 <path d="M30 152h140" stroke="#ffe08a" stroke-width="7" stroke-linecap="round"/>
 <ellipse cx="100" cy="64" rx="38" ry="34" fill="url(#${g})" stroke="${o}" stroke-width="3"/>
 <path d="M72 80c4 30 18 46 28 46s24-16 28-46c-10 8-46 8-56 0Z" fill="#fff" stroke="#c9d6ee" stroke-width="2.5"/><path d="M86 96c2 8 6 14 6 20M100 98v22M114 96c-2 8-6 14-6 20" stroke="#d5e0f4" stroke-width="2" fill="none"/>
 <path d="M74 50c6-6 14-6 18 0M108 50c6-6 14-6 18 0" stroke="#1c3f8a" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${eye(84,62,.95)}${eye(116,62,.95)}<path d="M92 80q8 6 16 0" stroke="#3a1f3d" stroke-width="2.6" fill="none" stroke-linecap="round"/>${gloss(86,42,10,5)}`)},
acorn(){const g=GID(),c=GID();return W(RG(g,"#c47a3c")+RG(c,"#7a4a26"),shadowE(44)+
 `<ellipse cx="82" cy="178" rx="10" ry="6" fill="#7a4a26"/><ellipse cx="118" cy="178" rx="10" ry="6" fill="#7a4a26"/>
 <path d="M54 92c0 46 20 84 46 84s46-38 46-84Z" fill="url(#${g})" stroke="#6a3a18" stroke-width="3"/>
 <path d="M44 96c-4-34 24-54 56-54s60 20 56 54c-30 10-82 10-112 0Z" fill="url(#${c})" stroke="#4a2a10" stroke-width="3"/>
 <path d="M58 70l10 10 10-10 10 10 12-10 12 10 10-10 10 10 10-10M52 86l10-8 12 10 12-10 12 10 12-10 12 10 12-10 12 8" stroke="#a87048" stroke-width="2" fill="none"/>
 <path d="M100 42c0-12 4-20 12-24" stroke="#4a2a10" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M112 22c10-10 28-6 30 4-12 6-24 4-30-4Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2.5"/>
 ${face(100,128,1.1,{m:"smile",gap:17})}<path d="M54 120c-12 4-16 14-12 20 8 0 12-8 14-14ZM146 120c12 4 16 14 12 20-8 0-12-8-14-14Z" fill="url(#${g})" stroke="#6a3a18" stroke-width="2.5"/>${gloss(72,62,10,5,-15)}`)},
dandy(){const g=GID();let rays="";for(let i=0;i<20;i++){const a=i/20*Math.PI*2,x=100+Math.cos(a)*52,y=82+Math.sin(a)*52;rays+=`<path d="M${100+Math.cos(a)*30} ${82+Math.sin(a)*30}L${x} ${y}" stroke="#e8e4ff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#d6d0f4" stroke-width="1.5"/>`}
 return W(RG(g,"#ffffff"),shadowE(36)+
 `<path d="M100 120c2 24-2 40-2 56" stroke="#4fbf5f" stroke-width="8" stroke-linecap="round" fill="none"/>
 <path d="M98 150c-24-10-36-4-40 6 14 6 28 4 40-6ZM100 140c22-14 36-10 42 0-14 8-28 8-42 0Z" fill="#6fd57a" stroke="#2f8a3f" stroke-width="2.5"/>
 <ellipse cx="100" cy="180" rx="16" ry="6" fill="#4fbf5f"/>${rays}
 <circle cx="100" cy="82" r="34" fill="url(#${g})" stroke="#cfc8f0" stroke-width="3"/>
 ${face(100,80,.95,{m:"o",gap:13})}<path d="M150 40c6 2 8 8 14 6M160 64c6 0 8 6 14 4" stroke="#bdb5ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`)},
puddle(){const g=GID();return W(RG(g,"#7cc8ff",50,30),
 `<path d="M24 150c-8-22 18-36 40-32 10-16 50-18 66-4 22-6 52 6 46 28 14 10 2 34-24 32-24 10-72 10-98 2-24 4-40-12-30-26Z" fill="url(#${g})" stroke="#2f7fd0" stroke-width="3"/>
 <ellipse cx="100" cy="148" rx="54" ry="14" fill="none" stroke="#c9ecff" stroke-width="2.5" opacity=".8"/><ellipse cx="100" cy="148" rx="30" ry="7" fill="none" stroke="#c9ecff" stroke-width="2" opacity=".8"/>
 <path d="M126 112c10-14 30-16 40-6-12 0-20 4-26 12Z" fill="#6fd57a" stroke="#2f8a3f" stroke-width="2.5"/><path d="M140 108l-4 14" stroke="#2f8a3f" stroke-width="2"/>
 <path d="M100 60c10 16 16 24 16 32a16 16 0 0 1-32 0c0-8 6-16 16-32Z" fill="#bfe6ff" stroke="#2f7fd0" stroke-width="2.5"/>
 ${face(90,134,1.15,{m:"open",gap:17})}${gloss(60,130,12,4,0)}`)},
eraser(){const g=GID(),b=GID();return W(LG(g,"#ffb0c4","#ff7fa0")+LG(b,"#8fc4ff","#5f9bff"),shadowE(56)+
 `<g transform="rotate(-6 100 110)"><path d="M46 60h70v110H46q-8 0-8-8V68q0-8 8-8Z" fill="url(#${g})" stroke="#c4466a" stroke-width="3"/><path d="M116 60h40q8 0 8 8v94q0 8-8 8h-40Z" fill="url(#${b})" stroke="#2f5fc4" stroke-width="3"/>
 <path d="M154 62q10 4 10 16" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><rect x="52" y="146" width="56" height="12" rx="3" fill="#fff" opacity=".6"/>
 ${face(80,104,1.1,{m:"fang",gap:16})}${gloss(58,70,10,4,0)}</g>
 ${[[164,180,4],[176,172,3],[34,178,3.5]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#ffb0c4"/>`).join("")}`)},
pencil(){const g=GID();return W(LG(g,"#ffe066","#ffc21a",0),shadowE(40)+
 `<path d="M150 170c-14 4-26-6-40 2" stroke="#7a6bff" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M64 58L100 8l36 50Z" fill="#ffe0b8" stroke="#a8742e" stroke-width="3" stroke-linejoin="round"/><path d="M90 22l10-14 10 14Z" fill="#3a2a5a"/>
 <rect x="64" y="56" width="72" height="104" rx="4" fill="url(#${g})" stroke="#c48a00" stroke-width="3"/>
 <path d="M88 58v102M112 58v102" stroke="#e0a800" stroke-width="2"/>
 <rect x="62" y="156" width="76" height="12" fill="#cfd4e0" stroke="#8a92a8" stroke-width="2.5"/><path d="M64 168h72v8q0 8-8 8H72q-8 0-8-8Z" fill="#ff9fb8" stroke="#d65f80" stroke-width="2.5"/>
 ${face(100,100,1.05,{m:"smile",gap:16})}<path d="M44 100c-6-8-2-16 6-14M156 100c6-8 2-16-6-14" stroke="#c48a00" stroke-width="4" fill="none" stroke-linecap="round"/>`)},
bell(){const g=GID();return W(RG(g,"#ffd23f"),shadowE(48)+
 `<path d="M36 70a40 40 0 0 1 0-40M164 70a40 40 0 0 0 0-40M24 82a58 58 0 0 1 0-64M176 82a58 58 0 0 0 0-64" stroke="#ffb02e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
 <rect x="92" y="18" width="16" height="16" rx="6" fill="#c48a00"/>
 <path d="M100 30c-34 0-48 28-48 60 0 30-10 48-18 58h132c-8-10-18-28-18-58 0-32-14-60-48-60Z" fill="url(#${g})" stroke="#b07a00" stroke-width="3" stroke-linejoin="round"/>
 <rect x="30" y="146" width="140" height="14" rx="7" fill="#ffb02e" stroke="#b07a00" stroke-width="3"/><circle cx="100" cy="172" r="12" fill="#ff8a3d" stroke="#b05a1a" stroke-width="3"/>
 ${face(100,100,1.15,{m:"open",gap:18})}${gloss(76,58,9,16,25)}`)},
shroom(){const g=GID();return W(RG(g,"#ff5e6e"),shadowE(44)+
 `<path d="M72 120c-4 26 0 48 6 58h44c6-10 10-32 6-58Z" fill="#fff5e8" stroke="#c9a88a" stroke-width="3"/>
 <path d="M24 112c0-48 34-80 76-80s76 32 76 80c-30 14-122 14-152 0Z" fill="url(#${g})" stroke="#b02a3e" stroke-width="3"/>
 ${[[60,74,10],[100,54,12],[142,78,9],[84,96,7],[124,100,7],[40,100,5]].map(c=>`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${c[2]}" ry="${c[2]*.8}" fill="#fff"/>`).join("")}
 ${face(100,142,1,{m:"smile",gap:13})}${gloss(64,52,14,6,-25)}`)},
pinecone(){const g=GID();let sc="";for(let r=0;r<5;r++)for(let i=0;i<4-(r>2?1:0);i++){const n=4-(r>2?1:0),x=100+(i-(n-1)/2)*22,y=72+r*20;sc+=`<path d="M${x-12} ${y}q12 18 24 0q-12 6-24 0Z" fill="#a8683a" stroke="#5a3214" stroke-width="2"/>`}
 return W(RG(g,"#b97a46"),shadowE(40)+
 `<path d="M100 40c34 0 52 40 46 84-4 34-24 52-46 52s-42-18-46-52c-6-44 12-84 46-84Z" fill="url(#${g})" stroke="#5a3214" stroke-width="3"/>${sc}
 <path d="M92 40l8-18 8 18" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2.5" stroke-linejoin="round"/>
 <ellipse cx="100" cy="112" rx="34" ry="24" fill="#e9c69a" stroke="#5a3214" stroke-width="2.5"/>${face(100,110,.95,{m:"w",gap:14})}`)},
glowy(){const g=GID(),h=GID();return W(`<radialGradient id="${h}"><stop offset="0" stop-color="#fff6a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6a0" stop-opacity="0"/></radialGradient>`+RG(g,"#ffe14a"),
 `<circle cx="100" cy="104" r="86" fill="url(#${h})"/>
 <ellipse cx="62" cy="78" rx="26" ry="16" fill="#e6f6ff" stroke="#9fd0ff" stroke-width="2.5" opacity=".9" transform="rotate(-30 62 78)"/><ellipse cx="138" cy="78" rx="26" ry="16" fill="#e6f6ff" stroke="#9fd0ff" stroke-width="2.5" opacity=".9" transform="rotate(30 138 78)"/>
 <path d="M88 64c-4-16-14-22-22-20M112 64c4-16 14-22 22-20" stroke="#5a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="66" cy="44" r="5" fill="#ffe14a" stroke="#b08a00" stroke-width="2"/><circle cx="134" cy="44" r="5" fill="#ffe14a" stroke="#b08a00" stroke-width="2"/>
 <circle cx="100" cy="108" r="44" fill="url(#${g})" stroke="#d0a400" stroke-width="3"/>${face(100,106,1.1,{m:"smile",gap:16})}${spark(40,140,.7)}${spark(160,150,.6)}${spark(150,30,.5)}`)},
onigiri(){const g=GID();return W(RG(g,"#ffffff"),shadowE(56)+
 `<path d="M100 26c14 0 66 96 66 124 0 20-14 28-66 28s-66-8-66-28c0-28 52-124 66-124Z" fill="url(#${g})" stroke="#c8c2e0" stroke-width="3" stroke-linejoin="round"/>
 <rect x="68" y="134" width="64" height="46" rx="6" fill="#26364a" stroke="#141e2a" stroke-width="3"/><path d="M76 146h48" stroke="#3e5a78" stroke-width="2"/>
 ${[[80,70],[120,76],[66,104],[136,108],[100,58]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="2" ry="3.5" fill="#efe6c8" transform="rotate(30 ${p[0]} ${p[1]})"/>`).join("")}
 ${face(100,106,1.1,{m:"open",gap:17})}<circle cx="100" cy="158" r="7" fill="#ff6b81"/>`)},
sakura(){const g=GID();let pet="";for(let i=0;i<5;i++){const a=i*72;pet+=`<path d="M100 96c-22-22-26-52-8-62 4 6 8 8 8 8s4-2 8-8c18 10 14 40-8 62Z" fill="url(#${g})" stroke="#e0628a" stroke-width="3" transform="rotate(${a} 100 100)"/>`}
 return W(RG(g,"#ffc2d6",50,20),shadowE(40,186)+pet+`<circle cx="100" cy="100" r="28" fill="#ffe1ea" stroke="#e0628a" stroke-width="3"/>${face(100,98,.9,{m:"w",gap:12})}${spark(34,50,.6,"#ffd6e4")}${spark(170,160,.6,"#ffd6e4")}`)},
dumpling(){const g=GID();return W(RG(g,"#fff4e0"),shadowE(64)+
 `<path d="M80 36c-6-10 4-16 0-26M100 36c-6-10 4-16 0-26M120 36c-6-10 4-16 0-26" stroke="#d6d0f4" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M30 150c-6-44 30-86 70-86s76 42 70 86c-14 22-126 22-140 0Z" fill="url(#${g})" stroke="#c9a88a" stroke-width="3"/>
 <path d="M60 80q10 10 6 26M80 68q8 12 4 28M100 64v30M120 68q-8 12-4 28M140 80q-10 10-6 26" stroke="#d9bd9a" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${face(100,128,1.1,{m:"w",gap:20})}`)},
lantern(){const g=GID(),h=GID();return W(`<radialGradient id="${h}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>`+RG(g,"#ff4d5e"),
 `<circle cx="100" cy="100" r="90" fill="url(#${h})"/><path d="M100 4v20" stroke="#8a5a2a" stroke-width="3"/>
 <rect x="70" y="22" width="60" height="14" rx="4" fill="#ffc21a" stroke="#b07a00" stroke-width="3"/><rect x="70" y="150" width="60" height="14" rx="4" fill="#ffc21a" stroke="#b07a00" stroke-width="3"/>
 <ellipse cx="100" cy="94" rx="66" ry="60" fill="url(#${g})" stroke="#a81c30" stroke-width="3"/>
 <path d="M70 40c-16 30-16 78 0 108M130 40c16 30 16 78 0 108M100 34v120" stroke="#c42a3e" stroke-width="2.5" fill="none"/>
 <path d="M92 164l-4 26M100 164v28M108 164l4 26" stroke="#ffc21a" stroke-width="4" stroke-linecap="round"/>
 ${face(100,92,1.15,{m:"open",gap:19,bc:"#ffb3c0"})}${gloss(70,64,10,18,20)}`)},
bubbletea(){const g=GID();return W(LG(g,"#f2dcc0","#d9b48a"),shadowE(44)+
 `<path d="M118 6l-10 60" stroke="#ff6b81" stroke-width="10" stroke-linecap="round"/>
 <path d="M48 58h104l-12 118q-1 8-10 8H70q-9 0-10-8Z" fill="url(#${g})" stroke="#9a7048" stroke-width="3" stroke-linejoin="round"/>
 <path d="M44 50h112v14H44Z" fill="#fff" stroke="#9a7048" stroke-width="3" opacity=".9"/>
 ${[[72,164],[88,170],[104,166],[120,170],[132,160],[80,150],[96,154],[114,152]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#4a2f2a"/><circle cx="${p[0]-2}" cy="${p[1]-2}" r="2" fill="#8a6a60"/>`).join("")}
 ${face(100,102,1.05,{m:"smile",gap:17})}${gloss(64,90,6,20,0)}`)},
pineapplecake(){const g=GID();return W(RG(g,"#ffc94a"),shadowE(56)+
 `<path d="M100 52c-14-16-12-30-4-40 4 12 6 20 4 40ZM100 52c6-20 18-26 30-26-6 10-14 20-30 26ZM100 52c-8-18-22-22-32-20 6 10 16 18 32 20Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2.5" stroke-linejoin="round"/>
 <rect x="36" y="52" width="128" height="120" rx="22" fill="url(#${g})" stroke="#b07a00" stroke-width="3"/>
 <path d="M50 70l100 90M90 60l70 64M50 110l50 50M150 70L50 160M110 60L50 118M150 112l-46 48" stroke="#e0a21a" stroke-width="2" opacity=".55"/>
 <rect x="56" y="88" width="88" height="56" rx="16" fill="#fff0b8" stroke="#b07a00" stroke-width="2.5"/>${face(100,112,1,{m:"w",gap:18})}`)},
nonla(){const g=GID();return W(LG(g,"#ffeaa8","#e8bf5a"),shadowE(64)+
 `<ellipse cx="84" cy="178" rx="10" ry="6" fill="#7aa8ff"/><ellipse cx="116" cy="178" rx="10" ry="6" fill="#7aa8ff"/>
 <ellipse cx="100" cy="140" rx="40" ry="34" fill="#9fc4ff" stroke="#3f6fc4" stroke-width="3"/>
 <path d="M100 14L178 112Q100 132 22 112Z" fill="url(#${g})" stroke="#a87c1e" stroke-width="3" stroke-linejoin="round"/>
 <path d="M100 14L62 116M100 14l38 102M100 14v108" stroke="#c99a3a" stroke-width="2"/>
 <path d="M30 108q70 16 140 0" stroke="#ff6b81" stroke-width="5" fill="none"/>
 ${face(100,140,1,{m:"smile",gap:15})}<path d="M72 120q28 50 56 0" stroke="#a87c1e" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`)},
pho(){const g=GID();return W(LG(g,"#ffffff","#dfe8ff"),shadowE(64)+
 `<path d="M70 30c-6-10 4-16 0-24M100 30c-6-10 4-16 0-24M130 30c-6-10 4-16 0-24" stroke="#d6d0f4" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse cx="100" cy="72" rx="78" ry="22" fill="#f7d79a" stroke="#c99a3a" stroke-width="3"/>
 <path d="M40 70c20 10 36-6 54 4s36-6 60 2M48 80c22 4 40-8 60 0s30-2 48-6" stroke="#fff6dc" stroke-width="4" fill="none"/>
 <path d="M66 62c6-10 18-10 22 0-8 4-16 4-22 0Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2"/><circle cx="130" cy="64" r="8" fill="#ffb8a0" stroke="#d6705a" stroke-width="2"/>
 <path d="M100 18l26 44" stroke="#b07a46" stroke-width="5" stroke-linecap="round"/><path d="M118 14l20 46" stroke="#b07a46" stroke-width="5" stroke-linecap="round"/>
 <path d="M22 74c4 60 40 98 78 98s74-38 78-98" fill="url(#${g})" stroke="#5f7fc4" stroke-width="3"/>
 <path d="M40 120q60 16 120 0" stroke="#5f9bff" stroke-width="5" fill="none" stroke-dasharray="10 8"/>${face(100,132,1.05,{m:"open",gap:18,my:12})}`)},
mango(){const g=GID();return W(`<radialGradient id="${g}" cx="35%" cy="35%" r="80%"><stop offset="0" stop-color="#fff07a"/><stop offset=".6" stop-color="#ffb42e"/><stop offset="1" stop-color="#ff7a2e"/></radialGradient>`,shadowE(50)+
 `<path d="M104 40c50-6 70 40 60 84-10 40-40 56-72 52-38-4-56-34-50-70 6-36 28-62 62-66Z" fill="url(#${g})" stroke="#c45a14" stroke-width="3"/>
 <path d="M104 40c4-14 12-20 22-22M110 30c14-12 36-10 42 0-14 8-30 8-42 0Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2.5"/>
 ${face(100,112,1.15,{m:"fang",gap:18})}${gloss(76,72,12,6)}`)},
tuktuk(){const g=GID();return W(LG(g,"#4fd0a0","#2a9f78"),shadowE(70)+
 `<path d="M34 60q66-34 132 0v14H34Z" fill="#ffd23f" stroke="#b08a00" stroke-width="3"/>
 <path d="M38 74h124l10 76H28Z" fill="url(#${g})" stroke="#1a6f52" stroke-width="3" stroke-linejoin="round"/>
 <rect x="54" y="82" width="92" height="44" rx="10" fill="#d9f6ff" stroke="#1a6f52" stroke-width="3"/>
 ${face(100,100,1.05,{m:"smile",gap:22,my:12})}
 <rect x="30" y="138" width="140" height="12" rx="6" fill="#ff6b81" stroke="#c43a55" stroke-width="2.5"/>
 <g fill="#3a3550" stroke="#1a1830" stroke-width="3"><circle cx="56" cy="164" r="16"/><circle cx="144" cy="164" r="16"/></g><circle cx="56" cy="164" r="6" fill="#cfd4e0"/><circle cx="144" cy="164" r="6" fill="#cfd4e0"/>
 <circle cx="40" cy="128" r="6" fill="#fff6a0" stroke="#b08a00" stroke-width="2"/><circle cx="160" cy="128" r="6" fill="#fff6a0" stroke="#b08a00" stroke-width="2"/>`)},
coconut(){const g=GID();return W(RG(g,"#9a6238"),shadowE(54)+
 `<path d="M100 54c-10-26-30-36-50-34 16 8 26 18 30 32ZM100 54c4-28 20-42 42-44-12 12-20 26-22 42ZM100 54c18-14 40-16 56-6-18 2-34 6-46 14Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2.5" stroke-linejoin="round"/>
 <circle cx="100" cy="116" r="62" fill="url(#${g})" stroke="#4a2a10" stroke-width="3"/>
 <path d="M54 92c10-4 18 4 26 0M118 84c8 4 16-4 24 2M60 150c8-4 14 4 22 0" stroke="#6a3a18" stroke-width="2.5" fill="none"/>
 <ellipse cx="100" cy="122" rx="38" ry="30" fill="#fff8ec" stroke="#c9a88a" stroke-width="2.5"/>${face(100,120,1,{m:"open",gap:15})}`)},
jeepney(){const g=GID();return W(LG(g,"#ff8fc8","#b07cff",0),shadowE(74)+
 `<path d="M60 40h80l6 10H54Z" fill="#ffd23f" stroke="#b08a00" stroke-width="3"/><path d="M94 40V22l10 8 6-14 4 24" fill="#ffd23f" stroke="#b08a00" stroke-width="2.5" stroke-linejoin="round"/>
 <rect x="24" y="50" width="152" height="96" rx="16" fill="url(#${g})" stroke="#6a3fb0" stroke-width="3"/>
 <rect x="40" y="60" width="120" height="40" rx="8" fill="#e6f6ff" stroke="#6a3fb0" stroke-width="3"/>
 ${face(100,78,1,{m:"smile",gap:22,my:11})}
 <path d="M30 116h140" stroke="#ffd23f" stroke-width="6"/><path d="${star5(48,130,8,3.5)}" fill="#fff"/><path d="${star5(152,130,8,3.5)}" fill="#fff"/><circle cx="100" cy="130" r="7" fill="#3fd0ff" stroke="#fff" stroke-width="2"/>
 <g fill="#3a3550" stroke="#1a1830" stroke-width="3"><circle cx="58" cy="158" r="16"/><circle cx="142" cy="158" r="16"/></g><circle cx="58" cy="158" r="6" fill="#ffd23f"/><circle cx="142" cy="158" r="6" fill="#ffd23f"/>`)},
starry(){const g=GID();return W(RG(g,"#ffe14a"),shadowE(48)+
 `<path d="${star5(100,102,82,38)}" fill="url(#${g})" stroke="#c49200" stroke-width="3.5" stroke-linejoin="round"/>
 <path d="M46 150q54-22 108 0" stroke="#ff4d5e" stroke-width="8" fill="none"/><path d="M50 160q50-18 100 0" stroke="#3d7bff" stroke-width="6" fill="none"/>
 ${face(100,102,1.1,{m:"open",gap:17})}${spark(170,40,.7)}${gloss(80,60,8,4)}`)},
donut(){const g=GID();return W(RG(g,"#e9b07a"),shadowE(64)+
 `<path d="${fuzz(100,108,68,14,5)}" fill="url(#${g})" stroke="#9a6238" stroke-width="3"/>
 <path d="${fuzz(100,104,58,12,7)}" fill="#ff9fcb" stroke="#d6508e" stroke-width="3"/>
 <ellipse cx="100" cy="106" rx="16" ry="12" fill="var(--bg,#f3f0ff)" stroke="#d6508e" stroke-width="3"/>
 ${[[62,80,"#3fd0ff",30],[140,84,"#ffd23f",-20],[70,136,"#5fcf6f",60],[136,132,"#fff",10],[100,60,"#b07cff",80],[56,110,"#ff6b5e",-40],[146,110,"#fff",50]].map(s=>`<rect x="${s[0]-5}" y="${s[1]-2}" width="10" height="4" rx="2" fill="${s[2]}" transform="rotate(${s[3]} ${s[0]} ${s[1]})"/>`).join("")}
 ${face(100,132,.85,{m:"smile",gap:13,nob:1})}${eye(76,82,.9)}${eye(124,82,.9)}`.replace(face(100,132,.85,{m:"smile",gap:13,nob:1}),`<path d="M90 140q10 8 20 0" stroke="#3a1f3d" stroke-width="3" fill="none" stroke-linecap="round"/>`))},
baguette(){const g=GID();return W(LG(g,"#f2c27a","#c98a3a",0),shadowE(40)+
 `<ellipse cx="86" cy="180" rx="10" ry="6" fill="#8a5a2a"/><ellipse cx="114" cy="180" rx="10" ry="6" fill="#8a5a2a"/>
 <rect x="68" y="34" width="64" height="146" rx="32" fill="url(#${g})" stroke="#8a5a2a" stroke-width="3"/>
 <path d="M78 140l20-14M78 162l20-14M104 148l20-14M104 170l16-12" stroke="#fff0d0" stroke-width="5" stroke-linecap="round"/>
 <path d="M62 44q38-30 76 0c-8 8-68 8-76 0Z" fill="#3a2f5a" stroke="#1a1430" stroke-width="3"/><path d="M100 22v-8" stroke="#1a1430" stroke-width="5" stroke-linecap="round"/>
 ${face(100,88,1,{m:"w",gap:15})}`)},
macaron(){const p=GID(),m=GID();return W(RG(p,"#ffa6c9")+RG(m,"#9fe0c8"),shadowE(60)+
 `<path d="M38 124h124c2 30-28 50-62 50s-64-20-62-50Z" fill="url(#${m})" stroke="#3f9b82" stroke-width="3"/>
 <path d="M34 118c10 8 18-2 28 4s18-4 28 2 18-4 28 2 18-4 28 2 14-2 20-6v8c-6 6-14 4-20 2s-18 4-28-2-18 4-28-2-18 4-28-2-18 4-28-4Z" fill="#fff" stroke="#c8c2e0" stroke-width="2.5"/>
 <path d="M38 116c0-40 28-66 62-66s62 26 62 66Z" fill="url(#${p})" stroke="#d6508e" stroke-width="3"/>
 <path d="M42 112h116" stroke="#ffc2db" stroke-width="5" stroke-dasharray="4 4"/>
 ${face(100,82,1.1,{m:"smile",gap:18})}${gloss(70,60,10,5)}`)},
cloudy(){const g=GID();return W(RG(g,"#ffffff"),shadowE(60)+
 `<path d="M46 150a30 30 0 0 1 0-60 40 40 0 0 1 74-20 32 32 0 0 1 44 28 26 26 0 0 1-4 52Z" fill="url(#${g})" stroke="#bdb5e8" stroke-width="3"/>
 ${face(100,118,1.1,{m:"o",gap:18})}<path d="M168 74c8 0 10-6 18-4M164 92c8 2 12-4 20 0" stroke="#bdb5ff" stroke-width="3" fill="none" stroke-linecap="round"/>`)},
candy(){const g=GID();let b="";for(let i=0;i<10;i++){const a=i/10*Math.PI*2;b+=`<circle cx="${100+Math.cos(a)*48}" cy="${104+Math.sin(a)*48}" r="16" fill="url(#${g})" stroke="#c46ad0" stroke-width="2.5"/>`}
 return W(RG(g,"#f6b8ff"),shadowE(56)+b+`<circle cx="100" cy="104" r="50" fill="url(#${g})" stroke="#c46ad0" stroke-width="3"/>${face(100,102,1.1,{m:"open",gap:17})}${spark(36,40,.7)}${spark(168,168,.6)}`)},
pebble(){const g=GID();return W(RG(g,"#b8b0c8"),shadowE(58)+
 `<path d="M40 130c-4-38 26-70 64-70s62 30 58 68c-4 30-30 48-62 48s-56-18-60-46Z" fill="url(#${g})" stroke="#6a6280" stroke-width="3"/>
 <path d="M60 100c8-8 20-12 30-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
 ${[[70,150],[132,140],[140,108]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#8a82a0"/>`).join("")}
 <path d="M118 62c2-12 14-16 20-8-8 0-14 4-20 8Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2"/>${face(100,122,1.05,{m:"sleepy",e:"sleepy",gap:17})}`)},
sprout(){const g=GID();return W(RG(g,"#8fe09a"),shadowE(46)+
 `<path d="M100 92c-6-26-26-40-48-38 4 24 24 38 48 38ZM100 92c6-30 28-46 52-44-4 26-26 42-52 44Z" fill="#6fd57a" stroke="#2f8a3f" stroke-width="3"/><path d="M100 92V70" stroke="#2f8a3f" stroke-width="4"/>
 <path d="M54 132c0-28 20-42 46-42s46 14 46 42c0 30-20 46-46 46s-46-16-46-46Z" fill="url(#${g})" stroke="#2f8a3f" stroke-width="3"/>
 ${face(100,130,1.05,{m:"smile",gap:16})}${gloss(76,106,10,5)}`)}
};

// ===== 볼 그림 (궤도 고리가 있는 별빛 구슬) =====
const BALLS=[
 {id:"ball",name:"볼",bonus:0,c1:"#7be0b0",c2:"#2fb37a",em:"leaf"},
 {id:"good",name:"굿볼",bonus:4,c1:"#8fd0ff",c2:"#3d8bff",em:"star"},
 {id:"great",name:"그레이트볼",bonus:10,c1:"#ffc46b",c2:"#ff7a2e",em:"star2"},
 {id:"super",name:"슈퍼볼",bonus:16,c1:"#ff9fb8",c2:"#e8365a",em:"bolt"},
 {id:"master",name:"마스터볼",bonus:23,c1:"#c6a8ff",c2:"#6a3fd0",em:"crown"},
 {id:"rainbow",name:"레인보우볼",bonus:35,rain:1,em:"heart"},
 {id:"galaxy",name:"갤럭시볼",bonus:50,c1:"#4a3fa8",c2:"#120c3a",em:"galaxy"}
];
const BALL=Object.fromEntries(BALLS.map(b=>[b.id,b]));
function ballSVG(id,size=64){const b=BALL[id],g=GID(),r=GID();let fill;
 let defs=b.rain?`<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a8a"/><stop offset=".25" stop-color="#ffd23f"/><stop offset=".5" stop-color="#5fdf8a"/><stop offset=".75" stop-color="#5fb0ff"/><stop offset="1" stop-color="#b07cff"/></linearGradient>`:`<radialGradient id="${g}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${shade(b.c1,.5)}"/><stop offset=".5" stop-color="${b.c1}"/><stop offset="1" stop-color="${b.c2}"/></radialGradient>`;
 defs+=LG(r,"#fff6c2","#ffc94a",0);
 const em={leaf:`<path d="M50 38c-10 0-14 10-12 22 12 0 18-8 12-22Z M50 38c10 0 14 10 12 22-12 0-18-8-12-22Z" fill="#fff" opacity=".95"/>`,
 star:`<path d="${star5(50,50,13,6)}" fill="#fff"/>`,star2:`<path d="${star5(44,48,10,4.5)}" fill="#fff"/><path d="${star5(58,56,7,3)}" fill="#fff6c2"/>`,
 bolt:`<path d="M54 34 40 54h10l-4 14 16-22H52Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,
 crown:`<path d="M36 58l2-18 8 8 4-12 4 12 8-8 2 18Z" fill="#ffe14a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,
 heart:`<path d="M50 62c-16-10-16-24-6-24 3 0 5 2 6 5 1-3 3-5 6-5 10 0 10 14-6 24Z" fill="#fff"/>`,
 galaxy:`<path d="M30 54c10-14 34-14 40-4-12-4-26 0-30 8 10-4 20-2 24 2" stroke="#c6a8ff" stroke-width="3" fill="none" stroke-linecap="round"/>${spark(40,36,.5)}${spark(64,64,.4,"#9fe0ff")}${spark(66,38,.3)}<circle cx="50" cy="50" r="4" fill="#fff"/>`}[b.em];
 return`<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs>${defs}</defs><ellipse cx="50" cy="92" rx="26" ry="5" fill="#2a1a6a" opacity=".16"/>
 <path d="M12 60c-8-8 18-24 40-28s46 0 44 10" fill="none" stroke="url(#${r})" stroke-width="5" stroke-linecap="round" opacity=".9" transform="rotate(-12 50 50)"/>
 <circle cx="50" cy="50" r="34" fill="url(#${g})" stroke="${b.c2?shade(b.c2,-.3):"#6a3fb0"}" stroke-width="3"/>
 <circle cx="50" cy="50" r="22" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 5" opacity=".7"/>${em}
 <ellipse cx="38" cy="30" rx="9" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 38 30)"/>
 <path d="M88 42c4 10-20 22-40 26s-42 2-44-6" fill="none" stroke="url(#${r})" stroke-width="5" stroke-linecap="round" transform="rotate(-12 50 50)"/></svg>`}
function stoneSVG(size=64){const g=GID();return`<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6fff4"/><stop offset=".5" stop-color="#5fe0c8"/><stop offset="1" stop-color="#3d7bff"/></linearGradient></defs><ellipse cx="50" cy="92" rx="22" ry="5" fill="#2a1a6a" opacity=".16"/><path d="M50 8l26 18 6 32-32 30-32-30 6-32Z" fill="url(#${g})" stroke="#2a5fb0" stroke-width="3" stroke-linejoin="round"/><path d="M50 8v80M24 26l26 18 26-18M18 58l32-14 32 14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${spark(70,24,.5)}</svg>`}
