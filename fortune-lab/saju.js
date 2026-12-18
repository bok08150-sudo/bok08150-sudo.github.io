/* 사주 계산 — 절기(태양황경) 기반 만세력. 브라우저와 node 양쪽에서 쓸 수 있게 둔다. */
(function (global) {
  'use strict';

  var STEMS = [
    { k: '갑', h: '甲', el: '목', yang: true },
    { k: '을', h: '乙', el: '목', yang: false },
    { k: '병', h: '丙', el: '화', yang: true },
    { k: '정', h: '丁', el: '화', yang: false },
    { k: '무', h: '戊', el: '토', yang: true },
    { k: '기', h: '己', el: '토', yang: false },
    { k: '경', h: '庚', el: '금', yang: true },
    { k: '신', h: '辛', el: '금', yang: false },
    { k: '임', h: '壬', el: '수', yang: true },
    { k: '계', h: '癸', el: '수', yang: false }
  ];

  var BRANCHES = [
    { k: '자', h: '子', animal: '쥐', el: '수', yang: true },
    { k: '축', h: '丑', animal: '소', el: '토', yang: false },
    { k: '인', h: '寅', animal: '호랑이', el: '목', yang: true },
    { k: '묘', h: '卯', animal: '토끼', el: '목', yang: false },
    { k: '진', h: '辰', animal: '용', el: '토', yang: true },
    { k: '사', h: '巳', animal: '뱀', el: '화', yang: false },
    { k: '오', h: '午', animal: '말', el: '화', yang: true },
    { k: '미', h: '未', animal: '양', el: '토', yang: false },
    { k: '신', h: '申', animal: '원숭이', el: '금', yang: true },
    { k: '유', h: '酉', animal: '닭', el: '금', yang: false },
    { k: '술', h: '戌', animal: '개', el: '토', yang: true },
    { k: '해', h: '亥', animal: '돼지', el: '수', yang: false }
  ];

  var ELS = ['목', '화', '토', '금', '수'];

  // 절기: 태양황경 도수 → 월지
  var TERMS = [
    { deg: 315, name: '입춘', branch: 2 },
    { deg: 345, name: '경칩', branch: 3 },
    { deg: 15, name: '청명', branch: 4 },
    { deg: 45, name: '입하', branch: 5 },
    { deg: 75, name: '망종', branch: 6 },
    { deg: 105, name: '소서', branch: 7 },
    { deg: 135, name: '입추', branch: 8 },
    { deg: 165, name: '백로', branch: 9 },
    { deg: 195, name: '한로', branch: 10 },
    { deg: 225, name: '입동', branch: 11 },
    { deg: 255, name: '대설', branch: 0 },
    { deg: 285, name: '소한', branch: 1 }
  ];

  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) -
      Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  // KST(UTC+9) 시각 → 율리우스일
  function kstYear(jd) {
    var t = new Date((jd - 2440587.5) * 86400000 + 9 * 3600000);
    return t.getUTCFullYear();
  }

  function kstParts(jd) {
    var t = new Date((jd - 2440587.5) * 86400000 + 9 * 3600000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes() };
  }

  function jdFromKST(y, m, d, hour, minute) {
    var day = jdn(y, m, d) - 0.5; // 0h UT 기준
    return day + (hour - 9) / 24 + (minute || 0) / 1440;
  }

  function sunLongitude(jd) {
    var T = (jd - 2451545.0) / 36525.0;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    var Mr = (M % 360) * Math.PI / 180;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) +
      (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) +
      0.000289 * Math.sin(3 * Mr);
    var Om = 125.04 - 1934.136 * T;
    var app = L0 + C - 0.00569 - 0.00478 * Math.sin(Om * Math.PI / 180);
    return ((app % 360) + 360) % 360;
  }

  // target 도(度)가 되는 순간의 율리우스일 (뉴턴 이분 수렴)
  function termJD(guessJD, target) {
    var jd = guessJD;
    for (var i = 0; i < 40; i++) {
      var diff = ((target - sunLongitude(jd) + 540) % 360) - 180;
      jd += diff / 0.985647;
      if (Math.abs(diff) < 1e-7) break;
    }
    return jd;
  }

  // 특정 연도의 12 절기 순간들 (그 해 초 근처를 기준으로 잡고 앞뒤로 넘긴다)
  function termsOfYear(year) {
    var base = jdFromKST(year, 1, 1, 0, 0);
    var out = [];
    for (var i = 0; i < TERMS.length; i++) {
      var t = TERMS[i];
      var g = base + ((t.deg - sunLongitude(base) + 540) % 360) / 0.985647;
      var jd = termJD(g, t.deg);
      out.push({ jd: jd, deg: t.deg, name: t.name, branch: t.branch });
    }
    out.sort(function (a, b) { return a.jd - b.jd; });
    return out;
  }

  // 100년 남짓 캐시
  var termCache = {};
  function allTermsAround(year) {
    var list = [];
    [year - 1, year, year + 1].forEach(function (y) {
      if (!termCache[y]) termCache[y] = termsOfYear(y);
      list = list.concat(termCache[y]);
    });
    list.sort(function (a, b) { return a.jd - b.jd; });
    return list;
  }

  function sipseong(dayEl, dayYang, otherEl, otherYang) {
    var d = ELS.indexOf(dayEl), o = ELS.indexOf(otherEl);
    var same = dayYang === otherYang;
    if (d === o) return same ? '비견' : '겁재';
    if ((d + 1) % 5 === o) return same ? '식신' : '상관';      // 내가 낳음
    if ((d + 2) % 5 === o) return same ? '편재' : '정재';      // 내가 다스림
    if ((d + 3) % 5 === o) return same ? '편관' : '정관';      // 나를 다스림
    return same ? '편인' : '정인';                              // 나를 낳음
  }

  var SIPSUNG_MEAN = {
    '비견': '나와 같은 기운', '겁재': '나와 같은데 결이 다른 기운',
    '식신': '내가 낳아 내놓는 기운', '상관': '내가 낳아 밖으로 뻗는 기운',
    '편재': '내 손으로 다루는 재물', '정재': '차곡차곡 쌓이는 재물',
    '편관': '나를 누르는 힘', '정관': '나를 세우는 규칙',
    '편인': '남다른 방식으로 채워 주는 것', '정인': '든든하게 받쳐 주는 것'
  };

  var DAY_MASTER = {
    '갑': { title: '갑목(甲木)', sub: '시작한 일은 끝까지 가는 편', body: '한번 정한 방향으로 곧게 자라는 사람이에요. 시작한 일은 끝까지 밀고 나가지만, 휘어야 할 때 못 휘어서 손해를 보기도 해요. 기대는 사람이 여럿이고, 약속은 잘 지키는 편이에요.', keys: ['곧음', '추진력', '리더십'] },
    '을': { title: '을목(乙木)', sub: '정면보다 돌아가는 길을 찾는 편', body: '부드럽게 휘면서 결국 원하는 자리에 가는 사람이에요. 정면으로 부딪히기보다 사람과 상황을 타고 넘어가는 데 능하고, 겉은 순해 보여도 속은 단단해요.', keys: ['유연함', '친화력', '끈기'] },
    '병': { title: '병화(丙火)', sub: '숨기지 못해 표정에 다 나오는 편', body: '숨기는 걸 못 하고 속이 훤한 사람이에요. 자리에 들어가면 분위기가 밝아지고, 마음에 없는 말은 못 해요. 다만 화가 나면 크게 나고 금방 잊는 편이에요.', keys: ['열정', '솔직함', '표현력'] },
    '정': { title: '정화(丁火)', sub: '조용히 오래 마음을 쓰는 편', body: '조용하지만 한 사람에게 깊게 빛을 주는 사람이에요. 겉으로 드러내기보다 속으로 오래 생각하고, 한번 마음을 준 사람은 끝까지 챙겨요.', keys: ['섬세함', '헌신', '직관'] },
    '무': { title: '무토(戊土)', sub: '급할 때 더 침착해지는 편', body: '쉽게 흔들리지 않고 사람을 받아 주는 사람이에요. 말보다 행동으로 신뢰를 쌓고, 급할 때 오히려 제일 침착해요. 다만 고집이 세다는 말을 듣기도 해요.', keys: ['중심', '포용', '신뢰'] },
    '기': { title: '기토(己土)', sub: '어수선한 자리를 정리하는 편', body: '사람을 키우고 일을 정리하는 데 재주가 있는 사람이에요. 눈치가 빠르고 실제적인 쪽을 잘 봐서, 조직에서 없으면 굴러가지 않는 자리를 맡아요. 속으로 계산이 많아요.', keys: ['현실감', '정리', '배려'] },
    '경': { title: '경금(庚金)', sub: '앞뒤 재지 않고 결정하는 편', body: '결정이 빠르고 앞뒤 재지 않고 자르는 사람이에요. 의리와 소신이 확실하고 돌려 말하는 걸 답답해해요. 그래서 좋아하는 사람과 아닌 사람이 뚜렷해요.', keys: ['결단', '의리', '추진'] },
    '신': { title: '신금(辛金)', sub: '기준이 까다로운 편', body: '감각이 좋고 디테일을 놓치지 않는 사람이에요. 겉으로는 조용한데 기준이 아주 까다롭고, 자기 물건과 자기 사람에 대해서는 예민해요.', keys: ['감각', '정확', '자존심'] },
    '임': { title: '임수(壬水)', sub: '한 곳에 매이기보다 넓게 보는 편', body: '생각이 넓고 사람을 크게 보는 사람이에요. 계획을 크게 잡고 돌아가는 길도 두려워하지 않아요. 다만 한 곳에 오래 붙어 있기보다 흘러가려는 마음이 있어요.', keys: ['지혜', '유연함', '큰 그림'] },
    '계': { title: '계수(癸水)', sub: '말없이 마음을 읽는 편', body: '조용히 스며들어 결국 필요한 곳에 닿는 사람이에요. 감수성이 좋고 남의 마음을 잘 읽어서, 말하지 않아도 알아주는 편이에요. 혼자 삭이는 시간이 필요해요.', keys: ['감수성', '눈치', '집요함'] }
  };

  var EL_LACK = {
    '목': '새로 시작하는 힘은 조금 아껴 쓰는 편이에요. 해야 할 일을 미루지 말고 작게라도 첫발을 떼 보세요. 초록색 물건, 나무가 있는 길, 아침 산책이 도움이 돼요.',
    '화': '기분을 밖으로 드러내는 일이 적은 편이에요. 좋아하는 걸 숨기지 말고 말로 꺼내는 연습이 필요해요. 볕 드는 자리나 붉은 소품이 도움이 돼요.',
    '토': '한자리에 붙어 중심을 잡는 힘은 조금 아껴 쓰는 편이에요. 결정을 미루지 말고 자리를 먼저 정해 두면 마음이 놓여요. 규칙적인 식사와 노란 소품이 도움이 돼요.',
    '금': '끊고 정리하는 힘은 조금 아껴 쓰는 편이에요. 미련이 남는 일은 한 번에 자르는 연습을 해 보세요. 물건을 버리고 정리하는 것만으로도 속이 가벼워져요.',
    '수': '혼자 비우는 시간이 부족해지기 쉬워요. 하루 십 분이라도 아무것도 안 하는 시간을 확보해 보세요. 물을 자주 마시고 늦은 밤 산책을 한 번 넣으면 좋아요.'
  };

  var EL_MANY = {
    '목': '생각과 계획이 자꾸 늘어나 정작 하나를 끝내기 어려울 수 있어요. 오늘 할 일은 하나만 골라 끝내 보세요.',
    '화': '열정이 앞서 지치기 쉬워요. 중간에 한 번 식히는 시간을 꼭 넣어 보세요.',
    '토': '버티는 힘은 좋은데 변화가 느릴 수 있어요. 가끔은 앉은 자리를 한 번 옮겨 보세요.',
    '금': '기준이 높아 나에게도 야박해질 수 있어요. 한 번은 봐주는 연습을 해 보세요.',
    '수': '생각이 많아 결정이 늦어질 수 있어요. 칠십 퍼센트만 정해졌으면 움직이는 편이 나아요.'
  };

  var TODAY_TONE = {
    '비견': { tone: 'good', text: '내 힘이 그대로 힘이 되는 날이에요. 밀어붙이던 일에 속도가 붙고, 내 이름으로 하는 일이 잘 풀려요. 다만 남과 같은 자리를 두고 겨루는 일은 피하세요.' },
    '겁재': { tone: 'warn', text: '나와 비슷한 사람이 자리를 나눠 갖는 날이에요. 돈이 나가는 자리, 같이 하는 일에서 몫이 흐려지기 쉬워요. 오늘은 보증과 지출을 한 번 더 확인하세요.' },
    '식신': { tone: 'good', text: '먹고 만들고 표현하는 데 운이 붙는 날이에요. 마음먹은 걸 꺼내 놓으면 반응이 와요. 말이 부드러워지는 날이니 미뤄 둔 연락을 하기에 좋아요.' },
    '상관': { tone: 'warn', text: '말이 재주 있게 나오는 대신 각이 서는 날이에요. 아이디어는 좋은데 윗사람과 부딪히기 쉬워요. 오늘은 한 박자 쉬고 말하세요.' },
    '편재': { tone: 'good', text: '돈과 사람이 크게 오가는 날이에요. 뜻밖의 기회나 연락이 올 수 있어요. 씀씀이가 같이 커지니 지갑은 한 번만 더 열기로 하세요.' },
    '정재': { tone: 'good', text: '성실하게 한 만큼 남는 날이에요. 미뤄 둔 정산, 서류, 잔금 처리에 딱 좋아요. 크게 벌기보다 새는 돈을 막는 쪽이 이득이에요.' },
    '편관': { tone: 'warn', text: '압박이 들어오는 날이에요. 급한 일, 책임지는 자리가 생기지만 버티면 인정받아요. 무리한 소화는 금물이에요.' },
    '정관': { tone: 'good', text: '규칙대로 하면 오히려 편한 날이에요. 공식적인 자리, 면접, 계약, 관공서 일에 좋아요. 반듯하게 하면 그대로 남아요.' },
    '편인': { tone: 'calm', text: '혼자 파고들기 좋은 날이에요. 남들 방식보다 내 방식이 통하는 날이니, 공부·정리·기획에 시간을 쓰세요. 대신 약속은 가볍게 잡지 마세요.' },
    '정인': { tone: 'good', text: '누가 나를 받쳐 주는 날이에요. 도움을 청하면 생각보다 잘 와요. 어른·스승·든든한 사람에게 연락하기 좋은 날이에요.' }
  };

  var CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];
  function isChung(a, b) {
    for (var i = 0; i < CHUNG.length; i++) {
      if ((CHUNG[i][0] === a && CHUNG[i][1] === b) || (CHUNG[i][1] === a && CHUNG[i][0] === b)) return true;
    }
    return false;
  }

  var HAP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]]; // 자축·인해·묘술·진유·사신·오미
  function isHap(a, b) {
    for (var i = 0; i < HAP.length; i++) {
      if ((HAP[i][0] === a && HAP[i][1] === b) || (HAP[i][1] === a && HAP[i][0] === b)) return true;
    }
    return false;
  }

  function seasonOf(m) {
    if (m >= 3 && m <= 5) return '봄';
    if (m >= 6 && m <= 8) return '여름';
    if (m >= 9 && m <= 11) return '가을';
    return '겨울';
  }

  // 사주 계산. birth: {y,m,d,hour,minute,unknownTime}
  function calculate(birth) {
    var y = birth.y, m = birth.m, d = birth.d;
    var hasTime = !birth.unknownTime;
    var hour = hasTime ? birth.hour : 12;
    var minute = hasTime ? birth.minute : 0;

    var birthJD = jdFromKST(y, m, d, hour, minute);

    // 연주 — 입춘 기준 (출생 시점 이전의 마지막 입춘이 속한 해)
    var terms = allTermsAround(y);

    /* 절기 경계 안내용 판정
       - 시각 미상: 태어난 날짜 하루 안(±30분 여유)에 절기가 있으면, 낮 12시 기준 판정이
         실제 출생 시각에 따라 뒤집힐 수 있다.
       - 시각 입력: 절기 시각과 30분 안쪽이면 황경 계산 오차(몇 분)로 기둥이 달라질 수 있다. */
    var TERM_MARGIN_DAY = 30 / 1440;
    var dayStartJD = jdFromKST(y, m, d, 0, 0);
    var boundaryRaw = null, proximityRaw = null;
    for (var ti = 0; ti < terms.length; ti++) {
      var tt = terms[ti];
      if (!hasTime && tt.jd >= dayStartJD - TERM_MARGIN_DAY && tt.jd <= dayStartJD + 1 + TERM_MARGIN_DAY) {
        if (!boundaryRaw || Math.abs(tt.jd - birthJD) < Math.abs(boundaryRaw.jd - birthJD)) boundaryRaw = tt;
      }
      if (hasTime && Math.abs(tt.jd - birthJD) <= TERM_MARGIN_DAY) proximityRaw = tt;
    }
    var boundaryTerm = boundaryRaw ? {
      name: boundaryRaw.name, deg: boundaryRaw.deg, branch: boundaryRaw.branch,
      kst: kstParts(boundaryRaw.jd), after: birthJD >= boundaryRaw.jd,
      minutes: Math.round((birthJD - boundaryRaw.jd) * 1440)
    } : null;
    var termProximity = proximityRaw ? {
      name: proximityRaw.name, deg: proximityRaw.deg, branch: proximityRaw.branch,
      kst: kstParts(proximityRaw.jd), minutes: Math.round((birthJD - proximityRaw.jd) * 1440)
    } : null;

    var lichun = null;
    for (var i = 0; i < terms.length; i++) {
      if (terms[i].deg === 315 && terms[i].jd <= birthJD) lichun = terms[i];
    }
    var sajuYear = lichun ? kstYear(lichun.jd) : y;
    var yearIdx = ((sajuYear - 4) % 60 + 60) % 60;
    var yearStem = yearIdx % 10, yearBranch = yearIdx % 12;

    // 월주 — 절기 기준으로 가장 가까운 앞 절기
    var lastTerm = null;
    for (var j = 0; j < terms.length; j++) {
      if (terms[j].jd <= birthJD) lastTerm = terms[j];
    }
    var monthBranch = lastTerm ? lastTerm.branch : 2;
    var monthOffset = (monthBranch - 2 + 12) % 12;
    var monthStem = (yearStem * 2 + 2 + monthOffset) % 10;

    // 일주
    var dayIdx = ((jdn(y, m, d) + 49) % 60 + 60) % 60;
    var dayStem = dayIdx % 10, dayBranch = dayIdx % 12;

    // 시주
    var hourBranch = null, hourStem = null;
    if (hasTime) {
      hourBranch = Math.floor(((hour + 1) % 24) / 2);
      hourStem = (dayStem * 2 + hourBranch) % 10;
    }

    var dayEl = STEMS[dayStem].el, dayYang = STEMS[dayStem].yang;

    function stemCell(s) {
      return {
        k: STEMS[s].k, h: STEMS[s].h, el: STEMS[s].el,
        sipseong: sipseong(dayEl, dayYang, STEMS[s].el, STEMS[s].yang)
      };
    }
    function branchCell(b) {
      return {
        k: BRANCHES[b].k, h: BRANCHES[b].h, animal: BRANCHES[b].animal, el: BRANCHES[b].el,
        sipseong: sipseong(dayEl, dayYang, BRANCHES[b].el, BRANCHES[b].yang)
      };
    }

    var pillars = [];
    if (hasTime) pillars.push({ label: '시', stem: stemCell(hourStem), branch: branchCell(hourBranch) });
    pillars.push({ label: '일', stem: stemCell(dayStem), branch: branchCell(dayBranch) });
    pillars.push({ label: '월', stem: stemCell(monthStem), branch: branchCell(monthBranch) });
    pillars.push({ label: '년', stem: stemCell(yearStem), branch: branchCell(yearBranch) });

    var counts = { '목': 0, '화': 0, '토': 0, '금': 0, '수': 0 };
    pillars.forEach(function (p) { counts[p.stem.el]++; counts[p.branch.el]++; });

    var low = [], high = [];
    ELS.forEach(function (el) {
      if (counts[el] === 0) low.push(el);
      if (counts[el] >= 3) high.push(el);
    });

    return {
      sajuYear: sajuYear,
      pillars: pillars,
      dayMaster: STEMS[dayStem],
      dayMasterInfo: DAY_MASTER[STEMS[dayStem].k],
      counts: counts,
      low: low,
      high: high,
      hasTime: hasTime,
      dayBranch: dayBranch,
      dayStem: dayStem,
      monthTerm: lastTerm ? lastTerm.name : null,
      boundaryTerm: boundaryTerm,
      termProximity: termProximity
    };
  }

  // 오늘의 일진과 내 일간의 관계
  function today(now, saju) {
    var y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    var idx = ((jdn(y, m, d) + 49) % 60 + 60) % 60;
    var s = idx % 10, b = idx % 12;
    var dayEl = STEMS[saju.dayStem].el, dayYang = STEMS[saju.dayStem].yang;
    var rel = sipseong(dayEl, dayYang, STEMS[s].el, STEMS[s].yang);
    var tone = TODAY_TONE[rel] || { tone: 'calm', text: '차분하게 흐르는 날이에요.' };
    return {
      dateLabel: y + '년 ' + m + '월 ' + d + '일',
      stem: STEMS[s], branch: BRANCHES[b],
      hanja: STEMS[s].h + BRANCHES[b].h,
      relation: rel,
      relationMean: SIPSUNG_MEAN[rel],
      tone: tone.tone,
      text: tone.text,
      chung: isChung(b, saju.dayBranch),
      hap: isHap(b, saju.dayBranch),
      season: seasonOf(m)
    };
  }

  var api = {
    STEMS: STEMS, BRANCHES: BRANCHES, ELS: ELS,
    calculate: calculate, today: today,
    sipseong: sipseong, SIPSUNG_MEAN: SIPSUNG_MEAN,
    EL_LACK: EL_LACK, EL_MANY: EL_MANY,
    sunLongitude: sunLongitude, termJD: termJD, termsOfYear: termsOfYear, jdn: jdn
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.Saju = api;
})(typeof window !== 'undefined' ? window : globalThis);
