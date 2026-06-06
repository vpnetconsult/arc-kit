#!/usr/bin/env node
/**
 * Regression tests for regime-scoped compliance readiness in
 * arckit-claude/hooks/graph-rollups.mjs.
 *
 * Guards against the drift bug where graph-rollups carried a hard-coded
 * 12-type HIGH-severity list (TCOP, SECD, ... JSP936) that silently excluded
 * every community overlay regime (EU / FR / AT / MY / UAE). The compliance
 * scorecard on the /arckit:pages dashboard therefore never counted overlay
 * HIGH-severity artifacts (e.g. Malaysia's PDPA / NCII / AIGE).
 *
 * The list must now derive from the single source of truth
 * (config/doc-types.mjs) and be scored per regime.
 *
 * Run with:  node tests/plugin/test_graph_rollups_regime.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  computeRegimeReadiness,
  HIGH_SEVERITY_TYPES,
} from '../../arckit-claude/hooks/graph-rollups.mjs';

test('HIGH_SEVERITY_TYPES is SSoT-backed, not the stale hard-coded 12', () => {
  // The Malaysia overlay HIGH-severity types must be present — they were the
  // ones missing from the old hard-coded list.
  for (const code of ['PDPA', 'NCII', 'AIGE']) {
    assert.ok(
      HIGH_SEVERITY_TYPES.includes(code),
      `${code} (Malaysia HIGH-severity) must appear in HIGH_SEVERITY_TYPES`,
    );
  }
  // Sanity: the universal/UK types are still there too.
  for (const code of ['RISK', 'DPIA', 'TCOP']) {
    assert.ok(HIGH_SEVERITY_TYPES.includes(code), `${code} must still be present`);
  }
  // The old list was exactly 12 — the SSoT-backed list is materially larger.
  assert.ok(
    HIGH_SEVERITY_TYPES.length > 12,
    `expected more than the stale 12 types, got ${HIGH_SEVERITY_TYPES.length}`,
  );
});

test('a Malaysia project scores PDPA/NCII/AIGE under the MY regime', () => {
  const present = new Set(['REQ', 'RISK', 'MYCLAS', 'PDPA', 'NCII']);
  const { readiness, engagedRegimes } = computeRegimeReadiness(present);

  assert.ok(engagedRegimes.includes('MY'), 'MY must be an engaged regime');
  assert.ok(readiness.MY, 'a MY readiness bucket must exist');

  // PDPA and NCII are present HIGH-severity MY types; AIGE is a missing one.
  assert.ok(readiness.MY.present.includes('PDPA'), 'PDPA counted as present HIGH');
  assert.ok(readiness.MY.present.includes('NCII'), 'NCII counted as present HIGH');
  assert.ok(readiness.MY.missing.includes('AIGE'), 'AIGE counted as missing HIGH');

  // UNIVERSAL is always scored (RISK present).
  assert.ok(readiness.UNIVERSAL, 'UNIVERSAL bucket always present');
  assert.ok(readiness.UNIVERSAL.present.includes('RISK'), 'RISK counted under UNIVERSAL');
});

test('projects are not penalised for regimes they do not engage', () => {
  // A pure UK-engaged project must NOT have a MY or UAE bucket.
  const present = new Set(['REQ', 'RISK', 'TCOP', 'DPIA']);
  const { readiness, engagedRegimes } = computeRegimeReadiness(present);

  assert.ok(engagedRegimes.includes('UK'), 'UK must be engaged (TCOP/DPIA)');
  assert.equal(readiness.MY, undefined, 'no MY bucket for a non-MY project');
  assert.equal(readiness.UAE, undefined, 'no UAE bucket for a non-UAE project');
});

test('headline figures track the UNIVERSAL bucket', () => {
  const present = new Set(['RISK', 'PDPA']);
  const { headlinePct, headlineTotal, readiness } = computeRegimeReadiness(present);

  assert.equal(headlineTotal, readiness.UNIVERSAL.total, 'headline total = UNIVERSAL total');
  assert.equal(headlinePct, readiness.UNIVERSAL.pct, 'headline pct = UNIVERSAL pct');
});

test('accepts an array as well as a Set', () => {
  const { engagedRegimes } = computeRegimeReadiness(['PDPA', 'RISK']);
  assert.ok(engagedRegimes.includes('MY'), 'array input is normalised to a Set');
});
