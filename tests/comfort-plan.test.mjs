import test from 'node:test';
import assert from 'node:assert/strict';
import { buildComfortPlan } from '../src/lib/comfort-plan.js';

test('cooling plan preserves bounded concern and local preview destination', () => {
  const plan = buildComfortPlan({ concern:'warm', area:'room', timing:'recurring' });
  assert.equal(plan.status,'request_preview');
  assert.match(plan.summary,/One room · Keeps happening/);
  assert.match(plan.href,/service=cooling/);
  assert.match(plan.href,/intent=repair/);
  assert.match(plan.href,/area=room&timing=recurring/);
});
test('replacement plan is assessment-first, not equipment selection', () => {
  const plan=buildComfortPlan({ concern:'replace', area:'whole', timing:'planning' });
  assert.match(plan.next,/professional sizing/);
  assert.match(plan.href,/intent=estimate/);
});
test('hazard blocks request preview for every scenario', () => {
  for (const concern of ['warm','cold','uneven','replace']) {
    const plan=buildComfortPlan({ concern, hazard:true });
    assert.equal(plan.status,'urgent_handoff');
    assert.equal(plan.href,null);
    assert.match(plan.next,/emergency service or utility/);
  }
});
test('unexpected parameters never enter output or create a URL', () => {
  const plan=buildComfortPlan({ concern:'__proto__',area:'<script>',timing:'private data' });
  assert.equal(plan.status,'request_preview');
  assert.doesNotMatch(plan.summary,/<script>|private data|__proto__/);
  assert.match(plan.href,/^\/contact\//);
});
