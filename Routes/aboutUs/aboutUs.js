const { Router } = require("express");
const { createAbout } = require("../../Controller/Admin/aboutUs");
const { getAllAboutUs } = require("../../Controller/User/guidline");


const router = Router();

router.post("/createAboutUs", createAbout);
router.get("/getAboutUs",getAllAboutUs)

module.exports = router;