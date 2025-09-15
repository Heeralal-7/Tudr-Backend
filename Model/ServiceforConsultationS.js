const { Schema, model } = require("mongoose");

const serviceConsultSchema = Schema({
  service: {
    type: String,
    default: ""
  },
});
 
module.exports = model("consultantservice",serviceConsultSchema)
