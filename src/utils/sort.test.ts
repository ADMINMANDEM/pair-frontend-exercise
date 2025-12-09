/**
 * Simple test for stable sort logic
 * Run with: node src/utils/sort.test.ts (after compiling) or add to test suite
 */

export {};

interface TestItem {
  id: string;
  popularity: number;
}

function stableSort(items: TestItem[], direction: 'asc' | 'desc'): TestItem[] {
  const sorted = [...items];
  sorted.sort((a, b) => {
    if (a.popularity !== b.popularity) {
      return direction === 'desc' ? b.popularity - a.popularity : a.popularity - b.popularity;
    }
    const indexA = items.indexOf(a);
    const indexB = items.indexOf(b);
    return indexA - indexB;
  });
  return sorted;
}

// Test data: items with same popularity should maintain order
const testItems: TestItem[] = [
  { id: 'a', popularity: 100 },
  { id: 'b', popularity: 200 },
  { id: 'c', popularity: 100 }, // Same as 'a'
  { id: 'd', popularity: 150 },
];

console.log('Testing stable sort...');

// Test descending sort
const descResult = stableSort(testItems, 'desc');
console.log('Descending:', descResult.map((i) => i.id).join(', '));
// Expected: b, d, a, c (a and c maintain relative order)

// Test ascending sort
const ascResult = stableSort(testItems, 'asc');
console.log('Ascending:', ascResult.map((i) => i.id).join(', '));
// Expected: a, c, d, b (a and c maintain relative order)

// Verify stability: items with same popularity maintain relative order
const samePopularity = testItems.filter((i) => i.popularity === 100);
const descSame = descResult.filter((i) => i.popularity === 100);
const ascSame = ascResult.filter((i) => i.popularity === 100);

console.log('Original order for popularity 100:', samePopularity.map((i) => i.id).join(', '));
console.log('Desc order for popularity 100:', descSame.map((i) => i.id).join(', '));
console.log('Asc order for popularity 100:', ascSame.map((i) => i.id).join(', '));

const descStable = descSame[0].id === 'a' && descSame[1].id === 'c';
const ascStable = ascSame[0].id === 'a' && ascSame[1].id === 'c';

console.log('Stable sort test:', descStable && ascStable ? 'PASS' : 'FAIL');

