const jwt = require('jsonwebtoken');
var secret = "abcd1234"; 

function generateToken(userId) {
  return jwt.sign({ id: userId }, secret, { expiresIn: '7d' });
}

module.exports = generateToken;
