export class Password {
  private readonly hashed: string;

  constructor(plain: string, isHashed = false) {
    if (isHashed) {
      this.hashed = plain;
    } else {
      this.hashed = this.hash(plain);
    }
  }

  public get value(): string {
    return this.hashed;
  }

  private hash(plain: string): string {
    // Simulate hashing for demonstration purposes
    // In a real application, use a proper hashing library like bcrypt
    const hash = require('crypto').createHash('sha256');
    hash.update(plain);
    return hash.digest('hex');
  }
}
