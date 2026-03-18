const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src');

const replacements = [
  { search: /#1E1E2F/gi, replace: '#13131A' },
  { search: /#2A2A3D/gi, replace: '#1C1C24' },
  { search: /#C96A2B/gi, replace: '#FF9F43' },
  { search: /#A14D1F/gi, replace: '#E07B22' } // Slightly darker orange for gradients
];

function processDirectory(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.html') || fullPath.endsWith('.css') || fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      replacements.forEach(({ search, replace }) => {
        if (content.match(search)) {
          content = content.replace(search, replace);
          modified = true;
        }
      });
      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated colors in: ${fullPath}`);
      }
    }
  });
}

processDirectory(directoryPath);

// Also process index.html in the root
const rootHtmlPath = path.join(__dirname, 'index.html');
if (fs.existsSync(rootHtmlPath)) {
  let htmlContent = fs.readFileSync(rootHtmlPath, 'utf8');
  let htmlModified = false;
  replacements.forEach(({ search, replace }) => {
    if (htmlContent.match(search)) {
      htmlContent = htmlContent.replace(search, replace);
      htmlModified = true;
    }
  });
  // Replace title
  if (htmlContent.includes('<title>')) {
     htmlContent = htmlContent.replace(/<title>.*<\/title>/i, '<title>GigSaathi Admin</title>');
     htmlModified = true;
  }
  if (htmlModified) {
    fs.writeFileSync(rootHtmlPath, htmlContent, 'utf8');
    console.log(`Updated index.html`);
  }
}
