/* 종합 해석 — 성격 유형 결과 화면에서 사주와 만나는 지점만 만든다.
   결합 문장 규칙(4.4): 사주 = 타고난 바탕, 성격 검사 = 지금 몸에 밴 방식.
   같은 방향이면 1문장, 다르면 장면을 나눠 2문장, 경계(반반)면 아무것도 쓰지 않는다.
   결합 문장 본문은 deep.js의 COMBINE_NOTE 한 곳에서만 관리한다. */
(function (global) {
  'use strict';

  var NEXT = { '목': '화', '화': '토', '토': '금', '금': '수', '수': '목' }; // 상생
  var KE = { '목': '토', '토': '수', '수': '화', '화': '금', '금': '목' };   // 상극
  var SUIT_EL = { '불': '화', '물': '수', '공기': '금', '흙': '토' };
  var EL_VERB = { '목': '시작하는', '화': '드러내는', '토': '버티는', '금': '정리하는', '수': '흘려보내는' };

  /* 사주 화면·성격 결과 화면에 끼워 넣는 결합 문장 (최대 2문장).
     deep.js가 없으면 빈 배열 — 조건형("~라면") 문장으로 대신 채우지 않는다. */
  function bridge(r, code) {
    if (!r || !code || !global.Deep || !global.Deep.mergeLine) return [];
    var line = global.Deep.mergeLine(r, code, 'SN');
    return line ? [line] : [];
  }

  /* 타로 카드 하나를 사주 오행에 대보기 — 카드가 어느 자리에 걸리는지만 판정한다. */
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
          + ' 이걸 내 방식으로 바꾸면 ' + (EL_VERB[dayEl] || '정리하는') + ' 쪽으로 쓰면 돼요.',
        advice: '상황은 내가 못 정해도, 그걸 어떻게 쓸지는 내가 정할 수 있어요.'
      };
    }

    var t = T[rel];
    if (reversed && t.rev) {
      return { title: t.title, dir: dir, phrase: phrase, body: t.rev, advice: t.revAdvice, reversed: true };
    }
    return { title: t.title, dir: dir, phrase: phrase, body: t.body, advice: t.advice, reversed: false };
  }

  var api = { bridge: bridge, cardReading: cardReading };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.Synth = api;
})(typeof window !== 'undefined' ? window : globalThis);
