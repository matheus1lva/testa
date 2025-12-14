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
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    it('should add zero', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    it('should subtract two numbers', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
    });

    it('should subtract negative numbers', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
    });

    it('should handle result being negative', () => {
      expect(calculator.subtract(3, 10)).toBe(-7);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('should multiply by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    it('should multiply negative numbers', () => {
      expect(calculator.multiply(-3, -4)).toBe(12);
    });

    it('should multiply positive and negative', () => {
      expect(calculator.multiply(3, -4)).toBe(-12);
    });
  });

  describe('divide', () => {
    it('should divide two numbers', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Division by zero is not allowed');
    });

    it('should handle negative division', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });

    it('should handle division resulting in decimal', () => {
      expect(calculator.divide(7, 2)).toBe(3.5);
    });
  });

  describe('power', () => {
    it('should calculate power of positive numbers', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('should calculate power with exponent zero', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    it('should calculate power with negative exponent', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    it('should calculate power with negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root of positive number', () => {
      expect(calculator.sqrt(16)).toBe(4);
    });

    it('should calculate square root of zero', () => {
      expect(calculator.sqrt(0)).toBe(0);
    });

    it('should throw error for negative number', () => {
      expect(() => calculator.sqrt(-4)).toThrow('Cannot calculate square root of negative number');
    });

    it('should handle non-perfect squares', () => {
      expect(calculator.sqrt(2)).toBeCloseTo(1.414, 3);
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of zero', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    it('should calculate factorial of one', () => {
      expect(calculator.factorial(1)).toBe(1);
    });

    it('should calculate factorial of positive number', () => {
      expect(calculator.factorial(5)).toBe(120);
    });

    it('should calculate factorial of larger number', () => {
      expect(calculator.factorial(6)).toBe(720);
    });

    it('should throw error for negative number', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });
  });
});