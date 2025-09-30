import { User } from "../../domain/entities/user.entity";
import { Email } from "../../domain/value-objects/email.vo";

export interface UserRepositoryPort {
    save(user: User): Promise<void>;
    findByEmail(email: Email): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    findAll(): Promise<User[]>;
}