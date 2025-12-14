import { Validator } from '../validator';

describe('Validator', () => {
  describe('isNotEmpty', () => {
    it('should return true for non-empty string', () => {
      expect(Validator.isNotEmpty('hello')).toBe(true);
    });

    it('should return false for empty string', () => {
      expect(Validator.isNotEmpty('')).toBe(false);
    });

    it('should return false for whitespace-only string', () => {
      expect(Validator.isNotEmpty('   ')).toBe(false);
    });
  });

  describe('isEmail', () => {
    it('should validate correct email', () => {
      expect(Validator.isEmail('test@example.com')).toBe(true);
    });

    it('should reject invalid email', () => {
      expect(Validator.isEmail('invalid')).toBe(false);
    });

    it('should reject email without domain', () => {
      expect(Validator.isEmail('test@')).toBe(false);
    });

    it('should reject email with spaces', () => {
      expect(Validator.isEmail('test @example.com')).toBe(false);
    });
  });

  describe('isUrl', () => {
    it('should validate correct URL', () => {
      expect(Validator.isUrl('https://example.com')).toBe(true);
    });

    it('should reject invalid URL', () => {
      expect(Validator.isUrl('not-a-url')).toBe(false);
    });

    it('should validate URL with path', () => {
      expect(Validator.isUrl('https://example.com/path')).toBe(true);
    });

    it('should validate http URL', () => {
      expect(Validator.isUrl('http://example.com')).toBe(true);
    });
  });

  describe('isAlphanumeric', () => {
    it('should return true for alphanumeric string', () => {
      expect(Validator.isAlphanumeric('abc123')).toBe(true);
    });

    it('should return true for only letters', () => {
      expect(Validator.isAlphanumeric('abcdef')).toBe(true);
    });

    it('should return true for only numbers', () => {
      expect(Validator.isAlphanumeric('123456')).toBe(true);
    });

    it('should return false for string with special characters', () => {
      expect(Validator.isAlphanumeric('abc-123')).toBe(false);
    });

    it('should return false for string with spaces', () => {
      expect(Validator.isAlphanumeric('abc 123')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(Validator.isAlphanumeric('')).toBe(false);
    });
  });

  describe('isNumber', () => {
    it('should validate number string', () => {
      expect(Validator.isNumber('123')).toBe(true);
    });

    it('should validate negative number', () => {
      expect(Validator.isNumber('-123')).toBe(true);
    });

    it('should validate decimal number', () => {
      expect(Validator.isNumber('123.45')).toBe(true);
    });

    it('should reject non-numeric string', () => {
      expect(Validator.isNumber('abc')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isNumber('')).toBe(false);
    });

    it('should reject whitespace-only string', () => {
      expect(Validator.isNumber('   ')).toBe(false);
    });
  });

  describe('isInRange', () => {
    it('should return true for value within range', () => {
      expect(Validator.isInRange(5, 0, 10)).toBe(true);
    });

    it('should return true for value at minimum boundary', () => {
      expect(Validator.isInRange(0, 0, 10)).toBe(true);
    });

    it('should return true for value at maximum boundary', () => {
      expect(Validator.isInRange(10, 0, 10)).toBe(true);
    });

    it('should return false for value below range', () => {
      expect(Validator.isInRange(-1, 0, 10)).toBe(false);
    });

    it('should return false for value above range', () => {
      expect(Validator.isInRange(11, 0, 10)).toBe(false);
    });
  });

  describe('isStrongPassword', () => {
    it('should validate strong password with all requirements', () => {
      expect(Validator.isStrongPassword('Passw0rd!')).toBe(true);
    });

    it('should reject password shorter than 8 characters', () => {
      expect(Validator.isStrongPassword('Pass1!')).toBe(false);
    });

    it('should reject password without uppercase', () => {
      expect(Validator.isStrongPassword('passw0rd!')).toBe(false);
    });

    it('should reject password without lowercase', () => {
      expect(Validator.isStrongPassword('PASSW0RD!')).toBe(false);
    });

    it('should reject password without number', () => {
      expect(Validator.isStrongPassword('Password!')).toBe(false);
    });

    it('should reject password without special character', () => {
      expect(Validator.isStrongPassword('Passw0rd')).toBe(false);
    });

    it('should validate password with multiple special characters', () => {
      expect(Validator.isStrongPassword('Passw0rd!@#')).toBe(true);
    });
  });

  describe('isPhoneNumber', () => {
    it('should validate phone number with dashes', () => {
      expect(Validator.isPhoneNumber('123-456-7890')).toBe(true);
    });

    it('should validate phone number with dots', () => {
      expect(Validator.isPhoneNumber('123.456.7890')).toBe(true);
    });

    it('should validate phone number with spaces', () => {
      expect(Validator.isPhoneNumber('123 456 7890')).toBe(true);
    });

    it('should validate phone number with parentheses', () => {
      expect(Validator.isPhoneNumber('(123) 456-7890')).toBe(true);
    });

    it('should validate phone number with country code', () => {
      expect(Validator.isPhoneNumber('+1 123-456-7890')).toBe(true);
    });

    it('should reject invalid phone number', () => {
      expect(Validator.isPhoneNumber('123-456')).toBe(false);
    });

    it('should reject phone number with letters', () => {
      expect(Validator.isPhoneNumber('abc-def-ghij')).toBe(false);
    });
  });

  describe('isCreditCard', () => {
    it('should validate valid credit card number', () => {
      expect(Validator.isCreditCard('4532015112830366')).toBe(true);
    });

    it('should validate credit card with spaces', () => {
      expect(Validator.isCreditCard('4532 0151 1283 0366')).toBe(true);
    });

    it('should reject invalid credit card number', () => {
      expect(Validator.isCreditCard('1234567890123456')).toBe(false);
    });

    it('should reject credit card with letters', () => {
      expect(Validator.isCreditCard('4532015112830abc')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isCreditCard('')).toBe(false);
    });

    it('should validate another valid credit card', () => {
      expect(Validator.isCreditCard('5425233430109903')).toBe(true);
    });

    it('should handle credit card with digit needing subtraction', () => {
      expect(Validator.isCreditCard('378282246310005')).toBe(true);
    });

    it('should reject single digit', () => {
      expect(Validator.isCreditCard('0')).toBe(false);
    });
  });
});