const { Schema, model } = require("mongoose");

const cityFrom = Schema({
    fromCity: {
        type: String,
        default: "",
        required: [true, 'cityFrom selection is required'],
        unique: true 
      }
});
 
module.exports = model("cityfrom",cityFrom)
