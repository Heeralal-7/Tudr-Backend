const {Schema,model} = require("mongoose");

const serviceschema = Schema({
    servicetype:{
        type:String
    },
    price:{
        type:Number
    },

},{ timestamps: true })

module.exports = model("Service",serviceschema)