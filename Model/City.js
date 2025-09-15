const { Schema, model } = require("mongoose");

const citySchema = new Schema(
  {
    city: {
      type: String,
      unique: true,
      default: "",
      required: [true, "City is required"],
      trim: true,
    },
  },
  { timestamps: true } 
);

module.exports = model("City", citySchema);
