const {Router} = require("express")
const { createLegalService, getAllLegalServices,updateLegalServiceStatus} = require("../../Controller/User/Legalservice")

const router = Router()

router.post("/createlegalService",createLegalService)


router.get("/getlegalService",getAllLegalServices)

// Patch- Update legal service booking status
router.patch("/updateLegalServiceStatus/:id", updateLegalServiceStatus);



module.exports = router;