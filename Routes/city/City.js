const {Router} = require("express");
const { getCity, createCity } = require("../../Controller/Admin/City");
const router = Router();

router.get("/get-cities",getCity)
router.post("/create-city",createCity)

module.exports = router