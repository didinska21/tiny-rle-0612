f = require('fs'), n = f.globSync('/input/*')[0],
f.writeFileSync(n.replace(/in/g, 'out'), f.readFileSync(n, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, s => s.length + s[0]))
