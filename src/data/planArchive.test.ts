import test from 'node:test';
import assert from 'node:assert/strict';
import { KICKOFF_DECISIONS, REPO_DOCS, REVIEW_FINDINGS, buildDecisionSummaryMarkdown } from './planArchive';

test('kickoff decisions and repo catalog are populated', () => {
  assert.equal(KICKOFF_DECISIONS.length, 5);
  assert.equal(REVIEW_FINDINGS.length, 5);
  assert.equal(REPO_DOCS.length, 13);
});

test('buildDecisionSummaryMarkdown marks selected options accurately', () => {
  const md = buildDecisionSummaryMarkdown({ genre: 'D', realism: 'B' });
  assert.match(md, /- \[x\] D\. 위 세 가지 혼합/);
  assert.match(md, /- \[ \] A\. 현실 정치·경제·사회 풍자/);
  assert.match(md, /- \[x\] B\. 특징을 참고하되 가상 캐릭터로 재창작/);
});
