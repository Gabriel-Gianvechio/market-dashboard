const userService = require('../services/userService');

class UserController {
  async create(req, res) {
    try {
      const { name, email, phone, username, password } = req.body;

      if (!name || !email || !phone || !username || !password) {
        return res.status(400).json({ error: 'All fields are required: name, email, phone, username, password' });
      }

      const exists = await userService.findByEmailOrUsername(email, username);
      if (exists) {
        const field = exists.email === email ? 'email' : 'username';
        return res.status(409).json({ error: `${field} already exists` });
      }

      const user = await userService.create({ name, email, phone, username, password });
      return res.status(201).json(user);
    } catch (err) {
      console.error('Create user error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new UserController();
