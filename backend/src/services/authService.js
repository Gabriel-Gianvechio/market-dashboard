const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

class AuthService {
  async login(identifier, password) {
    const query = 'SELECT * FROM users WHERE email = $1 OR username = $1';
    const { rows } = await db.query(query, [identifier]);

    if (!rows[0]) return null;

    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) return null;

    const token = jwt.sign(
      { sub: rows[0].id, username: rows[0].username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return {
      id: rows[0].id,
      name: rows[0].name,
      email: rows[0].email,
      username: rows[0].username,
      token,
    };
  }
}

module.exports = new AuthService();
