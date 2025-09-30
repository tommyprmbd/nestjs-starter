import { Password } from '../../../../../../src/app/modules/user/domain/value-objects/password.vo';

describe('Password Value Object', () => {
  const validPassword = 'StrongP@ssw0rd!';

  it('should be defined', () => {
    expect(Password).toBeDefined();
  });

  it('should create a Password instance', () => {
    const password = new Password(validPassword);
    expect(password).toBeInstanceOf(Password);
    expect(password.value).toHaveLength(64); // Assuming bcrypt hash length
    expect(password.value).not.toBe(validPassword); // Ensure it's hashed
  });
});
