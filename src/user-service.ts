/**
 * User management service
 */

export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  isActive: boolean;
}

export class UserService {
  private users: Map<string, User> = new Map();

  /**
   * Creates a new user
   */
  createUser(email: string, name: string, age: number): User {
    if (!this.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }

    if (age < 0 || age > 150) {
      throw new Error('Invalid age');
    }

    if (this.findByEmail(email)) {
      throw new Error('User with this email already exists');
    }

    const user: User = {
      id: this.generateId(),
      email,
      name,
      age,
      isActive: true,
    };

    this.users.set(user.id, user);
    return user;
  }

  /**
   * Finds user by ID
   */
  findById(id: string): User | undefined {
    return this.users.get(id);
  }

  /**
   * Finds user by email
   */
  findByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  /**
   * Updates user information
   */
  updateUser(id: string, updates: Partial<Omit<User, 'id'>>): User {
    const user = this.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    if (updates.email && !this.isValidEmail(updates.email)) {
      throw new Error('Invalid email format');
    }

    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  /**
   * Deletes a user
   */
  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  /**
   * Gets all active users
   */
  getActiveUsers(): User[] {
    return Array.from(this.users.values()).filter(u => u.isActive);
  }

  /**
   * Deactivates a user
   */
  deactivateUser(id: string): void {
    const user = this.findById(id);
    if (user) {
      user.isActive = false;
    }
  }

  /**
   * Validates email format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Generates a unique ID
   */
  private generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Gets total user count
   */
  getUserCount(): number {
    return this.users.size;
  }
}
