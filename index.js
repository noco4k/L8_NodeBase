require('dotenv').config();

console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('№ по списку:', process.env.LIST_NUMBER);
console.log('MODE:', process.env.MODE);

const osModule = require('./os');
osModule.secureOSInfo();

require('./use');
