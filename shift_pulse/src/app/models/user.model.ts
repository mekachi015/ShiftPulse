import { DeskRole, ViewRole } from './enums';

/** A signed-in person. Subclasses decide what they are allowed to do (polymorphism). */
export abstract class User {
  constructor(
    readonly displayName: string,
    readonly title: string,
    readonly badge: string,
    readonly deskRole: DeskRole,
  ) {}

  abstract get viewRole(): ViewRole;
  abstract get canTriage(): boolean;

  /** Shown on a grievance when the author chooses to be named. */
  get byline(): string {
    return `${this.displayName} (${this.title})`;
  }
}

export class FloorOperator extends User {
  get viewRole(): ViewRole { return ViewRole.Staff; }
  get canTriage(): boolean { return false; }
}

export class ControlRoomManager extends User {
  get viewRole(): ViewRole { return ViewRole.Manager; }
  get canTriage(): boolean { return true; }
}
