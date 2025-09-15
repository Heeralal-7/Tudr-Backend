const { Schema, model } = require("mongoose");

const cityTo = Schema({
    toCity: {
        type: String,
        default: "",
        required: [true, 'cityFrom selection is required'],
        unique: true 
      }
});
 
module.exports = model("cityTo",cityTo)
