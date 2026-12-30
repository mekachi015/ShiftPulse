import { ANONYMOUS_AUTHOR, SHIFT_OPERATOR_COUNT } from '../config/shift.config';
import { Entity } from './entity';
import { GrievanceCategory, GrievanceStatus } from './enums';
import { User } from './user.model';

export interface GrievanceDraft {
  category: GrievanceCategory;
  title: string;
  description: string;
  isAnon: boolean;
}

export interface GrievanceProps extends GrievanceDraft {
  id: number;
  author: string;
  status: GrievanceStatus;
  endorsements: number;
  endorsedByMe: boolean;
  postedAt: string;
  managerResponse: string;
}

/**
 * Immutable aggregate: every "mutating" method returns a new Grievance,
 * which keeps signal-based change detection trivial and predictable.
 */
export class Grievance extends Entity {
  readonly category: GrievanceCategory;
  readonly title: string;
  readonly description: string;
  readonly author: string;
  readonly isAnon: boolean;
  readonly status: GrievanceStatus;
  readonly endorsements: number;
  readonly endorsedByMe: boolean;
  readonly managerResponse: string;

  constructor(props: GrievanceProps) {
    super(props.id, props.postedAt);
    this.category = props.category;
    this.title = props.title;
    this.description = props.description;
    this.author = props.author;
    this.isAnon = props.isAnon;
    this.status = props.status;
    this.endorsements = props.endorsements;
    this.endorsedByMe = props.endorsedByMe;
    this.managerResponse = props.managerResponse;
  }

  /** Factory: a new grievance starts Open with its author's endorsement. */
  static raise(draft: GrievanceDraft, author: User, id: number): Grievance {
    return new Grievance({
      ...draft,
      id,
      author: draft.isAnon ? ANONYMOUS_AUTHOR : author.byline,
      status: GrievanceStatus.Open,
      endorsements: 1,
      endorsedByMe: true,
      postedAt: 'Just now',
      managerResponse: '',
    });
  }

  get hasManagerResponse(): boolean {
    return this.managerResponse.length > 0;
  }

  consensusPercent(totalStaff: number = SHIFT_OPERATOR_COUNT): number {
    return Math.min(100, Math.round((this.endorsements / totalStaff) * 100));
  }

  toggleEndorsement(): Grievance {
    return this.endorsedByMe
      ? this.copy({ endorsedByMe: false, endorsements: this.endorsements - 1 })
      : this.copy({ endorsedByMe: true, endorsements: this.endorsements + 1 });
  }

  changeStatus(status: GrievanceStatus): Grievance {
    return this.copy({ status });
  }

  respond(text: string): Grievance {
    return this.copy({ managerResponse: text.trim() });
  }

  private copy(patch: Partial<GrievanceProps>): Grievance {
    return new Grievance({
      id: this.id,
      postedAt: this.postedAt,
      category: this.category,
      title: this.title,
      description: this.description,
      author: this.author,
      isAnon: this.isAnon,
      status: this.status,
      endorsements: this.endorsements,
      endorsedByMe: this.endorsedByMe,
      managerResponse: this.managerResponse,
      ...patch,
    });
  }
}
