const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    director: {
        type: String,
        required: true
    },

    genre: String
});

module.exports = mongoose.model('Movie', movieSchema);