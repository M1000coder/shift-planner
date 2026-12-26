import assert from 'node:assert';
import fs from 'node:fs';
assert.ok(fs.readFileSync('index.html','utf8').includes('localStorage'));
assert.ok(fs.existsSync('assets/social-preview.svg'));
console.log('smoke ok');
