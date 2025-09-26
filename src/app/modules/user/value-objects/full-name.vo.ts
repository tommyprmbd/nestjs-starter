export class FullName {
  public readonly value: string;

  constructor(value: string) {
    const normalized = FullName.normalize(value);
    FullName.ensureIsValid(normalized);
    this.value = normalized;
  }

  private static normalize(value: string): string {
    return value.trim().replace(/\s+/g, ' ');
  }

  private static ensureIsValid(name: string): void {
    if (!FullName.isValid(name)) {
      throw new Error('Invalid full name');
    }
  }

  private static isValid(name: string): boolean {
    if (!name) {
      return false;
    }

    return !/\d/.test(name);
  }
}
