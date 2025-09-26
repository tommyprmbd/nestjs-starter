export class Email {
    public readonly value: string;

    constructor(value: string) {
        const normalized = Email.normalize(value);
        Email.ensureIsValid(normalized);
        this.value = normalized;
    }

    private static readonly emailPattern = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]+$/;

    private static normalize(value: string): string {
        return value.trim();
    }

    private static ensureIsValid(email: string): void {
        if (!Email.isValid(email)) {
            throw new Error('Invalid email format');
        }
    }

    private static isValid(email: string): boolean {
        if (!email) {
            return false;
        }

        if (email.includes('..')) {
            return false;
        }

        return Email.emailPattern.test(email.toLowerCase());
    }
}
