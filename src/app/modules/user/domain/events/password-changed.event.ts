import { Email } from "../value-objects/email.vo";

export class PasswordChangedEvent {
  static readonly eventName = 'PasswordChangedEvent' as const;

  constructor(public readonly email: Email) {}
}
