const art={"box": "art/box.webp", "eco": "art/eco.webp", "factory": "art/factory.webp", "film": "art/film.webp", "logo": "art/logo.svg", "machining-real": "art/machining-real.jpg", "magenta": "art/magenta.webp", "naru": "art/naru.webp", "note": "art/note.webp", "office": "art/office.webp", "ow-ai-black": "art/ow-ai-black.svg", "ow-ai-dark": "art/ow-ai-dark.svg", "ow-ai-light": "art/ow-ai-light.svg", "ow-ai-white": "art/ow-ai-white.svg", "ow-ax-black": "art/ow-ax-black.svg", "ow-ax-dark": "art/ow-ax-dark.svg", "ow-ax-light": "art/ow-ax-light.svg", "ow-ax-white": "art/ow-ax-white.svg", "ow-life-black": "art/ow-life-black.svg", "ow-life-dark": "art/ow-life-dark.svg", "ow-life-light": "art/ow-life-light.svg", "ow-life-white": "art/ow-life-white.svg", "ow-main-black": "art/ow-main-black.svg", "ow-main-dark": "art/ow-main-dark.svg", "ow-main-light": "art/ow-main-light.svg", "ow-main-white": "art/ow-main-white.svg", "ow-mark-black": "art/ow-mark-black.svg", "ow-mark-dark": "art/ow-mark-dark.svg", "ow-mark-light": "art/ow-mark-light.svg", "ow-mark-white": "art/ow-mark-white.svg", "ow-studio-black": "art/ow-studio-black.svg", "ow-studio-dark": "art/ow-studio-dark.svg", "ow-studio-light": "art/ow-studio-light.svg", "ow-studio-white": "art/ow-studio-white.svg", "play": "art/play.webp", "robot": "art/robot.webp", "server": "art/server.webp", "step-view": "art/step-view.webp", "upchemoa-search": "art/upchemoa-search.webp", "box-logo-on-dark": "logos/box-logo-on-dark.svg", "box-logo-on-light": "logos/box-logo-on-light.svg", "box-mark-on-dark": "logos/box-mark-on-dark.svg", "box-mark-on-light": "logos/box-mark-on-light.svg", "eco-logo-on-dark": "logos/eco-logo-on-dark.svg", "eco-logo-on-light": "logos/eco-logo-on-light.svg", "eco-mark-on-dark": "logos/eco-mark-on-dark.svg", "eco-mark-on-light": "logos/eco-mark-on-light.svg", "factory-logo-on-dark": "logos/factory-logo-on-dark.svg", "factory-logo-on-light": "logos/factory-logo-on-light.svg", "factory-mark-on-dark": "logos/factory-mark-on-dark.svg", "factory-mark-on-light": "logos/factory-mark-on-light.svg", "life-logo-on-dark": "logos/life-logo-on-dark.svg", "life-logo-on-light": "logos/life-logo-on-light.svg", "life-mark-on-dark": "logos/life-mark-on-dark.svg", "life-mark-on-light": "logos/life-mark-on-light.svg", "magenta-logo-on-dark": "logos/magenta-logo-on-dark.svg", "magenta-logo-on-light": "logos/magenta-logo-on-light.svg", "magenta-mark-on-dark": "logos/magenta-mark-on-dark.svg", "magenta-mark-on-light": "logos/magenta-mark-on-light.svg", "naru-logo-on-dark": "logos/naru-logo-on-dark.svg", "naru-logo-on-light": "logos/naru-logo-on-light.svg", "naru-mark-on-dark": "logos/naru-mark-on-dark.svg", "naru-mark-on-light": "logos/naru-mark-on-light.svg", "note-logo-on-dark": "logos/note-logo-on-dark.svg", "note-logo-on-light": "logos/note-logo-on-light.svg", "note-mark-on-dark": "logos/note-mark-on-dark.svg", "note-mark-on-light": "logos/note-mark-on-light.svg", "play-logo-on-dark": "logos/play-logo-on-dark.svg", "play-logo-on-light": "logos/play-logo-on-light.svg", "play-mark-on-dark": "logos/play-mark-on-dark.svg", "play-mark-on-light": "logos/play-mark-on-light.svg", "qalt-logo-on-dark": "logos/qalt-logo-on-dark.svg", "qalt-logo-on-light": "logos/qalt-logo-on-light.svg", "qalt-mark-on-dark": "logos/qalt-mark-on-dark.svg", "qalt-mark-on-light": "logos/qalt-mark-on-light.svg", "run-logo-on-dark": "logos/run-logo-on-dark.svg", "run-logo-on-light": "logos/run-logo-on-light.svg", "run-mark-on-dark": "logos/run-mark-on-dark.svg", "run-mark-on-light": "logos/run-mark-on-light.svg", "studio-logo-on-dark": "logos/studio-logo-on-dark.svg", "studio-logo-on-light": "logos/studio-logo-on-light.svg", "studio-mark-on-dark": "logos/studio-mark-on-dark.svg", "studio-mark-on-light": "logos/studio-mark-on-light.svg", "tok-logo-on-dark": "logos/tok-logo-on-dark.svg", "tok-logo-on-light": "logos/tok-logo-on-light.svg", "tok-mark-on-dark": "logos/tok-mark-on-dark.svg", "tok-mark-on-light": "logos/tok-mark-on-light.svg", "existing-baby": "originals/existing-baby.png", "existing-box": "originals/existing-box.svg", "existing-janggi": "originals/existing-janggi.png", "existing-magenta": "originals/existing-magenta.jpg", "existing-money": "originals/existing-money.png", "existing-note": "originals/existing-note.png", "existing-qalt": "originals/existing-qalt.svg", "existing-run": "originals/existing-run.svg", "existing-tale": "originals/existing-tale.svg", "existing-tales": "originals/existing-tales.png", "existing-tok": "originals/existing-tok.svg"};
;
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const email='contact@optiwork.co.kr', company='https://optiwork.co.kr', gh='https://github.com/kea9997/', store='https://play.google.com/store/apps/details?id=', yt='https://www.youtube.com/';
const paths={
 right:'M4 12h16M13 5l7 7-7 7',left:'M20 12H4m7 7-7-7 7-7',up:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',play:'M8 5v14l11-7z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',chev:'M6 9l6 6 6-6',copy:'M9 8h12v13H9zM15 5V3H3v12h3',leaf:'M4 20C-1 2 13 6 21 2c1 14-6 20-17 18Zm-1 2 12-12',heart:'M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z',star:'m12 2 2.9 6.4 7.1 1-5.2 4.9L18 21l-6-3.4L6 21l1.2-6.7L2 9.4l7.1-1Z',bars:'M4 9v6m4-10v14m4-17v20m4-16v12m4-9v6',rew:'M4 10a8 8 0 1 1 2 8M4 4v6h6'
};
const ic=(name='right',size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const pic=(a,alt='',cls='')=>`<img class="${cls}" src="${art[a]}" alt="${alt}">`;
const go=(link,label,cls='cta')=>`<a href="${link}" class="${cls}" target="_blank" rel="noopener noreferrer">${label} ${ic('up',18)}</a>`;
const jump=(link,label,cls='cta')=>`<a class="${cls}" href="#${link}">${label} ${ic()}</a>`;
const ask=(label='도입 상담하기',subject='기업 AX 도입',cls='cta')=>`<button class="${cls}" data-contact="${subject}">${label} ${ic('up',19)}</button>`;
const number=i=>String(i+1).padStart(2,'0');
const groups=['전체','기업 솔루션','AI · 기술','크리에이티브','소비자 서비스'];
const brands=[
 ['factory','FactoryBrain',1,'생산·품질·재고를 잇는 MES와 ERP','factory'],
 ['qalt','QALT',2,'내 장비에서 실행하는 로컬 AI',''],
 ['tok','TokSpeed',2,'AI 모델과 하드웨어 성능 비교',''],
 ['run','RunBeta',2,'안드로이드 실기기 테스트',''],
 ['studio','OPTIWORK Studio',3,'제품과 브랜드를 위한 영상 제작','film'],
 ['naru','NARU',3,'단편소설과 참여형 추리 이야기','naru'],
 ['magenta','마젠타 스테이션',3,'애니메이션 뮤직비디오 채널','magenta'],
 ['note','FindMyNote',4,'노트북 비교와 영상 리뷰','note'],
 ['box','반품마스터',4,'반품 상품과 새 제품 가격 비교','box'],
 ['eco','에코노트북',4,'다시 쓰는 중고·리퍼 노트북','eco'],
 ['play','OPTIWORK Play',4,'장기부터 작은 독립 게임까지','play'],
 ['life','OPTIWORK Life',4,'육아와 가계부를 위한 생활 앱','']
];
const logo=`<a href="#home" class="logo" aria-label="옵티웍 홈">${pic('ow-main-dark','OPTIWORK')}</a>`;
const nav=`<a href="#field/ax">AX 전체</a><a href="#solutions">기업 솔루션</a><a href="#process">도입 과정</a><a href="#brands">브랜드</a><a href="#projects">프로젝트</a><a href="#about">회사 소개</a>`;
const businessHeader=()=>`<div class="wrap row">${logo}<nav>${nav}</nav><div class="row tools">${ask('프로젝트 문의','기업 AX 도입','consult')}<button class="hamb" data-menu aria-label="메뉴 열기">${ic('menu',25)}</button></div></div>`;
function footer(i){
 const next=adjacent(i,1),prev=adjacent(i,-1);
 if(prev[0]===next[0])return `<div class="wrap switch row">${parentLink(fieldOfBrand(brands[i][0]))}${jump(next[0],next[1],"link")}</div>`+fieldFooter();
 return `${i<0?'':`<div class="switch wrap row"><a aria-label="이전 브랜드 ${prev[1]}" href="#${prev[0]}">${ic('left')} <span>${prev[1]}</span></a><a href="#${fieldHref(fieldOfBrand(brands[i][0]))}">${ic('grid',18)}${fieldOfBrand(brands[i][0]).name} 전체</a>${jump(next[0],'<span>'+next[1]+'</span><b class="sr">다음 브랜드 '+next[1]+'</b>','')}</div>`}
 <div class="foot"><div class="wrap"><div class="row">${logo}<nav>${directoryLinks}</nav></div><div class="row legal"><span>© OPTIWORK</span><a href="mailto:${email}">${email}</a><div>${go(company+'/privacy','개인정보처리방침','')}${go(company+'/terms','이용약관','')}</div></div></div></div>`
}
const slides=[
 ['robot','제조 AX','제조 현장과 경영을<br>하나로 연결합니다','중소·중견기업의 수주부터 생산, 품질, 출하까지.<br>현장에 맞는 MES·ERP와 AI 자동화를 구축합니다.','MES·ERP 구축','연동 시연 보기'],
 ['office','업무 자동화','도면에서 견적까지<br>반복 업무를 줄입니다','도면을 보고 치수를 옮기거나 견적서를 다시 쓰는 일.<br>우리 회사 양식에 맞춰 필요한 단계부터 자동화합니다.','맞춤형 소프트웨어','가공 견적 살펴보기'],
 ['server','기업용 AI','쌓여 있는 문서에서<br>업무의 답을 찾습니다','작업표준서와 검사 기록을 사내 AI로 검색합니다.<br>보안 요건에 따라 내부 서버에서 실행하는 방식도 설계합니다.','기업용 AI 도입','로컬 AI 살펴보기']
];
function stage(i){
 const [artId,type,h,desc,subject,act]=slides[i];
 return `${pic(artId,'','back')}<div class="wrap intro">
 <div class="eyeline">중소·중견기업을 위한 AX</div>
 <h1>${h}<em>.</em></h1><p>${desc}</p>
 <div class="actions">${ask('도입 상담하기',subject)}${i===0?`<button class="demolink" data-demo><i>${ic('play',17)}</i>${act}</button>`:i===1?go('https://xn--o39aum6g720h.com/',act,'link'):jump('qalt',act,'link')}</div></div>`
}
const solutionData=[
 ['factory','MES · ERP','제조 통합 관리','작업지시와 생산 실적, 품질 검사, 출하를 같은 주문번호로 추적합니다.','factory','FactoryBrain 보기'],
 ['office','CUSTOM SOFTWARE','맞춤형 소프트웨어','엑셀과 수기로 반복하는 견적, 발주, 정산을 회사 양식 그대로 자동화합니다.','custom','자동화 범위 보기'],
 ['server','ENTERPRISE AI','사내 AI 구축','기술 문서와 업무 매뉴얼을 검색하고 답변의 근거까지 확인할 수 있게 설계합니다.','ai','AI 구축 방식 보기']
];
const tools=[
 ['machining-real','가공견적.com','도면을 바탕으로 가공 비용 검토','https://xn--o39aum6g720h.com/'],
 ['step-view','OPTIWORK CAD','STEP 모델과 DWG 도면 확인',company+'/cad'],
 ['upchemoa-search','업체모아','공정·설비·지역별 협력사 검색','https://find.optiwork.co.kr/']
];
const steps=[['업무 진단','현장 담당자와 함께 업무 순서, 사용 중인 프로그램, 중복 입력 지점을 확인합니다.','업무 흐름도와 개선 목록'],['범위 설계','먼저 적용할 공정을 고르고 기존 ERP에서 주고받을 항목과 권한을 정합니다.','구축 범위와 연동 설계'],['시범 적용','실제 주문 한 건을 기준으로 입력부터 출하까지 시험하고 예외 상황을 점검합니다.','시범 화면과 검증 결과'],['운영 전환','담당자별 사용법을 교육하고 현장 피드백을 받아 다음 적용 범위를 정합니다.','운영 매뉴얼과 교육']];
function business(){
 return `<section class="hero"><div id="stage" aria-live="polite">${stage(0)}</div>
 <div class="wrap row herofoot"><div class="switches">${slides.map((s,i)=>`<button data-slide="${i}" aria-pressed="${i===0}"><span>${number(i)}</span>${s[1]}</button>`).join('')}</div>
 <div class="arrows"><button data-dir="-1" aria-label="이전 장면">${ic('left')}</button><button data-dir="1" aria-label="다음 장면">${ic()}</button></div></div></section>
 <section class="wrap section" id="solutions"><div class="sectiontitle"><div><small>SOLUTIONS</small><h2>기업 솔루션</h2></div>${ask('우리 회사에 맞는 솔루션 문의','기업 솔루션','link')}</div>
 <div class="three">${solutionData.map(([a,en,title,desc,key,act],i)=>`<article class="service"><figure>${pic(a)}${i===0?identity("factory",{cls:"service-id"}):""}</figure><div><small>${en}</small><h3>${title}</h3><p>${desc}</p>${i===0?jump(key,act,'link'):`<button class="link" data-detail="${key}">${act}${ic()}</button>`}</div></article>`).join('')}</div>
 <div class="toolgrid">${tools.map(([a,name,desc,url])=>go(url,pic(a)+`<span>${name}<sub>${desc}</sub></span>`,'tool')).join('')}</div>
 <div class="training row"><div><h3>기업 IT 지원과 AI 실무 교육</h3><p>담당자가 매일 쓰는 문서와 엑셀 양식으로 자동화 방법을 함께 실습합니다.</p></div>${ask('교육 문의','기업 IT 지원 · AI 실무 교육','link')}</div><div class="ownlink">${jump('projects/ow','옵티웍 프로젝트 '+count4('ow')+'개 보기','link')}</div></section>
 <section id="process"><div class="section wrap flow"><div><small>IMPLEMENTATION</small><h2>도입 과정</h2><p>먼저 한 공정에서 검증한 뒤<br>현장에 맞춰 적용 범위를 넓힙니다.</p>${ask('첫 미팅 문의','도입 범위 검토','link')}</div>
 <div>${steps.map(([name,desc,result],i)=>`<details ${i?'':'open'}><summary><span>${number(i)}</span>${name}<i>+</i></summary><p>${desc}</p><strong>${ic('check',18)} ${result}</strong></details>`).join('')}</div></div></section>
 <section id="about" class="wrap section flow"><div><small>ABOUT OPTIWORK</small><h2>옵티웍은</h2></div><div><h3>기업이 일하는 방식에 맞춰<br>소프트웨어를 만듭니다.</h3><p>공장에서는 다음 작업을 확인하고, 사무실에서는 납기를 판단합니다. 서로 다른 팀이 같은 데이터를 보고 일하도록 현장 시스템과 경영 시스템을 잇습니다.</p><p>기업 솔루션에서 출발한 옵티웍의 기술과 제작 경험은 AI 도구, 영상과 이야기, 일상의 앱으로 이어집니다.</p>${jump('brands','옵티웍 브랜드 전체 보기','link')}</div></section>
 <section class="endcap">${pic('server','','back')}<div class="wrap row"><h2>가장 먼저 바꾸고 싶은<br>업무를 들려주세요.</h2>${ask('프로젝트 문의하기')}</div></section>`;
}
// Corporate logo and independent brand artwork have separate asset keys.
const darkIdentity=new Set(['qalt','tok','run','studio','naru','magenta','play']);
function identity(id,{mark=false,dark=darkIdentity.has(id),decorative=false,cls=''}={}){
 const b=brands.find(x=>x[0]===id);
 return pic(id+'-'+(mark?'mark':'logo')+'-on-'+(dark?'dark':'light'),decorative?'':b[1],(mark?'brand-mark':'brand-logo')+' '+cls)
}
function tiles(n){
 return brands.map(([id,name,cat,desc,img],i)=>n&&cat!==n?'':`<a class="tile t-${id}" href="#${id}"><div class="brand-panel">${identity(id,{decorative:true})}</div><h3>${name} ${ic()}</h3><p>${desc}</p><span class="tile-num">프로젝트 ${count4(id)}개${LIBRARIES[id]?' · 작품 '+LIBRARIES[id].length+'편':''}</span></a>`).join('')
}
function directory(n){
 return `<section class="wrap section directory"><small>OPTIWORK BRANDS</small><div class="directoryhead"><h1>브랜드</h1><div class="jump4">${jump('projects','전체 프로젝트','link')}${jump('domains','서비스 주소','link')}</div></div><div class="filters">${groups.map((g,i)=>`<button data-filter="${i}" aria-pressed="${i===n}">${g}</button>`).join('')}</div><a href="#projects/ow" id="parent-index" ${n>1?'hidden':''}><span>OPTIWORK</span> 본사 프로젝트 ${count4("ow")}개 ${ic()}</a><div class="three" id="tiles">${tiles(n)}</div></section>`
}
function simulator(){
 return `<div class="sim"><small>FACTORYBRAIN　/　가상 주문 시연</small><h2 id="modalTitle">주문 한 건이 출하되기까지</h2><p>기어 100개를 주문받아 98개를 생산하고 90개가 검사를 통과했습니다. 출하 수량을 바꿔 보세요.</p>
 <div class="readouts"><div>ERP · 수주<b>100</b></div><div>MES · 생산<b>98</b></div><div>품질 · 합격<b>90</b></div></div>
 <label for="ship">출하 수량 <b id="qty">60개</b></label><input type="range" min="0" max="90" value="60" id="ship">
 <div class="readouts result" aria-live="polite"><div>출하 가능 재고<b id="stock">30개</b></div><div>남은 주문<b id="pending">40개</b></div></div>
 <p>남은 주문 중 10개는 추가 합격이 필요합니다. 위 수치는 업무 연동 방식을 설명하기 위한 예시입니다.</p><div class="actions">${ask('구축 문의','FactoryBrain')}<button class="link" id="resetSim">초기화 ${ic('rew',16)}</button></div></div>`
}
function contact(subject){
 return `<small>CONTACT OPTIWORK</small><h2 id="modalTitle">프로젝트 문의</h2><p>아래 내용을 메일 앱으로 옮겨드립니다. 수신자와 내용을 확인한 뒤 직접 보내주세요.</p>
 <label for="topic">문의 분야</label><input id="topic" maxlength="60" value="${subject}">
 <label for="message">상담 내용</label><textarea id="message" maxlength="800" rows="4" placeholder="현재 업무와 해결하고 싶은 문제를 알려주세요."></textarea>
 <a href="mailto:${email}" id="compose" class="cta">메일 앱 열기 ${ic('up')}</a>
 <button class="copy" id="copy" aria-live="polite">${email} ${ic('copy',17)} 주소 복사</button>`
}
;
'use strict';
const prodLink=(title,body,url,action)=>`<article><h3>${title}</h3><p>${body}</p>${go(url,action,'link')}</article>`;
const videos=[
 ['01','ROG 제피러스 360°','shorts/0DBZmgc6UkI','비공식 3D 콘셉트'],
 ['02','ASUS 엑스퍼트북 울트라','watch?v=aQVWDZ0ZYA4','제품 리뷰'],
 ['03','M5 맥북 프로 vs 에어','shorts/i38lQzHggjE','비교 쇼츠'],
 ['04','젠북 A14','shorts/LAoTliSeM3A','제품 쇼츠']
];
const reel=()=>videos.map(([n,name,url,form])=>go(yt+url,`<span>${n}</span><b>${name}</b><span>${form}</span>`,'reel')).join('');
const noteTypes=[['매일 들고 다녀요','가방 속 무게부터','본체와 충전기를 합친 무게, 배터리 사용 시간, 화면 밝기를 먼저 확인하세요.','젠북 A14 영상',3],['일할 때 써요','화면과 연결 단자부터','문서를 나란히 놓을 수 있는 화면 비율과 외부 모니터 연결 방식, 키보드 배열을 확인하세요.','엑스퍼트북 리뷰',1],['영상을 편집해요','편집 프로그램부터','사용하는 코덱의 하드웨어 가속, 메모리 용량과 긴 작업에서의 발열을 비교하세요.','맥북 프로 vs 에어',2]];
const apps=[
 ['가계부AI','수입과 지출을 한눈에','오늘 쓴 돈을 기록하고 어떤 항목에 지출이 모이는지 확인하세요.','com.optiwork.moneyledger','이번 달 지출','₩ 824,000',[['식비','360,000'],['교통','154,000'],['생활','310,000']]],
 ['베이비 라이프','함께 돌보는 하루','수유와 수면, 기저귀 교체 시간을 남겨 다음에 아이를 돌볼 사람이 이어서 볼 수 있게 해요.','kr.co.optiwork.babyjournal','오늘의 기록','아기의 하루',[['수유','08:20'],['기저귀','09:10'],['낮잠','10:05']]]
];
const story=[
 ['마지막 배','나루에 남은 등불은 두 개였다. 뱃사공은 강물에 불빛이 비치는 배에는 절대 타지 말라고 했다. 왼쪽 배 아래에서만 금빛이 일렁였다.','왼쪽 배에 탄다','오른쪽 배에 탄다'],
 ['물속의 나루','노가 잠기자 별들이 발밑에서 빛났다. 나루는 점점 머리 위로 멀어졌다. 그제야 깨달았다. 강물에 비친 쪽이 진짜 세상이었다.'],
 ['새벽의 손님','배가 강 한가운데 이르자 왼쪽 등불은 물속으로 가라앉았다. 뱃사공이 젖은 장부에서 당신의 이름을 지웠다. “오늘은 무사히 돌아가시오.”']
];
function storyView(i){
 return `<small>나루　·　짧은 이야기</small><h2 id="modalTitle">${story[i][0]}</h2><p>${story[i][1]}</p><div class="actions">${i?`<button class="link" data-story="0">다시 읽기 ${ic('rew',16)}</button>${go('https://play.talenaru.com/','사건나루 열기')}`:story[0].slice(2).map((t,n)=>`<button class="cta" data-story="${n+1}">${t}</button>`).join('')}</div>`
}
function phone(i){
 const [title,headline,desc,id,cap,amount,rows]=apps[i];
 return `<div class="phone phone-${i}"><div class="ear"></div><div class="row"><strong>${pic(i?'existing-baby':'existing-money','', 'old-icon')}${title}</strong>${ic('heart')}</div><div class="pdisplay"><p>${cap}</p><h3>${amount}</h3>${i?'<div class="flower">✿</div>':'<div class="pie"></div>'}</div>${rows.map(([k,v])=>`<div class="item"><i></i>${k}<b>${v}</b></div>`).join('')}<div class="handle"></div></div>`
}
function lifeView(i){
 const [title,headline,desc,id]=apps[i];
 return `<section><h2>${headline}</h2><p>${desc}</p><div class="actions">${go(store+id,title+' 다운로드')}${ask('앱 고객지원',title+' 이용 문의','link')}</div></section><figure>${phone(i)}<figcaption>예시 화면</figcaption></figure>`
}
const device=v=>`<article><div class="sensors"></div><div class="dotlogo">${pic('existing-run')}</div><b>${v}</b><div class="bar"><i></i></div><div class="status">테스트 대기</div><div class="handle"></div></article>`;
const guides=['그래픽카드의 메모리 용량과 운영체제를 확인한 뒤, 실행할 모델의 크기와 지원 환경을 비교하세요.','동시 사용 인원과 필요한 응답 속도를 정하고, 서버의 GPU 구성과 사내 데이터 접근 범위를 확인하세요.'];
const pages={
 factory:()=>`<div class="factory">
 <section class="draft"><div class="wrap"><div class="cross">+</div><div><small>MANUFACTURING　 /　 MES + ERP</small><h1 class="word">${identity('factory')}</h1><h2>주문에서 출하까지,<br>하나의 생산 기록으로.</h2><p>수주번호로 생산 실적과 검사 결과를 추적하고<br>지금 출하할 수 있는 수량을 확인하세요.</p><div class="actions"><button class="cta" data-demo>주문 흐름 시연 ${ic('play')}</button>${ask('구축 상담','FactoryBrain','link')}</div></div>
 <figure>${pic('factory','정밀 가공한 금속 기어')}<span>GEAR　 /　 P–104</span><i></i><figcaption>LOT　#A–001　 ·　 예시 부품</figcaption></figure></div></section>
 <section class="wrap chain">${[['ERP','수주 · 자재','주문 수량과 납기를 기준으로 자재 소요량을 살핍니다.'],['MES','생산 · 검사','공정별 생산량과 검사 수량을 기록하고 불량 원인을 추적합니다.'],['AI','작업 문서 검색','AutoRAG로 작업표준서와 검사 기준에서 근거를 찾는 방식을 살펴보세요.']].map(([t,h,d],i)=>`<article><small>${number(i)}　/　${t}</small><h3>${h}</h3><p>${d}</p>${i===2?go(gh+'factorybrain-autorag','AutoRAG 저장소','link'):''}</article>`).join('')}</section></div>`,
 qalt:()=>`<div class="qalt"><section class="waves"><canvas aria-hidden="true" id="waves"></canvas><div class="wrap">
 <small>LOCAL AI RUNTIME</small><h1 class="word">${identity('qalt')}</h1><h2>AI를 내 장비 위에서.</h2><p>PC와 사내 서버에서 언어 모델을 실행하는 로컬 AI 런타임.</p><div class="actions">${go(gh+'QALT','GitHub 열기')}${jump('tok','성능 비교','link')}</div></div></section>
 <section class="wrap qcheck"><div><small>BEFORE YOU RUN</small><h3>실행 전 준비하기</h3></div><div><div class="seg"><button data-q="0" aria-pressed="true">개인 PC</button><button data-q="1" aria-pressed="false">사내 서버</button></div><p id="guide" aria-live="polite">${guides[0]}</p>${go('https://llm.optiwork.co.kr/','로컬 LLM GPU 비교','link')}</div></section></div>`,
 tok:()=>`<div class="tok"><section class="wrap">
 <div class="trackhead"><b>///</b><small>INFERENCE BENCHMARK</small>${go('https://tokspeed.dev/','벤치마크 열기','link')}</div>
 <h1 class="word">${identity('tok')}</h1><div class="dash"><div><h2>같은 문장, <br>다른 속도.</h2><p>하드웨어와 모델에 따라 답변 속도가 얼마나 달라질까요? 초당 생성 토큰 수로 비교해 보세요.</p>${go('https://tokspeed.dev/','실측 데이터 보기')}</div>
 <div class="bench"><div class="row"><small>TIME TO GENERATE</small><span>예시 계산기</span></div>
 <label for="tokens">출력 토큰 <b id="tokenCount">512</b></label><input id="tokens" type="range" min="128" max="2048" step="128" value="512">
 <div id="benchResult" aria-live="polite"></div><p>첫 토큰까지의 대기 시간을 제외한 가상 속도입니다.</p></div></div></section>
 <div class="tape">TOKENS PER SECOND　 ///　 LOCAL AI　 ///　 GPU　 ///　 BENCHMARKS　 ///　 TOKENS PER SECOND　 ///　 LOCAL AI　 ///　 GPU　 ///</div></div>`,
 run:()=>`<div class="run"><section class="wrap">
 <div><small>ANDROID　 /　 DEVICE TESTING</small><h1 class="word">${identity('run')}</h1><h2>출시 전, 실기기에서<br>한 번 더.</h2><p>안드로이드 기기별 실행 결과를 비교하고<br>문제가 생긴 환경을 좁혀 보세요.</p>
 <div class="actions"><button class="cta" id="runQA">모의 테스트 시작 ${ic('play')}</button>${go(company+'/testdock','서비스 보기','link')}</div></div>
 <div class="devices">${['Android 13','Android 14','Android 15'].map(device).join('')}</div></section>
 <div class="report"><div class="wrap row"><div><small>TEST REPORT　 /　 가상 시연</small><h3 id="qaResult" aria-live="polite">테스트를 시작하면 예시 결과가 나타납니다.</h3></div>${ask('테스트 문의','RunBeta 실기기 테스트','link')}</div></div></div>`,
 studio:()=>`<div class="studio"><section class="movie">${pic('film','','back')}<div class="wrap"><small><i></i> FILM　 /　 MOTION DESIGN</small><h1 class="word">${identity('studio')}</h1><p>제품의 쓰임을 한 장면에.<br>기업과 브랜드를 위한 제품 영상과 3D 콘텐츠를 만듭니다.</p><div class="actions"><button class="cta" data-scroll="works">제작물 보기 ${ic('down')}</button>${ask('영상 제작 문의','스튜디오 영상 제작','link')}</div></div><div class="timecode">01　 /　 24 FPS　　 00:00:00:01</div></section>
 <section id="works" class="wrap"><small>SELECTED WORK　 /　 FINDMYNOTE</small><h2>제품 영상</h2>${reel()}${jump('note','FindMyNote 둘러보기','link')}</section></div>`,
 naru:()=>`<div class="naru"><section class="river">${pic('naru','','back')}<div class="wrap"><h1 class="word">${identity('naru')}</h1><h2>한 편의 이야기를<br>건너는 시간</h2><p>어떤 밤에는 읽고, 어떤 밤에는 직접 결말을 골라 보세요.</p><button class="cta" data-story="0">짧은 이야기 시작하기 ${ic()}</button></div></section>
 <section class="wrap shelves">${prodLink(pic('existing-tales','','old-icon')+'TaleNaru','한국어와 영어로 읽고 듣는 단편소설 서재.','https://talenaru.com/ko/','서재에 들어가기')}${prodLink('사건나루','단서와 증언을 따라 사건의 진실을 찾는 추리극.','https://play.talenaru.com/','사건을 선택하기')}</section></div>`,
 magenta:()=>`<div class="magenta"><section>${pic('magenta','','back')}<div class="wrap"><small>${ic('bars',27)} ANIMATION MUSIC VIDEO</small>
 <h1 class="word">${identity('magenta')}</h1><h2>마젠타 스테이션</h2><p>한 곡의 음악을 한 편의 애니메이션으로.</p>
 ${go(yt+'watch?v=jmGI-3MQUG4',ic('play',17)+' YouTube에서 MV 보기')}</div></section>
 <div class="track"><div class="wrap">${pic('existing-magenta','','station-avatar')}<div><small>FEATURED MV　 /　 01</small><h3>지구가 망해도 밥은 줘야지</h3></div>${jump('studio','영상 제작 문의','link')}</div></div></div>`,
 note:()=>`<div class="note"><section class="wrap">
 <div class="issue"><small>LAPTOP GUIDE</small><b>리뷰　 /　 비교　 /　 구매 가이드</b>${go(yt+'@FindMyNote','YouTube','link')}</div>
 <h1 class="word">${identity('note')}</h1><div class="editorial">${pic('note','두 대의 노트북')}<div><small>01　 /　 BUYING GUIDE</small><h2>어떤 노트북이<br>잘 맞을까요?</h2><div class="choices">${noteTypes.map(([t],i)=>`<button data-pick="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div id="recommend" aria-live="polite"></div></div></div>
 <div class="row noteout"><h3>직접 비교해 보세요.</h3>${go('https://findmynote.com/','FindMyNote 바로가기')}</div></section></div>`,
 box:()=>`<div class="box"><section class="wrap"><div>${identity('box')}<h1>반품 상품,<br><span>얼마나 아낄까?</span></h1><p>새 제품과 반품 상품의 최종 결제 금액을 비교해 보세요.</p>
 <div class="actions">${go('https://banpum.optiwork.co.kr/','반품 상품 찾기')}${go('https://xn--o80bm5r84ax63ci8b.com/','반품노트북','link')}</div></div>${pic('box','열린 택배 상자와 할인 기호')}</section>
 <div class="wrap cost"><div><small>가격 차이 계산기</small><h2>두 가격을 입력해 보세요.</h2><p>배송비와 할인을 반영한 금액으로 비교하세요.</p></div><div class="amounts"><label>새 제품 <input type="text" inputmode="numeric" maxlength="13" value="1,200,000" id="price"> 원</label><label>반품 상품 <input type="text" inputmode="numeric" maxlength="13" value="948,000" id="offer"> 원</label><div id="savings" aria-live="polite"></div></div></div>`,
 eco:()=>`<div class="eco"><section class="workshop"><div>${identity('eco')}<h1>다시, 오래<br>쓸 수 있도록.</h1><p>중고·리퍼 노트북의 두 번째 주인을 위해<br>외관부터 배터리까지 꼼꼼히 살핍니다.</p><div class="actions"><button class="cta" data-scroll="checklist">검수 항목 보기 ${ic('down')}</button>${ask('제품 문의','에코노트북 제품','link')}</div></div>${pic('eco','작업대에서 노트북 내부를 확인하는 모습')}</section>
 <section class="wrap audit" id="checklist"><div><small>INSPECTION NOTES</small><h2>구매 전 체크리스트</h2><p>제품 설명과 사진에서 확인한 항목을 표시해 보세요.</p><strong id="checked" aria-live="polite">0 / 4 확인</strong></div><div>${[['외관과 힌지','모서리 찍힘과 화면을 여닫을 때의 흔들림'],['화면과 키보드','불량 화소, 밝기, 키 입력과 터치패드 작동'],['배터리와 충전','설계 용량 대비 잔여 용량과 충전기 구성'],['기능과 보증','연결 단자 작동, 교환 기간과 보증 조건']].map(([t,d])=>`<label><input type="checkbox"><span><b>${t}</b>${d}</span></label>`).join('')}</div></section></div>`,
 play:()=>`<div class="play"><section class="arcade">${pic('play','','back')}<div class="wrap"><h1 class="word">${identity('play')}</h1><h2>한 판 더 할까요?</h2><p>별이 가운데에 왔을 때 버튼을 눌러 보세요.</p><button class="cta" id="start">미니게임 시작 ${ic('play')}</button></div></section>
 <div class="wrap games"><article><small>BOARD　/　01</small><h3>${pic('existing-janggi','','old-icon')}장기 코치 AI</h3><p>한 수씩 복기하며 내 대국을 돌아보세요.</p>${go(store+'kr.janggi.coach.ai','Google Play 열기','link')}</article><article><small>INDIE　/　개발 프로젝트</small><h3>첫 삽 · 우주 한입 · Arcane Bounce</h3><p>새로운 규칙을 실험하는 옵티웍의 독립 게임 프로젝트입니다.</p></article></div></div>`,
 life:()=>`<div class="life"><section class="wrap"><div class="lifetitle">${identity('life')}<h1>매일의 기록이<br>조금 더 가볍게.</h1>
 <div class="seg">${apps.map(([t],i)=>`<button data-life="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div><div id="appView" aria-live="polite">${lifeView(0)}</div></section></div>`
};

;
const CATALOG=[{"id":1,"b":"ow","s":"info","n":"옵티웍","k":"기업","d":"기업용 소프트웨어 구축과 업무 자동화 서비스를 소개합니다.","links":[["https://optiwork.co.kr/","회사 홈페이지"]]},{"id":2,"b":"ow","s":"info","n":"기업 AX 전환·맞춤 개발","k":"서비스","d":"반복 입력이 많은 공정을 찾고 기존 시스템에 맞춰 업무 흐름을 설계합니다.","links":[["https://ax.optiwork.co.kr/enterprise","구축 안내"],["https://ax.optiwork.co.kr/automation-examples","자동화 사례"]]},{"id":3,"b":"ow","s":"info","n":"기업 IT 운영지원","k":"서비스","d":"업무용 PC와 사내 네트워크를 점검하고 운영 환경을 정비합니다.","links":[["https://ax.optiwork.co.kr/it-care","지원 내용"]]},{"id":4,"b":"ow","s":"past","n":"AI로 뚝딱","k":"교육","d":"자동화 실습을 거쳐 직접 앱을 만들어 보는 모임입니다.","links":[]},{"id":5,"b":"ow","s":"live","n":"업체모아","k":"웹","d":"지역과 공정, 보유 설비를 기준으로 제조 협력사를 찾습니다.","links":[["https://find.optiwork.co.kr/","협력사 찾기"]]},{"id":6,"b":"ow","s":"live","n":"가공견적.com","k":"웹","d":"도면의 재질과 치수를 입력해 CNC 가공 참고 견적을 확인합니다.","links":[["https://xn--o39aum6g720h.com/","견적 검토하기"]]},{"id":7,"b":"ow","s":"live","n":"OPTIWORK CAD","k":"Android","d":"현장에서 DWG·DXF 도면의 길이를 재고 STEP 모델을 살펴보세요.","links":[["https://play.google.com/store/apps/details?id=kr.co.optiwork.cadviewer.native","Google Play"],["https://ax.optiwork.co.kr/cad","기능과 샘플"]]},{"id":8,"b":"ow","s":"dev","n":"OPTIWORK CAD · Windows","k":"PC","d":"데스크톱에서 도면을 편집하고 반복 작업을 자동화하는 버전입니다.","links":[]},{"id":9,"b":"ow","s":"dev","n":"PlateFoundry","k":"CAD","d":"스캔한 판재 도면을 읽어 CAD로 다시 그리는 도구입니다.","links":[]},{"id":10,"b":"ow","s":"dev","n":"페이퍼데스크","k":"Windows","d":"여러 형식의 사무 문서를 한 화면에서 다루는 작업 공간입니다.","links":[]},{"id":11,"b":"ow","s":"dev","n":"찍고완료","k":"Android","d":"현장에서 촬영한 사진을 표와 보고서로 정리합니다.","links":[]},{"id":12,"b":"ow","s":"dev","n":"StudioPick","k":"사진관","d":"사진관 고객이 앨범에 넣을 컷을 고르고 배치를 결정하는 도구입니다.","links":[]},{"id":13,"b":"ow","s":"dev","n":"한조","k":"Android","d":"두 명씩 운행하는 대리운전 팀의 이동과 정산을 기록합니다.","links":[]},{"id":14,"b":"ow","s":"live","n":"아이디어 성적표","k":"웹","d":"사업 아이디어의 고객, 시장과 위험 요인을 검토해 보세요.","links":[["https://idea.optiwork.co.kr/","아이디어 분석"]]},{"id":15,"b":"ow","s":"code","n":"ai-blog","k":"GitHub","d":"AI 관련 글을 발행하는 블로그 프로젝트입니다.","links":[["https://github.com/kea9997/ai-blog","저장소 보기"]]},{"id":16,"b":"ow","s":"dev","n":"바이브 코딩 용어사전","k":"웹","d":"코딩을 시작할 때 막히는 용어를 쉬운 문장으로 설명합니다.","links":[]},{"id":17,"b":"ow","s":"dev","n":"도면·STEP 치수 검토","k":"CAD","d":"구멍별 가공 공임을 검토하고 도면과 입체 모델의 불일치를 찾습니다.","links":[]},{"id":18,"b":"ow","s":"info","n":"견적 메일 접수 자동화","k":"업무 시연","d":"이메일로 받은 도면과 견적 요청을 한 화면에서 검토하는 흐름입니다.","links":[["https://ax.optiwork.co.kr/quote-workflow/console","콘솔 시연"],["https://ax.optiwork.co.kr/quote-workflow","적용 예시"]]},{"id":19,"b":"ow","s":"plan","n":"6VIEW","k":"CAD","d":"3D 모델에서 여섯 방향의 도면을 만드는 작업을 구상하고 있습니다.","links":[]},{"id":20,"b":"ow","s":"past","n":"옵티봇","k":"상담","d":"고객 문의의 진행 상태와 처리 기록을 관리하는 상담 도구를 구현했습니다.","links":[]},{"id":22,"b":"ow","s":"plan","n":"AI 입문 가이드","k":"교육","d":"PC 사양과 사용 목적에 따라 AI 도구를 선택하는 입문 콘텐츠입니다.","links":[]},{"id":23,"b":"factory","s":"code","n":"FactoryBrain AutoRAG","k":"GitHub","d":"작업표준서와 주문 문서를 검색해 답의 근거를 찾는 제조 문서 프로젝트입니다.","links":[["https://github.com/kea9997/factorybrain-autorag","공개 코드"]]},{"id":24,"b":"factory","s":"dev","n":"OPTIWORK MES","k":"시연판","d":"작업지시와 생산량, 품질 검사, 재고와 출하를 한 주문으로 추적합니다.","links":[["https://ax.optiwork.co.kr/enterprise#mes","MES 안내"]]},{"id":25,"b":"factory","s":"dev","n":"OPTIWORK ERP","k":"시연판","d":"수주, 거래처와 납품 실적을 생산 현장의 작업 기록과 연결합니다.","links":[["https://ax.optiwork.co.kr/enterprise#erp","ERP 안내"]]},{"id":26,"b":"factory","s":"dev","n":"도면·발주 검증과 전자결재","k":"기능","d":"발주 내용과 도면 근거를 대조하고 누락된 항목을 결재 전에 확인합니다.","links":[]},{"id":27,"b":"factory","s":"dev","n":"공장 배치와 LOT 추적","k":"기능","d":"현장 위치와 생산 이력을 따라가며 자재 발주 시점을 예측합니다.","links":[]},{"id":28,"b":"factory","s":"dev","n":"AX 운영실과 출하 질의","k":"시연판","d":"출하 가능한 수량과 남은 주문을 생산·검사 기록으로 설명합니다.","links":[["!demo","수량 시연"]]},{"id":29,"b":"factory","s":"dev","n":"설비·수금 자료 관리","k":"기능","d":"설비 사진과 엑셀 자료를 등록하고 수금 기록을 보고서로 꺼냅니다.","links":[]},{"id":30,"b":"qalt","s":"code","n":"QALT","k":"GitHub","d":"PC에서 언어 모델을 실행하고 로컬 추론 환경을 관리합니다.","links":[["https://github.com/kea9997/QALT","설치와 코드"]]},{"id":31,"b":"qalt","s":"code","n":"Qwen Status Tray","k":"Windows","d":"작업표시줄에서 로컬 AI 서비스 상태를 확인합니다.","links":[["https://github.com/kea9997/qwen-status-tray","저장소 보기"]]},{"id":32,"b":"qalt","s":"dev","n":"나래 · Narae","k":"Windows","d":"음성으로 PC 앱에 작업을 요청하는 실험입니다.","links":[]},{"id":33,"b":"qalt","s":"dev","n":"Hermes Droid","k":"Android","d":"휴대폰에서 로컬 AI 에이전트에 연결하는 앱입니다.","links":[]},{"id":34,"b":"qalt","s":"dev","n":"작업챗","k":"Android","d":"웹 자료를 읽고 요청에 맞는 초안을 작성하는 모바일 도구입니다.","links":[]},{"id":35,"b":"qalt","s":"dev","n":"커뮤니티톤","k":"브라우저","d":"로컬 AI로 게시할 공간에 맞춰 문체를 다듬는 확장 프로그램입니다.","links":[]},{"id":36,"b":"qalt","s":"code","n":"Codex Pocket","k":"개발 도구","d":"PC에서 진행하는 코딩 작업을 휴대폰에서 확인하는 비공식 도구입니다.","links":[["https://github.com/kea9997/codex-pocket","저장소 보기"]]},{"id":37,"b":"qalt","s":"past","n":"QALT KO-DFlash2","k":"실행 기능","d":"모델을 변환하고, 대기 중 GPU 메모리 사용량을 관리하는 기능을 시험했습니다.","links":[["https://github.com/kea9997/QALT","관련 프로젝트"]]},{"id":38,"b":"qalt","s":"dev","n":"Absoll 35B","k":"연구","d":"모델 실행 환경과 학습 실험을 재현하는 연구입니다.","links":[]},{"id":39,"b":"qalt","s":"dev","n":"DeepSeek1017 Lab","k":"연구","d":"로컬 추론 조건에 따른 속도와 동작의 차이를 비교합니다.","links":[]},{"id":40,"b":"tok","s":"live","n":"TokSpeed","k":"웹","d":"모델과 장비에 따라 달라지는 추론 속도와 측정 조건을 비교합니다.","links":[["https://tokspeed.dev/","벤치마크 열기"],["https://tokspeed.dev/ko/benchmarks","공개 결과"]]},{"id":41,"b":"tok","s":"dev","n":"TokSpeed Runner","k":"로컬 측정","d":"개인 장비에서 모델의 실행 속도를 기록하는 측정 도구입니다.","links":[["https://tokspeed.dev/#/measure","측정 안내"]]},{"id":42,"b":"tok","s":"live","n":"로컬 LLM GPU 픽커","k":"웹","d":"모델 크기와 예산을 기준으로 GPU 후보와 예상 속도를 비교하세요.","links":[["https://llm.optiwork.co.kr/","GPU 비교"]]},{"id":43,"b":"tok","s":"live","n":"G-Helper Profile Lab","k":"자료실","d":"노트북의 전력 설정과 성능 기록을 비교하는 독립 보조 도구입니다.","links":[["https://ghelper.optiwork.co.kr/","설정 자료실"],["https://github.com/kea9997/ghelper-profile-lab","공개 코드"]]},{"id":44,"b":"tok","s":"media","n":"옵티웍 AI 데일리","k":"미디어","d":"AI 소식과 로컬 언어 모델 분석을 읽어보세요.","links":[["https://daily.optiwork.co.kr/","글 읽기"]]},{"id":45,"b":"tok","s":"media","n":"로컬 LLM 실측 자료실","k":"자료실","d":"측정 원본과 재현 도구를 확인하고 실무 프롬프트를 찾아보세요.","links":[["https://ai.optiwork.co.kr/insights/lab/","실측 자료"],["https://ax.optiwork.co.kr/insights/practical-prompt-library","프롬프트"]]},{"id":46,"b":"tok","s":"dev","n":"TruthBenchmark 측정 연동","k":"실험","d":"같은 조건에서 벤치마크 실행 결과를 모으는 작업입니다.","links":[]},{"id":47,"b":"tok","s":"dev","n":"PlateFoundry Bench","k":"실험","d":"스캔 도면에서 치수를 얼마나 정확하게 읽는지 평가합니다.","links":[]},{"id":49,"b":"run","s":"live","n":"RunBeta · 런베타","k":"테스트","d":"Google Play 비공개 테스트를 실기기에서 진행하고 결과를 확인합니다.","links":[["https://ai.optiwork.co.kr/testdock/","한국어 안내"],["https://runbeta.app/","English"]]},{"id":53,"b":"studio","s":"talk","n":"OPTIWORK Studio","k":"제작 문의","d":"기업 시연, 제품 소개와 3D 콘셉트 영상 제작을 상담합니다.","links":[["!contact","제작 문의"]]},{"id":54,"b":"studio","s":"past","n":"제조 현장 방문 시연","k":"기업 영상","d":"주문부터 출하까지 업무 화면의 변화를 내레이션으로 설명하는 시연 영상입니다.","links":[]},{"id":55,"b":"studio","s":"media","n":"2027 ROG 제피러스 360°","k":"3D 콘셉트","d":"노트북을 펼치는 과정을 입체적으로 표현한 비공식 콘셉트 영상입니다.","links":[["https://www.youtube.com/shorts/0DBZmgc6UkI","쇼츠 보기"]]},{"id":58,"b":"studio","s":"dev","n":"민들레곰","k":"시각 개발","d":"그림책을 위한 캐릭터와 장면을 만들고 있습니다.","links":[]},{"id":59,"b":"studio","s":"dev","n":"무대자동편집","k":"영상 도구","d":"공연의 흐름을 분석해 사용할 장면을 고르는 기술을 실험합니다.","links":[]},{"id":60,"b":"studio","s":"dev","n":"AutoCut","k":"영상 도구","d":"음악의 박자에 맞춰 화면 전환 시점을 찾는 편집 도구입니다.","links":[]},{"id":64,"b":"studio","s":"past","n":"베이비 라이프 사용 시연","k":"앱 소개","d":"수유 기록을 남기는 과정을 화면으로 설명한 영상입니다.","links":[["https://play.google.com/store/apps/details?id=kr.co.optiwork.babyjournal","관련 앱"]]},{"id":65,"b":"naru","s":"live","n":"TaleNaru · 텔레나루","k":"온라인 서재","d":"완결 단편을 찾아 읽거나 낭독을 들을 수 있습니다.","links":[["https://talenaru.com/ko/","서재 열기"],["https://talenaru.com/ko/catalog","전체 작품"]]},{"id":66,"b":"naru","s":"live","n":"텔레나루 앱","k":"Android","d":"휴대폰에서 단편을 읽고 오디오북으로 감상하세요.","links":[["https://play.google.com/store/apps/details?id=com.talenaru.reader","Google Play"]]},{"id":67,"b":"naru","s":"media","n":"오디오북과 한영 쇼츠","k":"읽고 듣기","d":"짧은 영상으로 만난 이야기를 원작 단편과 낭독으로 이어보세요.","links":[["https://talenaru.com/ko/shorts?from=youtube","원작 찾기"]]},{"id":68,"b":"naru","s":"live","n":"사건나루","k":"인터랙티브","d":"〈터널 끝의 푸른 불빛〉에서 단서를 모으고 사건을 추리하세요.","links":[["https://play.talenaru.com/","사건 시작"]]},{"id":69,"b":"naru","s":"plan","n":"월드나루","k":"스토리 게임","d":"한 이야기 속 인물과 세계를 직접 탐색하는 게임 구상입니다.","links":[]},{"id":70,"b":"naru","s":"plan","n":"75분의 임계점 · 분기판","k":"스토리 게임","d":"공개된 스릴러 단편을 선택에 따라 전개가 달라지는 이야기로 확장하는 구상입니다.","links":[["https://talenaru.com/ko/stories/critical-point-75-minutes-thriller","공개 원작 읽기"]]},{"id":72,"b":"magenta","s":"media","n":"마젠타 스테이션","k":"YouTube","d":"한국어 노래와 애니메이션을 한 편의 뮤직비디오로 선보이는 채널입니다.","links":[["https://www.youtube.com/@MagentaStation","채널 열기"]]},{"id":73,"b":"magenta","s":"live","n":"뮤직타임머신","k":"웹","d":"연도와 나라를 골라 그 시기의 음악과 배경을 탐색하세요.","links":[["https://music.optiwork.co.kr/","음악 탐색"]]},{"id":74,"b":"magenta","s":"media","n":"지구가 망해도 밥은 줘야지","k":"애니메이션 MV","d":"마젠타 스테이션의 오리지널 애니메이션 뮤직비디오입니다.","links":[["https://www.youtube.com/watch?v=jmGI-3MQUG4","영상 보기"]]},{"id":77,"b":"note","s":"live","n":"FindMyNote","k":"웹","d":"사양과 리뷰를 읽고 구매 후보를 한 화면에서 비교하세요.","links":[["https://findmynote.com/","사이트 열기"],["https://findmynote.com/compare/","모델 비교"]]},{"id":78,"b":"note","s":"media","n":"FindMyNote 유튜브","k":"YouTube","d":"노트북을 직접 살펴보는 영상과 짧은 비교 리뷰를 모았습니다.","links":[["https://www.youtube.com/@FindMyNote","채널 열기"],["https://www.youtube.com/@FindMyNote/shorts","쇼츠"]]},{"id":80,"b":"box","s":"live","n":"반품마스터","k":"웹","d":"최근 확인한 반품 상품과 판매 가격을 살펴보세요.","links":[["https://banpum.optiwork.co.kr/","상품 검색"]]},{"id":81,"b":"box","s":"live","n":"반품노트북.com","k":"웹","d":"노트북 반품 상품의 입고 내역과 모델별 가격을 비교하세요.","links":[["https://xn--o80bm5r84ax63ci8b.com/","입고 확인"]]},{"id":87,"b":"box","s":"plan","n":"생필품 가격 추적","k":"구상","d":"자주 사는 제품의 가격 이력과 목표가 알림을 연결하는 구상입니다.","links":[]},{"id":88,"b":"eco","s":"talk","n":"에코노트북","k":"판매 문의","d":"중고·리퍼 노트북의 재고와 검수 상태, 구성품을 문의하세요.","links":[["!contact","재고 문의"],["!audit","검수표"]]},{"id":91,"b":"play","s":"live","n":"장기 코치 AI","k":"Android","d":"대국을 복기하고 다음 수를 살펴보세요. 스토어 등록명은 ‘장기 AI’입니다.","links":[["https://play.google.com/store/apps/details?id=kr.janggi.coach.ai","Google Play"]]},{"id":92,"b":"play","s":"dev","n":"체스 코치 AI","k":"보드게임","d":"체스 대국을 돌아보며 다른 수를 검토하는 코칭 앱입니다.","links":[]},{"id":94,"b":"play","s":"live","n":"하루의 발견 · Daily Finds","k":"웹 게임","d":"두 그림의 다른 곳을 찾아보는 관찰 게임입니다.","links":[["https://daily-finds-01a1abc1.lemony-fern-6289.chatgpt.site/","플레이하기"]]},{"id":95,"b":"play","s":"dev","n":"도미노 작업대 · Domino Sky","k":"Windows","d":"도미노 장치를 설계하고 연쇄 반응을 시험하는 게임입니다.","links":[]},{"id":96,"b":"play","s":"dev","n":"첫 삽","k":"Windows","d":"광산을 키우는 게임으로 본편과 체험판을 제작했습니다.","links":[]},{"id":97,"b":"play","s":"dev","n":"Emberfall","k":"PC","d":"구형 지구 위에서 불이 퍼지는 과정을 조작하는 데모입니다.","links":[]},{"id":98,"b":"play","s":"dev","n":"Arcane Bounce","k":"Android","d":"전투 속도와 스테이지 구성을 시험하는 액션 게임입니다.","links":[]},{"id":99,"b":"play","s":"dev","n":"SHADE THE GYM","k":"웹 게임","d":"3D 체육관을 배경으로 첫 스테이지를 구현했습니다.","links":[]},{"id":100,"b":"play","s":"dev","n":"우주 한입","k":"게임","d":"우주를 탐색하며 블랙홀을 키우는 게임입니다.","links":[]},{"id":101,"b":"play","s":"live","n":"로드뷰 드라이브","k":"PC 웹 체험","d":"도로 풍경을 따라 키보드로 주행하는 PC용 실험입니다.","links":[["https://drive.optiwork.co.kr/","주행 체험"]]},{"id":102,"b":"play","s":"plan","n":"네온러너","k":"게임 기획","d":"사이버펑크 배경의 모바일 게임과 전투 화면을 설계했습니다.","links":[]},{"id":103,"b":"play","s":"plan","n":"입체 픽셀 미니게임","k":"콘셉트","d":"골목 드리프트와 도미노 타워를 비롯한 짧은 게임 아이디어 모음입니다.","links":[]},{"id":104,"b":"life","s":"live","n":"가계부AI","k":"Android","d":"지출과 영수증, 자산 흐름을 한눈에 확인하세요.","links":[["https://play.google.com/store/apps/details?id=com.optiwork.moneyledger","Google Play"]]},{"id":105,"b":"life","s":"live","n":"베이비 라이프","k":"Android","d":"수유와 수면, 기저귀 교체를 기록하는 육아 일기입니다.","links":[["https://play.google.com/store/apps/details?id=kr.co.optiwork.babyjournal","Google Play"]]},{"id":106,"b":"life","s":"dev","n":"아이놀이터 런처","k":"Android","d":"보호자가 고른 앱을 아이의 홈 화면에 모아 둡니다.","links":[]},{"id":107,"b":"life","s":"dev","n":"그림소리 놀이터","k":"놀이","d":"그림을 터치하면 소리로 반응하는 놀이 앱입니다.","links":[]},{"id":108,"b":"life","s":"dev","n":"케이블노트 · CableNote","k":"Android","d":"USB-C 케이블별로 연결 상태와 충전 기록을 정리합니다.","links":[["https://company.optiwork.co.kr/projects#cablenote","개발 화면 보기"]]},{"id":109,"b":"life","s":"dev","n":"옵티 비디오","k":"Android","d":"개인 영상을 저장하고 오프라인으로 재생하는 앱입니다.","links":[]},{"id":110,"b":"life","s":"dev","n":"고요 금고","k":"Android","d":"사진, 영상과 문서를 따로 보관하는 앱입니다.","links":[]},{"id":111,"b":"life","s":"dev","n":"사진 용량 줄이기","k":"Android","d":"공유할 사진의 크기와 용량을 조절하는 앱입니다.","links":[]},{"id":114,"b":"life","s":"dev","n":"Pleos 동승자 AI","k":"시제품","d":"동승자가 휴대폰으로 경유지를 제안하는 차량용 인터페이스 실험입니다.","links":[]},{"id":115,"b":"life","s":"plan","n":"시간 인증 카메라","k":"구상","d":"사진에 활동 시간을 담아 공부와 일과를 기록하는 아이디어입니다.","links":[]},{"id":116,"b":"life","s":"plan","n":"AI 구독 활용 코치","k":"구상","d":"여러 AI 서비스의 사용량을 모아 구독 활용 방법을 제안하는 구상입니다.","links":[]},{"id":201,"b":"ow","s":"info","n":"기업 AI 실무 교육","k":"교육","d":"사내 문서와 엑셀 양식으로 업무에 바로 쓰는 생성형 AI 활용법을 실습합니다.","links":[["https://ax.optiwork.co.kr/ai-training","교육 안내"]]},{"id":202,"b":"ow","s":"media","n":"기업 업무 자동화 사례","k":"가이드","d":"견적·발주·검사 과정에서 반복 입력을 줄이는 방법을 알아봅니다.","links":[["https://ax.optiwork.co.kr/automation-examples","적용 사례"]]},{"id":203,"b":"ow","s":"media","n":"옵티웍 인사이트","k":"자료실","d":"기업 AI 도입과 업무 자동화에 필요한 가이드와 사례를 모았습니다.","links":[["https://company.optiwork.co.kr/insights","자료실 열기"]]},{"id":204,"b":"run","s":"info","n":"실기기 테스트 보고서","k":"시연","d":"기기별 테스트 결과와 증빙을 살펴볼 수 있는 공개 데모입니다.","links":[["https://ai.optiwork.co.kr/testdock/dashboard/#demo","보고서 시연"]]},{"id":205,"b":"run","s":"live","n":"고객 워크스페이스","k":"로그인 필요","d":"프로젝트를 등록하고 진행 상황과 전달 자료를 확인하세요.","links":[["https://optiwork.co.kr/testdock/app","고객 로그인"]]},{"id":206,"b":"naru","s":"live","n":"텔레나루 스튜디오","k":"제작 서비스","d":"문학과 전시 콘텐츠를 전자책, 오디오, 자막으로 만드는 무료 도구 모음입니다.","links":[["https://studio.talenaru.com/","제작실 열기"]]},{"id":207,"b":"naru","s":"live","n":"TXT → EPUB 간편 변환","k":"전자책","d":"직접 쓴 원고를 브라우저에서 전자책으로 변환하세요.","links":[["https://studio.talenaru.com/free/","변환기 열기"]]},{"id":208,"b":"naru","s":"live","n":"전시 QR 가이드","k":"전시","d":"사진과 해설을 모바일 전시 페이지와 인쇄용 QR 라벨로 묶습니다.","links":[["https://studio.talenaru.com/exhibit/","가이드 만들기"]]},{"id":209,"b":"naru","s":"live","n":"오디오 웹진","k":"낭독","d":"녹음과 낭독을 모아 웹진과 합본 오디오를 만듭니다.","links":[["https://studio.talenaru.com/audio/","웹진 만들기"]]},{"id":210,"b":"naru","s":"live","n":"자동 자막","k":"영상 도구","d":"대본과 음원을 기준으로 자막 시간을 추정하고 SRT·VTT 파일을 만듭니다.","links":[["https://studio.talenaru.com/captions/","자막 만들기"]]},{"id":211,"b":"naru","s":"media","n":"오늘의 원고","k":"제작 예시","d":"공개 원고의 문단별 분량을 살펴봅니다.","links":[["https://studio.talenaru.com/daily/","예시 보기"]]},{"id":212,"b":"note","s":"live","n":"노트북 특가","k":"구매 가이드","d":"최근 가격과 사양을 함께 확인해 구매 후보를 좁히세요.","links":[["https://findmynote.com/deals/","특가 확인"]]},{"id":213,"b":"note","s":"media","n":"구매 Q&A","k":"구매 가이드","d":"사용 목적에 맞는 노트북 선택 기준을 찾아보세요.","links":[["https://findmynote.com/questions/","질문 보기"]]},{"id":214,"b":"studio","s":"media","n":"ASUS 엑스퍼트북 울트라","k":"제품 리뷰","d":"화면과 무게, 메모리 구성을 중심으로 살펴본 제품 영상입니다.","links":[["https://www.youtube.com/watch?v=aQVWDZ0ZYA4","영상 보기"]]},{"id":215,"b":"studio","s":"media","n":"M5 맥북 프로 vs 에어","k":"비교 쇼츠","d":"같은 칩을 쓰는 두 모델의 체감 차이를 짧은 영상으로 비교합니다.","links":[["https://www.youtube.com/shorts/i38lQzHggjE","쇼츠 보기"]]},{"id":216,"b":"studio","s":"media","n":"젠북 A14","k":"제품 쇼츠","d":"휴대성을 중심으로 구매 전 확인할 점을 짚습니다.","links":[["https://www.youtube.com/shorts/LAoTliSeM3A","쇼츠 보기"]]},{"id":217,"b":"magenta","s":"past","n":"불 하나는 켜 둘게","k":"뮤직비디오","d":"마젠타 스테이션 애니메이션 뮤직비디오 시리즈의 제작 기록입니다.","links":[]},{"id":218,"b":"magenta","s":"past","n":"귤빛 우체통","k":"뮤직비디오","d":"한 곡의 음악을 애니메이션으로 표현한 시리즈의 제작 기록입니다.","links":[]}];
const LIBRARIES={"naru":[["기억의 잔상 회로","https://talenaru.com/ko/stories/memory-residue-circuit-science-fiction","약 34분"],["75분의 임계점","https://talenaru.com/ko/stories/critical-point-75-minutes-thriller","약 33분"],["은비늘의 부채","https://talenaru.com/ko/stories/silver-scale-fan-historical","약 33분"],["빗나간 환원","https://talenaru.com/ko/stories/bit-nagan-hwan-won-mystery","약 33분"],["대타들의 정오","https://talenaru.com/ko/stories/daetadeul-ui-jeong-o-literary","약 33분"],["황동 책갈피의 방향","https://talenaru.com/ko/stories/brass-bookmark-direction-fantasy","약 33분"],["초록의 임계점","https://talenaru.com/ko/stories/green-threshold-science-fiction","약 33분"],["옥루의 가짜 서신","https://talenaru.com/ko/stories/fake-letter-of-okru-historical","약 33분"],["잔향의 주기","https://talenaru.com/ko/stories/echo-cycle-horror","약 33분"],["먹물의 지도","https://talenaru.com/ko/stories/ink-map-fantasy","약 34분"],["오답의 재구성","https://talenaru.com/ko/stories/reconstructing-wrong-answers-mystery","약 34분"],["침묵의 조각들","https://talenaru.com/ko/stories/silence-fragments-romance","약 34분"],["낙관의 각도","https://talenaru.com/ko/stories/angle-of-optimism-thriller","약 33분"],["초침의 거리","https://talenaru.com/ko/stories/distance-of-the-second-hand-literary","약 35분"],["온실의 유령 묘목","https://talenaru.com/ko/stories/ghost-saplings-of-the-greenhouse-mystery","약 34분"],["설산의 우편 가방","https://talenaru.com/ko/stories/snowy-mountain-mail-bag-historical","약 34분"],["여백의 대화","https://talenaru.com/ko/stories/conversation-in-the-margins-romance","약 33분"],["1408호의 호출","https://talenaru.com/ko/stories/call-from-room-1408-horror","약 33분"],["기억의 자막","https://talenaru.com/ko/stories/memory-subtitles-science-fiction","약 33분"],["불의 온도, 흙의 거리","https://talenaru.com/ko/stories/fire-temperature-clay-distance-romance","약 33분"],["두 번의 주소, 하나의 시간","https://talenaru.com/ko/stories/two-addresses-one-time-mystery","약 33분"],["담장 너머의 가을","https://talenaru.com/ko/stories/autumn-beyond-the-wall-literary","약 33분"],["우산의 사각지대","https://talenaru.com/ko/stories/umbrella-blind-spot-science-fiction","약 33분"],["납의 무게와 잉크의 시간","https://talenaru.com/ko/stories/weight-of-lead-and-ink-historical","약 33분"],["임계점의 진동","https://talenaru.com/ko/stories/critical-point-vibration-thriller","약 33분"],["메아리의 보관함","https://talenaru.com/ko/stories/echoes-of-the-lost-and-found-fantasy","약 33분"],["자정의 호출","https://talenaru.com/ko/stories/midnight-call-mystery","약 33분"],["분홍색 앞치마의 행방","https://talenaru.com/ko/stories/pink-apron-mystery-literary","약 33분"],["마지막 배의 무게","https://talenaru.com/ko/stories/last-ship-weight-historical","약 33분"],["종점으로 향하는 밤","https://talenaru.com/ko/stories/night-to-the-terminus-romance","약 34분"],["덧없는 돌의 노래","https://talenaru.com/ko/stories/song-of-transient-stones-fantasy","약 33분"],["감각의 전이","https://talenaru.com/ko/stories/sensory-transfer-science-fiction","약 33분"],["바늘 끝에 맺힌 선율","https://talenaru.com/ko/stories/needle-melody-romance","약 34분"],["침묵의 식탁","https://talenaru.com/ko/stories/silence-at-the-table-mystery","약 33분"],["배경지 너머의 풍경","https://talenaru.com/ko/stories/landscape-beyond-the-backdrop-literary","약 33분"],["목소리의 무늬","https://talenaru.com/ko/stories/voice-patterns-science-fiction-2","약 33분"],["목소리의 순서","https://talenaru.com/ko/stories/voice-of-order-historical","약 34분"],["마지막 열차의 승객","https://talenaru.com/ko/stories/last-train-passenger-thriller","약 44분"],["지하주차장 4층의 규칙","https://talenaru.com/ko/stories/basement-parking-lot-4th-floor-rules-horror","약 42분"],["손수레의 무게","https://talenaru.com/ko/stories/the-weight-of-the-handcart-mystery","약 42분"],["손끝의 정정","https://talenaru.com/ko/stories/sonkkeut-ui-jeongjeong-literary","약 33분"],["천공 정원의 마지막 씨앗","https://talenaru.com/ko/stories/the-last-seed-of-the-sky-garden-historical","약 34분"],["경계의 무대와 부서진 서약","https://talenaru.com/ko/stories/boundary-stage-broken-vow-fantasy","약 34분"],["모래의 심장과 갈증의 계약","https://talenaru.com/ko/stories/heart-of-sand-contract-of-thirst-fantasy","약 34분"],["수확의 계절, 굶주린 갈망","https://talenaru.com/ko/stories/harvest-season-hungry-longing-romance","약 42분"],["낙원 마을의 소음","https://talenaru.com/ko/stories/noise-of-paradise-village-romance","약 41분"],["물길의 잔해","https://talenaru.com/ko/stories/mulgil-ui-janhae-romance","약 40분"],["침몰하는 자들의 계단","https://talenaru.com/ko/stories/sinking-stairs-literary","약 40분"],["씨앗의 제단","https://talenaru.com/ko/stories/altar-of-seeds-science-fiction","약 40분"],["풍요의 계절, 배신의 무게","https://talenaru.com/ko/stories/abundance-season-weight-of-betrayal-historical","약 41분"],["동토의 성가","https://talenaru.com/ko/stories/song-of-the-frozen-land-fantasy","약 39분"],["초록의 침묵","https://talenaru.com/ko/stories/green-silence-thriller","약 40분"],["붉은 수확의 제단","https://talenaru.com/ko/stories/red-harvest-altar-horror","약 40분"],["물줄기의 주인","https://talenaru.com/ko/stories/master-of-the-water-romance","약 42분"],["적응의 대가","https://talenaru.com/ko/stories/the-price-of-adaptation-horror","약 19분"],["심야열차의 배신자들","https://talenaru.com/ko/stories/midnight-train-betrayals-romance","약 21분"],["낙찰된 침묵의 값어치","https://talenaru.com/ko/stories/the-price-of-silence-mystery","약 21분"],["추락하는 제국의 왕관","https://talenaru.com/ko/stories/falling-empire-crown-thriller","약 21분"],["유전자 정원의 침묵하는 포식자","https://talenaru.com/ko/stories/gene-garden-silent-predator-science-fiction","약 21분"],["침묵의 궤도와 붉은 낙인","https://talenaru.com/ko/stories/silence-orbit-red-stigma-thriller","약 21분"],["영혼의 무게를 다는 법정","https://talenaru.com/ko/stories/weight-of-souls-court-fantasy","약 21분"],["창백한 능선의 침묵","https://talenaru.com/ko/stories/pale-ridge-silence-fantasy","약 21분"],["신경망의 유령 챔피언","https://talenaru.com/ko/stories/ghost-champion-of-neural-network-science-fiction","약 21분"],["곡소리 치는 밤의 궤도","https://talenaru.com/ko/stories/orbit-of-the-wailing-night-horror","약 20분"],["경계의 포식자들","https://talenaru.com/ko/stories/boundary-predators-thriller","약 22분"],["유리 성의 마지막 증언","https://talenaru.com/ko/stories/last-testimony-of-the-glass-castle-romance","약 21분"],["낙화의 무대와 거짓된 찬사","https://talenaru.com/ko/stories/nak-hwa-stage-false-praise-historical","약 21분"],["기억의 잔상과 거짓된 무죄","https://talenaru.com/ko/stories/memory-afterimage-false-innocence-science-fiction","약 21분"],["침몰하는 낙원의 배신자들","https://talenaru.com/ko/stories/betrayers-of-sinking-paradise-mature","약 20분"],["침묵의 증언대","https://talenaru.com/ko/stories/silence-witness-mystery","약 21분"],["침묵하는 가문의 제단","https://talenaru.com/ko/stories/silence-of-the-family-altar-fantasy","약 19분"],["은하의 파산자들과 최후의 정거장","https://talenaru.com/ko/stories/galaxy-bankrupts-last-station-fantasy","약 21분"],["심연의 방주와 금지된 표","https://talenaru.com/ko/stories/abyss-ark-forbidden-table-fantasy","약 21분"],["무대 뒤의 포식자","https://talenaru.com/ko/stories/predator-behind-the-stage-thriller","약 21분"],["신경망의 왕관","https://talenaru.com/ko/stories/crown-of-neural-networks-science-fiction","약 21분"],["낙찰된 침묵의 가격","https://talenaru.com/ko/stories/price-of-silence-auction-mature","약 21분"],["바람의 노래와 잊힌 계절","https://talenaru.com/ko/stories/song-of-the-wind-and-forgotten-seasons-fantasy","약 21분"],["마지막 배의 약속","https://talenaru.com/ko/stories/last-ship-promise-mystery","약 22분"],["물결이 머무는 시장","https://talenaru.com/ko/stories/mulgyeol-meomuneun-sijang-romance","약 21분"],["마지막 투표의 계절","https://talenaru.com/ko/stories/last-voting-season-literary","약 21분"],["모래바람이 머무는 숲","https://talenaru.com/ko/stories/sandstorm-forest-romance","약 22분"],["심해의 등불과 마지막 항해","https://talenaru.com/ko/stories/deep-sea-lantern-last-voyage-fantasy","약 21분"],["부유하는 정원의 장례식","https://talenaru.com/ko/stories/funeral-of-the-floating-garden-fantasy","약 21분"],["완벽한 대칭의 집","https://talenaru.com/ko/stories/house-of-perfect-symmetry-horror","약 21분"],["기억의 조각보","https://talenaru.com/ko/stories/patchwork-of-memories-horror","약 21분"],["타인의 시선","https://talenaru.com/ko/stories/the-gaze-of-others-horror","약 21분"],["마지막 층의 초상","https://talenaru.com/ko/stories/portrait-on-the-last-floor-horror","약 21분"],["거울 속의 불청객","https://talenaru.com/ko/stories/the-uninvited-guest-in-the-mirror-horror","약 40분"],["완벽한 대역","https://talenaru.com/ko/stories/the-perfect-double-horror","약 39분"],["완벽한 이웃의 초상","https://talenaru.com/ko/stories/portrait-of-the-perfect-neighbor-horror","약 41분"]],"note":[["갤럭시북5 프로360, 태블릿 대신 쓸 수 있을까? 1.69kg과 S펜의 현실","https://www.youtube.com/watch?v=zO9JjhvmTJs","영상"],["같은 RTX 5080인데 55W 차이? 14인치 제피러스 G14 구매 전 꼭 볼 세 가지","https://www.youtube.com/watch?v=m_QDhfZuEsQ","영상"],["16인치가 1.2kg인데, 사기 전에 프린터부터? ASUS 젠북 A16 윈도우 호환성 체크","https://www.youtube.com/watch?v=V1YWkiaaGLA","영상"],["975g인데 허브까지 챙기면? 레노버 요가 슬림 7i 울트라, 300만 원의 조건","https://www.youtube.com/watch?v=Ansr9p5gY_E","영상"],["600만 원인데 외장 그래픽이 없다? 1.1kg에 64GB를 넣은 ASUS 엑스퍼트북 울트라","https://www.youtube.com/watch?v=aQVWDZ0ZYA4","영상"],["키보드를 떼면 14인치가 하나 더? ASUS 젠북 듀오 2026, 카페에서 쓰기 전 꼭 확인할 것","https://www.youtube.com/watch?v=n9HZEuqzpUg","영상"],["맥북 프로 16인치 M5 Pro, 같은 칩인데 320g 가벼워진 이유 | PROLED 터치 vs 기존형","https://www.youtube.com/watch?v=34L8ud0Kxzo","영상"],["맥북 에어 M5 15인치, 왜 35W와 70W가 같은 가격일까? 13인치와 비교해 봤습니다","https://www.youtube.com/watch?v=OlF2Rh72HoA","영상"],["RTX 5050과 5060, 20만 원 차이가 왜 65만 원? ASUS 게이밍 V16 구매 가이드","https://www.youtube.com/watch?v=hliElLXrShM","영상"],["523만 원짜리 태블릿? ROG 플로우 Z13, 64GB와 180Hz에 숨은 조건","https://www.youtube.com/watch?v=j-jOmKKETio","영상"],["젠북 S 14, 울트라 9가 3천 원 차이? 40만 원 아끼는 경우도 있습니다","https://www.youtube.com/watch?v=ACRhf_Ay-ko","영상"],["맥북 프로 14 M6, 16GB면 될까? 34만 원 더 쓰기 전 확인할 3가지","https://www.youtube.com/watch?v=A4DE-VfHI8c","영상"],["RTX 5050 니트로 V 15, 윈도우 비용까지 따져봤습니다 | 180Hz·512GB 구매 가이드","https://www.youtube.com/watch?v=2_9l_xMgGu0","영상"],["같은 RTX 5070 Ti, 헬리오스 네오 16은 누구에게 맞을까? | 32GB·240Hz 구매 가이드","https://www.youtube.com/watch?v=GTgPU5gLN4s","영상"],["터프 F16, RTX 5060만 보면 놓칩니다 | 165Hz·FreeDOS 구매 가이드","https://www.youtube.com/watch?v=5-TxPwR9ovQ","영상"],["1.95kg에 RTX 5070 Ti, 제피러스 G16 살 만할까? | 64GB 국내형 구매 가이드","https://www.youtube.com/watch?v=1cOr09zEayo","영상"],["1.15kg에 120Hz OLED, 레노버 요가 슬림 7 살 만할까? | 32GB 구매 가이드","https://www.youtube.com/watch?v=WVM_H_v1SYA","영상"],["1.46kg에 RTX 5060, ASUS 터프 A14 살 만할까? | 16GB·FreeDOS 구매 가이드","https://www.youtube.com/watch?v=eGF-kzPeYb4","영상"],["1.87kg RTX 5060, 레노버 리전 5 살 만할까? | 165Hz OLED·증설·구매 가이드","https://www.youtube.com/watch?v=kv0_DsPzctA","영상"],["갤럭시북6 울트라, RTX 없는 모델 살 만할까? | Arc B390·북6 프로 비교·구매 가이드","https://www.youtube.com/watch?v=YFyyw0GoU3M","영상"],["같은 M5, 맥북 프로 14가 필요한 사람 | 맥북 에어 비교와 구매 전 점검","https://www.youtube.com/watch?v=97kVnek0da8","영상"],["899g 젠북 A14 전체 구매 가이드 | 화면·배터리·Windows on Arm 호환성","https://www.youtube.com/watch?v=k-ZxmbmoEwU","영상"],["HP 빅터스 15, 110만 원대면 살 만할까? | RTX 3050 6GB·144Hz·15-fa2107TX","https://www.youtube.com/watch?v=Nb55k7FKENk","영상"],["레노버 아이디어패드 슬림 3, 100만 원 아래면 살 만할까? | 15ABR8·윈도우 11·16GB","https://www.youtube.com/watch?v=KuGtnMyccOg","영상"],["맥북 에어 M5 13 기본형, 200만 원을 쓸 이유? | 16GB·팬리스·맥북 네오 비교","https://www.youtube.com/watch?v=8NaSSpNqG1o","영상"],["갤럭시북6 프로 16인치, 울트라 5면 충분할까? | AMOLED·Arc B370 구매 가이드","https://www.youtube.com/watch?v=aLw8HWaoxCg","영상"],["110만 원대 맥북 네오, 8GB로 어디까지? | 화면·성능·USB-C 구매 가이드","https://www.youtube.com/watch?v=iIRJB6gbHKo","영상"],["170만 원 전후 RTX 5060 노트북, 레노버 LOQ 15는 살 만할까?","https://www.youtube.com/watch?v=kUAxRLqCgSA","영상"],["MSI 소드 GF76 HX 리뷰 | 17.3인치 QHD 240Hz·RTX 5060, 200만 원에 살 만할까?","https://www.youtube.com/watch?v=EVehqDw1-Xo","영상"],["접어도 1.69kg! 갤럭시북5 프로360으로 태블릿을 대신할까? #Shorts","https://www.youtube.com/shorts/F1AkGgjOBOE","쇼츠"],["RTX 5080인데 최대 120W? 14인치 제피러스 G14의 차이 #Shorts","https://www.youtube.com/shorts/QfXKTt0tEM0","쇼츠"],["16인치에 1.2kg! 젠북 A16 살 때 프린터부터 보는 이유 #Shorts","https://www.youtube.com/shorts/xS0OP3gb4yk","쇼츠"],["975g 노트북에 이 선이 안 꽂힌다? 레노버 요가 슬림 7i 울트라 #Shorts","https://www.youtube.com/shorts/GGwHUmE7gys","쇼츠"],["600만 원에 내장 그래픽? 이 1.1kg 노트북은 누가 살까 #Shorts","https://www.youtube.com/shorts/7q4Xyis02Fs","쇼츠"],["2027 ROG 제피러스, 펼치면 이런 모습일까? 비공식 360° 3D | FindMyNote.com","https://www.youtube.com/shorts/0DBZmgc6UkI","쇼츠"],["키보드를 떼면 화면이 하나 더! 젠북 듀오의 뜻밖의 고민 #Shorts","https://www.youtube.com/shorts/8X4ohNyVWXc","쇼츠"],["같은 M5 Pro 맥북인데 320g 가볍고 터치까지? #Shorts","https://www.youtube.com/shorts/fhl2PN6m_qQ","쇼츠"],["맥북 에어 M5, 충전기 출력이 2배인데 가격은 같다? #Shorts","https://www.youtube.com/shorts/BoWCYJBC2l4","쇼츠"],["RTX 5050 vs 5060, 가격 차이가 갑자기 65만 원? ASUS V16 #Shorts","https://www.youtube.com/shorts/vDMErqe3-qs","쇼츠"],["1.2kg 노트북에 키보드를 붙였더니? ROG 플로우 Z13 #Shorts","https://www.youtube.com/shorts/VaIqenUYrTE","쇼츠"],["젠북 S 14, 512GB에서 1TB로 바꾸는데 3천 원? #Shorts","https://www.youtube.com/shorts/58LqCrje-lQ","쇼츠"],["맥북 프로 M6, 34만 원 더 내면 메모리 말고 뭐가 바뀔까? #Shorts","https://www.youtube.com/shorts/y4m62WfdKHc","쇼츠"],["니트로 V 15 RTX 5050, 주문 전에 윈도우 옵션부터 보세요","https://www.youtube.com/shorts/g2lygPeedfE","쇼츠"],["같은 RTX 5070 Ti, 헬리오스 네오 16과 제피러스 G16의 차이","https://www.youtube.com/shorts/bPssjmcnsw4","쇼츠"],["터프 F16 같은 RTX 5060인데 화면이 다른 이유","https://www.youtube.com/shorts/2mrI9ky8Ts4","쇼츠"],["1.95kg 제피러스 G16, 64GB가 필요한 사람은?","https://www.youtube.com/shorts/QWXmnrMbdLE","쇼츠"],["요가 슬림 7 사기 전, 60Hz와 120Hz 확인하세요","https://www.youtube.com/shorts/sje_rVQCoF4","쇼츠"],["1.46kg RTX 5060, 터프 A14 사기 전에 볼 두 가지","https://www.youtube.com/shorts/5d9aO-0Luw0","쇼츠"],["같은 갤럭시북6 울트라, 그래픽 한 줄 확인하세요 | Arc B390 vs RTX","https://www.youtube.com/shorts/9OjcRNzjQXQ","쇼츠"],["RTX 5060에 1.87kg? 레노버 리전 5 살 때 이 두 가지 확인하세요","https://www.youtube.com/shorts/qMeD61BY5mg","쇼츠"],["같은 M5, 왜 맥북 프로? 120Hz 말고 체감하는 차이","https://www.youtube.com/shorts/i38lQzHggjE","쇼츠"],["14인치 윈도우 노트북이 899g? ASUS 젠북 A14 구매 전 확인할 점","https://www.youtube.com/shorts/LAoTliSeM3A","쇼츠"],["HP 빅터스 15, 110만 원대면 RTX 3050 살 만할까?","https://www.youtube.com/shorts/IkQ_IqvTRbc","쇼츠"],["윈도우 11 들어간 아이디어패드 슬림 3, 얼마면 살 만할까?","https://www.youtube.com/shorts/D_2Bl2CPm54","쇼츠"],["맥북 에어 M5 기본형, 1.23kg에서 뭐가 다를까?","https://www.youtube.com/shorts/ELrRgq4iim8","쇼츠"],["갤럭시북6 프로 16인치가 1.59kg | 울트라 5면 충분할까?","https://www.youtube.com/shorts/TW3DwVwbq4U","쇼츠"],["맥북 네오 USB-C 2개가 다른 이유 | 8GB로 어디까지?","https://www.youtube.com/shorts/aseBkBLe2Es","쇼츠"],["170만 원 전후 RTX 5060 노트북, 레노버 LOQ 15 핵심 스펙 #Shorts","https://www.youtube.com/shorts/Xvb47z4QVGs","쇼츠"],["17.3인치 RTX 5060 노트북, 200만 원이면 살까? | MSI 소드 GF76 HX #Shorts","https://www.youtube.com/shorts/ljBx-ABWrxs","쇼츠"]]};
const ADDRESSES=[["sub","factory","https://ax.optiwork.co.kr/","OPTIWORK AX","기업 AX · MES · ERP"],["sub","qalt","https://ai.optiwork.co.kr/","OPTIWORK AI","로컬 AI 도구와 모델 비교"],["sub","studio","https://studio.optiwork.co.kr/","OPTIWORK Studio","영상 · 스토리 · 음악"],["sub","life","https://life.optiwork.co.kr/","OPTIWORK Life","생활 앱 · 쇼핑 · 게임"],["main","ow","https://optiwork.co.kr/","옵티웍","기업 AX · 개발 상담"],["alias","ow","https://www.optiwork.co.kr/","옵티웍 대표 주소로 이동","본사 접속 별칭"],["sub","ow","https://find.optiwork.co.kr/","업체모아","제조 협력사 검색"],["sub","ow","https://idea.optiwork.co.kr/","아이디어 성적표","사업 아이디어 평가"],["ind","tok","https://tokspeed.dev/","TokSpeed","모델 성능 비교"],["sub","tok","https://llm.optiwork.co.kr/","로컬 LLM GPU 픽커","그래픽카드 선택"],["sub","tok","https://ghelper.optiwork.co.kr/","G-Helper Profile Lab","노트북 전력 설정"],["sub","tok","https://daily.optiwork.co.kr/","옵티웍 AI 데일리","AI 뉴스와 분석"],["sub","magenta","https://music.optiwork.co.kr/","뮤직타임머신","연도별 음악 탐색"],["sub","box","https://banpum.optiwork.co.kr/","반품마스터","반품 상품 조회"],["sub","play","https://drive.optiwork.co.kr/","로드뷰 드라이브","PC 웹 주행 체험"],["ind","ow","https://xn--o39aum6g720h.com/","가공견적.com","CNC 가공비 검토"],["ind","run","https://runbeta.app/","RunBeta","영문 서비스"],["ind","naru","https://talenaru.com/ko/","텔레나루","단편소설과 낭독"],["ind","naru","https://play.talenaru.com/","사건나루","인터랙티브 추리"],["ind","naru","https://studio.talenaru.com/","텔레나루 스튜디오","원고·전시·오디오·자막"],["ind","note","https://findmynote.com/","FindMyNote","노트북 비교와 리뷰"],["ind","box","https://xn--o80bm5r84ax63ci8b.com/","반품노트북.com","반품 노트북 입고"],["host","play","https://daily-finds-01a1abc1.lemony-fern-6289.chatgpt.site/","하루의 발견","틀린그림찾기"]];
const ROUTES=[["ow","https://ax.optiwork.co.kr/enterprise","제조 AX"],["factory","https://ax.optiwork.co.kr/enterprise#mes","MES"],["factory","https://ax.optiwork.co.kr/enterprise#erp","ERP"],["ow","https://ax.optiwork.co.kr/cad","OPTIWORK CAD"],["ow","https://ax.optiwork.co.kr/quote-workflow","견적 접수 자동화"],["ow","https://ax.optiwork.co.kr/quote-workflow/console","견적 콘솔 시연"],["ow","https://ax.optiwork.co.kr/ai-training","기업 AI 교육"],["ow","https://ax.optiwork.co.kr/it-care","IT 운영지원"],["ow","https://company.optiwork.co.kr/projects","프로젝트"],["life","https://company.optiwork.co.kr/projects#cablenote","케이블노트 개발 화면"],["run","https://ai.optiwork.co.kr/testdock/","RunBeta 한국어"],["run","https://ai.optiwork.co.kr/testdock/dashboard/#demo","보고서 시연"],["run","https://optiwork.co.kr/testdock/app","고객 로그인"],["tok","https://ai.optiwork.co.kr/insights/lab/","LLM 실측 자료"],["ow","https://company.optiwork.co.kr/insights","인사이트"],["ow","https://company.optiwork.co.kr/contact","기업 문의"]];
;
'use strict';
const personal=typeof OWNER!=='undefined';
const filterNames={all:'전체',live:'서비스·앱',media:'공개 콘텐츠',info:'소개·시연',code:'공개 코드',dev:'개발·검증',past:'제작 기록',plan:'기획',talk:'문의',internal:'내부용',hold:'보류·확인',outside:'협업·외부'};
const captions={ow:'옵티웍',...Object.fromEntries(brands.map(([k,n])=>[k,n])),...(personal?OWNER.groups:{})};
const summaryLabels={ow:'기업 서비스와 도구',factory:'제조 시스템과 기능',qalt:'실행 도구와 AI 연구',tok:'벤치마크와 자료실',run:'테스트 서비스',studio:'제작 영상과 편집 도구',naru:'이야기와 제작 도구',magenta:'채널과 뮤직비디오',note:'노트북 구매 가이드',box:'반품과 가격 비교',eco:'검수와 판매 문의',play:'게임과 시제품',life:'생활 앱'};
const items4=[...CATALOG,...(personal?OWNER.extra:[])];
const accents={ow:'#007b76',factory:'#c34410',qalt:'#b31461',tok:'#c5096e',run:'#215539',studio:'#b74511',naru:'#816527',magenta:'#b6136b',note:'#684023',box:'#b23316',eco:'#246132',play:'#6230bb',life:'#146457'};
const order4=Object.keys(filterNames);
const escape4=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const compact4=s=>String(s).toLowerCase().replace(/[\s·・\u2013_\-\.]/g,'');
const field4=(v,s)=>compact4(v).includes(compact4(s));
const count4=id=>items4.filter(r=>r.b===id).length;
const symbol4=b=>b==='ow'?pic('ow-mark-light','','corp-id'):brands.some(x=>x[0]===b)?identity(b,{mark:true,decorative:true,dark:false}):ic('grid',23);
function textLink(u,label,cls='entry-link'){
 if(!/^https:\/\//.test(u))return '';
 return go(escape4(u),escape4(label),cls);
}
function actions4(r){
 return r.links.map(([u,a])=>{
  if(u==='!contact')return ask(a,r.n,'entry-link');
  if(u==='!demo')return `<button class="entry-link" data-demo>${a} ${ic('play',16)}</button>`;
  if(u==='!audit')return current==='eco'?`<button class="entry-link" data-scroll="checklist">${a}${ic('down',17)}</button>`:jump('eco',a,'entry-link');
  return textLink(u,a)
 }).join('')
}
function ownerDetails(r){
 if(!personal)return '';
 const n=OWNER.notes[r.id];
 return `<details class="owner-detail"><summary>${n?'원장 '+String(r.id).padStart(3,'0'):'추가 기록'} · 근거 보기</summary>${n?`<p>${escape4(n.title)}　／　원장 기준 ${escape4(n.stage)}</p>${r.d!==n.desc?`<p>${escape4(n.desc)}</p>`:''}<p>${n.source.map(escape4).join('<br>')}</p>`:`<p>기존 168개 항목과 구별한 추가 서비스·콘텐츠 또는 기존 제품의 별도 이용 경로입니다.</p>`}</details>`
}
function makeCard(r,scope){
 const brand=captions[r.b],href=brands.some(x=>x[0]===r.b)?'#'+r.b:r.b==='ow'?'#projects/ow':'#projects/'+r.b;
 const byline=scope==='all'?`<a class="byline" href="${href}">${symbol4(r.b)} ${escape4(brand)}</a>`:`<span>${escape4(r.k)}</span>`;
 return `<article class="work-card st-${r.s}" style="--tone:${accents[r.b]||'#535467'}">
 <div class="work-meta">${byline}<span class="state">${filterNames[r.s]}</span></div>
 <h3>${escape4(r.n)}</h3><p>${escape4(r.d)}</p>
 ${r.links.length?`<div class="work-actions">${actions4(r)}</div>`:''}${ownerDetails(r)}</article>`
}
function searchBox4(place,tag='find4'){
 return `<label class="search4"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg><input type="search" id="${tag}" aria-label="${place}" placeholder="${place}" maxlength="120" autocomplete="off"></label>`
}
function toggle4(key,caption,group='view'){
 return `<button type="button" data-${group}="${key}" aria-pressed="${key==='all'}">${escape4(caption)}</button>`
}
let explorer,renderLimit=18,libraryLimit=9;
const archives=Object.entries(LIBRARIES).flatMap(([b,rows])=>rows.map(([n,url,kind])=>({b,n,url,kind})));
function projectPage(scope='all',full=true){
 const f=fieldScope(scope),name=f?f.name+' 프로젝트':full?(personal?'내 프로젝트 대장':'전체 프로젝트'):summaryLabels[scope];
 const isLibrary=f?f.members.some(k=>LIBRARIES[k]):!!LIBRARIES[scope];
 const n=items4.filter(r=>scopeIncludes(scope,r)).length;
 return `<aside class="explore4 ${full?'full4':'in-brand'} tone-${f?.id||scope}" id="worklist" aria-label="${name}" style="--tone:${f?.ink||accents[scope]||'#007872'}">
  <div class="wrap">
  ${full?`<div class="trail4"><a href="#home">OPTIWORK</a> / <a href="#brands">브랜드</a> / <span>프로젝트</span></div>`:''}
  <div class="e-head"><div><small>${full?'PROJECT INDEX':escape4(f?fieldTitle(f):captions[scope])+'　/　PROJECTS'}</small>
   <${full?'h1':'h2'}>${name} <b id="total4">${n}</b></${full?'h1':'h2'}></div>
   <div class="jump4">${!full?jump('projects','전체 프로젝트','link'):jump('brands','브랜드별 보기','link')}${jump('domains','서비스 주소','link')}</div>
  </div>
  ${full?`<p class="intro4">${personal?'내부 보관용입니다. 기존 원장 168개와 추가 항목을 함께 표시합니다. 근거 보기에서 이전 분류와 기록을 대조할 수 있습니다.':'웹서비스와 앱을 바로 열거나, 브랜드별로 영상·공개 코드와 개발 중인 작업을 찾아보세요.'}</p>`:''}
  <div class="toolbar4">
    ${full?`<select aria-label="브랜드 선택" id="brand4"><option value="all">모든 브랜드</option>${Object.keys(captions).map(k=>`<option value="${k}" ${scope===k?'selected':''}>${escape4(captions[k])} (${count4(k)})</option>`).join('')}</select>`:''}
    ${searchBox4(full?'프로젝트, 작품, 주소 검색':'이름이나 기능 검색')}
    <button class="clear4" data-clear4>${ic('rew',16)} 초기화</button>
  </div>
  <div class="tabs4" id="tabs4"></div>
  <div class="summary4"><span id="results4" role="status" aria-live="polite"></span>${isLibrary||full?`<button data-scroll="library4">작품 모음</button>`:''}</div>
  <div id="workgrid"></div><div id="more4"></div>
  <div id="library4"></div></div></aside>`
}
function startProject(scope,full){
 explorer={scope,full,state:'all',q:'',type:'all'};
 renderLimit=full?18:30;libraryLimit=9;paint4();
}
function paint4(){
 if(!$('#workgrid'))return;
 const {scope,state,q,full}=explorer;
 const f=fieldScope(scope),group=items4.filter(r=>scopeIncludes(scope,r));
 const available=order4.filter(k=>k==='all'||group.some(r=>r.s===k));
 const bar=$('#tabs4');
 if(bar.dataset.scope!==scope){
  bar.dataset.scope=scope;
  bar.innerHTML=available.map(k=>toggle4(k,filterNames[k]+' '+(k==='all'?group.length:group.filter(r=>r.s===k).length))).join('');
 }
 bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===state)));
 const rows=group.filter(r=>(state==='all'||state===r.s)&&field4([r.n,r.k,r.d,captions[r.b],r.links.flat().join(' '),personal?OWNER.notes[r.id]?.title:'',personal?String(r.id).padStart(3,'0'):''].join(' '),q)).sort((a,b)=>order4.indexOf(a.s)-order4.indexOf(b.s));
 const collection=['media','all'].includes(state)?archives.filter(r=>scopeIncludes(scope,r)&&field4([r.n,captions[r.b],r.kind,r.b==='naru'?'텔레나루 단편소설':'유튜브 노트북 리뷰'].join(' '),q)):[];
 $('#total4').textContent=group.length;
 $('#results4').textContent=(scope==='all'?'전체':f?fieldTitle(f):captions[scope])+' · 프로젝트 '+rows.length+'개'+(collection.length?'　/　개별 작품 '+collection.length+'편':'');
 $('#workgrid').innerHTML=rows.slice(0,renderLimit).map(r=>makeCard(r,full||f?'all':scope)).join('');
 if(!rows.length&&!collection.length)$('#workgrid').innerHTML=`<div class="empty4">일치하는 항목이 없습니다.<button data-clear4>필터 초기화 ${ic('rew',16)}</button></div>`;
 $('#more4').innerHTML=rows.length>renderLimit?`<button data-more4>프로젝트 더 보기　${renderLimit} / ${rows.length} ${ic('chev',17)}</button>`:'';
 const library=$('#library4');
 const shortcut=$('[data-scroll="library4"]');
 if(shortcut){
   shortcut.hidden=!collection.length;
   shortcut.innerHTML=(scope==='naru'||f?.id==='studio'?'단편 서재':scope==='note'||f?.id==='life'?'영상 모음':'작품 모음')+' '+collection.length+' '+ic('down',17)
 }
 if(!collection.length){library.innerHTML='';library.hidden=true;return}
 library.hidden=false;
 library.innerHTML=`<div class="library-head"><h2>${scope==='note'?'노트북 영상':scope==='naru'?'단편 서재':'작품 모음'} <b>${collection.length}</b></h2>
 <div class="tabs4">${[['all','전체'],['naru','단편'],['video','영상'],['short','쇼츠']].filter(([k])=>k==='all'||collection.some(r=>inLibrary(k,r))).map(([k,v])=>toggle4(k,v,'lib')).join('')}</div></div><div id="library-rows"></div><div id="library-more"></div>`;
 if(!collection.some(r=>inLibrary(explorer.type,r)))explorer.type='all';
 explorer.library=collection;paintLib()
}
function inLibrary(t,r){return t==='all'||(t==='naru'?r.b==='naru':t==='video'?r.kind==='영상':r.kind==='쇼츠')}
function paintLib(){
 const records=explorer.library.filter(r=>inLibrary(explorer.type,r));
 $$('[data-lib]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lib===explorer.type)));
 $('#library-rows').innerHTML=records.slice(0,libraryLimit).map(r=>`<a class="piece" href="${escape4(r.url)}" target="_blank" rel="noopener noreferrer"><span>${r.b==='naru'?'단편 · '+escape4(r.kind):'FindMyNote · '+escape4(r.kind)}</span><b>${escape4(r.n)}</b>${ic('up',18)}</a>`).join('');
 $('#library-more').innerHTML=records.length>libraryLimit?`<button data-readmore>작품 더 보기　${libraryLimit} / ${records.length} ${ic('chev',17)}</button>`:''
}
function enterProject(id){
 let target=$('#worklist');
 if(!target)return;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});scrollToElement(target)
}
function projectInputs(t){
 if(t.id==='find4'){explorer.q=t.value.trim();renderLimit=explorer.full?18:30;libraryLimit=9;paint4()}
 if(t.id==='brand4'){history.replaceState(null,'',t.value==='all'?'#projects':'#projects/'+t.value);explorer.scope=t.value;explorer.state='all';explorer.type='all';renderLimit=18;libraryLimit=9;paint4()}
 if(t.id==='findDomain')paintDomains()
}
function projectClick(b){
 const d=b.dataset;
 if('view' in d){explorer.state=d.view;renderLimit=explorer.full?18:30;libraryLimit=9;paint4()}
 if('clear4' in d){
   const box=$('#find4');box.value='';const scope=$('#brand4');if(scope){scope.value='all';history.replaceState(null,'','#projects')}
   startProject(scope?'all':explorer.scope,explorer.full);box.focus({preventScroll:true})
 }
 if('more4' in d){const old=renderLimit;renderLimit+=18;paint4();const next=$$('#workgrid article')[old];if(next){next.tabIndex=-1;next.focus({preventScroll:true});scrollToElement(next)}}
 if('lib' in d){explorer.type=d.lib;libraryLimit=9;paintLib()}
 if('readmore' in d){const old=libraryLimit;libraryLimit+=12;paintLib();const next=$$('.piece')[old];if(next){next.focus({preventScroll:true});scrollToElement(next)}}
 if('domain' in d){domainMode=d.domain;paintDomains()}
 if('resetDomains' in d){domainMode='all';$('#findDomain').value='';paintDomains()}
}

let domainMode='all';
const domains4=[...['main','alias','sub','ind','host'].flatMap(k=>ADDRESSES.filter(r=>r[0]===k)),...ROUTES.map(([b,u,n])=>['path',b,u,n,'본사 사이트'])];
const labels4={all:'전체',main:'대표 주소',sub:'서브도메인',ind:'독립 도메인',host:'외부 호스팅',path:'본사 메뉴',alias:'연결 주소'};
const pretty4=url=>url.replace(/^https:\/\//,'').replace(/\/$/,'').replace('xn--o39aum6g720h.com','가공견적.com').replace('xn--o80bm5r84ax63ci8b.com','반품노트북.com');
function domainPage(){
 domainMode='all';
 return `<section class="wrap full4 domain4"><div class="trail4"><a href="#home">OPTIWORK</a> / <span>서비스 주소</span></div>
 <div class="e-head"><div><small>SERVICE DIRECTORY</small><h1>서비스 주소</h1></div>${jump('projects','전체 프로젝트','link')}</div>
 <p class="intro4">옵티웍이 운영하는 웹서비스와 제품별 접속 경로를 모았습니다.</p>
 <div class="domain-main"><div><small>OPTIWORK　/　대표 도메인</small><strong>optiwork.co.kr</strong><p>www.optiwork.co.kr도 이 주소로 연결됩니다.</p></div>${go(company+'/','홈페이지 열기')}</div>
 <div class="toolbar4">${searchBox4('이름이나 도메인으로 검색','findDomain')}<button data-reset-domains class="clear4">${ic('rew',16)} 초기화</button></div>
 <div class="tabs4">${Object.keys(labels4).map(k=>toggle4(k,labels4[k],'domain')).join('')}</div>
 <div id="domain-count" class="summary4" role="status"></div>
 <div id="domain-table"></div>
 ${personal?OWNER.domainMemo:''}</section>`
}
function paintDomains(){
 const q=$('#findDomain').value.trim();
 const rows=domains4.filter(([type,b,u,n,desc])=>(domainMode==='all'||type===domainMode)&&field4([u,pretty4(u),captions[b],labels4[type],n,desc].join(' '),q));
 $$('[data-domain]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.domain===domainMode)));
 $('#domain-count').textContent='접속 경로 '+rows.length+'개 · 2026. 12. 28 기준';
 $('#domain-table').innerHTML=rows.map(([type,b,u,n,desc])=>`<div class="domain-row">
 <span class="dtype">${labels4[type]}</span><span class="domain-brand">${symbol4(b)}<span><b>${escape4(n)}</b><small>${escape4(desc)}</small></span></span>
 ${textLink(u,pretty4(u),'address4')} <button data-clip="${escape4(u)}" title="주소 복사" aria-label="${escape4(n)} 주소 복사">${ic('copy',16)} <span>복사</span></button></div>`).join('')||'<div class="empty4">이 주소와 일치하는 서비스가 없습니다.</div>'
}
async function copy4(btn){
 try{
  await navigator.clipboard.writeText(btn.dataset.clip);
  btn.innerHTML=ic('check',16)+'<span>완료</span>';
  setTimeout(()=>{if(btn.isConnected)btn.innerHTML=ic('copy',16)+'<span>복사</span>'},1800)
 }catch{
   show(`<h2 id="modalTitle">주소 복사</h2><p>선택된 주소를 복사하세요.</p><input id="urlCopy" aria-label="서비스 주소" readonly value="${escape4(btn.dataset.clip)}">`);$('#urlCopy').select()
 }
}
function addIndex(id,i,section){
 if(i>=0){
  const root=content.firstElementChild;
  const first=root.firstElementChild;
  const useEnd=['life','tok','note','box','eco'].includes(id);
  const before=useEnd?null:first.nextElementSibling;
  const holder=document.createElement('div');
  holder.innerHTML=projectPage(id,false);root.insertBefore(holder.firstElementChild,before);
  startProject(id,false)
 }else if(id==='projects'){startProject(section,true)}
 else if(id==='domains'){paintDomains()}
}

;
'use strict';
// Preserve the original brand URLs. The parent has a separate #field/<key> route.
const fields=[
 {id:'ax',name:'AX',image:'robot',hint:'제조 혁신 · MES · ERP',color:'#7DD6FF',ink:'#075A85',
  text:'제조 현장의 생산과 품질, 경영에 필요한 데이터를 연결합니다.',
  members:['factory'],service:'기업 AX 도입 상담'},
 {id:'ai',name:'AI',image:'server',hint:'로컬 AI · 개발 도구',color:'#C3AAFF',ink:'#6840CF',
  text:'내 장비에 맞는 AI 모델을 찾고, 성능을 측정하고, 앱을 테스트합니다.',
  members:['qalt','tok','run'],service:'AI 도구와 개발 지원'},
 {id:'studio',name:'Studio',image:'film',hint:'영상 · 스토리 · 음악',color:'#FFAC83',ink:'#B53B20',
  text:'제품을 소개하는 영상부터 소설과 뮤직비디오까지, 이야기를 만듭니다.',
  members:['studio','naru','magenta'],service:'영상 및 콘텐츠 제작'},
 {id:'life',name:'Life',image:'note',hint:'생활 앱 · 쇼핑 · 게임',color:'#7CE6B4',ink:'#08674C',
  text:'노트북을 고르고, 지출과 육아를 기록하고, 게임을 즐기는 일상을 돕습니다.',
  members:['life','note','box','eco','play'],service:'생활 서비스와 앱'}
];
const fieldMap=Object.fromEntries(fields.map(f=>[f.id,f]));
const fieldOfBrand=key=>fields.find(f=>f.members.includes(key));
const fieldScope=scope=>scope.startsWith('field/')?fieldMap[scope.slice(6)]:null;
const fieldHref=f=>'field/'+f.id;
const fieldTitle=f=>'OPTIWORK '+f.name;
// Project ownership stays intact. Only the placement of corporate work varies by topic.
const companyFields={ai:[4,14,15,16,22,201],studio:[12]};
function projectField(r){
 if(r.b!=='ow')return fieldOfBrand(r.b);
 return fieldMap[Object.keys(companyFields).find(k=>companyFields[k].includes(r.id))||'ax']
}
function scopeIncludes(scope,r){
 const f=fieldScope(scope);
 return f?projectField(r)===f:scope==='all'||scope===r.b
}
function fieldHeader(f){
 return `<div class="wrap row">${logo}<nav aria-label="사업 분야">${fields.map(part=>`<a href="#${fieldHref(part)}" ${part===f?'aria-current="page"':''}>${part.name}</a>`).join('')}</nav>
 <div class="row tools">${ask('문의하기',f?.service||'옵티웍 프로젝트 문의','consult')}<button class="hamb" data-menu aria-label="메뉴 열기">${ic('menu',25)}</button></div></div>`
}
function parentLink(f){
 return `<a class="index" href="#${fieldHref(f)}" aria-label="${fieldTitle(f)} 분야로 돌아가기">${ic('left',17)}<span>${f.name} 전체</span></a>`
}
function adjacent(i,offset){
 const f=fieldOfBrand(brands[i][0]),siblings=f.members;
 if(siblings.length===1)return ['business','AX 도입 안내'];
 const key=siblings[(siblings.indexOf(brands[i][0])+offset+siblings.length)%siblings.length];
 return brands.find(b=>b[0]===key)
}
function brandHeader(i){
 const [id,name]=brands[i],f=fieldOfBrand(id),next=adjacent(i,1);
 return `<div class="wrap row"><a href="#home" class="logo" aria-label="옵티웍 홈"><picture><source media="(max-width:390px)" srcset="${art['ow-mark-dark']}">${pic('ow-main-dark','OPTIWORK')}</picture></a><span class="divider"></span><b class="brandcrumb">${identity(id,{mark:true,dark:true,decorative:true})}${name}</b>
 <a class="workJump" href="#${id}/work">프로젝트 ${count4(id)} ${ic('down',14)}</a>${parentLink(f)}
 <a class="next" aria-label="${next[1]} 보기" href="#${next[0]}">${next[0]==='business'?'AX 도입 안내':'다음 브랜드'} ${ic()}</a></div>`
}
function faceHeader(){
 return `<div class="wrap row">${logo}<div class="face-actions"><button data-profile>회사 소개</button>${ask('문의하기','옵티웍 프로젝트 문의','consult')}</div></div>`
}
function companyProfile(){
 return `<small>ABOUT OPTIWORK</small><h2 id="modalTitle">옵티웍</h2>
 <p>옵티웍은 중소·중견기업의 생산과 경영을 돕는 소프트웨어를 만듭니다. 공장의 작업 지시부터 사무실의 견적과 발주까지, 실제 업무에 맞춰 시스템을 설계합니다.</p>
 <p>직접 개발한 AI 도구와 생활 앱을 선보이고, 영상과 소설, 음악으로 새로운 이야기도 전합니다.</p>
 <div class="actions">${jump('business','기업 AX 도입 안내')}${ask('문의하기','옵티웍 프로젝트 문의','link')}</div>`
}
function faceFooter(){
 return `<div class="wrap face-end"><span>© OPTIWORK</span><nav class="public-links"><a href="https://company.optiwork.co.kr/insights">인사이트</a><a href="https://company.optiwork.co.kr/privacy">개인정보처리방침</a><a href="https://company.optiwork.co.kr/terms">이용약관</a></nav><a href="mailto:${email}">${email}</a></div>`
}
function face(){
 return `<div class="face-wrap wrap">
 <section class="face-intro">
 <div class="face-copy"><h1>일을 바꾸는 기술,<br>일상을 채우는 콘텐츠<em>.</em></h1>
 <p>옵티웍은 기업용 소프트웨어와 AI 도구,<br class="tiny-break"> 영상과 생활 앱을 만듭니다.</p></div>
 <div class="figure-o" aria-hidden="true"><canvas width="1260" height="960"></canvas></div>
 </section>
 <nav class="portals" aria-label="옵티웍 사업 분야">${fields.map(f=>`<a href="#${fieldHref(f)}" class="portal p-${f.id}" style="--tint:${f.color}">
 ${pic(f.image)}<div><strong>OPTIWORK <b>${f.name}</b></strong><span>${f.hint}</span></div>${ic('up',24)}</a>`).join('')}</nav>
 </div>`
}
function fieldFooter(){
 return `<div class="foot"><div class="wrap"><div class="row">${logo}<nav>${directoryLinks}</nav></div><div class="row legal"><span>© OPTIWORK</span><a href="mailto:${email}">${email}</a><div>${go(company+'/privacy','개인정보처리방침','')}${go(company+'/terms','이용약관','')}</div></div></div></div>`
}
const directoryLinks='<a href="#brands">전체 브랜드</a><a href="#projects">전체 프로젝트</a><a href="#domains">서비스 주소</a>';
function fieldMenu(){return fields.map(f=>`<a href="#${fieldHref(f)}">${fieldTitle(f)}</a>`).join('')+directoryLinks}

;
'use strict';
// A family of projected curves around an open centre, drawn once per visit.
function drawOrbit(){
 const canvas=$('.figure-o canvas');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const pi=Math.PI,tau=2*pi,c=Math.cos,s=Math.sin;
 ctx.translate(633,478);ctx.rotate(-.42);
 ctx.globalCompositeOperation='lighter';
 const light=ctx.createLinearGradient(-391,-180,374,240);
 [[0,'#3559ff'],[.25,'#567aff'],[.44,'#dfe8ff'],[.66,'#344bff'],[.87,'#89a7ff'],[1,'#6479fc']].forEach(([t,col])=>light.addColorStop(t,col));
 ctx.strokeStyle=light;
 for(let j=0;j<=186;j++){
  const u=j/186,phi=u*tau;
  ctx.beginPath();
  for(let i=0;i<=460;i++){
   const a=tau*i/460;
   const v=phi+2*a+.43*s(a*3+.65);
   const r=334+102*c(v)+21*s(a*3+1.5)+13*c(5*a+phi);
   const h=130*s(v)+67*c(2*a-.42)+31*c(a*3+phi);
   const x=r*c(a)+.32*h;
   const y=r*s(a)*.78-.47*h;
   if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
  }
  ctx.lineWidth=j%9===0?1.6:1.05;
  ctx.globalAlpha=(.17+.24*(1+c(phi*3))*.5)*(j%9===0?1.5:1);
  ctx.closePath();ctx.stroke()
 }
}
;
'use strict';
const ventureNav={
 ax:[['#business','AX 도입 안내'],['#factory','FactoryBrain'],['axKits','제조 도구'],['worklist','프로젝트']],
 ai:[['aiTools','개발 도구'],['#tok','모델 벤치마크'],['github','GitHub'],['worklist','프로젝트']],
 studio:[['studioSeries','제작 분야'],['#naru','NARU'],['#magenta','마젠타 스테이션'],['worklist','전체 작업']],
 life:[['#life','생활 앱'],['#note','노트북 찾기'],['#play','게임'],['worklist','전체 서비스']]
};
const entry=(id,num=0)=>CATALOG.find(r=>r.id===id).links[num][0];
const arrows=()=>ic('right',18);
function localButton(to,name,cls=''){return `<button class="${cls}" data-scroll="${to}">${name}</button>`}
function ventureWord(f){
 return `<a class="venture-word" href="#${fieldHref(f)}" aria-label="${fieldTitle(f)} 첫 화면">${pic('ow-'+f.id+'-'+(['studio','ai'].includes(f.id)?'dark':'light'),fieldTitle(f))}</a>`
}
function ventureLinks(f){
 return ventureNav[f.id].map(([to,n])=>to==='github'?go(entry(30),n,'read-github'):to.startsWith('#')?`<a href="${to}">${n}</a>`:localButton(to,n)).join('')
}
function ventureHeader(f){
 if(!f)return fieldHeader(null);
 return `<div class="vwrap row">${ventureWord(f)}<nav aria-label="${f.name} 주요 메뉴">${ventureLinks(f)}</nav><div class="v-controls">
 <a class="toface" href="#home" aria-label="모든 분야로 돌아가기">${ic('grid',16)}<span>모든 분야</span></a>
 ${f.id==='ai'?go(entry(44),'AI 데일리','v-headcta read-daily'):f.id==='life'?localButton('lifeDiscover','서비스 찾기','v-headcta'):ask(f.id==='ax'?'도입 상담':'제작 문의',f.service,'v-headcta')}
 <button aria-label="메뉴 열기" data-vmenu>${ic('menu',24)}</button></div></div>`
}
function ventureFooter(f){
 return `<div class="v-end"><div class="vwrap"><div class="row">${ventureWord(f)}<nav aria-label="모든 분야">${fields.filter(x=>x!==f).map(x=>`<a href="#${fieldHref(x)}">${fieldTitle(x)}</a>`).join('')}</nav></div>
 <div class="v-endbase"><a href="#home">${ic('left',15)} OPTIWORK</a><a href="mailto:${email}">${email}</a>${directoryLinks}</div></div></div>`
}
const subLink=(key,inside,cls='')=>`<a class="subcard v-sub ${cls}" href="#${key}">${inside}</a>`;
const glyphV=id=>identity(id,{mark:true,dark:false,decorative:true});
const buttonV=(link,name,cls='v-button')=>`<a href="#${link}" class="${cls}">${name} ${arrows()}</a>`;
const renderV={
 ax(){
  return `<section class="axfront vwrap">
   <div class="axcopy"><small>MANUFACTURING　/　AX</small><h1>공장의 흐름을<br><em>한눈에.</em></h1>
   <p>수주부터 생산, 검사, 출하까지.<br>중소·중견기업에 맞춘 MES와 ERP를 구축합니다.</p>
   <div class="v-actions">${buttonV('business','도입 과정 보기')}<button class="ax-try" data-demo>${ic('play',14)} 출하 시연하기</button></div></div>
   <figure class="axpic">${pic('robot','제조 공장의 로봇 용접 장면')}
    <div class="ax-order"><div class="row"><b>작업지시 현황</b><span>시연 데이터</span></div><div class="ax-numbers">${[['수주',100],['생산',98],['품질 합격',90]].map(([k,n])=>`<div>${k}<strong>${n}<i>개</i></strong></div>`).join('')}</div><div class="axbar"><i></i></div></div>
   </figure></section>
   <section class="axlines vwrap" aria-label="기업 솔루션">
    ${subLink('business',`<small>01　 /　 CONSULTING</small><h2>기업 AX 도입 안내 ${arrows()}</h2><p>현장 진단부터 시범 적용, 운영과 교육까지</p>`)}
    ${subLink('factory',`<small>02　 /　 SOFTWARE</small><h2>${glyphV('factory')} FactoryBrain ${arrows()}</h2><p>작업지시와 재고, 품질 이력을 잇는 제조 관리 시스템</p>`)}
   </section>
   <section id="axKits" class="axkits"><div class="vwrap"><h2>현장에서 바로 쓰는 도구</h2><div>${[[5,'업체모아','공정별 협력사 찾기','upchemoa-search'],[6,'가공견적.com','가공비 검토하기','machining-real'],[7,'OPTIWORK CAD','Android 앱 설치','step-view']].map(([i,title,caption,a])=>go(entry(i),pic(a)+`<span>${title}<b>${caption}</b></span>`,'ax-tool')).join('')}</div></div></section>`
 },
 ai(){
  return `<section class="aifront"><div class="vwrap"><div class="aicopy"><small><i></i> LOCAL AI　/　MODEL LAB</small>
   <h1>내 장비에서<br>어떤 <em>AI</em>가<br class="aicut"> 잘 돌아갈까<span>?</span></h1>
   <p>GPU에 맞는 모델을 찾고, 추론 속도를 비교하고,<br>로컬 환경에서 직접 실행해 보세요.</p>
   <div class="v-actions">${go(entry(42),'GPU별 모델 찾기','v-button')}${buttonV('tok','속도 비교하기','v-alt')}</div></div>
   <div class="aigraph"><canvas width="1100" height="730" aria-hidden="true"></canvas>
    <div class="ai-console"><div><span>INFERENCE　/　예시</span><b id="aiStat">4.0 s</b></div>
    <label for="aiRate">토큰 생성 속도 <output id="aiRateLabel" for="aiRate">32 tok/s</output></label>
    <input type="range" min="4" max="128" value="32" step="4" id="aiRate" aria-describedby="aiHelp"><p id="aiHelp">128토큰 출력 기준 · 첫 응답 대기 시간 제외</p></div>
   </div></div></section>
   <div id="aiTools" class="vwrap aitools">${[['qalt','QALT','로컬 모델 실행'],['tok','TokSpeed','모델 속도 비교'],['run','RunBeta','실기기 앱 테스트']].map(([k,n,d])=>subLink(k,`${identity(k,{mark:true,dark:true,decorative:true})}<div><h2>${n}</h2><p>${d}</p></div>${arrows()}`)).join('')}</div>
   <div class="vwrap dailybar"><div><small>AI DAILY</small><h2>옵티웍 AI 데일리</h2><p>국내외 AI 소식과 분석을 쉬운 설명과 심화 글로 읽어보세요.</p></div>${go(entry(44),'브리핑 읽기','v-button')}</div>`
 },
 studio(){
  return `<section class="studiofront"><div id="showcase" aria-live="polite">${reelPanel(0)}</div>
   <div class="vwrap studio-switch"><div>${productions.map(([k,genre],i)=>`<button data-feature="${i}" aria-pressed="${i===0}"><b>0${i+1}</b> ${genre}</button>`).join('')}</div>
   <div><button data-cut="-1" aria-label="이전 작품">${ic('left',22)}</button><button data-cut="1" aria-label="다음 작품">${ic('right',22)}</button></div></div></section>
   <section class="vwrap" id="studioSeries"><div class="studio-ed"><small>OUR WORK</small><h2>세 가지 시선</h2></div>
   <div class="studio-series">${[['studio','film','영상 제작','제품과 브랜드 필름'],['naru','naru','NARU','소설과 인터랙티브 스토리'],['magenta','magenta','마젠타 스테이션','애니메이션 뮤직비디오']].map(([id,a,n,s],j)=>subLink(id,`<figure>${pic(a)}<b>0${j+1}</b></figure><div><h3>${n} ${arrows()}</h3><p>${s}</p></div>`)).join('')}</div></section>`
 },
 life(){
  return `<div class="vwrap"><section class="lifefront">
   <div class="life-picks" aria-label="추천 서비스">${lifePicks.map(([n],i)=>`<button aria-pressed="${i===0}" data-lifechoice="${i}">${n}</button>`).join('')}</div>
   <div id="lifePick" aria-live="polite">${lifePanel(0)}</div>
   </section><section id="lifeDiscover"><h2>오늘은 뭐가 필요하세요?</h2>
   <div class="life-shelf">${[['life','생활 앱','육아와 가계부'],['note','FindMyNote','노트북 비교'],['box','반품마스터','반품 특가 찾기'],['eco','에코노트북','중고·리퍼 상담'],['play','OPTIWORK Play','게임 한 판']].map(([id,n,s])=>subLink(id,`<div>${glyphV(id)}</div><h3>${n}</h3><p>${s}</p>`)).join('')}</div></section></div>`
 }
};
const productions=[
 ['film','필름','작은 디테일이<br>눈에 들어오는 순간','2027 ROG 제피러스 360° · 비공식 제품 콘셉트','영상 보기',55],
 ['naru','스토리','당신의 선택으로<br>달라지는 결말','사건나루 · 단서로 풀어가는 인터랙티브 추리','사건 시작하기',68],
 ['magenta','뮤직비디오','지구가 망해도<br>밥은 줘야지','마젠타 스테이션 · 애니메이션 뮤직비디오','뮤직비디오 보기',74]
];
function reelPanel(i){
 const [img,genre,title,text,action,id]=productions[i];
 return `<div class="stagepic">${pic(img)}</div><div class="vwrap st-text"><small>SELECTED WORKS　 /　 0${i+1}</small>
 <h1>${title}</h1><p>${text}</p>${go(entry(id),(i===1?'':ic('play',15))+action,'st-watch')}</div>`
}
const lifePicks=[
 ['육아','우리 아이의 하루,<br>함께 기록해요.','수유와 수면 시간을 남기면 다음에 돌보는 사람도 바로 확인할 수 있어요.','베이비 라이프',105],
 ['가계부','이번 달 지출,<br>어디에 썼을까요?','영수증을 남기고 식비, 교통비와 생활비를 한눈에 살펴보세요.','가계부AI',104],
 ['쇼핑','내게 맞는 노트북,<br>함께 골라요.','사용 목적과 예산에 맞게 노트북을 비교하고 영상으로 살펴보세요.','FindMyNote',77],
 ['게임','잠깐 쉬어 갈까요?<br>두 그림을 비교해요.','하루의 발견에서 숨은 차이를 찾아보세요.','하루의 발견',94]
];
function lifePanel(i){
 const [,headline,body,app,id]=lifePicks[i];
 const icon=i===0?'existing-baby':'existing-money',sample=apps[1-i];
 const scene=i<2?`<div class="life-note">${pic(icon)}<div><b>${app}</b><small>예시 화면</small></div>${sample[6].map(([a,b],j)=>`<p><i>${['●','◆','✦'][j]}</i>${a}<strong>${b}${i?'원':''}</strong></p>`).join('')}</div>`:pic(i===2?'note':'play','','life-photo');
 return `<div class="life-choice lopt${i}"><div class="life-text"><h1>${headline}</h1><p>${body}</p>${go(entry(id),app+(i<2?' 설치':' 열기'),'v-button')}</div>
 <div class="life-scene"><i></i>${scene}<span class="life-float">${i===0?'♥':i===1?'₩':i===2?'✓':'✦'}</span></div></div>`
}
function changeRate(){
 const rate=Number($('#aiRate').value);
 $('#aiStat').textContent=(128/rate).toFixed(1)+' s';$('#aiRateLabel').textContent=rate+' tok/s';
 if($('.aigraph canvas').hasAttribute('data-ow-signal'))return;
 const ctx=$('.aigraph canvas').getContext('2d');if(!ctx)return;
 ctx.clearRect(0,0,1100,730);
 const c=ctx.createLinearGradient(90,0,1050,0);
 for(const [x,col] of [[0,'#643cf1'],[.27,'#ab7bff'],[.64,'#7b5dfc'],[1,'#3fe2ff']])c.addColorStop(x,col);
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle=c;
 for(let row=0;row<=56;row++){
  let v=row/56;ctx.globalAlpha=.26+.39*v;ctx.lineWidth=1.7;
  ctx.beginPath();
  for(let x=0;x<=1100;x+=3){
   let u=x/1100,t=u*6.3+v*2.2;
   let y=280+v*129+(115+rate*.39)*Math.sin(t+.14)*Math.cos(u*5-v*3)-122*Math.sin(t*1.45-.9)*Math.sin(u*Math.PI)-165*Math.sin(u*3.14);
   if(!x)ctx.moveTo(x,y);else ctx.lineTo(x,y)
  }
  ctx.stroke()
 }
}
function focusSection(id){
 const target=document.getElementById(id);
 if(!target)return;
 target.tabIndex=-1;target.focus({preventScroll:true});scrollToElement(target)
}
function ventureClick(d){
 if('vmenu' in d){
  const f=fieldScope(current);
  show(`<small id="modalTitle">${fieldTitle(f)}</small><nav class="v-menu">${ventureLinks(f)}<a href="#home">모든 분야</a></nav>${ask('문의하기',f.service)}`)
 }
 if('feature' in d||'cut' in d){
  const n=Number($('[data-feature][aria-pressed=true]').dataset.feature);
  const pos='feature' in d?Number(d.feature):(n+Number(d.cut)+productions.length)%productions.length;
  $('#showcase').innerHTML=reelPanel(pos);pressed('[data-feature]',pos)
 }
 if('lifechoice' in d){$('#lifePick').innerHTML=lifePanel(Number(d.lifechoice));pressed('[data-lifechoice]',Number(d.lifechoice))}
}
function venturePage(f){
 return `<article class="venture venture-${f.id}">${renderV[f.id]()}${projectPage(fieldHref(f),false)}</article>`
}
;
'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion:reduce)');
const modal=$('#modal'), content=$('#content'), topbar=$('#header');
let current='',slide=0,filter=0,qaTimer=0,waveId=0,gameId=0;
const pressed=(q,on)=>$$(q).forEach((x,j)=>x.setAttribute('aria-pressed',String(j===on)));
const scrollToElement=e=>{window.scrollTo({top:e.getBoundingClientRect().top+scrollY-topbar.offsetHeight-(personal?34:0),behavior:reduce.matches?'instant':'smooth'})};
function onScroll(){topbar.classList.toggle('dark',scrollY>25)}
let lastField=null;
function route(){
 const [id,target]=((/^#library(?:\/|$)/.test(location.hash)?'':location.hash.slice(1))||(personal?'projects':document.documentElement.dataset.start||'home')).split('/');
 if(id==='content'&&current){content.focus();return}
 const scope=id==='projects'&&Object.hasOwn(captions,target)?target:'all';
 const i=brands.findIndex(b=>b[0]===id);
 const anchor=['solutions','process','about'].includes(id);
 const field=id==='field'&&Object.hasOwn(fieldMap,target)?fieldMap[target]:null;
 const page=field?fieldHref(field):anchor?'business':i>=0||['brands','projects','domains','business'].includes(id)?id:'home';
 const prev=current;
 if(modal.open)modal.close();
 if(current.startsWith('field/')&&current!==page){
  lastField={key:current,query:$('#find4').value,state:explorer.state,type:explorer.type,renderLimit,libraryLimit,y:scrollY}
 }
 const restore=field&&lastField?.key===page&&prev!=='home'&&prev!==page&&!prev.startsWith('field/');
 if(page==='home')lastField=null;
 if(page!==current||page==='projects'){
   current=page;slide=0;
   clearTimeout(qaTimer);cancelAnimationFrame(waveId);cancelAnimationFrame(gameId);
   document.body.classList.toggle('face',page==='home');
   topbar.className=i>=0?'mini':page==='home'?'face-top':page==='business'?'over':'field-top';
   document.body.dataset.division=field?.id||'';
   topbar.innerHTML=i>=0?brandHeader(i):page==='home'?faceHeader():page==='business'?businessHeader():ventureHeader(field);
   const favicon=$('link[rel="icon"]');
   favicon.href=i>=0?(art['existing-'+(id==='naru'?'tale':id)]||art[id+'-mark-on-light']):art['ow-mark-light'];
   content.innerHTML=field?venturePage(field):i>=0?pages[id]():page==='home'?face():page==='business'?business():page==='projects'?projectPage(scope,true):page==='domains'?domainPage():directory(filter);
   if(field){
    startProject(page,false);
    if(field.id==='ai')changeRate();
    if(restore){
     $('#find4').value=lastField.query;
     Object.assign(explorer,{q:lastField.query.trim(),state:lastField.state,type:lastField.type});
     renderLimit=lastField.renderLimit;libraryLimit=lastField.libraryLimit;paint4()
    }
   }else addIndex(id,i,scope);
   $('#footer').innerHTML=page==='home'?faceFooter():i>=0?footer(i):field?ventureFooter(field):fieldFooter();
   const title=field?fieldTitle(field):i>=0?brands[i][1]:page==='business'?'기업 AX · MES · ERP':page==='home'?'OPTIWORK':page==='domains'?'서비스 주소':page==='projects'?'전체 프로젝트':'브랜드';
   document.title=(personal?'[내부용] ':'')+title+' | 옵티웍';
   if(page==='home')drawOrbit();
   if(page==='qalt')waves();
   if(page==='note')pick(0);
   if(page==='box')savings();
   if(page==='tok')bench()
 }
 content.focus({preventScroll:true});
 if(anchor){
   const el=document.getElementById(id);
   el.setAttribute('tabindex','-1');el.focus({preventScroll:true});scrollToElement(el)
 }else if(i>=0&&target==='work'){enterProject(id)}
 else if(restore){window.scrollTo(0,lastField.y)}
 else window.scrollTo(0,0);
 onScroll()
}
function show(html,cls=''){
 if(modal.open)cancelAnimationFrame(gameId);
 modal.className=cls;modal.innerHTML=`<button class="close" aria-label="닫기">${ic('close',23)}</button>`+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 $('#modalTitle').setAttribute('tabindex','-1');$('#modalTitle').focus({preventScroll:true})
}
function compose(){
 $('#compose').href='mailto:'+email+'?subject='+encodeURIComponent('[옵티웍 문의] '+$('#topic').value.trim())+'&body='+encodeURIComponent($('#message').value)
}
function detail(k){
 const ai=k==='ai';
 show(`<small>OPTIWORK　/　${ai?'ENTERPRISE AI':'CUSTOM SOFTWARE'}</small><h2 id="modalTitle">${ai?'사내 AI 구축':'맞춤형 소프트웨어'}</h2>
 <p>${ai?'기술 문서와 사내 지침 중 어떤 자료를 검색할지, 부서별로 누가 무엇을 볼 수 있는지부터 정합니다.':'메일로 받은 주문서를 엑셀에 옮기고 ERP에 다시 입력한다면, 현재 쓰는 양식 한 장부터 살펴봅니다.'}</p>
 <p>${ai?'외부 전송이 어려운 자료는 로컬 AI 구성을 검토합니다. 실제 질문으로 검색 결과와 원문이 일치하는지 담당자와 함께 검증합니다.':'주문서에서 품목과 수량을 읽고, 담당자가 누락 항목을 검토한 뒤 승인한 내역만 ERP에 전달하는 흐름을 설계할 수 있습니다.'}</p>
 <div class="actions">${ask('구축 상담',ai?'기업용 AI 구축':'맞춤 소프트웨어 개발')}${ai?jump('qalt','QALT 보기','link'):go(company+'/automation-examples','자동화 사례','link')}</div>`)
}
function pick(i){
 let [_,title,desc,label,video]=noteTypes[i];pressed('[data-pick]',i);
 $('#recommend').innerHTML=`<b>${title}</b><p>${desc}</p>${go(yt+videos[video][2],label,'link')}`
}
function bench(){
 const n=Number($('#tokens').value);$('#tokenCount').textContent=n;
 $('#benchResult').innerHTML=[16,32,64].map(t=>`<div><span>${t} tok/s</span><div><i style="width:${100*n/2048*16/t}%"></i></div><b>${n/t}초</b></div>`).join('')
}
function savings(){
 const [before,after]=['#price','#offer'].map(q=>$(q).value.replaceAll(',','').trim());
 const diff=Number(before)-Number(after),nums=x=>x.toLocaleString('ko-KR');
 $('#savings').textContent=!/^\d+$/.test(before)||!/^\d+$/.test(after)||Number(before)<=0?'새 제품은 1원 이상, 반품 상품은 0원 이상 입력해 주세요.':diff===0?'두 가격이 같아요.':diff<0?'새 제품이 '+nums(-diff)+'원 더 저렴해요.':nums(diff)+'원 절약 · '+(100*diff/before).toFixed(1)+'%'
}
function simulate(){
 let n=Number($('#ship').value);
 $('#qty').textContent=n+'개';$('#stock').textContent=90-n+'개';$('#pending').textContent=100-n+'개'
}
function qa(){
 const button=$('#runQA'),states=$$('.status'),screen=$('.devices');
 if(screen.classList.contains('done')){
   screen.className='devices';states.forEach(s=>s.textContent='테스트 대기');
   button.innerHTML='모의 테스트 시작 '+ic('play');$('#qaResult').textContent='테스트를 시작하면 예시 결과가 나타납니다.';return
 }
 button.disabled=true;screen.classList.add('running');states.forEach(s=>s.textContent='실행 중');
 $('#qaResult').textContent='앱 실행과 로그인 화면을 확인하고 있습니다.';
 qaTimer=setTimeout(()=>{
   screen.className='devices done';states.forEach((s,j)=>s.textContent=j===1?'확인 필요':'통과');
   $('#qaResult').textContent='2건 통과 · Android 14에서 키보드가 로그인 버튼을 가립니다.';
   button.disabled=false;button.innerHTML='다시 준비하기 '+ic('rew')
 },reduce.matches?50:1500)
}
function waves(){
 const c=$('#waves'),ctx=c.getContext('2d');
 let last=-100;
 function draw(t){
  if(!c.isConnected)return;
  if(t-last>45||reduce.matches){
   last=t;const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,1.5);
   if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
   ctx.clearRect(0,0,w,h);
   const time=t/3400;
   for(let j=0;j<44;j++){
    const y=j/43;
    ctx.beginPath();
    for(let k=-2;k<=w+3;k+=4){
      let x=k/w,dy=Math.sin(x*8+y*2+time)*.16+Math.cos(x*5-y*5+time*.9)*.14;
      let v=h*(.48+(y-.5)*.34+dy*(.18+Math.pow(Math.abs(2*x-1),.7)));
      ctx.lineTo(k,v)
    }
    ctx.lineWidth=j%5===0?1.2:.68;ctx.strokeStyle=`hsla(${186+j*2.3},95%,75%,${.18+.32*y})`;ctx.stroke()
   }
  }
  if(!reduce.matches)waveId=requestAnimationFrame(draw)
 }
 draw(0)
}
function game(){
 show(`<small>OPTIWORK PLAY　/　01</small><h2 id="modalTitle">별 잡기</h2><p>별이 초록 구간에 들어오면 잡기 버튼이나 스페이스바를 누르세요. 다섯 번의 기회가 있어요.</p>
 <div class="lane"><div></div><i id="star">★</i></div><b id="score" aria-live="polite">0 / 5　·　준비!</b><button class="cta" id="catch">별 잡기</button>`,'game');
 let rounds=0,score=0,x=0,t0=performance.now(),btn=$('#catch'),star=$('#star');
 function frame(t){
   if(!modal.open||!star.isConnected)return;
   x=.5-.465*Math.cos((t-t0)/(reduce.matches?700:380-rounds*30));
   star.style.left=x*100+'%';gameId=requestAnimationFrame(frame)
 }
 btn.focus();btn.onclick=()=>{
   if(rounds===5){game();return}
   let hit=Math.abs(x-.5)<=.14;
   rounds++;score+=Number(hit);
   $('#score').textContent=rounds+' / 5　·　'+(hit?'성공!':'아쉬워요')+'　★ '+score;
   t0=performance.now();x=0;
   if(rounds===5){cancelAnimationFrame(gameId);btn.textContent='다시 시작'}
 };
 frame(t0)
}

document.addEventListener('click',async e=>{
 let b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(b.matches('a[href^="#"]')){
   if(modal.open)modal.close();
   if(b.hash===location.hash){e.preventDefault();if(b.classList.contains('workJump'))enterProject(current);else route()}
   return
 }
 if(b.matches('.close'))modal.close();
 ventureClick(d);projectClick(b);if(d.clip)await copy4(b);
 if('profile' in d)show(companyProfile());
 if('menu' in d)show(`<small id="modalTitle">OPTIWORK</small><nav>${current==="business"?nav:fieldMenu()}</nav>${ask("프로젝트 문의",fieldScope(current)?.service||"옵티웍 프로젝트 문의")}`);
 if('demo' in d)show(simulator());
 if(d.detail)detail(d.detail);
 if(d.contact){show(contact(d.contact));compose()}
 if('slide' in d||'dir' in d){
   slide='slide' in d?+d.slide:(slide+(+d.dir)+slides.length)%slides.length;
   $('#stage').innerHTML=stage(slide);pressed('[data-slide]',slide)
 }
 if('filter' in d){filter=+d.filter;pressed('[data-filter]',filter);$('#tiles').innerHTML=tiles(filter);$('#parent-index').hidden=filter>1}
 if('story' in d)show(storyView(+d.story),'story');
 if('life' in d){pressed('[data-life]',+d.life);$('#appView').innerHTML=lifeView(+d.life)}
 if('q' in d){pressed('[data-q]',+d.q);$('#guide').textContent=guides[+d.q]}
 if('pick' in d)pick(+d.pick);
 if(d.scroll){if(modal.open)modal.close();focusSection(d.scroll)}
 if(b.id==='runQA')qa();
 if(b.id==='start')game();
 if(b.id==='resetSim'){$('#ship').value=60;simulate()}
 if(b.id==='copy'){
   try{await navigator.clipboard.writeText(email);b.textContent=email+'　복사 완료'}
   catch{b.outerHTML=`<label for="manual">이 주소를 복사해 주세요.</label><input id="manual" readonly value="${email}">`;$('#manual').select()}
 }
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='aiRate')changeRate();projectInputs(t);if(t.matches('#topic,#message'))compose();
 if(t.id==='ship')simulate();
 if(t.id==='tokens')bench();
 if(t.matches('#price,#offer'))savings();
 if(t.matches('.audit input'))$('#checked').textContent=$$('.audit input:checked').length+' / 4 확인'
});
document.addEventListener('focusout',e=>{
 const t=e.target;
 if(t.matches('#price,#offer')&&/^[\d,]*\d[\d,]*$/.test(t.value)){t.value=Number(t.value.replaceAll(',','')).toLocaleString('ko-KR');savings()}
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
});
modal.addEventListener('close',()=>{if(!modal.open){cancelAnimationFrame(gameId);modal.innerHTML=''}});
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('hashchange',route);
window.addEventListener('resize',()=>{if(current==='qalt'&&reduce.matches)waves()});
reduce.addEventListener('change',()=>{if(current==='qalt'){cancelAnimationFrame(waveId);waves()}});
if(personal){
 document.body.classList.add('local-owner');
 topbar.insertAdjacentHTML('beforebegin','<div class="privateflag"><a href="#projects">내부용 · 프로젝트 원장</a><a href="#domains">주소 관리</a>　외부 공유 금지</div>')
}
// Integrate the public, self-contained catalog with the five live hosts.
const companyRoot='https://optiwork.co.kr/';
function siteOf(id) {return id==='home'?companyRoot:'https://'+id+'.optiwork.co.kr/'}
const currentSite=document.documentElement.dataset.site;
const previousSections={contact:'contact',lab:'insights/lab',insights:'insights',works:'projects',sandbox:'automation-examples',cinema:'showcase',stage:'', 'main-content':''};
function brandUrl(fragment) {
  const [key,part]=fragment.split('/');
  if(currentSite==='home' && Object.hasOwn(previousSections,fragment)) return ({"/about":"https://company.optiwork.co.kr/about","/ai-training":"https://ax.optiwork.co.kr/ai-training","/automation-examples":"https://ax.optiwork.co.kr/automation-examples","/baby-life/privacy":"https://life.optiwork.co.kr/baby-life/privacy","/cad":"https://ax.optiwork.co.kr/cad","/cad/privacy":"https://ax.optiwork.co.kr/cad/privacy","/contact":"https://company.optiwork.co.kr/contact","/editorial":"https://company.optiwork.co.kr/editorial","/enterprise":"https://ax.optiwork.co.kr/enterprise","/faq":"https://company.optiwork.co.kr/faq","/goyo-vault/privacy":"https://life.optiwork.co.kr/goyo-vault/privacy","/insights":"https://company.optiwork.co.kr/insights","/insights/ai-automation-starting-point":"https://ax.optiwork.co.kr/insights/ai-automation-starting-point","/insights/ai-daily-two-reading-levels":"https://ai.optiwork.co.kr/insights/ai-daily-two-reading-levels/","/insights/ai-model-service-harness-agent-mcp":"https://ai.optiwork.co.kr/insights/ai-model-service-harness-agent-mcp/","/insights/ai-tokens-context-and-document-search":"https://ai.optiwork.co.kr/insights/ai-tokens-context-and-document-search/","/insights/android-closed-testing-14days-guide":"https://ai.optiwork.co.kr/insights/android-closed-testing-14days-guide/","/insights/bounded-agent-workflows":"https://ax.optiwork.co.kr/insights/bounded-agent-workflows","/insights/cnc-drawing-quote-checklist-guide":"https://ax.optiwork.co.kr/insights/cnc-drawing-quote-checklist-guide","/insights/coding-ai-context-and-usage":"https://ai.optiwork.co.kr/insights/coding-ai-context-and-usage/","/insights/completion-evidence-and-handoff":"https://ai.optiwork.co.kr/insights/completion-evidence-and-handoff/","/insights/dual-3090-px13-corrected-records":"https://ai.optiwork.co.kr/insights/dual-3090-px13-corrected-records/","/insights/first-github-workflow-safely":"https://ai.optiwork.co.kr/insights/first-github-workflow-safely/","/insights/g16-basalt-long-context-results":"https://ai.optiwork.co.kr/insights/g16-basalt-long-context-results/","/insights/g16-dflash2-mtp-records":"https://ai.optiwork.co.kr/insights/g16-dflash2-mtp-records/","/insights/g16-early-quantization-records":"https://ai.optiwork.co.kr/insights/g16-early-quantization-records/","/insights/g16-q4-q8-interrupted-records":"https://ai.optiwork.co.kr/insights/g16-q4-q8-interrupted-records/","/insights/g16-zbook-quantized-llm-records":"https://ai.optiwork.co.kr/insights/g16-zbook-quantized-llm-records/","/insights/human-review-in-ai-workflow":"https://ax.optiwork.co.kr/insights/human-review-in-ai-workflow","/insights/janggi-coach-release-and-next-update":"https://life.optiwork.co.kr/insights/janggi-coach-release-and-next-update","/insights/lab":"https://ai.optiwork.co.kr/insights/lab/","/insights/local-ai-adoption-checklist":"https://ax.optiwork.co.kr/insights/local-ai-adoption-checklist","/insights/local-ai-security-and-cost-guide":"https://ax.optiwork.co.kr/insights/local-ai-security-and-cost-guide","/insights/local-llm-gpu-selection":"https://ai.optiwork.co.kr/insights/local-llm-gpu-selection/","/insights/local-llm-measurement-guide":"https://ai.optiwork.co.kr/insights/local-llm-measurement-guide/","/insights/local-llm-perceived-latency":"https://ai.optiwork.co.kr/insights/local-llm-perceived-latency/","/insights/local-llm-reproduction-guide":"https://ai.optiwork.co.kr/insights/local-llm-reproduction-guide/","/insights/local-records-backup-design":"https://life.optiwork.co.kr/insights/local-records-backup-design","/insights/manufacturing-quote-email-workflow":"https://ax.optiwork.co.kr/insights/manufacturing-quote-email-workflow","/insights/practical-prompt-library":"https://ax.optiwork.co.kr/insights/practical-prompt-library","/insights/prompt-acceptance-and-output-language":"https://ai.optiwork.co.kr/insights/prompt-acceptance-and-output-language/","/insights/px13-usb4-egpu-and-tuning":"https://ai.optiwork.co.kr/insights/px13-usb4-egpu-and-tuning/","/insights/px13-windows-local-llm-records":"https://ai.optiwork.co.kr/insights/px13-windows-local-llm-records/","/insights/small-business-it-checklist":"https://ax.optiwork.co.kr/insights/small-business-it-checklist","/insights/small-factory-mes-adoption-roadmap":"https://ax.optiwork.co.kr/insights/small-factory-mes-adoption-roadmap","/insights/tokspeed-3090-local-record":"https://ai.optiwork.co.kr/insights/tokspeed-3090-local-record/","/insights/ui-reference-brief-and-mobile-acceptance":"https://studio.optiwork.co.kr/insights/ui-reference-brief-and-mobile-acceptance","/insights/upchemoa-manufacturing-search-update":"https://ax.optiwork.co.kr/insights/upchemoa-manufacturing-search-update","/insights/website-vs-web-app":"https://ax.optiwork.co.kr/insights/website-vs-web-app","/it-care":"https://ax.optiwork.co.kr/it-care","/opti-video/privacy":"https://studio.optiwork.co.kr/opti-video/privacy","/privacy":"https://company.optiwork.co.kr/privacy","/projects":"https://company.optiwork.co.kr/projects","/quote-workflow":"https://ax.optiwork.co.kr/quote-workflow","/services":"https://ax.optiwork.co.kr/services","/showcase":"https://company.optiwork.co.kr/showcase","/terms":"https://company.optiwork.co.kr/terms","/testdock":"https://ai.optiwork.co.kr/testdock/","/testdock/dashboard":"https://ai.optiwork.co.kr/testdock/dashboard/","/testdock/policy":"https://ai.optiwork.co.kr/testdock/policy/","/quote-workflow/console":"https://ax.optiwork.co.kr/quote-workflow/console","/insights/rss.xml":"https://company.optiwork.co.kr/insights/rss.xml"})["/"+previousSections[fragment]]||companyRoot;
  if(key==='home') return companyRoot;
  if(key==='field' && Object.hasOwn(fieldMap,part))return siteOf(part);
  if(['business','solutions','process','about'].includes(key))return siteOf('ax')+'#'+fragment;
  const owner=fieldOfBrand(key);
  if(owner)return siteOf(owner.id)+'#'+fragment;
  return '';
}
function offsite(fragment) {
  const to=brandUrl(fragment);
  if(!to)return '';
  const url=new URL(to);
  if(url.hostname!==new URL(siteOf(currentSite)).hostname)return to;
  if(url.pathname!=='/' || fragment==='home')return to;
  return '';
}
function correctEntry(){
 const fragment=location.hash.slice(1);
 if(currentSite==='home'&&/^library(?:\/|$)/.test(fragment)){location.replace('https://company.optiwork.co.kr/'+location.search+location.hash);return true}
 const dest=offsite(fragment);
 if(!dest)return false;
 const url=new URL(dest);
 if(fragment.startsWith('field/')||Object.hasOwn(previousSections,fragment))url.search=location.search;
 location.replace(url.href);return true;
}
function wire(node) {
 if(node.nodeType!==1)return;
 const sel='a[href^="#"]';
 for(const link of (node.matches(sel)?[node]:node.querySelectorAll(sel))){
  const hash=link.getAttribute('href').slice(1);
  const href=offsite(hash);
  if(href)link.href=href;
 }
}
new MutationObserver(changes=>{for(const change of changes)change.addedNodes.forEach(wire)}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('hashchange',e=>{if(correctEntry())e.stopImmediatePropagation()},true);


history.scrollRestoration='manual';
if(!correctEntry())route();
;
window.OW_LIBRARY=[{"id":57,"brand":"home","title":"옵티웍 전체 프로젝트","url":"https://company.optiwork.co.kr/projects","type":"소개"},{"id":14,"brand":"home","title":"인사이트 모아보기","url":"https://company.optiwork.co.kr/insights","type":"소개"},{"id":1,"brand":"home","title":"옵티웍 소개","url":"https://company.optiwork.co.kr/about","type":"소개"},{"id":10,"brand":"ax","title":"제조기업 AX와 MES·ERP 구축","url":"https://ax.optiwork.co.kr/enterprise","type":"서비스"},{"id":58,"brand":"ax","title":"도면 견적 메일 자동화 체험","url":"https://ax.optiwork.co.kr/quote-workflow","type":"서비스"},{"id":6,"brand":"ax","title":"OPTIWORK CAD 도면 측정과 STEP 뷰어","url":"https://ax.optiwork.co.kr/cad","type":"서비스"},{"id":33,"brand":"ai","title":"로컬 LLM 실측 자료실","url":"https://ai.optiwork.co.kr/insights/lab/","type":"실측"},{"id":64,"brand":"ai","title":"RunBeta 안드로이드 실기기 테스트","url":"https://ai.optiwork.co.kr/testdock/","type":"서비스"},{"id":17,"brand":"ai","title":"모델부터 에이전트까지, AI 용어의 차이","url":"https://ai.optiwork.co.kr/insights/ai-model-service-harness-agent-mcp/","type":"가이드"},{"id":49,"brand":"studio","title":"디자인 참고 자료를 모바일 화면으로 옮기는 법","url":"https://studio.optiwork.co.kr/insights/ui-reference-brief-and-mobile-acceptance","type":"사례"},{"id":54,"brand":"studio","title":"옵티 비디오 개인정보처리방침","url":"https://studio.optiwork.co.kr/opti-video/privacy","type":"정책"},{"id":32,"brand":"life","title":"장기 코치 AI와 대안 수 연습","url":"https://life.optiwork.co.kr/insights/janggi-coach-release-and-next-update","type":"사례"},{"id":40,"brand":"life","title":"기록 앱의 내보내기와 복원","url":"https://life.optiwork.co.kr/insights/local-records-backup-design","type":"사례"},{"id":5,"brand":"life","title":"베이비 라이프 개인정보처리방침","url":"https://life.optiwork.co.kr/baby-life/privacy","type":"정책"},{"id":13,"brand":"life","title":"고요 금고 개인정보처리방침","url":"https://life.optiwork.co.kr/goyo-vault/privacy","type":"정책"},{"id":60,"brand":"ax","title":"기업 소프트웨어와 웹 개발 서비스","url":"https://ax.optiwork.co.kr/services","type":"서비스"},{"id":2,"brand":"ax","title":"기업 AI 실무 교육","url":"https://ax.optiwork.co.kr/ai-training","type":"서비스"},{"id":4,"brand":"ax","title":"제조업 업무 자동화 사례","url":"https://ax.optiwork.co.kr/automation-examples","type":"사례"},{"id":35,"brand":"ax","title":"문서와 도면을 지키는 AI 업무 자동화","url":"https://ax.optiwork.co.kr/insights/local-ai-security-and-cost-guide","type":"가이드"},{"id":47,"brand":"ax","title":"중소 제조공장 MES 도입 로드맵","url":"https://ax.optiwork.co.kr/insights/small-factory-mes-adoption-roadmap","type":"가이드"},{"id":36,"brand":"ai","title":"로컬 LLM용 GPU 고르기","url":"https://ai.optiwork.co.kr/insights/local-llm-gpu-selection/","type":"가이드"},{"id":19,"brand":"ai","title":"Google Play 비공개 테스트 실전 가이드","url":"https://ai.optiwork.co.kr/insights/android-closed-testing-14days-guide/","type":"가이드"},{"id":16,"brand":"ai","title":"옵티웍 AI 데일리의 두 가지 읽기 방식","url":"https://ai.optiwork.co.kr/insights/ai-daily-two-reading-levels/","type":"사례"},{"id":11,"brand":"home","title":"자주 묻는 질문","url":"https://company.optiwork.co.kr/faq","type":"소개"},{"id":8,"brand":"home","title":"프로젝트 상담","url":"https://company.optiwork.co.kr/contact","type":"소개"},{"id":61,"brand":"home","title":"서비스 소개와 피드백","url":"https://company.optiwork.co.kr/showcase","type":"소개"},{"id":7,"brand":"ax","title":"OPTIWORK CAD 개인정보처리방침","url":"https://ax.optiwork.co.kr/cad/privacy","type":"정책"},{"id":9,"brand":"home","title":"편집과 출처·정정 원칙","url":"https://company.optiwork.co.kr/editorial","type":"정책"},{"id":15,"brand":"ax","title":"AI 업무 자동화를 시작할 첫 단계","url":"https://ax.optiwork.co.kr/insights/ai-automation-starting-point","type":"가이드"},{"id":18,"brand":"ai","title":"문서 검색으로 이해하는 토큰과 문맥","url":"https://ai.optiwork.co.kr/insights/ai-tokens-context-and-document-search/","type":"가이드"},{"id":20,"brand":"ax","title":"반복 업무를 맡기기 전 정할 세 가지 기준","url":"https://ax.optiwork.co.kr/insights/bounded-agent-workflows","type":"가이드"},{"id":21,"brand":"ax","title":"CNC 도면 견적 의뢰 체크리스트","url":"https://ax.optiwork.co.kr/insights/cnc-drawing-quote-checklist-guide","type":"가이드"},{"id":22,"brand":"ai","title":"코딩 AI의 사용량과 과금 경로","url":"https://ai.optiwork.co.kr/insights/coding-ai-context-and-usage/","type":"가이드"},{"id":23,"brand":"ai","title":"AI가 일을 끝냈다는 증거 확인하기","url":"https://ai.optiwork.co.kr/insights/completion-evidence-and-handoff/","type":"가이드"},{"id":24,"brand":"ai","title":"듀얼 RTX 3090과 PX13 측정 기록 정정","url":"https://ai.optiwork.co.kr/insights/dual-3090-px13-corrected-records/","type":"실측"},{"id":25,"brand":"ai","title":"가상 문서로 배우는 첫 GitHub 작업","url":"https://ai.optiwork.co.kr/insights/first-github-workflow-safely/","type":"가이드"},{"id":26,"brand":"ai","title":"G16 Basalt의 긴 문맥 테스트","url":"https://ai.optiwork.co.kr/insights/g16-basalt-long-context-results/","type":"실측"},{"id":27,"brand":"ai","title":"G16 DFlash2와 MTP 비교","url":"https://ai.optiwork.co.kr/insights/g16-dflash2-mtp-records/","type":"실측"},{"id":28,"brand":"ai","title":"초기 G16 양자화 측정 기록","url":"https://ai.optiwork.co.kr/insights/g16-early-quantization-records/","type":"실측"},{"id":29,"brand":"ai","title":"G16 Q3·Q4·Q8 중단 실험 읽기","url":"https://ai.optiwork.co.kr/insights/g16-q4-q8-interrupted-records/","type":"실측"},{"id":30,"brand":"ai","title":"G16과 ZBook의 양자화 모델 비교","url":"https://ai.optiwork.co.kr/insights/g16-zbook-quantized-llm-records/","type":"실측"},{"id":31,"brand":"ax","title":"사람의 최종 승인이 필요한 자동화","url":"https://ax.optiwork.co.kr/insights/human-review-in-ai-workflow","type":"가이드"},{"id":34,"brand":"ax","title":"기업용 로컬 AI 도입 체크리스트","url":"https://ax.optiwork.co.kr/insights/local-ai-adoption-checklist","type":"가이드"},{"id":37,"brand":"ai","title":"로컬 LLM 성능표 읽는 법","url":"https://ai.optiwork.co.kr/insights/local-llm-measurement-guide/","type":"실측"},{"id":38,"brand":"ai","title":"응답 대기 시간과 생성 속도의 차이","url":"https://ai.optiwork.co.kr/insights/local-llm-perceived-latency/","type":"실측"},{"id":39,"brand":"ai","title":"실측 자료 직접 검산하기","url":"https://ai.optiwork.co.kr/insights/local-llm-reproduction-guide/","type":"실측"},{"id":41,"brand":"ax","title":"제조업 견적 메일 자동화의 범위","url":"https://ax.optiwork.co.kr/insights/manufacturing-quote-email-workflow","type":"사례"},{"id":42,"brand":"ax","title":"검증하며 쓰는 실무 프롬프트 모음","url":"https://ax.optiwork.co.kr/insights/practical-prompt-library","type":"가이드"},{"id":43,"brand":"ai","title":"좋은 프롬프트를 만드는 검사 기준","url":"https://ai.optiwork.co.kr/insights/prompt-acceptance-and-output-language/","type":"가이드"},{"id":44,"brand":"ai","title":"PX13과 USB4 외장 RTX 3090 조합","url":"https://ai.optiwork.co.kr/insights/px13-usb4-egpu-and-tuning/","type":"실측"},{"id":45,"brand":"ai","title":"PX13 통합 메모리 128GB 실측","url":"https://ai.optiwork.co.kr/insights/px13-windows-local-llm-records/","type":"실측"},{"id":46,"brand":"ax","title":"소규모 기업의 IT 운영 체크리스트","url":"https://ax.optiwork.co.kr/insights/small-business-it-checklist","type":"가이드"},{"id":48,"brand":"ai","title":"TokSpeed RTX 3090 측정 기록","url":"https://ai.optiwork.co.kr/insights/tokspeed-3090-local-record/","type":"실측"},{"id":50,"brand":"ax","title":"업체모아의 제조업 통합 검색","url":"https://ax.optiwork.co.kr/insights/upchemoa-manufacturing-search-update","type":"사례"},{"id":51,"brand":"ax","title":"기업 홈페이지와 웹 앱의 차이","url":"https://ax.optiwork.co.kr/insights/website-vs-web-app","type":"가이드"},{"id":53,"brand":"ax","title":"중소기업 IT 운영 지원","url":"https://ax.optiwork.co.kr/it-care","type":"서비스"},{"id":56,"brand":"home","title":"옵티웍 개인정보처리방침","url":"https://company.optiwork.co.kr/privacy","type":"정책"},{"id":63,"brand":"home","title":"옵티웍 이용약관","url":"https://company.optiwork.co.kr/terms","type":"정책"},{"id":65,"brand":"ai","title":"RunBeta 테스트 대시보드","url":"https://ai.optiwork.co.kr/testdock/dashboard/","type":"서비스"},{"id":66,"brand":"ai","title":"RunBeta 이용 안내와 개인정보처리방침","url":"https://ai.optiwork.co.kr/testdock/policy/","type":"정책"}];
// The shared library reads the public page registry and links to the original canonical routes.
(() => {
  'use strict';
  if (!Array.isArray(window.OW_LIBRARY) || document.querySelector('#ow-library')) return;
  const brands = {
    home: {name:'본사',accent:'#244bff'},
    ax: {name:'AX',accent:'#075a85',heading:'현장에 바로 쓰는 자료',picks:[10,4,2]},
    ai: {name:'AI',accent:'#6840cf',heading:'AI 가이드와 실험 기록',picks:[33,17,64]},
    studio: {name:'Studio',accent:'#b53b20',heading:'스튜디오 자료실',picks:[49,54]},
    life: {name:'Life',accent:'#08674c',heading:'생활 앱 이야기와 안내',picks:[32,40,5]}
  };
  const items=window.OW_LIBRARY.filter(d=>Object.hasOwn(brands,d.brand)&&/^https:\/\/(?:ax|ai|studio|life|company)\.optiwork\.co\.kr\//.test(d.url));
  if(!items.length)return;
  const q=(s,e=document)=>e.querySelector(s);
  const el=(tag,cls,text)=>{
    const n=document.createElement(tag);n.className=cls;
    if(text!=null)n.textContent=text;
    return n;
  };
  const icon=(d,size=20)=>'<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="'+d+'"/></svg>';
  const arrow=icon('M5 12h14m-6-6 6 6-6 6');
  const book=icon('M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v15',18);
  const key=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·•_/-]+/g,'');
  const button=(cls,text,callback)=>{
    const b=el('button',cls,text);b.type='button';b.addEventListener('click',callback);return b;
  };
  const link=(d,index)=>{
    const a=el('a','owl-item');
    a.href=d.url;
    const b=brands[d.brand];
    a.style.setProperty('--owl-color',b.accent);
    if(index===undefined)a.append(el('span','owl-brand',b.name));
    else a.append(el('span','owl-index',String(index+1).padStart(2,'0')));
    a.append(el('span','owl-kind',d.type),el('span','owl-text',d.title));
    a.insertAdjacentHTML('beforeend',arrow);
    return a;
  };
  const panel=el('dialog','owl-window');
  panel.id='ow-library';
  panel.setAttribute('aria-labelledby','owl-title');
  panel.innerHTML='<div class="owl-bar"><h2 id="owl-title">옵티웍 자료실</h2><button class="owl-close" type="button" aria-label="자료실 닫기" autofocus>'+icon('M5 5l14 14M19 5 5 19',23)+'</button></div>'+
    '<div class="owl-query">'+icon('M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0zM17 17l5 5')+
    '<input type="search" aria-label="자료 검색" placeholder="제목이나 키워드로 검색" autocomplete="off" maxlength="96"></div>'+
    '<div class="owl-filter" role="group" aria-label="분야 선택"></div>'+
    '<div class="owl-status"><strong role="status" aria-live="polite"></strong><select aria-label="자료 유형"></select></div>'+
    '<div class="owl-items" aria-label="자료 목록"></div>';
  document.body.append(panel);
  const input=q('input',panel),types=q('select',panel),status=q('[role=status]',panel);
  const list=q('.owl-items',panel),filters=q('.owl-filter',panel);
  let scope='all',opener=null;
  function paint(){
    const needle=key(input.value);
    const result=items.filter(d=>(scope==='all'||d.brand===scope)&&(!types.value||types.value===d.type)&&key([d.title,d.type,brands[d.brand].name,d.url].join(' ')).includes(needle));
    status.textContent='자료 '+result.length+'건';
    list.replaceChildren(...result.map(x=>link(x)));
    list.scrollTop=0;
    if(!result.length){
      const blank=el('div','owl-blank','조건에 맞는 자료가 없습니다.');
      blank.append(button('owl-reset','검색 초기화',()=>{input.value='';choose('all');input.focus()}));
      list.append(blank);
    }
  }
  function choose(k){
    scope=k;
    for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.scope===k));
    const available=items.filter(d=>k==='all'||d.brand===k);
    types.replaceChildren(new Option('모든 유형',''),...[...new Set(available.map(d=>d.type))].map(s=>new Option(s,s)));
    panel.style.setProperty('--owl-tint',brands[k]?.accent||brands.home.accent);
    paint();
  }
  for(const [k,b] of Object.entries({all:{name:'전체'},...brands})){
    const control=button('owl-choice',b.name,()=>choose(k));
    control.dataset.scope=k;
    control.setAttribute('aria-label',b.name+' 자료');
    filters.append(control);
  }
  input.addEventListener('input',paint);types.addEventListener('change',paint);
  function open(k,from){
    opener=from||null;
    input.value='';choose(k);panel.scrollTop=0;
    if(!panel.open)panel.showModal();
    if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
  }
  const libraryHash=()=>/^#library(?:\/|$)/.test(location.hash);
  panel.addEventListener('close',()=>{
    if(panel.open)return;
    if(libraryHash()&&(document.body.classList.contains('face')||location.hash.includes('/')))history.replaceState(history.state,'',location.pathname+location.search);
    if(opener?.isConnected)opener.focus({preventScroll:true});
    opener=null;
  });
  q('.owl-close',panel).addEventListener('click',()=>panel.close());
  panel.addEventListener('click',e=>{
    if(e.target!==panel)return;
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  });
  function jump(smooth) {
    const shelf=q('#ow-shelf');
    if(!shelf)return;
    if(q('#modal')?.open)q('#modal').close();
    let move=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {if(localStorage.getItem('ow.motion')==='off')move=false}catch{}
    shelf.focus({preventScroll:true});
    shelf.scrollIntoView({block:'start',behavior:move?'smooth':'instant'});
  }
  function mount(){
    const homeBar=q('#header.face-top .face-actions');
    if(homeBar&&!q('.owl-open',homeBar)){
      const b=button('owl-open',null,()=>open('all',b));
      b.setAttribute('aria-haspopup','dialog');b.innerHTML=book+'자료실';
      homeBar.insertBefore(b,q('.consult',homeBar));
    }
    const k=document.body.dataset.division;
    const spec=brands[k],work=q('.venture > #worklist');
    if(!spec?.picks || !work)return;
    if(!q('#ow-shelf')){
      const pages=items.filter(d=>d.brand===k);
      const ranked=spec.picks.map(id=>pages.find(d=>d.id===id)).filter(Boolean);
      const shown=[...new Set([...ranked,...pages])].slice(0,3);
      const shelf=el('section','vwrap ow-shelf');
      shelf.id='ow-shelf';shelf.tabIndex=-1;shelf.setAttribute('aria-labelledby','owl-heading');
      const head=el('div','owl-head');
      head.innerHTML='<div class="owl-kicker"><i aria-hidden="true"><i></i><i></i><i></i></i>'+spec.name.toUpperCase()+'　/　LIBRARY</div><h2 id="owl-heading">'+spec.heading+'</h2>';
      const more=button('owl-more',null,()=>open(k,more));
      more.setAttribute('aria-haspopup','dialog');
      more.innerHTML='자료실 전체 보기 <span>'+pages.length+'</span>'+arrow;
      const columns=el('div','owl-preview');
      columns.append(...shown.map(link));
      shelf.append(head,columns,more);
      work.before(shelf);
    }
    for(const nav of document.querySelectorAll('#header .vwrap nav,#modal .v-menu')){
      if(q('.owl-nav',nav))continue;
      const b=button('owl-nav','자료실',()=>jump(true));
      nav.insertBefore(b,q('[data-scroll="worklist"]',nav));
    }
  }
  function enter(){
    if(panel.open)panel.close();
    mount();
    if(!libraryHash())return;
    const id=location.hash.split('/')[1];
    if(Object.hasOwn(brands,id))open(id);
    else if(document.body.dataset.division)requestAnimationFrame(()=>jump(false));
    else open('all');
  }
  const observer=new MutationObserver(mount);
  for(const selector of ['#content','#header','#modal']){
    const host=q(selector);if(host)observer.observe(host,{childList:true});
  }
  addEventListener('hashchange',enter);
  enter();
})();

;
/* Motion for the public brand sites. All loops stop off screen and on pause. */
(() => {
  'use strict';
  const root = document.documentElement, main = document.getElementById('content');
  if (!main || document.getElementById('ow-motion')) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const key = 'ow.motion';
  let preference = '';
  try { preference = localStorage.getItem(key) || ''; } catch {}
  const button = document.createElement('button');
  button.id = 'ow-motion';
  button.type = 'button';
  button.innerHTML = '<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path class="pause" d="M5 3h3v14H5zm7 0h3v14h-3z"/><path class="play" d="M5 3v14l12-7z"/></svg>';
  document.body.append(button);
  const enabled = () => !reduceMotion.matches && preference !== 'off';
  const isNaru = () => /^#naru(?:\/|$)/i.test(location.hash);
  const reserved = 'a[href^="#naru"],a[href*="talenaru."],a[href*="telanaru."],a[href*="/#naru"],[data-feature="1"],.tone-naru';
  const skip = el => el.matches(reserved) || el.closest(reserved) || el.querySelector(reserved)
    || /텔레나루|테일나루|TaleNaru/i.test(el.textContent);
  const moving = new Set();
  let playing = false, watch = null, canvasWatch = null, clock = 0, last = 0, frame = 0;
  let visible = false, renderer = null, canvas = null, spare = 0;
  const pointer = { x:0, y:0, tx:0, ty:0, tint:null };
  const ease = 'cubic-bezier(.2,.72,.22,1)';
  const follow = (dt, time) => 1 - Math.exp(-dt/time);
  const resetPointer = () => { pointer.tx = pointer.ty = 0; pointer.tint = null; };
  function animate(el, frames, duration, delay=0) {
    if (!playing || !el?.animate || isNaru()) return;
    const move=el.animate(frames,{ duration, delay, easing:ease, fill:'backwards' });
    moving.add(move);
    move.onfinish=move.oncancel=()=>moving.delete(move);
    return move;
  }
  function softly(el,index) {
    if (!playing || skip(el) || el.contains(document.activeElement)) return;
    const card=el.matches('.portal');
    // Prerendered headlines stay readable while their baseline settles.
    const hero=el.matches('h1,.face-copy p');
    const delay=card ? 36+Array.from(el.parentNode.children).indexOf(el)*54
                     : Math.min(index,3)*38;
    animate(el,[{ opacity:hero ? .84:.48, translate:card?'0 12px':'0 8px' },
                { opacity:1, translate:'0 0' }],card?680:520,delay);
  }
  // Draw a toroidal strand family. The winding, depth, light and perspective
  // vary independently. Cached unit vectors keep each frame inexpensive.
  function orbit(node) {
    const ctx = node.getContext('2d');
    if (!ctx) return null;
    const tau = Math.PI * 2, cos = Math.cos, sin = Math.sin;
    const compact = innerWidth < 730;
    const w = compact ? 824 : 1260, h = Math.round(w*960/1260);
    const strands = compact ? 66 : 96, steps = compact ? 128 : 176;
    node.width = w; node.height = h;
    const vectors = Array.from({ length: steps }, (_, i) => {
      const a = tau*i/steps;
      return [cos(a), sin(a), sin(3*a+1.5), cos(2*a-.42), sin(3*a+.65),
        sin(5*a), cos(5*a), sin(3*a), cos(3*a),2*a];
    });
    const bands = Array.from({ length: strands }, (_, j) => {
      const b = tau*j/strands;
      return [cos(b),sin(b),(.19+.10*cos(3*b))*(j%8===0?1.85:1.12)];
    });
    const radii = vectors.map(()=>new Float64Array(4));
    const ink = [0,0,0];
    let glow=0;
    return (t,p,dt) => {
      // Colour travels across the existing strands rather than replacing the silhouette.
      const mix=follow(dt,p.tint ? .15 : .26);
      if(p.tint) for(let i=0;i<3;i++)
        ink[i]+=(p.tint[i]-ink[i])*(glow<.01?1:mix);
      glow+=((p.tint?1:0)-glow)*mix;
      const accent='rgb('+ink.map(Math.round).join(',')+')';
      const scale = w/1260;
      ctx.resetTransform();
      ctx.clearRect(0,0,w,h);
      ctx.translate(w*.5,h*.5);
      ctx.scale(scale,scale);
      ctx.rotate(-.42 + .13*sin(.38*t) + p.x*.14);
      ctx.globalCompositeOperation = 'lighter';
      const beam = 138*sin(.8*t)+p.x*70;
      const grad = ctx.createLinearGradient(-451+beam,-175,428+beam,260);
      grad.addColorStop(0,'#244bff'); grad.addColorStop(.23,'#668bff');
      grad.addColorStop(.46,'#d0e7ff'); grad.addColorStop(.65,'#3857fa');
      grad.addColorStop(.87,'#8bb1ff'); grad.addColorStop(1,'#4b66e8');
      ctx.strokeStyle=grad;
      const wave=.58*t, tilt=.45+.055*sin(t*.55)+p.y*.15;
      const shift=16*sin(t*.65)+13*p.x;
      const bendDepth=.41+.14*sin(.49*t);
      for(let i=0;i<steps;i++) {
        const v=vectors[i], q=radii[i], phase=v[9]+bendDepth*v[4]+wave;
        q[0]=cos(phase);q[1]=sin(phase);
        q[2]=334+23*v[2]+shift*v[3];q[3]=65*v[3];
      }
      for(let j=0; j<strands; j++){
        const [c,s,alpha]=bands[j];
        ctx.beginPath();
        for(let i=0;i<steps;i++){
          const v=vectors[i],q=radii[i];
          const radial=q[2]+105*(q[0]*c-q[1]*s)+14*(v[5]*c+v[6]*s);
          const depth=q[3]+131*(q[1]*c+q[0]*s)+32*(v[8]*c-v[7]*s);
          const X=radial*v[0]+(.32+p.x*.08)*depth, Y=radial*v[1]*.78-tilt*depth;
          if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);
        }
        ctx.closePath();
        ctx.lineWidth=(j%8===0?1.7:1.16)*(compact?1.38:1);
        const light=(1+cos(tau*j/strands*2-t*.79))*.5;
        const glint=light**10;
        const blend=j%3===0 ? glow*(.52+.38*light) : 0;
        ctx.globalAlpha=alpha*(1.48+.25*glint)*(1-blend);
        ctx.stroke();
        if(blend>.01){
          ctx.strokeStyle=accent;
          ctx.globalAlpha=alpha*1.38*blend;
          ctx.stroke();
          ctx.strokeStyle=grad;
        }
      }
    };
  }


  // A travelling signal mirrors the selected throughput; the existing slider
  // retains exclusive ownership of the calculation and accessible readout.
  function signal(node) {
    const ctx=node.getContext('2d'), rate=main.querySelector('#aiRate');
    if(!ctx || !rate) return null;
    const w=node.width,h=node.height,rows=innerWidth<730?37:49;
    const grad=ctx.createLinearGradient(0,0,w,0);
    ['#5634d9','#b780ff','#88acff','#694aff','#56f4fe'].forEach((c,i)=>grad.addColorStop(i/4,c));
    let phase=0, travel=0, target=Number(rate.value);
    return (t,p,dt)=>{
      target+=(Number(rate.value)-target)*follow(dt,.12);
      phase+=dt*(.37+target*.007);
      travel=(travel+dt*(.071+target*.0005))%1;
      ctx.resetTransform();ctx.clearRect(0,0,w,h);
      ctx.globalCompositeOperation='lighter';ctx.strokeStyle=grad;
      const compact=innerWidth<790;
      for(let j=0;j<rows;j++){
        const v=j/(rows-1);
        const pulse=(travel+j*.067)%1;
        ctx.beginPath();
        let spark=0,prev=0;
        const point=pulse*196;
        for(let i=0;i<=196;i++){
          const u=i/196,x=u*w,a=u*6.3+v*2.2;
          const y=h*(compact ? .236 : .347)+v*119+((84+target*.45)*Math.sin(a+phase)*Math.cos(u*5-v*3-.37*phase)
            -113*Math.sin(a*1.36-.69+phase*.41)*Math.sin(u*3.3+.2)
            +p.y*33*Math.cos(v*3+u*4)+p.x*15*Math.sin(v*4-u*2))*(compact ? .77 : 1);
          ctx.lineTo(x,y);
          if(i===Math.ceil(point)) spark=y+(prev-y)*(i-point);
          prev=y;
        }
        ctx.lineWidth=j%7===0?2.36:1.61;
        ctx.globalAlpha=.36+.43*v;ctx.stroke();
        if(j%7===0){
          ctx.beginPath();ctx.arc(w*pulse,spark,2.8,0,Math.PI*2);
          ctx.fillStyle='#baeaff';ctx.globalAlpha=.88;ctx.fill();
        }
      }
    };
  }
  function stop() {
    cancelAnimationFrame(frame); frame=0; last=0;
  }
  function tick(now){
    if(!visible || !renderer || !playing || document.hidden || !canvas.isConnected){ stop(); return; }
    frame=requestAnimationFrame(tick);
    // Pace against elapsed time, including on higher-refresh screens.
    const interval=(innerWidth<730 ? 1000/30 : 1000/60)+spare;
    if(last && now-last < interval-1) return;
    const dt=last ? Math.min(.065,(now-last)*.001) : 0;
    clock+=dt; last=now;
    const gain=follow(dt,.19);
    pointer.x+=(pointer.tx-pointer.x)*gain;pointer.y+=(pointer.ty-pointer.y)*gain;
    const start=performance.now();
    renderer(clock,pointer,dt);
    const cost=performance.now()-start;
    spare=spare*.9+Math.max(0,Math.min(32,cost*1.7-13))*.1;
  }
  function drive() {
    if(!playing || document.hidden || !visible || !renderer) stop();
    else if(!frame) frame=requestAnimationFrame(tick);
  }
  const revealSelector=[
    '.face-copy > *','.portal','.axcopy > *','.aicopy > *','.st-text > *',
    '.life-text > *','.axlines > *','.v-sub','.dailybar','.studio-ed',
    '.life-shelf a','.work-card','.work-meta + h3','.domain-row','.tile','.work-list > article',
    '.brand-page > section:not(:first-child) h2','.section-title','.brand-hero h1',
    '#worklist h2','.hero h1','.intro h1','.consulting h2','.scope4 h1'
  ].join(',');
  const ambientSelector='.axpic,.studiofront,.life-scene,.face-wrap,.aigraph,.portal';
  function prepare(el) {
    if(el.nodeType!==1 || !playing || isNaru())return;
    const reveal = el.matches(revealSelector)?[el]:el.querySelectorAll(revealSelector);
    for(const target of reveal) {
      if(skip(target) || !watch || target.hasAttribute('data-ow-seen'))continue;
      if(target.matches('.st-text > *') && main.querySelector('[data-feature="1"][aria-pressed=true]'))continue;
      watch.observe(target);
    }
    const ambient=el.matches(ambientSelector)?[el]:el.querySelectorAll(ambientSelector);
    for(const target of ambient)if(canvasWatch)canvasWatch.observe(target);
  }
  function syncCanvas() {
    const next=main.querySelector('.figure-o canvas,.aigraph canvas');
    if(canvas===next && renderer){
      if(next.closest('.aigraph'))next.dataset.owSignal='';
      if(!canvasWatch){visible=true;drive()}
      return;
    }
    stop();visible=false;renderer=null;canvas=next;spare=0;resetPointer();
    if(!canvas || !playing)return;
    renderer=next.closest('.figure-o')?orbit(next):signal(next);
    if(renderer && next.closest('.aigraph'))next.dataset.owSignal='';
    if(canvasWatch)canvasWatch.observe(canvas);
    else {visible=true;drive();}
  }
  function adapt() {
    const optOut=!enabled();
    const paused=document.hidden || optOut || isNaru();
    const label=optOut?'움직임 재생':'움직임 일시정지';
    button.hidden=isNaru() || reduceMotion.matches;
    button.title=label;button.setAttribute('aria-label',label);
    button.dataset.playing=String(!optOut);
    root.dataset.owMotion=paused?'off':'on';
    playing=!paused;
    if(!playing){
      watch?.disconnect();canvasWatch?.disconnect();stop();
      for(const anim of moving)anim.cancel();
      moving.clear();visible=false;
      canvas?.removeAttribute('data-ow-signal');
      main.querySelectorAll('.stagepic img[data-ow-decoration]').forEach(img=>img.remove());
      clearHighlight();previous=null;
      if(main.querySelector('#waves') && typeof waveId!=='undefined')cancelAnimationFrame(waveId);
      return;
    }
    root.dataset.owStarted='';
    if('IntersectionObserver' in window){
      watch?.disconnect();canvasWatch?.disconnect();
      watch=new IntersectionObserver(entries=>{
        let group=0;
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          const el=entry.target;
          watch.unobserve(el);
          if(!el.isConnected || el.hasAttribute('data-ow-seen'))continue;
          el.setAttribute('data-ow-seen','');
          softly(el,group++);
        }
      },{rootMargin:'30px 0px 0px',threshold:0});
      canvasWatch=new IntersectionObserver(entries=>{
        for(const entry of entries){
          if(entry.target===canvas){
            visible=entry.isIntersecting;drive();
          }else entry.target.toggleAttribute('data-ow-near',entry.isIntersecting);
        }
      },{rootMargin:'48px 0px'});
    }
    syncCanvas();
    if(canvas && canvasWatch)canvasWatch.observe(canvas);
    prepare(main);
    if(main.querySelector('#waves') && typeof waveId!=='undefined' && typeof waves==='function'){
      cancelAnimationFrame(waveId);waves();
    }
  }
  button.addEventListener('click',()=>{
    preference=enabled()?'off':'on';
    try{localStorage.setItem(key,preference);}catch{}
    adapt();
  });
  document.addEventListener('visibilitychange',adapt);
  reduceMotion.addEventListener('change',adapt);
  window.addEventListener('pageshow',e=>{if(e.persisted)adapt()});
  window.addEventListener('pagehide',stop);
  window.addEventListener('storage',e=>{if(e.key===key){preference=e.newValue;adapt();}});
  // Pointer and keyboard share one highlight. Read layout at most once per frame.
  let active=null, pending=0, px=0, py=0;
  function highlight(card,mouse=false) {
    if(active!==card){
      active?.removeAttribute('data-ow-active');
      active=card;
      pointer.tint=null;
      if(card){
        const hex=card.style.getPropertyValue('--tint').trim();
        if(/^#[0-9a-f]{6}$/i.test(hex))
          pointer.tint=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
        card.setAttribute('data-ow-active','');
      }
    }
    if(card && !mouse){
      card.style.setProperty('--ow-x','78%');
      card.style.setProperty('--ow-y','24%');
      card.style.setProperty('--ow-dx','0px');
      card.style.setProperty('--ow-dy','0px');
    }
  }
  function track(){
    pending=0;
    if(!active || !active.isConnected || !playing)return;
    const r=active.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(px-r.left)/r.width));
    const y=Math.max(0,Math.min(1,(py-r.top)/r.height));
    active.style.setProperty('--ow-x',x*100+'%');
    active.style.setProperty('--ow-y',y*100+'%');
    active.style.setProperty('--ow-dx',(x-.5)*-7+'px');
    active.style.setProperty('--ow-dy',(y-.5)*-5+'px');
  }
  function clearHighlight(){
    if(pending)cancelAnimationFrame(pending);
    pending=0;
    highlight(null);
    resetPointer();
  }
  window.addEventListener('pointermove',e=>{
    if(!playing || !fine.matches || e.pointerType!=='mouse')return;
    px=e.clientX;py=e.clientY;
    pointer.tx=px/innerWidth*2-1;pointer.ty=py/innerHeight*2-1;
    highlight(e.target.closest('.portal'),true);
    if(active && !pending)pending=requestAnimationFrame(track);
  },{passive:true});
  main.addEventListener('focusin',e=>{
    if(!playing || !e.target.matches('.portal:focus-visible'))return;
    clearHighlight();
    highlight(e.target);
  });
  main.addEventListener('focusout',e=>{if(e.target===active)clearHighlight()});
  main.addEventListener('pointerout',e=>{
    if(active && e.target.closest('.portal')===active && !(e.relatedTarget instanceof Node && active.contains(e.relatedTarget)))clearHighlight();
  });
  document.addEventListener('pointerleave',clearHighlight);
  window.addEventListener('blur',clearHighlight);
  window.addEventListener('hashchange',adapt);

  // Capture only the previous colour and the decorative photo, never duplicate text or links.
  let previous=null;
  document.addEventListener('click',e=>{
    previous=null;
    if(!playing || !(e.target instanceof Element))return;
    const tab=e.target.closest('[data-lifechoice],[data-feature]');
    if(!tab || tab.matches('[aria-pressed=true]'))return;
    if(tab.hasAttribute('data-lifechoice')){
      const panel=main.querySelector('.life-choice');
      if(panel)previous={pastel:getComputedStyle(panel).backgroundColor};
    } else if(!tab.matches('[data-feature="1"]') &&
              !main.querySelector('[data-feature="1"][aria-pressed=true]')){
      const photo=main.querySelector('.stagepic img');
      if(photo?.complete && photo.naturalWidth){
        const style=getComputedStyle(photo);
        previous={photo,scale:style.scale,translate:style.translate};
      }
    }
  },true);
  function transitionPanel(target){
    if(!previous)return;
    if(target.id==='lifePick' && previous.pastel){
      const panel=target.querySelector('.life-choice');
      if(panel)animate(panel,[{backgroundColor:previous.pastel},
                              {backgroundColor:getComputedStyle(panel).backgroundColor}],510);
    } else if(target.id==='showcase' && previous.photo &&
              !main.querySelector('[data-feature="1"][aria-pressed=true]')){
      const {photo,scale,translate}=previous;
      const stage=target.querySelector('.stagepic'), incoming=stage?.querySelector('img');
      if(stage && incoming && photo!==incoming){
        photo.alt='';
        photo.setAttribute('aria-hidden','true');
        photo.dataset.owDecoration='';
        Object.assign(photo.style,{animation:'none',scale,translate,pointerEvents:'none'});
        stage.dataset.dissolve='';
        stage.append(photo);
        const fade=()=>{
          if(!photo.isConnected || !playing || !incoming.naturalWidth){photo.remove();return;}
          const move=animate(photo,[{opacity:1},{opacity:0}],560);
          if(move)move.finished.then(()=>photo.remove(),()=>photo.remove());
          else photo.remove();
        };
        if(incoming.complete)fade();
        else {
          incoming.addEventListener('load',fade,{once:true});
          incoming.addEventListener('error',()=>photo.remove(),{once:true});
        }
      }
    } else return;
    previous=null;
  }
  const updates=new MutationObserver(changes=>{
    if(!playing || isNaru())return;
    for(const change of changes){
      if(change.target===main){clearHighlight();syncCanvas();}
      if(change.target.nodeType!==1 || change.target.matches('#aiRateLabel,#aiStat'))continue;
      transitionPanel(change.target);
      for(const added of change.addedNodes)prepare(added);
    }
  });
  updates.observe(main,{childList:true,subtree:true});
  adapt();
})();

