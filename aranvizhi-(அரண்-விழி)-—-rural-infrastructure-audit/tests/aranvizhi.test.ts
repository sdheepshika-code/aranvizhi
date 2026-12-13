import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';

const htmlPath = path.resolve(process.cwd(), 'index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

const startMarker = '// === PURE_CORE_START ===';
const endMarker = '// === PURE_CORE_END ===';
const startIdx = htmlContent.indexOf(startMarker);
const endIdx = htmlContent.indexOf(endMarker);

assert.ok(startIdx !== -1 && endIdx !== -1 && endIdx > startIdx, 'PURE_CORE markers must exist in index.html');

const pureCoreSource = htmlContent.slice(startIdx, endIdx);
const sandbox: Record<string, any> = {};
vm.createContext(sandbox);
vm.runInContext(pureCoreSource, sandbox);

test('sha256 in index.html matches Node crypto SHA-256 for ASCII and Tamil UTF-8', () => {
  const inputs = ['hello-aranvizhi', 'TN-MDU-MEL-01', 'அரண் விழி தமிழ்நாடு'];
  for (const input of inputs) {
    const expected = crypto.createHash('sha256').update(input, 'utf8').digest('hex');
    const actual = sandbox.sha256(input);
    assert.equal(actual, expected);
  }
});

test('computePriorityScore & rankSettlements prioritize Not Available Drinking Water OHT over Verified Functional', () => {
  const sample = [
    { id: 'S-1', block: 'B1', panchayat: 'P1', settlement: 'Alpha', households: 300, infraType: 'Solar Streetlights', state: 'Verified Functional', confidence: 95, photoHash: 'h1' },
    { id: 'S-2', block: 'B1', panchayat: 'P2', settlement: 'Beta', households: 400, infraType: 'Drinking Water OHT', state: 'Not Available', confidence: 92, photoHash: 'h2' },
    { id: 'S-3', block: 'B1', panchayat: 'P3', settlement: 'Gamma', households: 400, infraType: 'Health Sub-Centre', state: 'Disputed Evidence', confidence: 45, photoHash: 'ph_dup' },
  ];

  const ranked = sandbox.rankSettlements(sample, sandbox.DEFAULT_RULES);
  assert.equal(ranked[0].id, 'S-2');
  assert.equal(ranked[0].rank, 1);
  assert.ok(ranked[0].score > ranked[1].score);
  assert.equal(ranked[2].id, 'S-3');
  assert.equal(ranked[2].score, 0);
});

test('detectPhotoAnomaly catches duplicate photo hashes and clears unique ones', () => {
  const existing = [
    { id: 'TN-1', block: 'Melur Block (Madurai)', settlement: 'Keelavalavu Main', photoHash: 'ph_dup_oht_991' },
  ];
  const dup = sandbox.detectPhotoAnomaly('ph_dup_oht_991', existing, 'TN-NEW');
  assert.equal(dup.isAnomaly, true);
  assert.ok(dup.reason.includes('Keelavalavu Main'));

  const ok = sandbox.detectPhotoAnomaly('ph_unique_777', existing, 'TN-NEW');
  assert.equal(ok.isAnomaly, false);
});

test('createLedgerBlock & verifyLedgerChain validate intact chain and detect tampering', () => {
  const b0 = sandbox.createLedgerBlock(null, 'GENESIS', 'SYSTEM', 'SYS', 'Init', { timestamp: '2026-12-01T00:00:00Z' });
  const b1 = sandbox.createLedgerBlock(b0, 'SYNC', 'field', 'TN-1', 'Synced', { timestamp: '2026-12-02T00:00:00Z' });
  const ledger = [b0, b1];

  const validCheck = sandbox.verifyLedgerChain(ledger);
  assert.equal(validCheck.valid, true);
  assert.equal(validCheck.checkedCount, 2);

  // Tamper with b0 summary
  ledger[0].summary = 'Tampered Summary';
  const tamperedCheck = sandbox.verifyLedgerChain(ledger);
  assert.equal(tamperedCheck.valid, false);
  assert.equal(tamperedCheck.brokenAt, 0);
});

test('runAttackSimulation catches all 3 tampering vectors', () => {
  const existing = [{ id: 'TN-1', block: 'Melur Block (Madurai)', settlement: 'Keelavalavu Main', photoHash: 'ph_dup_oht_991' }];
  const r1 = sandbox.runAttackSimulation('phantom_households', existing, sandbox.DEFAULT_RULES);
  const r2 = sandbox.runAttackSimulation('recycled_photo', existing, sandbox.DEFAULT_RULES);
  const r3 = sandbox.runAttackSimulation('weight_bypass', existing, Object.assign({}, sandbox.DEFAULT_RULES, { frozen: true }));

  assert.equal(r1.caught, true);
  assert.equal(r2.caught, true);
  assert.equal(r3.caught, true);
  assert.ok(r3.status.includes('FROZEN'));
});

test('index.html embeds 30 settlements across the 3 blocks (10 per block)', () => {
  const melurMatches = htmlContent.match(/id:\s*'TN-MDU-MEL-/g) || [];
  const thiMatches = htmlContent.match(/id:\s*'TN-SVG-THP-/g) || [];
  const oraMatches = htmlContent.match(/id:\s*'TN-TNJ-ORA-/g) || [];
  assert.equal(melurMatches.length, 10);
  assert.equal(thiMatches.length, 10);
  assert.equal(oraMatches.length, 10);
});
