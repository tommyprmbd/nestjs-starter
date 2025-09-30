export class BaseEntity {
  protected domainEvents: Array<unknown> = [];

  protected addDomainEvent(event: unknown): void {
    this.domainEvents.push(event);
  }

  public pullDomainEvents(): Array<unknown> {
    const events = [...this.domainEvents];
    this.domainEvents = [];
    return events;
  }
}
