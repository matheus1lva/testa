import { UserService } from '../user-service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
  });

  describe('createUser', () => {
    it('should create a user with valid data', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(user.email).toBe('test@example.com');
      expect(user.name).toBe('Test User');
      expect(user.age).toBe(25);
      expect(user.isActive).toBe(true);
      expect(user.id).toBeDefined();
    });

    it('should throw error for invalid email', () => {
      expect(() => service.createUser('invalid-email', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should throw error for negative age', () => {
      expect(() => service.createUser('test@example.com', 'Test User', -1)).toThrow('Invalid age');
    });

    it('should throw error for age over 150', () => {
      expect(() => service.createUser('test@example.com', 'Test User', 151)).toThrow('Invalid age');
    });

    it('should allow age of 0', () => {
      const user = service.createUser('test@example.com', 'Test User', 0);
      expect(user.age).toBe(0);
    });

    it('should allow age of 150', () => {
      const user = service.createUser('test@example.com', 'Test User', 150);
      expect(user.age).toBe(150);
    });

    it('should throw error when email already exists', () => {
      service.createUser('test@example.com', 'Test User', 25);
      expect(() => service.createUser('test@example.com', 'Another User', 30)).toThrow('User with this email already exists');
    });

    it('should generate unique IDs for different users', () => {
      const user1 = service.createUser('test1@example.com', 'User 1', 25);
      const user2 = service.createUser('test2@example.com', 'User 2', 30);
      expect(user1.id).not.toBe(user2.id);
    });
  });

  describe('findById', () => {
    it('should find user by id', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const found = service.findById(user.id);
      expect(found).toEqual(user);
    });

    it('should return undefined for non-existent id', () => {
      const found = service.findById('non-existent-id');
      expect(found).toBeUndefined();
    });
  });

  describe('findByEmail', () => {
    it('should find user by email', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const found = service.findByEmail('test@example.com');
      expect(found).toEqual(user);
    });

    it('should return undefined for non-existent email', () => {
      const found = service.findByEmail('nonexistent@example.com');
      expect(found).toBeUndefined();
    });

    it('should find correct user when multiple users exist', () => {
      service.createUser('user1@example.com', 'User 1', 25);
      const user2 = service.createUser('user2@example.com', 'User 2', 30);
      const found = service.findByEmail('user2@example.com');
      expect(found).toEqual(user2);
    });
  });

  describe('updateUser', () => {
    it('should throw error when user not found', () => {
      expect(() => service.updateUser('non-existent-id', { name: 'Updated Name' })).toThrow('User not found');
    });

    it('should update user name', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { name: 'Updated Name' });
      expect(updated.name).toBe('Updated Name');
      expect(updated.email).toBe('test@example.com');
      expect(updated.age).toBe(25);
    });

    it('should update user email with valid format', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { email: 'newemail@example.com' });
      expect(updated.email).toBe('newemail@example.com');
    });

    it('should throw error when updating with invalid email', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(() => service.updateUser(user.id, { email: 'invalid-email' })).toThrow('Invalid email format');
    });

    it('should update user age', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { age: 30 });
      expect(updated.age).toBe(30);
    });

    it('should update user active status', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { isActive: false });
      expect(updated.isActive).toBe(false);
    });

    it('should update multiple fields at once', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { 
        name: 'New Name', 
        age: 35, 
        isActive: false 
      });
      expect(updated.name).toBe('New Name');
      expect(updated.age).toBe(35);
      expect(updated.isActive).toBe(false);
    });

    it('should persist updates in storage', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.updateUser(user.id, { name: 'Updated Name' });
      const found = service.findById(user.id);
      expect(found?.name).toBe('Updated Name');
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user and return true', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const result = service.deleteUser(user.id);
      expect(result).toBe(true);
      expect(service.findById(user.id)).toBeUndefined();
    });

    it('should return false when deleting non-existent user', () => {
      const result = service.deleteUser('non-existent-id');
      expect(result).toBe(false);
    });

    it('should decrease user count after deletion', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(service.getUserCount()).toBe(1);
      service.deleteUser(user.id);
      expect(service.getUserCount()).toBe(0);
    });
  });

  describe('getActiveUsers', () => {
    it('should return all active users', () => {
      const user1 = service.createUser('user1@example.com', 'User 1', 25);
      const user2 = service.createUser('user2@example.com', 'User 2', 30);
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(2);
      expect(activeUsers).toContainEqual(user1);
      expect(activeUsers).toContainEqual(user2);
    });

    it('should return empty array when no users exist', () => {
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(0);
    });

    it('should not include deactivated users', () => {
      const user1 = service.createUser('user1@example.com', 'User 1', 25);
      const user2 = service.createUser('user2@example.com', 'User 2', 30);
      service.deactivateUser(user1.id);
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(1);
      expect(activeUsers[0]).toEqual(expect.objectContaining({ email: 'user2@example.com' }));
    });

    it('should not include manually deactivated users', () => {
      const user = service.createUser('user@example.com', 'User', 25);
      service.updateUser(user.id, { isActive: false });
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(0);
    });
  });

  describe('deactivateUser', () => {
    it('should deactivate existing user', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      const found = service.findById(user.id);
      expect(found?.isActive).toBe(false);
    });

    it('should do nothing when user does not exist', () => {
      expect(() => service.deactivateUser('non-existent-id')).not.toThrow();
    });

    it('should allow deactivating already deactivated user', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      service.deactivateUser(user.id);
      const found = service.findById(user.id);
      expect(found?.isActive).toBe(false);
    });
  });

  describe('getUserCount', () => {
    it('should return 0 for new service', () => {
      expect(service.getUserCount()).toBe(0);
    });

    it('should return correct count after adding users', () => {
      service.createUser('user1@example.com', 'User 1', 25);
      service.createUser('user2@example.com', 'User 2', 30);
      service.createUser('user3@example.com', 'User 3', 35);
      expect(service.getUserCount()).toBe(3);
    });

    it('should include both active and inactive users', () => {
      const user1 = service.createUser('user1@example.com', 'User 1', 25);
      service.createUser('user2@example.com', 'User 2', 30);
      service.deactivateUser(user1.id);
      expect(service.getUserCount()).toBe(2);
    });

    it('should decrease after deleting users', () => {
      const user = service.createUser('user@example.com', 'User', 25);
      expect(service.getUserCount()).toBe(1);
      service.deleteUser(user.id);
      expect(service.getUserCount()).toBe(0);
    });
  });
});