const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const item of fs.readdirSync(dir)) {
    if (item.startsWith('.') || item === 'node_modules' || item === 'scratch') continue;
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) files = files.concat(walk(full));
    else if (/\.(css|js|html)$/.test(item)) files.push(full);
  }
  return files;
}

const files = walk('.');
const patterns = [
  { name: 'backdrop-filter (glassmorphism)', regex: /backdrop-filter/gi },
  { name: 'glowing box-shadow (0 0 Xpx)', regex: /box-shadow:[^;]*0\s+0\s+\d+px/gi },
  { name: 'linear-gradient (gradients on surfaces/buttons)', regex: /linear-gradient\([^)]+\)/gi },
  { name: 'transition: all (catch-all transitions)', regex: /transition:\s*all/gi },
  { name: 'letter-spacing wide tracking (0.05em+ or 1px+)', regex: /letter-spacing:\s*(0\.[0-9]+em|[1-9]px)/gi },
  { name: 'uppercase tracked labels', regex: /text-transform:\s*uppercase/gi },
  { name: 'emojis in UI code', regex: /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu },
  { name: 'greeting / hype copy (Welcome back, Supercharge, etc)', regex: /welcome back|supercharge|seamless|magic|revolutionize|game-changing/gi }
];

console.log('Auditing ' + files.length + ' files...\n');
patterns.forEach(p => {
  let count = 0;
  const found = [];
  files.forEach(f => {
    const content = fs.readFileSync(f, 'utf8');
    const m = content.match(p.regex);
    if (m) {
      count += m.length;
      found.push(f + ' (' + m.length + ')');
    }
  });
  console.log('=== ' + p.name + ': ' + count + ' matches ===');
  found.slice(0, 10).forEach(item => console.log('  ' + item));
  console.log('');
});
