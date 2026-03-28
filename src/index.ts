/**
 * pramana-protocol — Core constants and types for the PRAMANA/1.0 cognition protocol
 * https://zenodo.org/records/19273330
 *
 * Author: Capt. Anil Kumar Sharma, PowerPbox IT Solutions Pvt Ltd
 * License: Apache-2.0
 */

// ── Authenticity Levels ────────────────────────────────────────────────────────

export const PRAMANA_LEVEL = {
  /** No strand available. Mandatory human check. Never act on this output. */
  UNVERIFIED: 0,
  /** One strand only. System must explain which strand and why it answered. */
  SINGLE_SOURCE: 1,
  /** Two strands confirmed. Missing strand must be named explicitly. */
  PARTIAL_AUTHENTIC: 2,
  /** All three strands confirmed. Reliable. */
  AUTHENTIC: 3,
  /** Full strand coverage + SLM Purva-paksha inference applied. */
  AUTHENTICATED_INFERRED: 4,
} as const;

export type PramanaLevel = typeof PRAMANA_LEVEL[keyof typeof PRAMANA_LEVEL];

export const PRAMANA_LABEL: Record<PramanaLevel, string> = {
  0: 'PRAMANA-0 — UNVERIFIED',
  1: 'PRAMANA-1 — SINGLE SOURCE',
  2: 'PRAMANA-2 — PARTIAL AUTHENTIC',
  3: 'PRAMANA-3 — AUTHENTIC',
  4: 'PRAMANA-3+ — AUTHENTICATED + INFERRED',
};

export const PRAMANA_ACTION: Record<PramanaLevel, string> = {
  0: 'MANDATORY HUMAN CHECK — do not act on this output',
  1: 'Verify independently before relying on this output',
  2: 'Proceed with caution — check missing strand before acting',
  3: 'Reliable — proceed',
  4: 'Highest available confidence — proceed',
};

// ── Strand Types ───────────────────────────────────────────────────────────────

export const STRAND = {
  CAPABILITY: 'capability',   // AnkrCodex — what services exist and what they can do
  KNOWLEDGE:  'knowledge',    // Knowledge Codex — domain rules (SHASTRA/YUKTI/VIVEKA)
  PROOF:      'proof',        // CCA — implementation matches declaration
} as const;

export type StrandType = typeof STRAND[keyof typeof STRAND];

// ── Signal Types ───────────────────────────────────────────────────────────────

export const SIGNAL = {
  STATE:  'state',   // What the service knows and can do
  TRUST:  'trust',   // What is authorised
  SENSE:  'sense',   // What is happening now
  PHALA:  'phala',   // Delivery outcome — returned to source RULE (the novel signal)
} as const;

export type SignalType = typeof SIGNAL[keyof typeof SIGNAL];

// ── PHALA Payload Schema ───────────────────────────────────────────────────────

export interface PhalaPayload {
  signal_type: 'phala';
  rule_id: string;                          // The rule that generated the answer
  applied_by: string;                       // Service that applied the rule
  query_context: string;                    // Brief description of the query
  outcome: 'success' | 'failure' | 'partial';
  strands_available: StrandType[];          // Which strands were present
  strand_missing: StrandType[];             // Which strands were absent
  authenticity_level: PramanaLevel;
  rca_triggered: boolean;
  slm_available?: boolean;                  // Was SLM plugged in at time of delivery?
  timestamp: string;                        // ISO 8601
}

// ── RCA Failure Types ──────────────────────────────────────────────────────────

export const RCA_FAILURE = {
  ROUTING:     'routing',      // Wrong service received the query
  APPLICATION: 'application',  // Right service, rule applied incorrectly
  RULE:        'rule',         // Rule itself is wrong or outdated
  UNKNOWN:     'unknown',      // Cannot classify — escalate to human
} as const;

export type RcaFailureType = typeof RCA_FAILURE[keyof typeof RCA_FAILURE];

// ── Strand Availability → PRAMANA Level ───────────────────────────────────────

export function getPramanaLevel(
  strandsAvailable: StrandType[],
  slmAvailable = false
): PramanaLevel {
  const count = strandsAvailable.length;
  if (count === 0) return PRAMANA_LEVEL.UNVERIFIED;
  if (count === 1) return PRAMANA_LEVEL.SINGLE_SOURCE;
  if (count === 2) return PRAMANA_LEVEL.PARTIAL_AUTHENTIC;
  if (count >= 3 && slmAvailable) return PRAMANA_LEVEL.AUTHENTICATED_INFERRED;
  return PRAMANA_LEVEL.AUTHENTIC;
}

// ── Authenticity Marker (for output display) ───────────────────────────────────

export interface AuthenticityMarker {
  level: PramanaLevel;
  label: string;
  action: string;
  strands_present: StrandType[];
  strands_missing: StrandType[];
  explanation?: string;  // Required when level < AUTHENTIC
}

export function buildMarker(
  strandsAvailable: StrandType[],
  slmAvailable = false,
  explanation?: string
): AuthenticityMarker {
  const level = getPramanaLevel(strandsAvailable, slmAvailable);
  const allStrands = Object.values(STRAND) as StrandType[];
  const missing = allStrands.filter(s => !strandsAvailable.includes(s));

  return {
    level,
    label: PRAMANA_LABEL[level],
    action: PRAMANA_ACTION[level],
    strands_present: strandsAvailable,
    strands_missing: missing,
    ...(level < PRAMANA_LEVEL.AUTHENTIC && explanation ? { explanation } : {}),
  };
}
