import { BaseEntity } from '../../../../../domain/entities/base.entity';
import { Email } from '../value-objects/email.vo';
import { FullName } from '../value-objects/full-name.vo';
import { Password } from '../value-objects/password.vo';
import { UserRegisteredEvent } from '../events/user-registered.event';

interface UserProps {
  email: Email;
  password: Password;
  fullName: FullName;
}

export class User extends BaseEntity {
  public readonly email: Email;
  public password: Password;
  public fullName: FullName;

  constructor({ email, password, fullName }: UserProps) {
    super();
    this.email = email;
    this.password = password;
    this.fullName = fullName;

    this.addDomainEvent(new UserRegisteredEvent(this.email, this.fullName));
  }

  public changePassword(newPassword: Password): void {
    this.password = newPassword;
  }
}
