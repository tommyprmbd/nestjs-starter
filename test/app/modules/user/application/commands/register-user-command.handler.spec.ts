import { RegisterUserCommandHandler } from '../../../../../../src/app/modules/user/application/commands/register-user-command.handler';
import { RegisterUserCommand } from '../../../../../../src/app/modules/user/application/commands/register-user.command';
import { UserRepositoryPort } from '../../../../../../src/app/modules/user/application/ports/user-repository.port';
import { User } from '../../../../../../src/app/modules/user/domain/entities/user.entity';
import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';
import { Password } from '../../../../../../src/app/modules/user/domain/value-objects/password.vo';
import { FullName } from '../../../../../../src/app/modules/user/domain/value-objects/full-name.vo';

describe('RegisterUserCommandHandler', () => {
  let handler: RegisterUserCommandHandler;
  let mockUserRepository: jest.Mocked<UserRepositoryPort>;

  beforeEach(() => {
    mockUserRepository = {
      save: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    };

    handler = new RegisterUserCommandHandler(mockUserRepository);
  });

  it('should be defined', () => {
    expect(handler).toBeDefined();
  });

  describe('execute', () => {
    const validCommand = new RegisterUserCommand(
      'test@example.com',
      'password123',
      'Test User',
    );

    it('should successfully register a new user when email is not taken', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);

      await handler.execute(validCommand);

      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(
        expect.any(Email),
      );
      expect(mockUserRepository.save).toHaveBeenCalledWith(expect.any(User));
    });

    it('should throw an error when trying to register with an existing email', async () => {
      const existingUser = new User({
        email: new Email('test@example.com'),
        password: new Password('existing-password'),
        fullName: new FullName('Existing User'),
      });
      mockUserRepository.findByEmail.mockResolvedValue(existingUser);

      await expect(handler.execute(validCommand)).rejects.toThrow(
        'Email already registered',
      );

      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    it('should throw an error when command is invalid', async () => {
      const invalidCommand = new RegisterUserCommand(
        'invalid-email',
        'pass',
        '',
      );

      await expect(handler.execute(invalidCommand)).rejects.toThrow();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });
  });
});
