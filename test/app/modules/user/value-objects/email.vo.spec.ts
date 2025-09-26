import { Email } from '../../../../../src/app/modules/user/value-objects/email.vo';

describe('Email Value Object', () => {
    it('should be defined', () => {
        expect(Email).toBeDefined();
    });
    
    it('should create an Email instance with a valid email', () => {
        const email = new Email('example@example.com');
        expect(email).toBeInstanceOf(Email);
        expect(email.value).toBe('example@example.com');
    });

    it('should throw an error for an invalid email', () => {
        const invalidEmail = [
            'plainaddress',
            '@missingusername.com',
            'username@.com',
            'username@com',
            'username@domain..com'
        ];
        invalidEmail.forEach(email => {
            expect(() => new Email(email)).toThrow('Invalid email format');
        });
    });
});