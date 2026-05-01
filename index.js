const express = require('express');
const Session = require('express-session');

const app = express();

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(
    Session({
        secret: "mySecretKey",
        resave: false,
        saveUninitialized: false,
        cookie: {maxAge: 1000*60*60*24}
    })
);

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('login');
});

app.post('/login', (req, res) => {
    const { username, role } = req.body;

    req.session.username = username;
    req.session.role = role;

    res.render('dashboard', { username: req.session.username, role: req.session.role });
});


app.get('/dashboard', (req, res) => {
    if (!req.session.username || !req.session.role) {
        return res.send('Please log in first');
    }

    res.render('dashboard', { username: req.session.username, role: req.session.role });
});

app.get('/admin', (req, res) => {
    if (!req.session.username || !req.session.role) {
        return res.send('Please log in first');
    }

    if (req.session.role !== 'admin') {
        return res.send('Access denied. You are not an admin.');
    }

    res.render('admin', { username: req.session.username, role: req.session.role });
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.send('Logged out successfully');
});

app.listen(5000, () => {
    console.log('http://localhost:5000');
});