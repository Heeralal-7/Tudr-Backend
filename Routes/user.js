const {Router} = require("express");
const {  register, login, getuser, editProfile, userproperty, forgotPassword } = require("../Controller/register");
const {userMiddleware,AdminMiddleware} = require("../Middleware/auth")
const router = Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { getlatestUser, getLatestProperties } = require("../Controller/Admin/user");


const uploadDir = "Uploads/User/Property/Profile";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "profilepicture") {
      cb(null, uploadDir);
    } else {
      cb(new Error("Unknown field"));
    }
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  },
});

const upload = multer({ storage: storage });




router.post("/signin",register)
router.post("/login",login)
router.get("/getuser",userMiddleware,getuser)
router.post("/editProfile",userMiddleware,upload.array("profilepicture"),editProfile)
router.post("/userproperty",userMiddleware,userproperty)
router.get("/getUserlatest",getlatestUser)
router.get("/getLatestProperties",getLatestProperties)
router.post("/forgot-password",forgotPassword)
module.exports = router