import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';
import { PasswordChangedEvent } from '../../../../../../src/app/modules/user/domain/events/password-changed.event';

describe('PasswordChangedEvent', () => {
  it('should be defined', () => {
    expect(PasswordChangedEvent).toBeDefined();
  });

  it('should have constant called "eventName" with value "PasswordChangedEvent"', () => {
    expect(PasswordChangedEvent.eventName).toBe('PasswordChangedEvent');
  });

  it('should have constructor that accepts a payload', () => {
    const payload = {
      email: new Email('test@example.com'),
    };
    const event = new PasswordChangedEvent(payload.email);
    expect(event).toBeInstanceOf(PasswordChangedEvent);
    expect(event.email).toBe(payload.email);
    expect(event.email.value).toBe('test@example.com');
  });
});
