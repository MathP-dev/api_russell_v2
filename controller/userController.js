
const userService = require('../services/userService');

// Register a new user
exports.registerUser = async (req, res) => {
  try {
    const { user, token } = await userService.registerUser(req.body);
    res.status(201).send({ user, token });
  } catch (error) {
    res.status(400).send(error);
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { user, token } = await userService.loginUser(req.body);

    // Si c'est une requête API (Accept: application/json), retourner JSON
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(200).json({ user, token });
    }

    // Sinon, comportement web normal avec cookie et redirection
    res.cookie('token', token, { httpOnly: true });
    console.log('Login successful, token stored in cookie');
    res.redirect('/dashboard');
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).send(error);
  }
};

// Get user profile
exports.getUserProfile = async (req, res) => {
  res.send(req.user);
};
