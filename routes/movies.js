const express = require('express');

const router = express.Router();

const Movie = require('../models/Movie');


// GET all movies
router.get('/', async (req, res) => {

    const movies = await Movie.find();

    res.json(movies);
});


// POST movie
router.post('/', async (req, res) => {

    const movie = new Movie(req.body);

    const savedMovie = await movie.save();

    res.json(savedMovie);
});


// DELETE movie
router.delete('/:id', async (req, res) => {

    await Movie.findByIdAndDelete(req.params.id);

    res.json({ message: 'Movie Deleted' });
});

module.exports = router;
