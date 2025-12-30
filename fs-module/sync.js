const fs = require('fs');
const path = require('path');

function writeFileSyncCustom(filePath, data) {
  fs.writeFileSync(filePath, data);
}

function readFileSyncCustom(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

function replaceFileSyncCustom(filePath, data) {
  fs.writeFileSync(filePath, data);
}

function clearFileSyncCustom(filePath) {
  fs.writeFileSync(filePath, '');
}

function removeNoiseSync(filePath) {
  let data = fs.readFileSync(filePath, 'utf-8');
  data = data.replace(/[0-9]/g, '').toLowerCase();
  fs.writeFileSync(filePath, data);
}

function copyFileSyncCustom(src, dest) {
  fs.copyFileSync(src, dest);
}

function createDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath);
}

function deleteDirSync(dirPath) {
  if (fs.existsSync(dirPath)) fs.rmSync(dirPath, { recursive: true });
}

module.exports = {
  writeFileSyncCustom,
  readFileSyncCustom,
  replaceFileSyncCustom,
  clearFileSyncCustom,
  removeNoiseSync,
  copyFileSyncCustom,
  createDirSync,
  deleteDirSync
};
