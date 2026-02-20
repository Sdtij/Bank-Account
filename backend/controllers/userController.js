const User = require('../models/User');

const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('name email balance credits');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({
      message: 'Dashboard data fetched successfully.',
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching dashboard.' });
  }
};

const getBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('balance');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ balance: user.balance });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching balance.' });
  }
};

const getCredits = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('credits');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ credits: user.credits });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching credits.' });
  }
};

module.exports = {
  getDashboard,
  getBalance,
  getCredits,
};
