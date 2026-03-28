/**
 * pramana-protocol — Core constants and types for the PRAMANA/1.0 cognition protocol
 * https://zenodo.org/records/19273330
 *
 * Author: Capt. Anil Kumar Sharma, PowerPbox IT Solutions Pvt Ltd
 * License: Apache-2.0
 */
export declare const PRAMANA_LEVEL: {
    /** No strand available. Mandatory human check. Never act on this output. */
    readonly UNVERIFIED: 0;
    /** One strand only. System must explain which strand and why it answered. */
    readonly SINGLE_SOURCE: 1;
    /** Two strands confirmed. Missing strand must be named explicitly. */
    readonly PARTIAL_AUTHENTIC: 2;
    /** All three strands confirmed. Reliable. */
    readonly AUTHENTIC: 3;
    /** Full strand coverage + SLM Purva-paksha inference applied. */
    readonly AUTHENTICATED_INFERRED: 4;
};
export type PramanaLevel = typeof PRAMANA_LEVEL[keyof typeof PRAMANA_LEVEL];
export declare const PRAMANA_LABEL: Record<PramanaLevel, string>;
export declare const PRAMANA_ACTION: Record<PramanaLevel, string>;
export declare const STRAND: {
    readonly CAPABILITY: "capability";
    readonly KNOWLEDGE: "knowledge";
    readonly PROOF: "proof";
};
export type StrandType = typeof STRAND[keyof typeof STRAND];
export declare const SIGNAL: {
    readonly STATE: "state";
    readonly TRUST: "trust";
    readonly SENSE: "sense";
    readonly PHALA: "phala";
};
export type SignalType = typeof SIGNAL[keyof typeof SIGNAL];
export interface PhalaPayload {
    signal_type: 'phala';
    rule_id: string;
    applied_by: string;
    query_context: string;
    outcome: 'success' | 'failure' | 'partial';
    strands_available: StrandType[];
    strand_missing: StrandType[];
    authenticity_level: PramanaLevel;
    rca_triggered: boolean;
    slm_available?: boolean;
    timestamp: string;
}
export declare const RCA_FAILURE: {
    readonly ROUTING: "routing";
    readonly APPLICATION: "application";
    readonly RULE: "rule";
    readonly UNKNOWN: "unknown";
};
export type RcaFailureType = typeof RCA_FAILURE[keyof typeof RCA_FAILURE];
export declare function getPramanaLevel(strandsAvailable: StrandType[], slmAvailable?: boolean): PramanaLevel;
export interface AuthenticityMarker {
    level: PramanaLevel;
    label: string;
    action: string;
    strands_present: StrandType[];
    strands_missing: StrandType[];
    explanation?: string;
}
export declare function buildMarker(strandsAvailable: StrandType[], slmAvailable?: boolean, explanation?: string): AuthenticityMarker;
//# sourceMappingURL=index.d.ts.map