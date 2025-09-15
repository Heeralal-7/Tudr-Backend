const { Schema, model } = require("mongoose");

const propertyschema = new Schema(
  {
    category: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    squareFit: {
      type: String,
      default: "",
    },
     
    propertyTitle: {
      type: String,
      default: "",
    },
    propertyTypeId: {
      type: Schema.Types.ObjectId,
      ref: "PropertyType"
    },
        
    Description: {
      type: String,
      default: "",
    },
    ExpectedPrice: {
      type: Number,
      required: true,
    },

    MaintenanceCharges: {
      type: String,
      default: "",
    },
    Photo: {
      type: [String],
      default: "",
    },
    Floor: {
      type: Number,
      default: "",
    },
    numberOfRoom: {
      type: Number,
      default: "",
    },
    NumberOfBedroom: {
      type: Number,
      default: "",
    },
    Numberofbathrooms: {
      type: Number,
      default: "",
    },
   
    DateOfconstruction: {
      type: String,
      default: "",
    },
    Address: {
      type: String,
      default: "",
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "userdetails",
    },
    verifyStatus: {
      type: String,
      enum: ["0", "1", "2"],
      default: "0",
    },

    RentalPeriod: {
      type: String,
    },
    Occupacy: {
      type: String,
    },
    CommercialType: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = model("Property", propertyschema);
