const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie.model');

router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.render('movies', { movies }); // movies.hbs
  } catch (error) {
    console.error(error);
  }
});

router.get('/movie/:id', async (req, res) => {
    try {
      const movie = await Movie.findById(req.params.id);
      res.render('movie-details', { movie }); // movie-details.hbs
    } catch (error) {
      console.error(error);
    }
  });
  
module.exports = router;