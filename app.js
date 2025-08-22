import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import multer from 'multer';
import { config } from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import session from 'express-session';
import { connectDB } from './config/connectDb.js';
import { userRoute } from './routes/user.js';
import MongoDBStore from 'connect-mongodb-session';
import { articleRoute } from './routes/article.js';
import { auth } from './middleware/middleware.js';
const upload = multer({ dest: 'uploads/' });
const sessionSecret = process.env.SESSION_SECRET;
const DB_URL = process.env.DB_URL;
const myMongoStore = MongoDBStore(session);
import { Article } from './model/user.js';
const store = new myMongoStore({
	uri: DB_URL,
	collection: 'sessions',
});

config();

const port = process.env.PORT || 3000;

const app = express();
connectDB(DB_URL);
const dummyArticles = [
	{
		id: 1,
		title: 'Getting Started with Node.js',
		content:
			'Node.js lets you run JavaScript outside the browser. In this post, we explore how to set it up and run your first server.',
		author: 'Jude',
	},
	{
		id: 2,
		title: 'Understanding Express.js Middleware',
		content:
			'Middleware in Express.js helps you handle requests, responses, and errors effectively. Learn how to build custom middleware.',
		author: 'Sarah',
	},
	{
		id: 3,
		title: "A Beginner's Guide to Handlebars",
		content:
			"Handlebars makes dynamic HTML rendering easy with its clean syntax and built-in helpers. Here's how to get started.",
		author: 'Mark',
	},
	{
		id: 4,
		title: '10 JavaScript Tips for Clean Code',
		content:
			'From variable naming to async handling, here are 10 tips that will help you write cleaner, more maintainable JavaScript.',
		author: 'Jude',
	},
	{
		id: 5,
		title: 'Working with APIs in Node.js',
		content: 'Learn how to fetch, process, and display data from public APIs using Node.js and Express.',
		author: 'Emily',
	},
	{
		id: 6,
		title: 'Async/Await vs Promises in JavaScript',
		content: "Promises are great, but async/await makes asynchronous code look synchronous. Here's when to use each.",
		author: 'David',
	},
	{
		id: 7,
		title: 'Securing Your Express App',
		content: 'Security matters. This post covers how to secure your Express.js app against common vulnerabilities.',
		author: 'Sarah',
	},
	{
		id: 8,
		title: 'Database Integration with MongoDB',
		content:
			"MongoDB pairs perfectly with Node.js for storing and retrieving data. Here's how to integrate it into your app.",
		author: 'Mark',
	},
	{
		id: 9,
		title: 'Deploying Node.js Apps to Heroku',
		content: "Heroku makes deploying Node.js apps simple. We'll walk you through the setup and deployment process.",
		author: 'Emily',
	},
	{
		id: 10,
		title: 'Mastering Git for Developers',
		content: 'Git is essential for version control. Learn branching, merging, and rebasing like a pro.',
		author: 'David',
	},
];

// Middleware function
const logger = (req, res, next) => {
	console.log(`${req.method} ${req.url}`);
	next(); // Pass control to the next handler
};

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	max: 100, // limit each IP to 100 requests per windowMs
});

// Use the middleware in the app
app.use(logger);
// Serve static files from the public directory
app.use(express.static(path.join(process.cwd(), 'public')));
app.use(express.urlencoded({ extended: true }));
app.engine('hbs', engine({ extname: '.hbs' }));
app.set('view engine', 'hbs');
app.set('views', './views');
app.use(morgan('combined'));
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(limiter);
app.use(
	session({
		store,
		name: 'blog_app',
		secret: sessionSecret,
		resave: false,
		saveUninitialized: false,
		cookie: {
			maxAge: 1000 * 60 * 60 * 24 * 7,
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production' ? true : false,
			sameSite: 'strict',
		},
	})
);

// mount the routes
app.use('/api/v1/user', userRoute);
app.use('/api/v1/article', articleRoute);

app.get('/article/create', auth, (req, res) => {
	res.render('article', { user: req.session.user });
});

app.get('/', async (req, res) => {
	try {
		const articles = await Article.find({}).populate('author', 'firstName lastName').exec(); // Convert to plain JavaScript objects

		res.render('home', {
			articles: articles.map(article => ({
				_id: article._id,
				title: article.title,
				content: article.content,
				author: article.author,
			})),
			user: req.session.user,
		});
	} catch (error) {
		console.error('Error fetching articles:', error);
		res.status(500).render('home', {
			articles: [],
			user: req.session.user,
			error: 'Error loading articles',
		});
	}
});

app.post('/submit', (req, res) => {
	res.send('Thank you for your message!');
});

app.put('/profile', upload.single('profilePic'), (req, res) => {
	console.log(req.file); // file info
	res.send('File uploaded successfully!');
});

// render the templates or the views
app.get('/about', (req, res) => {
	const randomTechQuote = getTechQuote();
	res.render('about', { quote: randomTechQuote, user: req.session.user });
});

app.get('/article/:id', async (req, res) => {
	try {
		const article = await Article.findById(req.params.id).select('-author').exec();
		res.render('article', {
			id: req.params.id,
			article,
			user: req.session.user,
		});
	} catch (error) {
		console.error('Error fetching article:', error);
		res.status(500).render('article', {
			id: req.params.id,
			article: null,
			user: req.session.user,
			error: 'Error loading article',
		});
	}
});

app.get('/contact', (req, res) => {
	res.render('contact', { user: req.session.user });
});

app.get('/profile', auth, (req, res) => {
	const user = {
		_id: req.session.user._id,
		email: req.session.user.email,
		firstName: req.session.user.firstName,
		lastName: req.session.user.lastName,
		bio: req.session.user.bio,
	};
	res.render('profile', { user });
});

app.post('/post/create', auth, (req, res) => {
	console.log(req.body);
	res.render('post', { article: req.body, user: req.session.user });
});

app.get('/signin', (req, res) => {
	res.render('signin', { user: req.session.user });
});

app.get('/signup', (req, res) => {
	res.render('signup', { user: req.session.user });
});

function getTechQuote() {
	const quotes = [
		"Code is like humor. When you have to explain it, it's bad.",
		'First, solve the problem. Then, write the code.',
		'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
		'Experience is the name everyone gives to their mistakes.',
		'In a world of algorithms, be a human.',
	];
	const idx = Math.floor(Math.random() * quotes.length);
	return quotes[idx];
}

app.listen(port, () => {
	console.log(`Server running on http://localhost:${port}`);
});
