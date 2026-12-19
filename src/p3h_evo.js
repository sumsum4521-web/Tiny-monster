
// ===== 진화 계통 (2단계 · 3단계) =====
// [바탕 타몬, [[아이디, 이름, 모양 바꾸기, 필요한 진화석, 설명], ...]]
function addEvo(base,stages){let prev=base;stages.forEach(([id,name,over,stones,desc],k)=>{const P=SPECIES[prev],B=SPECIES[base];if(!P||!B)return;
 const spec=Object.assign({},P.gen,{rare:0},over);if(over.b&&over.b!==P.gen.b&&!("x" in over))spec.x=null;spec.sz=over.sz||(k===0?1.2:1.3);
 const mul=k===0?1.22:1.45;const up=k===0?10:20;
 SPECIES[id]={id,name,type:B.type,art:"gen",gen:spec,stage:k+2,b:B.b.map(v=>Math.round(v*mul)),moves:B.moves.map(mv=>mv[2]?[mv[0],mv[1],mv[2]+up,...mv.slice(3)]:mv),desc};
 P.evo={to:id,stones};prev=id})}
function evoChain(id){let b=id;for(let k=0;k<5;k++){const p=Object.values(SPECIES).find(s=>s.evo&&s.evo.to===b);if(!p)break;b=p.id||Object.keys(SPECIES).find(x=>SPECIES[x]===p)}const out=[b];let c=b;while(SPECIES[c]&&SPECIES[c].evo){c=SPECIES[c].evo.to;out.push(c)}return out}

addEvo("sparrow",[["sparrowhawk","짹짹매",{acc:"scarf",ac:"#3d7bff",eye:"fierce",ear:"tuft",c:"#8a5a32",pat:"stripes",pc:"#f4e2c8"},2,"하늘 높이 날 수 있게 된 짹짹이. 파란 목도리를 휘날리며 동네를 지켜요."],
 ["thunderhawk","천둥매",{acc:"wings",ac:"#ffe14a",c:"#7a5a3a",eye:"glow",g:.6},5,"번개처럼 빠르게 나는 전설의 새 타몬. 날개를 펴면 하늘이 반짝 빛나요."]]);
addEvo("puppy",[["puppycap","멍멍대장",{acc:"cap",ac:"#3d7bff"},2,"동네 강아지들의 대장이 된 멍뭉이. 모자를 쓰면 씩씩해져요."],
 ["guarddog","수호견",{acc:"crown",ear:"point",tail:"flame",eye:"fierce",c:"#c98b53"},5,"온 동네를 지키는 늠름한 수호견 타몬. 꼬리에서 따뜻한 불꽃이 피어올라요."]]);
addEvo("alleycat",[["wallcat","담장냥",{ear:"point",tail:"fluff",eye:"sleepy",acc:"scarf",ac:"#7a5aff",c:"#8e8ea8"},2,"담장 위에서 낮잠을 자는 의젓한 고양이 타몬. 꼬리가 아주 복슬복슬해요."],
 ["mooncat","달빛냥",{acc:"wings",ac:"#d8e4ff",pat:"stars",pc:"#ffe14a",c:"#5a6aa8",eye:"glow",g:.6},5,"보름달이 뜨는 밤에만 날개를 펴는 신비한 고양이 타몬. 몸에 별이 반짝여요."]]);
addEvo("bounce",[["bouncestar","통통스타",{pat:"stars",pc:"#ffe14a",ear:"antenna",ac:"#ffe14a"},2,"더 높이 튀어 오르게 된 통통볼. 안테나로 놀이터 친구들을 찾아요."],
 ["superbounce","슈퍼통통",{acc:"wings",ac:"#fff3b0",em:.5,c:"#ff5e7a"},4,"하늘까지 튀어 올라 구름 위에서 노는 타몬. 몸에서 빛이 나요."]]);
addEvo("tangerine",[["hallabong","한라토",{ear:"leaf",ac:"#3fae5a",eye:"happy"},2,"머리에 잎사귀가 돋아난 귤토. 한라산 바람을 맞고 쑥쑥 자랐어요."],
 ["sunorange","태양귤왕",{acc:"crown",em:.4,c:"#ff9a1a"},5,"제주 햇살을 모두 모은 귤 왕국의 임금님 타몬. 따뜻한 빛을 내요."]]);
addEvo("octo",[["octoking","왕꼼지락",{acc:"hat",ac:"#3a2f5a",c:"#ff5e86"},3,"모자를 쓴 꼼지락. 여덟 다리로 마술을 부려 친구들을 깜짝 놀라게 해요."]]);
addEvo("canola",[["canolafairy","유채요정",{acc:"wings",ac:"#fff7b0",c:"#ffe45a",pat:"spots",pc:"#fff"},3,"노란 유채꽃밭 위를 날아다니는 요정 타몬. 지나간 자리마다 꽃이 피어요."]]);
addEvo("potato",[["kingpotato","왕감자",{acc:"crown"},3,"강원도 감자밭에서 가장 커다란 감자 타몬. 왕관을 쓰고 밭을 다스려요."]]);
addEvo("snowsheep",[["blizzardsheep","눈보라양",{ear:"horn",acc:"scarf",ac:"#3d9bff",pat:"spots",pc:"#cfe6ff"},2,"뿔이 자란 설양이. 걸을 때마다 눈송이가 흩날려요."],
 ["snowkingsheep","설산왕양",{acc:"crown",ear:"horn",eye:"glow",g:.6,c:"#eaf2ff"},5,"높은 눈 덮인 산의 꼭대기에 사는 왕 타몬. 하얀 털이 은빛으로 빛나요."]]);
addEvo("minidragon",[["bluedragon","청룡이",{ear:"horn",tail:"flame",c:"#3d9bff",eye:"fierce"},3,"푸른 비늘이 돋은 용용이. 꼬리 끝에 작은 불꽃이 타올라요."],
 ["golddragon","황금룡",{acc:"wings",ac:"#ffe9a8",ear:"horn",tail:"flame",c:"#ffc21a",em:.35,eye:"glow"},6,"하늘을 나는 황금빛 용 타몬. 아주 오래된 이야기 속에 나오는 전설이에요."]]);
addEvo("minipanda",[["bamboopanda","대숲판다",{acc:"scarf",ac:"#3fae5a",eye:"happy",ear:"leaf",ac2:1},3,"대나무를 한가득 먹고 쑥 자란 죽판이. 초록 목도리를 좋아해요."]]);
addEvo("lotusfrog",[["lotusflower","연꽃개굴",{acc:"flower",ac:"#ff8fc8"},2,"머리에 연꽃이 핀 연잎개굴. 비 오는 날 노래를 불러요."],
 ["pondking","연못왕개굴",{acc:"crown",c:"#2bbf6a",eye:"happy",g:.6},4,"연못의 모든 개구리를 다스리는 임금님 타몬. 개굴 소리가 아주 우렁차요."]]);
addEvo("hangang",[["hangangking","한강대왕",{acc:"crown"},3,"한강의 다리들을 모두 지키는 수달 임금님 타몬. 헤엄이 아주 빨라요."]]);
addEvo("robocong",[["roboking","로보킹",{ear:"antenna",ac:"#ff4d5e",acc:"glasses",ac2:"#3a2f5a"},3,"안경과 안테나를 단 로보콩. 계산을 아주 빨리 해요."],
 ["robospace","우주로보",{acc:"wings",ac:"#c8e6ff",ear:"antenna",em:.4,eye:"glow"},5,"우주를 여행할 수 있게 된 로봇 타몬. 별과 별 사이를 날아다녀요."]]);
addEvo("starfox",[["galaxyfox","은하여우",{acc:"wings",ac:"#e0d6ff",pat:"stars",eye:"glow",g:.6},4,"꼬리에 은하수가 흐르는 여우 타몬. 밤하늘을 달려요."]]);
addEvo("fennec",[["sandstormfox","모래폭풍귀",{tail:"zig",acc:"scarf",ac:"#ff5e3a",eye:"fierce",c:"#e09a50",pat:"stripes",pc:"#b86a2a"},3,"큰 귀로 모래바람을 일으키는 사막귀. 사막에서 길을 잃지 않아요."]]);
addEvo("eagle",[["skyeagle","하늘왕수리",{acc:"crown",eye:"fierce"},4,"구름보다 높이 나는 독수리 왕 타몬. 아주 멀리까지 볼 수 있어요."]]);
addEvo("bamboo",[["bamboochief","죽순대장",{ear:"leaf",acc:"scarf",ac:"#ffd23f",pat:"spots",pc:"#5fcf6f"},2,"쑥쑥 자란 죽녹이. 대숲 친구들을 모아 놀이를 해요."],
 ["bamboospirit","대숲신령",{acc:"crown",ear:"leaf",eye:"glow",g:.6,c:"#2f9a52"},5,"대나무숲 가장 깊은 곳에 사는 신령 타몬. 바람이 불면 대나무가 노래해요."]]);
addEvo("sciencebee",[["doctorbee","박사벌",{acc:"glasses",pat:"stripes",pc:"#3a2f5a",c:"#ffc21a"},2,"안경을 쓰고 실험을 좋아하게 된 과학벌. 꿀의 비밀을 연구해요."],
 ["rocketbee","로켓벌",{acc:"wings",ac:"#d6f0ff",tail:"flame",eye:"fierce"},5,"꼬리에서 불을 뿜으며 로켓처럼 나는 벌 타몬. 하늘 끝까지 날아가요."]]);
addEvo("heatcat",[["flamecat","불꽃냥",{tail:"flame",eye:"fierce",c:"#ff7a3a",pat:"stripes",pc:"#ffd23f"},2,"꼬리에 불꽃이 붙은 더위냥. 겨울에 옆에 있으면 아주 따뜻해요."],
 ["sunlion","태양사자",{acc:"crown",ear:"point",tail:"flame",em:.35,c:"#ff9a3a"},5,"태양처럼 빛나는 사자 타몬. 크게 울면 주위가 환해져요."]]);
addEvo("brushbird",[["painterbird","화가새",{acc:"hat",ac:"#ff6b81"},3,"베레모를 쓴 붓새. 꼬리 붓으로 하늘에 무지개를 그려요."]]);
addEvo("palbear",[["generalbear","큰곰장군",{acc:"hat",ac:"#7a3a2a",eye:"fierce"},4,"팔공산을 지키는 듬직한 곰 장군 타몬. 힘이 아주 세요."]]);
addEvo("jelly",[["seastar","별바다",{acc:"crown",em:.4},3,"밤바다를 환하게 밝히는 해파리 타몬. 광안대교처럼 알록달록 빛나요."]]);
addEvo("daruma",[["darumaking","다루왕",{acc:"crown",eye:"fierce"},3,"넘어져도 다시 일어나는 다루몽의 임금님. 절대 포기하지 않아요."]]);
addEvo("goldcat",[["silla","신라냥",{acc:"wings",ac:"#fff0b0",em:.3},4,"천 년 신라의 금관을 지키는 날개 고양이 타몬."]]);
