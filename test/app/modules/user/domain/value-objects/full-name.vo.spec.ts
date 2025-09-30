import { FullName } from '../../../../../../src/app/modules/user/domain/value-objects/full-name.vo';

describe('FullName Value Object', () => {
  it('should be defined', () => {
    expect(FullName).toBeDefined();
  });

  it('should create a FullName instance with a valid name', () => {
    const fullName = new FullName('John Doe');
    expect(fullName).toBeInstanceOf(FullName);
    expect(fullName.value).toBe('John Doe');
  });

  it('should trim whitespace from the name', () => {
    const fullName = new FullName('  Jane Doe  ');
    expect(fullName.value).toBe('Jane Doe');
  });

  it('should throw an error for an empty name', () => {
    expect(() => new FullName('   ')).toThrow('Invalid full name');
  });

  it('should throw and error when it has numeric characters', () => {
    expect(() => new FullName('John Doe2')).toThrow('Invalid full name');
  });
});