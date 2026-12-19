// ===== 그림 2판: 셀 음영(애니메이션 느낌) =====
const CP=(cx,cy,r)=>`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const EP=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;
// 몸 조각 하나: 바탕색 + 오른쪽 아래 그림자 + 왼쪽 위 빛 + 테두리
function part(d,c,o={}){const m1=GID(),m2=GID(),sx=o.sx??12,sy=o.sy??14,ol=o.ol||OL(c);
 return`<mask id="${m1}" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="300"><path d="${d}" fill="#fff"/><path d="${d}" fill="#000" transform="translate(${-sx} ${-sy})"/></mask><mask id="${m2}" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="300"><path d="${d}" fill="#fff"/><path d="${d}" fill="#000" transform="translate(4 5)"/></mask>`+
 `<path d="${d}" fill="${c}"/><path d="${d}" fill="${shade(c,-.3)}" mask="url(#${m1})" opacity="${o.so??.6}"/>${o.noRim?"":`<path d="${d}" fill="#fff" mask="url(#${m2})" opacity=".5"/>`}<path d="${d}" fill="none" stroke="${ol}" stroke-width="${o.w||3.2}" stroke-linejoin="round" stroke-linecap="round"/>`}
// 반짝이는 큰 눈 (색 홍채)
function eye2(x,y,s=1,ic="#6a4fd8"){const g=GID();return`<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1636"/><stop offset=".55" stop-color="#1e1636"/><stop offset="1" stop-color="${ic}"/></linearGradient>
 <ellipse cx="${x}" cy="${y}" rx="${8.5*s}" ry="${11*s}" fill="url(#${g})"/><ellipse cx="${x+3*s}" cy="${y-4.2*s}" rx="${3.6*s}" ry="${4.2*s}" fill="#fff"/><circle cx="${x-3*s}" cy="${y+5*s}" r="${1.7*s}" fill="#fff" opacity=".9"/>`}
function face2(x,y,s=1,o={}){const g=(o.gap||18)*s,ic=o.ic||"#6a4fd8";return eye2(x-g,y,s,ic)+eye2(x+g,y,s,ic)+(o.nob?"":blush(x-g-8*s,x+g+8*s,y+12*s,s,o.bc))+mouth(x,y+(o.my||12)*s,s,o.m)}
const sh2=(w=54,y=184)=>`<ellipse cx="100" cy="${y}" rx="${w}" ry="9" fill="#2a1a6a" opacity=".14"/><ellipse cx="100" cy="${y}" rx="${w*.6}" ry="5" fill="#2a1a6a" opacity=".1"/>`;

Object.assign(ART,{
teddy(f){const C=["#d9a066","#f6c3d2","#b8b1de"][f]||"#d9a066",L=shade(C,.45),o=OL(C);
 const ears=f===1?part("M76 66C60 40 58 10 72 8c14-2 18 30 14 58Z",C)+part("M124 66c16-26 18-56 4-58-14-2-18 30-14 58Z",C)+`<path d="M74 56c-8-18-8-36-1-38 6-1 8 18 7 36Z" fill="#ffd5e0"/><path d="M126 56c8-18 8-36 1-38-6-1-8 18-7 36Z" fill="#ffd5e0"/>`
  :f===2?part("M58 76 60 26 96 52Z",C)+part("M142 76 140 26 104 52Z",C)+`<path d="M65 62 66 38 84 52Z" fill="#ffd0dc"/><path d="M135 62 134 38 116 52Z" fill="#ffd0dc"/>`
  :part(CP(62,56,19),C)+part(CP(138,56,19),C)+`<circle cx="62" cy="57" r="9" fill="${L}"/><circle cx="138" cy="57" r="9" fill="${L}"/><path d="M130 44l7 7m0-7-7 7" stroke="${o}" stroke-width="2" stroke-linecap="round"/>`;
 const tail=f===2?`<path d="M136 160c26 0 34-24 22-36" stroke="${o}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M136 160c26 0 34-24 22-36" stroke="${C}" stroke-width="9" fill="none" stroke-linecap="round"/>`:"";
 return W("",sh2(52)+tail+part(EP(72,174,20,12),C)+part(EP(128,174,20,12),C)+`<ellipse cx="72" cy="176" rx="10" ry="6" fill="${L}"/><ellipse cx="128" cy="176" rx="10" ry="6" fill="${L}"/>`+
 `<g transform="rotate(30 52 136)">${part(EP(52,136,14,21),C)}</g><g transform="rotate(-30 148 136)">${part(EP(148,136,14,21),C)}</g>`+part(EP(100,146,44,36),C)+
 `<ellipse cx="100" cy="152" rx="24" ry="18" fill="${L}" opacity=".8"/><rect x="114" y="132" width="20" height="18" rx="3" fill="${f===0?"#9fd3ff":"#ffe58a"}" stroke="${o}" stroke-width="1.6" stroke-dasharray="3 2.5" transform="rotate(-10 124 141)"/>
 <circle cx="100" cy="154" r="6" fill="#fff3d6" stroke="${o}" stroke-width="2"/><circle cx="98" cy="153" r="1.2" fill="${o}"/><circle cx="102" cy="155" r="1.2" fill="${o}"/>`+ears+part(CP(100,88,48),C)+
 `<path d="M100 42v24" stroke="${o}" stroke-width="2" stroke-dasharray="4 4" opacity=".5"/><ellipse cx="100" cy="110" rx="21" ry="15" fill="${L}" stroke="${o}" stroke-width="2"/><path d="M94 102h12q0 7-6 8-6-1-6-8Z" fill="#3a1f3d"/>`+
 face2(100,88,1,{gap:21,m:f===2?"w":"smile",my:22,ic:f===1?"#d0507a":"#7a4a2a"})+
 `<path d="M100 130c-10-10-24-10-24 0s14 10 24 0Zm0 0c10-10 24-10 24 0s-14 10-24 0Z" fill="#ff6b81" stroke="#c43a55" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="130" r="5" fill="#ff8fa0" stroke="#c43a55" stroke-width="2.5"/>`)},
kora(){const C="#ffae4d",B="#ffe7a3",o=OL(C);let rays="";for(let i=0;i<7;i++){const a=(180+i*30)*Math.PI/180;rays+=`<path d="M${100+Math.cos(a)*16} ${44+Math.sin(a)*16}L${100+Math.cos(a)*26} ${44+Math.sin(a)*26}" stroke="#ffcf3f" stroke-width="5" stroke-linecap="round"/>`}
 return W("",sh2(60)+`<path d="M136 162c40 8 56-20 42-42-10-16-32-10-28 6 3 10 14 9 15 2" fill="none" stroke="${o}" stroke-width="26" stroke-linecap="round"/><path d="M136 162c40 8 56-20 42-42-10-16-32-10-28 6 3 10 14 9 15 2" fill="none" stroke="${C}" stroke-width="19" stroke-linecap="round"/><path d="M160 162l3 8M175 150l8 4M181 128l9-2" stroke="#ff7a2e" stroke-width="6" stroke-linecap="round"/>`+
 part("M58 178c-6-34 8-64 42-66 34 2 48 32 42 66Z",C)+`<path d="M78 178c-3-24 6-44 22-44s25 20 22 44Z" fill="${B}"/><path d="M84 150h32M82 162h36" stroke="#f5c66a" stroke-width="2"/>`+
 part("M60 150c-16 4-26 18-22 28 12 2 24-6 28-16Z",C)+part("M140 150c16 4 26 18 22 28-12 2-24-6-28-16Z",C)+
 `<g fill="#ffd27a" stroke="${o}" stroke-width="2">${[[38,178],[46,182],[162,178],[154,182],[70,184],[82,186],[118,186],[130,184]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5.5"/>`).join("")}</g>`+
 rays+part("M74 54a26 26 0 0 1 52 0Z","#ffe14a",{ol:"#e0a800",noRim:1})+part(EP(100,84,60,44),C)+
 `<circle cx="56" cy="74" r="6" fill="#ff8f3a" opacity=".5"/><circle cx="148" cy="66" r="5" fill="#ff8f3a" opacity=".5"/><circle cx="146" cy="94" r="4" fill="#ff8f3a" opacity=".5"/>`+
 eye2(74,80,1.25,"#c4501a")+eye2(126,80,1.25,"#c4501a")+blush(56,144,102,1)+`<path d="M66 102Q100 128 134 102" stroke="#3a1f3d" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M92 112q8 6 16 0" fill="#ff8aa6"/>`)},
chairy(){const C="#d08f55",D=shade(C,-.25),o=OL(C);
 return W("",sh2(62)+`<rect x="62" y="150" width="10" height="22" rx="4" fill="${D}" stroke="${o}" stroke-width="2.5"/><rect x="128" y="150" width="10" height="22" rx="4" fill="${D}" stroke="${o}" stroke-width="2.5"/>`+
 part("M54 128V44q0-26 46-28 46 2 46 28v84Z",C)+`<path d="M66 60c16 4 24-2 40 2s26-4 30 0M66 112c20-4 40 4 70-2" stroke="${o}" stroke-width="1.8" fill="none" opacity=".3"/>
 <path d="M100 44c-6-9-20-3-13 8l13 11 13-11c7-11-7-17-13-8Z" fill="#ffd0dc" stroke="${o}" stroke-width="2.2"/>`+
 face2(100,84,1.05,{gap:20,m:"open",my:14,ic:"#8a4a1a"})+
 part("M50 104c-16-2-28-14-26-28 12-4 24 6 30 16Z",C)+part("M150 104c16-2 28-14 26-28-12-4-24 6-30 16Z",C)+
 part("M36 126h128l8 18H28Z","#ff7b8f",{ol:"#c43a55"})+`<circle cx="70" cy="134" r="2.6" fill="#c43a55"/><circle cx="100" cy="134" r="2.6" fill="#c43a55"/><circle cx="130" cy="134" r="2.6" fill="#c43a55"/>`+
 part("M28 144h144v12H28Z",C)+part("M36 156h14v20H36Z",C,{w:2.6})+part("M150 156h14v20h-14Z",C,{w:2.6})+
 part(EP(43,180,15,8),"#ffffff",{ol:"#8a7aa8"})+part(EP(157,180,15,8),"#ffffff",{ol:"#8a7aa8"})+`<path d="M30 178h26M144 178h26" stroke="#ff9fb3" stroke-width="3"/>`)},
closut(){const C="#82a9ff",o=OL(C);
 return W("",sh2(70)+part("M120 178c6-18 24-22 36-12 6 6 4 14 0 14Z","#ff9fbd",{ol:"#d65f80"})+`<path d="M130 172l8-8M142 172l6-8" stroke="#fff" stroke-width="3"/>`+
 part("M22 180c0-16 16-26 34-22l12 22Z","#ffd75e",{ol:"#c9961e"})+`<path d="M30 168l6 12M42 164l4 16M52 162l2 18" stroke="#ff8f3a" stroke-width="3"/>`+
 part("M38 180C34 142 52 124 60 116 54 74 74 40 100 40s46 34 40 76c8 8 26 26 22 64Z",C)+
 `<path d="M62 150q10 6 6 26M138 150q-10 6-6 26M100 120v56" stroke="${o}" stroke-width="2" fill="none" opacity=".35"/>
 <path d="M76 142h48v18q0 6-6 6H82q-6 0-6-6Z" fill="${shade(C,-.12)}" stroke="${o}" stroke-width="2.5"/>`+
 part(EP(100,88,34,32),"#5a7fe0",{noRim:1})+`<ellipse cx="100" cy="92" rx="25" ry="24" fill="#231c4a"/>`+
 `<ellipse cx="89" cy="90" rx="6" ry="8" fill="#fff6a8"/><ellipse cx="111" cy="90" rx="6" ry="8" fill="#fff6a8"/><circle cx="91" cy="87" r="2.2" fill="#fff"/><circle cx="113" cy="87" r="2.2" fill="#fff"/><path d="M94 104q6 4 12 0" stroke="#fff6a8" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="100" rx="5" ry="2.6" fill="#ff7fa3" opacity=".7"/><ellipse cx="120" cy="100" rx="5" ry="2.6" fill="#ff7fa3" opacity=".7"/>
 <path d="M92 118l-4 22M108 118l4 22" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="142" r="3" fill="#fff"/><circle cx="112" cy="142" r="3" fill="#fff"/>`+
 part("M62 118c-22 4-34 22-30 40 8 4 16-2 20-10l10-14Z",C)+part(EP(34,160,9,7),"#ffe58a",{ol:"#c9961e"})+
 part("M138 118c20-6 34-26 32-44-8-4-16 2-20 10l-10 16Z",C)+part(EP(168,72,9,7),"#ffe58a",{ol:"#c9961e"})+
 `<circle cx="160" cy="40" r="7" fill="#e9f6ff" stroke="#9fd0ff" stroke-width="2"/><circle cx="174" cy="26" r="4.5" fill="#e9f6ff" stroke="#9fd0ff" stroke-width="2"/>${spark(34,52,.8,"#cde7ff")}`)},
riple(f){const cols=["#c4b0ff","#ff9fbd","#ffe066","#fff4e6","#9fd8ff"],C=cols[f]||cols[0],o=OL(C);
 const acc=[`<path d="M100 40c-2-12 6-18 14-14-2 8-8 12-14 14Z" fill="${shade(C,-.2)}" stroke="${o}" stroke-width="2"/>`,
 `<path d="M84 44c8-10 24-10 32 0-10 6-22 6-32 0Z" fill="#3fbf6a" stroke="#1f8a46" stroke-width="2"/><path d="M100 42v-12" stroke="#1f8a46" stroke-width="3" stroke-linecap="round"/>`,
 `<circle cx="134" cy="50" r="12" fill="#fff6b0" stroke="#e0b800" stroke-width="2"/><path d="M134 38v24M122 50h24M126 42l16 16M142 42l-16 16" stroke="#ffd200" stroke-width="2"/>`,
 `<path d="M100 22c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24Z" fill="#fff" stroke="#c9c0e0" stroke-width="2"/>`,
 `<path d="M120 46a9 9 0 0 1 16-6 8 8 0 0 1 12 6 7 7 0 0 1-2 14h-24a7 7 0 0 1-2-14Z" fill="#fff" stroke="#9fc8ef" stroke-width="2"/>`][f]||"";
 const dots=f===1?[[68,92],[134,86],[80,142],[126,136],[62,120]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="2.4" ry="3.6" fill="#fff6b0"/>`).join(""):"";
 return W("",sh2(46)+`<path d="M84 150v24M116 150v24" stroke="${o}" stroke-width="3.4"/>`+part(EP(80,178,13,8),shade(C,-.25))+part(EP(120,178,13,8),shade(C,-.25))+
 part(fuzz(100,106,54,26,8),C)+`<path d="${fuzz(100,106,42,20,4)}" fill="none" stroke="${shade(C,.55)}" stroke-width="2" opacity=".8"/>`+
 `<path d="M96 54c-4-10 8-16 12-8" stroke="${o}" stroke-width="3" fill="none" stroke-linecap="round"/>`+acc+dots+face2(100,104,1.15,{m:"w",gap:19,ic:f===4?"#2f8fe0":f===1?"#d0507a":"#7a5ad8"}))},
krepa(){const piece=(x,y,w,h,c,rot)=>`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})">${part(`M${x} ${y}h${w}v${h}h${-w}Z`,c,{w:2.6})}<rect x="${x}" y="${y+h*.3}" width="${w}" height="${h*.4}" fill="#fff" opacity=".85"/><path d="M${x+2} ${y+h*.5}l${w/6} -3 ${w/6} 3 ${w/6} -3 ${w/6} 3 ${w/6} -3" stroke="${c}" stroke-width="2" fill="none"/></g>`;
 const tip=(x,c,rot)=>`<g transform="rotate(${rot} ${x} 60)">${part(`M${x-11} 64L${x} 26 ${x+11} 64Z`,c,{w:2.6})}<rect x="${x-11}" y="60" width="22" height="10" fill="#fff" stroke="${OL(c)}" stroke-width="2"/></g>`;
 return W("",sh2(56)+`<path d="M24 60c8-8 14 4 22-4M166 100c4-4 8 4 12 0M150 30l8 8m0-8-8 8" stroke="#7a6bff" stroke-width="3" fill="none" stroke-linecap="round"/>${spark(38,96,.7,"#ffd23f")}`+
 piece(60,162,28,16,"#3fb7ff",-6)+piece(112,162,28,16,"#3fcf7a",6)+piece(20,110,40,18,"#ffcf3f",-28)+piece(140,110,40,18,"#b07cff",28)+
 tip(76,"#3fb7ff",-18)+tip(100,"#ffcf3f",0)+tip(124,"#3fcf7a",18)+
 part("M60 96q0-30 40-30t40 30v54q0 16-16 16H76q-16 0-16-16Z","#ff6f86")+`<rect x="60" y="120" width="80" height="28" fill="#fff4e8" stroke="#c43a55" stroke-width="2.4"/><path d="M62 134l8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 6 4" stroke="#ff8a65" stroke-width="2.4" fill="none"/>`+
 face2(100,96,.95,{gap:17,m:"fang",my:12,ic:"#c43a55"}))},
water(){const C="#4ec2ff",o=OL(C),F="#8fdcff";return W("",sh2(52)+
 part("M138 104c20-30 44-30 50-20-6 12-6 28 0 40-6 10-30 10-50-20Z",F)+`<path d="M152 100c10-10 22-14 30-12M152 108c10 8 22 12 30 10" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`+
 part("M82 58c6-22 28-26 38-14-14 2-22 8-24 18Z",F)+part(EP(96,108,62,52),C)+
 `<path d="M44 128c16 26 80 30 104 2-8 24-34 34-54 34-24 0-44-14-50-36Z" fill="#d4f4ff"/><path d="M122 70c8 12 10 26 6 40M136 80c4 10 4 20 2 28" stroke="#2f8fe0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>`+
 part("M70 142c-12 14-10 28 2 32 6-8 6-22-2-32Z",F)+
 `<circle cx="70" cy="42" r="9" fill="#eafaff" stroke="#8fd3ff" stroke-width="2"/><circle cx="90" cy="30" r="7" fill="#eafaff" stroke="#8fd3ff" stroke-width="2"/><circle cx="54" cy="30" r="6" fill="#eafaff" stroke="#8fd3ff" stroke-width="2"/><circle cx="67" cy="39" r="2.4" fill="#fff"/>`+
 face2(86,102,1.1,{gap:18,m:"o",ic:"#2f6fd6"}))},
flitty(){const C="#5fd9c0",o=OL(C);return W("",sh2(60)+
 part("M60 178C48 150 50 104 62 80 70 56 84 44 100 44s32 12 38 34c6 26 2 54 10 74 8 16 22 18 34 10l6-2-4 16-14 0c-14 6-30 4-44 2-24 2-56 4-72 0Z",C)+
 `<path d="M178 152l10-4-4 10Z" fill="#a98bff" stroke="${o}" stroke-width="2.4" stroke-linejoin="round"/>
 <path d="M78 176c-6-28-2-62 22-64 24 2 28 34 22 64Z" fill="#dcfff6"/>
 ${[[72,74],[128,78],[64,110],[140,114],[150,150]].map(p=>`<path d="${star5(p[0],p[1],6,2.6)}" fill="#a98bff"/>`).join("")}`+
 part("M64 130c-20 2-32 16-32 26 12 4 26-4 34-14Z",C)+part("M136 130c20 2 32 16 32 26-12 4-26-4-34-14Z",C)+
 `<ellipse cx="100" cy="106" rx="16" ry="11" fill="#fff" stroke="${o}" stroke-width="2"/><ellipse cx="100" cy="100" rx="5" ry="3.6" fill="#2a1f3d"/><path d="M100 104v4m0 0q-5 5-9 1m9-1q5 5 9 1" stroke="#2a1f3d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <g fill="#2a6b60"><circle cx="90" cy="108" r="1.6"/><circle cx="86" cy="112" r="1.6"/><circle cx="110" cy="108" r="1.6"/><circle cx="114" cy="112" r="1.6"/></g>`+
 eye2(80,84,1.05,"#2a9f88")+eye2(120,84,1.05,"#2a9f88")+blush(66,134,100,1))},
sandy(){const C="#f3cd7c",o=OL(C);return W("",sh2(40)+`<path d="M86 160l-6 18M114 160l6 18" stroke="${o}" stroke-width="3.4" stroke-linecap="round"/>`+part(EP(78,180,9,5),shade(C,-.2))+part(EP(122,180,9,5),shade(C,-.2))+
 part("M54 116c-2-30 18-56 48-58 30 0 50 24 48 54-2 30-20 50-48 50s-46-18-48-46Z",C)+
 `${[[70,130],[134,124],[120,154],[78,92],[136,94],[98,150],[60,112],[110,72]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="#c99a3e"/>`).join("")}<path d="M66 84l14 8M140 106l6 12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`+
 part("M82 62c4-20 30-22 38-4-12-6-26-4-38 4Z","#ffb8c8",{ol:"#e07a96"})+`<path d="M92 58l2-10M100 56l4-9M108 58l6-7" stroke="#e07a96" stroke-width="2"/>`+
 part("M56 120c-12 0-18 8-16 16 8 0 14-6 18-10Z",C)+part("M148 120c12 0 18 8 16 16-8 0-14-6-18-10Z",C)+
 face2(102,112,.95,{gap:16,m:"smile",ic:"#a8742e"})+spark(156,58,.6))},
sandycastle(){const C="#f0c672",o=OL(C);const tower=(x,w,top,h)=>part(`M${x} ${top}h${w}v${h}h${-w}Z`,C)+part(`M${x-4} ${top}h${w+8}v-12h-${(w+8)/5}v7h-${(w+8)/5}v-7h-${(w+8)/5}v7h-${(w+8)/5}v-7h-${(w+8)/5}Z`,C,{w:2.8});
 return W("",sh2(74)+`<path d="M18 180h164" stroke="${o}" stroke-width="3"/>`+tower(26,36,98,82)+tower(138,36,98,82)+tower(62,76,64,116)+
 `<path d="M100 52V18" stroke="#8a5a2a" stroke-width="3"/><path d="M100 18l28 8-28 8Z" fill="#ff6b81" stroke="#c43a55" stroke-width="2" stroke-linejoin="round"/>
 <path d="M38 126a6 6 0 0 1 12 0v12H38ZM150 126a6 6 0 0 1 12 0v12h-12Z" fill="#9a6a2e"/><path d="M86 180v-20a14 14 0 0 1 28 0v20Z" fill="#8a5a2a" stroke="${o}" stroke-width="3"/>
 <path d="M38 160c4-6 12-6 14 0M148 160c4-6 12-6 14 0" stroke="#ffb6c8" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${[[74,144],[126,148],[44,108],[156,104],[80,80],[122,80]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="#b8863a"/>`).join("")}<path d="${star5(72,162,8,3.4)}" fill="#ffd23f" stroke="#d9a800" stroke-width="1.5"/>`+
 face2(100,104,1.05,{gap:18,m:"open",my:14,ic:"#a8742e"}))},
lopo(){const C="#fbf8ff";return W("",sh2(46)+part(EP(80,178,11,7),"#7fd3a8")+part(EP(120,178,11,7),"#7fd3a8")+
 part("M100 38c34 0 56 46 56 82 0 34-24 56-56 56s-56-22-56-56c0-36 22-82 56-82Z",C,{ol:"#9aa6e0"})+
 `<path d="M54 88c6-30 24-50 46-50s40 20 46 50l-12 6-14-10-12 10-12-10-12 10-14-10Z" fill="#ffd6ec" opacity=".55"/><path d="M52 92l14 8 12-10 12 10 12-10 12 10 14-10 14 8" stroke="#9aa6e0" stroke-width="3" fill="none" stroke-linejoin="round"/>
 ${[[70,142],[134,138],[118,162],[62,120]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5.5" fill="#bfe6ff"/>`).join("")}`+
 face2(100,124,1,{gap:17,m:"smile",ic:"#3d8bff"})+spark(156,58,.8)+spark(40,72,.6,"#ffd6ec")+spark(164,140,.5,"#bfe6ff"))},
turtle(){const C="#4aa8ff",S="#2c63c9",o=OL(C);return W("",sh2(74)+part("M50 150c-26 4-40 20-36 30 16 4 32-6 44-18Z",C)+part("M150 150c26 4 40 20 36 30-16 4-32-6-44-18Z",C)+part(EP(70,178,16,8),C)+part(EP(130,178,16,8),C)+
 part("M34 154c0-50 30-78 66-78s66 28 66 78Z",S)+`<path d="M100 92l18 12v22l-18 12-18-12v-22Z M60 112l14 10v18M140 112l-14 10v18M82 104L66 96M118 104l16-8" stroke="#9fd0ff" stroke-width="3" fill="none" stroke-linejoin="round"/>`+
 part("M28 150h144v10H28Z","#ffe08a",{ol:"#c9961e",w:2.6})+part(EP(100,62,40,34),C)+
 part("M70 78c4 34 20 52 30 52s26-18 30-52c-10 8-50 8-60 0Z","#ffffff",{ol:"#b8c6e4"})+`<path d="M86 96c2 10 6 16 6 24M100 98v26M114 96c-2 10-6 16-6 24" stroke="#d5e0f4" stroke-width="2" fill="none"/>
 <path d="M72 46c6-7 15-7 19 0M109 46c6-7 15-7 19 0" stroke="#f4f7ff" stroke-width="5" fill="none" stroke-linecap="round"/>`+
 eye2(84,60,.9,"#1c3f8a")+eye2(116,60,.9,"#1c3f8a")+`<path d="M93 80q7 5 14 0" stroke="#3a1f3d" stroke-width="2.6" fill="none" stroke-linecap="round"/>`)}
});

// ===== 볼 2판: 새싹 꼭지가 달린 반짝 구슬 =====
ballSVG=function(id,size=64){const b=BALL[id],c1=b.c1||"#ffd23f",c2=b.c2||"#b07cff",d=CP(50,54,34),cl=GID();
 let fill=part(d,c1,{ol:shade(c2,-.35),sx:10,sy:12});
 if(b.rain)fill=`<clipPath id="${cl}"><path d="${d}"/></clipPath><g clip-path="url(#${cl})">${["#ff6b81","#ffb02e","#ffe14a","#4fd38a","#4fb0ff","#9a7cff"].map((c,i)=>`<rect x="0" y="${20+i*12}" width="100" height="12.5" fill="${c}"/>`).join("")}</g><path d="${d}" fill="none" stroke="#6a3fb0" stroke-width="3.2"/>`;
 if(id==="galaxy")fill=part(d,"#2a2470",{ol:"#0c0830",sx:10,sy:12})+`<clipPath id="${cl}"><path d="${d}"/></clipPath><g clip-path="url(#${cl})"><ellipse cx="50" cy="56" rx="30" ry="10" fill="#8a6cff" opacity=".35" transform="rotate(-25 50 56)"/>${spark(36,44,.5)}${spark(64,66,.45,"#9fe0ff")}${spark(62,38,.35)}${spark(34,70,.3,"#ffd6f0")}<circle cx="50" cy="56" r="3.4" fill="#fff"/></g>`;
 const band="";
 const em={leaf:`<path d="M50 40c-8 4-10 14-4 22 8-4 10-14 4-22Z" fill="#fff"/>`,star:`<path d="${star5(50,52,12,5.5)}" fill="#fff"/>`,
 star2:`<path d="${star5(44,50,10,4.5)}" fill="#fff"/><path d="${star5(60,58,6.5,3)}" fill="#fff6c2"/>`,bolt:`<path d="M54 36 40 56h10l-4 14 16-22H52Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,
 crown:`<path d="M36 62l2-18 8 8 4-12 4 12 8-8 2 18Z" fill="#ffe14a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,heart:`<path d="M50 66c-16-10-16-24-6-24 3 0 5 2 6 5 1-3 3-5 6-5 10 0 10 14-6 24Z" fill="#fff" stroke="#ff6b81" stroke-width="1.5"/>`,galaxy:""}[b.em];
 return`<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><ellipse cx="50" cy="93" rx="24" ry="5" fill="#2a1a6a" opacity=".16"/>
 <path d="M50 22c-2-8 2-14 8-16" stroke="#3f8a3f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 16c6-8 18-8 22 0-8 6-16 6-22 0Z" fill="#5fcf6f" stroke="#2f8a3f" stroke-width="2"/><path d="M48 18c-6-6-16-6-18 1 7 4 13 4 18-1Z" fill="#7be08a" stroke="#2f8a3f" stroke-width="2"/>
 ${fill}${band}${em}<ellipse cx="36" cy="36" rx="9" ry="5" fill="#fff" opacity=".7" transform="rotate(-35 36 36)"/><circle cx="68" cy="72" r="2.4" fill="#fff" opacity=".6"/></svg>`};
stoneSVG=function(size=64){const g=GID();return`<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><radialGradient id="${g}"><stop offset="0" stop-color="#bff6ff" stop-opacity=".8"/><stop offset="1" stop-color="#bff6ff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#${g})"/><ellipse cx="50" cy="93" rx="20" ry="4.5" fill="#2a1a6a" opacity=".16"/>
 <path d="M50 8 74 26 80 56 50 88 20 56 26 26Z" fill="#5fe0c8" stroke="#1f6f9a" stroke-width="3" stroke-linejoin="round"/>
 <path d="M50 8 62 30 50 40 38 30Z" fill="#c8fff4"/><path d="M26 26 38 30 50 40 20 56Z" fill="#8ff0dc"/><path d="M74 26 62 30 50 40 80 56Z" fill="#3fc4c8"/><path d="M20 56 50 40 50 88Z" fill="#4fd0d8"/><path d="M80 56 50 40 50 88Z" fill="#2f9fd0"/>
 <path d="M50 8 74 26 80 56 50 88 20 56 26 26Z" fill="none" stroke="#1f6f9a" stroke-width="3" stroke-linejoin="round"/>${spark(68,22,.55)}${spark(30,70,.35,"#e6fffa")}</svg>`};

// ===== 단어 그림 =====
const WPIC={
 desk:`<svg viewBox="0 0 100 100"><rect x="10" y="34" width="80" height="12" rx="3" fill="#d08f55" stroke="#7a4a1e" stroke-width="3"/><rect x="16" y="46" width="8" height="40" fill="#b07040" stroke="#7a4a1e" stroke-width="3"/><rect x="76" y="46" width="8" height="40" fill="#b07040" stroke="#7a4a1e" stroke-width="3"/><rect x="52" y="46" width="24" height="18" fill="#e8a868" stroke="#7a4a1e" stroke-width="3"/><circle cx="64" cy="55" r="2.5" fill="#7a4a1e"/><rect x="22" y="20" width="22" height="14" rx="2" fill="#6a9bff" stroke="#2f5fc4" stroke-width="2.5"/><path d="M58 32l14-14 4 4-14 14" fill="#ffd23f" stroke="#c48a00" stroke-width="2.5"/></svg>`,
 block:`<svg viewBox="0 0 100 100"><rect x="12" y="52" width="34" height="34" rx="5" fill="#ff6b81" stroke="#c43a55" stroke-width="3"/><text x="29" y="79" font-size="24" font-family="Fredoka,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">A</text><rect x="54" y="52" width="34" height="34" rx="5" fill="#4fb0ff" stroke="#2f6fd6" stroke-width="3"/><text x="71" y="79" font-size="24" font-family="Fredoka,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">B</text><rect x="33" y="16" width="34" height="34" rx="5" fill="#ffd23f" stroke="#c48a00" stroke-width="3"/><text x="50" y="43" font-size="24" font-family="Fredoka,sans-serif" font-weight="700" text-anchor="middle" fill="#7a5a00">C</text></svg>`
};
const EFIX={desk:"svg:desk",chair:"🪑",cup:"☕",block:"svg:block",friend:"🧑‍🤝‍🧑",lamp:"💡",doll:"🧸",eye:"👀",grape:"🍇"};
ALL_WORDS.forEach(w=>{if(EFIX[w.en])w.e=EFIX[w.en]});
function wordPic(w,big){if(w.t==="count")return`<span class="numpic"><b class="en">${NUMV[w.en]}</b><span class="dots">${"<i></i>".repeat(NUMV[w.en])}</span></span>`;
 if(w.t==="color")return`<span class="colpic" style="background:${COLV[w.en]}"></span>`;
 if(w.e.startsWith("svg:"))return`<span class="svgpic">${WPIC[w.e.slice(4)]}</span>`;return`<span class="emo">${w.e}</span>`}

// ===== 탐험 배경 =====
function sceneSVG(p){const sk=GID();const sky=(a,b)=>`<defs><linearGradient id="${sk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="320" fill="url(#${sk})"/>`;
 const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="30" ry="12"/><circle cx="-12" cy="-8" r="12"/><circle cx="8" cy="-12" r="15"/></g>`;
 const tree=(x,y,s=1,c="#5fc46a")=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="0" width="10" height="34" rx="3" fill="#9a6238"/><circle cx="0" cy="-8" r="26" fill="${c}"/><circle cx="-14" cy="4" r="16" fill="${shade(c,-.12)}"/><circle cx="14" cy="2" r="17" fill="${shade(c,-.08)}"/><circle cx="-8" cy="-18" r="8" fill="#fff" opacity=".25"/></g>`;
 const pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="10" width="8" height="18" fill="#7a4a26"/><path d="M0-46 22-10H-22Z M0-30 28 14H-28Z" fill="#3f9b5a"/></g>`;
 const palm=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0q6-50 -4-90" stroke="#a8742e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-4-90q-30-10-48 10 22-4 48-10Zm0 0q28-14 48 4-22-2-48-4Zm0 0q-14 22-34 30 18-16 34-30Zm0 0q18 18 32 34-18-12-32-34Z" fill="#3fbf6a" stroke="#2a8a46" stroke-width="2"/></g>`;
 const id=p.id;let s="";
 if(id==="home")s=sky("#ffeaf2","#ffe0ec")+`<rect x="40" y="36" width="110" height="96" rx="8" fill="#cfeeff" stroke="#fff" stroke-width="8"/><path d="M95 36v96M40 84h110" stroke="#fff" stroke-width="6"/>${cloud(80,64,.7)}<path d="M28 30h134v14H28Z" fill="#ff9fbd"/><path d="M28 44q20 30 16 100M162 44q-20 30-16 100" stroke="#ff9fbd" stroke-width="14" fill="none" opacity=".8"/>
 <rect x="232" y="70" width="130" height="10" rx="5" fill="#c98b53"/><rect x="246" y="44" width="14" height="26" rx="2" fill="#6a9bff"/><rect x="262" y="50" width="12" height="20" rx="2" fill="#ffd23f"/><rect x="276" y="40" width="14" height="30" rx="2" fill="#ff6b81"/><circle cx="330" cy="58" r="12" fill="#7be0b0"/><path d="M322 46q8-12 16 0" stroke="#2fb37a" stroke-width="3" fill="none"/>
 <rect y="214" width="400" height="106" fill="#f4cfae"/><path d="M0 214h400" stroke="#d9a882" stroke-width="5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*56} 214l-30 106" stroke="#e8bb94" stroke-width="2"/>`).join("")}<ellipse cx="200" cy="270" rx="150" ry="34" fill="#c6b2ff" opacity=".7"/><ellipse cx="200" cy="270" rx="120" ry="24" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".8"/>`;
 else if(id==="beach")s=sky("#8fd8ff","#d9f4ff")+`<circle cx="330" cy="56" r="30" fill="#fff3a0"/><circle cx="330" cy="56" r="42" fill="#fff3a0" opacity=".35"/>${cloud(90,60)}${cloud(220,40,.7)}
 <path d="M0 140h400v80H0Z" fill="#3fb4f0"/><path d="M0 150q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><path d="M0 176q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#9fe0ff" stroke-width="4" fill="none"/>
 <path d="M60 120l30-30 30 30Z" fill="#fff"/><path d="M90 90v34" stroke="#8a5a2a" stroke-width="3"/><path d="M66 124h50l-6 8H72Z" fill="#ff6b81"/>
 <path d="M0 204q100-26 200-6t200-8v130H0Z" fill="#ffe3a6"/><path d="M0 214q100-22 200-4t200-8" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>${palm(370,250)}<path d="M40 280q10-14 22 0Z" fill="#ffb6c8"/><path d="${star5(330,292,10,4)}" fill="#ff9a2e"/><circle cx="120" cy="296" r="4" fill="#e8c88a"/><circle cx="260" cy="276" r="3" fill="#e8c88a"/>`;
 else if(id==="park")s=sky("#a8e4ff","#e4f8ff")+`${cloud(80,56)}${cloud(300,40,.8)}<path d="M0 170q70-40 150-10t250-10v170H0Z" fill="#9de08a"/><path d="M0 220q120-30 240 0t160 0v100H0Z" fill="#7fd06e"/><path d="M180 320q20-70 60-110t100-20" stroke="#f2dfb4" stroke-width="34" fill="none"/>${tree(50,150,1.2)}${tree(350,140,1)}${tree(250,160,.8,"#6fd07a")}
 <g transform="translate(70 230)"><rect width="80" height="8" rx="3" fill="#c98b53"/><rect y="-16" width="80" height="8" rx="3" fill="#c98b53"/><rect x="6" y="8" width="6" height="18" fill="#7a5a3a"/><rect x="68" y="8" width="6" height="18" fill="#7a5a3a"/></g>${["#ff8fb8","#ffe14a","#fff"].map((c,i)=>`<circle cx="${30+i*140}" cy="${290-i*8}" r="5" fill="${c}"/>`).join("")}`;
 else if(id==="school")s=sky("#ffe9a8","#fff6d8")+`${cloud(320,50,.8)}<path d="M120 60h160v150H120Z" fill="#ffb8a0" stroke="#c45a40" stroke-width="4"/><path d="M110 62l90-40 90 40Z" fill="#ff6b5e" stroke="#c43a30" stroke-width="4" stroke-linejoin="round"/><circle cx="200" cy="44" r="12" fill="#fff" stroke="#c43a30" stroke-width="3"/><path d="M200 36v8l6 4" stroke="#c43a30" stroke-width="2.5" fill="none"/>
 ${[140,180,236].map(x=>`<rect x="${x}" y="84" width="26" height="26" rx="3" fill="#cfeeff" stroke="#fff" stroke-width="3"/><rect x="${x}" y="130" width="26" height="26" rx="3" fill="#cfeeff" stroke="#fff" stroke-width="3"/>`).join("")}<rect x="186" y="168" width="28" height="42" fill="#8a5a3a"/><path d="M0 210h400v110H0Z" fill="#e8c88a"/><path d="M40 260h320" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>${tree(60,190,.9)}${tree(345,186,1)}`;
 else if(id==="forest")s=sky("#bfe8ff","#e6f7ea")+`<path d="M0 170 80 70 150 150 230 50 330 160 400 110v210H0Z" fill="#8fcf9a"/><path d="M210 74 230 50 250 74Z" fill="#fff"/><path d="M0 200q100-40 200-10t200-10v140H0Z" fill="#5fb46a"/>${pine(40,190,1.1)}${pine(100,210,.9)}${pine(330,196,1.2)}${pine(370,220,.9)}<path d="M150 320q30-60 50-120" stroke="#d8c08a" stroke-width="22" fill="none"/>${["#ff6b81","#fff","#ffe14a"].map((c,i)=>`<circle cx="${250+i*30}" cy="${280-i*6}" r="4" fill="${c}"/>`).join("")}`;
 else{const L={jp:`<path d="M150 170 230 70l26 30 24-10 60 80Z" fill="#8fa8d8"/><path d="M216 88 230 70l14 18-8 8-6-6-6 6Z" fill="#fff"/><path d="M60 120h70M68 132h54M74 120v80M116 120v80" stroke="#e8364a" stroke-width="9" stroke-linecap="round"/>`,
  cn:`<path d="M0 170l40-10 20 6 30-12 30 8 30-10 40 10 40-8 40 10 40-6 40 8 50-6v20H0Z" fill="#c9a06a"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${i*42}" y="150" width="14" height="14" fill="#b08850"/>`).join("")}${[90,280].map(x=>`<g transform="translate(${x} 70)"><path d="M0-18v8" stroke="#8a5a2a" stroke-width="2"/><ellipse cx="0" cy="6" rx="14" ry="16" fill="#ff4d5e"/><rect x="-8" y="-12" width="16" height="4" fill="#ffc21a"/><rect x="-8" y="20" width="16" height="4" fill="#ffc21a"/></g>`).join("")}`,
  tw:`<path d="M196 30h8v20h8v20h8v24h8v24h8v40h-64v-40h8V94h8V70h8V50h8Z" fill="#8fd8c8" stroke="#3f9b8a" stroke-width="3"/>${[60,90,120].map(y=>`<path d="M176 ${y+20}h48" stroke="#fff" stroke-width="2"/>`).join("")}`,
  vn:`${[60,140,260,340].map((x,i)=>`<g transform="translate(${x} ${60+i%2*14})"><path d="M0-14v6" stroke="#8a5a2a" stroke-width="2"/><ellipse cx="0" cy="8" rx="13" ry="15" fill="${["#ffd23f","#ff6b81","#3fcf7a","#ff9a2e"][i]}"/></g>`).join("")}<path d="M0 180q100-20 200 0t200 0v20H0Z" fill="#5fc46a"/><path d="M40 182l30-14 30 14Z M260 182l30-14 30 14Z" fill="#e8c88a"/>`,
  th:`<path d="M140 170V110h120v60Z" fill="#ffd27a" stroke="#c48a00" stroke-width="3"/><path d="M120 116 200 40l80 76Z" fill="#ff8a3d" stroke="#c45a14" stroke-width="3" stroke-linejoin="round"/><path d="M150 92 200 54l50 38" fill="#3fbf6a"/><path d="M200 40V18" stroke="#ffc21a" stroke-width="4"/>${palm(60,190)}`,
  ph:`${palm(80,200)}${palm(330,196)}<path d="M0 160h400v30H0Z" fill="#3fb4f0"/><path d="M150 150l20-40 20 40Z M190 150l30-60 30 60Z" fill="#5fb46a"/>`,
  us:`${[[40,80,36],[84,50,30],[120,96,26],[270,60,34],[310,90,30],[350,40,36]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${190-b[1]}" fill="#9aa8e0" stroke="#7080c0" stroke-width="2"/>${[0,1,2,3].map(r=>`<rect x="${b[0]+6}" y="${b[1]+10+r*22}" width="8" height="10" fill="#fff6a8"/>`).join("")}`).join("")}<path d="${star5(200,70,26,11)}" fill="#ffe14a" stroke="#c49200" stroke-width="3"/>`,
  fr:`<path d="M200 30 212 100h-24Z M188 100h24l16 90h-56Z" fill="none" stroke="#8a7a6a" stroke-width="5" stroke-linejoin="round"/><path d="M180 140h40M176 100h48" stroke="#8a7a6a" stroke-width="5"/><path d="M186 190q14-30 28 0" stroke="#8a7a6a" stroke-width="5" fill="none"/>${tree(70,170,.8)}${tree(330,170,.8)}`,
  etc:`<circle cx="200" cy="100" r="60" fill="#5fb0ff" stroke="#2f6fd6" stroke-width="4"/><path d="M160 80q20-20 40 0t10 30q-20 10-30-10t-20-20Zm60 30q20-10 30 10-10 20-30 10Z" fill="#5fcf6f"/><path d="M90 60q110-60 220 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 6"/><path d="M300 54l14-4-6 12Z" fill="#fff"/>`}[id]||"";
  s=sky("#9fd6ff","#e6f5ff")+cloud(70,50,.8)+cloud(320,36,.6)+L+`<path d="M0 190q100-24 200-4t200-6v140H0Z" fill="${shade(p.bg[1],-.12)}"/><path d="M0 230q120-20 240 0t160-6v96H0Z" fill="${shade(p.bg[1],-.2)}"/><text x="370" y="300" font-size="34" text-anchor="end">${p.flag}</text>`}
 return`<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">${s}</svg>`}

// 다른 타몬도 같은 눈으로
const _eye1=eye;eye=function(x,y,s,k){return(!k||k==="round")?eye2(x,y,s*.92):_eye1(x,y,s,k)};
