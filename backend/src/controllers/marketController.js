const marketService = require('../services/marketService');

const registry = {
  emergentes: marketService.emergentes,
  vix: marketService.vix,
  futuros: marketService.futuros,
};

class MarketController {
  list(table) {
    return async (req, res) => {
      try {
        const data = await registry[table].getAll();
        return res.json(data);
      } catch (err) {
        console.error(`Error listing ${table}:`, err);
        return res.status(500).json({ error: 'Internal server error' });
      }
    };
  }

  latest(table) {
    return async (req, res) => {
      try {
        const data = await registry[table].getLatest();
        if (!data) return res.status(404).json({ error: 'No data found' });
        return res.json(data);
      } catch (err) {
        console.error(`Error getting latest ${table}:`, err);
        return res.status(500).json({ error: 'Internal server error' });
      }
    };
  }
}

module.exports = new MarketController();
