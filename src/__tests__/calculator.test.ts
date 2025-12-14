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

    it('should add positive and negative numbers', () => {
      expect(calculator.add(10, -4)).toBe(6);
    });

    it('should handle zero', () => {
      expect(calculator.add(0, 5)).toBe(5);
      expect(calculator.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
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
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('should multiply negative numbers', () => {
      expect(calculator.multiply(-3, -4)).toBe(12);
    });

    it('should multiply positive and negative numbers', () => {
      expect(calculator.multiply(6, -2)).toBe(-12);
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

    it('should divide positive and negative numbers', () => {
      expect(calculator.divide(15, -3)).toBe(-5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Division by zero is not allowed');
    });

    it('should handle dividing zero', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });
  });

  describe('power', () => {
    it('should calculate power of positive numbers', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('should calculate power with zero exponent', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    it('should calculate power with negative exponent', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    it('should calculate power of negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    it('should handle power of one', () => {
      expect(calculator.power(5, 1)).toBe(5);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root of positive number', () => {
      expect(calculator.sqrt(9)).toBe(3);
    });

    it('should calculate square root of zero', () => {
      expect(calculator.sqrt(0)).toBe(0);
    });

    it('should throw error for negative number', () => {
      expect(() => calculator.sqrt(-4)).toThrow('Cannot calculate square root of negative number');
    });

    it('should calculate square root of decimal', () => {
      expect(calculator.sqrt(2.25)).toBe(1.5);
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

    it('should calculate factorial recursively', () => {
      expect(calculator.factorial(3)).toBe(6);
      expect(calculator.factorial(4)).toBe(24);
    });
  });
});