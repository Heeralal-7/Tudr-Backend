const {Schema, model} = require("mongoose");

const MoverServiceModel = new Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      match: [/.+@.+\..+/, "Please enter a valid email"],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    cityFromId: {
      type: Schema.Types.ObjectId,
      ref: "cityfrom", // Make sure this matches your actual model name
      required: [true, "City From is required"],
    },
    cityToId: {
      type: Schema.Types.ObjectId,
      ref: "cityTo", 
      required: [true, "City To is required"],
    },
    propertySizeId: {
      type: Schema.Types.ObjectId,
      ref: "propertySizeMover", 
      required: [true, "Property Size is required"],
    },
    dateField: {
      type: Date,
      required: [true, "Moving date is required"],
    },
    moverStatus: {
      type: String,
      enum: ['0', '1', '2'],
      default: '0'
    }
  },
  {
    timestamps: true
  }
);

module.exports = model("PackeMoverService", MoverServiceModel);