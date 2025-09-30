import { Email } from '../value-objects/email.vo';
import { FullName } from '../value-objects/full-name.vo';
import { Password } from '../value-objects/password.vo';

interface UserProps {
  email: Email;
  password: Password;
  fullName: FullName;
}

export class User {
  public readonly email: Email;
  public password: Password;
  public fullName: FullName;

  constructor({ email, password, fullName }: UserProps) {
    this.email = email;
    this.password = password;
    this.fullName = fullName;
  }

  public changePassword(newPassword: Password): void {
    this.password = newPassword;
  }
}
