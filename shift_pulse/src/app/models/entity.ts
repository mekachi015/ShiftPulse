export abstract class Entity {
  protected constructor(
    readonly id: number,
    readonly postedAt: string,
  ) {}
}
