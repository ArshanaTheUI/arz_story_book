const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src', 'components');

function walk(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(f => {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full);
    else if (/\.tsx$/.test(f)) {
      let content = fs.readFileSync(full, 'utf8');
      let fixed = content.replace(/^\+\s?/gm, '');
      if (/\.stories\.tsx$/.test(f)) {
        fixed = fixed.replace(/import \{ ([^}]*) \} from '\.\/(.*?)';/gm, (match, imports, source) => {
          const namedImports = imports.split(',').map(s => s.trim());
          const typeImports = namedImports.filter(item => item.endsWith('Props'));
          const valueImports = namedImports.filter(item => !item.endsWith('Props'));
          const valueLine = valueImports.length ? `import { ${valueImports.join(', ')} } from './${source}';\n` : '';
          const typeLine = typeImports.length ? `import type { ${typeImports.join(', ')} } from './${source}';` : '';
          return `${valueLine}${typeLine}`;
        });
      }
      if (fixed !== content) {
        fs.writeFileSync(full, fixed, 'utf8');
        console.log('fixed', full);
      }
    }
  });
}

if (fs.existsSync(root)) walk(root);
console.log('cleanup complete');
