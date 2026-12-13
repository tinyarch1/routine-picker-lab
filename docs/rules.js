// 화면(index.html)과 검사(tests/check.js)가 같이 쓰는 처리 코드. 규칙은 여기 한 곳에만 둡니다.
const DAYS = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
const PARTS = ["상체", "하체", "어깨", "등", "전신"];
const GUIDE = "요일과 부위를 먼저 고르세요";

// 요일 · 부위 · 데이터를 받아 결과를 돌려준다.
//  { status: 'need', message }  요일이나 부위가 비었을 때 (AC-02)
//  { status: 'ok', items }      루틴 3개 (AC-01)
//  { status: 'none', message }  아직 데이터가 없는 칸 (준비 중)
function pick(day, part, data) {
  if (!day || !part) return { status: 'need', message: GUIDE };
  const items = data[day + '|' + part];
  if (!items) return { status: 'none', message: '준비 중입니다 (' + day + ' · ' + part + ')' };
  return { status: 'ok', items: items.slice(0, 3) };
}
const Rules = { DAYS, PARTS, GUIDE, pick };
if (typeof module !== 'undefined') module.exports = Rules;
