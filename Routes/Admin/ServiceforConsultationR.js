const {Router} = require("express");
const { createServiceConsult, getServiceConsult } = require("../../Controller/Admin/ServiceforConsultation");

 const router = Router();

 router.post("/createconsultservice",createServiceConsult)
 router.get("/getConsultservice",getServiceConsult)

 module.exports = router