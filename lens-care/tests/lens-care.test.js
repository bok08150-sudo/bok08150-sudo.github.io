/**
 * lens-care 단위 테스트 (Node + jsdom)
 *
 * 실행 예:
 *   NODE_PATH=/workspace/tools/jsd/node_modules node lens-care/tests/lens-care.test.js
 *
 * ?s= 쿼리로 증상을 고르는 keyFromUrl()·render()가 프로토타입 상속 키
 * (constructor, toString, __proto__ 등)를 증상 키로 오인하지 않는지 검증한다.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const assert = require("assert");

let jsdom;
try {
  jsdom = require("jsdom");
} catch (e) {
  console.error("jsdom을 찾을 수 없습니다. NODE_PATH로 jsdom이 설치된 node_modules를 지정하세요.");
  process.exit(2);
}
const { JSDOM, VirtualConsole } = jsdom;

const htmlPath = path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const BASE_URL = "https://bok08150-sudo.github.io/lens-care/";

function open(query) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", function (e) { errors.push(String((e && e.message) || e)); });
  const dom = new JSDOM(html, {
    url: BASE_URL + query,
    runScripts: "dangerously",
    virtualConsole: vc
  });
  return { dom: dom, doc: dom.window.document, errors: errors };
}

function selectedTab(doc) {
  return Array.prototype.slice.call(doc.querySelectorAll(".dx-sym"))
    .filter(function (t) { return t.getAttribute("aria-selected") === "true"; })
    .map(function (t) { return t.dataset.sym; });
}

function resultInfo(doc) {
  const res = doc.querySelector("#dxResult");
  const pickFor = doc.querySelector(".dx-pick-for");
  return {
    length: res.innerHTML.length,
    label: pickFor ? pickFor.textContent.trim() : null,
    buyLinks: res.querySelectorAll("a.dx-buy").length,
    calcLinks: res.querySelectorAll("a.dx-calc-link").length
  };
}

let passed = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log("PASS " + name);
  } catch (err) {
    failures.push({ name: name, err: err });
    console.log("FAIL " + name + " — " + err.message);
  }
}

/* ---------- 정상 동작 회귀 ---------- */
test("쿼리 없음: 기본 증상 '김이 서림' 결과가 렌더된다", function () {
  const p = open("");
  const info = resultInfo(p.doc);
  assert.strictEqual(info.length > 0, true);
  assert.strictEqual(info.label, "김이 서림");
  assert.strictEqual(info.buyLinks, 1);
  assert.deepStrictEqual(selectedTab(p.doc), ["fog"]);
  assert.deepStrictEqual(p.errors, []);
  p.dom.window.close();
});

test("?s=fog: 해당 증상 결과가 렌더된다", function () {
  const p = open("?s=fog");
  assert.strictEqual(resultInfo(p.doc).label, "김이 서림");
  assert.deepStrictEqual(selectedTab(p.doc), ["fog"]);
  assert.deepStrictEqual(p.errors, []);
  p.dom.window.close();
});

test("?s=blur: 6번째 증상 결과가 렌더된다", function () {
  const p = open("?s=blur");
  assert.strictEqual(resultInfo(p.doc).label, "잘 안 보임·침침함");
  assert.deepStrictEqual(selectedTab(p.doc), ["blur"]);
  assert.deepStrictEqual(p.errors, []);
  p.dom.window.close();
});

/* ---------- 신고된 버그: ?s=constructor ---------- */
test("?s=constructor: 오류 없이 기본 화면('김이 서림')이 나온다", function () {
  const p = open("?s=constructor");
  const info = resultInfo(p.doc);
  assert.deepStrictEqual(p.errors, []);
  assert.strictEqual(info.length > 0, true, "결과 영역이 비면 안 됨");
  assert.strictEqual(info.label, "김이 서림");
  assert.strictEqual(info.buyLinks, 1);
  assert.deepStrictEqual(selectedTab(p.doc), ["fog"]);
  p.dom.window.close();
});

test("?s=constructor 결과는 ?s= 가 없을 때의 기본 결과와 같다", function () {
  const a = open("?s=constructor");
  const b = open("");
  assert.strictEqual(a.doc.querySelector("#dxResult").innerHTML, b.doc.querySelector("#dxResult").innerHTML);
  a.dom.window.close();
  b.dom.window.close();
});

/* ---------- 프로토타입 키·비정상 값 전수 ---------- */
["toString", "__proto__", "hasOwnProperty", "valueOf", "isPrototypeOf", "unknown", "CONSTRUCTOR"].forEach(function (key) {
  test("?s=" + key + ": 프로토타입 키/미등록 값은 기본 증상으로 대체된다", function () {
    const p = open("?s=" + key);
    const info = resultInfo(p.doc);
    assert.deepStrictEqual(p.errors, []);
    assert.strictEqual(info.length > 0, true);
    assert.strictEqual(info.label, "김이 서림");
    assert.deepStrictEqual(selectedTab(p.doc), ["fog"]);
    p.dom.window.close();
  });
});

/* ---------- 탭 클릭 상호작용 ---------- */
test("탭 클릭(slip) 시 결과와 URL(?s=slip)가 바뀐다", function () {
  const p = open("?s=constructor");
  const tab = p.doc.querySelector('.dx-sym[data-sym="slip"]');
  tab.dispatchEvent(new p.dom.window.MouseEvent("click", { bubbles: true }));
  assert.strictEqual(resultInfo(p.doc).label, "자꾸 흘러내림");
  assert.strictEqual(p.dom.window.location.search, "?s=slip");
  assert.deepStrictEqual(p.errors, []);
  p.dom.window.close();
});

console.log("\n" + passed + " passed, " + failures.length + " failed");
if (failures.length) process.exit(1);
