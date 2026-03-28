"use strict";
/**
 * pramana-protocol — Core constants and types for the PRAMANA/1.0 cognition protocol
 * https://zenodo.org/records/19273330
 *
 * Author: Capt. Anil Kumar Sharma, PowerPbox IT Solutions Pvt Ltd
 * License: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RCA_FAILURE = exports.SIGNAL = exports.STRAND = exports.PRAMANA_ACTION = exports.PRAMANA_LABEL = exports.PRAMANA_LEVEL = void 0;
exports.getPramanaLevel = getPramanaLevel;
exports.buildMarker = buildMarker;
// ── Authenticity Levels ────────────────────────────────────────────────────────
exports.PRAMANA_LEVEL = {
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
};
exports.PRAMANA_LABEL = {
    0: 'PRAMANA-0 — UNVERIFIED',
    1: 'PRAMANA-1 — SINGLE SOURCE',
    2: 'PRAMANA-2 — PARTIAL AUTHENTIC',
    3: 'PRAMANA-3 — AUTHENTIC',
    4: 'PRAMANA-3+ — AUTHENTICATED + INFERRED',
};
exports.PRAMANA_ACTION = {
    0: 'MANDATORY HUMAN CHECK — do not act on this output',
    1: 'Verify independently before relying on this output',
    2: 'Proceed with caution — check missing strand before acting',
    3: 'Reliable — proceed',
    4: 'Highest available confidence — proceed',
};
// ── Strand Types ───────────────────────────────────────────────────────────────
exports.STRAND = {
    CAPABILITY: 'capability', // AnkrCodex — what services exist and what they can do
    KNOWLEDGE: 'knowledge', // Knowledge Codex — domain rules (SHASTRA/YUKTI/VIVEKA)
    PROOF: 'proof', // CCA — implementation matches declaration
};
// ── Signal Types ───────────────────────────────────────────────────────────────
exports.SIGNAL = {
    STATE: 'state', // What the service knows and can do
    TRUST: 'trust', // What is authorised
    SENSE: 'sense', // What is happening now
    PHALA: 'phala', // Delivery outcome — returned to source RULE (the novel signal)
};
// ── RCA Failure Types ──────────────────────────────────────────────────────────
exports.RCA_FAILURE = {
    ROUTING: 'routing', // Wrong service received the query
    APPLICATION: 'application', // Right service, rule applied incorrectly
    RULE: 'rule', // Rule itself is wrong or outdated
    UNKNOWN: 'unknown', // Cannot classify — escalate to human
};
// ── Strand Availability → PRAMANA Level ───────────────────────────────────────
function getPramanaLevel(strandsAvailable, slmAvailable = false) {
    const count = strandsAvailable.length;
    if (count === 0)
        return exports.PRAMANA_LEVEL.UNVERIFIED;
    if (count === 1)
        return exports.PRAMANA_LEVEL.SINGLE_SOURCE;
    if (count === 2)
        return exports.PRAMANA_LEVEL.PARTIAL_AUTHENTIC;
    if (count >= 3 && slmAvailable)
        return exports.PRAMANA_LEVEL.AUTHENTICATED_INFERRED;
    return exports.PRAMANA_LEVEL.AUTHENTIC;
}
function buildMarker(strandsAvailable, slmAvailable = false, explanation) {
    const level = getPramanaLevel(strandsAvailable, slmAvailable);
    const allStrands = Object.values(exports.STRAND);
    const missing = allStrands.filter(s => !strandsAvailable.includes(s));
    return {
        level,
        label: exports.PRAMANA_LABEL[level],
        action: exports.PRAMANA_ACTION[level],
        strands_present: strandsAvailable,
        strands_missing: missing,
        ...(level < exports.PRAMANA_LEVEL.AUTHENTIC && explanation ? { explanation } : {}),
    };
}
//# sourceMappingURL=index.js.map