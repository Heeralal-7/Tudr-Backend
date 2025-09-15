const { Schema, model } = require("mongoose");

const aboutUsSchema = Schema({
     WhoisTrust: { type: [String], default: "" },
     Whatwedo: {type: [String], default: ""},
     WhatPaymentMethod: {type: [String], default: ""},
     ModifiCancelOrder: {type: [String], default: ""},
     HowTrackOrder: {type: [String], default: ""},
     WhatYourPolicy: {type: [String], default: ""},
});

module.exports = model("AboutUs",aboutUsSchema)