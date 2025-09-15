const { Schema, model, models } = require("mongoose");

const userSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String },

   
    phone: { type: Number },
    token: { type: String },
    profilepicture: {type:[String]},
    Address:{
      type:String,
      default:""
    }
  },
  { timestamps: true }
);

// Prevent OverwriteModelError
module.exports = models.userdetails || model("userdetails", userSchema);
