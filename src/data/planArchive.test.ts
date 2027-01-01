import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CORE_CHARACTERS,
  DEFAULT_DECISIONS,
  KICKOFF_DECISIONS,
  MVP_LOCATIONS,
  PILOT_CUTS,
  REPO_DOCS,
  ROADMAP_STEPS,
  buildDecisionSummaryMarkdown,
} from './planArchive';

test('v0.7 deliverables are completely populated', () => {
  assert.equal(KICKOFF_DECISIONS.length, 5);
  assert.equal(Object.keys(DEFAULT_DECISIONS).length, 5);
  assert.equal(DEFAULT_DECISIONS.style, 'B');
  assert.equal(MVP_LOCATIONS.length, 3);
  assert.equal(CORE_CHARACTERS.length, 9);
  const coreFive = CORE_CHARACTERS.filter((c) => c.group === '핵심 5인');
  assert.equal(coreFive.length, 5);
  assert.equal(coreFive.every((c) => Boolean(c.image && c.image.includes('_3d_'))), true);
  const familyFour = CORE_CHARACTERS.filter((c) => c.group === '소시민 가족');
  assert.equal(familyFour.length, 4);
  assert.equal(familyFour.filter((c) => Boolean(c.video)).length, 2);
  const son = familyFour.find((c) => c.id === 'TIGER-010');
  assert.equal(Boolean(son?.image && son.image.includes('_3d_')), true);
  assert.equal(PILOT_CUTS.length, 6);
  assert.equal(ROADMAP_STEPS.length, 6);
  assert.equal(REPO_DOCS.length, 27);
});

test('buildDecisionSummaryMarkdown marks selected options accurately', () => {
  const md = buildDecisionSummaryMarkdown({ genre: 'D', realism: 'B' });
  assert.match(md, /# TIGER WORLD 착수 결정 기록 \(v0\.7\)/);
  assert.match(md, /- \[x\] D\. 위 세 가지 혼합/);
  assert.match(md, /- \[ \] A\. 현실 정치·경제·사회 풍자/);
  assert.match(md, /- \[x\] B\. 특징을 참고하되 가상 캐릭터로 재창작/);
});
