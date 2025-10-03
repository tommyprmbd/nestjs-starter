import { GetUserProfile } from '../../../../../../src/app/modules/user/application/queries/get-user-profile';
import { UserRepositoryPort } from '../../../../../../src/app/modules/user/application/ports/user-repository.port';
import { GetUserProfileQuery } from '../../../../../../src/app/modules/user/application/queries/get-user-profile.query';
import { User } from '../../../../../../src/app/modules/user/domain/entities/user.entity';
import { Email } from '../../../../../../src/app/modules/user/domain/value-objects/email.vo';
import { Password } from '../../../../../../src/app/modules/user/domain/value-objects/password.vo';
import { FullName } from '../../../../../../src/app/modules/user/domain/value-objects/full-name.vo';

describe('GetUserProfileQuery', () => {
  let handler: GetUserProfileQuery;
  let mockUserRepository: jest.Mocked<UserRepositoryPort>;

  beforeEach(() => {
    mockUserRepository = {
      save: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    };

    handler = new GetUserProfileQuery(mockUserRepository);
  });

  it('should be defined', () => {
    expect(GetUserProfileQuery).toBeDefined();
  });

  it('should have method execute', () => {
    expect(typeof handler.execute).toBe('function');
  });

  describe('execute', () => {
    it('should call userRepository.findById with the correct id', async () => {
      const userId = '123';
      const query = new GetUserProfile(userId);
      const mockUser = new User({
        email: new Email('find@example.com'),
        password: new Password('password123'),
        fullName: new FullName('Find User'),
      });
      mockUserRepository.findById.mockResolvedValue(mockUser);

      await handler.execute(query);

      expect(mockUserRepository.findById).toHaveBeenCalledWith(query.userId);
    });

    it('should throw an error when user is not found', async () => {
      const userId = 'non-existent-id';
      const query = new GetUserProfile(userId);
      mockUserRepository.findById.mockResolvedValue(null);

      await expect(handler.execute(query)).rejects.toThrow('User not found');
    });

    it('should return user data when user is found', async () => {
      const userId = '123';
      const query = new GetUserProfile(userId);
      const mockUser = new User({
        email: new Email('test@example.com'),
        password: new Password('password123'),
        fullName: new FullName('Test User'),
      });
      mockUserRepository.findById.mockResolvedValue(mockUser);

      await expect(handler.execute(query)).resolves.toEqual(mockUser);
    });

    it('should propagate repository errors', async () => {
      const userId = '123';
      const query = new GetUserProfile(userId);
      const repositoryError = new Error('database unavailable');
      mockUserRepository.findById.mockRejectedValue(repositoryError);

      await expect(handler.execute(query)).rejects.toThrow(repositoryError);
    });
  });
});
