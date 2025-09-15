const {Router} = require("express");
const { createguidline, updateField } = require("../../Controller/Admin/Guidline");
const {AdminMiddleware} = require("../../Middleware/auth")
const route = Router()

route.post("/createguidline",AdminMiddleware,createguidline)

route.patch("/updateguidline/:id",AdminMiddleware,updateField)

// 10.176.147.39
module.exports = route