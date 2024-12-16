const express = require('express');
const hbs = require('hbs');
const path = require('path');

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const indexRouter = require('./routes/index');
const moviesRouter = require('./routes/movies');

app.use('/', indexRouter);
app.use('/movies', moviesRouter);

module.exports = app;


