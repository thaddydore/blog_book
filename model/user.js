import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
		},

		firstName: {
			type: String,
			trim: true,
			default: '',
		},

		lastName: {
			type: String,
			trim: true,
			default: '',
		},

		password: {
			type: String,
		},

		bio: {
			type: String,
			trim: true,
			default: null,
		},
	},
	{ timestamps: true }
);

const articleSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true,
		trim: true,
	},
	content: {
		type: String,
		trim: true,
		required: true,
	},
	author: {
		type: mongoose.Schema.ObjectId,
		ref: 'User',
		required: true,
	},
});

const User = mongoose.model('User', userSchema);
const Article = mongoose.model('Article', articleSchema);

export { User, Article };
