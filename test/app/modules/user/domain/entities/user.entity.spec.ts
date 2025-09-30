import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';
import { FullName } from '../../../../../../src/app/modules/user/domain/value-objects/full-name.vo';
import { Password } from '../../../../../../src/app/modules/user/domain/value-objects/password.vo';
import { User } from '../../../../../../src/app/modules/user/domain/entities/user.entity';

describe('User Entity', () => {
  const buildUser = (overrides: Partial<{ email: Email; password: Password; fullName: FullName }> = {}) => {
    return {
      email: overrides.email ?? new Email('john.doe@example.com'),
      password: overrides.password ?? new Password('StrongP@ssw0rd!'),
      fullName: overrides.fullName ?? new FullName('John Doe'),
    };
  };

  it('should be defined', () => {
    expect(User).toBeDefined();
  });

  it('should create a user with valid properties', () => {
    const props = buildUser();

    const user = new User(props);

    expect(user).toBeInstanceOf(User);
    expect(user.email).toBeInstanceOf(Email);
    expect(user.password).toBeInstanceOf(Password);
    expect(user.fullName).toBeInstanceOf(FullName);
    expect(user.email).toBe(props.email);
    expect(user.password).toBe(props.password);
    expect(user.fullName).toBe(props.fullName);
  });

  it('should use the provided full name value object', () => {
    const fullName = new FullName('  Jane Doe  ');
    const user = new User(buildUser({ fullName }));

    expect(user.fullName.value).toBe('Jane Doe');
  });

  it('should throw an error when full name is invalid', () => {
    const email = new Email('john.doe@example.com');
    const password = new Password('StrongP@ssw0rd!');

    expect(() => new User({ email, password, fullName: new FullName('   ') })).toThrow('Invalid full name');
  });

  it('should able to change the password', async () => {
    const user = new User(buildUser());
    const newPassword = new Password('NewP@ssw0rd123!');

    user.changePassword(newPassword);
    expect(user.password).toBe(newPassword);
    expect(user.password.value).toHaveLength(64); // Assuming bcrypt hash length
    expect(user.password.value).not.toBe('NewP@ssw0rd123!'); // Ensure it's hashed
  });
});
