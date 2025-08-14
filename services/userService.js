
const User = require('../model/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.registerUser = async (data) => {
	const user = new User(data);
	await user.save();
	const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
	return { user, token };
};

exports.loginUser = async ({ email, password }) => {
	const user = await User.findOne({ email });
	if (!user || !(await bcrypt.compare(password, user.password))) {
		const error = new Error('Invalid login credentials');
		error.status = 401;
		throw error;
	}
	const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
	return { user, token };
};
