export class FullName {
    constructor(public readonly value: string) {
        const trimmed = value.trim();
        if (!this.validateName(trimmed)) {
            throw new Error('Invalid full name');
        }
        this.value = trimmed;
    }

    private validateName(name: string): boolean {
        if (!name) {
            return false;
        }
        return !/\d/.test(name);
    }
}