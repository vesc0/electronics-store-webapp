const express = require('express');
const router = express.Router();
const authAdmin = require('../middlewares/authAdminMiddleware');
const adminService = require('../services/adminService');

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const token = await adminService.login(email, password);

    // Set the JWT token in an HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 8 * 60 * 60 * 1000, // 8 hours
    });

    res.json({ message: 'Login successful' });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
  res.json({ message: 'Logged out successfully' });
});

router.get('/admin', authAdmin, (req, res) => {
  res.send('Welcome to the admin page!');
});

router.get('/analytics', authAdmin, async (req, res, next) => {
  try {
    const analytics = await adminService.getAnalytics();
    res.json(analytics);
  } catch (error) {
    next(error);
  }
});

module.exports = router;