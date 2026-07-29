import caesarCipher from '../src/caesarCipher.js';

describe('Caesar Cipher', () => {
  test('shifts letters', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  test('wraps alphabet', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('keeps punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });

  test('supports negative shifts', () => {
    expect(caesarCipher('def', -3)).toBe('abc');
  });
});