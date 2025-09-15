const {Schema,model} = require("mongoose");

const adminschema = Schema({
    name:{
        type:String,
        default:""
    },
    email:{
        type:String,
        default:""
    },
    password:{
        type:String,
        default:""
    },
    profileImage:{
        type:[String],
        default:""
    }, 
    token:{
        type:String,
        default:""
    }
},{timestamps:true})

module.exports = model("Admin",adminschema)