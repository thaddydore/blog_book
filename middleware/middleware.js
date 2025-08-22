import dotenv from 'dotenv';

dotenv.config();

const auth = async (req, res, next) => {
	try {
		const user = req.session.user;

		if (!user) throw new Error('unauthorized user');

		req.user = user;

		next();
	} catch (error) {
		res.redirect('/signin');
	}
};

export { auth };
