const bcrypt = require('bcryptjs');

const username = 'alice';
const password = 'ExamplePassword123';
const hash = bcrypt.hashSync(password, 10);

console.log(`INSERT INTO user(username, password) VALUES
    ('${username}', '${hash}');`);