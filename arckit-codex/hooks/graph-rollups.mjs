#!/usr/bin/env node
/**
 * ArcKit Graph Rollups — Shared health, coverage, and compliance computations
 *
 * Used by:
 * - graph-inject.mjs (formatNavigator, formatGraphReport, formatHealth)
 * - sync-guides.mjs  (manifest.projectHealth + per-node health flags for the
 *                     dashboard Document Map and Project Health panel)
 *
 * Pure data — no Markdown formatting. Callers shape the output.
 */

import {
  DOC_TYPES,
  HIGH_SEVERITY_TYPES,
  HIGH_SEVERITY_BY_REGIME,
  REGIMES,
} from '../config/doc-types.mjs';

// ── Constants ──────────────────────────────────────────────────────────────

/**
 * HIGH-severity doc types for "compliance readiness" scoring.
 *
 * Re-exported from the SSoT (config/doc-types.mjs) — do NOT hard-code a copy
 * here. A previously hard-coded list silently excluded every overlay regime
 * (EU / FR / AT / MY / UAE), so their HIGH-severity artifacts (PDPA, NCII,
 * AIGE, RGPD, EBIOS, PDPL, …) were never counted toward compliance readiness
 * on the /arckit:pages dashboard. Scoring is regime-scoped via
 * computeRegimeReadiness() below so projects are not penalised for
 * jurisdictions they do not target.
 */
export { HIGH_SEVERITY_TYPES };

/**
 * Essential doc types per tier — used by navigator to compute coverage and
 * recommend the next command. Tiers represent rough dependency order.
 */
export const ESSENTIAL_TYPES = [
  { type: 'REQ',  tier: 1, command: '$arckit-requirements',  label: 'Requirements' },
  { type: 'STKE', tier: 1, command: '$arckit-stakeholders',  label: 'Stakeholder Analysis' },
  { type: 'RISK', tier: 1, command: '$arckit-risk',          label: 'Risk Register' },
  { type: 'SOBC', tier: 2, command: '$arckit-sobc',          label: 'Strategic Outline Business Case' },
  { type: 'ADR',  tier: 3, command: '$arckit-adr',           label: 'Architecture Decision Record' },
  { type: 'HLDR', tier: 3, command: '$arckit-hld-review',    label: 'High-Level Design Review' },
  { type: 'TRAC', tier: 4, command: '$arckit-traceability',  label: 'Traceability Matrix' },
  { type: 'CONF', tier: 4, command: '$arckit-conformance',   label: 'Conformance Assessment' },
];

export const CONTEXTUAL_TYPES = [
  { type: 'DPIA', command: '$arckit-dpia',       trigger: 'processing personal data' },
  { type: 'SECD', command: '$arckit-secure',     trigger: 'security-sensitive system' },
  { type: 'TCOP', command: '$arckit-tcop',       trigger: 'UK Gov Service Standard' },
  { type: 'DATA', command: '$arckit-data-model', trigger: 'DR-* requirements present' },
];

/** Days since lastModified before a node is flagged stale. */
export const STALE_THRESHOLD_DAYS = 90;

// ── Helpers ────────────────────────────────────────────────────────────────

function safeParseDate(s) {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function daysBetween(date, baseline) {
  return Math.floor((baseline.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
}

function shortIdOf(fullId) {
  return fullId.replace(/-v[\d.]+$/, '');
}

function fullIdFromPath(path) {
  return path.split('/').pop().replace(/\.md$/, '');
}

// ── Per-node health ────────────────────────────────────────────────────────

/**
 * Compute health flags for every node in the graph and attach them as
 * `node.health = { stale, draft, orphan, ageDays }`.
 *
 * Mutates graph.nodes in place. Returns the graph for chaining.
 *
 * `stale` = lastModified (or createdDate) older than STALE_THRESHOLD_DAYS
 * `draft` = status matches /draft/i
 * `orphan` = no incoming or outgoing edges within the project's id-space
 */
export function tagNodeHealth(graph, baseline = new Date()) {
  if (!graph || !graph.nodes) return graph;

  // Build per-project full-id sets so orphan detection is project-scoped.
  const projectIds = {};
  for (const [fullId, node] of Object.entries(graph.nodes)) {
    if (!projectIds[node.project]) projectIds[node.project] = new Set();
    projectIds[node.project].add(fullId);
  }

  // Build connected sets per project from edges.
  const connectedByProject = {};
  for (const projectName of Object.keys(projectIds)) {
    connectedByProject[projectName] = new Set();
  }
  for (const e of graph.edges || []) {
    const fromNode = graph.nodes[e.from];
    if (!fromNode) continue;
    const proj = fromNode.project;
    const set = connectedByProject[proj];
    if (!set) continue;
    set.add(e.from);
    // Edge `to` is short-id; connect any matching full-id in the same project.
    for (const fullId of projectIds[proj]) {
      if (fullId === e.to || shortIdOf(fullId) === e.to) {
        set.add(fullId);
      }
    }
  }

  for (const [fullId, node] of Object.entries(graph.nodes)) {
    const dateStr = node.lastModified || node.createdDate;
    const d = safeParseDate(dateStr);
    const ageDays = d ? daysBetween(d, baseline) : null;
    const stale = ageDays != null && ageDays >= STALE_THRESHOLD_DAYS;
    const draft = /draft/i.test(node.status || '');
    const connected = connectedByProject[node.project];
    const orphan = !!connected && !connected.has(fullId);

    node.health = { stale, draft, orphan, ageDays };
  }

  return graph;
}

// ── Compliance readiness (regime-scoped) ─────────────────────────────────────

/**
 * Compute HIGH-severity "compliance readiness" for a set of present doc types,
 * scored per regime. UNIVERSAL types are always scored; a jurisdiction regime
 * is only scored when the project has at least one artifact tagged for it, so a
 * project targeting one jurisdiction is not penalised for missing another's
 * artifacts.
 *
 * Single source of truth shared by graph-rollups (manifest / dashboard via
 * sync-guides) and graph-inject (graph-report pre-processor). Both previously
 * carried separate copies of this logic, which drifted — graph-rollups kept a
 * hard-coded 12-type list that ignored every overlay regime.
 *
 * @param {Set<string>|Iterable<string>} presentTypes  doc-type codes present
 * @returns {{readiness: object, engagedRegimes: string[],
 *            headlinePct: number, headlinePresent: number, headlineTotal: number}}
 */
export function computeRegimeReadiness(presentTypes) {
  const present = presentTypes instanceof Set ? presentTypes : new Set(presentTypes);

  const engagedRegimes = new Set();
  for (const t of present) {
    const r = DOC_TYPES[t]?.regime;
    if (r) engagedRegimes.add(r);
  }

  const readiness = {};
  // UNIVERSAL is always scored — these types apply regardless of jurisdiction.
  for (const bucket of ['UNIVERSAL', ...REGIMES]) {
    if (bucket !== 'UNIVERSAL' && !engagedRegimes.has(bucket)) continue;
    const types = HIGH_SEVERITY_BY_REGIME[bucket] || [];
    if (types.length === 0) continue;
    const presentHigh = types.filter(t => present.has(t));
    const missingHigh = types.filter(t => !present.has(t));
    const pct = Math.round((presentHigh.length / types.length) * 100);
    readiness[bucket] = {
      present: presentHigh,
      missing: missingHigh,
      pct,
      total: types.length,
    };
  }

  // Headline: UNIVERSAL pct (regime-agnostic governance hygiene).
  const universal = readiness.UNIVERSAL;
  return {
    readiness,
    engagedRegimes: [...engagedRegimes],
    headlinePct: universal?.pct ?? 0,
    headlinePresent: universal?.present.length ?? 0,
    headlineTotal: universal?.total ?? 0,
  };
}

// ── Per-project rollup ─────────────────────────────────────────────────────

/**
 * Compute a per-project rollup with coverage, compliance, density, and
 * recommended next commands. Mirrors the formulas used in graph-inject.mjs
 * formatNavigator + formatGraphReport but returns structured data.
 *
 * @param {string} projectName  e.g. '001-foo'
 * @param {object} graph        from scanAllArtifacts (must include nodes, edges)
 * @param {Date}   baseline     reference "now" for stale calculations
 * @returns {object}            project rollup
 */
export function computeProjectRollup(projectName, graph, baseline = new Date()) {
  const projectNodes = Object.values(graph.nodes).filter(n => n.project === projectName);
  const projectFullIds = new Set(projectNodes.map(n => fullIdFromPath(n.path)));

  // Edges originating in this project
  const projectEdges = (graph.edges || []).filter(e => projectFullIds.has(e.from));
  const density = projectNodes.length === 0
    ? 0
    : projectEdges.length / projectNodes.length;

  // Type set
  const presentTypes = new Set(projectNodes.map(n => n.type).filter(Boolean));

  // Essential coverage (Tier 1–4 doc types)
  const essentialPresent = ESSENTIAL_TYPES.filter(e => presentTypes.has(e.type));
  const essentialMissing = ESSENTIAL_TYPES.filter(e => !presentTypes.has(e.type));
  const essentialPct = ESSENTIAL_TYPES.length === 0
    ? 0
    : Math.round((essentialPresent.length / ESSENTIAL_TYPES.length) * 100);

  // Contextual artifact suggestions (only flag those NOT present)
  const contextualMissing = CONTEXTUAL_TYPES.filter(c => !presentTypes.has(c.type));

  // Compliance readiness (HIGH-severity types, scored per-regime — see
  // computeRegimeReadiness). Headline figures use the UNIVERSAL bucket so a
  // project is not penalised for jurisdictions it does not target; per-regime
  // detail (incl. overlay regimes like MY / EU / FR / AT / UAE) is in `byRegime`.
  const regimeReadiness = computeRegimeReadiness(presentTypes);
  const presentHigh = regimeReadiness.readiness.UNIVERSAL?.present ?? [];
  const missingHigh = regimeReadiness.readiness.UNIVERSAL?.missing ?? [];
  const compliancePct = regimeReadiness.headlinePct;

  // Coverage by category — counts vs total possible types per category
  const presentByCategory = {};
  for (const t of presentTypes) {
    const info = DOC_TYPES[t];
    if (!info) continue;
    if (!presentByCategory[info.category]) presentByCategory[info.category] = 0;
    presentByCategory[info.category]++;
  }

  // Health rollup (count nodes already tagged via tagNodeHealth)
  const tagged = projectNodes.every(n => n.health !== undefined);
  const staleCount = tagged ? projectNodes.filter(n => n.health.stale).length : 0;
  const draftCount = tagged ? projectNodes.filter(n => n.health.draft).length : 0;
  const orphanCount = tagged ? projectNodes.filter(n => n.health.orphan).length : 0;

  // Global principles presence
  const hasGlobalPrin = Object.values(graph.nodes).some(
    n => n.project === '000-global' && n.type === 'PRIN'
  );

  // Recommended next commands — missing essentials in tier order, capped at 3
  const recommendations = essentialMissing
    .slice()
    .sort((a, b) => a.tier - b.tier)
    .slice(0, 3)
    .map(e => ({
      command: e.command,
      label: e.label,
      type: e.type,
      tier: e.tier,
      reason: `Tier ${e.tier} essential missing`,
    }));

  return {
    project: projectName,
    projectId: projectName.match(/^(\d{3})/)?.[1] || '',
    artifactCount: projectNodes.length,
    edgeCount: projectEdges.length,
    density: Number(density.toFixed(2)),
    coverage: {
      essentialPresent: essentialPresent.map(e => e.type),
      essentialMissing: essentialMissing.map(e => ({
        type: e.type,
        command: e.command,
        label: e.label,
        tier: e.tier,
      })),
      essentialPct,
      presentTypes: [...presentTypes].sort(),
      presentByCategory,
    },
    compliance: {
      presentHigh,
      missingHigh,
      pct: compliancePct,
      total: regimeReadiness.headlineTotal,
      byRegime: regimeReadiness.readiness,
      engagedRegimes: regimeReadiness.engagedRegimes,
    },
    health: { stale: staleCount, draft: draftCount, orphan: orphanCount },
    contextualSuggestions: contextualMissing.map(c => ({
      command: c.command,
      type: c.type,
      trigger: c.trigger,
    })),
    hasGlobalPrin,
    recommendations,
  };
}

/**
 * Compute rollups for every working project in the graph (excludes 000-global).
 *
 * @param {object} graph     from scanAllArtifacts
 * @param {Date}   baseline  reference "now"
 * @returns {object[]}       array of per-project rollups, sorted by project name
 */
export function computeAllProjectRollups(graph, baseline = new Date()) {
  if (!graph || !graph.projects) return [];
  const working = graph.projects.filter(p => p !== '000-global').sort();
  return working.map(p => computeProjectRollup(p, graph, baseline));
}
