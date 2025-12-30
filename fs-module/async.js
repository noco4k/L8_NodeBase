const fs = require('fs').promises;

async function writeFileAsync(filePath, data) {
  await fs.writeFile(filePath, data);
}

async function readFileAsync(filePath) {
  return await fs.readFile(filePath, 'utf-8');
}

async function deleteFileAsync(filePath) {
  await fs.unlink(filePath);
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  deleteFileAsync
};
