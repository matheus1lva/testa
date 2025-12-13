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

    it('should return true for string with leading/trailing whitespace but content', () => {
      expect(Validator.isNotEmpty('  hello  ')).toBe(true);
    });
  });

  describe('isEmail', () => {
    it('should validate correct email', () => {
      expect(Validator.isEmail('test@example.com')).toBe(true);
    });

    it('should reject invalid email', () => {
      expect(Validator.isEmail('invalid')).toBe(false);
    });

    it('should reject email without @', () => {
      expect(Validator.isEmail('testexample.com')).toBe(false);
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

    it('should reject empty string', () => {
      expect(Validator.isUrl('')).toBe(false);
    });
  });

  describe('isAlphanumeric', () => {
    it('should return true for alphanumeric string', () => {
      expect(Validator.isAlphanumeric('abc123')).toBe(true);
    });

    it('should return true for only letters', () => {
      expect(Validator.isAlphanumeric('abcXYZ')).toBe(true);
    });

    it('should return true for only numbers', () => {
      expect(Validator.isAlphanumeric('123456')).toBe(true);
    });

    it('should return false for string with spaces', () => {
      expect(Validator.isAlphanumeric('abc 123')).toBe(false);
    });

    it('should return false for string with special characters', () => {
      expect(Validator.isAlphanumeric('abc@123')).toBe(false);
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

    it('should reject string with only whitespace', () => {
      expect(Validator.isNumber('   ')).toBe(false);
    });

    it('should validate zero', () => {
      expect(Validator.isNumber('0')).toBe(true);
    });
  });

  describe('isInRange', () => {
    it('should return true when value is within range', () => {
      expect(Validator.isInRange(5, 1, 10)).toBe(true);
    });

    it('should return true when value equals min', () => {
      expect(Validator.isInRange(1, 1, 10)).toBe(true);
    });

    it('should return true when value equals max', () => {
      expect(Validator.isInRange(10, 1, 10)).toBe(true);
    });

    it('should return false when value is below min', () => {
      expect(Validator.isInRange(0, 1, 10)).toBe(false);
    });

    it('should return false when value is above max', () => {
      expect(Validator.isInRange(11, 1, 10)).toBe(false);
    });

    it('should handle negative ranges', () => {
      expect(Validator.isInRange(-5, -10, -1)).toBe(true);
    });
  });

  describe('isStrongPassword', () => {
    it('should validate strong password with all requirements', () => {
      expect(Validator.isStrongPassword('Password123!')).toBe(true);
    });

    it('should reject password shorter than 8 characters', () => {
      expect(Validator.isStrongPassword('Pass1!')).toBe(false);
    });

    it('should reject password without uppercase', () => {
      expect(Validator.isStrongPassword('password123!')).toBe(false);
    });

    it('should reject password without lowercase', () => {
      expect(Validator.isStrongPassword('PASSWORD123!')).toBe(false);
    });

    it('should reject password without number', () => {
      expect(Validator.isStrongPassword('Password!')).toBe(false);
    });

    it('should reject password without special character', () => {
      expect(Validator.isStrongPassword('Password123')).toBe(false);
    });

    it('should validate password with multiple special characters', () => {
      expect(Validator.isStrongPassword('P@ssw0rd#2023!')).toBe(true);
    });

    it('should validate minimum valid password', () => {
      expect(Validator.isStrongPassword('Aa1!bcde')).toBe(true);
    });
  });

  describe('isPhoneNumber', () => {
    it('should validate phone number with dashes', () => {
      expect(Validator.isPhoneNumber('555-123-4567')).toBe(true);
    });

    it('should validate phone number with parentheses', () => {
      expect(Validator.isPhoneNumber('(555)123-4567')).toBe(true);
    });

    it('should validate phone number with spaces', () => {
      expect(Validator.isPhoneNumber('555 123 4567')).toBe(true);
    });

    it('should validate phone number with country code', () => {
      expect(Validator.isPhoneNumber('+1 555-123-4567')).toBe(true);
    });

    it('should validate phone number with dots', () => {
      expect(Validator.isPhoneNumber('555.123.4567')).toBe(true);
    });

    it('should validate plain 10-digit phone number', () => {
      expect(Validator.isPhoneNumber('5551234567')).toBe(true);
    });

    it('should reject phone number with incorrect length', () => {
      expect(Validator.isPhoneNumber('555-123-456')).toBe(false);
    });

    it('should reject phone number with letters', () => {
      expect(Validator.isPhoneNumber('555-ABC-4567')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isPhoneNumber('')).toBe(false);
    });
  });

  describe('isCreditCard', () => {
    it('should validate valid credit card number', () => {
      expect(Validator.isCreditCard('4532015112830366')).toBe(true);
    });

    it('should validate credit card with spaces', () => {
      expect(Validator.isCreditCard('4532 0151 1283 0366')).toBe(true);
    });

    it('should validate another valid card number', () => {
      expect(Validator.isCreditCard('6011111111111117')).toBe(true);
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

    it('should reject card number with special characters', () => {
      expect(Validator.isCreditCard('4532-0151-1283-0366')).toBe(false);
    });

    it('should validate card number that passes Luhn algorithm', () => {
      expect(Validator.isCreditCard('79927398713')).toBe(true);
    });

    it('should reject single digit', () => {
      expect(Validator.isCreditCard('0')).toBe(false);
    });

    it('should validate card ending in 0', () => {
      expect(Validator.isCreditCard('5105105105105100')).toBe(true);
    });
  });
});