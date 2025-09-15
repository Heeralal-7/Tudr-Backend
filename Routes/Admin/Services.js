const {Router} = require("express");
const { cretaeservice, ServiceScope, getUserStats, getUserPropertyStats } = require("../../Controller/Admin/user");
const  {getHomeServices,updateHomeService } = require("../../Controller/Admin/GetHomeService");

const router = Router();

router.post('/cretaeservice',cretaeservice)
router.post("/ServiceScope",ServiceScope)
router.get("/gethome-service",getHomeServices)
router.patch("/update-home-service/:id",updateHomeService)
router.get("/getUserStats",getUserStats)
router.get("/getUserPropertyStats",getUserPropertyStats)
module.exports = router