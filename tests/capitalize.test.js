import capitalize from '../src/capitalize.js';

test('capitalizes first letter', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('does not change already capitalized word', () => {
  expect(capitalize('Hello')).toBe('Hello');
});

test('returns empty string', () => {
  expect(capitalize('')).toBe('');
});