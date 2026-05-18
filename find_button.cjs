const fs = require('fs');
const code = fs.readFileSync('public/tearable/tearable.js', 'utf8');

// Find all indices of '"button"' or "'button'" or `button`
let pos = 0;
const targets = ['"button"', "'button'"];
for (const target of targets) {
  let idx = code.indexOf(target);
  while (idx !== -1) {
    console.log(`Found ${target} at ${idx}:`);
    console.log(code.substring(Math.max(0, idx - 150), Math.min(code.length, idx + 150)));
    console.log("--------------------------------------------------");
    idx = code.indexOf(target, idx + 1);
  }
}
