/* 타로 78장 풀 일러스트 SVG 아트워크 */
(function (global) {
  'use strict';

  var SUIT_THEME = {
    wand:  { main: '#b85028', sub: '#e08b3c', leaf: '#4b7340', bg: 'rgba(184,80,40,.13)', label: 'WANDS' },
    cup:   { main: '#246a82', sub: '#5ba8bd', leaf: '#2d7a78', bg: 'rgba(36,106,130,.14)', label: 'CUPS' },
    sword: { main: '#3c4f70', sub: '#879ec2', leaf: '#5c6b8a', bg: 'rgba(60,79,112,.14)', label: 'SWORDS' },
    pent:  { main: '#3a6b43', sub: '#c99b3b', leaf: '#528558', bg: 'rgba(58,107,67,.13)', label: 'PENTACLES' }
  };

  function uid() {
    return 't' + Math.random().toString(36).slice(2, 8);
  }

  function backSVG() {
    var id = uid();
    var stars = '';
    var pts = [[28,38],[152,38],[28,252],[152,252],[42,92],[138,92],[42,198],[138,198],[90,26],[90,264]];
    for (var i = 0; i < pts.length; i++) {
      stars += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="1.4" fill="#f0d9a8" opacity=".75"/>';
    }
    var rays = '';
    for (var a = 0; a < 16; a++) {
      var ang = a * 22.5 * Math.PI / 180;
      var r1 = (a % 2 === 0) ? 24 : 28;
      var r2 = (a % 2 === 0) ? 54 : 42;
      rays += '<line x1="' + (90 + Math.cos(ang)*r1).toFixed(1) + '" y1="' + (145 + Math.sin(ang)*r1).toFixed(1) +
              '" x2="' + (90 + Math.cos(ang)*r2).toFixed(1) + '" y2="' + (145 + Math.sin(ang)*r2).toFixed(1) +
              '" stroke="#d9b871" stroke-width="' + (a % 2 === 0 ? '1.1' : '.7') + '" opacity=".55"/>';
    }
    return '<svg viewBox="0 0 180 290" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="bg_' + id + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#22193d"/><stop offset="50%" stop-color="#151029"/><stop offset="100%" stop-color="#0d091a"/>' +
        '</linearGradient>' +
        '<radialGradient id="gl_' + id + '" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#d9b871" stop-opacity=".22"/><stop offset="100%" stop-color="#d9b871" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<rect width="180" height="290" rx="10" fill="url(#bg_' + id + ')"/>' +
      '<rect width="180" height="290" rx="10" fill="url(#gl_' + id + ')"/>' +
      '<rect x="8" y="8" width="164" height="274" rx="7" fill="none" stroke="#d9b871" stroke-width="1.2" opacity=".75"/>' +
      '<rect x="13" y="13" width="154" height="264" rx="4" fill="none" stroke="#d9b871" stroke-width=".6" stroke-dasharray="2 3" opacity=".55"/>' +
      '<path d="M18 32 Q18 18 32 18 M148 18 Q162 18 162 32 M18 258 Q18 272 32 272 M148 272 Q162 272 162 258" fill="none" stroke="#f0d9a8" stroke-width="1.3" opacity=".8"/>' +
      stars +
      '<path d="M78 48 A14 14 0 1 0 102 48 A11 11 0 1 1 78 48 Z" fill="#f0d9a8" opacity=".85"/>' +
      '<path d="M78 242 A14 14 0 1 1 102 242 A11 11 0 1 0 78 242 Z" fill="#f0d9a8" opacity=".85"/>' +
      rays +
      '<circle cx="90" cy="145" r="46" fill="none" stroke="#d9b871" stroke-width="1" opacity=".6"/>' +
      '<circle cx="90" cy="145" r="36" fill="none" stroke="#d9b871" stroke-width=".7" stroke-dasharray="3 3" opacity=".5"/>' +
      '<polygon points="90,104 98,137 131,145 98,153 90,186 82,153 49,145 82,137" fill="none" stroke="#f0d9a8" stroke-width="1.2" opacity=".9"/>' +
      '<polygon points="90,117 95,140 118,145 95,150 90,173 85,150 62,145 85,140" fill="#d9b871" opacity=".25"/>' +
      '<circle cx="90" cy="145" r="8" fill="#151029" stroke="#f0d9a8" stroke-width="1.3"/>' +
      '<circle cx="90" cy="145" r="3" fill="#f0d9a8"/>' +
    '</svg>';
  }

  function suitPip(suit, x, y, s, rot) {
    var t = SUIT_THEME[suit];
    var tr = 'translate(' + x + ',' + y + ') scale(' + s + ')' + (rot ? ' rotate(' + rot + ')' : '');
    if (suit === 'wand') {
      return '<g transform="' + tr + '">' +
        '<path d="M-2.2 16 L-1.5 -14 L1.5 -14 L2.2 16 Z" fill="' + t.main + '" stroke="#5e2812" stroke-width=".8"/>' +
        '<path d="M1.5 -6 Q7 -10 8 -4 Q4 -1 1.5 -3" fill="' + t.leaf + '"/>' +
        '<path d="M-1.5 3 Q-7 -1 -8 5 Q-4 8 -1.5 6" fill="' + t.leaf + '"/>' +
        '<path d="M0 -21 Q4 -16 0 -13 Q-4 -16 0 -21 Z" fill="' + t.sub + '"/>' +
      '</g>';
    }
    if (suit === 'cup') {
      return '<g transform="' + tr + '">' +
        '<path d="M-10 -12 L10 -12 C10 -1 5 4 0 4 C-5 4 -10 -1 -10 -12 Z" fill="' + t.sub + '" stroke="#174557" stroke-width=".9"/>' +
        '<path d="M-7 -9 L7 -9 C6 -3 3 0 0 0 C-3 0 -6 -3 -7 -9 Z" fill="' + t.main + '" opacity=".55"/>' +
        '<rect x="-1.6" y="4" width="3.2" height="9" fill="#c79a3b"/>' +
        '<path d="M-8 14 L8 14 L6 11 L-6 11 Z" fill="#c79a3b" stroke="#174557" stroke-width=".7"/>' +
      '</g>';
    }
    if (suit === 'sword') {
      return '<g transform="' + tr + '">' +
        '<path d="M0 -18 L3 -10 L2.2 8 L-2.2 8 L-3 -10 Z" fill="#dbe4f2" stroke="' + t.main + '" stroke-width=".9"/>' +
        '<line x1="0" y1="-15" x2="0" y2="7" stroke="' + t.main + '" stroke-width=".8"/>' +
        '<path d="M-9 8 Q0 11 9 8 L7 10.5 Q0 12.5 -7 10.5 Z" fill="#c79a3b" stroke="#2c3a52" stroke-width=".7"/>' +
        '<rect x="-1.4" y="10" width="2.8" height="6" fill="' + t.main + '"/>' +
        '<circle cx="0" cy="17.5" r="2.2" fill="#c79a3b"/>' +
      '</g>';
    }
    // pent
    return '<g transform="' + tr + '">' +
      '<circle cx="0" cy="0" r="12.5" fill="#f3d585" stroke="#8a651e" stroke-width="1.1"/>' +
      '<circle cx="0" cy="0" r="9.8" fill="none" stroke="' + t.main + '" stroke-width=".8"/>' +
      '<polygon points="0,-8.5 2.3,-2.5 8.6,-2.5 3.5,1.3 5.4,7.5 0,3.8 -5.4,7.5 -3.5,1.3 -8.6,-2.5 -2.3,-2.5" fill="' + t.main + '" opacity=".85"/>' +
    '</g>';
  }

  var PIP_POS = {
    1: [[0, 0, 2.05]],
    2: [[0, -26, 1.2], [0, 26, 1.2]],
    3: [[0, -32, 1.05], [-22, 18, 1.05], [22, 18, 1.05]],
    4: [[-22, -26, 1.0], [22, -26, 1.0], [-22, 26, 1.0], [22, 26, 1.0]],
    5: [[-24, -28, .92], [24, -28, .92], [0, 0, .95], [-24, 28, .92], [24, 28, .92]],
    6: [[-22, -32, .88], [22, -32, .88], [-22, 0, .88], [22, 0, .88], [-22, 32, .88], [22, 32, .88]],
    7: [[-23, -34, .82], [23, -34, .82], [0, -14, .82], [-23, 6, .82], [23, 6, .82], [-23, 34, .82], [23, 34, .82]],
    8: [[-23, -36, .76], [23, -36, .76], [-23, -12, .76], [23, -12, .76], [-23, 12, .76], [23, 12, .76], [-23, 36, .76], [23, 36, .76]],
    9: [[-25, -34, .72], [0, -34, .72], [25, -34, .72], [-25, 0, .72], [0, 0, .72], [25, 0, .72], [-25, 34, .72], [0, 34, .72], [25, 34, .72]],
    10:[[-24, -38, .68], [24, -38, .68], [0, -22, .68], [-24, -6, .68], [24, -6, .68], [-24, 14, .68], [24, 14, .68], [0, 26, .68], [-24, 40, .68], [24, 40, .68]]
  };

  function minorArt(suit, n, courtIdx) {
    var t = SUIT_THEME[suit];
    var out = '<circle cx="0" cy="0" r="46" fill="' + t.bg + '"/>';
    if (courtIdx >= 0) {
      // 시종(0), 기사(1), 여왕(2), 왕(3)
      out += '<polygon points="0,-54 44,-24 44,24 0,54 -44,24 -44,-24" fill="none" stroke="#c79a3b" stroke-width="1" opacity=".55"/>';
      if (courtIdx === 0) {
        // 시종: 깃털 모자 + 두루마리
        out += '<path d="M-18 -26 Q0 -42 18 -26 L12 -18 L-12 -18 Z" fill="' + t.main + '" opacity=".85"/>' +
               '<path d="M10 -32 Q26 -46 32 -34 Q20 -28 12 -24" fill="' + t.sub + '"/>';
      } else if (courtIdx === 1) {
        // 기사: 투구 + 날개/말 실루엣
        out += '<path d="M-16 -22 C-16 -40 16 -40 16 -22 L12 -14 L-12 -14 Z" fill="' + t.main + '" opacity=".88"/>' +
               '<path d="M-24 -32 Q-34 -44 -14 -40 M24 -32 Q34 -44 14 -40" fill="none" stroke="' + t.sub + '" stroke-width="2"/>';
      } else if (courtIdx === 2) {
        // 여왕: 꽃관 + 후광
        out += '<circle cx="0" cy="-26" r="14" fill="none" stroke="' + t.sub + '" stroke-width="1.3" stroke-dasharray="2 2"/>' +
               '<path d="M-18 -20 L-12 -34 L-4 -24 L0 -37 L4 -24 L12 -34 L18 -20 Z" fill="#d9a841" stroke="#6e4f16" stroke-width=".8"/>';
      } else {
        // 왕: 대왕관 + 태양 후광
        out += '<circle cx="0" cy="-28" r="18" fill="none" stroke="#c79a3b" stroke-width="1" opacity=".7"/>' +
               '<path d="M-22 -18 L-20 -36 L-9 -25 L0 -42 L9 -25 L20 -36 L22 -18 Z" fill="#d9a841" stroke="#6e4f16" stroke-width=".9"/>' +
               '<circle cx="0" cy="-42" r="2.5" fill="' + t.main + '"/>';
      }
      out += suitPip(suit, 0, 14, 1.55, 0);
      return out;
    }
    if (n === 1) {
      // Ace: 방사형 빛 + 월계관
      for (var a = 0; a < 12; a++) {
        var ang = a * 30 * Math.PI / 180;
        out += '<line x1="' + (Math.cos(ang)*24).toFixed(1) + '" y1="' + (Math.sin(ang)*24).toFixed(1) +
               '" x2="' + (Math.cos(ang)*48).toFixed(1) + '" y2="' + (Math.sin(ang)*48).toFixed(1) +
               '" stroke="#c79a3b" stroke-width="1.1" opacity=".55"/>';
      }
      out += '<path d="M-32 28 Q-42 0 -22 -28 M32 28 Q42 0 22 -28" fill="none" stroke="' + t.leaf + '" stroke-width="2" opacity=".75"/>';
    }
    var list = PIP_POS[n] || PIP_POS[1];
    for (var i = 0; i < list.length; i++) {
      out += suitPip(suit, list[i][0], list[i][1], list[i][2], 0);
    }
    return out;
  }

  function majorArt(idx) {
    switch (idx) {
      case 0: // 광대
        return '<circle cx="26" cy="-34" r="14" fill="#f0c45a" opacity=".9"/>' +
          '<path d="M-48 44 L-12 18 L6 44 Z" fill="#52466e"/>' +
          '<path d="M-24 14 Q-16 -12 -6 -22 Q4 -12 0 18 Z" fill="#d9a841"/>' +
          '<circle cx="-8" cy="-28" r="7" fill="#2c254d"/>' +
          '<path d="M10 -18 Q26 -30 34 -16 Q22 -10 12 -12" fill="#fffdf7" stroke="#c79a3b" stroke-width="1"/>';
      case 1: // 마법사
        return '<path d="M-18 -38 C-18 -46 -4 -46 0 -38 C4 -30 18 -30 18 -38 C18 -46 4 -46 0 -38 C-4 -30 -18 -30 -18 -38 Z" fill="none" stroke="#c79a3b" stroke-width="2"/>' +
          '<line x1="0" y1="-26" x2="0" y2="18" stroke="#8c4322" stroke-width="3" stroke-linecap="round"/>' +
          '<polygon points="0,-32 3,-25 -3,-25" fill="#f0c45a"/>' +
          '<rect x="-36" y="20" width="72" height="6" rx="2" fill="#8a651e"/>' +
          suitPip('wand', -26, 10, .48) + suitPip('cup', -9, 10, .48) + suitPip('sword', 9, 10, .48) + suitPip('pent', 26, 10, .48);
      case 2: // 여사제
        return '<rect x="-38" y="-38" width="12" height="80" rx="2" fill="#1e1933"/>' +
          '<rect x="26" y="-38" width="12" height="80" rx="2" fill="#e6dcc5" stroke="#8a651e" stroke-width=".9"/>' +
          '<circle cx="0" cy="-14" r="11" fill="#f0d9a8" stroke="#8a651e" stroke-width="1"/>' +
          '<path d="M-20 -14 Q-12 -2 -12 -14 M20 -14 Q12 -2 12 -14" fill="none" stroke="#8a651e" stroke-width="1.6"/>' +
          '<path d="M-16 28 A16 16 0 0 0 16 28 A13 13 0 0 1 -16 28 Z" fill="#3a5b96"/>';
      case 3: // 여황제
        return '<circle cx="0" cy="-6" r="24" fill="rgba(217,184,113,.2)" stroke="#c79a3b" stroke-width="1.6"/>' +
          '<line x1="0" y1="18" x2="0" y2="42" stroke="#c79a3b" stroke-width="2"/>' +
          '<line x1="-11" y1="30" x2="11" y2="30" stroke="#c79a3b" stroke-width="2"/>' +
          '<path d="M-24 -30 L-12 -40 L0 -32 L12 -40 L24 -30" fill="none" stroke="#c79a3b" stroke-width="1.6"/>' +
          '<circle cx="-12" cy="-42" r="2.2" fill="#f0c45a"/><circle cx="0" cy="-35" r="2.5" fill="#f0c45a"/><circle cx="12" cy="-42" r="2.2" fill="#f0c45a"/>' +
          '<path d="M-36 38 Q0 24 36 38" fill="none" stroke="#4b7340" stroke-width="2.5"/>';
      case 4: // 황제
        return '<rect x="-26" y="-12" width="52" height="52" rx="4" fill="#9e3b33" stroke="#63221d" stroke-width="1.2"/>' +
          '<path d="M-26 -12 L-26 -32 L-10 -22 L0 -38 L10 -22 L26 -32 L26 -12 Z" fill="#d9a841" stroke="#6e4f16" stroke-width="1"/>' +
          '<circle cx="0" cy="12" r="10" fill="#f0c45a" stroke="#6e4f16" stroke-width="1"/>' +
          '<line x1="0" y1="-2" x2="0" y2="2" stroke="#6e4f16" stroke-width="1.5"/>';
      case 5: // 교황
        return '<path d="M-16 -24 L16 -24 L12 -44 L-12 -44 Z" fill="#d9a841" stroke="#6e4f16" stroke-width="1"/>' +
          '<line x1="-14" y1="-34" x2="14" y2="-34" stroke="#9e3b33" stroke-width="2"/>' +
          '<line x1="-22" y1="34" x2="22" y2="-4" stroke="#8a651e" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="22" y1="34" x2="-22" y2="-4" stroke="#c79a3b" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="-22" cy="34" r="7" fill="none" stroke="#8a651e" stroke-width="2.2"/>' +
          '<circle cx="22" cy="34" r="7" fill="none" stroke="#c79a3b" stroke-width="2.2"/>';
      case 6: // 연인
        return '<circle cx="0" cy="-32" r="15" fill="#f0c45a"/>' +
          '<path d="M-36 -22 Q-16 -36 0 -22 Q16 -36 36 -22" fill="none" stroke="#c79a3b" stroke-width="2"/>' +
          '<circle cx="-18" cy="14" r="16" fill="rgba(184,80,40,.28)" stroke="#b85028" stroke-width="1.6"/>' +
          '<circle cx="18" cy="14" r="16" fill="rgba(36,106,130,.28)" stroke="#246a82" stroke-width="1.6"/>' +
          '<path d="M0 4 Q6 -4 11 2 Q16 8 0 22 Q-16 8 -11 2 Q-6 -4 0 4 Z" fill="#9e3b33" opacity=".85"/>';
      case 7: // 전차
        return '<rect x="-28" y="-14" width="56" height="42" rx="6" fill="#2c3a66" stroke="#c79a3b" stroke-width="1.6"/>' +
          '<circle cx="-32" cy="24" r="11" fill="none" stroke="#c79a3b" stroke-width="2.2"/>' +
          '<circle cx="32" cy="24" r="11" fill="none" stroke="#c79a3b" stroke-width="2.2"/>' +
          '<polygon points="0,-40 6,-22 24,-22 10,-12 15,6 0,-4 -15,6 -10,-12 -24,-22 -6,-22" fill="#f0c45a" opacity=".85"/>';
      case 8: // 힘
        return '<path d="M-16 -38 C-16 -45 -4 -45 0 -38 C4 -31 16 -31 16 -38 C16 -45 4 -45 0 -38 C-4 -31 -16 -31 -16 -38 Z" fill="none" stroke="#c79a3b" stroke-width="2"/>' +
          '<circle cx="0" cy="8" r="26" fill="#d48c3b" opacity=".3" stroke="#b85028" stroke-width="1.5"/>' +
          '<circle cx="0" cy="8" r="16" fill="#e6a953" stroke="#8c4322" stroke-width="1.2"/>' +
          '<path d="M-28 24 Q0 44 28 24" fill="none" stroke="#4b7340" stroke-width="2.4"/>';
      case 9: // 은둔자
        return '<path d="M-46 44 L-8 -6 L16 24 L32 8 L46 44 Z" fill="#3c455c"/>' +
          '<line x1="-18" y1="-20" x2="-18" y2="38" stroke="#6e4f16" stroke-width="2.5" stroke-linecap="round"/>' +
          '<circle cx="14" cy="-16" r="16" fill="rgba(240,196,90,.28)"/>' +
          '<polygon points="14,-28 22,-16 14,-4 6,-16" fill="#f0c45a" stroke="#8a651e" stroke-width="1"/>';
      case 10: // 운명의 수레바퀴
        return '<circle cx="0" cy="0" r="34" fill="rgba(217,184,113,.18)" stroke="#c79a3b" stroke-width="2.4"/>' +
          '<circle cx="0" cy="0" r="22" fill="none" stroke="#8a651e" stroke-width="1.2"/>' +
          '<line x1="-34" y1="0" x2="34" y2="0" stroke="#c79a3b" stroke-width="1.6"/>' +
          '<line x1="0" y1="-34" x2="0" y2="34" stroke="#c79a3b" stroke-width="1.6"/>' +
          '<line x1="-24" y1="-24" x2="24" y2="24" stroke="#c79a3b" stroke-width="1.3"/>' +
          '<line x1="-24" y1="24" x2="24" y2="-24" stroke="#c79a3b" stroke-width="1.3"/>' +
          '<circle cx="0" cy="0" r="7" fill="#f0c45a" stroke="#6e4f16" stroke-width="1.2"/>';
      case 11: // 정의
        return '<line x1="0" y1="-44" x2="0" y2="40" stroke="#3c4f70" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="-34" y1="-12" x2="34" y2="-12" stroke="#c79a3b" stroke-width="2.4"/>' +
          '<path d="M-34 -12 L-42 12 L-26 12 Z M34 -12 L26 12 L42 12 Z" fill="none" stroke="#8a651e" stroke-width="1.2"/>' +
          '<path d="M-43 12 Q-34 22 -25 12 Z M25 12 Q34 22 43 12 Z" fill="#d9a841" stroke="#6e4f16" stroke-width="1"/>';
      case 12: // 매달린 사람
        return '<line x1="-34" y1="-34" x2="34" y2="-34" stroke="#6e4f16" stroke-width="3.5" stroke-linecap="round"/>' +
          '<line x1="0" y1="-34" x2="0" y2="18" stroke="#c79a3b" stroke-width="1.8"/>' +
          '<circle cx="0" cy="24" r="16" fill="rgba(240,196,90,.35)" stroke="#c79a3b" stroke-width="1.2" stroke-dasharray="3 2"/>' +
          '<circle cx="0" cy="24" r="8" fill="#2c3a66"/>';
      case 13: // 죽음
        return '<path d="M-42 36 L-42 8 L-24 8 L-24 36 M24 36 L24 8 L42 8 L42 36" fill="#3c455c"/>' +
          '<circle cx="0" cy="14" r="16" fill="#f0c45a"/>' +
          '<circle cx="0" cy="-22" r="15" fill="#1e1933" stroke="#c79a3b" stroke-width="1.2"/>' +
          '<circle cx="0" cy="-22" r="6" fill="#fffdf7"/>';
      case 14: // 절제
        return suitPip('cup', -24, -18, 1.0, 25) +
          suitPip('cup', 24, 18, 1.0, -15) +
          '<path d="M-16 -10 Q0 0 16 10" fill="none" stroke="#4ba3b8" stroke-width="3.5" stroke-linecap="round"/>' +
          '<polygon points="0,-38 10,-22 -10,-22" fill="#e08b3c" opacity=".85"/>';
      case 15: // 악마
        return '<polygon points="0,34 11,-4 -20,18 20,18 -11,-4" fill="none" stroke="#9e3b33" stroke-width="2"/>' +
          '<path d="M-26 -24 Q-16 -44 -6 -22 M26 -24 Q16 -44 6 -22" fill="none" stroke="#2a2135" stroke-width="3.2" stroke-linecap="round"/>' +
          '<circle cx="-14" cy="36" r="5" fill="none" stroke="#6e4f16" stroke-width="1.8"/>' +
          '<circle cx="14" cy="36" r="5" fill="none" stroke="#6e4f16" stroke-width="1.8"/>';
      case 16: // 탑
        return '<rect x="-18" y="-16" width="36" height="58" fill="#4a4e69" stroke="#2a2135" stroke-width="1.2"/>' +
          '<path d="M-20 -18 L-12 -32 L0 -22 L12 -32 L20 -18 Z" fill="#d9a841"/>' +
          '<polyline points="28,-44 4,-20 16,-16 -14,12" fill="none" stroke="#f0c45a" stroke-width="3.2" stroke-linejoin="round"/>';
      case 17: // 별
        return '<polygon points="0,-36 6,-12 30,-6 6,0 0,24 -6,0 -30,-6 -6,-12" fill="#f0c45a" stroke="#8a651e" stroke-width=".9"/>' +
          '<circle cx="-28" cy="-28" r="2.5" fill="#d9a841"/><circle cx="28" cy="-28" r="2.5" fill="#d9a841"/>' +
          '<circle cx="-34" cy="6" r="2" fill="#d9a841"/><circle cx="34" cy="6" r="2" fill="#d9a841"/>' +
          '<path d="M-38 34 Q-18 26 0 34 Q18 42 38 34" fill="none" stroke="#246a82" stroke-width="2.5"/>';
      case 18: // 달
        return '<circle cx="0" cy="-16" r="22" fill="#f0d9a8" stroke="#8a651e" stroke-width="1.2"/>' +
          '<path d="M4 -35 A19 19 0 0 0 4 3 A14 19 0 0 1 4 -35 Z" fill="#3c4f70" opacity=".45"/>' +
          '<rect x="-40" y="6" width="12" height="34" fill="#4a4e69"/><rect x="28" y="6" width="12" height="34" fill="#4a4e69"/>' +
          '<path d="M0 40 Q-10 26 0 14 Q8 22 0 40" fill="#246a82" opacity=".7"/>';
      case 19: // 태양
        var r = '';
        for (var k = 0; k < 12; k++) {
          var ag = k * 30 * Math.PI / 180;
          r += '<line x1="' + (Math.cos(ag)*20).toFixed(1) + '" y1="' + (-10 + Math.sin(ag)*20).toFixed(1) +
               '" x2="' + (Math.cos(ag)*38).toFixed(1) + '" y2="' + (-10 + Math.sin(ag)*38).toFixed(1) +
               '" stroke="#e08b3c" stroke-width="2.2" stroke-linecap="round"/>';
        }
        return r + '<circle cx="0" cy="-10" r="18" fill="#f0c45a" stroke="#b85028" stroke-width="1.4"/>' +
          '<path d="M-26 36 Q0 18 26 36" fill="none" stroke="#4b7340" stroke-width="2.5"/>';
      case 20: // 심판
        return '<polygon points="-6,-40 6,-40 16,4 -16,4" fill="#d9a841" stroke="#6e4f16" stroke-width="1.2"/>' +
          '<path d="M-30 16 Q0 32 30 16 M-22 26 Q0 38 22 26" fill="none" stroke="#9e3b33" stroke-width="2"/>' +
          '<path d="M-40 -14 Q-20 -34 -10 -14 M40 -14 Q20 -34 10 -14" fill="none" stroke="#c79a3b" stroke-width="2"/>';
      default: // 21 세계
        return '<ellipse cx="0" cy="0" rx="28" ry="40" fill="none" stroke="#4b7340" stroke-width="4" stroke-dasharray="6 3"/>' +
          '<ellipse cx="0" cy="0" rx="28" ry="40" fill="none" stroke="#c79a3b" stroke-width="1.2"/>' +
          '<polygon points="0,-20 5,-5 20,0 5,5 0,20 -5,5 -20,0 -5,-5" fill="#f0c45a" stroke="#8a651e" stroke-width="1"/>' +
          '<circle cx="-34" cy="-34" r="4" fill="#b85028"/><circle cx="34" cy="-34" r="4" fill="#246a82"/>' +
          '<circle cx="-34" cy="34" r="4" fill="#3c4f70"/><circle cx="34" cy="34" r="4" fill="#3a6b43"/>';
    }
  }

  function frontSVG(card, reversed) {
    var id = uid();
    var accent = card.major ? '#8a651e' : (SUIT_THEME[card.glyph] ? SUIT_THEME[card.glyph].main : '#8a651e');
    var aura = card.major ? 'rgba(217,184,113,.26)' : (SUIT_THEME[card.glyph] ? SUIT_THEME[card.glyph].bg : 'rgba(217,184,113,.2)');
    var art = '';
    if (card.major) {
      var mIdx = parseInt(card.id.slice(1), 10) || 0;
      art = majorArt(mIdx);
    } else {
      var suit = card.glyph;
      if (card.id.indexOf('C') >= 0) {
        var cIdx = parseInt(card.id.split('C')[1], 10) || 0;
        art = minorArt(suit, 0, cIdx);
      } else {
        var num = parseInt(card.mark, 10) || 1;
        art = minorArt(suit, num, -1);
      }
    }
    var rotAttr = reversed ? ' rotate(180)' : '';
    var topLabel = card.major ? card.mark : (card.mark + ' · ' + (SUIT_THEME[card.glyph] ? SUIT_THEME[card.glyph].label : ''));

    return '<svg viewBox="0 0 180 290" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="pf_' + id + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#fdf9ee"/><stop offset="55%" stop-color="#f5ead1"/><stop offset="100%" stop-color="#ead9b5"/>' +
        '</linearGradient>' +
        '<radialGradient id="au_' + id + '" cx="50%" cy="48%" r="48%">' +
          '<stop offset="0%" stop-color="' + aura + '"/><stop offset="100%" stop-color="transparent"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<rect width="180" height="290" rx="10" fill="url(#pf_' + id + ')"/>' +
      '<rect width="180" height="290" rx="10" fill="url(#au_' + id + ')"/>' +
      // 외곽 이중 금테 + 아르누보 아치
      '<rect x="7" y="7" width="166" height="276" rx="7" fill="none" stroke="#b89242" stroke-width="1.4"/>' +
      '<rect x="12" y="12" width="156" height="266" rx="4" fill="none" stroke="#b89242" stroke-width=".6" opacity=".7"/>' +
      '<path d="M22 224 L22 92 A68 68 0 0 1 158 92 L158 224 Z" fill="rgba(255,253,247,.42)" stroke="#b89242" stroke-width=".9" opacity=".85"/>' +
      // 네 모서리 다이아몬드 장식
      '<polygon points="16,16 20,20 16,24 12,20" fill="#b89242"/>' +
      '<polygon points="164,16 168,20 164,24 160,20" fill="#b89242"/>' +
      '<polygon points="16,266 20,270 16,274 12,270" fill="#b89242"/>' +
      '<polygon points="164,266 168,270 164,274 160,270" fill="#b89242"/>' +
      // 상단 번호 카르투슈
      '<rect x="34" y="18" width="112" height="19" rx="9.5" fill="#22193d" stroke="#c79a3b" stroke-width=".9"/>' +
      '<text x="90" y="31" text-anchor="middle" font-family="Hahmlet,serif" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="#f0d9a8">' + topLabel + '</text>' +
      // 중앙 일러스트 (역방향 시 180도 회전)
      '<g transform="translate(90,136)' + rotAttr + '">' + art + '</g>' +
      // 하단 장식 배너 — 이름은 화면 텍스트에서 한 번만 쓰고, 카드 안에는 숫자만 둔다
      '<rect x="20" y="232" width="140" height="36" rx="6" fill="#22193d" stroke="#c79a3b" stroke-width="1"/>' +
      '<text x="90" y="255" text-anchor="middle" font-family="Hahmlet,serif" font-size="13" font-weight="600" letter-spacing="2" fill="#f0d9a8">' + (reversed ? '· ' : '') + card.mark + (reversed ? ' ·' : '') + '</text>' +
      '<line x1="20" y1="227" x2="160" y2="227" stroke="' + accent + '" stroke-width=".8" opacity=".4"/>' +
    '</svg>';
  }

  var MAJOR_SLUG = ['fool', 'magician', 'high-priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot', 'strength', 'hermit', 'wheel-of-fortune', 'justice', 'hanged-cat', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun', 'judgement', 'world'];
  var SUIT_FILE = { wand: 'wands', cup: 'cups', sword: 'swords', pent: 'pentacles' };
  var COURT_SLUG = ['page', 'knight', 'queen', 'king'];

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* 카드 한 장의 일러스트 파일 경로 — saju-tarot/cards/{id}.webp */
  function imagePath(card) {
    if (!card) return null;
    if (card.major) {
      var i = parseInt(String(card.id).slice(1), 10) || 0;
      if (i < 0 || i > 21) return null;
      return 'cards/major-' + pad2(i) + '-' + MAJOR_SLUG[i] + '.webp';
    }
    var s = SUIT_FILE[card.glyph];
    if (!s) return null;
    if (String(card.id).indexOf('C') >= 0) {
      var ci = parseInt(String(card.id).split('C')[1], 10) || 0;
      if (ci < 0 || ci > 3) return null;
      return 'cards/' + s + '-' + COURT_SLUG[ci] + '.webp';
    }
    var n = parseInt(card.mark, 10) || 1;
    if (n < 1 || n > 10) return null;
    return 'cards/' + s + '-' + pad2(n) + '.webp';
  }

  /* 카드 앞면 — 고양이 일러스트가 있으면 이미지, 없으면 기존 SVG로 넘어간다 */
  function frontHTML(card, reversed) {
    var p = imagePath(card);
    if (!p) return frontSVG(card, reversed);
    return '<img class="tart-img' + (reversed ? ' is-rev' : '') + '" src="' + p + '" alt="' +
      (card.name ? card.name + ' 타로 카드' : '타로 카드') + '" loading="lazy" decoding="async">';
  }

  var api = { backSVG: backSVG, frontSVG: frontSVG, frontHTML: frontHTML, imagePath: imagePath };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.TarotArt = api;
})(typeof window !== 'undefined' ? window : globalThis);
