import { GetUserProfile } from '../../../../../../src/app/modules/user/application/queries/get-user-profile';

describe('GetUserProfile', () => {
  it('should be defined', () => {
    expect(GetUserProfile).toBeDefined();
  });

  it('should create an instance of GetUserProfile', () => {
    const userId = '12345';
    const query = new GetUserProfile(userId);
    expect(query).toBeInstanceOf(GetUserProfile);
  });
});
