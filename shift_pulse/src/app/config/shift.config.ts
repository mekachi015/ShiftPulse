import { GrievanceStatus } from '../models/enums';

/** Business constants kept out of services and components. */
export const SHIFT_OPERATOR_COUNT = 24;
/** Kudos logged earlier in the 24h window that are not in the visible feed. */
export const BASELINE_KUDOS_COUNT = 11;
export const MANAGER_SLA_LABEL = 'SLA TARGET: 48H RESPONSE';
export const MAX_RATING = 5;
export const ANONYMOUS_AUTHOR = 'Anonymous Operator';

export type StatusFilter = GrievanceStatus | 'ALL';

export const STATUS_OPTIONS: ReadonlyArray<{ value: GrievanceStatus; label: string }> = [
  { value: GrievanceStatus.Open, label: 'Open' },
  { value: GrievanceStatus.UnderReview, label: 'Under review' },
  { value: GrievanceStatus.Actioned, label: 'Actioned' },
  { value: GrievanceStatus.Resolved, label: 'Resolved' },
];

export function chipClass(active: boolean): string {
  return active
    ? 'chip chip--active'
    : 'chip';
}
