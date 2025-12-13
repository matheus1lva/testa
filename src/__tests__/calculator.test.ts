import { Calculator } from '../calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    it('should add negative numbers', () => {
      expect(calculator.add(-2, -3)).toBe(-5);
    });

    it('should add mixed positive and negative numbers', () => {
      expect(calculator.add(5, -3)).toBe(2);
    });

    it('should handle zero', () => {
      expect(calculator.add(0, 5)).toBe(5);
      expect(calculator.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
    });

    it('should subtract negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('should handle zero', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
      expect(calculator.subtract(0, 5)).toBe(-5);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(3, 4)).toBe(12);
    });

    it('should multiply negative numbers', () => {
      expect(calculator.multiply(-3, -4)).toBe(12);
    });

    it('should multiply mixed positive and negative', () => {
      expect(calculator.multiply(3, -4)).toBe(-12);
    });

    it('should handle zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
      expect(calculator.multiply(0, 5)).toBe(0);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('should divide negative numbers', () => {
      expect(calculator.divide(-10, -2)).toBe(5);
    });

    it('should divide mixed positive and negative', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Division by zero is not allowed');
    });

    it('should handle zero as dividend', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });
  });

  describe('power', () => {
    it('should calculate power of positive numbers', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('should handle zero exponent', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    it('should handle negative exponent', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    it('should handle negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    it('should handle fractional exponent', () => {
      expect(calculator.power(4, 0.5)).toBe(2);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root of positive number', () => {
      expect(calculator.sqrt(16)).toBe(4);
    });

    it('should handle zero', () => {
      expect(calculator.sqrt(0)).toBe(0);
    });

    it('should throw error for negative number', () => {
      expect(() => calculator.sqrt(-4)).toThrow('Cannot calculate square root of negative number');
    });

    it('should handle decimal numbers', () => {
      expect(calculator.sqrt(2.25)).toBe(1.5);
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of positive number', () => {
      expect(calculator.factorial(5)).toBe(120);
    });

    it('should return 1 for zero', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    it('should return 1 for one', () => {
      expect(calculator.factorial(1)).toBe(1);
    });

    it('should throw error for negative number', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });

    it('should handle small numbers', () => {
      expect(calculator.factorial(3)).toBe(6);
      expect(calculator.factorial(4)).toBe(24);
    });
  });
});