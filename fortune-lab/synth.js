/* 종합 해석 — 사주(일간·십성) × 성격 유형 × 타로를 한 자리에서 엮는다.
   각 체계는 따로 계산하고, 여기서는 "겹치는 곳"과 "어긋나는 곳"만 만든다. */
(function (global) {
  'use strict';

  var NEXT = { '목': '화', '화': '토', '토': '금', '금': '수', '수': '목' }; // 상생
  var KE = { '목': '토', '토': '수', '수': '화', '화': '금', '금': '목' };   // 상극
  var SUIT_EL = { '불': '화', '물': '수', '공기': '금', '흙': '토' };
  var AXIS_ORDER = ['EI', 'SN', 'TF', 'JP'];
  var AXIS_NAME = { EI: '에너지', SN: '보는 눈', TF: '판단', JP: '생활' };

  /* 일간 오행이 몸으로 먼저 하는 일 */
  var EL_CORE = {
    '목': '시작하고 뻗는 쪽으로 몸이 먼저 움직여요',
    '화': '드러내고 밝히는 쪽으로 먼저 가요',
    '토': '버티고 중심을 잡는 쪽으로 가요',
    '금': '끊고 정리하는 쪽으로 손이 먼저 가요',
    '수': '흘려보내고 스며드는 쪽으로 가요'
  };
  var EL_VERB = {
    '목': '시작하는', '화': '드러내는', '토': '버티는', '금': '정리하는', '수': '흘려보내는'
  };

  /* 오행 × 네 축 — 그 오행이 원래 가는 쪽(nat)과 같으면 fit, 다르면 gap */
  var AXIS_TONE = {
    '목': {
      EI: { nat: 'E', fit: '밖으로 뻗어 나가며 힘을 채우는 쪽이라, 사람을 만나고 새 일을 벌일수록 살아나요.', gap: '밖으로 뻗어야 하는데 에너지는 안으로 모으는 쪽이라, 사람을 만나고 돌아오면 혼자 삭히는 시간이 길어져요.' },
      SN: { nat: 'N', fit: '앞으로 자랄 모양을 먼저 그리는 쪽이라, 아직 없는 것에서 방향을 잡아요.', gap: '눈앞에 있는 것부터 하다 보면, 정작 키워야 할 가지를 놓쳐요.' },
      TF: { nat: 'T', fit: '옳고 그름을 먼저 세우는 쪽이라, 기준이 분명할 때 일이 빨라져요.', gap: '사람 형편을 먼저 보다 보니, 정해 둔 방향이 자꾸 휘어져요.' },
      JP: { nat: 'J', fit: '방향을 정하고 순서대로 올라가는 쪽이라, 계획만 있으면 강해요.', gap: '방향은 정해 놨는데 순서를 안 정해서, 중간에 새는 일이 생겨요.' }
    },
    '화': {
      EI: { nat: 'E', fit: '드러내는 쪽이라 사람을 향할 때 확실히 살아나요. 무대가 있으면 실력이 두 배로 나와요.', gap: '안에서 타오르는 쪽인데 밖으로 안 나가니, 혼자 뜨겁다가 식어 버려요.' },
      SN: { nat: 'N', fit: '분위기와 의미를 먼저 보는 쪽이라, 설명보다 감각으로 통해요.', gap: '세세한 걸 붙잡는 쪽이라, 정작 판을 밝히는 데 손이 늦어요.' },
      TF: { nat: 'F', fit: '사람 마음에 먼저 닿는 쪽이라, 말 한마디가 오래 남아요.', gap: '따져서 자르는 쪽이라, 사람이 상할까 봐 할 말을 삼키게 돼요.' },
      JP: { nat: 'J', fit: '정해 놓고 밀어붙이는 쪽이라, 불붙은 일을 끝까지 태워요.', gap: '불은 붙었는데 순서가 없어서, 여러 개가 같이 타다 하나도 안 남아요.' }
    },
    '토': {
      EI: { nat: 'I', fit: '안으로 모으는 성향이라, 사람들 사이에서도 중심을 잃지 않아요.', gap: '밖으로 나가는 성향이라, 사람을 챙기다 내 자리가 비어 버려요.' },
      SN: { nat: 'S', fit: '지금 있는 것을 다루는 쪽이라, 실제로 굴러가게 만들어요.', gap: '앞을 먼저 보는 쪽이라, 정작 딛고 선 자리가 흔들려요.' },
      TF: { nat: 'T', fit: '기준을 세우는 쪽이라, 사람들이 어디까지 해야 하는지 알아요.', gap: '사람을 먼저 보는 쪽이라, 미뤄야 할 부탁을 계속 받아요.' },
      JP: { nat: 'J', fit: '정해 놓고 가는 쪽이라, 오래 쌓아서 남겨요.', gap: '흐름 따라가는 쪽이라, 쌓아 둔 게 어느새 흩어져요.' }
    },
    '금': {
      EI: { nat: 'I', fit: '혼자 다듬는 성향이라, 기준이 흐려지지 않아요.', gap: '밖으로 나가는 성향이라, 사람들 사이에서 기준을 자꾸 눅여 줘요.' },
      SN: { nat: 'S', fit: '실제로 확인하는 쪽이라, 말보다 결과로 남겨요.', gap: '큰 그림을 먼저 보는 쪽이라, 정작 마무리 손질이 밀려요.' },
      TF: { nat: 'T', fit: '자르는 쪽이라 판단이 빨라요. 다만 한 번 자르면 되돌리기 어려워요.', gap: '마음을 먼저 보는 쪽이라, 끊어야 할 것을 끊지 못해요.' },
      JP: { nat: 'J', fit: '정리하고 닫는 쪽이라, 끝을 확실히 내요.', gap: '열어 두는 쪽이라, 끝낼 것들이 서랍에 쌓여요.' }
    },
    '수': {
      EI: { nat: 'I', fit: '안으로 스미는 성향이라, 듣고 읽는 힘이 깊어요.', gap: '밖으로 흐르는 성향이라, 생각이 말로 다 나가 버려 남는 게 적어요.' },
      SN: { nat: 'N', fit: '보이지 않는 걸 먼저 보는 쪽이라, 남들보다 한발 앞서 읽어요.', gap: '눈앞의 사실을 다루는 쪽이라, 흐름을 놓치고 한 칸씩 늦어요.' },
      TF: { nat: 'T', fit: '따져 보는 쪽이라, 물 흐르듯 정리해 내요.', gap: '마음을 먼저 읽는 쪽이라, 판단할 자리에서 마음에 끌려가요.' },
      JP: { nat: 'P', fit: '흐름을 타는 쪽이라, 막히면 돌아가면 돼요.', gap: '정해 놓고 가는 쪽이라, 물길이 바뀌면 속이 답답해져요.' }
    }
  };

  /* 가장 강한 십성 — 세상에 내놓는 방식 */
  var SIPSUNG_STYLE = {
    '비견': '내 이름을 걸고 서는 쪽이에요. 같이 하면 몫이 흐려지고, 혼자 하면 결과가 내 것이 돼요.',
    '겁재': '사람이 몰리고 판이 커질 때 강해요. 대신 여럿이 돈을 쓰는 자리에서 한 번씩 새요.',
    '식신': '만들어서 내놓는 쪽이에요. 말보다 결과물로 통하고, 먹고 즐기는 자리에서 운이 트여요.',
    '상관': '말과 재주로 판을 흔드는 쪽이에요. 대신 윗사람과 각이 서기 쉬워요.',
    '편재': '돈과 사람이 크게 오가는 일에 강해요. 크게 벌고 크게 쓰는 쪽이에요.',
    '정재': '차곡차곡 쌓는 쪽이에요. 크게 벌기보다 새는 돈을 막는 데 재주가 있어요.',
    '편관': '압박이 들어올 때 오히려 힘이 나오는 쪽이에요. 책임이 몰리면 강해져요.',
    '정관': '규칙과 절차로 서는 쪽이에요. 공식적인 일에서 신뢰를 얻어요.',
    '편인': '남들이 안 가는 길을 파고드는 쪽이에요. 혼자 오래 들여다보는 힘이 있어요.',
    '정인': '받쳐 주는 사람과 배움으로 서는 쪽이에요. 도움을 청하면 생각보다 잘 와요.'
  };
  var SIPSUNG_ORDER = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];

  /* 오늘의 쓸모 — 축마다 세 가지, 날짜에 따라 돌아가며 쓴다 */
  var ADVICE = {
    E: [
      '오늘은 혼자 정리하지 말고, 누구에게 말하면서 정하세요.',
      '사람을 한 명만 만나도 하루가 풀려요. 약속 하나 잡아 보세요.',
      '생각이 많아질수록 밖으로 나가세요. 걷다 보면 정리가 돼요.'
    ],
    I: [
      '오늘은 말수를 줄이고, 결정은 혼자 정리한 뒤에 꺼내세요.',
      '사람 많은 자리는 짧게 끝내고, 혼자 있는 시간을 먼저 확보하세요.',
      '답장은 미루더라도, 혼자 생각할 30분은 오늘 안에 가지세요.'
    ],
    S: [
      '큰 그림보다 지금 손에 잡히는 하나를 먼저 끝내세요.',
      '머릿속 계획을 한 줄이라도 적어 두세요. 손으로 옮기면 빨라져요.',
      '새로 벌이기보다 이미 있는 것부터 정리하면 오늘은 편해요.'
    ],
    N: [
      '세부를 다 정하기 전에 방향이 맞는지부터 확인하세요.',
      '오늘은 "왜 하는지"를 한 번 물어보세요. 답이 나오면 일이 가벼워져요.',
      '남들이 당연하게 넘긴 것에서 답이 보이는 날이에요. 한 번 의심해 보세요.'
    ],
    T: [
      '판단이 섰으면 이유를 한 줄 덧붙이세요. 그 한 줄이 사람을 살려요.',
      '틀린 걸 틀렸다고 말해도 되지만, 오늘은 순서를 한 번 바꿔 보세요.',
      '결론부터 말하되, 상대가 할 말을 먼저 들으세요.'
    ],
    F: [
      '오늘은 마음보다 기준을 먼저 꺼내 보세요. 미룰 일이 줄어들어요.',
      '거절이 어려우면 "언제까지는 안 된다"로 답하세요.',
      '사람을 챙기되, 내 몫은 마지막에 두지 마세요.'
    ],
    J: [
      '순서를 정해 두면 하루가 편해요. 대신 빈칸 하나는 남겨 두세요.',
      '할 일을 세 개만 골라 순서대로 지우세요. 나머지는 내일이에요.',
      '계획이 틀어져도 괜찮다고 미리 정해 두면 덜 급해져요.'
    ],
    P: [
      '여러 개 말고 하나만 골라 끝내는 걸로 오늘을 잡으세요.',
      '마감 있는 일 하나만 오늘 끝내면 나머지는 따라와요.',
      '미루는 대신, 제일 하기 싫은 걸 처음 10분만 해 보세요.'
    ]
  };

  function dominantSipseong(r) {
    var c = {};
    r.pillars.forEach(function (p) {
      var list = [p.branch.sipseong];
      if (p.label !== '일') list.push(p.stem.sipseong); // 일간 자신은 뺀다
      list.forEach(function (s) { c[s] = (c[s] || 0) + 1; });
    });
    var best = null, bestN = -1;
    SIPSUNG_ORDER.forEach(function (k) {
      var n = c[k] || 0;
      if (n > bestN) { bestN = n; best = k; }
    });
    return { name: best, count: bestN };
  }

  function axesOf(code) {
    return code && code.length === 4 ? code.split('') : null;
  }

  /* 사람 — 사주 재료 × 성격 유형 */
  function persona(r, code) {
    var el = r.dayMaster.el;
    var elKey = r.dayMaster.k;
    var t = (code && global.Mbti && global.Mbti.TYPES[code]) ? global.Mbti.TYPES[code] : null;
    var fit = [], gap = [], gapAxes = [];
    var axes = axesOf(code);
    if (t && axes) {
      AXIS_ORDER.forEach(function (ax, i) {
        var side = axes[i];
        var row = AXIS_TONE[el][ax];
        if (side === row.nat) { if (fit.length < 3) fit.push(row.fit); }
        else { if (gap.length < 3) gap.push({ ax: ax, text: row.gap }); gapAxes.push(AXIS_NAME[ax]); }
      });
    }
    var sip = dominantSipseong(r);
    var summary;
    if (!t) {
      summary = '사주만 보면 ' + r.dayMasterInfo.sub + '이에요. 성격 유형까지 넣으면 같은 사주도 훨씬 촘촘해져요.';
    } else if (gap.length === 0) {
      summary = '타고난 재료와 평소 쓰는 방식이 같은 방향을 가리켜요. 설명이 필요 없는 사람이고, 대신 자기 방식이 굳기 쉬워요.';
    } else if (gap.length === 1) {
      summary = '넷 중 셋은 타고난 결대로 사는데, ' + gapAxes[0] + ' 한 군데만 반대로 가요. 사람들이 이 사람을 다르게 읽는 지점이 거기예요.';
    } else if (gap.length === 2) {
      summary = '절반은 타고난 결대로, 절반은 반대로 살아요. 그래서 스스로도 "내가 왜 이랬지" 싶을 때가 있어요.';
    } else {
      summary = '타고난 재료와 평소 쓰는 방식이 꽤 달라요. 그 간격이 이 사람의 매력이고, 동시에 피로예요.';
    }
    return {
      elKey: elKey, el: el, core: EL_CORE[el] + '.',
      sipseong: sip, sipseongLine: SIPSUNG_STYLE[sip.name] || '',
      fit: fit, gap: gap.map(function (g) { return g.text; }),
      gapAxes: gapAxes, summary: summary, type: t
    };
  }

  /* 사주 탭·성격 탭에 끼워 넣는 두세 문장 */
  function bridge(r, code) {
    var p = persona(r, code);
    var out = [p.core, p.sipseongLine];
    if (p.fit[0]) out.push('성격 유형으로 겹쳐 보면 — ' + p.fit[0]);
    if (p.gap[0]) out.push('대신 — ' + p.gap[0]);
    return out;
  }

  function dayMasterLine(r, code) {
    var p = persona(r, code);
    if (!p.type) return '';
    var line = '성격 유형 ' + p.type.nick + '(' + code + ')로 겹치면 — ';
    line += p.fit[0] || p.gap[0] || p.type.line;
    return line;
  }

  /* 타로 카드 하나를 사주 오행에 대보기 */
  function cardReading(r, card, reversed) {
    var dayEl = r.dayMaster.el;
    var phrase = reversed ? card.rev : card.up;
    var dir = reversed ? '거꾸로' : '정방향';
    var rel = null;

    if (!card.major) {
      var cEl = SUIT_EL[card.el];
      if (cEl === dayEl) rel = 'same';
      else if (NEXT[cEl] === dayEl) rel = 'mother';
      else if (NEXT[dayEl] === cEl) rel = 'child';
      else if (KE[dayEl] === cEl) rel = 'wealth';
      else rel = 'power';
    }

    var T = {
      same: {
        title: '같은 결의 카드',
        body: '내 힘을 그대로 키워 주는 쪽이에요. 오늘은 남의 방식을 빌리기보다 내 방식대로 밀어도 돼요.',
        advice: '힘이 두 배로 드니, 한 곳에만 쓰세요.',
        rev: '같은 방향끼리 부딪히는 날이에요. 같은 자리를 두고 겨루거나, 남과 나를 자꾸 비교하게 돼요.',
        revAdvice: '오늘은 비교하지 말고 내 페이스로만 가세요.'
      },
      mother: {
        title: '받쳐 주는 카드',
        body: '혼자 애쓰지 않아도 옆에서 거들어 주는 쪽이에요. 도움을 청하면 생각보다 잘 와요.',
        advice: '혼자 다 하려 하지 말고 빌릴 건 빌리세요.',
        rev: '옆에서 거들어 주던 손이 비는 날이에요. 누가 알아서 해 주리라 기대하면 서운해져요.',
        revAdvice: '기대하지 말고 내가 먼저 손을 내미세요.'
      },
      child: {
        title: '내 손을 거쳐야 남는 카드',
        body: '저절로 오는 게 아니라 내가 만들어야 결과가 남아요. 말보다 손이 먼저 가야 해요.',
        advice: '작게라도 하나 만들어 내놓으세요.',
        rev: '만들어 내려는 마음은 큰데 손이 늦는 날이에요. 벌려 놓기만 하고 끝을 못 볼 수 있어요.',
        revAdvice: '오늘은 하나만 끝내고 접으세요.'
      },
      wealth: {
        title: '내가 다루는 카드',
        body: '손에 잡히는 것, 돈, 실속 쪽으로 읽혀요. 오늘은 벌리는 것보다 지키는 게 나아요.',
        advice: '지출 한 번, 계약 한 번을 다시 보세요.',
        rev: '실속이 새는 쪽으로 기우는 날이에요. 들어오는 것보다 나가는 돈이 눈에 띄어요.',
        revAdvice: '오늘 결제와 약속은 하루 미루세요.'
      },
      power: {
        title: '나를 누르는 카드',
        body: '책임과 압박이 같이 들어와요. 버티면 인정으로 남지만, 무리하면 하루가 무거워져요.',
        advice: '오늘 할 일을 세 개로 줄이세요.',
        rev: '눌리던 부담이 조금 풀리는 날이에요. 다만 긴장을 놓는 순간 일이 흐트러져요.',
        revAdvice: '풀린 기회에 정리 하나만 끝내세요.'
      }
    };

    if (card.major) {
      var nm = "'" + card.name + "'";
      return {
        title: '큰 흐름의 카드', dir: dir, phrase: phrase,
        body: nm + ' 카드는 ' + phrase + ' — 오행으로 따지지 않고, 지금 지나가는 상황을 말해요.'
          + ' 이걸 내 방식으로 바꾸면 ' + EL_VERB[dayEl] + ' 쪽으로 쓰면 돼요.',
        advice: '상황은 내가 못 정해도, 그걸 어떻게 쓸지는 내가 정할 수 있어요.'
      };
    }

    var t = T[rel];
    if (reversed && t.rev) {
      return { title: t.title, dir: dir, phrase: phrase, body: t.rev, advice: t.revAdvice, reversed: true };
    }
    return { title: t.title, dir: dir, phrase: phrase, body: t.body, advice: t.advice, reversed: false };
  }

  /* 오늘 — 일진 × 카드 × 성격 */
  function todayReading(r, t, card, reversed, code, now) {
    var cr = cardReading(r, card, reversed);
    var axes = axesOf(code);
    var advice = '';
    if (axes && now) {
      var dayIdx = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) -
        Date.UTC(now.getFullYear(), 0, 1)) / 86400000);
      var axIdx = dayIdx % 4;
      var side = axes[axIdx];
      var list = ADVICE[side] || [];
      advice = list[dayIdx % 3] || list[0] || '';
    }
    var action;
    if (t.chung) action = '급한 결정은 오늘 말고 내일 하세요. ' + cr.advice;
    else if (t.tone === 'warn') action = '말과 지출은 한 번 더 확인하고, ' + cr.advice;
    else if (t.tone === 'calm') action = '혼자 정리할 30분을 두고, ' + cr.advice;
    else action = cr.advice;

    var lines = [];
    lines.push('일진은 ' + t.hanja + ' · 내게는 ' + t.relation + ' — ' + t.relationMean + ' 결이 도는 날이에요.');
    lines.push('카드는 ' + card.name + '(' + cr.dir + ') "' + cr.phrase + '" · ' + cr.title + '. ' + cr.body);
    if (advice) lines.push('성격 유형으로 보면 — ' + advice);
    return { lines: lines, action: action, card: cr, advice: advice };
  }

  /* 이번 주 한 가지 — 부족한 오행을 생활어로 */
  var WEEK_EL = {
    '목': '새로 시작하는 힘은 조금 아껴 쓰는 편이에요. 초록색 물건, 아침 산책, 미뤄 둔 첫걸음 하나가 이번 주 보약이에요.',
    '화': '기분을 밖으로 꺼내는 일이 적은 편이에요. 좋아하는 사람에게 먼저 연락하거나, 볕 드는 자리에서 점심을 먹어 보세요.',
    '토': '한자리에 붙어 있는 시간이 길어지기 쉬운 한 주예요. 자리를 한 번 바꾸고, 규칙적으로 먹는 것만 지켜도 컨디션이 올라와요.',
    '금': '끊고 정리하는 힘은 충분한 편이니, 이번 주는 오히려 덜어내 보세요. 안 쓰는 물건 하나를 정리하고, 나를 봐주는 시간을 한 번 만들어 보세요.',
    '수': '혼자 비우는 시간이 부족해지기 쉬운 한 주예요. 하루 십 분 아무것도 안 하는 시간을 정해 두면 마음이 훨씬 가벼워져요.'
  };
  function weekAdvice(r, code) {
    var axes = axesOf(code);
    var elText = '';
    var low = r.low && r.low.length ? r.low[0] : null;
    if (low && WEEK_EL[low]) {
      elText = WEEK_EL[low];
    } else {
      elText = '다섯 가지가 고르게 섞여 있어요. 하나를 억지로 채우기보다 리듬을 지키는 게 나아요.';
    }
    var tail = '';
    if (axes) {
      tail = axes[3] === 'J'
        ? ' 요일별로 하나씩만 정해 두면 지켜져요.'
        : ' 정하지 말고, 눈에 띄는 자리에 하나 놓아 두세요.';
    }
    return elText + tail;
  }

  var api = {
    persona: persona, bridge: bridge, dayMasterLine: dayMasterLine,
    cardReading: cardReading, todayReading: todayReading, weekAdvice: weekAdvice,
    dominantSipseong: dominantSipseong, EL_CORE: EL_CORE, SIPSUNG_STYLE: SIPSUNG_STYLE
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.Synth = api;
})(typeof window !== 'undefined' ? window : globalThis);
