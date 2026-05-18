const fs = require('fs');
const path = 'public/tearable/tearable.js';
const code = fs.readFileSync(path, 'utf8');

const targets = [
  'parent.document',
  'window.parent',
  'top.document',
  '"h1"', "'h1'",
  '"p"', "'p'",
  '"button"', "'button'",
  'getElementsByTagName',
  'tagName'
];

for (const t of targets) {
  let idx = code.indexOf(t);
  if (idx !== -1) {
    console.log(`Found target "${t}" at ${idx}:`);
    console.log(code.substring(Math.max(0, idx - 100), Math.min(code.length, idx + 100)));
    console.log('--------------------------------------------------');
  }
}
