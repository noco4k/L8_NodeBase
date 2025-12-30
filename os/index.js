const os = require('os');

function getOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память (GB):', (os.freemem() / 1024 ** 3).toFixed(2));
  console.log('Главная директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

function checkMemory() {
  return os.freemem() / 1024 ** 3 > 4;
}

function secureOSInfo() {
  if (process.env.MODE === 'admin') {
    getOSInfo();
  } else {
    console.log('Недостаточно прав доступа');
  }
}

module.exports = {
  getOSInfo,
  checkMemory,
  secureOSInfo
};