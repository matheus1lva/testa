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
      expect(calculator.add(10, -5)).toBe(5);
    });

    it('should add zero', () => {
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

    it('should handle negative results', () => {
      expect(calculator.subtract(3, 10)).toBe(-7);
    });

    it('should subtract zero', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('should multiply negative numbers', () => {
      expect(calculator.multiply(-4, -5)).toBe(20);
    });

    it('should multiply positive and negative numbers', () => {
      expect(calculator.multiply(4, -5)).toBe(-20);
    });

    it('should multiply by zero', () => {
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
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    it('should handle decimal results', () => {
      expect(calculator.divide(5, 2)).toBe(2.5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Division by zero is not allowed');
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

    it('should calculate power with decimal exponent', () => {
      expect(calculator.power(4, 0.5)).toBe(2);
    });

    it('should calculate power with negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root of positive numbers', () => {
      expect(calculator.sqrt(16)).toBe(4);
    });

    it('should calculate square root of zero', () => {
      expect(calculator.sqrt(0)).toBe(0);
    });

    it('should calculate square root of decimal numbers', () => {
      expect(calculator.sqrt(2.25)).toBe(1.5);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.sqrt(-1)).toThrow('Cannot calculate square root of negative number');
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of zero', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    it('should calculate factorial of one', () => {
      expect(calculator.factorial(1)).toBe(1);
    });

    it('should calculate factorial of positive numbers', () => {
      expect(calculator.factorial(5)).toBe(120);
    });

    it('should calculate factorial of small numbers', () => {
      expect(calculator.factorial(3)).toBe(6);
      expect(calculator.factorial(4)).toBe(24);
    });

    it('should calculate factorial of larger numbers', () => {
      expect(calculator.factorial(6)).toBe(720);
      expect(calculator.factorial(7)).toBe(5040);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });
  });
});