import calculator from '../src/calculator.js';

describe('Calculator', () => {
  test('adds numbers', () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test('subtracts numbers', () => {
    expect(calculator.subtract(5, 3)).toBe(2);
  });

  test('multiplies numbers', () => {
    expect(calculator.multiply(4, 5)).toBe(20);
  });

  test('divides numbers', () => {
    expect(calculator.divide(20, 5)).toBe(4);
  });

  test('throws on divide by zero', () => {
    expect(() => calculator.divide(5, 0)).toThrow();
  });
});