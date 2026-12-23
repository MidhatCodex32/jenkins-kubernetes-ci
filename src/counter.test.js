import { describe, it, expect } from 'vitest';
import { increment, decrement, reset } from './counter.js';

describe('Counter Unit Tests', () => {
  it('should increment the counter', () => {
    expect(increment(5)).toBe(6);
  });

  it('should decrement the counter', () => {
    expect(decrement(5)).toBe(4);
  });

  it('should not allow negative values', () => {
    expect(decrement(0)).toBe(0);
  });

  it('should reset the counter', () => {
    expect(reset()).toBe(0);
  });
});