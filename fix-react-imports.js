const fs = require('fs');
const path = require('path');

const srcDir = './src';

function addReactImport(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Check if React import already exists
  if (content.includes('import React from')) {
    return;
  }
  
  // Add React import at the beginning
  const newContent = `import React from 'react';\n${content}`;
  fs.writeFileSync(filePath, newContent, 'utf-8');
  console.log(`Fixed: ${filePath}`);
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      addReactImport(filePath);
    }
  });
}

walkDir(srcDir);
console.log('Done!');