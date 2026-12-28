const { calculateSimpleInterest } = require('../script');

describe('Simple Interest Calculator', () => {
  it('calculates simple interest accurately for positive numbers', () => {
    expect(calculateSimpleInterest(1000, 5, 2)).toBe(100);
  });

  it('returns 0 when given invalid non-numeric inputs', () => {
    expect(calculateSimpleInterest('abc', 5, 2)).toBe(0);
  });
});
