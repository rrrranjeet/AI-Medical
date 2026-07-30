const fs = require('fs');
const path = require('path');

function validateJSON(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    JSON.parse(content);
    return { valid: true, file: filePath };
  } catch (e) {
    return { valid: false, file: filePath, error: e.message };
  }
}

const jsonFiles = [];
function findJSONFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.git')) {
        findJSONFiles(fullPath);
      }
    } else if (file.endsWith('.json')) {
      jsonFiles.push(fullPath);
    }
  }
}

findJSONFiles('/Users/kundanraj/Documents/AI-medical-diagnosis');

let invalidFiles = [];
for (const file of jsonFiles) {
  const result = validateJSON(file);
  if (!result.valid) {
    invalidFiles.push(result);
  }
}

if (invalidFiles.length > 0) {
  console.log('INVALID JSON FILES FOUND:');
  for (const f of invalidFiles) {
    console.log('File:', f.file);
    console.log('Error:', f.error);
    
    // Try to show the problematic content
    const content = fs.readFileSync(f.file, 'utf8');
    const lines = content.split('\n');
    console.log('Content around error:');
    console.log(lines.slice(Math.max(0, lines.length - 5), lines.length).join('\n'));
    console.log('---');
  }
} else {
  console.log('All JSON files are valid');
  console.log('Total files checked:', jsonFiles.length);
}

// Also search for potential JSON-like patterns in JS files
console.log('\nChecking for potential JSON errors in JS files...');
function findJSFiles(dir) {
  const jsFiles = [];
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.git')) {
        jsFiles.push(...findJSFiles(fullPath));
      }
    } else if (file.endsWith('.js') && !file.includes('.min.')) {
      jsFiles.push(fullPath);
    }
  }
  return jsFiles;
}

const jsFiles = findJSFiles('/Users/kundanraj/Documents/AI-medical-diagnosis');
for (const jsFile of jsFiles) {
  const content = fs.readFileSync(jsFile, 'utf8');
  // Look for JSON.parse() calls and validate them
  const jsonParseMatches = content.match(/JSON\.parse\(['"]([^'"]*)['"]\)/g);
  if (jsonParseMatches) {
    for (const match of jsonParseMatches) {
      try {
        const jsonString = match.match(/JSON\.parse\(['"]([^'"]*)['"]\)/)[1];
        JSON.parse(jsonString);
      } catch (e) {
        console.log('Potential JSON error in:', jsFile);
        console.log('Match:', match);
        console.log('Error:', e.message);
      }
    }
  }
}
