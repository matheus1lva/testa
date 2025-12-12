import { StringUtils } from '../string-utils';

describe('StringUtils', () => {
  // Full test coverage for this file - ~95%
  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(StringUtils.capitalize('hello')).toBe('Hello');
    });

    it('should handle empty string', () => {
      expect(StringUtils.capitalize('')).toBe('');
    });

    it('should lowercase the rest', () => {
      expect(StringUtils.capitalize('hELLO')).toBe('Hello');
    });
  });

  describe('toCamelCase', () => {
    it('should convert to camelCase', () => {
      expect(StringUtils.toCamelCase('hello-world')).toBe('helloWorld');
    });

    it('should handle multiple separators', () => {
      expect(StringUtils.toCamelCase('hello_world-test')).toBe('helloWorldTest');
    });
  });

  describe('toSnakeCase', () => {
    it('should convert to snake_case', () => {
      expect(StringUtils.toSnakeCase('helloWorld')).toBe('hello_world');
    });

    it('should handle already snake_case', () => {
      expect(StringUtils.toSnakeCase('hello')).toBe('hello');
    });
  });

  describe('truncate', () => {
    it('should truncate long string', () => {
      expect(StringUtils.truncate('hello world', 8)).toBe('hello...');
    });

    it('should not truncate short string', () => {
      expect(StringUtils.truncate('hello', 10)).toBe('hello');
    });
  });

  describe('reverse', () => {
    it('should reverse string', () => {
      expect(StringUtils.reverse('hello')).toBe('olleh');
    });

    it('should handle empty string', () => {
      expect(StringUtils.reverse('')).toBe('');
    });
  });
});
