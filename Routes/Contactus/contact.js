const {Router} = require("express");
const { contact } = require("../../Controller/Contactus/contact");
const {userMiddleware, AdminMiddleware} = require("../../Middleware/auth");
const {deleteContact,getContactUs, AdminMassage, getAdminMessage} = require("../../Controller/User/ContactUs");
const router = Router();

router.post("/contact",userMiddleware,contact)
router.get("/getcontact",getContactUs)
router.delete("/deletecontact/:id",AdminMiddleware,deleteContact)
router.post("/AdminMassage",AdminMiddleware,AdminMassage)
router.get("/getAdminMessage",userMiddleware,getAdminMessage)
module.exports = router;