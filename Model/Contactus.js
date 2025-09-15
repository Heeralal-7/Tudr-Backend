const { Schema, model } = require("mongoose");

const contactusSchema = new Schema({
  FirstName: {
    type: String,
    default: "",
    require :true,
  },
  LastName: {
    type: String,
    default: "",
        require :true,

  },
  email: {
    type: String,
    default: "",
        require :true,

  },
  Phone: {
    type: String,
    default: "",
        require :true,

  },
  Message: {
    type: String,
    default: "",
        require :true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "userdetails",
  },
    AdminId: {
    type: Schema.Types.ObjectId,
    ref: "Admin",
  },
  
    AdminMassage:{
      type:String,
      default:""
    }
  

},{ timestamps: true });

module.exports = model("contactus", contactusSchema);
  