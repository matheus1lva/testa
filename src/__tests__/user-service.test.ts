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

    it('should create user with age 0', () => {
      const user = service.createUser('test@example.com', 'Test User', 0);
      expect(user.age).toBe(0);
    });

    it('should create user with age 150', () => {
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

    it('should find correct user when multiple users exist', () => {
      service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      service.createUser('user3@example.com', 'User Three', 35);
      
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

    it('should update user email', () => {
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
      const updated = service.updateUser(user.id, { 
        name: 'New Name',
        age: 35,
        isActive: false
      });
      expect(updated.name).toBe('New Name');
      expect(updated.age).toBe(35);
      expect(updated.isActive).toBe(false);
    });

    it('should throw error when user not found', () => {
      expect(() => service.updateUser('non-existent-id', { name: 'Test' })).toThrow('User not found');
    });

    it('should throw error for invalid email format', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(() => service.updateUser(user.id, { email: 'invalid-email' })).toThrow('Invalid email format');
    });

    it('should persist changes', () => {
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

    it('should reduce user count after deletion', () => {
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

    it('should not return deactivated users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      service.createUser('user2@example.com', 'User Two', 30);
      
      service.deactivateUser(user1.id);
      
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toHaveLength(1);
      expect(activeUsers[0].email).toBe('user2@example.com');
    });

    it('should return empty array when no users exist', () => {
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toEqual([]);
    });

    it('should return empty array when all users are inactive', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      
      service.deactivateUser(user1.id);
      service.deactivateUser(user2.id);
      
      const activeUsers = service.getActiveUsers();
      expect(activeUsers).toEqual([]);
    });
  });

  describe('deactivateUser', () => {
    it('should deactivate existing user', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      
      const found = service.findById(user.id);
      expect(found?.isActive).toBe(false);
    });

    it('should not throw error for non-existent user', () => {
      expect(() => service.deactivateUser('non-existent-id')).not.toThrow();
    });

    it('should keep user in database after deactivation', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      
      expect(service.findById(user.id)).toBeDefined();
      expect(service.getUserCount()).toBe(1);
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

    it('should count inactive users', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      service.deactivateUser(user.id);
      
      expect(service.getUserCount()).toBe(1);
    });
  });

  describe('integration tests', () => {
    it('should handle complete user lifecycle', () => {
      const user = service.createUser('test@example.com', 'Test User', 25);
      expect(user.isActive).toBe(true);
      
      const updated = service.updateUser(user.id, { age: 26 });
      expect(updated.age).toBe(26);
      
      service.deactivateUser(user.id);
      const deactivated = service.findById(user.id);
      expect(deactivated?.isActive).toBe(false);
      
      service.deleteUser(user.id);
      expect(service.findById(user.id)).toBeUndefined();
    });

    it('should handle multiple users independently', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      
      service.updateUser(user1.id, { name: 'Updated User One' });
      
      expect(service.findById(user1.id)?.name).toBe('Updated User One');
      expect(service.findById(user2.id)?.name).toBe('User Two');
    });
  });
});