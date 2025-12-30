const loadData = require('./custom-modules/loader');
const sortStrings = require('./custom-modules/sortStrings');
const fs = require('./custom-modules/fileSystem');
const bcrypt = require('bcrypt');

(async () => {
  console.log('BCRYPT TEST');
  const passwords = Array.from({ length: 13 }, (_, i) => `password${i}`);

  for (const pass of passwords) {
    const start = Date.now();
    await bcrypt.hash(pass, 10);
    console.log(`${pass} → ${Date.now() - start}ms`);
  }

  console.log('USERS LOAD');
  const users = await loadData('https://jsonplaceholder.typicode.com/users');

  const names = users.data.map(u => u.name);
  const emails = users.data.map(u => u.email);

  const sortedNames = sortStrings(names);

  fs.createDirSync('users');
  fs.writeFileSyncCustom('users/names.txt', sortedNames.join('\n'));
  fs.writeFileSyncCustom('users/emails.txt', emails.join('\n'));

  console.log('Файлы users/names.txt и users/emails.txt созданы');
})();
