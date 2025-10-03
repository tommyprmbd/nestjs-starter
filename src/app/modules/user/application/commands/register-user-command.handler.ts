import { UserRepositoryPort } from '../ports/user-repository.port';
import { RegisterUserCommand } from './register-user.command';
import { User } from '../../domain/entities/user.entity';
import { Email } from '../../domain/value-objects/email.vo';
import { Password } from '../../domain/value-objects/password.vo';
import { FullName } from '../../domain/value-objects/full-name.vo';
import { ICommandHandler } from 'src/domain/commands/command.handler';

export class RegisterUserCommandHandler implements ICommandHandler {
  constructor(private readonly repository: UserRepositoryPort) {}

  async execute(command: RegisterUserCommand): Promise<void> {
    const email = new Email(command.email);
    const password = new Password(command.password);
    const fullName = new FullName(command.fullName);

    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const user = new User({
      email,
      password,
      fullName,
    });

    await this.repository.save(user);
  }
}
