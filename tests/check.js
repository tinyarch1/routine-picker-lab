// 검사표(tests/cases.md)를 읽어 docs/rules.js(화면과 같은 처리 코드)로 돌립니다. 하나라도 다르면 실패(종료 코드 1).
// 사용: node tests/check.js [--status 파일경로]
const fs = require('fs');
const path = require('path');
const R = require('../docs/rules.js');
const { ROUTINES } = require('../docs/data.js');
const md = fs.readFileSync(path.join(__dirname, 'cases.md'), 'utf8');
const cases = md.split(/\r?\n/).filter(l => /^\|\s*\d+\s*\|/.test(l)).map(l => {
  const c = l.split('|').slice(1, -1).map(x => x.trim());
  return { no: +c[0], day: c[1] === '-' ? '' : c[1], part: c[2] === '-' ? '' : c[2], expect: c[3] };
});
let pass = 0; const fails = [];
for (const c of cases) {
  const r = R.pick(c.day, c.part, ROUTINES);
  const a = r.status === 'ok' ? r.items.map(i => i.name).join('>') : '안내: ' + r.message;
  if (a === c.expect) pass++; else fails.push(c.no + '번 줄 · 기대 [' + c.expect + '] · 실제 [' + a + ']');
}
console.log('검사 ' + cases.length + '줄 중 통과 ' + pass);
fails.forEach(f => console.log('실패: ' + f));
const ok = fails.length === 0 && cases.length >= 3;
const i = process.argv.indexOf('--status');
if (i > 0 && ok) {
  const kst = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
  fs.writeFileSync(process.argv[i + 1], JSON.stringify({ updated: kst, pass, total: cases.length, sha: (process.env.GITHUB_SHA || 'local').slice(0, 7) }));
}
process.exit(ok ? 0 : 1);
