// ===== 새 장소: 우리 동네 + 지역 =====
[["town","우리 동네","kr",75,["#e6f6e0","#cdebc4"],"🏘️","어디에서나 만날 수 있는 동네 타몬들이 살아요."],
 ["seoul","서울","kr",70,["#e8eeff","#d2dcff"],"🗼","높은 빌딩과 한강, 궁궐이 있는 서울의 타몬들."],
 ["busan","부산","kr",70,["#e0f4ff","#c4e6ff"],"⚓","바다와 항구의 도시 부산의 타몬들."],
 ["jeju","제주","kr",70,["#e8fbe8","#ffe9b8"],"🍊","귤과 돌하르방의 섬, 제주의 타몬들."],
 ["gangwon","강원","kr",70,["#e6f6ff","#d6ecf6"],"🏔️","높은 산과 동해 바다가 있는 강원의 타몬들."],
 ["gyeongju","경주","kr",68,["#fff4dc","#ffe3b0"],"👑","천 년 신라의 도시 경주의 타몬들."],
 ["jeonju","전주","kr",70,["#fff0e6","#ffd9c2"],"🏯","한옥마을과 맛있는 음식의 도시 전주의 타몬들."],
 ["incheon","인천","kr",70,["#e6f0ff","#cfe0ff"],"✈️","공항과 바닷가 갯벌의 도시 인천의 타몬들."],
 ["gwangju","광주","kr",70,["#f0ffe6","#d8f4c4"],"🎨","빛과 예술의 도시 광주의 타몬들."],
 ["daejeon","대전","kr",70,["#eef0ff","#dcdcff"],"🔭","과학의 도시 대전의 타몬들."],
 ["daegu","대구","kr",70,["#ffecec","#ffd6d0"],"🍎","사과와 더위로 유명한 대구의 타몬들."]
].forEach(([id,name,group,rate,bg,deco,desc])=>{const p={id,name,group,rate,bg,deco,desc,mons:[]};PLACES.splice(PLACES.findIndex(q=>q.group==="world"),0,p);PLACE[id]=p});
PLACE.park.desc="공원 타몬들은 '우리 동네'에서도 만날 수 있어요.";PLACE.forest.desc="숲 타몬들은 '우리 동네'와 강원에서 자주 나와요.";PLACE.school.desc="보호자가 학교를 등록하면, 학교에 갔을 때 나와요.";PLACE.home.desc="보호자가 우리 집을 등록하면, 집에 있을 때 나와요.";PLACE.beach.desc="해운대, 경포대, 함덕 같은 유명한 바닷가에 가면 나와요.";

addGen([
// 우리 동네
["sparrow","짹짹이","바람","town",10,"전깃줄에 줄지어 앉아 수다를 떠는 작은 새 타몬. 아침마다 노래로 동네를 깨워요.",{b:"bird",c:"#b98a5a",c2:"#f4e2c8",ear:"tuft",eye:"bead",m:"none"}],
["alleycat","골목냥","포근","town",10,"골목 담벼락 위를 산책하는 줄무늬 고양이 타몬. 따뜻한 곳을 제일 잘 찾아요.",{b:"quad",c:"#a8a8b8",c2:"#eeeef4",ear:"point",tail:"curl",pat:"stripes",pc:"#6a6a80",m:"w"}],
["puppy","멍뭉이","포근","town",10,"꼬리를 흔들며 누구에게나 인사하는 강아지 타몬. 산책을 정말 좋아해요.",{b:"quad",c:"#e2b47a",c2:"#fff2dc",ear:"long",tail:"ball",acc:"scarf",ac:"#ff6b81",m:"open"}],
["bounce","통통볼","반짝","town",7,"놀이터에서 통통 튀어 다니는 공 타몬. 줄무늬가 빙글빙글 돌아요.",{b:"float",c:"#ff7b6b",c2:"#fff",pat:"stripes",pc:"#fff",eye:"happy",m:"open"}],
// 서울
["namsan","남산이","반짝","seoul",9,"머리의 안테나에서 밤마다 불빛이 반짝이는 타몬. 서울에서 가장 높은 곳을 좋아해요.",{b:"tall",c:"#8fa8ff",c2:"#e6ecff",ear:"antenna",ac:"#ff4d5e",acc:"none",m:"smile"}],
["hangang","한강이","물","seoul",10,"한강에서 헤엄치며 노는 수달 타몬. 자전거 타는 사람들에게 손을 흔들어요.",{b:"quad",c:"#8a6a4a",c2:"#f2dcc0",ear:"round",tail:"fin",ac:"#6a4a2a",m:"w",ch:1}],
["palacecat","궁냥이","포근","seoul",7,"궁궐에 사는 고양이 타몬. 작은 왕관을 쓰고 의젓하게 걸어요.",{b:"quad",c:"#ff8a7a",c2:"#fff0e0",ear:"point",tail:"curl",acc:"crown",m:"w"}],
["metro","메트롱","단단","seoul",8,"지하철처럼 길쭉한 애벌레 타몬. 몸통 마디마다 창문이 있어요.",{b:"snake",c:"#3fc48a",c2:"#d8fff0",eye:"oval",m:"smile",x:(m,o)=>[-.88,-.7].forEach(y=>m.B([0,y,.38],[.08,.05,.02],.02,"#e6f6ff",0))}],
// 부산
["seagull","갈모","바람","busan",10,"부산 바닷가 하늘을 빙빙 도는 갈매기 타몬. 큰 소리로 끼룩끼룩 노래해요.",{b:"bird",c:"#f4f6fa",c2:"#ffffff",beak:"#ffd23f",acc:"none",eye:"oval",x:(m)=>m.X(q=>m.E([q*.34,-.45,-.04],[.08,.26,.18],"#9aa6b8",.04,[0,0,q*15]))}],
["octo","꼼지락","물","busan",9,"다리 여덟 개를 꼼지락거리는 문어 타몬. 숨바꼭질을 정말 잘해요.",{b:"float",c:"#ff7b9a",c2:"#ffd0dc",pat:"spots",pc:"#ffb3c8",eye:"oval",m:"o",x:(m)=>{for(let i=0;i<6;i++){const a=i/6*Math.PI*2;m.C([Math.cos(a)*.25,-.5,Math.sin(a)*.25],[Math.cos(a)*.5,-.92,Math.sin(a)*.5],.08,.04,"#ff7b9a",.05)}}}],
["fishcake","어묵멍","포근","busan",8,"꼬치처럼 긴 꼬리를 가진 노릇노릇한 강아지 타몬. 겨울이면 김이 모락모락 나요.",{b:"quad",c:"#e8b468",c2:"#fff0d0",ear:"long",tail:"zig",ac:"#c98b53",pat:"stripes",pc:"#c98b53",m:"open"}],
["jelly","광안별","반짝","busan",7,"밤바다에서 불빛처럼 빛나는 해파리 타몬. 광안대교 불빛을 따라 춤춰요.",{b:"float",c:"#c6a8ff",c2:"#f0e6ff",em:.35,eye:"happy",m:"smile",x:(m)=>{for(let i=0;i<5;i++){const a=i/5*Math.PI*2;m.C([Math.cos(a)*.2,-.55,Math.sin(a)*.2],[Math.cos(a)*.25,-.95,Math.sin(a)*.25],.03,.02,"#e6d8ff",.02)}}}],
// 제주
["hareubang","돌하르","단단","jeju",9,"제주 돌하르방을 닮은 듬직한 돌 타몬. 커다란 모자를 쓰고 섬을 지켜요.",{b:"tall",c:"#8a8a90",c2:"#a8a8b0",acc:"hat",ac:"#6a6a72",eye:"sleepy",m:"v",g:.15}],
["tangerine","귤토","햇살","jeju",10,"귤처럼 동그란 주황색 여우 타몬. 꼬리 끝에 귤잎이 달려 있어요.",{b:"quad",c:"#ff9a2e",c2:"#fff0d8",ear:"point",tail:"leaf",ac:"#3fbf6a",m:"w",ch:1}],
["haenyeo","해녀몽","물","jeju",8,"물안경을 쓰고 바닷속을 누비는 물범 타몬. 숨을 아주 오래 참을 수 있어요.",{b:"float",c:"#4a6a9a",c2:"#d8e8ff",acc:"glasses",ac:"#ff9a3a",eye:"oval",m:"smile"}],
["canola","유채토","숲","jeju",8,"노란 유채꽃밭에 사는 토끼 타몬. 귀에 노란 꽃잎이 피어 있어요.",{b:"round",c:"#fff0a0",c2:"#fffbe0",ear:"long",acc:"flower",ac:"#ffd23f",eye:"happy",m:"w"}],
// 강원
["potato","감자두","모래","gangwon",10,"흙 속에서 감자처럼 데굴데굴 구르는 두더지 타몬. 코가 아주 예민해요.",{b:"round",c:"#c9a06a",c2:"#e8d0a8",pat:"spots",pc:"#a8804a",eye:"bead",m:"v"}],
["snowsheep","설양이","포근","gangwon",8,"눈 쌓인 산에 사는 양 타몬. 털이 눈처럼 하얗고 폭신해요.",{b:"quad",c:"#ffffff",c2:"#eef4ff",ear:"horn",tail:"ball",m:"w",x:(m)=>{for(let i=0;i<8;i++){const v=FIB(8,i);m.S([v[0]*.32,-.5+v[1]*.2,-.08+v[2]*.4],.14,"#ffffff",.08)}}}],
["ginseng","산삼돌","숲","gangwon",5,"깊은 산속에 숨어 사는 귀한 산삼 타몬. 머리에 빨간 열매가 맺혀요.",{b:"tall",c:"#f2dcb0",c2:"#fff4dc",ear:"leaf",acc:"none",eye:"bead",m:"smile",x:(m,o)=>m.S([0,o.top+.08,0],.06,"#ff4d5e",0),rare:1}],
["coffeebean","커피콩","햇살","gangwon",8,"바닷가 카페 거리를 좋아하는 커피콩 타몬. 고소한 냄새가 나요.",{b:"round",c:"#7a4a2a",c2:"#a8744a",eye:"oval",m:"smile",x:(m)=>m.C([0,-.2,.38],[0,-.7,.4],.015,.015,"#5a3014",0)}],
// 경주
["goldcat","금관냥","반짝","gyeongju",6,"신라 금관을 쓴 황금빛 고양이 타몬. 아주 오래된 비밀을 알고 있대요.",{b:"quad",c:"#ffd23f",c2:"#fff6c8",ear:"point",tail:"curl",acc:"crown",g:.8,m:"w"}],
["starwatch","첨성이","단단","gyeongju",8,"별을 관찰하는 걸 좋아하는 돌탑 타몬. 밤이 되면 눈이 반짝여요.",{b:"tall",c:"#c8b8a0",c2:"#e8dcc8",ear:"none",acc:"none",eye:"oval",m:"o",pat:"stripes",pc:"#a89880",x:(m,o)=>m.C([0,o.top,0],[0,o.top+.15,0],.04,.01,"#ffe14a",0,.3,.8)}],
["pagoda","석탑거북","단단","gyeongju",7,"등에 작은 석탑을 지고 다니는 거북 타몬. 아주 천천히 걷지만 힘이 세요.",{b:"quad",c:"#7ab08a",c2:"#d8f0dc",acc:"none",m:"v",eye:"sleepy",x:(m)=>{m.E([0,-.3,-.1],[.36,.2,.42],"#a8a098",.04);[0,.12,.22].forEach((y,i)=>m.B([0,-.1+y,-.1],[.16-i*.04,.03,.16-i*.04],.01,"#8a8278",.01))}}],
["bread","황남빵몽","포근","gyeongju",9,"달콤한 팥 냄새가 나는 동글동글한 빵 타몬. 따끈할 때 제일 기분이 좋아요.",{b:"round",c:"#c47a3c",c2:"#e8b07a",eye:"happy",m:"w",ch:1,x:(m)=>m.E([0,-.1,0],[.2,.04,.2],"#8a4a1a",.03)}],
// 전주
["bibim","비빔이","숲","jeonju",10,"머리에 알록달록 나물을 얹은 타몬. 섞이면 섞일수록 힘이 세져요.",{b:"round",c:"#ffffff",c2:"#fff4e0",eye:"oval",m:"open",x:(m)=>{[["#5fcf6f",-.15],["#ff8a3d",.15],["#ffd23f",0]].forEach(([c,x])=>m.E([x,-.08,.05],[.12,.05,.1],c,.02));m.S([0,-.04,.08],.07,"#ff4d5e",0)}}],
["hanokbird","한옥새","바람","jeonju",8,"한옥 지붕처럼 끝이 올라간 날개를 가진 새 타몬. 처마 밑에서 낮잠을 자요.",{b:"bird",c:"#5a5a6a",c2:"#e8e0d0",acc:"hat",ac:"#3a3a4a",m:"none"}],
["fanbird","부채새","바람","jeonju",7,"꼬리가 커다란 부채처럼 펼쳐지는 새 타몬. 꼬리를 흔들면 시원한 바람이 불어요.",{b:"bird",c:"#ff8fc8",c2:"#fff0f8",ear:"tuft",m:"none",x:(m)=>{for(let i=0;i<5;i++){const a=(-50+i*25)*Math.PI/180;m.E([Math.sin(a)*.3,-.2+Math.cos(a)*.25,-.4],[.08,.25,.03],["#ff6b81","#ffd23f","#5fcf6f","#3d9bff","#b07cff"][i],.02,[0,0,-a*57])}}}],
["sprout2","콩나물이","숲","jeonju",9,"키가 쑥쑥 자라는 콩나물 타몬. 노란 머리를 꾸벅꾸벅 숙여 인사해요.",{b:"tall",c:"#fffbe8",c2:"#ffffff",eye:"bead",m:"smile",x:(m,o)=>m.E([0,o.top-.05,0],[.32,.22,.3],"#ffe066",.08)}],
// 인천
["fcrab","꽃게몽","물","incheon",9,"집게발을 번쩍 드는 꽃게 타몬. 옆으로 아주 빨리 달려요.",{b:"round",c:"#4a7ad0",c2:"#c8dcff",eye:"oval",m:"v",x:(m)=>m.X(q=>m.C([q*.38,-.45,.15],[q*.6,-.3,.3],.06,.06,"#4a7ad0",.03).E([q*.65,-.22,.36],[.12,.08,.1],"#ff6b5e",.03,[0,0,q*25]))}],
["planecat","비행냥","바람","incheon",8,"날개를 펴고 공항 하늘을 나는 고양이 타몬. 여행 가는 사람들을 배웅해요.",{b:"quad",c:"#e8f0ff",c2:"#ffffff",ear:"point",tail:"fin",acc:"wings",ac:"#3d7bff",m:"w"}],
["lighthouse","등대이","반짝","incheon",7,"빨간 줄무늬 등대 타몬. 밤에 길 잃은 배를 비춰 줘요.",{b:"tall",c:"#ffffff",c2:"#ffffff",pat:"stripes",pc:"#ff4d5e",eye:"oval",m:"smile",x:(m,o)=>m.S([0,o.top+.02,0],.12,"#fff27a",.02,.3,1)}],
["clam","갯벌콩","모래","incheon",10,"갯벌 속에 쏙 숨어 사는 조개 타몬. 껍데기를 딸깍딸깍 여닫아요.",{b:"float",c:"#a8a0b8",c2:"#e8e4f0",acc:"shell",ac:"#8a82a0",eye:"bead",m:"v"}],
// 광주
["mudeung","무등이","숲","gwangju",9,"산봉우리 모양의 뿔이 난 초록 타몬. 봄이면 온몸에 꽃이 피어요.",{b:"round",c:"#5fbf6a",c2:"#d8f8d0",ear:"horn",acc:"flower",ac:"#ffb0cc",m:"smile"}],
["lightorb","빛고을","햇살","gwangju",7,"따뜻한 빛을 내며 둥실 떠다니는 빛 타몬. 밤길을 환하게 밝혀 줘요.",{b:"float",c:"#ffb84a",c2:"#fff0c8",em:.45,eye:"happy",m:"smile"}],
["brushbird","붓새","그림","gwangju",8,"꼬리가 붓처럼 생긴 예술가 새 타몬. 꼬리로 하늘에 그림을 그려요.",{b:"bird",c:"#b07cff",c2:"#f0e6ff",ear:"tuft",m:"none",x:(m)=>m.C([0,-.6,-.3],[0,-.4,-.7],.05,.12,"#3a2a2a",.03).E([0,-.38,-.74],[.1,.12,.1],"#ff6b81",.02)}],
["bamboo","죽녹이","숲","gwangju",8,"대나무 숲에 사는 흑백 타몬. 대나무 잎을 오물오물 먹어요.",{b:"quad",c:"#ffffff",c2:"#ffffff",ear:"round",nosnout:1,m:"w",x:(m,o)=>{m.X(q=>m.E([q*.12,o.hy+.04,o.hz+o.hr*.85],[.07,.09,.04],"#2a2a30",0));m.E([0,-.45,-.08],[.36,.12,.48],"#2a2a30",.04)}}],
// 대전
["robocong","로보콩","반짝","daejeon",9,"과학자들이 만든 동그란 로봇 타몬. 계산을 아주 빨리 해요.",{b:"round",c:"#c8d4e8",c2:"#eef2fa",ear:"antenna",ac:"#3fd0ff",g:.9,eye:"oval",m:"smile",x:(m)=>m.B([0,-.58,.4],[.12,.06,.02],.02,"#3fd0ff",0,null,.3,.8)}],
["soboro","소보로몽","포근","daejeon",10,"울퉁불퉁 달콤한 빵 타몬. 부스러기를 흘리고 다녀서 금방 찾을 수 있어요.",{b:"round",c:"#e8b468",c2:"#ffe8c0",eye:"happy",m:"w",ch:1,x:(m)=>{for(let i=0;i<10;i++){const v=FIB(10,i);if(v[1]>0)m.S([v[0]*.4,-.48+v[1]*.4,v[2]*.4],.06,"#c98b40",.03)}}}],
["telescope","별탐이","반짝","daejeon",7,"한쪽 눈이 망원경인 타몬. 밤하늘의 별을 세는 게 취미예요.",{b:"tall",c:"#3a4a7a",c2:"#c8d4ff",pat:"stars",pc:"#ffe14a",eye:"oval",m:"o",x:(m,o)=>m.C([o.hr*.36,o.hy+.03,o.hr*.9],[o.hr*.5,o.hy+.06,o.hr*1.4],.06,.05,"#c8a04a",0,.8)}],
["sciencebee","과학벌","바람","daejeon",8,"실험실을 붕붕 날아다니는 꿀벌 타몬. 꿀로 새로운 발명을 해요.",{b:"float",c:"#ffd23f",c2:"#fff6c8",pat:"stripes",pc:"#3a2f2a",acc:"wings",ac:"#e6f6ff",ear:"antenna",ac2:"#3a2f2a",m:"smile"}],
// 대구
["applebun","사과토","숲","daegu",10,"새빨간 사과처럼 둥근 토끼 타몬. 볼이 늘 빨갛게 물들어 있어요.",{b:"round",c:"#ff5e5e",c2:"#ffe0e0",ear:"long",acc:"none",m:"w",ch:1,x:(m,o)=>m.E([.12,o.top+.12,0],[.1,.03,.05],"#5fcf6f",0,[0,0,-20])}],
["heatcat","더위냥","햇살","daegu",8,"꼬리에 불꽃이 활활 타는 고양이 타몬. 더운 날일수록 힘이 넘쳐요.",{b:"quad",c:"#ff8a3d",c2:"#ffe8c8",ear:"point",tail:"flame",m:"fang"}],
["palbear","팔공곰","단단","daegu",7,"팔공산에 사는 튼튼한 곰 타몬. 가슴에 초승달 무늬가 있어요.",{b:"quad",c:"#6a4a3a",c2:"#d8b898",ear:"round",m:"v",x:(m)=>m.E([0,-.42,.32],[.14,.05,.04],"#ffffff",0)}],
["clothbfly","실크나비","그림","daegu",7,"알록달록 천으로 만든 것 같은 나비 타몬. 날개 무늬가 날마다 바뀌어요.",{b:"float",c:"#ff8fc8",c2:"#ffe6f4",acc:"wings",ac:"#b07cff",ear:"antenna",eye:"happy",m:"smile"}],
// 해외 더
["daruma","다루몽","단단","jp",8,"넘어져도 다시 벌떡 일어나는 오뚝이 타몬. 소원을 빌면 한쪽 눈을 감아 줘요.",{b:"float",c:"#ff4d5e",c2:"#fff0e0",eye:"fierce",m:"v",g:.7}],
["fujiyama","후지몽","바람","jp",7,"머리에 하얀 눈이 쌓인 산 타몬. 맑은 날이면 멀리서도 보여요.",{b:"tall",c:"#6a8ad0",c2:"#e6eeff",eye:"sleepy",m:"smile",x:(m,o)=>m.E([0,o.top-.06,0],[.28,.1,.28],"#ffffff",.06)}],
["minipanda","죽판이","포근","cn",8,"대나무를 끌어안고 자는 흑백 타몬. 데굴데굴 구르는 게 특기예요.",{b:"round",c:"#ffffff",c2:"#ffffff",ear:"round",eye:"oval",m:"w",x:(m)=>{m.X(q=>m.E([q*.15,-.36,.36],[.08,.1,.04],"#2a2a30",0).C([q*.34,-.42,.12],[q*.52,-.62,.26],.07,.065,"#2a2a30",.05))}}],
["minidragon","용용이","햇살","cn",6,"구름 사이를 헤엄치는 작은 용 타몬. 수염이 바람에 살랑살랑 흔들려요.",{b:"snake",c:"#ff5e4e",c2:"#ffd23f",ear:"horn",eye:"fierce",m:"open",rare:1}],
["oolong","우롱이","숲","tw",8,"찻잎 모자를 쓴 향긋한 타몬. 따뜻한 차 한 잔을 좋아해요.",{b:"round",c:"#9ad06a",c2:"#e8f8d0",ear:"leaf",ac:"#3f9b5a",eye:"sleepy",m:"smile"}],
["mangoice","망빙이","물","tw",8,"차가운 망고 빙수 타몬. 더운 날 만나면 시원해져요.",{b:"round",c:"#fff8f0",c2:"#ffffff",eye:"happy",m:"open",x:(m,o)=>{for(let i=0;i<4;i++)m.B([-.15+i*.1,o.top-.08,.05],[.05,.05,.05],.02,"#ffb42e",.02)}}],
["banhmi","반미몽","포근","vn",8,"길쭉한 빵에 채소를 꽉 채운 강아지 타몬. 바삭바삭 소리를 내며 걸어요.",{b:"quad",c:"#e8b468",c2:"#fff0d0",ear:"long",m:"w",x:(m)=>m.E([0,-.38,-.08],[.3,.06,.44],"#5fcf6f",.02)}],
["lotusfrog","연잎개굴","물","vn",8,"연잎 모자를 쓴 개구리 타몬. 비 오는 날 노래를 불러요.",{b:"round",c:"#6fd08a",c2:"#e8ffe0",acc:"hat",ac:"#4fbf5f",eye:"oval",m:"smile"}],
["elephant","코끼몽","단단","th",8,"긴 코로 물을 뿜어 꽃에 물을 주는 코끼리 타몬. 기억력이 아주 좋아요.",{b:"quad",c:"#a8a8c0",c2:"#e8e8f4",nosnout:1,ear:"round",m:"smile",x:(m,o)=>{m.C([0,o.hy-.05,o.hz+o.hr*.8],[0,o.hy-.35,o.hz+o.hr*1.2],.08,.05,"#a8a8c0",.05);m.X(q=>m.E([q*.32,o.hy,o.hz-.02],[.04,.2,.18],"#a8a8c0",.03))}}],
["templebird","황금새","반짝","th",7,"사원 지붕처럼 반짝이는 황금 새 타몬. 햇빛을 받으면 눈부시게 빛나요.",{b:"bird",c:"#ffd23f",c2:"#fff6c8",ear:"tuft",ac:"#ff8a3d",g:.9,m:"none"}],
["tarsier","눈망울","바람","ph",8,"얼굴만 한 커다란 눈을 가진 작은 타몬. 밤에 나뭇가지 사이를 폴짝 뛰어요.",{b:"round",c:"#b08a6a",c2:"#f0dcc8",ear:"round",eye:"oval",m:"v",x:(m,o)=>m.X(q=>m.S([q*.16,o.hy+.06,o.hr*.86],.12,"#f0dcc8",.03))}],
["bananaboat","바나나몽","햇살","ph",8,"노란 바나나 배를 타고 바다를 건너는 타몬. 늘 신이 나 있어요.",{b:"float",c:"#ffe066",c2:"#fff8d0",eye:"happy",m:"open",x:(m)=>m.E([0,-.62,0],[.55,.1,.2],"#ffd23f",.05)}],
["burgerbear","버거곰","포근","us",8,"햄버거처럼 층층이 쌓인 곰 타몬. 깨가 송송 박힌 모자를 써요.",{b:"round",c:"#c98b40",c2:"#ffe8c0",ear:"round",eye:"oval",m:"open",x:(m)=>{m.T([0,-.48,0],.42,.05,"#5fcf6f",0);m.T([0,-.56,0],.41,.05,"#8a4a2a",0)}}],
["eagle","독수롱","바람","us",7,"넓은 하늘을 가르는 용감한 독수리 타몬. 아주 멀리까지 볼 수 있어요.",{b:"bird",c:"#7a4a2a",c2:"#ffffff",beak:"#ffd23f",eye:"fierce",m:"none",x:(m)=>m.S([0,-.02,.06],.28,"#ffffff",.1)}],
["croissant","크루아냥","포근","fr",8,"초승달처럼 몸을 말고 자는 고양이 타몬. 버터 향이 솔솔 나요.",{b:"quad",c:"#e8a858",c2:"#ffe0b0",ear:"point",tail:"curl",pat:"stripes",pc:"#c98b40",m:"w"}],
["eiffel","에펠롱","단단","fr",7,"뾰족한 탑 모양 머리를 가진 키다리 타몬. 밤이면 반짝반짝 불이 켜져요.",{b:"tall",c:"#8a7a6a",c2:"#d8c8b0",ear:"none",eye:"oval",m:"smile",x:(m,o)=>m.C([0,o.top-.04,0],[0,o.top+.3,0],.12,.01,"#8a7a6a",.03)}],
["rainbowbird","무지갯새","반짝","etc",6,"날개깃이 일곱 빛깔인 여행하는 새 타몬. 비가 그친 뒤에 나타나요.",{b:"bird",c:"#ff8fc8",c2:"#fff",ear:"tuft",ac:"#ffd23f",m:"none",x:(m)=>["#ff6b81","#ffb02e","#5fcf6f","#3d9bff"].forEach((c,i)=>m.E([0,-.55+i*.06,-.34],[.2-i*.03,.03,.1],c,0))}],
["starfox","별여우","반짝","etc",6,"꼬리에 별가루를 묻히고 다니는 여우 타몬. 밤하늘 지도를 다 외우고 있어요.",{b:"quad",c:"#4a4a9a",c2:"#d8d8ff",ear:"point",tail:"fluff",pat:"stars",m:"w"}],
["aurorawhale","오로라고래","물","etc",4,"하늘을 헤엄치는 신비한 고래 타몬. 지나간 자리에 오로라가 생겨요.",{b:"float",c:"#4a8ad0",c2:"#d8f0ff",em:.15,eye:"sleepy",m:"smile",x:(m)=>m.E([0,-.2,-.5],[.3,.05,.15],"#7fe0c8",.05),rare:1}],
["fennec","사막귀","모래","etc",7,"커다란 귀로 모래 속 소리를 듣는 사막 여우 타몬. 더위에 아주 강해요.",{b:"quad",c:"#f2d098",c2:"#fff4e0",ear:"long",tail:"fluff",m:"w"}]
]);
// 우리 동네에는 공원·숲 타몬도 나와요
[["acorn",6],["dandy",6],["puddle",6],["shroom",4],["pinecone",4],["glowy",2]].forEach(x=>PLACE.town.mons.push(x));
// 지역에도 동네 타몬이 가끔 나와요
["seoul","busan","jeju","gangwon","gyeongju","jeonju","incheon","gwangju","daejeon","daegu"].forEach(id=>{PLACE[id].mons.push(["sparrow",3],["alleycat",3],["puppy",2])});
[["shroom",4],["pinecone",4],["glowy",3]].forEach(x=>PLACE.gangwon.mons.push(x));
