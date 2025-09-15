const {Schema,model} = require("mongoose");

const userserviceschema = Schema({
    
     userId: {
    type: Schema.Types.ObjectId,
    ref: "userdetails",
  },
  ServiceId: {
    type: Schema.Types.ObjectId,
    ref: "Service",
  },
  ServiceScopeId: {
    type: Schema.Types.ObjectId,
    ref: "ServiceScope",
  },
  name: {
    type: String,
    default: "",
  },
  email: {
    type: String,
    default: "",
  },
  Phone: {
    type: Number,
    default: "",
  },
  Address: {
    type: String,
    default: "",
  },
  date: {
    type: String,
    default: "",
  },
  Description: {
    type: String,
    default: "",
  },
  PropertySize: {
    type: String,
    default: "",
  },
  AdditionalOptions: {
    type: [String], // ✅ FIXED: Now accepts array
    default: [],
  },
  ServiceFrequency: {
    type: String,
    default: "",
  },
  EstimatedTotal: {
    type: String,
    default: "",
  },
  serviceStatus: {
    type: String,
    enum: ['0', '1', '2'],
    default: '0'
}
},{ timestamps: true });



module.exports = model("userService",userserviceschema)