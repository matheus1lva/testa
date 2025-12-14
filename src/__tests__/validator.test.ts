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

    it('should return true for string with content and whitespace', () => {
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

    it('should reject email without domain', () => {
      expect(Validator.isEmail('test@')).toBe(false);
    });

    it('should reject email without @', () => {
      expect(Validator.isEmail('testexample.com')).toBe(false);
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

    it('should validate http URLs', () => {
      expect(Validator.isUrl('http://example.com')).toBe(true);
    });

    it('should validate URLs with paths', () => {
      expect(Validator.isUrl('https://example.com/path/to/resource')).toBe(true);
    });

    it('should validate URLs with query strings', () => {
      expect(Validator.isUrl('https://example.com?param=value')).toBe(true);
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

    it('should validate negative numbers', () => {
      expect(Validator.isNumber('-123')).toBe(true);
    });

    it('should validate decimal numbers', () => {
      expect(Validator.isNumber('123.45')).toBe(true);
    });

    it('should reject non-numeric strings', () => {
      expect(Validator.isNumber('abc')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isNumber('')).toBe(false);
    });

    it('should reject whitespace-only string', () => {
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

    it('should return true when value equals minimum', () => {
      expect(Validator.isInRange(1, 1, 10)).toBe(true);
    });

    it('should return true when value equals maximum', () => {
      expect(Validator.isInRange(10, 1, 10)).toBe(true);
    });

    it('should return false when value is below minimum', () => {
      expect(Validator.isInRange(0, 1, 10)).toBe(false);
    });

    it('should return false when value is above maximum', () => {
      expect(Validator.isInRange(11, 1, 10)).toBe(false);
    });

    it('should handle negative ranges', () => {
      expect(Validator.isInRange(-5, -10, 0)).toBe(true);
    });
  });

  describe('isStrongPassword', () => {
    it('should validate strong password with all requirements', () => {
      expect(Validator.isStrongPassword('StrongP@ss1')).toBe(true);
    });

    it('should reject password shorter than 8 characters', () => {
      expect(Validator.isStrongPassword('Str0ng!')).toBe(false);
    });

    it('should reject password without uppercase', () => {
      expect(Validator.isStrongPassword('strongp@ss1')).toBe(false);
    });

    it('should reject password without lowercase', () => {
      expect(Validator.isStrongPassword('STRONGP@SS1')).toBe(false);
    });

    it('should reject password without number', () => {
      expect(Validator.isStrongPassword('StrongP@ss')).toBe(false);
    });

    it('should reject password without special character', () => {
      expect(Validator.isStrongPassword('StrongPass1')).toBe(false);
    });

    it('should validate password with multiple special characters', () => {
      expect(Validator.isStrongPassword('Strong!P@ss#1')).toBe(true);
    });

    it('should validate password exactly 8 characters', () => {
      expect(Validator.isStrongPassword('Str0ng!P')).toBe(true);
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

    it('should reject phone number with invalid format', () => {
      expect(Validator.isPhoneNumber('12-345-6789')).toBe(false);
    });

    it('should reject phone number with letters', () => {
      expect(Validator.isPhoneNumber('123-abc-7890')).toBe(false);
    });
  });

  describe('isCreditCard', () => {
    it('should validate valid credit card number', () => {
      // Valid test card number that passes Luhn algorithm
      expect(Validator.isCreditCard('4532015112830366')).toBe(true);
    });

    it('should validate credit card with spaces', () => {
      expect(Validator.isCreditCard('4532 0151 1283 0366')).toBe(true);
    });

    it('should reject invalid credit card number', () => {
      expect(Validator.isCreditCard('1234567812345678')).toBe(false);
    });

    it('should reject credit card with letters', () => {
      expect(Validator.isCreditCard('4532-0151-1283-0366')).toBe(false);
    });

    it('should reject empty string', () => {
      expect(Validator.isCreditCard('')).toBe(false);
    });

    it('should validate another valid card number', () => {
      // Another valid test card
      expect(Validator.isCreditCard('5425233430109903')).toBe(true);
    });

    it('should reject card number with special characters', () => {
      expect(Validator.isCreditCard('4532@0151#1283$0366')).toBe(false);
    });

    it('should validate card number that requires digit doubling > 9', () => {
      // This ensures the `digit -= 9` logic is tested
      expect(Validator.isCreditCard('79927398713')).toBe(true);
    });

    it('should reject single digit', () => {
      expect(Validator.isCreditCard('0')).toBe(false);
    });
  });
});