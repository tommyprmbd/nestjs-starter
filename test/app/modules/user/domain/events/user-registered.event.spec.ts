import { FullName } from '../../../../../../src/app/modules/user/domain/value-objects/full-name.vo';
import { UserRegisteredEvent } from '../../../../../../src/app/modules/user/domain/events/user-registered.event';
import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';

describe('UserRegisteredEvent', () => {
  it('should be defined', () => {
    expect(UserRegisteredEvent).toBeDefined();
  });

  it('should have constant called "eventName" with value "UserRegisteredEvent"', () => {
    expect(UserRegisteredEvent.eventName).toBe('UserRegisteredEvent');
  });

  it('should have constructor that accepts a payload', () => {
    const payload = {
      email: new Email('john.doe@example.com'),
      fullName: new FullName('John Doe'),
    };
    const event = new UserRegisteredEvent(payload.email, payload.fullName);

    expect(event).toBeInstanceOf(UserRegisteredEvent);
    expect(event.email).toBe(payload.email);
    expect(event.fullName).toBe(payload.fullName);
    expect(event.email.value).toBe('john.doe@example.com');
    expect(event.fullName.value).toBe('John Doe');
  });
});
