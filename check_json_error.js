const fs = require('fs');
const readline = require('readline');

async function findJSONError(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    JSON.parse(content);
    console.log('File is valid JSON');
  } catch (e) {
    const errorMsg = e.message;
    console.log('Error:', errorMsg);
    
    // Try to find the line number from the error
    const match = errorMsg.match(/position (\d+)/);
    if (match) {
      const position = parseInt(match[1]);
      const content = fs.readFileSync(filePath, 'utf8');
      const lines = content.substring(0, position).split('\n');
      const lineNum = lines.length;
      const column = lines[lines.length - 1].length;
      
      console.log(`Error around line ${lineNum}, column ${column}`);
      console.log('Context:');
      console.log(lines.slice(-5, -1).join('\n'));
      console.log('---');
      console.log(lines[lines.length - 1]);
      console.log(' '.repeat(column) + '^');
    }
  }
}

findJSONError('/Users/kundanraj/Documents/AI-medical-diagnosis/package-lock.json')
