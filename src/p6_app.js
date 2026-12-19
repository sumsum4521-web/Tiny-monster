{
// ================= 기본 도구 =================
const app=document.getElementById("app");
const $=s=>app.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wpick=list=>{let t=list.reduce((s,x)=>s+x[1],0),r=Math.random()*t;for(const x of list){if((r-=x[1])<0)return x[0]}return list[0][0]};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const hashPin=s=>{let h=5381;for(const c of "tm:"+s)h=(h*33+c.charCodeAt(0))>>>0;return h.toString(36)};
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?a:b};
function toast(msg,ms=1800){const t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)}
function confetti(){const c=document.createElement("div");c.className="confetti";const cols=["#ff6b81","#ffd23f","#6a55e8","#2bbf8a","#3d9bff"];for(let i=0;i<60;i++){const p=document.createElement("i");p.style.left=Math.random()*100+"%";p.style.background=pick(cols);p.style.animationDelay=Math.random()*.6+"s";p.style.animationDuration=1.4+Math.random()+"s";c.appendChild(p)}document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}
function modal(html,onClose){const bg=document.createElement("div");bg.className="modal-bg";bg.innerHTML=`<div class="modal">${html}</div>`;document.body.appendChild(bg);const close=()=>{bg.remove();onClose&&onClose()};bg.addEventListener("click",e=>{if(bg.dataset.lock)return;if(e.target===bg||e.target.closest("[data-close]"))close()});return{el:bg.firstChild,close}}

// ================= 소리 (듣기 · 말하기) =================
let TTS=null,DICT=null;
// Claude 기능은 페이지가 뜬 뒤 조금 있다가 준비돼요. 준비될 때까지 기다려요.
const claudeReady=new Promise(res=>{let n=0;const t=()=>{if(window.claude&&window.claude.use)return res(true);if(++n>80)return res(false);setTimeout(t,125)};t()});
const capUse=n=>claudeReady.then(ok=>ok?window.claude.use(n):null).catch(()=>null);
capUse("tts").then(t=>TTS=t).catch(()=>{});
capUse("dictation").then(d=>{DICT=d;if(d){d.onPartial(({text})=>listenCb.partial&&listenCb.partial(text));d.onFinal(({text})=>listenCb.final&&listenCb.final(text));d.onState(({state})=>{if(state==="idle"&&listenCb.end)listenCb.end()})}}).catch(()=>{});
let listenCb={};
function webSay(t){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.8;const v=s.getVoices().find(v=>/^en[-_]US/i.test(v.lang))||s.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;s.speak(u)}catch(e){}}
let ttsBad=false;
function say(t){if(U&&U.mute)return;if(TTS&&!ttsBad){TTS.speak(t,{language:"en",rate:.85}).catch(e=>{if(e&&(e.code==="not_granted"||e.code==="unavailable"))ttsBad=true;if(!e||e.code!=="viewer_stopped")webSay(t)});return}webSay(t)}
const canListen=()=>!!DICT||!!(window.SpeechRecognition||window.webkitSpeechRecognition);
function listen(cb){ // cb:{partial,final,end,fail}
 listenCb=cb;
 if(DICT){DICT.start().catch(e=>{listenCb={};cb.fail&&cb.fail(e&&e.code||"err")});setTimeout(()=>{if(listenCb===cb)DICT.stop().catch(()=>{})},5000);return}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!R){cb.fail&&cb.fail("none");return}
 try{const r=new R();r.lang="en-US";r.interimResults=true;r.maxAlternatives=5;
  r.onresult=e=>{for(const res of e.results)for(const alt of res){(res.isFinal?cb.final:cb.partial)&&(res.isFinal?cb.final:cb.partial)(alt.transcript)}};
  r.onerror=()=>cb.fail&&cb.fail("err");r.onend=()=>cb.end&&cb.end();r.start();setTimeout(()=>{try{r.stop()}catch(e){}},5000)}catch(e){cb.fail&&cb.fail("err")}}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){let c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const simil=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length,1);
function heardOK(text,w){const t=text.toLowerCase();const toks=t.split(/[^a-z0-9]+/).filter(Boolean);const goals=[w.en,...w.alt].map(x=>x.toLowerCase().replace(/[^a-z0-9]/g,""));
 if(toks.some(k=>goals.includes(k)))return true;const joined=toks.join("");if(goals.some(g=>simil(joined,g)>=.6||toks.some(k=>simil(k,g)>=.7)))return true;
 const h=text.replace(/[^가-힣]/g,"");if(h&&w.p&&(h.includes(w.p)||simil(h,w.p)>=.6))return true;return false}

// ================= 저장 =================
const LS="tinymon.v1";
let store={accounts:{},last:null};
try{const s=JSON.parse(localStorage.getItem(LS));if(s&&s.accounts)store=s}catch(e){}
let ACC=null,U=null;
const tLv=()=>1+Math.floor((U.txp||0)/100);
function ensureCode(){if(U.code)return;const used=new Set(Object.values(store.accounts).map(a=>a.d&&a.d.code));let c;do{c=String(100000+rnd(900000))}while(used.has(c));U.code=c}
function myCard(){const fav=U.mons.slice().sort((a,b)=>b.lv-a.lv)[0];return{code:U.code,nick:ACC.nick,lv:tLv(),av:U.avatar,dex:Object.keys(U.caught).length,n:U.mons.length,fav:fav?{sp:fav.sp,form:fav.form,lv:fav.lv}:null,updated:Date.now()}}
const pid=n=>"p"+[...new TextEncoder().encode(n)].map(b=>b.toString(16).padStart(2,"0")).join("");
let pubT=null;function publishMe(){if(!DB||!U||!ACC)return;clearTimeout(pubT);const c=myCard();pubT=setTimeout(()=>{DB.doc("players/"+pid(c.nick)).set(c).catch(()=>{})},1500)}// 지금 로그인한 계정, 그 계정의 게임 데이터
let DB=null,UID=null,dbTimer=null;
const docId=n=>"p_"+hashPin("id:"+n);
function save(){if(ACC){ACC.updated=Date.now();ACC.d=U;publishMe()}try{localStorage.setItem(LS,JSON.stringify(store))}catch(e){}
 if(DB&&UID&&ACC){clearTimeout(dbTimer);const a=JSON.parse(JSON.stringify(ACC));dbTimer=setTimeout(()=>{DB.doc("data/users/"+UID+"/"+docId(a.nick)).set(a).catch(()=>{})},1200)}}
let dbLoaded=false;
const DBREADY=(async()=>{try{const [db,user]=await Promise.all([capUse("db"),capUse("user")]);if(!db||!user)return;UID=await user.id();if(!UID)return;DB=db;
 const snap=await db.collection("data/users/"+UID).get();let changed=false;
 snap.docs.forEach(d=>{const v=d.data();if(!v||!v.nick)return;const loc=store.accounts[v.nick];if(!loc||(v.updated||0)>(loc.updated||0)){store.accounts[v.nick]=JSON.parse(JSON.stringify(v));changed=true}});
 if(changed){try{localStorage.setItem(LS,JSON.stringify(store))}catch(e){}}
 const onServer=new Set(snap.docs.map(d=>d.data()&&d.data().nick));for(const a of Object.values(store.accounts))if(a&&a.nick&&!onServer.has(a.nick))db.doc("data/users/"+UID+"/"+docId(a.nick)).set(JSON.parse(JSON.stringify(a))).catch(()=>{});
 }catch(e){}finally{dbLoaded=true;const ni=document.getElementById("nick");if(!ACC&&!(ni&&ni.value))render()}})();
// 앱을 닫거나 다른 창으로 갈 때 바로 저장
function flushSave(){if(DB&&UID&&ACC){clearTimeout(dbTimer);DB.doc("data/users/"+UID+"/"+docId(ACC.nick)).set(JSON.parse(JSON.stringify(ACC))).catch(()=>{})}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushSave()});
function newData(){return{lvl:0,lvlAt:0,lvHist:[],roomW:[],roomG:[],room:null,avatar:"0-0-0",code:"",friends:[],txp:0,balls:{ball:3,good:0,great:0,super:0,master:0,rainbow:0,galaxy:0},stones:0,mons:[],seen:{},caught:{},lesson:1,today:null,streak:0,wins:0,losses:0,nextId:1,mute:false}}
function todayState(){if(!U.today||U.today.date!==todayStr()){U.today={date:todayStr(),day:U.lesson,done:[0,0,0,0,0],test:null,got3:0};planDay(U.today)}return U.today}
// 오늘 배울 것: 내 레벨에 맞는 단어 묶음이나 문법
function planDay(t){const lv=U.lvl||1;U.wp=U.wp||{};U.gp=U.gp||{};t.lv=lv;delete t.gi;delete t.wi;if(t.day%3===0)t.gi=GRAMMAR.indexOf(gramSeq(lv)[(U.gp[lv]||0)%GRAMMAR.length]);else t.wi=(U.wp[lv]||0)%wordSeq(lv).length}
function advancePlan(t){U.wp=U.wp||{};U.gp=U.gp||{};const lv=t.lv||1;if(t.gi!=null)U.gp[lv]=(U.gp[lv]||0)+1;else if(t.wi!=null)U.wp[lv]=(U.wp[lv]||0)+1}
let todayDay=()=>{const t=todayState();if(t.wi!=null)return wordSeq(t.lv)[t.wi];const d=t.day;return DAYS[(Math.max(1,d-Math.floor(d/3))-1)%DAYS.length]};

// ================= 화면 상태 =================
let V={view:"login",tab:"study",authMode:"login"};
const go=(view,extra={})=>{stopAll();V={...V,...extra,view};render();window.scrollTo(0,0)};
let cleanup=[];function stopAll(){cleanup.forEach(f=>{try{f()}catch(e){}});cleanup=[];try{speechSynthesis.cancel()}catch(e){}}

// ================= 아이콘 =================
const IC={
 study:`<svg viewBox="0 0 40 40"><path d="M6 9q7-3 14 1v23q-7-4-14-1Z" fill="#8f7cff"/><path d="M34 9q-7-3-14 1v23q7-4 14-1Z" fill="#6a55e8"/><path d="M10 15h6M10 20h6M24 15h6M24 20h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
 explore:`<svg viewBox="0 0 40 40"><path d="M5 10l10-4 10 4 10-4v24l-10 4-10-4-10 4Z" fill="#7be0b0"/><path d="M15 6v24M25 10v24" stroke="#2fb37a" stroke-width="2"/><path d="M28 14c-4 0-5 3-5 5 0 3 5 8 5 8s5-5 5-8c0-2-1-5-5-5Z" fill="#ff6b81"/><circle cx="28" cy="19" r="2" fill="#fff"/></svg>`,
 mons:`<svg viewBox="0 0 40 40"><path d="${fuzz(20,22,13,14,2.5)}" fill="#c6b2ff"/><circle cx="15" cy="21" r="2.6" fill="#2a1f3d"/><circle cx="25" cy="21" r="2.6" fill="#2a1f3d"/><path d="M17 27q3 2.5 6 0" stroke="#2a1f3d" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`,
 bag:`<svg viewBox="0 0 40 40"><path d="M14 12a6 6 0 0 1 12 0" stroke="#b07a46" stroke-width="3" fill="none"/><rect x="7" y="12" width="26" height="22" rx="7" fill="#ffb02e"/><rect x="7" y="18" width="26" height="5" fill="#ff8a3d"/><rect x="17" y="19" width="6" height="7" rx="2" fill="#fff"/></svg>`,
 battle:`<svg viewBox="0 0 40 40"><path d="M8 8l16 16M32 8 16 24" stroke="#ff6b81" stroke-width="4" stroke-linecap="round"/><path d="M10 26l6 6M30 26l-6 6" stroke="#6a55e8" stroke-width="4" stroke-linecap="round"/><path d="${star5(20,14,5,2.2)}" fill="#ffd23f"/></svg>`
};
const LOGO=(big)=>`<div class="logo${big?" big":""}"><b>TINY MONSTER</b><span>타이니 몬스터</span></div>`;

// ================= 렌더 =================
function render(){
 if(!U){app.innerHTML=loginView();bindLogin();return}
 const v=V.view;let h="";
 if(v==="home"){h=topBar()+`<div class="screen">${({study:studyTab,explore:exploreTab,mons:monsTab,bag:bagTab,battle:battleTab})[V.tab]()}</div>`+tabBar()}
 else h=(SCREENS[v]||(()=>""))();
 app.innerHTML=h;const fn=v==="home"?AFTER["tab_"+V.tab]:AFTER[v];fn&&fn();
}
const SCREENS={},AFTER={};
function topBar(){return`<div class="top"><button class="avbtn" data-a="trainer" aria-label="내 트레이너">${monSVG("player",U.avatar)}<span>Lv.${tLv()}</span></button>${LOGO()}<div class="coins"><button class="coin" data-a="ballinfo" aria-label="내 볼">${ballSVG("ball",30)}${U.balls.ball}</button><span class="coin">${stoneSVG(30)}${U.stones}</span></div><button class="iconbtn" data-a="settings" aria-label="설정">⚙️</button></div>`}
function tabBar(){const T=[["study","공부"],["explore","탐험"],["mons","타몬"],["bag","가방"],["battle","배틀"]];return`<nav class="tabs">${T.map(([k,n])=>`<button data-a="tab" data-t="${k}" class="${V.tab===k?"on":""}"><span class="ti">${IC[k]}</span>${n}</button>`).join("")}</nav>`}

// ================= 로그인 · 회원가입 =================
function loginView(){const names=Object.keys(store.accounts);const m=V.authMode;
 return`<div class="login">
 <div class="hero"><div class="bob" style="animation-delay:.3s">${monSVG("teddy",0)}</div><div class="bob">${monSVG("riple",0)}</div><div class="bob" style="animation-delay:.6s">${monSVG("water")}</div></div>
 <div class="center" style="display:flex;justify-content:center">${LOGO(1)}</div>
 <div class="card" style="display:grid;gap:14px">
 ${lsOK?"":`<p class="err" style="margin:0">⚠️ 이 브라우저는 기록을 저장하지 못하고 있어요. 개인정보 보호(비공개) 모드를 끄면 저장돼요.</p>`}<div class="seg"><button data-a="authmode" data-m="login" class="${m==="login"?"on":""}">로그인</button><button data-a="authmode" data-m="join" class="${m==="join"?"on":""}">회원가입</button></div>
 ${m==="login"&&names.length?`<div><div class="muted small" style="margin-bottom:6px">이 기기의 친구들</div><div class="chips">${names.map(n=>`<button class="chip" data-a="pickname" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div></div>`:""}
 <form id="authf" style="display:grid;gap:12px">
 <label class="field"><span>아이디</span><input id="nick" maxlength="10" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="예: 로로카" value="${esc(V.nickFill||"")}"></label>
 <label class="field"><span>비밀번호 (숫자 4개)</span><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●"></label>
 ${m==="join"?`<label class="field"><span>비밀번호 한 번 더</span><input id="pin2" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="● ● ● ●"></label>`:""}
 <div class="err" id="err"></div>
 <button class="btn wide ${m==="join"?"sun":""}" type="submit">${m==="join"?"가입하고 시작하기":"들어가기"}</button></form>
 ${!dbLoaded&&window.claude?`<p class="muted small center" style="margin:0">☁️ 저장된 기록을 불러오는 중…</p>`:""}<button type="button" class="btn ghost sm" data-a="restore" style="justify-self:center">💾 백업 코드로 기록 되살리기</button><p class="muted small center" style="margin:0">진짜 이름 말고 <b>별명 같은 아이디</b>를 써 주세요. 친구가 이 아이디로 나를 찾아요. 기록은 이 기기${DB?"와 보호자의 Claude 계정":""}에만 저장돼요.</p>
 </div></div>`}
function bindLogin(){const f=$("#authf");if(!f)return;f.addEventListener("submit",async e=>{e.preventDefault();const nick=$("#nick").value.normalize("NFC").trim(),pin=$("#pin").value.trim(),err=$("#err");
 if(nick.length<2)return err.textContent="아이디는 2글자 이상이에요.";if(/[^0-9A-Za-z가-힣_]/.test(nick))return err.textContent="아이디는 한글, 영어, 숫자만 쓸 수 있어요.";if(!/^\d{4}$/.test(pin))return err.textContent="비밀번호는 숫자 4개예요.";
 if(V.authMode==="join"){if(!dbLoaded&&window.claude){err.textContent="저장된 기록을 확인하는 중…";await Promise.race([DBREADY,sleep(8000)]);err.textContent=""}if(findNick(nick))return err.textContent="이미 있는 아이디예요. 다른 아이디를 골라요!";if(DB){try{const s=await DB.doc("players/"+pid(nick)).get();if(s.exists)return err.textContent="이미 있는 아이디예요. 다른 아이디를 골라요!"}catch(x){}}if(pin!==$("#pin2").value.trim())return err.textContent="비밀번호가 서로 달라요.";
  store.accounts[nick]={nick,pin:hashPin(pin),updated:Date.now(),d:newData()};}
 else{if(!findNick(nick)&&!dbLoaded&&window.claude){err.textContent="저장된 기록을 불러오는 중…";await Promise.race([DBREADY,sleep(8000)])}const fk=findNick(nick),a=fk&&store.accounts[fk];if(!a)return err.textContent=Object.keys(store.accounts).length?"없는 아이디예요. 위에 있는 「이 기기의 친구들」에서 내 아이디를 눌러 봐요.":(lsOK?"없는 아이디예요. 회원가입을 해 볼까요?":"이 브라우저는 기록을 저장하지 못하고 있어요. 개인정보 보호(비공개) 모드를 끄고 다시 해 주세요.");if(a.pin!==hashPin(pin))return err.textContent="비밀번호가 달라요. 다시 해 봐요!"}
 ACC=store.accounts[findNick(nick)||nick];U=Object.assign(newData(),ACC.d||{});U.balls=Object.assign(newData().balls,U.balls);ensureCode();store.last=nick;save();
 const isNew=V.authMode==="join";V={view:"home",tab:"study",authMode:"login"};render();setTimeout(()=>processInbox().catch(()=>{}),800);if(isNew)setTimeout(()=>{confetti();modal(`<div class="center"><div style="width:150px;margin:0 auto">${monSVG("riple",0)}</div><h2>환영해요, ${esc(nick)}!</h2><p>첫 선물로 볼 3개를 줄게요.<br>먼저 레벨 테스트를 보고, 오늘의 영어 공부를 시작해요!</p><div class="row" style="justify-content:center">${ballSVG("ball",56)}${ballSVG("ball",56)}${ballSVG("ball",56)}</div><button class="btn wide" data-close style="margin-top:14px">좋아요!</button></div>`)},300)})}

// ================= 공부 탭 =================
const ACTS=[["외우기","🔊","스크롤하며 듣고 외워요","#ffe1ea"],["말하기","🎤","듣고 따라 말해요","#ffeec2"],["쓰기","✏️","보고 따라 써요","#d9f6ff"],["매치","🧩","짝을 찾아요","#e2fbe0"],["실전","💬","타몬과 대화해요","#efe6ff"]];
function studyTab(){const t=todayState(),d=todayDay(),done=t.done.filter(Boolean).length;
 const finished=!!t.test;
 return`<div class="today"><div class="mascot bob">${monSVG("riple",(t.day-1)%5)}</div><div class="small" style="opacity:.85">${t.day}일째 · ${esc(d.name)}</div><h2>${finished?"오늘 공부 끝! 🎉":done===5?"이제 테스트!":"오늘의 단어 6개"}</h2>
 <div class="wordrow">${d.w.map(w=>`<span>${w.en}</span>`).join("")}</div><div class="prog">${t.done.map(x=>`<i class="${x?"on":""}"></i>`).join("")}<i class="${t.test?"on":""}" style="flex:.5;background:${t.test?"#ff6b81":""}"></i></div></div>
 ${finished?`<div class="card center" style="margin-top:14px"><h3>테스트 최고 점수 ${t.test.best??t.test.score}/6개</h3>${(t.test.tries||1)<MAXTRY&&(t.test.best??t.test.score)<6?`<button class="btn sun sm" data-a="test" style="margin-top:8px">🔁 테스트 다시 보기 (${MAXTRY-(t.test.tries||1)}번 남았어요)</button>`:""}<p class="muted" style="margin:6px 0 0">내일 새로운 단어 6개가 기다려요. 이제 눈도 쉬고, 기지개도 쭉 켜요! 🙆</p><button class="btn ghost sm" data-a="act" data-i="0" style="margin-top:10px">🔊 오늘 단어 다시 보기</button></div>`:""}
 <div class="acts">${ACTS.map((a,i)=>{const lock=i>0&&!t.done[i-1]||finished;const dn=t.done[i];return`<button class="act ${dn?"done":""} ${lock&&!dn?"lock":""}" data-a="act" data-i="${i}" ${lock&&!(finished&&i===0)?"disabled":""}><span class="n" style="background:${a[3]}">${a[1]}</span><span><b>활동 ${i+1} · ${a[0]}</b><small>${a[2]}</small></span><span class="st">${dn?"✔ 완료":lock?"🔒":"시작 ›"}</span></button>`}).join("")}
 <button class="act ${finished?"done":""} ${t.done.every(Boolean)&&!finished?"":"lock"}" data-a="test" ${t.done.every(Boolean)&&!finished?"":"disabled"}><span class="n" style="background:#ffd6de">📝</span><span><b>테스트</b><small>뜻 쓰기 3개 · 스펠링 쓰기 3개</small></span><span class="st">${finished?"✔ 완료":t.done.every(Boolean)?"시작 ›":"🔒"}</span></button></div>
 <p class="muted small center" style="margin-top:16px">활동을 모두 끝내면 볼 3개! 테스트 점수에 따라 볼을 더 받아요.</p>`}
function actHead(title,frac){return`<div class="acthead"><button class="iconbtn" data-a="home" aria-label="그만하기">✕</button><div class="bar"><i style="width:${Math.round(frac*100)}%"></i></div><span>${title}</span></div>`}
function finishAct(i){const t=todayState();const first=!t.done[i];t.done[i]=1;if(first)U.txp+=5;let gift=false;if(t.done.every(Boolean)&&!t.got3){t.got3=1;U.balls.ball+=3;gift=true}save();
 confetti();modal(`<div class="center"><div style="width:140px;margin:0 auto" class="bob">${monSVG(pick(["teddy","riple","water","kora"]),0)}</div><h2>활동 ${i+1} 완료!</h2>${gift?`<p>활동 5개를 모두 끝냈어요!<br>선물로 <b>볼 3개</b>를 받았어요.</p><div class="row" style="justify-content:center">${ballSVG("ball",56)}${ballSVG("ball",56)}${ballSVG("ball",56)}</div><p class="muted">이제 테스트를 볼 수 있어요.</p>`:first?`<p>참 잘했어요! 볼 3개까지 활동 <b>${t.done.filter(x=>!x).length}개</b> 남았어요.</p><div class="row" style="justify-content:center;gap:4px">${t.done.map(x=>`<span style="opacity:${x?1:.25}">⭐</span>`).join("")}</div>`:`<p>복습 완료!</p>`}<button class="btn wide" data-close style="margin-top:12px">확인</button></div>`,()=>go("home",{tab:"study"}))}

// ---- 활동 1 : 외우기 ----
SCREENS.act0=()=>{const d=todayDay();return actHead("외우기",0)+`<div class="snap" id="snap">${d.w.map((w,i)=>`<section class="snapcard" data-i="${i}"><div class="card"><div class="muted">${i+1} / 6</div><div class="pic">${wordPic(w)}</div><div class="big en">${w.en}</div><div class="kor">${esc(w.ko)}</div>${w.s?`<div class="exs en">${esc(fillS(w))}</div>`:""}<button class="spk" data-a="say" data-w="${esc(w.s?fillS(w):w.en)}" aria-label="다시 듣기">🔊</button>${i<5?`<div class="hint">↓ 아래로 넘기면 다음 단어</div>`:`<button class="btn ok" data-a="done0" style="margin-top:8px">다 외웠어요 ✔</button>`}</div></section>`).join("")}</div>`};
AFTER.act0=()=>{const snap=$("#snap"),bar=$(".bar i"),seen=new Set();const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;seen.add(i);bar.style.width=Math.round(seen.size/6*100)+"%";setTimeout(()=>say(todayDay().w[i].en),250)}}),{root:snap,threshold:.6});snap.querySelectorAll(".snapcard").forEach(c=>io.observe(c));cleanup.push(()=>io.disconnect())};

// ---- 활동 2 : 말하기 ----
let S2=null;
SCREENS.act1=()=>{const d=todayDay(),i=S2.i,w=d.w[i];const mic=canListen();
 return actHead("말하기",i/6)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:10px;justify-items:center">
 <div class="muted">${i+1} / 6 · 먼저 듣고, 마이크를 눌러 말해요</div><div class="pic">${wordPic(w)}</div><div class="big en">${w.en}</div><div class="kor">${esc(w.ko)}</div>
 <div class="row" style="justify-content:center;gap:22px;margin-top:6px"><button class="spk" data-a="say2" aria-label="듣기">🔊</button>
 ${mic?`<button class="mic" id="mic" data-a="mic" ${S2.heard?"":"disabled style='opacity:.4'"} aria-label="말하기">🎤</button>`:""}</div>
 <div class="heard" id="heard">${S2.heard?(mic?"마이크를 누르고 크게 말해 봐요!":""):"🔊 먼저 소리를 들어 봐요"}</div>
 ${S2.heard&&(!mic||S2.manual||S2.fails>=2)?`<p class="muted small" style="margin:0">${!mic||S2.manual?"여기서는 마이크가 잘 안 돼요. 소리 내어 따라 말한 뒤, 보호자가 확인해 주세요.":"기계가 잘 못 알아들을 때도 있어요. 크게 잘 말했다면 보호자가 확인해 주세요."}</p><div class="row" style="justify-content:center"><button class="btn ok" data-a="ok2">잘 말했어요 👍</button></div>`:""}
 </div></div>`};
AFTER.act1=()=>{if(!S2.heard)setTimeout(()=>{say(todayDay().w[S2.i].en);S2.heard=1;setTimeout(()=>{if(V.view==="act1")render()},900)},300)};
function next2(){S2.i++;S2.heard=0;S2.fails=0;if(S2.i>=6)return finishAct(1);render()}

// ---- 활동 3 : 쓰기 ----
let S3=null;
SCREENS.act2=()=>{const w=todayDay().w[S3.i];return actHead("쓰기",S3.i/6)+`<div class="screen" style="padding-bottom:30px"><div class="card" style="display:grid;gap:12px">
 <div class="row"><div class="pic sm">${wordPic(w)}</div><div class="grow"><div class="en" style="font:700 40px Fredoka">${w.en}</div><div class="kor" style="font-size:22px">${esc(w.ko)}</div></div><button class="spk" data-a="say" data-w="${w.en}">🔊</button></div>
 <div class="muted small">흐린 글씨를 손가락으로 따라 써 봐요 (${S3.i+1} / 6) · 대충 따라 써도 괜찮아요!</div>
 <div class="trace" id="trace"><div class="lines"></div><canvas id="guide"></canvas><canvas id="ink"></canvas></div>
 <div class="row"><button class="btn ghost" data-a="clear3">🧽 지우기</button><button class="btn ok grow" id="done3" data-a="next3" disabled>다 썼어요 ✔</button></div></div></div>`};
AFTER.act2=()=>{const w=todayDay().w[S3.i],box=$("#trace"),g=$("#guide"),k=$("#ink");const dpr=window.devicePixelRatio||1;
 const size=()=>{const r=box.getBoundingClientRect();[g,k].forEach(c=>{c.width=r.width*dpr;c.height=r.height*dpr});const x=g.getContext("2d");x.scale(dpr,dpr);let fs=r.height*.68;x.font=`600 ${fs}px Fredoka, sans-serif`;while(x.measureText(w.en).width>r.width*.9&&fs>20){fs-=4;x.font=`600 ${fs}px Fredoka, sans-serif`}x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle="rgba(150,130,240,.28)";x.fillText(w.en,r.width/2,r.height*.72);x.setLineDash([5,5]);x.lineWidth=2;x.strokeStyle="rgba(106,85,232,.55)";x.strokeText(w.en,r.width/2,r.height*.72)};
 document.fonts&&document.fonts.ready.then(size);size();
 const c=k.getContext("2d");let down=false,last=null,ink=0;
 const pos=e=>{const r=k.getBoundingClientRect();return[(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr]};
 k.addEventListener("pointerdown",e=>{down=true;last=pos(e);k.setPointerCapture(e.pointerId)});
 k.addEventListener("pointermove",e=>{if(!down)return;const p=pos(e);c.lineCap="round";c.lineJoin="round";c.lineWidth=9*dpr;c.strokeStyle="#ff6b81";c.beginPath();c.moveTo(...last);c.lineTo(...p);c.stroke();ink+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;if(ink>w.en.length*28*dpr)$("#done3").disabled=false});
 const up=()=>down=false;k.addEventListener("pointerup",up);k.addEventListener("pointercancel",up);
 S3.clear=()=>{c.clearRect(0,0,k.width,k.height);ink=0;$("#done3").disabled=true};
 setTimeout(()=>say(w.en),300)};

// ---- 활동 4 : 매치 ----
let S4=null;
SCREENS.act3=()=>{const d=todayDay().w;return actHead("매치",S4.ok.size/6)+`<div class="screen" style="padding-bottom:30px"><p class="center muted" style="margin-top:0">영어 단어와 뜻을 하나씩 눌러 짝을 맞춰요!</p><div class="match"><div class="col">${S4.L.map(i=>`<button class="mc en ${S4.ok.has(i)?"ok":""} ${S4.sel&&S4.sel[0]==="L"&&S4.sel[1]===i?"sel":""}" data-a="m4" data-s="L" data-i="${i}">${d[i].en}</button>`).join("")}</div><div class="col">${S4.R.map(i=>`<button class="mc ${S4.ok.has(i)?"ok":""} ${S4.sel&&S4.sel[0]==="R"&&S4.sel[1]===i?"sel":""}" data-a="m4" data-s="R" data-i="${i}"><span class="pic xs">${wordPic(d[i])}</span>${esc(d[i].ko)}</button>`).join("")}</div></div></div>`};

// ---- 활동 5 : 실전 대화 ----
const artc=w=>w.u?w.en:(/^[aeiou]/.test(w.en)?"an ":"a ")+w.en;
const stemKo=w=>w.ko.replace(/하다$/,"하기").replace(/다$/,"기").replace(/추기$/,"추기");
const cap=s=>s[0].toUpperCase()+s.slice(1);
function replyOf(w){const k=w.ko;switch(w.t){
 case"thing":return[`It is ${artc(w)}.`,`${k}${josa(k,"이야","야")}.`];
 case"food":return[`I want ${artc(w)}.`,`${k}${josa(k,"을","를")} 먹고 싶어.`];
 case"color":return[`It is ${w.en}.`,`${k}이야.`];
 case"fam":return[`This is my ${w.en}.`,`우리 ${k}${josa(k,"이야","야")}.`];
 case"body":return[`It is my ${w.en}.`,`내 ${k}${josa(k,"이야","야")}.`];
 case"count":return[`I see ${w.en}.`,`${k} 개가 보여.`.replace("하나 개","한 개").replace("둘 개","두 개").replace("셋 개","세 개").replace("넷 개","네 개")];
 case"act":return[`Yes, I can ${w.en}!`,`응, ${stemKo(w)} 할 수 있어!`];
 case"feel":return[`I am ${w.en}.`,`나는 ${k} 기분이야.`];
 case"weather":return[`It is ${w.en}.`,`${k} 날이야.`];
 case"ride":return[`By ${w.en}.`,`${k}${k==="트럭"?"으로":"로"} 가.`];
 case"go":return[w.en==="school"?"To school!":w.en==="house"?"To my house!":`To the ${w.en}!`,`${k}에!`]}}
function questionOf(w){const k=w.ko;switch(w.t){
 case"thing":return["What is this?","이건 뭐야?",1];case"food":return["What do you want?","뭐 먹고 싶어?",1];case"color":return["What color is it?","무슨 색이야?",1];
 case"fam":return["Who is this?","이 사람은 누구야?",1];case"body":return["What is this?","이건 뭐야?",1];case"count":return["How many?","몇 개야?",1];
 case"act":return[`Can you ${w.en}?`,`너 ${stemKo(w)} 할 수 있어?`,0];case"feel":return["How are you?","기분이 어때?",1];
 case"weather":return["How is the weather?","날씨가 어때?",1];case"ride":return["How do you go?","뭐 타고 가?",1];case"go":return["Where do you want to go?","어디 가고 싶어?",1]}}
function pickQ(w){const k=w.ko;switch(w.t){
 case"color":return[`Find ${w.en}!`,`${k}${josa(k,"을","를")} 찾아 봐!`];case"count":return[`Show me ${w.en}!`,`${k}${josa(k,"을","를")} 보여 줘!`];
 case"act":return[`Let's ${w.en}!`,`같이 ${stemKo(w)} 하자! 어떤 그림일까?`];case"feel":return[`Who is ${w.en}?`,`누가 ${k} 얼굴이야?`];
 case"weather":return[`Which one is ${w.en}?`,`${k} 날씨는 어느 그림이야?`];case"fam":return[`Where is ${w.en==="friend"?"my":"my"} ${w.en}?`,`우리 ${k}${josa(k,"은","는")} 어디 있어?`];
 default:return[`Find the ${w.en}!`,`${k}${josa(k,"을","를")} 찾아 봐!`]}}
function visual(w){return`<span class="pic md">${wordPic(w)}</span>`}
const fillS=w=>{const r=w.s.replace("___",w.en);return r[0].toUpperCase()+r.slice(1)};
function buildTalkAdv(){const d=todayDay().w,ws=shuffle(d).slice(0,4),kinds=shuffle(["fill","fill","mean",Math.random()<.5?"listen":"mean"]);
 const turns=ws.map((w,i)=>{const others=shuffle(d.filter(x=>x!==w)).slice(0,2),k=kinds[i];
  if(k==="fill")return{kind:"fill",w,q:w.s.replace("___","_____"),qk:"빈칸에 알맞은 단어를 골라 봐!",ans:shuffle([w,...others])};
  if(k==="mean")return{kind:"mean",w,q:`Do you know the word "${w.en}"?`,qk:`'${w.en}'은(는) 무슨 뜻일까?`,ans:shuffle([w,...others])};
  return{kind:"listen",w,q:"Listen! Which word is it?",qk:"잘 듣고, 어떤 단어인지 골라 봐!",ans:shuffle([w,...others])}});
 const friends=U.mons.length?U.mons:[{sp:"riple",form:0}];return{turns,i:0,log:[],friend:pick(friends)}}
function buildTalk(){if(todayDay().t==="adv")return buildTalkAdv();const d=todayDay().w,ws=shuffle(d).slice(0,4),turns=[];const kinds=shuffle(["reply","reply","pick",Math.random()<.5?"listen":"reply"]);
 ws.forEach((w,i)=>{const others=shuffle(d.filter(x=>x!==w));const kind=kinds[i];
  if(kind==="reply"){const q=questionOf(w),r=replyOf(w);turns.push({kind,w,q:q[0],qk:q[1],show:q[2],ans:shuffle([{e:r[0],k:r[1],ok:1},...others.slice(0,2).map(o=>{const rr=replyOf(o);return{e:rr[0],k:rr[1]}})])})}
  else if(kind==="pick"){const q=pickQ(w);turns.push({kind,w,q:q[0],qk:q[1],ans:shuffle([w,...others.slice(0,2)])})}
  else turns.push({kind,w,q:"Listen! Which word is it?",qk:"잘 듣고, 어떤 단어인지 골라 봐!",ans:shuffle([w,...others.slice(0,2)])})});
 const friends=U.mons.length?U.mons:[{sp:"riple",form:0}];const f=pick(friends);
 return{turns,i:0,log:[],friend:f,greet:pick([["Hi! Let's talk!","안녕! 우리 이야기하자!"],["Hello, friend!","안녕, 친구야!"],["Hi! Nice to meet you!","안녕! 만나서 반가워!"]])}}
SCREENS.act4=()=>{const T=S5,f=T.friend,av=`<div class="av">${monSVG(f.sp,f.form)}</div>`;const cur=T.turns[T.i];
 const bub=(m)=>m.me?`<div class="msg me"><div class="bub"><div class="e">${esc(m.e)}</div><div class="k">${esc(m.k)}</div></div></div>`:`<div class="msg">${av}<div class="bub"><div class="e">${esc(m.e)} <button data-a="say" data-w="${esc(m.e)}" aria-label="듣기" style="font-size:18px">🔊</button></div><div class="k">${esc(m.k)}</div>${m.vis?`<div style="font-size:64px;line-height:1.2;display:flex;justify-content:center;padding:6px 0">${m.vis}</div>`:""}</div></div>`;
 let opts="";if(cur){if(cur.kind==="reply")opts=`<div class="opts">${cur.ans.map((a,j)=>`<button class="opt" data-a="t5" data-j="${j}"><div class="e">${esc(a.e)}</div><div class="k">${esc(a.k)}</div></button>`).join("")}</div>`;
  else opts=`<div class="picks">${cur.ans.map((a,j)=>`<button class="pk" data-a="t5" data-j="${j}" aria-label="${cur.kind==="listen"?a.en:esc(a.ko)}">${cur.kind==="listen"||cur.kind==="fill"?`<span class="en" style="font:600 20px Fredoka">${a.en}</span>`:cur.kind==="mean"?`<span style="font-size:20px">${esc(a.ko)}</span>`:visual(a)}</button>`).join("")}</div>`}
 else opts=`<button class="btn ok wide" data-a="done5" style="margin-top:10px">대화 끝! ✔</button>`;
 return actHead("실전",T.i/T.turns.length)+`<div class="screen" style="padding-bottom:40px"><div class="chat">${T.log.map(bub).join("")}</div>${opts}<div id="endc"></div></div>`};
AFTER.act4=()=>{const last=S5.log[S5.log.length-1];if(last&&!last.me&&!last.said){last.said=1;say(last.e.replace(/_+/g,"..."))}const el=$("#endc");el&&el.scrollIntoView({block:"end",behavior:"smooth"})};
function pushTurn(){const t=S5.turns[S5.i];if(!t){S5.log.push({e:pick(["Great job! Bye-bye!","You did it! See you!","Wow, good talking! Bye!"]),k:"정말 잘했어! 또 만나!"});return}
 S5.log.push({e:t.q,k:t.qk,vis:t.kind==="reply"&&t.show?visual(t.w):t.kind==="listen"?"👂":""});if(t.kind==="listen")setTimeout(()=>say(t.w.en),1400)}

// ---- 테스트 ----
let ST=null;
const reward=n=>n<=1?0:n<=3?1:n<=5?2:3;
const MAXTRY=3;// 처음 1번 + 다시 보기 2번
function buildTest(){const t=todayState(),prev=(t.test&&t.test.splits)||[];let d,key,k=0;
 do{d=shuffle(todayDay().w);key=d.slice(0,3).map(w=>w.en).sort().join(",");k++}while(prev.includes(key)&&k<200);
 const qs=d.map((w,i)=>({w,mode:i<3?"ko":"en"}));
 const all=ALL_WORDS;return{qs:shuffle(qs).map(q=>{if(q.mode==="ko"){const ans=[...q.w.ko.replace(/\s/g,"")];const pool=shuffle([...new Set(all.flatMap(x=>[...x.ko.replace(/\s/g,"")]))].filter(c=>!ans.includes(c))).slice(0,Math.max(3,6-ans.length));return{...q,ans,tiles:shuffle([...ans,...pool]),got:[]}}
  const ans=[...q.w.en];const pool=shuffle("abcdefghijklmnopqrstuvwxyz".split("").filter(c=>!ans.includes(c))).slice(0,3);return{...q,ans,tiles:shuffle([...ans,...pool]),got:[]}}),i:0,score:0,results:[],key}}
SCREENS.test=()=>{const T=ST;if(T.i>=6)return testResult();const q=T.qs[T.i],full=q.got.length===q.ans.length;
 return actHead("테스트",T.i/6)+`<div class="screen" style="padding-bottom:30px"><div class="card center" style="display:grid;gap:12px;justify-items:center">
 <div class="pill">${T.i+1} / 6 · ${q.mode==="ko"?"뜻 쓰기":"스펠링 쓰기"}</div>
 ${q.mode==="ko"?`<div class="big en">${q.w.en}</div><button class="spk" data-a="say" data-w="${q.w.en}">🔊</button><div class="muted">이 단어의 뜻을 글자 카드로 만들어요</div>`:`<div class="pic">${wordPic(q.w)}</div><div class="kor">${esc(q.w.ko)}</div><button class="spk" data-a="say" data-w="${q.w.en}">🔊</button><div class="muted">영어 스펠링을 글자 카드로 만들어요</div>`}
 <div class="slots">${q.ans.map((_,j)=>`<div class="slot ${q.got[j]!=null?"f":""}">${q.got[j]!=null?esc(q.tiles[q.got[j]]):""}</div>`).join("")}</div>
 <div class="tiles">${q.tiles.map((c,j)=>`<button class="tile ${q.got.includes(j)?"used":""}" data-a="tt" data-j="${j}" style="${q.mode==="ko"?"font-family:Jua;font-size:26px":""}">${esc(c)}</button>`).join("")}</div>
 <div class="row" style="justify-content:center"><button class="btn ghost" data-a="tback" ${q.got.length?"":"disabled"}>⌫ 지우기</button><button class="btn" data-a="tok" ${full?"":"disabled"}>확인</button></div></div></div>`};
function testResult(){const T=ST,n=T.score,got=T.gain||0,t=todayState(),left=MAXTRY-t.test.tries;
 return`<div class="screen"><div class="card center" style="display:grid;gap:10px;justify-items:center"><div style="width:150px" class="bob">${monSVG(n>=4?"riple":"teddy",n===6?4:0)}</div><h2>${n}개 맞았어요!</h2>
 <p style="margin:0">${got?`볼 <b>${got}개</b>를 받았어요!`:t.test.tries>1&&reward(t.test.best)>0?`가장 잘한 점수(${t.test.best}개)의 볼은 이미 받았어요.`:"이번엔 볼을 못 받았어요."}</p><div class="row" style="justify-content:center">${Array.from({length:got},()=>ballSVG("ball",56)).join("")}</div>
 <div style="display:grid;gap:8px;width:100%;text-align:left">${T.results.map(r=>`<div class="res"><span style="font-size:26px">${r.ok?"⭕":"❌"}</span><span class="grow"><b class="en">${r.w.en}</b> = ${esc(r.w.ko)}<br><small class="muted">${r.mode==="ko"?"뜻":"스펠링"} · 내 답: ${esc(r.mine)}</small></span></div>`).join("")}</div>
 <p class="muted small">틀린 단어는 소리 내어 한 번 더 읽어 봐요.</p>${left>0&&n<6?`<button class="btn sun wide" data-a="test">🔁 테스트 다시 보기 (${left}번 남았어요)</button><small class="muted">다시 볼 때는 뜻 쓰기와 스펠링 쓰기 단어가 바뀌어요. 가장 잘한 점수로 볼을 받아요.</small>`:""}<button class="btn ${left>0&&n<6?"ghost":""} wide" data-a="home">확인</button></div></div>`}

// ================= 아이디 찾기 =================
const normId=s=>String(s||"").normalize("NFC").replace(/\s+/g,"").toLowerCase();
function findNick(n){if(store.accounts[n])return n;const k=normId(n);return Object.keys(store.accounts).find(x=>normId(x)===k)||null}
let lsOK=true;try{localStorage.setItem("tinymon.t","1");localStorage.removeItem("tinymon.t")}catch(e){lsOK=false}
// ================= 기록 백업 =================
const backupCode=()=>"TM1:"+btoa(unescape(encodeURIComponent(JSON.stringify(ACC))));
function restoreFrom(code){try{const s=code.trim().replace(/^TM1:/,"");const acc=JSON.parse(decodeURIComponent(escape(atob(s))));if(!acc||!acc.nick||!acc.pin||!acc.d)return null;const cur=store.accounts[acc.nick];if(!cur||(acc.updated||0)>=(cur.updated||0))store.accounts[acc.nick]=acc;try{localStorage.setItem(LS,JSON.stringify(store))}catch(e){}if(DB&&UID)DB.doc("data/users/"+UID+"/"+docId(acc.nick)).set(acc).catch(()=>{});return acc.nick}catch(e){return null}}
// ================= 버튼 동작 =================
const A={
 restore:()=>{const md=modal(`<h2>백업 코드로 되살리기</h2><p class="muted">설정에서 복사해 둔 백업 코드(TM1:로 시작)를 붙여 넣어요.</p><textarea id="bk" class="fin" style="height:120px;padding:10px;font:14px monospace"></textarea><div class="err" id="bkerr"></div><button class="btn wide" id="bkgo">되살리기</button>`);
  md.el.querySelector("#bkgo").onclick=()=>{const n=restoreFrom(md.el.querySelector("#bk").value);if(!n)return md.el.querySelector("#bkerr").textContent="백업 코드가 맞지 않아요. 다시 확인해 주세요.";md.close();V.nickFill=n;render();toast(n+" 기록을 되살렸어요! 비밀번호로 들어가요.")}},
 tab:d=>{V.tab=d.t;go("home")},home:()=>go("home"),
 authmode:d=>{V.authMode=d.m;V.nickFill=$("#nick")?$("#nick").value:"";render()},
 pickname:d=>{V.nickFill=d.n;render();setTimeout(()=>$("#pin")&&$("#pin").focus(),50)},
 say:d=>say(d.w),
 act:d=>{const i=+d.i;if(i===0)go("act0");if(i===1){S2={i:0,heard:0,fails:0};go("act1")}if(i===2){S3={i:0};go("act2")}if(i===3){S4={L:shuffle([0,1,2,3,4,5]),R:shuffle([0,1,2,3,4,5]),ok:new Set(),sel:null};go("act3")}if(i===4){S5=buildTalk();pushTurn();go("act4")}},
 done0:()=>finishAct(0),
 say2:()=>{say(todayDay().w[S2.i].en);if(!S2.heard){S2.heard=1;render()}},
 ok2:()=>{say("Good job!");next2()},
 mic:(d,b)=>{const w=todayDay().w[S2.i],h=$("#heard");let done=false;b.classList.add("on");h.textContent="듣고 있어요… 말해 봐요!";
  const judge=(t,fin)=>{if(done)return;h.textContent="“"+t+"”";if(heardOK(t,w)){done=true;b.classList.remove("on");h.innerHTML="<b style='color:var(--ok)'>⭕ 참 잘했어요!</b>";try{DICT&&DICT.stop().catch(()=>{})}catch(e){}confettiSmall();setTimeout(next2,1100)}};
  listen({partial:t=>judge(t),final:t=>judge(t,1),end:()=>{b.classList.remove("on");if(!done){S2.fails++;h.textContent="음… 다시 한 번 크게 말해 볼까요?";if(S2.fails===2)render()}},fail:c=>{b.classList.remove("on");S2.manual=1;render()}})},
 clear3:()=>S3.clear&&S3.clear(),
 next3:()=>{S3.i++;if(S3.i>=6)return finishAct(2);render()},
 m4:(d,b)=>{const s=d.s,i=+d.i;if(!S4.sel||S4.sel[0]===s){S4.sel=[s,i];if(s==="L")say(todayDay().w[i].en);render();return}
  const other=S4.sel[1];if(other===i){S4.ok.add(i);S4.sel=null;say(todayDay().w[i].en);render();if(S4.ok.size===6)setTimeout(()=>finishAct(3),500)}
  else{b.classList.add("bad");const o=app.querySelector(`.mc.sel`);o&&o.classList.add("bad");setTimeout(()=>{S4.sel=null;render()},450)}},
 t5:(d,b)=>{const t=S5.turns[S5.i],a=t.ans[+d.j];const ok=t.kind==="reply"?a.ok:a===t.w;
  if(!ok){b.classList.add("bad");say(t.kind==="reply"?"Try again!":"Hmm, try again!");return}
  if(t.kind==="reply"){S5.log.push({me:1,e:a.e,k:a.k});say(a.e)}else{const e=t.kind==="fill"?fillS(t.w):t.w.en+"!";S5.log.push({me:1,e,k:t.w.ko});say(e)}
  S5.i++;render();setTimeout(()=>{pushTurn();if(V.view==="act4")render()},1300)},
 done5:()=>finishAct(4),
 test:()=>{ST=buildTest();go("test")},
 tt:d=>{const q=ST.qs[ST.i];if(q.got.length<q.ans.length){q.got.push(+d.j);if(q.mode==="en")say(q.tiles[+d.j]);render()}},
 tback:()=>{ST.qs[ST.i].got.pop();render()},
 tok:()=>{const q=ST.qs[ST.i],mine=q.got.map(j=>q.tiles[j]).join(""),ok=mine===q.ans.join("");if(ok)ST.score++;ST.results.push({w:q.w,ok,mine,mode:q.mode});
  toast(ok?"⭕ 정답!":"❌ 정답은 "+(q.mode==="ko"?q.w.ko:q.w.en),1300);ST.i++;
  if(ST.i>=6){const n=ST.score,t=todayState();U.txp+=10;const first=!t.test;if(first)t.test={score:n,best:0,tries:0,paid:0,splits:[]};const T2=Object.assign({best:t.test.score||0,tries:1,paid:reward(t.test.score||0),splits:[]},t.test);if(first){T2.tries=0;T2.paid=0;T2.best=0}t.test=T2;T2.tries++;T2.score=n;T2.splits.push(ST.key);T2.best=Math.max(T2.best,n);const gain=Math.max(0,reward(T2.best)-T2.paid);T2.paid+=gain;ST.gain=gain;U.balls.ball+=gain;if(first){U.lesson++;advancePlan(t)}save();if(gain)confetti()}
  setTimeout(render,ST.i>=6?600:900)},
};
let S5=null;
function confettiSmall(){confetti()}
app.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const f=A[b.dataset.a];if(f){e.preventDefault();f(b.dataset,b)}});
document.addEventListener("click",e=>{const b=e.target.closest(".modal [data-a]");if(!b)return;const f=A[b.dataset.a];if(f)f(b.dataset,b)});
