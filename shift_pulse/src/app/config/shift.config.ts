import { GrievanceStatus } from '../models/enums';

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
