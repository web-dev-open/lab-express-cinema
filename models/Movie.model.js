// models/Movie.model.js
const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const movieSchema = new Schema(
  {
    title: { type: String, required: true },
    director: { type: String, required: true },
    stars: [String],
    image: { type: String },
    description: { type: String },
    showtimes: [String]
  },
  {
    timestamps: true
  }
);

module.exports = model('Movie', movieSchema);