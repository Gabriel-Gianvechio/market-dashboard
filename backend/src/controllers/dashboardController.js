class DashboardController {
  async get(req, res) {
    return res.json({
      message: `Welcome, ${req.username}!`,
      userId: req.userId,
      data: ['This is protected data', 'More secret info', 'User stats go here'],
    });
  }
}

module.exports = new DashboardController();
