const { Schema, model } = require("mongoose");

const propertyTypeSchema = new Schema({
  propertyType: {
    type: String,
    unique: true
  }
});
module.exports = model("PropertyType", propertyTypeSchema);
