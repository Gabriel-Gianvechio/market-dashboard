class HealthController {
  get(req, res) {
    return res.json({ status: 'ok', timestamp: new Date().toISOString() });
  }
}

module.exports = new HealthController();
