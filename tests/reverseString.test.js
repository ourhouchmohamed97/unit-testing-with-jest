import reverseString from '../src/reverseString.js';

test('reverses string', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('reverses one character', () => {
  expect(reverseString('a')).toBe('a');
});

test('reverses empty string', () => {
  expect(reverseString('')).toBe('');
});