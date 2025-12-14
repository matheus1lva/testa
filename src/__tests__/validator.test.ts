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

    it('should return true for string with whitespace and content', () => {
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
      expect(Validator.isEmail('test.example.com')).toBe(false);
    });

    it('should reject email without domain', () => {
      expect(Validator.isEmail('test@')).toBe(false);
    });

    it('should reject email without top-level domain', () => {
      expect(Validator.isEmail('test@example')).toBe(false);
    });

    it('should validate email with subdomain', () => {
      expect(Validator.isEmail('test@mail.example.com')).toBe(true);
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
      expect(Validator.isUrl('https://example.com/path/to/page')).toBe(true);
    });

    it('should validate URL with query parameters', () => {
      expect(Validator.isUrl('https://example.com?param=value')).toBe(true);
    });

    it('should reject empty string', () => {
      expect(Validator.isUrl('')).toBe(false);
    });
  });

  describe('isAlphanumeric', () => {
    it('should validate alphanumeric string', () => {
      expect(Validator.isAlphanumeric('abc123')).toBe(true);
    });

    it('should validate only letters', () => {
      expect(Validator.isAlphanumeric('abcDEF')).toBe(true);
    });

    it('should validate only numbers', () => {
      expect(Validator.isAlphanumeric('123456')).toBe(true);
    });

    it('should reject string with spaces', () => {
      expect(Validator.isAlphanumeric('abc 123')).toBe(false);
    });

    it('should reject string with special characters', () => {
      expect(Validator.isAlphanumeric('abc!123')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isAlphanumeric('')).toBe(false);
    });

    it('should reject string with underscores', () => {
      expect(Validator.isAlphanumeric('abc_123')).toBe(false);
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

    it('should validate zero', () => {
      expect(Validator.isNumber('0')).toBe(true);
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

    it('should validate number with leading/trailing whitespace', () => {
      expect(Validator.isNumber('  123  ')).toBe(true);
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
      expect(Validator.isInRange(-5, -10, 0)).toBe(true);
    });

    it('should handle decimal values', () => {
      expect(Validator.isInRange(5.5, 5, 6)).toBe(true);
    });
  });

  describe('isStrongPassword', () => {
    it('should validate strong password', () => {
      expect(Validator.isStrongPassword('Abc123!@#')).toBe(true);
    });

    it('should reject password shorter than 8 characters', () => {
      expect(Validator.isStrongPassword('Abc12!@')).toBe(false);
    });

    it('should reject password without uppercase', () => {
      expect(Validator.isStrongPassword('abc123!@#')).toBe(false);
    });

    it('should reject password without lowercase', () => {
      expect(Validator.isStrongPassword('ABC123!@#')).toBe(false);
    });

    it('should reject password without number', () => {
      expect(Validator.isStrongPassword('Abcdefg!@#')).toBe(false);
    });

    it('should reject password without special character', () => {
      expect(Validator.isStrongPassword('Abc123456')).toBe(false);
    });

    it('should validate password with all requirements met', () => {
      expect(Validator.isStrongPassword('MyP@ssw0rd')).toBe(true);
    });

    it('should validate password with multiple special characters', () => {
      expect(Validator.isStrongPassword('Test123!@#$%')).toBe(true);
    });

    it('should reject empty password', () => {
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

    it('should validate US phone number with country code', () => {
      expect(Validator.isPhoneNumber('+1 123-456-7890')).toBe(true);
    });

    it('should validate plain 10-digit number', () => {
      expect(Validator.isPhoneNumber('1234567890')).toBe(true);
    });

    it('should reject phone number with too few digits', () => {
      expect(Validator.isPhoneNumber('123-456-789')).toBe(false);
    });

    it('should reject phone number with too many digits', () => {
      expect(Validator.isPhoneNumber('123-456-78901')).toBe(false);
    });

    it('should reject invalid format', () => {
      expect(Validator.isPhoneNumber('abc-def-ghij')).toBe(false);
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
      expect(Validator.isCreditCard('6011111111111117')).toBe(true);
    });

    it('should validate credit card with even-position doubling', () => {
      expect(Validator.isCreditCard('5105105105105100')).toBe(true);
    });

    it('should reject credit card failing Luhn check', () => {
      expect(Validator.isCreditCard('4532015112830367')).toBe(false);
    });

    it('should validate Amex format', () => {
      expect(Validator.isCreditCard('378282246310005')).toBe(true);
    });

    it('should reject credit card with special characters', () => {
      expect(Validator.isCreditCard('4532-0151-1283-0366')).toBe(false);
    });
  });
});