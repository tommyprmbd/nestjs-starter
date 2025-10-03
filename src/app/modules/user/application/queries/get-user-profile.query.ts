import { User } from '../../domain/entities/user.entity';
import { UserRepositoryPort } from '../ports/user-repository.port';
import { GetUserProfile } from './get-user-profile';

export class GetUserProfileQuery {
  constructor(public readonly repository: UserRepositoryPort) {}

  async execute(query: GetUserProfile): Promise<User> {
    const user = await this.repository.findById(query.userId);
    if (!user) {
        throw new Error('User not found');
    }
    return user;
  }
}
