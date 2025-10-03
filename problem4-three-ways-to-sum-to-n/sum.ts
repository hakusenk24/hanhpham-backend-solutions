/**
 * Three different implementations of a function to calculate sum from 1 to n
 */

/**
 * Iterative approach using a loop
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function sumToNA(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

/**
 * Mathematical approach using arithmetic series formula
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
function sumToNB(n: number): number {
  return (n * (n + 1)) / 2;
}

/**
 * Recursive approach
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function sumToNC(n: number): number {
  if (n <= 1) return n;
  return n + sumToNC(n - 1);
}

export { sumToNA, sumToNB, sumToNC };
