const User = require('../models/user');

exports.updatePreferences = async (req, res) => {
  try {
    const { email, preferences } = req.body;
    const user = await User.findOneAndUpdate({ email }, { preferences }, { new: true });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    res.json({ msg: 'Preferences updated', preferences: user.preferences });
  } catch (err) {
    res.status(500).json({ msg: 'Update failed', error: err.message });
  }
};
