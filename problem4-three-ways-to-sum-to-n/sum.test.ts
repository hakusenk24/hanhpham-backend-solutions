import { sumToNA, sumToNB, sumToNC } from "./sum";

describe("Sum to N implementations", () => {
  const testCases = [
    { input: 5, expected: 15 }, // Positive numbers
    { input: 1, expected: 1 }, // Small numbers
    { input: 0, expected: 0 }, // Zero
    { input: 10, expected: 55 }, // Larger numbers
  ];

  describe("sumToNA (Iterative)", () => {
    testCases.forEach(({ input, expected }) => {
      test(`should return ${expected} for n = ${input}`, () => {
        expect(sumToNA(input)).toBe(expected);
      });
    });
  });

  describe("sumToNB (Mathematical)", () => {
    testCases.forEach(({ input, expected }) => {
      test(`should return ${expected} for n = ${input}`, () => {
        expect(sumToNB(input)).toBe(expected);
      });
    });
  });

  describe("sumToNC (Recursive)", () => {
    testCases.forEach(({ input, expected }) => {
      test(`should return ${expected} for n = ${input}`, () => {
        expect(sumToNC(input)).toBe(expected);
      });
    });
  });
});
