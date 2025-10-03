const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersPath = path.join(__dirname, '..', 'src', 'data', 'users.json');
const users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));

const saltRounds = 10;

const updatedUsers = users.map(user => {
  if (user.password && !user.password.startsWith('$2a$')) {
    const salt = bcrypt.genSaltSync(saltRounds);
    const hashedPassword = bcrypt.hashSync(user.password, salt);
    return { ...user, password: hashedPassword };
  }
  return user;
});

fs.writeFileSync(usersPath, JSON.stringify(updatedUsers, null, 2));

console.log('Passwords have been hashed and users.json has been updated.');
