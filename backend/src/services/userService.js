const bcrypt = require('bcrypt');
const db = require('../config/database');

class UserService {
  async create({ name, email, phone, username, password }) {
    const password_hash = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO users (name, email, phone, username, password_hash)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, email, phone, username, created_at
    `;

    const values = [name, email, phone, username, password_hash];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async findByEmailOrUsername(email, username) {
    const query = 'SELECT * FROM users WHERE email = $1 OR username = $2';
    const { rows } = await db.query(query, [email, username]);
    return rows[0];
  }
}

module.exports = new UserService();
