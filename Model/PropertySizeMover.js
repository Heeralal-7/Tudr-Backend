const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const propertySizeMover = new Schema({
    propertySize: {
        type: String,
        default: "",
        required: [true, "Property size is required"],
        unique: true
    }
});

module.exports = model("propertySizeMover", propertySizeMover);