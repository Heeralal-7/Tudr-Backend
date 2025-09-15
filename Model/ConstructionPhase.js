const { Schema, model } = require("mongoose");

const constructionPhase = new Schema({
  construction: {
    type: String,
    trim: true,
    required: true,
    unique: true
  },
}, {
  timestamps: true
});

module.exports = model("ConstructionPhase1", constructionPhase);