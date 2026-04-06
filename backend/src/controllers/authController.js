const authService = require('../services/authService');

class AuthController {
  async login(req, res) {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ error: 'identifier and password are required' });
    }

    const result = await authService.login(identifier, password);
    if (!result) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    return res.json(result);
  }
}

module.exports = new AuthController();
