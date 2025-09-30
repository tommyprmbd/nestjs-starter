export class BaseEntity {
  protected domainEvents: Array<unknown> = [];

  protected addDomainEvent(event: unknown): void {
    this.domainEvents.push(event);
  }
}
