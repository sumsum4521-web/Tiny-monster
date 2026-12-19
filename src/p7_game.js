
// ================= 탐험 =================
// 포고처럼 모든 장소가 같은 지도 배경
function mapScene(){const rd=(d,w=26)=>`<path d="${d}" stroke="#d8cc98" stroke-width="${w+8}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fbf8e6" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const blocks=[[90,90,150,110],[300,70,120,150],[520,110,170,100],[110,330,130,150],[560,330,150,170],[80,600,180,120],[320,620,140,110],[560,620,160,120]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="14" fill="#c7ecbf"/><rect x="${b[0]+12}" y="${b[1]+12}" width="${b[2]-24}" height="${b[3]-24}" rx="10" fill="#d6f2cf"/>`).join("");
 const trees=[[260,300],[290,330],[250,350],[470,520],[500,500],[430,560],[700,260],[60,470],[380,250]].map(t=>`<circle cx="${t[0]}" cy="${t[1]}" r="16" fill="#79cc72"/><circle cx="${t[0]-4}" cy="${t[1]-5}" r="7" fill="#9be08f"/>`).join("");
 return`<div class="sky"><i></i><i></i></div><div class="plane"><svg viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="800" fill="#9fdc96"/>${blocks}
 <path d="M380 400c60-40 160-30 200 30s-10 120-90 120-150-90-110-150Z" fill="#8fd88a"/><path d="M0 520c120-30 200 40 330 10s200-90 470-40v90c-200-30-300 40-470 60S100 620 0 610Z" fill="#7cc9f5"/>
 ${rd("M0 270H800")}${rd("M270 0V800")}${rd("M540 0c-20 200 40 300 0 520s20 200 10 280",22)}${rd("M0 470c200-10 300 30 520 0s200-20 280 0",18)}${rd("M270 270 540 520",16)}${trees}</svg></div><div class="fog"></div>`}

function exploreTab(){const card=p=>{const sp=[...new Set(p.mons.map(m=>m[0]))],got=sp.filter(s=>U.caught[s]).length;const peek=sp.find(s=>U.caught[s])||sp[0];
 return`<button class="place" data-a="place" data-p="${p.id}" style="background:linear-gradient(160deg,${p.bg[0]},${p.bg[1]})"><span class="em">${p.flag||p.deco}</span><span><b>${p.name}</b><br><small>잡은 타몬 ${got}/${sp.length} · 기본 ${p.rate}%</small></span><span class="peek" style="${U.caught[peek]?"":"filter:brightness(0);opacity:.18"}">${monSVG(peek,0)}</span></button>`};
 return`<h2>어디로 탐험할까요?</h2><p class="muted" style="margin:4px 0 0">지금 있는 곳을 골라요. 장소마다 사는 타몬이 달라요!</p>
 <div class="sec"><h3>🇰🇷 우리나라</h3></div><div class="places">${PLACES.filter(p=>p.group==="kr").map(card).join("")}</div>
 <div class="sec"><h3>✈️ 해외여행</h3></div><div class="places">${PLACES.filter(p=>p.group==="world").map(card).join("")}</div>
 <p class="muted small center" style="margin-top:18px">여행 갔을 때 그 나라를 고르면 그 나라 타몬이 나와요.</p>`}
let SPAWN={place:null,list:[]};
function spawnAt(pid){const p=PLACE[pid];const used=[];SPAWN={place:pid,list:[0,1,2].map(()=>{let sp=wpick(p.mons);for(let k=0;k<6&&used.includes(sp)&&p.mons.length>=3;k++)sp=wpick(p.mons);used.push(sp);const s=SPECIES[sp];const form=s.fw?wpick(s.fw.map((w,i)=>[i,w])):0;U.seen[sp]=1;return{sp,form,gone:false}})};save()}
const SPOTS=[[4,20,.78],[38,10,.7],[64,42,.92]];
SCREENS.place=()=>{const p=PLACE[SPAWN.place];
 const scene=mapScene();
 return`<div class="acthead"><button class="iconbtn" data-a="backexp" aria-label="뒤로">‹</button><div class="grow"><h3>${p.flag||p.deco} ${p.name}</h3><div class="muted small">${p.desc||"이 나라에만 사는 타몬이 있어요!"}</div></div></div>
 <div class="screen" style="padding-top:4px"><div class="field-scene pogo">${scene}<div class="here"><span class="ring"></span><div class="me">${monSVG("player",U.avatar)}</div></div>${SPAWN.list.map((s,i)=>`<button class="spawn ${s.gone?"gone":""}" style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%;--sc:${SPOTS[i][2]}" data-a="tapmon" data-i="${i}"><div class="mon" style="animation-delay:${i*.4}s">${monSVG(s.sp,s.form)}</div><span class="nm">${esc(formName(s.sp,s.form))}${U.caught[s.sp]?"":`<span class="newtag">NEW</span>`}</span></button>`).join("")}</div>
 <div class="row" style="margin-top:14px"><div class="coin">${ballSVG("ball",30)}볼 ${U.balls.ball}</div><span class="muted small grow">타몬을 눌러서 잡아요!</span><button class="btn sun sm" data-a="respawn">🔄 다른 타몬 찾기</button></div></div>`};
let CM=null;
function rateOf(s,ball){const p=PLACE[SPAWN.place];const base=SPECIES[s.sp].rare?60:p.rate;return Math.min(100,base+BALL[ball].bonus)}
function catchModal(i){const s=SPAWN.list[i],sp=SPECIES[s.sp];const firstBall=BALLS.find(b=>U.balls[b.id]>0);CM={i,ball:firstBall?firstBall.id:"ball",busy:false};
 const m=modal(`<div class="center" id="cm"></div>`,()=>{CM=null;render()});CM.m=m;drawCatch()}
function drawCatch(msg){const s=SPAWN.list[CM.i],sp=SPECIES[s.sp],el=CM.m.el.querySelector("#cm");const has=BALLS.some(b=>U.balls[b.id]>0);
 el.innerHTML=`<div class="row" style="justify-content:center"><h2>${esc(formName(s.sp,s.form))}</h2><span class="type" style="background:${TYPES[sp.type].c}">${sp.type}</span>${sp.rare?`<span class="pill">✨ 희귀</span>`:""}</div>
 <div class="throw"><div class="tgt bob" id="tgt">${monSVG(s.sp,s.form)}</div><div class="fly" id="fly" style="display:none">${ballSVG(CM.ball,64)}</div></div>
 <div id="cmsg" style="min-height:30px;font-size:20px">${msg||`<span class="rate">잡힐 확률 <b>${rateOf(s,CM.ball)}%</b></span>`}</div>
 ${has?`<div class="ballpick">${BALLS.map(b=>`<button class="bp ${CM.ball===b.id?"on":""}" data-cb="${b.id}" ${U.balls[b.id]?"":"disabled"}>${ballSVG(b.id,48)}<b>×${U.balls[b.id]}</b>${b.name}${b.bonus?`<br>+${b.bonus}%`:""}</button>`).join("")}</div>
 <div class="row"><button class="btn ghost" data-close>그만</button><button class="btn cor grow" id="throw">볼 던지기!</button></div>`
 :`<p><b>볼이 없어요!</b><br>볼은 <b>오늘의 영어 공부</b>를 해야 얻을 수 있어요.<br><small class="muted">활동 5개 → 볼 3개 · 테스트 → 볼 최대 3개 · 영어 책방 → 볼 1개</small></p><div class="row" style="justify-content:center"><button class="btn ghost" data-close>나중에</button><button class="btn" data-close data-a="gostudy">📚 공부하러 가기</button></div>`}`;
 el.querySelectorAll("[data-cb]").forEach(b=>b.onclick=()=>{if(CM.busy)return;CM.ball=b.dataset.cb;drawCatch()});
 const t=el.querySelector("#throw");t&&(t.onclick=throwBall)}
async function throwBall(){if(CM.busy||!U.balls[CM.ball])return;CM.busy=true;const s=SPAWN.list[CM.i],el=CM.m.el;el.parentNode.dataset.lock=1;U.balls[CM.ball]--;save();
 el.querySelectorAll("button").forEach(b=>b.disabled=true);const fly=el.querySelector("#fly"),tgt=el.querySelector("#tgt"),msg=el.querySelector("#cmsg");
 fly.style.display="block";fly.classList.add("go");await sleep(600);tgt.classList.remove("bob");tgt.classList.add("in");fly.classList.remove("go");fly.classList.add("wob");msg.textContent="흔들흔들…";await sleep(1600);
 const ok=Math.random()*100<rateOf(s,CM.ball);
 if(ok){msg.innerHTML=`<b style="color:var(--ok);font-size:26px">잡았다! 🎉</b>`;confetti();const sp=SPECIES[s.sp];const isNew=!U.caught[s.sp];
  U.txp+=U.caught[s.sp]?10:20;U.mons.unshift({id:U.nextId++,sp:s.sp,form:s.form,lv:3+rnd(3),exp:0,iv:[rnd(7),rnd(7),rnd(7),rnd(7)]});U.caught[s.sp]=U.caught[s.sp]||{};U.caught[s.sp][s.form]=1;s.gone=true;save();
  delete el.parentNode.dataset.lock;await sleep(900);el.querySelector("#cm").innerHTML=`<div style="width:190px;margin:0 auto" class="bob">${monSVG(s.sp,s.form)}</div><h2>${esc(formName(s.sp,s.form))}${isNew?` <span class="newtag" style="font-size:15px">도감 등록!</span>`:""}</h2><p style="margin:6px 0">${esc(sp.desc)}</p><button class="btn wide" data-close>좋아요!</button>`}
 else{msg.innerHTML=`<b style="color:var(--cor)">앗! 빠져나왔어요!</b>`;tgt.classList.remove("in");tgt.style.animation="shake .4s";fly.style.display="none";fly.classList.remove("wob");await sleep(700);delete el.parentNode.dataset.lock;CM.busy=false;drawCatch(`<b style="color:var(--cor)">앗! 빠져나왔어요! 다시 던져 볼까요?</b>`)}}

// ================= 타몬 · 도감 =================
function monsTab(){const seg=V.mseg||"my";const total=Object.keys(SPECIES).length,got=Object.keys(U.caught).length;
 let body="";
 if(seg==="my"){body=U.mons.length?`<div class="mons">${U.mons.map(m=>`<button class="mcard" data-a="mon" data-id="${m.id}"><span class="lv">Lv.${m.lv}</span>${isTired(m)?`<span class="tired">💤${m.hpPct}%</span>`:""}${monSVG(m.sp,m.form)}<div>${esc(formName(m.sp,m.form))}</div></button>`).join("")}</div>`:`<div class="card center"><div style="width:140px;margin:0 auto;filter:brightness(0);opacity:.15">${monSVG("riple",0)}</div><p>아직 잡은 타몬이 없어요.<br>탐험에서 첫 타몬을 잡아 봐요!</p><button class="btn" data-a="tab" data-t="explore">탐험하러 가기</button></div>`}
 else{const groups=PLACES.map(p=>{let sp=[...new Set(p.mons.map(m=>m[0]))].filter(x=>speciesPlace(x)===p);sp=sp.flatMap(x=>evoChain(x));return[p,sp]}).filter(g=>g[1].length);
  body=groups.map(([p,sp])=>`<div class="sec"><h3>${p.flag||p.deco} ${p.name}</h3></div><div class="mons">${sp.map(s=>{const st=U.caught[s]?"":U.seen[s]?"seen":"unk";const forms=SPECIES[s].forms;return`<button class="mcard ${st}" data-a="dex" data-s="${s}">${monSVG(s,0)}<div>${st==="unk"?"???":esc(SPECIES[s].name)}${forms&&U.caught[s]?`<br><small class="muted">${Object.keys(U.caught[s]).length}/${forms.length} 모습</small>`:""}</div></button>`}).join("")}</div>`).join("")}
 return`<div class="row"><h2 class="grow">타몬</h2><span class="pill">도감 ${got} / ${total}</span></div>
 <div class="seg" style="margin-top:12px"><button data-a="mseg" data-s="my" class="${seg==="my"?"on":""}">내 타몬 (${U.mons.length})</button><button data-a="mseg" data-s="dex" class="${seg==="dex"?"on":""}">도감</button></div><div style="margin-top:14px">${body}</div>`}
function statBars(st){const mx={hp:200,atk:110,def:110,spd:110},nm={hp:"체력",atk:"공격",def:"방어",spd:"스피드"},col={hp:"#2bbf8a",atk:"#ff6b81",def:"#3d9bff",spd:"#ffb02e"};return Object.keys(nm).map(k=>`<div class="statb"><span>${nm[k]}</span><i><b style="width:${Math.min(100,st[k]/mx[k]*100)}%;background:${col[k]}"></b></i><span class="en">${st[k]}</span></div>`).join("")}
function moveList(sp){return[TACKLE,...SPECIES[sp].moves].map(mv=>`<div class="move"><span class="type" style="background:${mv[1]?TYPES[mv[1]].c:"#9a92c0"}">${mv[1]||"기본"}</span><span class="grow">${mv[0]}</span><small class="muted">${mv[3]?({heal:"체력 회복",up:"공격 올리기",guard:"막기",down:"상대 방어 내리기"})[mv[3]]:"위력 "+mv[2]}</small></div>`).join("")}
// 지친 타몬 회복: 볼 2개 또는 진화석 1개
const isTired=m=>m&&m.hpPct!=null&&m.hpPct<100;
function healHTML(m){return isTired(m)?`<div class="heal"><div><b>💤 지쳐 있어요 · 체력 ${m.hpPct}%</b><br><small class="muted">배틀에서 져서 체력이 줄었어요. 회복하면 다시 100%가 돼요.</small></div><div class="row" style="gap:6px"><button class="btn sm ok" data-heal="ball" data-hid="${m.id}" ${U.balls.ball>=2?"":"disabled"}>${ballSVG("ball",26)} 볼 2개</button><button class="btn sm sun" data-heal="stone" data-hid="${m.id}" ${U.stones>=1?"":"disabled"}>${stoneSVG(26)} 진화석 1개</button></div></div>`:""}
function healMon(id,kind){const m=U.mons.find(x=>x.id===+id);if(!isTired(m))return false;if(kind==="ball"){if(U.balls.ball<2)return false;U.balls.ball-=2}else{if(U.stones<1)return false;U.stones--}m.hpPct=100;save();toast(formName(m.sp,m.form)+" 체력이 다 회복됐어요! 💖");return true}
document.addEventListener("click",e=>{const b=e.target.closest("[data-heal]");if(!b||b.disabled)return;e.stopPropagation();if(healMon(b.dataset.hid,b.dataset.heal)){const md=b.closest(".modal-bg");if(md){const h=b.closest(".heal");h&&h.remove()}else render()}},true);
function monModal(id){const m=U.mons.find(x=>x.id===id);if(!m)return;const s=SPECIES[m.sp],st=stats(m),ev=s.evo;
 const md=modal(`<div class="center"><div style="width:180px;margin:0 auto" class="bob" id="mart">${monSVG(m.sp,m.form)}</div><div class="row" style="justify-content:center"><h2>${esc(formName(m.sp,m.form))}</h2><span class="type" style="background:${TYPES[s.type].c}">${s.type}</span></div>
 <div class="muted">Lv.${m.lv} · 경험치 ${m.exp}/${expNeed(m.lv)}</div></div>${healHTML(m)}<p>${esc(s.desc)}</p><div style="display:grid;gap:6px">${statBars(st)}</div>
 <h3 style="margin:14px 0 8px">기술</h3><div style="display:grid;gap:6px">${moveList(m.sp)}</div>
 <p class="small muted">강한 상대: ${TYPES[s.type].s.join(", ")} 타입</p>
 ${(()=>{const ch=evoChain(m.sp);return ch.length>1?`<div class="evochain">${ch.map((x,i)=>`${i?`<span class="arr">→</span>`:""}<span class="${x===m.sp?"cur":""}"><span class="em">${monSVG(x,0)}</span><small>${esc(SPECIES[x].name)}</small></span>`).join("")}</div><p class="muted small center" style="margin:2px 0 0">${ch.length}단계 진화 타몬 · 지금 ${ch.indexOf(m.sp)+1}단계</p>`:""})()}${ev?`<div class="card" style="margin-top:10px;display:flex;align-items:center;gap:10px;box-shadow:none;background:var(--bg)"><div style="width:70px">${monSVG(ev.to,0)}</div><div class="grow">진화하면 <b>${SPECIES[ev.to].name}</b>!<br><small class="muted">진화석 ${ev.stones}개 필요 (지금 ${U.stones}개)</small></div><button class="btn ok sm" id="evo" ${U.stones>=ev.stones?"":"disabled"}>진화</button></div>`:""}
 <button class="btn ghost wide" data-close style="margin-top:12px">닫기</button>`,()=>render());
 const b=md.el.querySelector("#evo");b&&(b.onclick=async()=>{if(U.stones<ev.stones)return;U.stones-=ev.stones;b.disabled=true;const a=md.el.querySelector("#mart");a.style.transition="filter .6s, transform .6s";a.style.filter="brightness(3)";a.style.transform="scale(1.2)";await sleep(900);m.sp=ev.to;m.form=0;U.caught[ev.to]=U.caught[ev.to]||{};U.caught[ev.to][0]=1;U.seen[ev.to]=1;save();a.innerHTML=monSVG(m.sp,0);a.style.filter="";a.style.transform="";confetti();toast(SPECIES[ev.to].name+"(으)로 진화했어요!");setTimeout(()=>{md.close()},1500)})}
function dexModal(sid){const s=SPECIES[sid];if(!U.caught[sid]&&!U.seen[sid]){toast("아직 만나지 못한 타몬이에요");return}const c=U.caught[sid];const p=speciesPlace(sid)||PLACE.beach;
 modal(`<div class="center"><div style="width:170px;margin:0 auto;${c?"":"filter:grayscale(1);opacity:.5"}">${monSVG(sid,0)}</div><div class="row" style="justify-content:center"><h2>${s.name}</h2><span class="type" style="background:${TYPES[s.type].c}">${s.type}</span></div><p class="muted" style="margin:4px 0">사는 곳: ${p.flag||p.deco} ${p.name}</p></div>
 <p>${c?esc(s.desc):"만났지만 아직 잡지 못했어요. 다시 만나면 꼭 잡아 봐요!"}</p>
 ${s.forms?`<div class="mons">${s.forms.map((f,i)=>`<div class="mcard ${c&&c[i]?"":"unk"}">${monSVG(sid,i)}<small>${c&&c[i]?esc(f):"???"}</small></div>`).join("")}</div>`:""}
 <button class="btn ghost wide" data-close style="margin-top:12px">닫기</button>`)}

// ================= 가방 · 합치기 =================
const RECIPES=[{out:"good",in:{ball:3}},{out:"great",in:{good:2,ball:1}},{out:"super",in:{great:1,good:1,ball:1}},{out:"master",in:{super:1,great:1}},{out:"rainbow",in:{master:2}},{out:"galaxy",in:{rainbow:2,master:1}},{out:"stone",in:{ball:5}}];
const itemSVG=(id,s)=>id==="stone"?stoneSVG(s):ballSVG(id,s);
const itemName=id=>id==="stone"?"진화석":BALL[id].name;
const canMake=r=>Object.entries(r.in).every(([k,n])=>U.balls[k]>=n);
function bagTab(){return`<h2>가방</h2><div class="bag" style="margin-top:12px">${BALLS.map(b=>`<div class="item">${ballSVG(b.id,64)}<div class="cnt">${U.balls[b.id]}</div><div>${b.name}</div><small class="muted">${b.bonus?`잡힐 확률 +${b.bonus}%`:"기본 볼"}</small></div>`).join("")}<div class="item">${stoneSVG(64)}<div class="cnt">${U.stones}</div><div>진화석</div><small class="muted">타몬을 진화시켜요</small></div></div>
 <div class="sec"><h3>🔮 합치기</h3><span class="muted small">볼을 합쳐서 더 좋은 볼을 만들어요</span></div>
 <div style="display:grid;gap:10px">${RECIPES.map((r,i)=>`<div class="recipe">${Object.entries(r.in).map(([k,n],j)=>`${j?`<span class="eq">+</span>`:""}<span class="ing">${ballSVG(k,42)}<span class="x">×${n}</span></span>`).join("")}<span class="eq">→</span><span class="ing">${itemSVG(r.out,48)}</span><span class="grow">${itemName(r.out)}</span><button class="btn sm ${canMake(r)?"ok":""}" data-a="craft" data-i="${i}" ${canMake(r)?"":"disabled"}>합치기</button></div>`).join("")}</div>`}

// ================= 배틀 =================
function battleTab(){if(!U.mons.length)return`<h2>배틀</h2><div class="card center" style="margin-top:12px"><div style="width:140px;margin:0 auto">${monSVG("chairy")}</div><p>배틀하려면 타몬이 필요해요!<br>먼저 탐험에서 타몬을 잡아 와요.</p><button class="btn" data-a="tab" data-t="explore">탐험하러 가기</button></div><button class="card frbtn" data-a="trainer"><span style="font-size:34px">👫</span><span class="grow" style="text-align:left"><b>친구 추가하기</b><br><small class="muted">아이디로 친구를 찾아 신청해요</small></span><span>›</span></button>`;
 const sel=U.mons.find(m=>m.id===V.bsel)||U.mons[0];V.bsel=sel.id;
 return`<div class="row"><h2 class="grow">배틀</h2><span class="pill">${U.wins}승 ${U.losses}패</span></div>
 <div class="card" style="margin-top:12px;display:flex;align-items:center;gap:12px"><div class="grow"><b>3연승하면 선물!</b><br><small class="muted">진화석이나 볼 중 하나를 랜덤으로 받아요</small></div><div class="streak">${[0,1,2].map(i=>`<i class="${U.streak>i?"on":""}">${U.streak>i?"★":""}</i>`).join("")}</div></div>
 <button class="card frbtn" data-a="trainer"><span style="font-size:34px">👫</span><span class="grow" style="text-align:left"><b>친구와 배틀하기</b><br><small class="muted">아이디로 친구를 찾아 신청하고, 친구의 대표 타몬과 배틀해요</small></span><span>›</span></button>
 <div class="sec"><h3>함께 싸울 타몬 고르기</h3></div><div class="mons">${U.mons.map(m=>`<button class="mcard ${m.id===sel.id?"sel":""}" data-a="bsel" data-id="${m.id}"><span class="lv">Lv.${m.lv}</span>${isTired(m)?`<span class="tired">💤${m.hpPct}%</span>`:""}${monSVG(m.sp,m.form)}<div>${esc(formName(m.sp,m.form))}</div></button>`).join("")}</div>
 ${healHTML(sel)}<div style="position:sticky;bottom:96px;margin-top:16px">${isTired(sel)?`<button class="btn wide" disabled>💤 회복해야 배틀할 수 있어요</button>`:`<button class="btn cor wide" data-a="fight">⚔️ ${esc(formName(sel.sp,sel.form))}(으)로 배틀 시작!</button>`}</div>`}
let B=null;
function fighter(m){const st=stats(m);const pct=m.hpPct==null?100:m.hpPct;return{m,st,hp:Math.max(1,Math.round(st.hp*pct/100)),max:st.hp,atkM:1,defM:1,guard:false,heals:0,ups:0,downs:0}}
function startBattle(fr){const me=U.mons.find(m=>m.id===V.bsel)||U.mons[0];if(isTired(me)){toast("💤 "+formName(me.sp,me.form)+"은(는) 지쳐 있어요. 먼저 회복해 주세요!",2200);go("home",{tab:"battle"});return}if(fr&&fr.fav){const op={sp:fr.fav.sp,form:fr.fav.form,lv:fr.fav.lv,iv:[3,3,3,3]};B={me:fighter(me),op:fighter(op),busy:false,over:false,friend:fr.nick,msg:`${fr.nick} 친구의 ${formName(op.sp,op.form)}${josa(formName(op.sp,op.form),"와","과")} 배틀해요!`};go("fight");return}const stg=k=>["sandycastle","turtle"].includes(k)?2:(SPECIES[k].stage||1);const pool=Object.keys(SPECIES).filter(k=>stg(k)===1||(stg(k)===2&&me.lv>=8)||(stg(k)===3&&me.lv>=15));const sp=pick(pool),s=SPECIES[sp];
 const op={sp,form:s.fw?wpick(s.fw.map((w,i)=>[i,w])):0,lv:Math.max(1,me.lv+rnd(3)-1),iv:[rnd(7),rnd(7),rnd(7),rnd(7)]};
 B={me:fighter(me),op:fighter(op),busy:false,over:false,msg:`야생의 ${formName(op.sp,op.form)}${josa(formName(op.sp,op.form),"이","가")} 배틀을 걸어왔어요!`};U.seen[sp]=1;go("fight")}
SCREENS.fight=()=>{const hb=(f,who)=>`<div class="hpbox" style="${who==="op"?"left:4%;top:5%":"right:4%;bottom:7%"}"><div class="row" style="gap:6px"><b style="font-weight:400">${esc(formName(f.m.sp,f.m.form))}</b><span class="type" style="background:${TYPES[SPECIES[f.m.sp].type].c};font-size:12px">${SPECIES[f.m.sp].type}</span><span class="en" style="margin-left:auto">Lv.${f.m.lv}</span></div><div class="hp"><i id="hp-${who}" style="width:${f.hp/f.max*100}%"></i></div><div class="small en" id="hpt-${who}" style="text-align:right">${f.hp}/${f.max}</div></div>`;
 const mv=[TACKLE,...SPECIES[B.me.m.sp].moves];
 return`<div class="acthead"><button class="iconbtn" data-a="flee" aria-label="도망가기">🏃</button><h3 class="grow">배틀</h3><div class="streak">${[0,1,2].map(i=>`<i class="${U.streak>i?"on":""}">${U.streak>i?"★":""}</i>`).join("")}</div></div>
 <div class="screen" style="padding-top:4px;padding-bottom:30px"><div class="arena"><div class="pad" style="right:4%;top:36%;width:40%;height:12%"></div><div class="pad" style="left:2%;bottom:3%;width:44%;height:13%"></div>
 <div class="fighter" id="f-op" style="right:6%;top:2%">${monSVG(B.op.m.sp,B.op.m.form)}</div><div class="fighter" id="f-me" style="left:4%;bottom:2%">${monSVG(B.me.m.sp,B.me.m.form)}</div>${hb(B.op,"op")}${hb(B.me,"me")}</div>
 <div class="blog" id="blog">${esc(B.msg)}</div>
 <div class="mvs">${mv.map((x,i)=>`<button class="mv" data-a="mv" data-i="${i}" style="background:${x[1]?TYPES[x[1]].c:"#8f86b8"}"><b>${x[0]}</b><small>${x[1]||"기본"} · ${x[3]?({heal:"회복",up:"공격↑",guard:"막기",down:"상대 방어↓"})[x[3]]:"위력 "+x[2]}</small></button>`).join("")}</div></div>`};
const blog=t=>{const b=document.getElementById("blog");if(b)b.textContent=t};
function hpUpd(who){const f=B[who],i=document.getElementById("hp-"+who),t=document.getElementById("hpt-"+who);if(!i)return;const r=f.hp/f.max;i.style.width=r*100+"%";i.style.background=r<.25?"#ff6b81":r<.5?"#ffb02e":"";t.textContent=f.hp+"/"+f.max}
async function useMove(who,mv){const a=B[who],dW=who==="me"?"op":"me",d=B[dW],an=formName(a.m.sp,a.m.form);
 blog(`${an}의 ${mv[0]}!`);const el=document.getElementById("f-"+who);el&&el.classList.add("lunge-"+who);await sleep(320);el&&el.classList.remove("lunge-"+who);
 if(mv[3]==="heal"){if(a.heals>=2){blog("더 이상 회복할 수 없어요!");await sleep(800);return}a.heals++;const h=Math.round(a.max*.35);a.hp=Math.min(a.max,a.hp+h);hpUpd(who);blog(`${an}의 체력이 ${h} 회복됐어요!`);await sleep(900);return}
 if(mv[3]==="up"){if(a.ups>=2){blog("더 이상 강해질 수 없어요!")}else{a.ups++;a.atkM*=1.25;blog(`${an}의 공격이 올라갔어요!`)}await sleep(900);return}
 if(mv[3]==="guard"){a.guard=true;blog(`${an}${josa(an,"은","는")} 막을 준비를 했어요!`);await sleep(900);return}
 if(mv[3]==="down"){if(d.downs>=2){blog("효과가 없었어요…")}else{d.downs++;d.defM*=.8;blog(`상대의 방어가 내려갔어요!`)}await sleep(900);return}
 const at=SPECIES[a.m.sp].type,dt=SPECIES[d.m.sp].type,mult=typeMult(mv[1],dt),stab=mv[1]===at?1.2:1,crit=Math.random()<.06?1.5:1;
 let dmg=((2*a.m.lv/5+2)*mv[2]*(a.st.atk*a.atkM)/(d.st.def*d.defM))/12+2;dmg=Math.max(1,Math.round(dmg*mult*stab*crit*(.85+Math.random()*.15)));
 let guarded=false;if(d.guard){dmg=Math.max(1,Math.round(dmg/2));d.guard=false;guarded=true}
 d.hp=Math.max(0,d.hp-dmg);const de=document.getElementById("f-"+dW);de&&(de.classList.remove("hit"),void de.offsetWidth,de.classList.add("hit"));hpUpd(dW);
 const notes=[crit>1?"급소에 맞았어요!":"",mult>1?"효과가 굉장해요!":mult<1?"효과가 별로예요…":"",guarded?"막아서 피해가 줄었어요!":""].filter(Boolean).join(" ");
 if(notes){await sleep(500);blog(notes)}await sleep(800)}
function aiMove(){const o=B.op,mv=[TACKLE,...SPECIES[o.m.sp].moves];const heal=mv.find(x=>x[3]==="heal");if(heal&&o.hp<o.max*.35&&o.heals<2&&Math.random()<.7)return heal;
 if(Math.random()<.25)return pick(mv);const dt=SPECIES[B.me.m.sp].type,at=SPECIES[o.m.sp].type;return mv.filter(x=>!x[3]).sort((a,b)=>b[2]*typeMult(b[1],dt)*(b[1]===at?1.2:1)-a[2]*typeMult(a[1],dt)*(a[1]===at?1.2:1))[0]}
async function turn(i){if(B.busy||B.over)return;B.busy=true;app.querySelectorAll(".mv").forEach(b=>b.disabled=true);
 const mine=[TACKLE,...SPECIES[B.me.m.sp].moves][i],theirs=aiMove();const meFirst=B.me.st.spd>B.op.st.spd||(B.me.st.spd===B.op.st.spd&&Math.random()<.5);
 const order=meFirst?[["me",mine],["op",theirs]]:[["op",theirs],["me",mine]];
 for(const [w,m] of order){await useMove(w,m);if(B.op.hp<=0)return endBattle(true);if(B.me.hp<=0)return endBattle(false)}
 blog("어떤 기술을 쓸까요?");B.busy=false;app.querySelectorAll(".mv").forEach(b=>b.disabled=false)}
async function endBattle(win,fled){B.over=true;const me=U.mons.find(m=>m.id===B.me.m.id);let html="";
 if(win){const fe=document.getElementById("f-op");fe&&(fe.style.transition="opacity .6s, transform .6s",fe.style.opacity=0,fe.style.transform="translateY(30px)");blog("이겼어요!");await sleep(700);
  const gain=12+B.op.m.lv*4;me.exp+=gain;let up=0;while(me.exp>=expNeed(me.lv)){me.exp-=expNeed(me.lv);me.lv++;up++}U.wins++;U.txp+=15;U.streak++;let gift="";
  if(U.streak>=3){U.streak=0;if(Math.random()<.5){U.stones++;gift=`<div style="margin:10px 0">${stoneSVG(80)}</div><b>3연승 선물: 진화석!</b>`}else{U.balls.ball++;gift=`<div style="margin:10px 0">${ballSVG("ball",80)}</div><b>3연승 선물: 볼!</b>`}}
  save();confetti();html=`<h2>승리! 🏆</h2><div style="width:150px;margin:0 auto" class="bob">${monSVG(me.sp,me.form)}</div><p>경험치 +${gain}${up?`<br><b>레벨 업! Lv.${me.lv}</b>`:""}</p>${gift||`<p class="muted">연승 ${U.streak}/3 · 3연승하면 선물!</p>`}`}
 else{U.losses++;U.streak=0;me.hpPct=Math.min(me.hpPct==null?100:me.hpPct,50);save();if(!fled){const fe=document.getElementById("f-me");fe&&(fe.style.opacity=.3);blog("져 버렸어요…");await sleep(700)}
  html=`<h2>${fled?"도망쳤어요!":"아쉽게 졌어요"}</h2><div style="width:140px;margin:0 auto">${monSVG(me.sp,me.form)}</div><p>${esc(formName(me.sp,me.form))}의 체력이 <b>50%</b>가 됐어요.<br>연승도 처음부터 다시 시작돼요.</p>${healHTML(me)}`}
 modal(`<div class="center">${html}<button class="btn wide" data-close style="margin-top:10px">확인</button></div>`,()=>go("home",{tab:"battle"}))}

// ================= 설정 · 보호자 =================
function settings(){const a=3+rnd(7),b=3+rnd(7);let typed="";
 const md=modal(`<div class="row"><h2 class="grow">설정</h2><button class="iconbtn" data-close aria-label="닫기">✕</button></div>
 <p class="muted" style="margin:6px 0 12px">${esc(ACC.nick)} 님</p>
 <div style="display:grid;gap:10px"><button class="btn ghost wide" id="bkup">💾 내 기록 백업 코드 복사</button><button class="btn ghost wide" id="snd">${U.mute?"🔇 소리 켜기":"🔊 소리 끄기"}</button><button class="btn ghost wide" id="out">👋 로그아웃</button></div>
 <h3 style="margin:18px 0 6px">보호자 메뉴</h3><div id="gate"><p class="muted small" style="margin:0 0 8px">보호자 비밀번호 6자리를 눌러 주세요</p><div class="slots" id="gv" style="min-height:40px;font:600 28px Fredoka"></div><div class="numpad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"OK"].map(k=>`<button data-k="${k}">${k}</button>`).join("")}</div></div>
 <p class="muted small" style="margin-top:14px">타이니 몬스터는 공부를 마치고 노는 게임이에요. 오래 했다면 잠깐 쉬면서 몸을 움직여요!</p>`,()=>render());
 md.el.querySelector("#bkup").onclick=async()=>{const c=backupCode();let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){}modal(`<h2>백업 코드</h2><p class="muted">${ok?"복사했어요! ":""}이 코드를 메모장이나 보호자 휴대폰에 저장해 두면, 기록이 사라져도 로그인 화면의 「백업 코드로 기록 되살리기」로 다시 살릴 수 있어요.</p><textarea class="fin" style="height:120px;padding:10px;font:12px monospace" readonly>${esc(c)}</textarea><button class="btn wide" data-close style="margin-top:10px">확인</button>`)};
 md.el.querySelector("#snd").onclick=()=>{U.mute=!U.mute;save();md.close();toast(U.mute?"소리를 껐어요":"소리를 켰어요")};
 md.el.querySelector("#out").onclick=()=>{save();U=null;ACC=null;V={view:"login",tab:"study",authMode:"login"};md.close()};
 md.el.querySelectorAll("[data-k]").forEach(k=>k.onclick=()=>{const v=k.dataset.k;if(v==="⌫")typed=typed.slice(0,-1);else if(v==="OK"){if(typed==="525352")openParent(md);else{typed="";toast("비밀번호가 달라요")}}else if(typed.length<6)typed+=v;const g=md.el.querySelector("#gv");g&&(g.textContent="●".repeat(typed.length))})}
function openParent(md){const t=todayState();md.el.querySelector("#gate").innerHTML=`<div style="display:grid;gap:10px"><div class="card" style="box-shadow:none;background:var(--bg)"><b>${esc(ACC.nick)}</b><br><small class="muted">${t.day}일째 공부 중 · 잡은 타몬 ${U.mons.length}마리 · ${U.wins}승 ${U.losses}패</small></div>
 <button class="btn ghost wide" id="rt">오늘 공부 처음부터 다시 하기</button><small class="muted">활동과 테스트 기록만 지워요. 받은 볼은 그대로예요.</small></div>`;
 md.el.querySelector("#rt").onclick=()=>{if(t.test)U.lesson=Math.max(1,U.lesson-1);U.today=null;todayState();U.today.got3=t.got3;save();toast("오늘 공부를 다시 할 수 있어요");md.close()}}

// ================= 버튼 동작 (게임) =================
Object.assign(A,{
 place:d=>{if(SPAWN.place!==d.p||SPAWN.list.every(s=>s.gone))spawnAt(d.p);go("place")},
 backexp:()=>go("home",{tab:"explore"}),
 respawn:()=>{spawnAt(SPAWN.place);render()},
 tapmon:d=>catchModal(+d.i),
 mseg:d=>{V.mseg=d.s;render()},
 mon:d=>monModal(+d.id),dex:d=>dexModal(d.s),
 craft:d=>{const r=RECIPES[+d.i];if(!canMake(r))return;Object.entries(r.in).forEach(([k,n])=>U.balls[k]-=n);if(r.out==="stone")U.stones++;else U.balls[r.out]++;save();render();
  modal(`<div class="center"><div class="bob" style="display:inline-block">${itemSVG(r.out,110)}</div><h2>${itemName(r.out)} 완성!</h2><p>${r.out==="stone"?"진화석으로 타몬을 진화시킬 수 있어요.":`잡힐 확률을 ${BALL[r.out].bonus}% 올려 줘요.`}</p><button class="btn wide" data-close>좋아요!</button></div>`);confetti()},
 bsel:d=>{V.bsel=+d.id;render()},
 fight:()=>startBattle(),
 mv:d=>turn(+d.i),
 flee:()=>{if(B.over)return;if(B.busy){toast("기술이 끝나면 도망갈 수 있어요");return}endBattle(false,true)},
 settings:()=>settings()
});

// ================= 트레이너 · 친구 =================
const HATC=["#ff4d5e","#3d7bff","#2bbf6a","#ffb02e","#b07cff","#ff8fc8"],SHC=["#3d7bff","#ff6b81","#2bbf8a","#ffd23f","#8f7cff","#ffffff"],HRC=["#2a1f1a","#7a4a26","#f2c94c","#c8642e"];
async function findPlayer(code){const loc=Object.values(store.accounts).find(a=>a.d&&a.d.code===code);
 if(loc){const d=loc.d,fav=(d.mons||[]).slice().sort((a,b)=>b.lv-a.lv)[0];return{code,nick:loc.nick,lv:1+Math.floor((d.txp||0)/100),av:d.avatar||"0-0-0",dex:Object.keys(d.caught||{}).length,n:(d.mons||[]).length,fav:fav?{sp:fav.sp,form:fav.form,lv:fav.lv}:null}}
 if(DB){try{const s=await DB.doc("players/"+code).get();if(s.exists)return s.data()}catch(e){}}return null}
function trainer(){const av=U.avatar.split("-").map(Number);const lv=tLv(),xp=(U.txp||0)%100;
 const md=modal(`<div class="row"><h2 class="grow">내 트레이너</h2><button class="iconbtn" data-close aria-label="닫기">✕</button></div>
 <div class="tcard"><div class="tav big" id="tav">${monSVG("player",U.avatar)}</div><div class="grow"><h3>${esc(ACC.nick)}</h3><div class="muted">트레이너 Lv.${lv}</div><div class="hp" style="margin:6px 0"><i style="width:${xp}%;background:var(--sun)"></i></div><small class="muted">타몬 ${U.mons.length}마리 · 도감 ${Object.keys(U.caught).length} · ${U.wins}승</small></div></div>
 <h3 style="margin:16px 0 6px">꾸미기</h3>
 ${[["모자",HATC,0],["옷",SHC,1],["머리",HRC,2]].map(([n,cs,k])=>`<div class="row" style="margin:6px 0"><span style="width:44px">${n}</span>${cs.map((c,i)=>`<button class="sw ${av[k]===i?"on":""}" data-av="${k}-${i}" style="background:${c}" aria-label="${n} 색 ${i+1}"></button>`).join("")}</div>`).join("")}
 <h3 style="margin:16px 0 6px">친구</h3>
 <div class="card" style="box-shadow:none;background:var(--bg);display:grid;gap:8px"><div>내 친구 코드 <b class="en" style="font-size:24px;letter-spacing:2px;color:var(--pri)">${U.code}</b></div>
 <small class="muted">친구 코드는 학교나 동네에서 아는 친구에게만 알려 주세요. 채팅은 없고, 서로의 타몬과 배틀만 할 수 있어요.</small>
 <div class="row"><input id="fcode" inputmode="numeric" maxlength="6" placeholder="친구 코드 6자리" style="flex:1;height:48px;border-radius:14px;border:3px solid var(--line);padding:0 12px;background:var(--card);color:var(--ink);font-family:Fredoka"><button class="btn sm" id="fadd">친구 추가</button></div><div class="err" id="ferr" style="min-height:0"></div></div>
 <div id="flist" style="display:grid;gap:8px;margin-top:10px"></div>
 ${DB?"":`<p class="muted small">지금은 이 기기에 있는 다른 계정만 친구로 추가할 수 있어요. Claude에서 앱을 열면 다른 기기의 친구도 찾을 수 있어요.</p>`}`,()=>render());
 const drawList=()=>{const el=md.el.querySelector("#flist");el.innerHTML=U.friends.length?U.friends.map((f,i)=>`<div class="fr"><div class="frav">${monSVG("player",f.av||"0-0-0")}</div><div class="grow"><b>${esc(f.nick)}</b> <small class="muted">Lv.${+f.lv||1}</small><br><small class="muted">${f.fav?"대표 타몬: "+esc(formName(f.fav.sp,f.fav.form))+" Lv."+(+f.fav.lv):"아직 타몬이 없어요"}</small></div>${f.fav?`<div class="frmon">${monSVG(f.fav.sp,f.fav.form)}</div>`:""}<div style="display:grid;gap:4px"><button class="btn cor sm" data-fb="${i}" ${f.fav&&U.mons.length?"":"disabled"}>배틀</button><button class="btn ghost sm" data-fx="${i}">빼기</button></div></div>`).join(""):`<p class="muted center" style="margin:0">아직 친구가 없어요. 친구 코드를 넣어 친구를 추가해 봐요!</p>`;
  el.querySelectorAll("[data-fb]").forEach(b=>b.onclick=()=>{const f=U.friends[+b.dataset.fb];md.close();startBattle(f)});
  el.querySelectorAll("[data-fx]").forEach(b=>b.onclick=()=>{U.friends.splice(+b.dataset.fx,1);save();drawList()})};
 drawList();
 (async()=>{let ch=false;for(const f of U.friends){const p=await findPlayer(f.code);if(p){Object.assign(f,{nick:p.nick,lv:p.lv,av:p.av,fav:p.fav});ch=true}}if(ch&&md.el.isConnected){save();drawList()}})();
 md.el.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.av.split("-").map(Number);av[k]=i;U.avatar=av.join("-");save();md.el.querySelector("#tav").innerHTML=monSVG("player",U.avatar);md.el.querySelectorAll(`[data-av^="${k}-"]`).forEach(x=>x.classList.toggle("on",x===b))});
 md.el.querySelector("#fadd").onclick=async()=>{const code=md.el.querySelector("#fcode").value.trim(),er=md.el.querySelector("#ferr");
  if(!/^\d{6}$/.test(code))return er.textContent="친구 코드는 숫자 6자리예요.";if(code===U.code)return er.textContent="내 코드예요! 친구 코드를 넣어 주세요.";if(U.friends.some(f=>f.code===code))return er.textContent="이미 친구예요.";
  er.textContent="찾는 중…";const p=await findPlayer(code);if(!p)return er.textContent="그 코드의 친구를 찾지 못했어요. 숫자를 다시 확인해 주세요.";
  U.friends.push({code,nick:p.nick,lv:p.lv,av:p.av,fav:p.fav});save();er.textContent="";md.el.querySelector("#fcode").value="";toast(p.nick+" 친구를 추가했어요!");drawList()}}
A.trainer=()=>trainer();


// ================= 하루 계획: 3일에 한 번 문법 =================
const isGDay=d=>d%3===0;
const gTopicOf=d=>GRAMMAR[(Math.floor(d/3)-1)%GRAMMAR.length];

const DAY4=4*24*3600e3;
const G_ACTS=[["배우기","📖","규칙과 예문을 봐요","#ffe1ea"],["말하기","🎤","예문을 따라 말해요","#ffeec2"],["문장 만들기","🧩","단어 카드로 문장을 만들어요","#d9f6ff"],["짝 맞추기","🔗","영어 문장과 뜻을 이어요","#e2fbe0"],["실전","💬","알맞은 말을 골라요","#efe6ff"]];
function lvCanRetake(){return !U.lvl||Date.now()-(U.lvlAt||0)>=DAY4}
function lvDaysLeft(){return Math.max(1,Math.ceil((DAY4-(Date.now()-(U.lvlAt||0)))/864e5))}
function roomState(){if(!U.room||U.room.date!==todayStr())U.room={date:todayStr(),w:0,g:0,st:0};return U.room}

studyTab=function(){
 if(!U.lvl)return`<div class="today" style="background:linear-gradient(135deg,#ff8a5e,#ff6b81)"><div class="mascot bob">${monSVG("riple",1)}</div><div class="small" style="opacity:.85">처음 시작하기 전에</div><h2>레벨 테스트</h2><p>20문제를 풀면 레벨 1~10 중에서 나에게 맞는 레벨을 알려 줘요. 맞히면 조금 더 어려운 문제, 틀리면 조금 더 쉬운 문제가 나와요.</p></div>
 <button class="btn sun wide" data-a="lvstart" style="margin-top:16px">📝 레벨 테스트 시작하기</button><p class="muted small center">모르는 문제가 나와도 괜찮아요. 아는 만큼만 풀면 돼요!</p>`;
 const t=todayState(),g=isGDay(t.day),done=t.done.filter(Boolean).length,finished=!!t.test,best=t.test?(t.test.best??t.test.score):0,tries=t.test?(t.test.tries||1):0;
 const top=g?(()=>{const G=GT();return`<div class="today" style="background:linear-gradient(135deg,#2bb58a,#3d9bff)"><div class="mascot bob">${monSVG("pencil")}</div><div class="small" style="opacity:.85">${t.day}일째 · 문법 하는 날</div><h2>${finished?"오늘 공부 끝! 🎉":esc(G.t)}</h2><p>${esc(G.k)}</p>`})()
  :(()=>{const d=todayDay();return`<div class="today"><div class="mascot bob">${monSVG("riple",(t.day-1)%5)}</div><div class="small" style="opacity:.85">${t.day}일째 · ${esc(d.name)}</div><h2>${finished?"오늘 공부 끝! 🎉":done===5?"이제 테스트!":"오늘의 단어 6개"}</h2><div class="wordrow">${d.w.map(w=>`<span>${w.en}</span>`).join("")}</div>`})();
 const acts=g?G_ACTS:ACTS;
 let h=top+`<div class="prog">${t.done.map(x=>`<i class="${x?"on":""}"></i>`).join("")}<i class="${t.test?"on":""}" style="flex:.5;background:${t.test?"#ff6b81":""}"></i></div></div>`;
 if(finished){const R=roomState();
  h+=`<div class="card center" style="margin-top:14px"><h3>테스트 최고 점수 ${best}/6개</h3>${tries<3&&best<6?`<button class="btn sun sm" data-a="test" style="margin-top:8px">🔁 테스트 다시 보기 (${3-tries}번 남았어요)</button>`:""}</div>
  <div class="sec"><h3>오늘 공부를 끝내서 열렸어요!</h3></div>
  <div class="acts"><button class="act ${t.book?"done":""}" data-a="book"><span class="n" style="background:#ffe7c2">📚</span><span><b>영어 책방</b><small>${LVNAME[U.lvl]} 레벨 지문 읽고 3문제 · 2개 이상 맞히면 볼 1개</small></span><span class="st">${t.book?`✔ ${t.book.score}/3`:"열기 ›"}</span></button>
  <button class="act" data-a="room"><span class="n" style="background:#dff3ff">🏫</span><span><b>영어 공부방</b><small>단어 3개 또는 문법 2개를 배우면 진화석 1개 (오늘 ${R.st}/3개 받음)</small></span><span class="st">열기 ›</span></button></div>`}
 else h+=`<div class="acts">${acts.map((a,i)=>{const lock=i>0&&!t.done[i-1];const dn=t.done[i];return`<button class="act ${dn?"done":""} ${lock&&!dn?"lock":""}" data-a="act" data-i="${i}" ${lock?"disabled":""}><span class="n" style="background:${a[3]}">${a[1]}</span><span><b>활동 ${i+1} · ${a[0]}</b><small>${a[2]}</small></span><span class="st">${dn?"✔ 완료":lock?"🔒":"시작 ›"}</span></button>`}).join("")}
 <button class="act ${t.done.every(Boolean)?"":"lock"}" data-a="test" ${t.done.every(Boolean)?"":"disabled"}><span class="n" style="background:#ffd6de">📝</span><span><b>테스트</b><small>${g?"빈칸 고르기 3개 · 문장 만들기 3개":"뜻 쓰기 3개 · 스펠링 쓰기 3개"}</small></span><span class="st">${t.done.every(Boolean)?"시작 ›":"🔒"}</span></button></div>
 <p class="muted small center" style="margin-top:12px">활동을 모두 끝내면 볼 3개! 오늘 공부를 마치면 영어 책방과 공부방이 열려요.</p>`;
 h+=`<div class="card" style="margin-top:16px;display:flex;align-items:center;gap:12px"><div class="grow"><b>내 레벨: ${U.lvl} · ${LVNAME[U.lvl]}</b><br><small class="muted">${lvCanRetake()?"레벨 테스트를 다시 볼 수 있어요":"레벨 테스트는 "+lvDaysLeft()+"일 뒤에 다시 볼 수 있어요"}</small></div><button class="btn sm ${lvCanRetake()?"sun":"ghost"}" data-a="lvstart" ${lvCanRetake()?"":"disabled"}>다시 보기</button></div>`;
 return h};

// ================= 레벨 테스트 (맞히면 어렵게, 틀리면 쉽게) =================
let LT=null;
function lvNext(){const used=LT.used;for(let d=0;d<6;d++)for(const s of [1,-1]){const L=LT.lv+d*s;let c=LVQ.map((q,i)=>[q,i]).filter(([q,i])=>q.lv===L&&!used.has(i));if(LT.n%3===2){const r=c.filter(([q])=>/^(읽고|빈칸|틀린)/.test(q.q));if(r.length)c=r}if(c.length){const [q,i]=pick(c);used.add(i);return{q,i,opts:shuffle(q.o.map((o,j)=>({o,ok:j===0})))}}}}
SCREENS.lvtest=()=>{const c=LT.cur;return actHead("레벨 테스트",LT.n/20)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:14px;justify-items:center">
 <div class="pill">${LT.n+1} / 20</div><h2 class="${/[a-z]{3}/i.test(c.q.q)&&!/[가-힣]/.test(c.q.q.slice(0,4))?"en":""}" style="font-size:clamp(22px,6vw,30px);line-height:1.3">${esc(c.q.q)}</h2>
 ${c.q.say?`<button class="spk" data-a="say" data-w="${esc(c.q.say)}" aria-label="듣기">🔊</button>`:""}
 <div class="opts" style="width:100%">${c.opts.map((o,j)=>`<button class="opt" data-a="lvans" data-j="${j}"><div class="e" style="font-size:20px">${esc(o.o)}</div></button>`).join("")}</div></div></div>`};
AFTER.lvtest=()=>{if(LT.cur.q.say&&!LT.cur.said){LT.cur.said=1;setTimeout(()=>say(LT.cur.q.say),400)}};
A.lvstart=(d)=>{if(!(d&&d.force)&&!lvCanRetake())return;LT={n:0,lv:3,used:new Set(),hist:[]};LT.cur=lvNext();go("lvtest")};
A.lvans=(d,b)=>{if(LT.lock)return;LT.lock=1;const o=LT.cur.opts[+d.j];b.style.background=o.ok?"#c8f5e0":"#ffd6de";LT.hist.push({lv:LT.cur.q.lv,ok:o.ok});LT.lv=Math.max(1,Math.min(10,LT.lv+(o.ok?1:-1)));LT.n++;
 setTimeout(()=>{LT.lock=0;if(LT.n>=20)return lvFinish();LT.cur=lvNext();render()},500)};
function lvFinish(){const last=LT.hist.slice(-8);let lv=Math.round(last.reduce((s,h)=>s+h.lv+(h.ok?.5:-.5),0)/last.length);lv=Math.max(1,Math.min(10,lv));
 const ok=LT.hist.filter(h=>h.ok).length,first=!U.lvl;U.lvl=lv;U.lvlAt=Date.now();{const t=todayState();if(!t.test&&!t.done.some(Boolean))planDay(t)}(U.lvHist=U.lvHist||[]).push({t:Date.now(),lv,ok});U.txp+=10;save();confetti();
 modal(`<div class="center"><div style="width:150px;margin:0 auto" class="bob">${monSVG(["sprout","dandy","sakura","shroom","acorn","turtle","hareubang","aurorawhale","starfox","minidragon"][lv-1])}</div><h2>레벨 ${lv} · ${LVNAME[lv]}</h2><p>20문제 중 ${ok}개를 맞혔어요!</p><p class="muted">레벨에 맞는 단어와 문법을 배우고, 영어 책방에서 <b>${LVNAME[lv]}</b> 레벨 지문을 읽게 돼요.${lv>=4?" 이 레벨은 빈칸 채우기와 틀린 문법 찾기 문제가 나와요.":" 어려우면 해석 힌트를 볼 수 있어요."}<br>레벨 테스트는 4일 뒤에 다시 볼 수 있어요.</p><button class="btn wide" data-close>${first?"공부 시작하기!":"확인"}</button></div>`,()=>go("home",{tab:"study"}))}

// ================= 문법 하는 날 활동 =================
let GS=null;const GT=()=>{const t=todayState();return t.gi!=null&&GRAMMAR[t.gi]?GRAMMAR[t.gi]:gTopicOf(t.day)};
const gHead=(n,f)=>actHead(n,f);
SCREENS.g0=()=>{const G=GT();return gHead("배우기",0)+`<div class="snap" id="snap"><section class="snapcard" data-i="-1"><div class="card"><div class="pill">오늘의 문법</div><div class="big en" style="font-size:clamp(34px,10vw,54px)">${esc(G.t)}</div><div class="kor">${esc(G.k)}</div><div style="display:grid;gap:8px;text-align:left;width:100%">${G.tips.map(t=>`<div class="tip">💡 ${esc(t)}</div>`).join("")}</div><div class="hint">↓ 아래로 넘기면 자세한 설명</div></div></section>
 ${G.tbl?`<section class="snapcard" data-i="-2"><div class="card"><div class="pill">한눈에 보기</div><h3>${esc(G.t)} 규칙표</h3><table class="gtbl">${G.tbl.map(r=>`<tr><th>${esc(r[0])}</th><td class="en">${esc(r[1])}</td></tr>`).join("")}</table><div class="hint">↓ 다음</div></div></section>`:""}
 ${(G.det||[]).map((d,j)=>`<section class="snapcard" data-i="-3"><div class="card detc"><div class="pill">자세히 ${j+1} / ${G.det.length}</div><h2>${esc(d[0])}</h2><p>${esc(d[1])}</p><div class="hint">↓ ${j<G.det.length-1?"다음 설명":"이제 예문을 봐요"}</div></div></section>`).join("")}
 ${G.ex.map((x,i)=>`<section class="snapcard" data-i="${i}"><div class="card"><div class="muted">예문 ${i+1} / ${G.ex.length}</div><div class="en" style="font:700 clamp(28px,8vw,42px)/1.2 Fredoka">${esc(x[0])}</div><div class="kor" style="font-size:22px">${esc(x[1])}</div><button class="spk" data-a="say" data-w="${esc(x[0])}">🔊</button>${i<G.ex.length-1?`<div class="hint">↓ 다음 예문</div>`:`<button class="btn ok" data-a="gdone" data-i="0">다 배웠어요 ✔</button>`}</div></section>`).join("")}</div>`};
AFTER.g0=()=>{const G=GT(),snap=$("#snap"),bar=$(".bar i"),seen=new Set();const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;seen.add(i<-2?e.target:i);bar.style.width=Math.round(seen.size/(G.ex.length+1+(G.det||[]).length+(G.tbl?1:0))*100)+"%";if(i>=0)setTimeout(()=>say(G.ex[i][0]),250)}}),{root:snap,threshold:.6});snap.querySelectorAll(".snapcard").forEach(c=>io.observe(c));cleanup.push(()=>io.disconnect())};
function heardSent(text,en){const want=en.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean),got=text.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean);if(!got.length)return false;const hit=want.filter(w=>got.some(g=>g===w||simil(g,w)>=.75)).length;return hit/want.length>=.6}
SCREENS.g1=()=>{const G=GT(),x=G.ex[GS.i],mic=canListen();return gHead("말하기",GS.i/4)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:12px;justify-items:center">
 <div class="muted">${GS.i+1} / 4 · 듣고 따라 말해요</div><div class="en" style="font:700 clamp(28px,8vw,40px)/1.2 Fredoka">${esc(x[0])}</div><div class="kor" style="font-size:22px">${esc(x[1])}</div>
 <div class="row" style="justify-content:center;gap:22px"><button class="spk" data-a="gsay">🔊</button>${mic?`<button class="mic" id="mic" data-a="gmic" ${GS.heard?"":"disabled style='opacity:.4'"}>🎤</button>`:""}</div><div class="heard" id="heard">${GS.heard?(mic?"마이크를 누르고 말해 봐요!":""):"🔊 먼저 들어 봐요"}</div>
 ${GS.heard&&(!mic||GS.manual||GS.fails>=2)?`<p class="muted small" style="margin:0">잘 따라 말했다면 보호자가 확인해 주세요.</p><button class="btn ok" data-a="gok">잘 말했어요 👍</button>`:""}</div></div>`};
AFTER.g1=()=>{if(!GS.heard)setTimeout(()=>{say(GT().ex[GS.i][0]);GS.heard=1;setTimeout(()=>{if(V.view==="g1")render()},1200)},300)};
function gNext1(){GS.i++;GS.heard=0;GS.fails=0;if(GS.i>=4)return finishAct(1);render()}
SCREENS.g2=()=>{const s=GS.items[GS.i];return gHead("문장 만들기",GS.i/4)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:14px;justify-items:center">
 <div class="muted">${GS.i+1} / 4 · 뜻에 맞게 단어 카드를 순서대로 눌러요</div><div class="kor" style="font-size:24px">${esc(s.ko)}</div><button class="spk" data-a="say" data-w="${esc(s.en)}">🔊</button>
 <div class="sent" id="sent">${s.got.map(j=>`<span>${esc(s.tiles[j])}</span>`).join(" ")||"<i class='muted'>여기에 문장이 만들어져요</i>"}</div>
 <div class="tiles">${s.tiles.map((w,j)=>`<button class="wtile ${s.got.includes(j)?"used":""}" data-a="gtile" data-j="${j}">${esc(w)}</button>`).join("")}</div>
 <div class="row" style="justify-content:center"><button class="btn ghost" data-a="gback" ${s.got.length?"":"disabled"}>⌫ 지우기</button></div></div></div>`};
SCREENS.g3=()=>{const G=GT();return gHead("짝 맞추기",GS.ok.size/6)+`<div class="screen" style="padding-bottom:30px"><p class="center muted" style="margin-top:0">영어 문장과 뜻을 하나씩 눌러 짝을 맞춰요!</p><div class="match sm"><div class="col">${GS.L.map(i=>`<button class="mc en ${GS.ok.has(i)?"ok":""} ${GS.sel&&GS.sel[0]==="L"&&GS.sel[1]===i?"sel":""}" data-a="gm" data-s="L" data-i="${i}">${esc(G.ex[i][0])}</button>`).join("")}</div><div class="col">${GS.R.map(i=>`<button class="mc ${GS.ok.has(i)?"ok":""} ${GS.sel&&GS.sel[0]==="R"&&GS.sel[1]===i?"sel":""}" data-a="gm" data-s="R" data-i="${i}">${esc(G.ex[i][1])}</button>`).join("")}</div></div></div>`};
SCREENS.g4=()=>{const q=GS.qs[GS.i];if(!q)return gHead("실전",1)+`<div class="screen center"><div class="card"><div style="width:140px;margin:0 auto" class="bob">${monSVG("pencil")}</div><h2>다 맞혔어요!</h2><button class="btn ok wide" data-a="gdone" data-i="4">실전 끝! ✔</button></div></div>`;
 return gHead("실전",GS.i/GS.qs.length)+`<div class="screen" style="padding-bottom:30px"><div class="chat"><div class="msg"><div class="av">${monSVG("pencil")}</div><div class="bub"><div class="k">알맞은 말을 골라 문장을 완성해 봐!</div><div class="e" style="margin-top:4px">${esc(q.s).replace("___",`<u class="blank">${GS.fill?esc(q.a):"&nbsp;?&nbsp;"}</u>`)}</div></div></div></div>
 <div class="picks" style="grid-template-columns:repeat(${q.o.length},1fr)">${q.o.map((o,j)=>`<button class="pk en" style="font:600 22px Fredoka;aspect-ratio:auto;min-height:72px" data-a="gq" data-j="${j}">${esc(o)}</button>`).join("")}</div></div>`};
const gq=q=>({s:q[0],a:q[1],o:shuffle([q[1],...q[2]])});
function gAct(i){const G=GT();GS={i:0};
 if(i===0)return go("g0");if(i===1){GS={i:0,heard:0,fails:0};return go("g1")}
 if(i===2){GS={i:0,items:shuffle(G.ex).slice(0,4).map(x=>{const w=x[0].split(" ");return{en:x[0],ko:x[1],ans:w,tiles:shuffle(w),got:[]}})};return go("g2")}
 if(i===3){GS={L:shuffle([0,1,2,3,4,5]),R:shuffle([0,1,2,3,4,5]),ok:new Set(),sel:null};return go("g3")}
 GS={i:0,qs:shuffle(G.q).map(gq)};go("g4")}
const _act=A.act;A.act=d=>{if(U.lvl&&isGDay(todayState().day))return gAct(+d.i);_act(d)};
Object.assign(A,{
 gdone:d=>finishAct(+d.i),gsay:()=>{say(GT().ex[GS.i][0]);if(!GS.heard){GS.heard=1;render()}},gok:()=>{say("Good job!");gNext1()},
 gmic:(d,b)=>{const x=GT().ex[GS.i],h=$("#heard");let done=false;b.classList.add("on");h.textContent="듣고 있어요… 말해 봐요!";
  const judge=t=>{if(done)return;h.textContent="“"+t+"”";if(heardSent(t,x[0])){done=true;b.classList.remove("on");h.innerHTML="<b style='color:var(--ok)'>⭕ 참 잘했어요!</b>";try{DICT&&DICT.stop().catch(()=>{})}catch(e){}confetti();setTimeout(gNext1,1100)}};
  listen({partial:judge,final:judge,end:()=>{b.classList.remove("on");if(!done){GS.fails++;h.textContent="다시 한 번 말해 볼까요?";if(GS.fails===2)render()}},fail:()=>{b.classList.remove("on");GS.manual=1;render()}})},
 gtile:d=>{const s=GS.items[GS.i];if(s.got.includes(+d.j))return;s.got.push(+d.j);say(s.tiles[+d.j]);
  if(s.got.length===s.ans.length){const ok=s.got.map(j=>s.tiles[j]).join(" ")===s.ans.join(" ");render();if(ok){say(s.en);toast("⭕ 정답!",900);setTimeout(()=>{GS.i++;if(GS.i>=GS.items.length)return finishAct(2);render()},1200)}else{toast("순서가 조금 달라요. 다시 해 봐요!",1200);setTimeout(()=>{s.got=[];render()},900)}}else render()},
 gback:()=>{GS.items[GS.i].got.pop();render()},
 gm:(d,b)=>{const s=d.s,i=+d.i;if(!GS.sel||GS.sel[0]===s){GS.sel=[s,i];if(s==="L")say(GT().ex[i][0]);render();return}
  if(GS.sel[1]===i){GS.ok.add(i);GS.sel=null;say(GT().ex[i][0]);render();if(GS.ok.size===6)setTimeout(()=>finishAct(3),500)}else{b.classList.add("bad");setTimeout(()=>{GS.sel=null;render()},450)}},
 gq:(d,b)=>{const q=GS.qs[GS.i],o=q.o[+d.j];if(o!==q.a){b.classList.add("bad");say("Try again!");return}GS.fill=1;render();say(q.s.replace("___",q.a).replace(/\s*\(.*\)$/,""));setTimeout(()=>{GS.fill=0;GS.i++;render()},1300)}
});

// ---- 문법 테스트: 빈칸 3개 + 문장 만들기 3개 (다시 볼 때마다 문제가 바뀌어요) ----
let GTT=null;
function buildGTest(){const G=GT(),t=todayState(),prev=(t.test&&t.test.splits)||[];let qs,key,k=0;
 do{qs=shuffle(G.q).slice(0,3);key=qs.map(q=>q[0]).sort().join("|");k++}while(prev.includes(key)&&k<100);
 const ar=shuffle(G.ex).slice(0,3).map(x=>{const w=x[0].split(" ");return{t:"ar",en:x[0],ko:x[1],ans:w,tiles:shuffle(w),got:[]}});
 return{qs:shuffle([...qs.map(q=>({t:"fill",...gq(q)})),...ar]),i:0,score:0,results:[],key}}
SCREENS.gtest=()=>{const T=GTT;if(T.i>=6)return gResult();const q=T.qs[T.i];
 return actHead("테스트",T.i/6)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:14px;justify-items:center"><div class="pill">${T.i+1} / 6 · ${q.t==="fill"?"빈칸 고르기":"문장 만들기"}</div>
 ${q.t==="fill"?`<div class="en" style="font:600 clamp(24px,7vw,34px)/1.3 Fredoka">${esc(q.s).replace("___",'<u class="blank">&nbsp;?&nbsp;</u>')}</div><div class="opts" style="width:100%">${q.o.map((o,j)=>`<button class="opt" data-a="gta" data-j="${j}"><div class="e">${esc(o)}</div></button>`).join("")}</div>`
 :`<div class="kor" style="font-size:24px">${esc(q.ko)}</div><div class="sent">${q.got.map(j=>`<span>${esc(q.tiles[j])}</span>`).join(" ")||"<i class='muted'>단어 카드를 순서대로 눌러요</i>"}</div><div class="tiles">${q.tiles.map((w,j)=>`<button class="wtile ${q.got.includes(j)?"used":""}" data-a="gtt" data-j="${j}">${esc(w)}</button>`).join("")}</div><div class="row" style="justify-content:center"><button class="btn ghost" data-a="gtb" ${q.got.length?"":"disabled"}>⌫ 지우기</button><button class="btn" data-a="gtok" ${q.got.length===q.ans.length?"":"disabled"}>확인</button></div>`}</div></div>`};
function gtMark(ok,mine,q){const T=GTT;if(ok)T.score++;T.results.push({ok,mine,q});toast(ok?"⭕ 정답!":"❌ 정답은 "+(q.t==="fill"?q.a:q.en),1300);T.i++;if(T.i>=6)testFinish(T.score,T.key,T);setTimeout(render,T.i>=6?600:900)}
function testFinish(n,key,T){const t=todayState();U.txp+=10;const first=!t.test;if(first)t.test={score:n,best:0,tries:0,paid:0,splits:[]};const T2=Object.assign({best:t.test.score||0,tries:1,paid:reward(t.test.score||0),splits:[]},t.test);if(first){T2.tries=0;T2.paid=0;T2.best=0}t.test=T2;T2.tries++;T2.score=n;T2.splits.push(key);T2.best=Math.max(T2.best,n);const gain=Math.max(0,reward(T2.best)-T2.paid);T2.paid+=gain;T.gain=gain;U.balls.ball+=gain;if(first){U.lesson++;advancePlan(t)}save();if(gain)confetti()}
function gResult(){const T=GTT,n=T.score,t=todayState(),left=3-t.test.tries;return`<div class="screen"><div class="card center" style="display:grid;gap:10px;justify-items:center"><div style="width:150px" class="bob">${monSVG(n>=4?"pencil":"bell")}</div><h2>${n}개 맞았어요!</h2><p style="margin:0">${T.gain?`볼 <b>${T.gain}개</b>를 받았어요!`:t.test.tries>1&&reward(t.test.best)>0?`가장 잘한 점수(${t.test.best}개)의 볼은 이미 받았어요.`:"이번엔 볼을 못 받았어요."}</p><div class="row" style="justify-content:center">${Array.from({length:T.gain||0},()=>ballSVG("ball",56)).join("")}</div>
 <div style="display:grid;gap:8px;width:100%;text-align:left">${T.results.map(r=>`<div class="res"><span style="font-size:26px">${r.ok?"⭕":"❌"}</span><span class="grow en">${esc(r.q.t==="fill"?r.q.s.replace("___",r.q.a):r.q.en)}<br><small class="muted">내 답: ${esc(r.mine)}</small></span></div>`).join("")}</div>
 ${left>0&&n<6?`<button class="btn sun wide" data-a="test">🔁 테스트 다시 보기 (${left}번 남았어요)</button><small class="muted">다시 볼 때는 문제가 바뀌어요. 가장 잘한 점수로 볼을 받아요.</small>`:""}<button class="btn ${left>0&&n<6?"ghost":""} wide" data-a="home">확인</button></div></div>`}
const _test=A.test;A.test=d=>{if(isGDay(todayState().day)){GTT=buildGTest();return go("gtest")}_test(d)};
Object.assign(A,{
 gta:d=>{const q=GTT.qs[GTT.i];gtMark(q.o[+d.j]===q.a,q.o[+d.j],q)},
 gtt:d=>{const q=GTT.qs[GTT.i];if(!q.got.includes(+d.j)&&q.got.length<q.ans.length){q.got.push(+d.j);render()}},gtb:()=>{GTT.qs[GTT.i].got.pop();render()},
 gtok:()=>{const q=GTT.qs[GTT.i],mine=q.got.map(j=>q.tiles[j]).join(" ");gtMark(mine===q.ans.join(" "),mine,q)}
});

// ================= 영어 책방 =================
let BK=null;
function bookFor(){const lv=U.lvl||1,list=BOOKS[lv];return{lv,p:list[(todayState().day-1)%list.length]}}
function bookHTML(p,hard){let s=esc(p.e);if(hard){const n="①②③④";s=s.replace(/\{([AB])\}/g,(m,k)=>`<b class="blank">( ${k} )</b>`).replace(/\[(\d):([^\]]+)\]/g,(m,i,w)=>`<u class="seg">${n[i-1]} ${w}</u>`)}return s}
A.book=()=>{const t=todayState();if(!t.test)return;const {lv,p}=bookFor(),hard=lv>=4;const segs=hard?[...p.e.matchAll(/\[(\d):([^\]]+)\]/g)].map(m=>m[2]):[];
 const qs=hard?[{q:"빈칸 ( A )에 들어갈 알맞은 말은?",o:shuffle(p.A.map((o,j)=>({o,ok:j===0})))},{q:"빈칸 ( B )에 들어갈 알맞은 말은?",o:shuffle(p.B.map((o,j)=>({o,ok:j===0})))},{q:"밑줄 친 ①~④ 중 문법이 틀린 것은?",o:segs.map((w,j)=>({o:"①②③④"[j]+" "+w,ok:j+1===p.err}))}]
  :p.q.map(([q,o])=>({q,o:shuffle(o.map((x,j)=>({o:x,ok:j===0})))}));
 BK={lv,p,hard,qs,i:0,score:0,ko:false,done:!!t.book,res:[]};go("book")};
SCREENS.book=()=>{const B2=BK,q=B2.qs[B2.i];
 return`<div class="acthead"><button class="iconbtn" data-a="home" aria-label="닫기">✕</button><h3 class="grow">📚 영어 책방</h3><span class="pill">${LVNAME[B2.lv]} 레벨</span></div><div class="screen" style="padding-bottom:40px">
 <div class="card book"><div class="row"><h3 class="grow en">${esc(B2.p.t)}</h3><button class="spk" style="width:48px;height:48px;font-size:22px" data-a="say" data-w="${esc(B2.p.e.replace(/\{[AB]\}/g,"blank").replace(/\[\d:([^\]]+)\]/g,"$1"))}" aria-label="지문 듣기">🔊</button></div>
 <p class="en passage">${bookHTML(B2.p,B2.hard)}</p>${!B2.hard?(B2.ko?`<p class="kotr">${esc(B2.p.ko)}</p>`:`<button class="btn ghost sm" data-a="bkko">💡 힌트: 해석 보기</button>`):`<p class="muted small" style="margin:0">이 레벨은 힌트가 없어요. 천천히 두 번 읽어 봐요!</p>`}</div>
 ${q?`<div class="card" style="margin-top:12px;display:grid;gap:10px"><div class="pill" style="justify-self:start">문제 ${B2.i+1} / 3</div><h3>${esc(q.q)}</h3><div class="opts">${q.o.map((o,j)=>`<button class="opt" data-a="bka" data-j="${j}"><div class="e" style="font-size:19px">${esc(o.o)}</div></button>`).join("")}</div></div>`
 :`<div class="card center" style="margin-top:12px"><h2>${B2.score}/3 맞았어요!</h2><p>${B2.got?"볼 1개를 받았어요! 🎉":B2.score>=2?"":"2개 이상 맞히면 볼을 받아요. 내일 또 읽어 봐요!"}</p>${B2.got?`<div>${ballSVG("ball",64)}</div>`:""}<div style="display:grid;gap:6px;text-align:left">${B2.res.map((r,i)=>`<div class="res">${r.ok?"⭕":"❌"} <span class="grow">${i+1}. ${esc(B2.qs[i].q)}<br><small class="muted">정답: ${esc(B2.qs[i].o.find(o=>o.ok).o)}</small></span></div>`).join("")}</div><button class="btn wide" data-a="home" style="margin-top:10px">확인</button></div>`}</div>`};
Object.assign(A,{bkko:()=>{BK.ko=true;render()},
 bka:(d,b)=>{if(BK.lock)return;const q=BK.qs[BK.i],o=q.o[+d.j];BK.lock=1;b.style.background=o.ok?"#c8f5e0":"#ffd6de";if(o.ok)BK.score++;BK.res.push({ok:o.ok});
  setTimeout(()=>{BK.lock=0;BK.i++;if(BK.i>=3){const t=todayState();if(!t.book){t.book={score:BK.score};if(BK.score>=2){U.balls.ball++;BK.got=1;confetti()}U.txp+=5;save()}}render()},600)}});

// ================= 영어 공부방 =================
let RM=null;
function nextRoomWord(){const known=new Set(U.roomW||[]),today=new Set(isGDay(todayState().day)?[]:todayDay().w.map(w=>w.en));const lv=U.lvl||1,list=wordSeq(lv).flatMap(d=>d.w);const start=(((U.wp||{})[lv]||0)+1)*6;
 for(let k=0;k<list.length;k++){const w=list[(start+k)%list.length];if(!known.has(w.en)&&!today.has(w.en))return w}return pick(list)}
function nextRoomGram(){const known=new Set(U.roomG||[]);for(const G of gramSeq(U.lvl||1)){const i=GRAMMAR.indexOf(G);if(!known.has(i))return i}return rnd(GRAMMAR.length)}
A.room=()=>{if(!todayState().test)return;go("room")};
SCREENS.room=()=>{const R=roomState(),full=R.st>=3;return`<div class="acthead"><button class="iconbtn" data-a="home" aria-label="닫기">✕</button><h3 class="grow">🏫 영어 공부방</h3><span class="coin">${stoneSVG(30)}${U.stones}</span></div><div class="screen">
 <p class="muted" style="margin-top:0">더 공부하고 싶은 만큼 배워요. 진화석은 하루에 3개까지 받을 수 있어요. (오늘 ${R.st}/3개)</p>
 <div class="acts"><button class="act" data-a="rw"><span class="n" style="background:#ffeec2">🔤</span><span><b>단어 배우기</b><small>3개 배우면 진화석 1개 · 지금 ${R.w%3}/3</small></span><span class="st">시작 ›</span></button>
 <button class="act" data-a="rg"><span class="n" style="background:#e2fbe0">📐</span><span><b>문법 배우기</b><small>2개 배우면 진화석 1개 · 지금 ${R.g%2}/2</small></span><span class="st">시작 ›</span></button></div>
 ${full?`<p class="center muted" style="margin-top:14px">오늘 받을 수 있는 진화석은 다 받았어요. 그래도 계속 공부할 수 있어요!</p>`:""}
 <p class="muted small center" style="margin-top:16px">공부방에서 배운 단어 ${(U.roomW||[]).length}개 · 문법 ${(U.roomG||[]).length}개</p></div>`};
function roomGain(kind){const R=roomState();R[kind]++;let st=false;if(R.st<3&&((kind==="w"&&R.w%3===0)||(kind==="g"&&R.g%2===0))){R.st++;U.stones++;st=true}U.txp+=2;save();return st}
A.rw=()=>{RM={k:"w",w:nextRoomWord(),step:0};go("roomw")};
SCREENS.roomw=()=>{const w=RM.w,R=roomState();if(RM.step===0)return`<div class="acthead"><button class="iconbtn" data-a="room" aria-label="공부방으로">‹</button><h3 class="grow">단어 배우기</h3><span class="pill">${R.w%3}/3</span></div><div class="screen"><div class="card center" style="display:grid;gap:10px;justify-items:center"><div class="pic">${wordPic(w)}</div><div class="big en">${w.en}</div><div class="kor">${esc(w.ko)}</div><button class="spk" data-a="say" data-w="${w.en}">🔊</button><button class="btn wide" data-a="rwq">다 외웠어요 → 확인 문제</button></div></div>`;
 return`<div class="acthead"><button class="iconbtn" data-a="room" aria-label="공부방으로">‹</button><h3 class="grow">확인 문제</h3></div><div class="screen"><div class="card center" style="display:grid;gap:12px"><h2 class="en">${w.en}</h2><button class="spk" style="justify-self:center" data-a="say" data-w="${w.en}">🔊</button><p class="muted" style="margin:0">뜻을 골라요</p><div class="opts">${RM.o.map((o,j)=>`<button class="opt" data-a="rwa" data-j="${j}"><div class="e">${esc(o.ko)}</div></button>`).join("")}</div></div></div>`};
AFTER.roomw=()=>{if(RM.step===0&&!RM.said){RM.said=1;setTimeout(()=>say(RM.w.en),300)}};
Object.assign(A,{rwq:()=>{RM.step=1;RM.o=shuffle([RM.w,...shuffle(ALL_WORDS.filter(x=>x.ko!==RM.w.ko)).slice(0,2)]);render()},
 rwa:(d,b)=>{const o=RM.o[+d.j];if(o!==RM.w){b.classList.add("bad");toast("다시 한 번 볼까요?",1000);setTimeout(()=>{RM.step=0;render()},900);return}
  (U.roomW=U.roomW||[]).push(RM.w.en);const st=roomGain("w");say(RM.w.en);
  modal(`<div class="center"><h2>⭕ ${RM.w.en} 배웠어요!</h2>${st?`<div class="bob" style="display:inline-block">${stoneSVG(90)}</div><p><b>진화석 1개</b>를 받았어요!</p>`:`<p class="muted">${3-roomState().w%3}개 더 배우면 진화석!</p>`}<div class="row" style="justify-content:center"><button class="btn ghost" data-close data-a="room">그만하기</button><button class="btn" data-close data-a="rw">다음 단어</button></div></div>`);if(st)confetti()},
 rg:()=>{const gi=nextRoomGram(),G=GRAMMAR[gi];RM={k:"g",gi,step:0,qs:shuffle(G.q).slice(0,3).map(gq),i:0,score:0};go("roomg")}});
SCREENS.roomg=()=>{const G=GRAMMAR[RM.gi],R=roomState();
 if(RM.step===0)return`<div class="acthead"><button class="iconbtn" data-a="room" aria-label="공부방으로">‹</button><h3 class="grow">문법 배우기</h3><span class="pill">${R.g%2}/2</span></div><div class="screen"><div class="card" style="display:grid;gap:10px"><div class="big en" style="font-size:clamp(30px,9vw,46px)">${esc(G.t)}</div><div class="kor" style="font-size:20px">${esc(G.k)}</div>${G.tips.map(t=>`<div class="tip">💡 ${esc(t)}</div>`).join("")}${G.tbl?`<table class="gtbl">${G.tbl.map(r=>`<tr><th>${esc(r[0])}</th><td class="en">${esc(r[1])}</td></tr>`).join("")}</table>`:""}${(G.det||[]).map(d=>`<div class="detc"><b>${esc(d[0])}</b><p>${esc(d[1])}</p></div>`).join("")}
  <h3 style="margin-top:6px">예문</h3>${G.ex.slice(0,3).map(x=>`<div class="move"><button class="spk" style="width:40px;height:40px;font-size:18px;flex:none" data-a="say" data-w="${esc(x[0])}">🔊</button><span class="grow"><b class="en">${esc(x[0])}</b><br><small class="muted">${esc(x[1])}</small></span></div>`).join("")}
  <button class="btn wide" data-a="rgq">이해했어요 → 문제 3개</button></div></div>`;
 const q=RM.qs[RM.i];return`<div class="acthead"><button class="iconbtn" data-a="room" aria-label="공부방으로">‹</button><h3 class="grow">문제 ${RM.i+1} / 3</h3></div><div class="screen"><div class="card center" style="display:grid;gap:14px"><div class="en" style="font:600 clamp(24px,7vw,32px)/1.3 Fredoka">${esc(q.s).replace("___",'<u class="blank">&nbsp;?&nbsp;</u>')}</div><div class="opts">${q.o.map((o,j)=>`<button class="opt" data-a="rga" data-j="${j}"><div class="e">${esc(o)}</div></button>`).join("")}</div></div></div>`};
Object.assign(A,{rgq:()=>{RM.step=1;render()},
 rga:(d,b)=>{if(RM.lock)return;RM.lock=1;const q=RM.qs[RM.i],ok=q.o[+d.j]===q.a;b.style.background=ok?"#c8f5e0":"#ffd6de";if(ok)RM.score++;
  setTimeout(()=>{RM.lock=0;RM.i++;if(RM.i<3)return render();
   if(RM.score>=2){(U.roomG=U.roomG||[]).push(RM.gi);const st=roomGain("g");modal(`<div class="center"><h2>⭕ ${esc(GRAMMAR[RM.gi].t)} 배웠어요!</h2><p>${RM.score}/3 맞았어요.</p>${st?`<div class="bob" style="display:inline-block">${stoneSVG(90)}</div><p><b>진화석 1개</b>를 받았어요!</p>`:`<p class="muted">${2-roomState().g%2}개 더 배우면 진화석!</p>`}<div class="row" style="justify-content:center"><button class="btn ghost" data-close data-a="room">그만하기</button><button class="btn" data-close data-a="rg">다음 문법</button></div></div>`);if(st)confetti()}
   else modal(`<div class="center"><h2>${RM.score}/3 맞았어요</h2><p>2개 이상 맞혀야 배운 걸로 쳐요. 설명을 한 번 더 보고 다시 풀어 봐요!</p><button class="btn wide" data-close data-a="rgre">다시 배우기</button></div>`)},600)},
 rgre:()=>{RM.step=0;RM.i=0;RM.score=0;RM.qs=shuffle(GRAMMAR[RM.gi].q).slice(0,3).map(gq);go("roomg")}});

// ================= 친구: 아이디 검색 · 친구 신청 · 선물 =================
const NET={
 local:()=>{store.net=store.net||{freq:{},gifts:[]};return store.net},
 card(a){const d=a.d||{},fav=(d.mons||[]).slice().sort((x,y)=>y.lv-x.lv)[0];return{nick:a.nick,lv:1+Math.floor((d.txp||0)/100),av:d.avatar||"0-0-0",dex:Object.keys(d.caught||{}).length,n:(d.mons||[]).length,fav:fav?{sp:fav.sp,form:fav.form,lv:fav.lv}:null}},
 async players(){if(DB){try{const s=await DB.collection("players").limit(500).get();return s.docs.map(d=>d.data()).filter(p=>p&&p.nick)}catch(e){}}return Object.values(store.accounts).map(a=>NET.card(a))},
 async player(nick){if(store.accounts[nick])return NET.card(store.accounts[nick]);if(DB){try{const s=await DB.doc("players/"+pid(nick)).get();if(s.exists)return s.data()}catch(e){}}return null},
 async q(col,f,v){if(DB){try{const s=await DB.collection(col).where(f,"==",v).get();return s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){try{const s=await DB.collection(col).limit(500).get();return s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x[f]===v)}catch(e2){return[]}}}
  const L=NET.local();const src=col==="freq"?Object.entries(L.freq).map(([id,x])=>({id,...x})):L.gifts.map((x,i)=>({id:x.id,...x}));return src.filter(x=>x[f]===v)},
 async setReq(from,to,st){const id=pid(from)+"_"+pid(to),v={from,to,st,t:Date.now()};if(DB){try{await DB.doc("freq/"+id).set(v);return true}catch(e){return false}}NET.local().freq[id]=v;save();return true},
 async delReq(id){if(DB){try{await DB.doc("freq/"+id).delete()}catch(e){}return}delete NET.local().freq[id];save()},
 async gift(from,to,item){const id="g"+Date.now().toString(36)+rnd(1e6).toString(36),v={id,from,to,item,t:Date.now()};if(DB){try{await DB.doc("gifts/"+id).set(v);return true}catch(e){return false}}NET.local().gifts.push(v);save();return true},
 async delGift(id){if(DB){try{await DB.doc("gifts/"+id).delete()}catch(e){}return}const L=NET.local();L.gifts=L.gifts.filter(g=>g.id!==id);save()}
};
const isFriend=n=>U.friends.some(f=>f.nick===n);
async function processInbox(){if(!U||!ACC)return;const me=ACC.nick;let msg=[];
 const mine=await NET.q("freq","from",me);for(const r of mine){if(r.st==="ok"){if(!isFriend(r.to)){const p=await NET.player(r.to);U.friends.push({nick:r.to,...(p||{})});msg.push(r.to+" 친구가 친구 신청을 받아 줬어요!")}await NET.delReq(r.id)}else if(r.st==="no")await NET.delReq(r.id)}
 const gifts=await NET.q("gifts","to",me);for(const g of gifts){if(g.item==="stone")U.stones++;else if(U.balls[g.item]!=null)U.balls[g.item]++;msg.push(`${g.from} 친구가 ${itemName(g.item)}을 선물했어요! 🎁`);await NET.delGift(g.id)}
 if(msg.length){save();msg.forEach((m,i)=>setTimeout(()=>toast(m,2200),i*2400));if(V.view==="home")render()}}
setInterval(()=>{processInbox().catch(()=>{})},60000);
const AVROWS=[["피부",4,["#ffdcc0","#efc092","#c08a5a"]],["머리 모양",3,["짧은 머리","긴 머리","양갈래","곱슬"]],["머리 색",2,HRC],["모자",6,["없음","캡","비니","리본"]],["모자 색",0,HATC],["옷",5,["티셔츠","후드","원피스"]],["옷 색",1,SHC]];
trainer=function(){const av=avParse(U.avatar);const lv=tLv(),xp=(U.txp||0)%100;
 const md=modal(`<div class="row"><h2 class="grow">내 트레이너</h2><button class="iconbtn" data-close aria-label="닫기">✕</button></div>
 <div class="tcard"><div class="tav big" id="tav">${monSVG("player",U.avatar)}</div><div class="grow"><h3>${esc(ACC.nick)}</h3><div class="muted">트레이너 Lv.${lv}</div><div class="hp" style="margin:6px 0"><i style="width:${xp}%;background:var(--sun)"></i></div><small class="muted">타몬 ${U.mons.length}마리 · 도감 ${Object.keys(U.caught).length} · ${U.wins}승</small></div></div>
 <h3 style="margin:16px 0 6px">꾸미기</h3>${AVROWS.map(([n,k,opts])=>`<div class="avrow"><span>${n}</span><div class="row" style="gap:6px">${opts.map((c,i)=>c[0]==="#"?`<button class="sw ${av[k]===i?"on":""}" data-av="${k}-${i}" style="background:${c}" aria-label="${n} ${i+1}"></button>`:`<button class="chipopt ${av[k]===i?"on":""}" data-av="${k}-${i}">${c}</button>`).join("")}</div></div>`).join("")}
 <h3 style="margin:16px 0 6px">친구 찾기</h3><input id="fq" class="fin" placeholder="친구 아이디를 입력해요 (예: 로로)" autocomplete="off"><div id="fres" style="display:grid;gap:6px;margin-top:8px"></div>
 <small class="muted">아는 친구에게만 친구 신청을 보내요. 채팅은 없고, 친구끼리 배틀과 선물만 할 수 있어요.</small>
 <div id="freqs"></div><h3 style="margin:16px 0 6px">내 친구</h3><div id="flist" style="display:grid;gap:8px"></div>
 ${DB?"":`<p class="muted small">지금은 이 기기에 있는 계정끼리만 찾을 수 있어요. Claude에서 앱을 열면 다른 기기의 친구도 찾을 수 있어요.</p>`}`,()=>render());
 const $m=s=>md.el.querySelector(s);let all=null,sent=new Set();
 const drawRes=async()=>{const q=$m("#fq").value.normalize("NFC").trim(),el=$m("#fres");if(!q){el.innerHTML="";return}if(!all){el.innerHTML=`<small class="muted">찾는 중…</small>`;all=await NET.players();(await NET.q("freq","from",ACC.nick)).forEach(r=>sent.add(r.to))}
  const hits=all.filter(p=>p.nick!==ACC.nick&&p.nick.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>(b.nick.startsWith(q))-(a.nick.startsWith(q))||a.nick.length-b.nick.length).slice(0,20);
  el.innerHTML=hits.length?hits.map(p=>`<div class="fr"><div class="frav">${monSVG("player",p.av||"0-0-0")}</div><div class="grow"><b>${esc(p.nick)}</b> <small class="muted">Lv.${+p.lv||1}</small></div>${isFriend(p.nick)?`<span class="pill">친구</span>`:sent.has(p.nick)?`<span class="pill">신청함</span>`:`<button class="btn sm" data-req="${esc(p.nick)}">친구 신청</button>`}</div>`).join(""):`<small class="muted">'${esc(q)}'이(가) 들어간 아이디가 없어요.${DB?"":"<br><b>다른 휴대폰·태블릿에서 만든 계정은 지금 버전에서 찾을 수 없어요.</b>"}</small>`;
  el.querySelectorAll("[data-req]").forEach(b=>b.onclick=async()=>{b.disabled=true;const n=b.dataset.req;const ok=await NET.setReq(ACC.nick,n,"wait");if(ok){sent.add(n);toast(n+"에게 친구 신청을 보냈어요!");drawRes()}else{b.disabled=false;toast("신청을 보내지 못했어요. 잠시 뒤에 다시 해 봐요.")}})};
 let tmr=null;$m("#fq").addEventListener("input",()=>{clearTimeout(tmr);tmr=setTimeout(drawRes,250)});
 const drawReqs=async()=>{const el=$m("#freqs");const inc=(await NET.q("freq","to",ACC.nick)).filter(r=>r.st==="wait"&&!isFriend(r.from));
  el.innerHTML=inc.length?`<h3 style="margin:16px 0 6px">받은 친구 신청 <span class="newtag">${inc.length}</span></h3><div style="display:grid;gap:6px">${inc.map((r,i)=>`<div class="fr"><div class="grow"><b>${esc(r.from)}</b><br><small class="muted">친구가 되고 싶대요!</small></div><button class="btn ok sm" data-acc="${i}">받기</button><button class="btn ghost sm" data-dec="${i}">거절</button></div>`).join("")}</div>`:"";
  el.querySelectorAll("[data-acc]").forEach(b=>b.onclick=async()=>{const r=inc[+b.dataset.acc];b.disabled=true;await NET.setReq(r.from,r.to,"ok");const p=await NET.player(r.from);if(!isFriend(r.from))U.friends.push({nick:r.from,...(p||{})});save();toast(r.from+"와(과) 친구가 됐어요! 🎉");drawReqs();drawList()});
  el.querySelectorAll("[data-dec]").forEach(b=>b.onclick=async()=>{const r=inc[+b.dataset.dec];await NET.setReq(r.from,r.to,"no");drawReqs()})};
 const drawList=()=>{const el=$m("#flist");el.innerHTML=U.friends.length?U.friends.map((f,i)=>`<div class="fr"><div class="frav">${monSVG("player",f.av||"0-0-0")}</div><div class="grow"><b>${esc(f.nick)}</b> <small class="muted">Lv.${+f.lv||1}</small><br><small class="muted">${f.fav?"대표: "+esc(formName(f.fav.sp,f.fav.form))+" Lv."+(+f.fav.lv):"아직 타몬이 없어요"}</small></div>${f.fav?`<div class="frmon">${monSVG(f.fav.sp,f.fav.form)}</div>`:""}<div style="display:grid;gap:4px"><button class="btn cor sm" data-fb="${i}" ${f.fav&&U.mons.length?"":"disabled"}>배틀</button><button class="btn sun sm" data-fg="${i}">선물</button></div></div>`).join("")+`<button class="btn ghost sm" id="fedit">친구 정리하기</button>`:`<p class="muted center" style="margin:0">아직 친구가 없어요. 아이디로 친구를 찾아 신청해 봐요!</p>`;
  el.querySelectorAll("[data-fb]").forEach(b=>b.onclick=()=>{const f=U.friends[+b.dataset.fb];md.close();startBattle(f)});
  el.querySelectorAll("[data-fg]").forEach(b=>b.onclick=()=>giftPick(U.friends[+b.dataset.fg]));
  const fe=el.querySelector("#fedit");fe&&(fe.onclick=()=>{el.querySelectorAll(".fr").forEach((r,i)=>{if(r.querySelector("[data-fx]"))return;const x=document.createElement("button");x.className="btn ghost sm";x.textContent="빼기";x.dataset.fx=i;x.onclick=()=>{U.friends.splice(i,1);save();drawList()};r.appendChild(x)});fe.remove()})};
 drawList();drawReqs();
 (async()=>{await processInbox();let ch=false;for(const f of U.friends){const p=await NET.player(f.nick);if(p){Object.assign(f,{lv:p.lv,av:p.av,fav:p.fav});ch=true}}if(ch&&md.el.isConnected){save();drawList()}})();
 md.el.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.av.split("-").map(Number);av[k]=i;U.avatar=av.join("-");save();$m("#tav").innerHTML=monSVG("player",U.avatar);md.el.querySelectorAll(`[data-av^="${k}-"]`).forEach(x=>x.classList.toggle("on",x===b))})};
function giftPick(f){const items=[...BALLS.map(b=>b.id),"stone"].filter(id=>(id==="stone"?U.stones:U.balls[id])>0);
 const md=modal(`<h2>${esc(f.nick)}에게 선물하기 🎁</h2><p class="muted">내 가방에서 하나를 골라 보내요. 보낸 물건은 내 가방에서 빠져요.</p>${items.length?`<div class="bag">${items.map(id=>`<button class="item" data-gi="${id}">${itemSVG(id,56)}<div>${itemName(id)}</div><small class="muted">${id==="stone"?U.stones:U.balls[id]}개 있음</small></button>`).join("")}</div>`:`<p>보낼 물건이 없어요. 공부해서 볼을 모아 봐요!</p>`}<button class="btn ghost wide" data-close style="margin-top:12px">닫기</button>`);
 md.el.querySelectorAll("[data-gi]").forEach(b=>b.onclick=async()=>{const id=b.dataset.gi;if((id==="stone"?U.stones:U.balls[id])<1)return;md.el.querySelectorAll("[data-gi]").forEach(x=>x.disabled=true);
  if(id==="stone")U.stones--;else U.balls[id]--;save();const ok=await NET.gift(ACC.nick,f.nick,id);if(!ok){if(id==="stone")U.stones++;else U.balls[id]++;save();toast("선물을 보내지 못했어요. 잠시 뒤에 다시 해 봐요.");md.close();return}
  md.close();confetti();toast(`${f.nick}에게 ${itemName(id)}을 보냈어요!`)})}


// ================= 진짜 위치로 탐험 =================
const geoKey=()=>"tinymon.geo."+(ACC?ACC.nick:"");
function geoGet(){try{return JSON.parse(localStorage.getItem(geoKey()))||{}}catch(e){return{}}}
function geoSet(g){try{localStorage.setItem(geoKey(),JSON.stringify(g))}catch(e){}}// 위치는 이 기기에만 저장 (서버로 보내지 않아요)
const dist=(a,b,c,d)=>{const R=6371e3,t=x=>x*Math.PI/180,dl=t(c-a),dn=t(d-b);const h=Math.sin(dl/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const BEACHES=[["해운대",35.1587,129.1604],["광안리",35.1532,129.1187],["송정",35.1786,129.1999],["다대포",35.0469,128.9662],["송도",35.0763,129.0167],["경포대",37.8056,128.9083],["속초",38.1906,128.6006],["낙산",38.1167,128.6333],["주문진",37.8935,128.8293],["망상",37.5916,129.0935],["삼척",37.4224,129.1878],["대천",36.3051,126.5143],["을왕리",37.447,126.372],["만리포",36.786,126.142],["함덕",33.5431,126.6694],["협재",33.394,126.2397],["중문",33.2445,126.4116],["이호테우",33.4977,126.4531],["곽지",33.4505,126.3057],["월정리",33.5561,126.7958],["김녕",33.5574,126.7597],["표선",33.3262,126.8406],["화진포",38.47,128.44],["하조대",38.0201,128.7272],["영일대",36.0565,129.3788],["구룡포",35.9905,129.5658],["거제 학동",34.7745,128.6418],["남해 상주",34.7183,127.9886],["여수 만성리",34.7568,127.7505],["꽃지",36.4975,126.3346]];
const KR_REG=[["seoul",37.5665,126.978,22],["incheon",37.4563,126.7052,25],["incheon",37.4602,126.4407,15],["busan",35.1796,129.0756,30],["jeju",33.38,126.55,60],["gangwon",37.8813,127.7298,45],["gangwon",37.7519,128.8761,40],["gangwon",38.207,128.5918,35],["gangwon",37.3422,128.3923,40],["gyeongju",35.8562,129.2247,25],["jeonju",35.8242,127.148,22],["gwangju",35.1595,126.8526,25],["daejeon",36.3504,127.3845,25],["daegu",35.8714,128.6014,28]];
function countryOf(la,lo){
 if(la>=33&&la<=38.7&&lo>=124.5&&lo<=131.2)return"kr";if(la>=21.8&&la<=25.4&&lo>=119.3&&lo<=122.2)return"tw";if(la>=24&&la<=46&&lo>=122.9&&lo<=146)return"jp";
 if(la>=4.5&&la<=21.5&&lo>=116.9&&lo<=127)return"ph";if(la>=13.1&&la<=15.4&&lo>=144.5&&lo<=146.2)return"us";
 const inTH=la>=5.5&&la<=20.5&&lo>=97.3&&lo<=105.7,inVN=la>=8.2&&la<=23.4&&lo>=102.1&&lo<=109.5;if(inTH&&inVN)return dist(la,lo,13.75,100.5)<Math.min(dist(la,lo,21.03,105.85),dist(la,lo,10.82,106.63))?"th":"vn";if(inTH)return"th";if(inVN)return"vn";
 if(la>=18&&la<=54&&lo>=73&&lo<=135)return"cn";if((la>=24&&la<=50&&lo>=-125&&lo<=-66)||(la>=18.5&&la<=22.5&&lo>=-161&&lo<=-154))return"us";if(la>=35&&la<=71&&lo>=-10&&lo<=40)return"fr";return"etc"}
function placeFromCoords(la,lo){const g=geoGet();
 if(g.home&&dist(la,lo,g.home.lat,g.home.lon)<150)return{place:"home",label:"우리 집"};
 if(g.school&&dist(la,lo,g.school.lat,g.school.lon)<300)return{place:"school",label:"학교"};
 for(const b of BEACHES)if(dist(la,lo,b[1],b[2])<1300)return{place:"beach",label:b[0]+" 바닷가"};
 const c=countryOf(la,lo);if(c!=="kr")return{place:c,label:PLACE[c].name};
 let best=null,bd=1e12;for(const r of KR_REG){const d=dist(la,lo,r[1],r[2]);if(d<r[3]*1000&&d<bd){bd=d;best=r[0]}}
 return best?{place:best,label:PLACE[best].name}:{place:"town",label:"우리 동네"}}
let GEOS={st:"idle"};
function geoPos(fresh){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej("none");let done=false;const t=setTimeout(()=>{if(!done){done=true;rej("timeout")}},12000);
 try{navigator.geolocation.getCurrentPosition(p=>{if(done)return;done=true;clearTimeout(t);res(p.coords)},e=>{if(done)return;done=true;clearTimeout(t);rej(e&&e.code===1?"denied":"err")},{enableHighAccuracy:true,timeout:11000,maximumAge:fresh?0:60000})}catch(e){done=true;clearTimeout(t);rej("err")}})}
async function geoDetect(force){if(GEOS.st==="checking")return;if(!force&&GEOS.at&&Date.now()-GEOS.at<5*60e3)return;GEOS={st:"checking"};if(V.view==="home"&&V.tab==="explore")render();
 const g=geoGet(),man=g.manual&&g.manual.until>Date.now()?g.manual:null;
 if(man){GEOS={st:"ok",place:man.place,label:PLACE[man.place].name,how:"보호자가 정한 곳",at:Date.now()}}
 else try{const c=await geoPos(force);const r=placeFromCoords(c.latitude,c.longitude);GEOS={st:"ok",...r,how:"지금 위치",at:Date.now()}}
 catch(e){GEOS={st:e==="denied"?"denied":e==="none"?"noapi":"nogps",at:Date.now()}}
 if(V.view==="home"&&V.tab==="explore")render()}
exploreTab=function(){if(GEOS.st==="idle")setTimeout(()=>geoDetect(),50);
 const S=GEOS,ok=S.st==="ok",P=ok?PLACE[S.place]:null;
 const status=S.st==="checking"||S.st==="idle"?`<div class="geo-now"><div class="pulse">📍</div><div><b>지금 있는 곳을 찾는 중…</b><br><small class="muted">위치 사용을 물어보면 '허용'을 눌러 주세요</small></div></div>`
  :ok?`<div class="geo-now" style="background:linear-gradient(160deg,${P.bg[0]},${P.bg[1]})"><div class="big-em">${P.flag||P.deco}</div><div class="grow"><small class="muted">${esc(S.how)}</small><br><b style="font-size:24px">${esc(S.label)}</b><br><small>${esc(P.desc||"이곳에만 사는 타몬이 있어요!")}</small></div><button class="iconbtn" data-a="georefresh" aria-label="위치 다시 확인">🔄</button></div>
   <button class="btn cor wide" data-a="geogo" style="margin-top:12px;min-height:60px;font-size:22px">🔍 주변 타몬 찾기</button>`
  :`<div class="geo-now"><div class="big-em">🧭</div><div class="grow"><b>지금 있는 곳을 알 수 없어요</b><br><small class="muted">${S.st==="denied"?"위치 사용이 막혀 있어요.":S.st==="noapi"?"이 화면에서는 위치를 쓸 수 없어요.":"위치를 찾지 못했어요."}</small></div></div>
   <button class="btn sun wide" data-a="georefresh" style="margin-top:12px;min-height:56px">📍 위치 허용하고 다시 찾기</button>
   <details class="card geohelp" style="margin-top:12px"><summary><b>위치 허용 창이 안 떠요 (보호자용)</b></summary>
   <p><b>아이패드 · 아이폰</b></p><ol><li>설정 앱 → <b>개인정보 보호 및 보안</b> → <b>위치 서비스</b>를 켜요.</li><li>같은 화면 아래에서 <b>Safari 웹 사이트</b>(크롬이면 <b>Chrome</b>)를 눌러 <b>'앱을 사용하는 동안'</b>을 골라요.</li><li>Safari: 설정 앱 → Safari → <b>위치</b> → '묻기' 또는 '허용'.</li><li>앱으로 돌아와 위의 노란 버튼을 눌러요.</li></ol>
   <p><b>안드로이드 · 크롬</b></p><ol><li>주소창 왼쪽 자물쇠(또는 설정) 아이콘 → <b>권한</b> → <b>위치</b> → 허용</li><li>휴대폰 설정에서 위치(GPS)가 켜져 있는지 확인해요.</li></ol>
   <p class="muted small">Claude 앱 안에서는 위치를 쓸 수 없어요. 그럴 때는 설정(⚙️) → 보호자 메뉴에서 지금 있는 곳을 정해 줄 수 있어요.</p></details>`;
 const card=p=>{const sp=[...new Set(p.mons.map(m=>m[0]))].filter(s=>speciesPlace(s)===p),got=sp.filter(s=>U.caught[s]).length,here=ok&&S.place===p.id;
  return`<button class="place ${here?"here-on":""}" data-a="placeinfo" data-p="${p.id}" style="background:linear-gradient(160deg,${p.bg[0]},${p.bg[1]})"><span class="em">${p.flag||p.deco}</span><span><b>${p.name}</b><br><small>${here?"📍 지금 여기!":`타몬 ${got}/${sp.length}`}</small></span></button>`};
 return`<h2>탐험</h2><p class="muted" style="margin:4px 0 12px">진짜로 간 곳에서만 그곳의 타몬을 만날 수 있어요. 여행을 가면 꼭 열어 봐요!</p>${status}
 <div class="sec"><h3>🇰🇷 우리나라 타몬 지도</h3></div><div class="places">${PLACES.filter(p=>p.group==="kr").map(card).join("")}</div>
 <div class="sec"><h3>✈️ 해외 타몬 지도</h3></div><div class="places">${PLACES.filter(p=>p.group==="world").map(card).join("")}</div>`};
Object.assign(A,{
 georefresh:()=>geoDetect(true),
 geogo:()=>{if(GEOS.st!=="ok")return;const p=GEOS.place;if(SPAWN.place!==p||SPAWN.list.every(s=>s.gone))spawnAt(p);go("place")},
 placeinfo:d=>{const p=PLACE[d.p];const sp=[...new Set(p.mons.map(m=>m[0]))].filter(s=>speciesPlace(s)===p);const here=GEOS.st==="ok"&&GEOS.place===p.id;
  modal(`<div class="center"><div style="font-size:48px">${p.flag||p.deco}</div><h2>${p.name}</h2><p class="muted">${esc(p.desc||"이곳에 가면 만날 수 있는 타몬들이에요.")}</p></div><div class="mons">${sp.map(s=>`<div class="mcard ${U.caught[s]?"":U.seen[s]?"seen":"unk"}">${monSVG(s,0)}<small>${U.caught[s]||U.seen[s]?esc(SPECIES[s].name):"???"}</small></div>`).join("")}</div>
  <p class="center muted small">${here?"지금 여기 있어요! '주변 타몬 찾기'를 눌러요.":"이곳에 직접 가야 만날 수 있어요."}</p><button class="btn wide ${here?"cor":"ghost"}" data-close ${here?'data-a="geogo"':""}>${here?"🔍 주변 타몬 찾기":"닫기"}</button>`)}
});
// 보호자 메뉴에 레벨 설정 · 탐험 설정 추가
const _openParent=openParent;
openParent=function(md){_openParent(md);const box=md.el.querySelector("#gate");
 const lw=document.createElement("div");lw.innerHTML=`<h3 style="margin:16px 0 6px">레벨</h3><small class="muted">지금 레벨: ${U.lvl?U.lvl+" · "+LVNAME[U.lvl]:"아직 레벨 테스트 전"}</small>
 <div style="display:grid;gap:8px;margin-top:8px"><button class="btn ghost wide" id="pLv">📝 레벨 테스트 지금 다시 보기</button>
 <label class="field"><span>레벨 직접 정하기</span><select id="pSet" class="fin"><option value="">— 레벨을 골라요 —</option>${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option value="${n}" ${U.lvl===n?"selected":""}>레벨 ${n} · ${LVNAME[n]}</option>`).join("")}</select></label><small class="muted" id="pMsg"></small></div>`;box.appendChild(lw);
 lw.querySelector("#pLv").onclick=()=>{md.close();A.lvstart({force:1})};
 lw.querySelector("#pSet").onchange=e=>{const n=+e.target.value;if(!n)return;U.lvl=n;U.lvlAt=Date.now();const t=todayState();if(!t.test&&!t.done.some(Boolean))planDay(t);save();lw.querySelector("#pMsg").textContent=`레벨 ${n} · ${LVNAME[n]}(으)로 정했어요. ${!t.test&&!t.done.some(Boolean)?"오늘 공부부터":"내일 공부부터"} 이 레벨 단어가 나와요.`};const g=geoGet();const wrap=document.createElement("div");
 wrap.innerHTML=`<h3 style="margin:16px 0 6px">탐험 위치 설정</h3><small class="muted">위치 정보는 이 기기 안에만 저장되고 서버로 보내지 않아요.</small>
 <div style="display:grid;gap:8px;margin-top:8px"><button class="btn ghost wide" id="gHome">🏠 지금 위치를 '우리 집'으로 등록${g.home?" (등록됨)":""}</button><button class="btn ghost wide" id="gSchool">🏫 지금 위치를 '학교'로 등록${g.school?" (등록됨)":""}</button>
 <label class="field"><span>위치가 안 될 때: 지금 있는 곳 정하기 (12시간 동안)</span><select id="gMan" class="fin">${`<option value="">— 위치(GPS)로 자동 찾기 —</option>`+PLACES.map(p=>`<option value="${p.id}" ${g.manual&&g.manual.until>Date.now()&&g.manual.place===p.id?"selected":""}>${p.flag||p.deco} ${p.name}</option>`).join("")}</select></label>
 <button class="btn ghost wide" id="gClear">등록한 집·학교 지우기</button><small class="muted" id="gMsg"></small></div>`;box.appendChild(wrap);
 const msg=t=>wrap.querySelector("#gMsg").textContent=t;
 const reg=k=>async()=>{msg("위치를 확인하는 중…");try{const c=await geoPos(true);const g2=geoGet();g2[k]={lat:c.latitude,lon:c.longitude};geoSet(g2);GEOS={st:"idle"};msg(k==="home"?"우리 집을 등록했어요!":"학교를 등록했어요!")}catch(e){msg("위치를 쓸 수 없어요. 기기의 위치 허용을 켜거나, 아래에서 장소를 직접 정해 주세요.")}};
 wrap.querySelector("#gHome").onclick=reg("home");wrap.querySelector("#gSchool").onclick=reg("school");
 wrap.querySelector("#gMan").onchange=e=>{const g2=geoGet();if(e.target.value)g2.manual={place:e.target.value,until:Date.now()+12*3600e3};else delete g2.manual;geoSet(g2);GEOS={st:"idle"};msg(e.target.value?"지금 있는 곳을 정했어요. 12시간 뒤에는 다시 위치로 찾아요.":"위치(GPS)로 자동으로 찾아요.")};
 wrap.querySelector("#gClear").onclick=()=>{const g2=geoGet();delete g2.home;delete g2.school;geoSet(g2);GEOS={st:"idle"};msg("등록한 장소를 지웠어요.")}};

// ================= 단어 테스트: 시험지처럼 키보드로 쓰기 =================
function koOK(mine,ans){const n=s=>s.normalize("NFC").replace(/[\s.,!?~'"()]/g,"");const m=n(mine);if(!m)return false;
 return ans.split(/[,/·;]|\s또는\s/).map(n).filter(Boolean).some(a=>a===m||(m.length>=2&&(a.startsWith(m)||m.startsWith(a)))||a.replace(/색$|하다$|다$/,"")===m.replace(/색$|하다$|다$/,""))}
function enOK(mine,w){const n=s=>s.toLowerCase().replace(/[^a-z]/g,"");return n(mine)===n(w.en)}
SCREENS.test=()=>{const T=ST;if(T.done)return testResult();
 return actHead("테스트",0)+`<div class="screen" style="padding-bottom:30px"><div class="sheet">
 <div class="sheet-h"><b>📝 오늘의 단어 시험</b><small>비어 있는 칸에 키보드로 써요</small></div>
 ${T.qs.map((q,i)=>`<div class="srow"><span class="sno">${i+1}</span>
  <label class="scell"><small>영어</small>${q.mode==="ko"?`<span class="given en">${q.w.en}<button class="spk mini" data-a="say" data-w="${q.w.en}" aria-label="듣기">🔊</button></span>`:`<input class="sin en" data-i="${i}" value="${esc(q.typed||"")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="latin" enterkeyhint="next" placeholder="spelling">`}</label>
  <label class="scell"><small>뜻</small>${q.mode==="en"?`<span class="given">${esc(q.w.ko)}</span>`:`<input class="sin" data-i="${i}" value="${esc(q.typed||"")}" autocomplete="off" spellcheck="false" enterkeyhint="next" placeholder="한글로">`}</label></div>`).join("")}
 <button class="btn wide" data-a="tsubmit" style="margin-top:6px">✏️ 다 썼어요, 채점하기</button></div></div>`};
AFTER.test=()=>{const ins=[...document.querySelectorAll(".sin")];ins.forEach((el,k)=>{el.oninput=()=>{ST.qs[+el.dataset.i].typed=el.value};el.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();(ins[k+1]||el).focus();if(!ins[k+1])el.blur()}}})};
A.tsubmit=()=>{const T=ST;const empty=T.qs.filter(q=>!(q.typed||"").trim()).length;
 const go2=()=>{T.score=0;T.results=T.qs.map(q=>{const mine=(q.typed||"").trim(),ok=q.mode==="ko"?koOK(mine,q.w.ko):enOK(mine,q.w);if(ok)T.score++;return{w:q.w,ok,mine:mine||"(빈칸)",mode:q.mode}});
  const n=T.score,t=todayState();U.txp+=10;const first=!t.test;if(first)t.test={score:n,best:0,tries:0,paid:0,splits:[]};const T2=Object.assign({best:t.test.score||0,tries:1,paid:reward(t.test.score||0),splits:[]},t.test);if(first){T2.tries=0;T2.paid=0;T2.best=0}t.test=T2;T2.tries++;T2.score=n;T2.splits.push(T.key);T2.best=Math.max(T2.best,n);const gain=Math.max(0,reward(T2.best)-T2.paid);T2.paid+=gain;T.gain=gain;U.balls.ball+=gain;if(first){U.lesson++;advancePlan(t)}save();if(gain)confetti();T.done=1;T.i=6;render();scrollTo(0,0)};
 if(empty)modal(`<div class="center"><h2>빈칸이 ${empty}개 있어요</h2><p>그래도 채점할까요?</p><div class="row" style="justify-content:center"><button class="btn ghost" data-close>더 쓸래요</button><button class="btn" data-close data-a="tsgo">채점하기</button></div></div>`);else go2();A.tsgo=go2};


// ================= 동기 부여: 오늘의 목표 타몬 · 놀이 방법 안내 =================
function goalMon(){const t=todayState();if(t.goal&&SPECIES[t.goal])return t.goal;const caught=U.caught||{};
 const home=(PLACES.find(p=>p.id==="home")||PLACES[0]).mons.map(m=>m[0]).filter(id=>SPECIES[id]);let c=home.filter(id=>!caught[id]);if(!c.length)c=Object.keys(SPECIES).filter(id=>!caught[id]&&speciesPlace(id)&&speciesPlace(id).id==="home");if(!c.length)c=home;t.goal=pick(c);save();return t.goal}
function goalCard(){const t=todayState();if(t.test)return"";const sp=goalMon(),left=t.done.filter(x=>!x).length;
 return`<div class="goalcard"><div class="gm bob">${monSVG(sp,0)}</div><div class="grow"><small>오늘의 목표 타몬</small><br><b>${esc(formName(sp,0))}</b><p>${left?`활동 <b>${left}개</b>만 더 하면 <b>볼 3개</b>! 볼을 던져서 ${esc(formName(sp,0))}를 잡을 수 있어요.`:`테스트까지 보면 볼을 <b>최대 3개 더</b> 받아요!`}</p>
 <div class="gballs">${t.done.map(x=>`<span class="st ${x?"on":""}">⭐</span>`).join("")}<span class="gplus">→</span><span class="on">${ballSVG("ball",24)}${ballSVG("ball",24)}${ballSVG("ball",24)}</span></div></div><button class="iconbtn" data-a="howto" aria-label="어떻게 놀아요?">❓</button></div>`}
A.howto=()=>{const sp=goalMon();const steps=[["📚","오늘의 공부","활동 5개를 하면 볼 3개, 테스트를 보면 볼을 더 받아요."],[ballSVG("ball",44),"볼 모으기","볼을 합치면 더 좋은 볼이 돼요. 좋은 볼일수록 잘 잡혀요."],["🗺️","탐험","진짜로 간 곳에서 그곳의 타몬이 나타나요. 볼을 던져 잡아요!"],["⚔️","배틀 · 진화","잡은 타몬으로 배틀하고, 진화석으로 진화시켜요."]];
 modal(`<div class="center"><h2>타이니 몬스터는 이렇게 놀아요</h2><div class="howto">${steps.map((s,i)=>`<div class="hstep"><span class="hn">${i+1}</span><span class="hi">${s[0]}</span><span class="grow" style="text-align:left"><b>${s[1]}</b><br><small class="muted">${s[2]}</small></span></div>`).join("")}</div><div style="width:110px;margin:6px auto 0">${monSVG(sp,0)}</div><p style="margin:4px 0 0">오늘은 <b>${esc(formName(sp,0))}</b>를 잡으러 가 볼까요?</p><button class="btn wide" data-close style="margin-top:12px">공부하러 가기!</button></div>`,()=>{U.howSeen=1;save()})};
const _studyTab2=studyTab;studyTab=function(){let h=_studyTab2();if(!U.lvl)return h;const i=h.indexOf('<div class="acts">');const gc=goalCard();if(gc&&i>=0)h=h.slice(0,i)+gc+h.slice(i);if(!U.howSeen&&!V.howShown){V.howShown=1;setTimeout(()=>A.howto(),400)}return h};


// ================= 볼이 없을 때 안내 =================
const ballTotal=()=>Object.values(U.balls||{}).reduce((a,b)=>a+(+b||0),0);
function noBallCard(){if(ballTotal()>0)return"";const t=todayState();const how=t.test?(t.book?"오늘 공부는 다 했어요. 내일 공부하면 볼을 또 받을 수 있어요!":"영어 책방에서 2문제 이상 맞히면 볼 1개를 받아요!"):t.done.every(Boolean)?"테스트를 보면 볼을 최대 3개 받아요!":`활동 ${t.done.filter(x=>!x).length}개를 더 하면 볼 3개를 받아요!`;
 return`<div class="noball"><div style="flex:none">${ballSVG("ball",52)}</div><div class="grow"><b>볼이 없어요!</b><br><small>볼은 영어 공부를 해야 얻을 수 있어요. ${how}</small></div>${t.test&&t.book?"":`<button class="btn sm" data-a="gostudy">📚 공부하기</button>`}</div>`}
A.gostudy=()=>{const t=todayState();if(t.test&&!t.book)return A.book?A.book():go("home",{tab:"study"});go("home",{tab:"study"})};
A.ballinfo=()=>{const n=ballTotal();if(n>0)return toast(`볼이 ${n}개 있어요. 탐험에서 타몬을 잡아 봐요!`,1800);modal(`<div class="center">${noBallCard()}<button class="btn ghost wide" data-close style="margin-top:10px">닫기</button></div>`)};
const _exT=exploreTab;exploreTab=function(){const h=_exT();const nb=noBallCard();if(!nb)return h;const i=h.indexOf("</p>");return i>=0?h.slice(0,i+4)+nb+h.slice(i+4):nb+h};
const _bagT=bagTab;bagTab=function(){const h=_bagT();const nb=noBallCard();return nb?h.replace("<h2>가방</h2>","<h2>가방</h2>"+nb):h};

// ================= 시작 =================
const hot=window.claude&&window.claude.hot;
function boot(data){if(data&&data.nick&&store.accounts[data.nick]){ACC=store.accounts[data.nick];U=Object.assign(newData(),ACC.d||{});U.balls=Object.assign(newData().balls,U.balls);ensureCode();V={view:"home",tab:data.tab||"study",authMode:"login"}}render()}
hot&&hot.snapshot&&hot.snapshot(()=>({nick:ACC?ACC.nick:null,tab:V.tab}));
hot&&hot.ready?hot.ready(boot):boot(hot&&hot.data||{});
setTimeout(()=>{if(U)processInbox().catch(()=>{})},1500);
}
