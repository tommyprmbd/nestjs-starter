import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';
import { ChangePasswordEvent } from '../../../../../../src/app/modules/user/domain/events/change-password.event';

describe('ChangePasswordEvent', () => {
  it('should be defined', () => {
    expect(ChangePasswordEvent).toBeDefined();
  });

  it('should have constant called "eventName" with value "ChangePasswordEvent"', () => {
    expect(ChangePasswordEvent.eventName).toBe('ChangePasswordEvent');
  });

  it('should have constructor that accepts a payload', () => {
    const payload = {
      email: new Email('test@example.com'),
    };
    const event = new ChangePasswordEvent(payload.email);
    expect(event).toBeInstanceOf(ChangePasswordEvent);
    expect(event.email).toBe(payload.email);
    expect(event.email.value).toBe('test@example.com');
  });
});
