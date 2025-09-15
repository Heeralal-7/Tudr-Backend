const {Router} = require("express");
const { createfromCity, createToCity, createPropertySize, getFromCity, getToCity, getPropertySize, createPackerMoverServices, getMoverService, updateMoverStatus, getMoverServiceById } = require("../../../Controller/Admin/MoverService");

 const router = Router();

 router.post("/create-from-city",createfromCity)
 router.post("/create-to-city",createToCity)
 router.post("/create-propertySize",createPropertySize)
 router.get("/getfromcity",getFromCity)
 router.get("/gettocity",getToCity)
 router.get("/getProperty-size",getPropertySize)
 router.post("/create-mover-services",createPackerMoverServices)
 router.get("/get-mover-service",getMoverService)
 router.patch("/update-mover-service/:id",updateMoverStatus)
 router.get("/get-mover-service/:ById",getMoverServiceById)

 

 module.exports = router