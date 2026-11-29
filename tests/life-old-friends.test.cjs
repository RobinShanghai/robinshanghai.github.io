const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../life/story-engine');
const L = require('../life/later-life');
const S = require('../life/saves');

function finishYouth(id) {
  const s = E.createCharacter(id, 41);
  s.narrativeVersion = 1;
  while (s.phase !== 'end') {
    const choices = E.getScene(s).choices;
    const allowed = o => !o.require || o.require(s);
    const friend = choices.findIndex(o => o.bond === 1 && allowed(o));
    E.choose(s, friend < 0 ? choices.findIndex(allowed) : friend);
    E.next(s);
  }
  return s;
}

test('all sixteen actual youth bonds open distinct visits and four different later opportunities', () => {
  const invitations = new Set();
  for (const c of E.characters) {
    const s = finishYouth(c.id);
    s.later = [];
    const legacy = L.scene(s);
    assert.ok(!legacy.options.some(o => o.id === 'visit'));
    s.flags.friendVisits = '1';
    assert.ok(s.relations[1].closeness >= 75);
    const opening = L.scene(s);
    invitations.add(opening.options.find(o => o.id === 'visit').label);
    assert.ok(opening.options.length >= 4 && opening.options.length <= 6);
    const meeting = L.scene(s, ['visit']);
    assert.equal(meeting.options.length, 4);
    const lastActions = new Set();
    for (const reply of meeting.options) {
      const ending = L.scene(s, ['visit', reply.id]);
      lastActions.add(ending.options.at(-1).id);
      for (const choice of ending.options) {
        s.later = ['visit', reply.id, choice.id];
        assert.ok(L.valid(s));
        const records = L.records(s);
        assert.equal(records[1].result, reply.result);
        assert.equal(records[2].result, choice.result);
        assert.doesNotMatch(JSON.stringify(records), /undefined|NaN/);
      }
    }
    assert.equal(lastActions.size, 4);
    s.later = ['visit', 'decline', 'witness'];
    assert.equal(L.valid(s), false);
    s.relations[1].closeness = 70;
    assert.deepEqual(L.scene(s, []), legacy);
  }
  assert.equal(invitations.size, 16);
});

test('loading the invitation again preserves the original biography and the same friend request', () => {
  const s = finishYouth('chen01');
  s.flags.friendVisits = '1';
  s.later = ['visit'];
  const map = new Map();
  const vault = S.create({getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}, x=>E.validateCharacter(x)&&L.valid(x));
  vault.start(s);
  vault.checkpoint('沈宁的试衣间', 'manual');
  const slot = vault.view().slots[0].id;
  const request = L.scene(s);
  s.later.push('attend','witness');
  vault.save(s);
  const fork = vault.load(slot);
  assert.deepEqual(L.scene(fork), request);
  fork.later.push('decline','mend');
  vault.save(fork);
  assert.deepEqual(vault.view().branches.map(b=>b.state.later), [s.later, fork.later]);
  assert.notEqual(L.records(s).at(-1).result, L.records(fork).at(-1).result);
});

test('private exchanges require the new chapter and leave different keepsakes for each correspondent', () => {
  const endings = new Set();
  for (const id of ['chen01','ethan73','ruth73','robin05']) {
    const s=finishYouth(id);
    s.flags.friendVisits='1';
    s.later=['visit','byPost','original'];
    assert.equal(L.valid(s),false);
    s.flags.distanceVersion='1';
    assert.ok(L.valid(s));
    endings.add(L.records(s).at(-1).result);
    const restored=JSON.parse(JSON.stringify(s));
    assert.deepEqual(L.records(restored),L.records(s));
    s.later=['visit','attend','original'];
    assert.equal(L.valid(s),false);
  }
  assert.equal(endings.size,4);
});
