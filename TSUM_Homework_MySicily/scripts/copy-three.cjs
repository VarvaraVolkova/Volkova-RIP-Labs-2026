const fs = require('node:fs');
const path = require('node:path');
const from = path.join(__dirname, '../node_modules/three');
const to = path.join(__dirname, '../public/vendor/three');
for (const part of ['build', 'examples/jsm']) {
    fs.mkdirSync(path.join(to, part), { recursive: true });
    fs.cpSync(path.join(from, part), path.join(to, part), { recursive: true });
}
fs.copyFileSync(path.join(from, 'LICENSE'), path.join(to, 'LICENSE'));
