import { Validator } from '../validator';

describe('Validator', () => {
  describe('isNotEmpty', () => {
    it('should return true for non-empty string', () => {
      expect(Validator.isNotEmpty('hello')).toBe(true);
    });

    it('should return false for empty string', () => {
      expect(Validator.isNotEmpty('')).toBe(false);
    });

    it('should return false for string with only whitespace', () => {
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

    it('should reject email without @', () => {
      expect(Validator.isEmail('testexample.com')).toBe(false);
    });
  });

  describe('isUrl', () => {
    it('should validate correct URL', () => {
      expect(Validator.isUrl('https://example.com')).toBe(true);
    });

    it('should reject invalid URL', () => {
      expect(Validator.isUrl('not-a-url')).toBe(false);
    });

    it('should validate URL with http protocol', () => {
      expect(Validator.isUrl('http://example.com')).toBe(true);
    });

    it('should reject malformed URL', () => {
      expect(Validator.isUrl('://example.com')).toBe(false);
    });
  });

  describe('isAlphanumeric', () => {
    it('should return true for alphanumeric string', () => {
      expect(Validator.isAlphanumeric('abc123')).toBe(true);
    });

    it('should return false for string with special characters', () => {
      expect(Validator.isAlphanumeric('abc-123')).toBe(false);
    });

    it('should return false for string with spaces', () => {
      expect(Validator.isAlphanumeric('abc 123')).toBe(false);
    });

    it('should return true for only letters', () => {
      expect(Validator.isAlphanumeric('abcXYZ')).toBe(true);
    });

    it('should return true for only numbers', () => {
      expect(Validator.isAlphanumeric('123456')).toBe(true);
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

    it('should reject string with only whitespace', () => {
      expect(Validator.isNumber('   ')).toBe(false);
    });
  });

  describe('isInRange', () => {
    it('should return true for value within range', () => {
      expect(Validator.isInRange(5, 1, 10)).toBe(true);
    });

    it('should return true for value at minimum', () => {
      expect(Validator.isInRange(1, 1, 10)).toBe(true);
    });

    it('should return true for value at maximum', () => {
      expect(Validator.isInRange(10, 1, 10)).toBe(true);
    });

    it('should return false for value below minimum', () => {
      expect(Validator.isInRange(0, 1, 10)).toBe(false);
    });

    it('should return false for value above maximum', () => {
      expect(Validator.isInRange(11, 1, 10)).toBe(false);
    });

    it('should handle negative ranges', () => {
      expect(Validator.isInRange(-5, -10, -1)).toBe(true);
    });
  });

  describe('isStrongPassword', () => {
    it('should return true for strong password', () => {
      expect(Validator.isStrongPassword('Abc123!@#')).toBe(true);
    });

    it('should return false for password less than 8 characters', () => {
      expect(Validator.isStrongPassword('Abc12!@')).toBe(false);
    });

    it('should return false for password without uppercase', () => {
      expect(Validator.isStrongPassword('abc123!@#')).toBe(false);
    });

    it('should return false for password without lowercase', () => {
      expect(Validator.isStrongPassword('ABC123!@#')).toBe(false);
    });

    it('should return false for password without number', () => {
      expect(Validator.isStrongPassword('Abcdef!@#')).toBe(false);
    });

    it('should return false for password without special character', () => {
      expect(Validator.isStrongPassword('Abc123456')).toBe(false);
    });

    it('should return true for password with all requirements', () => {
      expect(Validator.isStrongPassword('MyP@ssw0rd!')).toBe(true);
    });
  });

  describe('isPhoneNumber', () => {
    it('should validate US phone number with format (123) 456-7890', () => {
      expect(Validator.isPhoneNumber('(123) 456-7890')).toBe(true);
    });

    it('should validate US phone number with format 123-456-7890', () => {
      expect(Validator.isPhoneNumber('123-456-7890')).toBe(true);
    });

    it('should validate US phone number with format 1234567890', () => {
      expect(Validator.isPhoneNumber('1234567890')).toBe(true);
    });

    it('should validate US phone number with +1 prefix', () => {
      expect(Validator.isPhoneNumber('+1 123-456-7890')).toBe(true);
    });

    it('should reject invalid phone number', () => {
      expect(Validator.isPhoneNumber('123-456')).toBe(false);
    });

    it('should reject phone number with letters', () => {
      expect(Validator.isPhoneNumber('abc-def-ghij')).toBe(false);
    });

    it('should validate phone number with dots', () => {
      expect(Validator.isPhoneNumber('123.456.7890')).toBe(true);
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
      expect(Validator.isCreditCard('1234567812345678')).toBe(false);
    });

    it('should reject credit card with letters', () => {
      expect(Validator.isCreditCard('453201511283abcd')).toBe(false);
    });

    it('should validate Visa card', () => {
      expect(Validator.isCreditCard('4111111111111111')).toBe(true);
    });

    it('should validate Mastercard', () => {
      expect(Validator.isCreditCard('5555555555554444')).toBe(true);
    });

    it('should validate Amex card', () => {
      expect(Validator.isCreditCard('378282246310005')).toBe(true);
    });

    it('should reject empty string', () => {
      expect(Validator.isCreditCard('')).toBe(false);
    });

    it('should reject credit card with special characters', () => {
      expect(Validator.isCreditCard('4532-0151-1283-0366')).toBe(false);
    });
  });
});