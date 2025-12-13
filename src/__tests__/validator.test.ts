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

    it('should validate http URL', () => {
      expect(Validator.isUrl('http://example.com')).toBe(true);
    });

    it('should validate URL with path', () => {
      expect(Validator.isUrl('https://example.com/path/to/resource')).toBe(true);
    });
  });

  describe('isAlphanumeric', () => {
    it('should return true for alphanumeric string', () => {
      expect(Validator.isAlphanumeric('abc123')).toBe(true);
    });

    it('should return true for only letters', () => {
      expect(Validator.isAlphanumeric('abcABC')).toBe(true);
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

    it('should return false for empty string', () => {
      expect(Validator.isNumber('')).toBe(false);
    });

    it('should return false for whitespace-only string', () => {
      expect(Validator.isNumber('   ')).toBe(false);
    });

    it('should return false for non-numeric string', () => {
      expect(Validator.isNumber('abc')).toBe(false);
    });

    it('should validate zero', () => {
      expect(Validator.isNumber('0')).toBe(true);
    });
  });

  describe('isInRange', () => {
    it('should return true for value within range', () => {
      expect(Validator.isInRange(5, 0, 10)).toBe(true);
    });

    it('should return true for value at minimum', () => {
      expect(Validator.isInRange(0, 0, 10)).toBe(true);
    });

    it('should return true for value at maximum', () => {
      expect(Validator.isInRange(10, 0, 10)).toBe(true);
    });

    it('should return false for value below range', () => {
      expect(Validator.isInRange(-1, 0, 10)).toBe(false);
    });

    it('should return false for value above range', () => {
      expect(Validator.isInRange(11, 0, 10)).toBe(false);
    });

    it('should work with negative ranges', () => {
      expect(Validator.isInRange(-5, -10, 0)).toBe(true);
    });
  });

  describe('isStrongPassword', () => {
    it('should return true for strong password', () => {
      expect(Validator.isStrongPassword('Abcd1234!')).toBe(true);
    });

    it('should return false for password without uppercase', () => {
      expect(Validator.isStrongPassword('abcd1234!')).toBe(false);
    });

    it('should return false for password without lowercase', () => {
      expect(Validator.isStrongPassword('ABCD1234!')).toBe(false);
    });

    it('should return false for password without number', () => {
      expect(Validator.isStrongPassword('Abcdefgh!')).toBe(false);
    });

    it('should return false for password without special character', () => {
      expect(Validator.isStrongPassword('Abcd1234')).toBe(false);
    });

    it('should return false for password shorter than 8 characters', () => {
      expect(Validator.isStrongPassword('Abc12!')).toBe(false);
    });

    it('should validate with various special characters', () => {
      expect(Validator.isStrongPassword('Test123@')).toBe(true);
      expect(Validator.isStrongPassword('Test123#')).toBe(true);
      expect(Validator.isStrongPassword('Test123$')).toBe(true);
    });

    it('should return false for empty password', () => {
      expect(Validator.isStrongPassword('')).toBe(false);
    });
  });

  describe('isPhoneNumber', () => {
    it('should validate US phone number with dashes', () => {
      expect(Validator.isPhoneNumber('123-456-7890')).toBe(true);
    });

    it('should validate US phone number with dots', () => {
      expect(Validator.isPhoneNumber('123.456.7890')).toBe(true);
    });

    it('should validate US phone number with spaces', () => {
      expect(Validator.isPhoneNumber('123 456 7890')).toBe(true);
    });

    it('should validate US phone number with parentheses', () => {
      expect(Validator.isPhoneNumber('(123) 456-7890')).toBe(true);
    });

    it('should validate US phone number with +1 prefix', () => {
      expect(Validator.isPhoneNumber('+1 123-456-7890')).toBe(true);
    });

    it('should validate plain 10-digit number', () => {
      expect(Validator.isPhoneNumber('1234567890')).toBe(true);
    });

    it('should return false for invalid format', () => {
      expect(Validator.isPhoneNumber('123-456')).toBe(false);
    });

    it('should return false for non-numeric characters', () => {
      expect(Validator.isPhoneNumber('abc-def-ghij')).toBe(false);
    });
  });

  describe('isCreditCard', () => {
    it('should validate valid credit card number (Luhn check)', () => {
      expect(Validator.isCreditCard('4532015112830366')).toBe(true);
    });

    it('should validate credit card with spaces', () => {
      expect(Validator.isCreditCard('4532 0151 1283 0366')).toBe(true);
    });

    it('should return false for invalid credit card number', () => {
      expect(Validator.isCreditCard('1234567890123456')).toBe(false);
    });

    it('should return false for non-numeric characters', () => {
      expect(Validator.isCreditCard('4532-0151-1283-0366')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(Validator.isCreditCard('')).toBe(false);
    });

    it('should validate another valid card number', () => {
      expect(Validator.isCreditCard('5425233430109903')).toBe(true);
    });

    it('should return false for single digit', () => {
      expect(Validator.isCreditCard('0')).toBe(false);
    });

    it('should handle card number with doubled digit greater than 9', () => {
      expect(Validator.isCreditCard('79927398713')).toBe(true);
    });

    it('should return false for card number failing Luhn check', () => {
      expect(Validator.isCreditCard('4532015112830367')).toBe(false);
    });
  });
});