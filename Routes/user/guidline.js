const {Router} = require("express");
const { getAllGuidelines } = require("../../Controller/User/guidline");
const {userMiddleware}  =require("../../Middleware/auth")
const route = Router()

route.get("/getAllGuidelines",getAllGuidelines)

module.exports = route