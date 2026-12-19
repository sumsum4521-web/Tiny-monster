// ===== 타입 =====
const TYPES={
 "포근":{c:"#ff8fb8",s:["단단","바람"]},"단단":{c:"#b07a46",s:["그림","햇살"]},"물":{c:"#3d9bff",s:["모래","햇살"]},
 "모래":{c:"#d9a84a",s:["단단","반짝"]},"숲":{c:"#2fb36a",s:["물","모래"]},"햇살":{c:"#ff9a2e",s:["숲","포근"]},
 "바람":{c:"#5fc4d0",s:["숲","그림"]},"그림":{c:"#b07cff",s:["포근","물"]},"반짝":{c:"#e0b800",s:["바람","숲"]}
};
function typeMult(atk,def){if(!atk)return 1;if(TYPES[atk].s.includes(def))return 1.5;if(TYPES[def].s.includes(atk))return .7;return 1}
// 기술: [이름, 타입(null=기본), 위력, 효과]
const TACKLE=["몸통박치기",null,40];
// ===== 타몬 =====
// b:[체력,공격,방어,스피드]
const SPECIES={
 teddy:{name:"테디",type:"포근",b:[64,46,52,44],forms:["테디","테리디","테티"],fw:[5,3,3],art:"teddy",
  moves:[["솜뭉치펀치","포근",55],["꼭 껴안기",null,0,"heal"],["단추 던지기","단단",45]],desc:"주인이 잠들면 살금살금 움직이는 인형 몬스터. 꼭 껴안으면 마음이 포근해져요. 곰·토끼·고양이 세 가지 모습이 있어요."},
 kora:{name:"코라",type:"햇살",b:[56,54,44,58],art:"kora",moves:[["햇살꼬리","햇살",55],["벽 붙기",null,0,"guard"],["깨물기",null,50]],desc:"창가에서 햇볕 쬐는 걸 제일 좋아하는 도마뱀 몬스터. 이마의 해 무늬가 따뜻하게 빛나요."},
 chairy:{name:"체어리",type:"단단",b:[70,44,62,30],art:"chairy",moves:[["나무다리차기","단단",55],["앉아 쉬어!",null,0,"heal"],["방석 밀치기","포근",45]],desc:"늘 '여기 앉아!' 하고 웃는 의자 몬스터. 엉덩이가 무거워서 잘 안 넘어져요."},
 closut:{name:"클로즛",type:"바람",b:[60,50,48,50],art:"closut",moves:[["소매 휘두르기","바람",55],["섬유유연제 향기",null,0,"down"],["양말 던지기","포근",45]],desc:"빨랫더미가 옷을 뒤집어쓰고 생긴 몬스터. 후드 속에서 눈만 반짝여요. 좋은 냄새가 나요."},
 riple:{name:"리플",type:"포근",b:[58,48,46,56],forms:["리플","리플 (딸기빛)","리플 (레몬빛)","리플 (우유빛)","리플 (하늘빛)"],fw:[10,2,2,2,2],art:"riple",
  moves:[["털뭉치 구르기","포근",55],["보들보들",null,0,"up"],["정전기 찌릿","반짝",45]],desc:"소파 밑에서 태어난 털뭉치 몬스터. 짧은 다리로 콩콩 뛰어다녀요. 가끔 특별한 색깔이 나타나요!"},
 krepa:{name:"크레파",type:"그림",b:[56,58,42,50],art:"krepa",moves:[["낙서 폭풍","그림",60],["알록달록 칠하기",null,0,"up"],["크레파스 찌르기","단단",45]],desc:"부러진 크레파스 조각들이 모여서 생긴 몬스터. 지나간 자리에 알록달록 낙서가 남아요."},
 water:{name:"워터",type:"물",b:[56,52,46,60],art:"water",moves:[["물방울 쏘기","물",55],["거품 왕관",null,0,"guard"],["꼬리치기",null,50]],desc:"머리에 물방울 왕관을 쓴 물고기 몬스터. 리본 같은 지느러미로 춤추듯 헤엄쳐요."},
 flitty:{name:"플리티",type:"물",b:[62,50,50,52],art:"flitty",moves:[["파도 미끄럼","물",55],["별 반짝 꼬리","반짝",50],["바다 노래",null,0,"heal"]],desc:"물개를 닮았지만 민트색 몸에 보라 별무늬가 있어요. 뾰족한 꼬리로 파도를 가르며 미끄럼을 타요."},
 sandy:{name:"샌디",type:"모래",b:[48,44,56,40],art:"sandy",evo:{to:"sandycastle",stones:2},moves:[["모래 뿌리기","모래",50],["조개 모자",null,0,"guard"],["굴러가기",null,45]],desc:"작은 모래알 몬스터. 머리에 조개를 쓰고 다녀요. 진화석 2개로 샌디캐슬이 돼요."},
 sandycastle:{name:"샌디캐슬",type:"모래",b:[82,62,78,30],art:"sandycastle",moves:[["모래성 쿵!","모래",70],["성벽 쌓기",null,0,"guard"],["깃발 휘날리기","바람",55]],desc:"샌디가 진화한 모래성 몬스터. 탑마다 작은 창문이 있고, 깃발을 흔들며 친구를 지켜요."},
 lopo:{name:"로포",type:"반짝",b:[60,42,64,40],art:"lopo",rare:1,evo:{to:"turtle",stones:4},moves:[["반짝 껍질","반짝",50],["알 속에 쏙",null,0,"guard"],["데굴데굴",null,45]],desc:"아주 희귀한 바다거북 알 몬스터. 진주처럼 반짝여요. 진화석 4개로 터틀이 돼요."},
 turtle:{name:"터틀",type:"물",b:[92,68,80,38],art:"turtle",moves:[["큰 파도","물",75],["수염 쓰다듬기",null,0,"heal"],["등껍질 박치기","단단",60]],desc:"로포가 진화한 파란 바다거북 몬스터. 하얀 수염이 멋진 바다의 할아버지예요."},
 acorn:{name:"도토롱",type:"숲",b:[58,50,54,46],art:"acorn",moves:[["도토리 던지기","숲",55],["모자 꾹",null,0,"guard"],["데굴 박치기",null,45]],desc:"공원 나무 아래 사는 도토리 몬스터. 모자를 꾹 눌러쓰면 단단해져요."},
 dandy:{name:"민들뽀",type:"바람",b:[50,52,40,64],art:"dandy",moves:[["홀씨 날리기","바람",55],["후~ 불기",null,0,"down"],["꽃잎 톡","숲",45]],desc:"민들레 홀씨 몬스터. 바람이 불면 둥실 날아올라요."},
 puddle:{name:"퐁당이",type:"물",b:[60,46,50,48],art:"puddle",moves:[["첨벙!","물",55],["잎사귀 배",null,0,"guard"],["물튀기기",null,45]],desc:"비 온 뒤에 생기는 웅덩이 몬스터. 장화 신은 친구를 제일 좋아해요."},
 eraser:{name:"지우롱",type:"단단",b:[64,46,60,40],art:"eraser",moves:[["싹싹 지우기","단단",55],["말랑 방어",null,0,"guard"],["지우개 가루","모래",45]],desc:"필통 속에 사는 지우개 몬스터. 틀린 글씨를 싹싹 지워줘요."},
 pencil:{name:"연피",type:"그림",b:[52,60,40,56],art:"pencil",moves:[["뾰족 그리기","그림",60],["깎아 다듬기",null,0,"up"],["연필 콕","단단",45]],desc:"노란 연필 몬스터. 걸어간 자리에 선이 그려져요."},
 bell:{name:"딩동",type:"반짝",b:[58,52,52,48],art:"bell",moves:[["종소리 울림","반짝",55],["쉬는 시간!",null,0,"heal"],["땡땡 박치기",null,45]],desc:"학교 종 몬스터. 쉬는 시간이 되면 신나서 딩동딩동 울려요."},
 shroom:{name:"송이몽",type:"숲",b:[62,50,50,42],art:"shroom",moves:[["포자 뿜기","숲",55],["버섯 낮잠",null,0,"heal"],["몸통박치기",null,45]],desc:"숲속 빨간 버섯 몬스터. 하얀 점무늬를 세어 보면 매번 달라요."},
 pinecone:{name:"솔방이",type:"단단",b:[60,48,62,40],art:"pinecone",moves:[["솔방울 굴리기","단단",55],["비늘 닫기",null,0,"guard"],["솔잎 찌르기","숲",45]],desc:"솔방울 몬스터. 비가 오면 비늘을 꼭 닫아요."},
 glowy:{name:"반디",type:"반짝",b:[50,52,42,66],art:"glowy",moves:[["반짝 빔","반짝",60],["불빛 깜빡",null,0,"down"],["날개 바람","바람",45]],desc:"밤에 빛나는 작은 몬스터. 길 잃은 친구에게 길을 밝혀줘요."},
 onigiri:{name:"오니구리",type:"포근",b:[62,48,52,44],art:"onigiri",moves:[["밥알 펀치","포근",55],["김 두르기",null,0,"guard"],["매실 깜짝","햇살",45]],desc:"일본의 주먹밥 몬스터. 김 띠를 꼭 두르고 소풍을 기다려요."},
 sakura:{name:"사쿠랑",type:"바람",b:[52,52,44,62],art:"sakura",moves:[["꽃잎 춤","바람",55],["봄바람",null,0,"heal"],["꽃가루","숲",45]],desc:"일본 벚꽃 몬스터. 봄바람을 타고 빙글빙글 춤춰요."},
 dumpling:{name:"만두몽",type:"포근",b:[66,46,54,40],art:"dumpling",moves:[["말랑 박치기","포근",55],["모락모락 김",null,0,"heal"],["뜨거운 육즙","햇살",45]],desc:"중국의 만두 몬스터. 주름을 세어 보면 꼭 열 개예요."},
 lantern:{name:"등롱이",type:"햇살",b:[56,56,46,50],art:"lantern",moves:[["등불 빛","햇살",60],["술 흔들기",null,0,"down"],["빙글 돌기","바람",45]],desc:"중국의 빨간 등불 몬스터. 축제 날 밤에 환하게 웃어요."},
 bubbletea:{name:"타피",type:"물",b:[58,50,48,54],art:"bubbletea",moves:[["펄 쏘기","물",55],["쪽~ 마시기",null,0,"heal"],["빨대 찌르기",null,45]],desc:"대만의 버블티 몬스터. 쫀득한 펄을 퐁퐁 쏘아요."},
 pineapplecake:{name:"펑리",type:"햇살",b:[62,50,54,40],art:"pineapplecake",moves:[["달콤 햇살","햇살",55],["버터 향기",null,0,"up"],["바삭 박치기","단단",45]],desc:"대만의 파인애플 케이크 몬스터. 속이 노랗고 달콤해요."},
 nonla:{name:"논니",type:"바람",b:[56,50,54,50],art:"nonla",moves:[["모자 부메랑","바람",55],["그늘 만들기",null,0,"guard"],["리본 채찍",null,45]],desc:"베트남의 뾰족 모자 몬스터. 모자로 햇볕과 비를 막아줘요."},
 pho:{name:"포포",type:"물",b:[64,50,50,42],art:"pho",moves:[["국물 파도","물",55],["후루룩",null,0,"heal"],["젓가락 콕","단단",45]],desc:"베트남의 쌀국수 몬스터. 따끈한 국물에서 김이 모락모락."},
 mango:{name:"망고링",type:"햇살",b:[56,56,44,52],art:"mango",moves:[["망고 햇살","햇살",60],["달콤 향기",null,0,"down"],["잎사귀 휘둘기","숲",45]],desc:"태국의 망고 몬스터. 햇볕을 받을수록 더 노랗게 익어요."},
 tuktuk:{name:"툭이",type:"단단",b:[66,52,56,48],art:"tuktuk",moves:[["툭툭 돌진","단단",60],["경적 빵빵",null,0,"down"],["바퀴 굴리기",null,45]],desc:"태국의 툭툭 몬스터. '툭툭' 소리를 내며 골목을 달려요."},
 coconut:{name:"코코",type:"숲",b:[66,48,58,40],art:"coconut",moves:[["야자잎 휘두르기","숲",55],["코코넛 물",null,0,"heal"],["딱딱 박치기","단단",45]],desc:"필리핀의 코코넛 몬스터. 겉은 딱딱하지만 속은 아주 부드러워요."},
 jeepney:{name:"지피",type:"그림",b:[64,54,52,44],art:"jeepney",moves:[["알록달록 돌진","그림",60],["반짝 장식",null,0,"up"],["빵빵 경적",null,45]],desc:"필리핀의 지프니 몬스터. 몸에 그림과 별 장식이 가득해요."},
 starry:{name:"스타피",type:"반짝",b:[56,56,46,56],art:"starry",moves:[["별똥별","반짝",60],["리본 펄럭",null,0,"up"],["회오리 돌기","바람",45]],desc:"미국의 별 몬스터. 줄무늬 리본을 매고 밤하늘을 날아다녀요."},
 donut:{name:"도넛츠",type:"포근",b:[62,50,50,48],art:"donut",moves:[["스프링클 뿌리기","포근",55],["설탕 코팅",null,0,"guard"],["도넛 굴리기",null,45]],desc:"미국의 도넛 몬스터. 가운데 구멍으로 친구 얼굴을 들여다봐요."},
 baguette:{name:"바게",type:"단단",b:[60,56,54,42],art:"baguette",moves:[["바삭 휘두르기","단단",60],["베레모 쓰기",null,0,"up"],["빵가루","모래",45]],desc:"프랑스의 바게트 몬스터. 베레모를 쓰고 아침마다 산책해요."},
 macaron:{name:"마카",type:"그림",b:[56,52,48,56],art:"macaron",moves:[["색깔 크림","그림",55],["달콤 미소",null,0,"heal"],["톡톡 박치기",null,45]],desc:"프랑스의 마카롱 몬스터. 기분에 따라 크림 색이 바뀐대요."},
 cloudy:{name:"구루미",type:"바람",b:[60,46,48,58],art:"cloudy",moves:[["구름 바람","바람",55],["폭신 쿠션",null,0,"guard"],["보슬비","물",45]],desc:"세계 어디서나 떠다니는 구름 몬스터. 하늘에서 친구를 찾아요."},
 candy:{name:"콘페",type:"반짝",b:[54,56,46,54],art:"candy",moves:[["별사탕 튀기기","반짝",55],["달콤 충전",null,0,"up"],["톡톡 박치기",null,45]],desc:"뾰족뾰족 별사탕 몬스터. 여행 가방 속에 몰래 숨어 다녀요."},
 pebble:{name:"돌콩",type:"모래",b:[64,46,60,36],art:"pebble",moves:[["돌멩이 쿵","모래",55],["낮잠",null,0,"heal"],["데굴데굴",null,45]],desc:"졸린 조약돌 몬스터. 강가에서 늘 꾸벅꾸벅 졸아요."},
 sprout:{name:"싹이",type:"숲",b:[54,50,50,56],art:"sprout",moves:[["새싹 채찍","숲",55],["햇볕 쬐기",null,0,"heal"],["흙 튀기기","모래",45]],desc:"어디서든 쑥쑥 자라는 새싹 몬스터. 물을 주면 기뻐해요."}
};
Object.entries(SPECIES).forEach(([k,s])=>s.id=k);
// ===== 장소 =====
// rate: 기본 잡힐 확률(%), mons:[[종,출현가중치]]
const PLACES=[
 {id:"home",name:"우리 집",group:"kr",rate:80,bg:["#ffe8f0","#ffd0e0"],deco:"🏠",mons:[["teddy",10],["kora",10],["chairy",10],["closut",10],["riple",12],["krepa",10]],desc:"인형, 의자, 빨랫더미… 집 안 곳곳에 타몬이 숨어 있어요!"},
 {id:"beach",name:"바닷가",group:"kr",rate:70,bg:["#d8f4ff","#ffe9b8"],deco:"🏖️",mons:[["water",12],["flitty",12],["sandy",12],["lopo",2]],desc:"파도 소리가 들리는 바닷가. 아주 가끔 희귀한 로포가 나타나요!"},
 {id:"park",name:"동네 공원",group:"kr",rate:75,bg:["#e2fbe0","#c8f0c8"],deco:"🌳",mons:[["acorn",10],["dandy",10],["puddle",10]],desc:"나무와 벤치가 있는 공원이에요."},
 {id:"school",name:"학교",group:"kr",rate:75,bg:["#fff5d6","#ffe7a8"],deco:"🏫",mons:[["eraser",10],["pencil",10],["bell",10]],desc:"교실과 운동장에 사는 타몬을 찾아봐요."},
 {id:"forest",name:"숲·산",group:"kr",rate:72,bg:["#dff5e6","#bfe7cc"],deco:"⛰️",mons:[["shroom",10],["pinecone",10],["glowy",6]],desc:"산책로와 숲속 타몬들이 기다려요."},
 {id:"jp",name:"일본",group:"world",flag:"🇯🇵",rate:65,bg:["#fff0f4","#ffd6e2"],mons:[["onigiri",10],["sakura",10],["cloudy",3]]},
 {id:"cn",name:"중국",group:"world",flag:"🇨🇳",rate:65,bg:["#fff0e8","#ffd2c2"],mons:[["dumpling",10],["lantern",10],["cloudy",3]]},
 {id:"tw",name:"대만",group:"world",flag:"🇹🇼",rate:65,bg:["#fff7e6","#ffe2b0"],mons:[["bubbletea",10],["pineapplecake",10],["candy",3]]},
 {id:"vn",name:"베트남",group:"world",flag:"🇻🇳",rate:65,bg:["#f0fbe6","#d6f0b8"],mons:[["nonla",10],["pho",10],["sprout",3]]},
 {id:"th",name:"태국",group:"world",flag:"🇹🇭",rate:65,bg:["#fff8d8","#ffe6a0"],mons:[["mango",10],["tuktuk",10],["candy",3]]},
 {id:"ph",name:"필리핀",group:"world",flag:"🇵🇭",rate:65,bg:["#e6fbf6","#c0f0e2"],mons:[["coconut",10],["jeepney",10],["pebble",3]]},
 {id:"us",name:"미국·괌",group:"world",flag:"🇺🇸",rate:65,bg:["#eef2ff","#d6defc"],mons:[["starry",10],["donut",10],["cloudy",3]]},
 {id:"fr",name:"프랑스·유럽",group:"world",flag:"🇫🇷",rate:65,bg:["#f2eeff","#e0d6ff"],mons:[["baguette",10],["macaron",10],["sprout",3]]},
 {id:"etc",name:"그 밖의 나라",group:"world",flag:"🌏",rate:60,bg:["#eef6ff","#d0e6ff"],mons:[["cloudy",10],["candy",10],["pebble",10],["sprout",10]],desc:"다른 나라에서는 여행하는 타몬이 랜덤으로 나와요."}
];
const PLACE=Object.fromEntries(PLACES.map(p=>[p.id,p]));
function speciesPlace(id){let best=null,bw=-1;for(const p of PLACES){const e=p.mons.find(m=>m[0]===id);if(e&&e[1]>bw){best=p;bw=e[1]}}if(!best){const base=Object.values(SPECIES).find(s=>s.evo&&s.evo.to===id);if(base)return speciesPlace(base.id)}return best}
function monSVG(sp,form=0){return ART[SPECIES[sp].art](form)}
function formName(sp,form){const s=SPECIES[sp];return s.forms?s.forms[form]:s.name}
// ===== 능력치 =====
function stats(m){const s=SPECIES[m.sp],L=m.lv,iv=m.iv||[0,0,0,0];return{hp:Math.round((s.b[0]+iv[0])*(1+L*.08))+10,atk:Math.round((s.b[1]+iv[1])*(1+L*.06)),def:Math.round((s.b[2]+iv[2])*(1+L*.06)),spd:Math.round((s.b[3]+iv[3])*(1+L*.05))}}
const expNeed=L=>L*20;
