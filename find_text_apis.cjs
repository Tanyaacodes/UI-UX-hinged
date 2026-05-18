const fs = require('fs');
const path = 'public/tearable/tearable.js';
const code = fs.readFileSync(path, 'utf8');

const targets = [
  'textContent',
  'innerText',
  'innerHTML',
  'text',
  'title',
  'h1',
  'p',
  'button'
];

for (const t of targets) {
  let idx = code.indexOf(t);
  let count = 0;
  while (idx !== -1 && count < 3) {
    console.log(`Found "${t}" at ${idx}:`);
    console.log(code.substring(Math.max(0, idx - 50), Math.min(code.length, idx + 100)));
    console.log('--------------------------------------------------');
    idx = code.indexOf(t, idx + 1);
    count++;
  }
}
