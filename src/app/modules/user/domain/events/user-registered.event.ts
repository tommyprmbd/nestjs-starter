import { Email } from "../value-objects/email.vo";
import { FullName } from "../value-objects/full-name.vo";

export class UserRegisteredEvent {
  static readonly eventName = 'UserRegisteredEvent' as const;

  constructor(
    public readonly email: Email,
    public readonly fullName: FullName,
  ) {}
}
