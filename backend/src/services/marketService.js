const db = require('../config/database');

class MarketService {
  constructor(table) {
    this.table = table;
  }

  async getAll() {
    const { rows } = await db.query(`SELECT * FROM ${this.table} ORDER BY timestamp DESC`);
    return rows;
  }

  async getLatest() {
    const { rows } = await db.query(`SELECT * FROM ${this.table} ORDER BY timestamp DESC LIMIT 1`);
    return rows[0];
  }

  async insert({ name, value, timestamp }) {
    const ts = timestamp || new Date().toISOString();
    const query = `
      INSERT INTO ${this.table} (name, value, timestamp)
      VALUES ($1, $2, $3)
      RETURNING id, name, value, timestamp
    `;
    const { rows } = await db.query(query, [name, value, ts]);
    return rows[0];
  }
}

const emergentes = new MarketService('emergentes');
const vix = new MarketService('vix');
const futuros = new MarketService('futuros');

module.exports = { emergentes, vix, futuros };
