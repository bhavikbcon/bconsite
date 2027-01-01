// Renders src/pages/*.js into static HTML files in bcon-site/.
const fs = require('fs');
const path = require('path');
const layout = require('./src/layout');
const dir = path.join(__dirname, 'src/pages');
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) {
  const file = f.replace('.js', '.html');
  fs.writeFileSync(path.join(__dirname, 'bcon-site', file), layout({ file, ...require(path.join(dir, f)) }));
  console.log('built', file);
}
