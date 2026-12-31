const fs = require('fs');
const path = require('path');
module.exports = {
  title: "BCON — India's First Architect-Led 3D Printing Revolution",
  description: 'BCON pioneers sustainable, 3D-printed infrastructure for India: faster, climate-responsive construction led by architects.',
  body: fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'),
};
