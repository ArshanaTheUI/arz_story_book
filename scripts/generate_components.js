const fs = require('fs');
const path = require('path');

const components = [
  'Card','Badge','Avatar','Spinner','Tooltip','Divider','Alert','ProgressBar','Tabs','Accordion','Checkbox','RadioButton','SelectDropdown','Textarea','ToggleSwitch','Navbar','Sidebar','Breadcrumb','Pagination','Drawer','Toast','Skeleton','EmptyState','ConfirmationDialog','Container','GridLayout','FlexLayout','DataTable','FileUpload','Stepper','Carousel','Loader'
];

const root = path.join(__dirname, '..', 'src', 'components');
if (!fs.existsSync(root)) fs.mkdirSync(root, { recursive: true });

function pascal(name) {
  return name.replace(/(?:-|_|\s)+(.)?/g, (_, c) => c ? c.toUpperCase() : '').replace(/^(.)/, s => s.toUpperCase());
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content, { encoding: 'utf8' });
  console.log('created', filePath);
}

components.forEach((rawName) => {
  const name = pascal(rawName);
  const folder = path.join(root, name);
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });

  const componentTsx = `import React from 'react';\nimport './${name}.css';\n\nexport interface ${name}Props {\n  children?: React.ReactNode;\n  className?: string;\n  style?: React.CSSProperties;\n}\n\nexport const ${name}: React.FC<${name}Props> = ({ children, className = '', style }) => {\n  return (\n    <div className={\"arz-${name.toLowerCase()} \" + className} style={style}>\n      {children}\n    </div>\n  );\n};\n\nexport default ${name};\n`;

  const css = `/* ${name} styles */\n.arz-${name.toLowerCase()} {\n  padding: 12px;\n  border-radius: 8px;\n  background: #fff;\n  box-shadow: 0 4px 12px rgba(16,24,40,0.06);\n  color: #111827;\n  font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;\n}\n`;

  const stories = `import React from 'react';\nimport { Meta, Story } from '@storybook/react';\nimport { ${name} } from './${name}';\nimport type { ${name}Props } from './${name}';\n\nexport default {\n  title: 'Components/${name}',\n  component: ${name},\n  argTypes: {\n    children: { control: 'text' },\n    className: { control: 'text' }\n  }\n} as Meta<typeof ${name}>;\n\nconst Template: Story<${name}Props> = (args) => <${name} {...args} />;\n\nexport const Default = Template.bind({});\nDefault.args = { children: '${name} content' };\n\nexport const Variants = Template.bind({});\nVariants.args = { children: '${name} variant', className: '' };\n`;

  const indexTs = `export { ${name} } from './${name}';\nexport type { ${name}Props } from './${name}';\n`;

  writeFile(path.join(folder, `${name}.tsx`), componentTsx);
  writeFile(path.join(folder, `${name}.css`), css);
  writeFile(path.join(folder, `${name}.stories.tsx`), stories);
  writeFile(path.join(folder, `index.ts`), indexTs);
});

// create root index file that re-exports everything
const rootIndex = components.map((n) => {
  const name = pascal(n);
  return `export * from './${name}';`;
}).join('\n');

writeFile(path.join(root, 'index.ts'), rootIndex + '\n');

// Update src/index.ts to export all components (idempotent)
const mainIndex = path.join(__dirname, '..', 'src', 'index.ts');
if (fs.existsSync(mainIndex)) {
  let content = fs.readFileSync(mainIndex, 'utf8');
  if (!content.includes("./components")) {
    content = `export * from './components';\n` + content;
    fs.writeFileSync(mainIndex, content, 'utf8');
    console.log('updated', mainIndex);
  }
} else {
  writeFile(mainIndex, "export * from './components';\n");
}

console.log('Component scaffolding complete. Run `npm run storybook` to view stories after installing dependencies.');
