const {Router} = require("express");
const { register, login, forgotPassword, editProfile, getAdminProfile } = require("../../Controller/Admin/login");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const router = Router();
const AdminMiddleware = require("../../Middleware/auth").AdminMiddleware;

const uploadDir = "uploads/admin/profileImage";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "profileImage") {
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
7

router.post("/register",upload.array("profileImage"),register);
router.post("/login",login)
router.post("/update-password",forgotPassword)
router.put("/edit-profile/:id", upload.single("profileImage"), editProfile);
router.get("/profile",AdminMiddleware, getAdminProfile);
module.exports = router