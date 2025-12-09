/**
 * Simple test for toggle logic
 * Run with: node src/utils/toggle.test.ts (after compiling) or add to test suite
 */

export {};

function toggleSession(
  sessionId: string,
  toggledSet: Set<string>,
  originalCompleted: boolean
): boolean {
  const isToggled = toggledSet.has(sessionId);
  return isToggled ? !originalCompleted : originalCompleted;
}

console.log('Testing toggle logic...');

// Test case 1: Original false, toggle once
let toggled = new Set<string>();
let result1 = toggleSession('s1', toggled, false);
console.log('Original false, not toggled:', result1); // Expected: false
toggled.add('s1');
result1 = toggleSession('s1', toggled, false);
console.log('Original false, toggled once:', result1); // Expected: true
toggled.delete('s1');
result1 = toggleSession('s1', toggled, false);
console.log('Original false, toggled twice:', result1); // Expected: false

// Test case 2: Original true, toggle once
toggled = new Set<string>();
let result2 = toggleSession('s2', toggled, true);
console.log('Original true, not toggled:', result2); // Expected: true
toggled.add('s2');
result2 = toggleSession('s2', toggled, true);
console.log('Original true, toggled once:', result2); // Expected: false
toggled.delete('s2');
result2 = toggleSession('s2', toggled, true);
console.log('Original true, toggled twice:', result2); // Expected: true

const test1Pass = result1 === false;
const test2Pass = result2 === true;

console.log('Toggle test:', test1Pass && test2Pass ? 'PASS' : 'FAIL');

