const {Schema,model} = require("mongoose");


const scopeschema = Schema({
        ServiceScope:{
        type:String
    },
    price:{
        type:Number,
        default:0
    }
},{ timestamps: true })

module.exports = model("ServiceScope",scopeschema)