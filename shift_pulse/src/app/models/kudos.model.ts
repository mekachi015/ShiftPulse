import { Entity } from './entity';
import { AssistCategory, DeskRole } from './enums';
import { User } from './user.model';

/** What the form collects. */
export interface KudosDraft {
  recipient: string;
  recipientRole: DeskRole;
  category: AssistCategory;
  rating: number;
  message: string;
}

export interface KudosProps extends KudosDraft {
  id: number;
  sender: string;
  senderRole: DeskRole;
  postedAt: string;
}

export class Kudos extends Entity {
  readonly sender: string;
  readonly senderRole: DeskRole;
  readonly recipient: string;
  readonly recipientRole: DeskRole;
  readonly category: AssistCategory;
  readonly rating: number;
  readonly message: string;

  constructor(props: KudosProps) {
    super(props.id, props.postedAt);
    this.sender = props.sender;
    this.senderRole = props.senderRole;
    this.recipient = props.recipient;
    this.recipientRole = props.recipientRole;
    this.category = props.category;
    this.rating = props.rating;
    this.message = props.message;
  }

  /** Factory: a brand-new kudos sent by `sender`. */
  static give(draft: KudosDraft, sender: User, id: number): Kudos {
    return new Kudos({
      ...draft,
      id,
      sender: sender.displayName,
      senderRole: sender.deskRole,
      postedAt: 'Just now',
    });
  }

  involves(role: DeskRole): boolean {
    return this.recipientRole === role || this.senderRole === role;
  }
}
