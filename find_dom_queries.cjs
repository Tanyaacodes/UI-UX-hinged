const fs = require('fs');
const path = 'public/tearable/tearable.js';
const code = fs.readFileSync(path, 'utf8');

const queries = ['h1', 'p', 'button', 'parent', 'top', 'content'];
for (const q of queries) {
  let idx = code.indexOf(q);
  console.log(`Searching for "${q}":`);
  let count = 0;
  while (idx !== -1 && count < 5) {
    console.log(`  Found at ${idx}:`, code.substring(Math.max(0, idx - 50), Math.min(code.length, idx + 80)));
    idx = code.indexOf(q, idx + 1);
    count++;
  }
}
