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
      expect(typeof user.id).toBe('string');
    });

    it('should throw error for invalid email', () => {
      expect(() => service.createUser('invalid-email', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should throw error for negative age', () => {
      expect(() => service.createUser('test@example.com', 'Test', -1)).toThrow('Invalid age');
    });

    it('should throw error for age over 150', () => {
      expect(() => service.createUser('test@example.com', 'Test', 151)).toThrow('Invalid age');
    });

    it('should throw error for duplicate email', () => {
      service.createUser('test@example.com', 'Test User', 25);
      expect(() => service.createUser('test@example.com', 'Another User', 30)).toThrow('User with this email already exists');
    });

    it('should accept age of 0', () => {
      const user = service.createUser('test@example.com', 'Test User', 0);
      expect(user.age).toBe(0);
    });

    it('should accept age of 150', () => {
      const user = service.createUser('test@example.com', 'Test User', 150);
      expect(user.age).toBe(150);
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

    it('should find the correct user when multiple users exist', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      const found = service.findByEmail('user2@example.com');
      expect(found).toEqual(user2);
    });
  });

  describe('updateUser', () => {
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

    it('should update user age', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { age: 30 });
      expect(updated.age).toBe(30);
    });

    it('should update user isActive status', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { isActive: false });
      expect(updated.isActive).toBe(false);
    });

    it('should update multiple fields at once', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      const updated = service.updateUser(user.id, { name: 'New Name', age: 35, isActive: false });
      expect(updated.name).toBe('New Name');
      expect(updated.age).toBe(35);
      expect(updated.isActive).toBe(false);
    });

    it('should throw error when user not found', () => {
      expect(() => service.updateUser('non-existent-id', { name: 'Test' })).toThrow('User not found');
    });

    it('should throw error for invalid email format on update', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(() => service.updateUser(user.id, { email: 'invalid-email' })).toThrow('Invalid email format');
    });

    it('should persist updates in the service', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.updateUser(user.id, { name: 'Updated Name' });
      const found = service.findById(user.id);
      expect(found?.name).toBe('Updated Name');
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user', () => {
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
      const countBefore = service.getUserCount();
      service.deleteUser(user.id);
      const countAfter = service.getUserCount();
      expect(countAfter).toBe(countBefore - 1);
    });
  });

  describe('getActiveUsers', () => {
    it('should return all active users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(2);
      expect(activeUsers).toContainEqual(user1);
      expect(activeUsers).toContainEqual(user2);
    });

    it('should not return inactive users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      service.deactivateUser(user1.id);
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(1);
      expect(activeUsers).toContainEqual(user2);
      expect(activeUsers).not.toContainEqual(expect.objectContaining({ id: user1.id }));
    });

    it('should return empty array when no active users', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(0);
    });

    it('should return empty array when no users exist', () => {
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

    it('should do nothing for non-existent user', () => {
      expect(() => service.deactivateUser('non-existent-id')).not.toThrow();
    });

    it('should keep user in the system after deactivation', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      const found = service.findById(user.id);
      expect(found).toBeDefined();
      expect(found?.email).toBe('test@example.com');
    });
  });

  describe('getUserCount', () => {
    it('should return 0 for empty service', () => {
      expect(service.getUserCount()).toBe(0);
    });

    it('should return correct count after adding users', () => {
      service.createUser('user1@example.com', 'User One', 25);
      service.createUser('user2@example.com', 'User Two', 30);
      service.createUser('user3@example.com', 'User Three', 35);
      expect(service.getUserCount()).toBe(3);
    });

    it('should return correct count after deleting users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      service.createUser('user2@example.com', 'User Two', 30);
      service.deleteUser(user1.id);
      expect(service.getUserCount()).toBe(1);
    });

    it('should include inactive users in count', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      expect(service.getUserCount()).toBe(1);
    });
  });

  describe('email validation edge cases', () => {
    it('should reject email without @', () => {
      expect(() => service.createUser('invalidemail.com', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should reject email without domain', () => {
      expect(() => service.createUser('test@', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should reject email without local part', () => {
      expect(() => service.createUser('@example.com', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should reject email with spaces', () => {
      expect(() => service.createUser('test @example.com', 'Test', 25)).toThrow('Invalid email format');
    });

    it('should accept email with subdomains', () => {
      const user = service.createUser('test@mail.example.com', 'Test User', 25);
      expect(user.email).toBe('test@mail.example.com');
    });

    it('should accept email with plus sign', () => {
      const user = service.createUser('test+tag@example.com', 'Test User', 25);
      expect(user.email).toBe('test+tag@example.com');
    });
  });

  describe('integration scenarios', () => {
    it('should handle complete user lifecycle', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(service.getUserCount()).toBe(1);
      
      const updated = service.updateUser(user.id, { age: 26 });
      expect(updated.age).toBe(26);
      
      service.deactivateUser(user.id);
      expect(service.getActiveUsers()).toHaveLength(0);
      
      const deleted = service.deleteUser(user.id);
      expect(deleted).toBe(true);
      expect(service.getUserCount()).toBe(0);
    });

    it('should handle multiple users independently', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      
      service.updateUser(user1.id, { name: 'Updated One' });
      const foundUser2 = service.findById(user2.id);
      expect(foundUser2?.name).toBe('User Two');
      
      service.deactivateUser(user1.id);
      expect(service.getActiveUsers()).toHaveLength(1);
      
      service.deleteUser(user2.id);
      expect(service.getUserCount()).toBe(1);
    });
  });
});