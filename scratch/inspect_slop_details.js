const fs = require('fs');

function examine(file, regexes) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    regexes.forEach(r => {
      if (r.test(l)) {
        console.log(`${file}:${i + 1}: ${l.trim()}`);
      }
    });
  });
}

console.log('--- Backdrop filter ---');
examine('interfaces/landing/landing.css', [/backdrop-filter/i]);
examine('styles/components.css', [/backdrop-filter/i]);
examine('styles/shell.css', [/backdrop-filter/i]);

console.log('\n--- Glowing box shadows ---');
examine('interfaces/office-config/office-config.css', [/box-shadow:[^;]*0\s+0/i]);
examine('interfaces/super-admin/index.js', [/box-shadow:[^;]*0\s+0/i]);
examine('styles/components.css', [/box-shadow:[^;]*0\s+0/i]);
examine('styles/shell.css', [/box-shadow:[^;]*0\s+0/i]);

console.log('\n--- Linear gradients ---');
examine('interfaces/office-config/office-config.css', [/linear-gradient/i]);

console.log('\n--- Emojis ---');
examine('interfaces/office-config/index.js', [/([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])/gu]);
examine('interfaces/office-config/invoice-templates.js', [/([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])/gu]);
examine('interfaces/platform/tenants.js', [/([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])/gu]);

console.log('\n--- Uppercase & Letter Spacing ---');
examine('interfaces/office-config/office-config.css', [/text-transform:\s*uppercase/i, /letter-spacing/i]);
examine('interfaces/platform/tenants.js', [/text-transform:\s*uppercase/i]);
