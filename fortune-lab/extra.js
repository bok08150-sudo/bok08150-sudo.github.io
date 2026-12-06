/* 별자리와 혈액형 — 생일만으로 나오는 곁다리 콘텐츠. 별자리는 양력 생일로 계산한다. */
(function (global) {
  'use strict';

  var ZODIAC = [
    { key: 'cap', name: '염소자리', sym: '♑', from: [12, 22], to: [1, 19], line: '빨리 가는 것보다 끝까지 가는 쪽.', keys: ['현실적', '끈기', '책임'] },
    { key: 'aqu', name: '물병자리', sym: '♒', from: [1, 20], to: [2, 18], line: '남들 다 가는 길이 왜 그 길인지 먼저 묻는다.', keys: ['독창', '거리', '고집'] },
    { key: 'pis', name: '물고기자리', sym: '♓', from: [2, 19], to: [3, 20], line: '분위기를 먼저 읽고 마음을 먼저 준다.', keys: ['감수성', '공감', '도피'] },
    { key: 'ari', name: '양자리', sym: '♈', from: [3, 21], to: [4, 19], line: '고민 길게 하는 대신 일단 부딪힌다.', keys: ['추진', '직진', '조급'] },
    { key: 'tau', name: '황소자리', sym: '♉', from: [4, 20], to: [5, 20], line: '마음에 든 건 오래 간직한다.', keys: ['안정', '소유', '고집'] },
    { key: 'gem', name: '쌍둥이자리', sym: '♊', from: [5, 21], to: [6, 21], line: '궁금한 게 많아서 한 우물보다 열 우물.', keys: ['재치', '호기심', '산만'] },
    { key: 'can', name: '게자리', sym: '♋', from: [6, 22], to: [7, 22], line: '정 붙으면 끝까지, 아니면 벽.', keys: ['보호', '기억', '예민'] },
    { key: 'leo', name: '사자자리', sym: '♌', from: [7, 23], to: [8, 22], line: '앞에 서면 책임도 같이 진다.', keys: ['자존', '표현', '허세'] },
    { key: 'vir', name: '처녀자리', sym: '♍', from: [8, 23], to: [9, 22], line: '대충 넘어가는 걸 못 견디는 손.', keys: ['정확', '정리', '걱정'] },
    { key: 'lib', name: '천칭자리', sym: '♎', from: [9, 23], to: [10, 22], line: '한쪽으로 기우는 걸 참지 못한다.', keys: ['균형', '관계', '우유부단'] },
    { key: 'sco', name: '전갈자리', sym: '♏', from: [10, 23], to: [11, 21], line: '겉으로는 조용한데 속은 아주 진지하다.', keys: ['집요', '몰입', '미련'] },
    { key: 'sag', name: '사수자리', sym: '♐', from: [11, 22], to: [12, 21], line: '멀리 보는 대신 지금 발밑은 안 본다.', keys: ['낙관', '확장', '즉흥'] }
  ];

  var DAILY = [
    '오늘은 말보다 행동이 빨리 먹히는 날이에요. 미뤄 둔 하나만 끝내면 나머지가 따라옵니다.',
    '오늘은 사람 때문에 기운이 오가는 날이에요. 연락 한 통이 생각보다 크게 작용합니다.',
    '오늘은 계산이 잘 맞는 날이에요. 돈 나갈 자리를 미리 막으면 그대로 남습니다.',
    '오늘은 속도보다 방향이에요. 급하게 정한 건 내일 바꾸고 싶어집니다.',
    '오늘은 몸이 먼저 피곤을 말하는 날이에요. 한 시간 일찍 끊는 게 이득입니다.',
    '오늘은 뜻밖의 제안이 오는 날이에요. 바로 정하지 말고 하루 묵혀 보세요.'
  ];

  var BLOOD = {
    'A': { title: 'A형', line: '눈치가 빠르고 기준이 분명한 편', body: '남에게 폐 끼치는 걸 싫어하고, 일을 시작하면 꼼꼼하게 매듭짓습니다. 속으로 계산이 많아서 지친 뒤에야 말하는 일이 생겨요.' },
    'B': { title: 'B형', line: '내 리듬이 제일 중요한 사람', body: '싫은 건 확실히 싫고 좋은 건 오래 갑니다. 관심 있는 일에는 몰입이 빠르고, 관심 밖이면 관심 밖이라고 솔직하게 나옵니다.' },
    'O': { title: 'O형', line: '앞에 나서는 쪽, 대신 뒤끝은 없다', body: '분위기를 끌고 가는 데 익숙하고 위기에서 제일 먼저 움직입니다. 대신 마음 쓴 걸 알아주지 않으면 서운해 하고, 금방 잊습니다.' },
    'AB': { title: 'AB형', line: '겉과 속의 온도가 다른 사람', body: '머리로는 다 이해하는데 마음이 따라오는 시간이 다릅니다. 혼자 있는 시간이 꼭 필요하고, 그 시간을 빼앗기면 확 차가워져요.' }
  };

  function zodiacOf(month, day) {
    for (var i = 0; i < ZODIAC.length; i++) {
      var z = ZODIAC[i];
      var f = z.from, t = z.to;
      if (f[0] < t[0]) { // 연말~연초 걸침 (염소자리)
        if ((month === f[0] && day >= f[1]) || (month === t[0] && day <= t[1])) return z;
      } else {
        if ((month === f[0] && day >= f[1]) || (month === t[0] && day <= t[1])) return z;
      }
    }
    return ZODIAC[0];
  }

  function dailyLine(zKey, dateKey) {
    var h = 0;
    var s = zKey + '|' + dateKey;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 100000; }
    return DAILY[h % DAILY.length];
  }

  var api = { ZODIAC: ZODIAC, BLOOD: BLOOD, zodiacOf: zodiacOf, dailyLine: dailyLine };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.Extra = api;
})(typeof window !== 'undefined' ? window : globalThis);
