import { Email } from "../value-objects/email.vo";

export class ChangePasswordEvent {
  static readonly eventName = 'ChangePasswordEvent' as const;

  constructor(public readonly email: Email) {}
}
