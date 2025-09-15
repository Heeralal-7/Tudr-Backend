const { Router } = require("express");
const {
  createproperty,
  getproperty,
  getservice,
  getServiceScope,
  bookService,
  getpropertybyid,
  getServicePrice,
  getScopePrice,
  filter,
  getBookedServices,
  createPropertyType,
  getAllPropertyTypes,
  createConstructionPhase,
  getAllConstructionPhase,
} = require("../../Controller/Userproprty/property");

const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { userMiddleware } = require("../../Middleware/auth");
const {
  updatePropertyStatus,
} = require("../../Controller/User/PostedProperty");

const router = Router();

// Create directory if it doesn't exist
const uploadDir = "Uploads/User/Property";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "Photo") {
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

// Use .array if you're uploading multiple files with the same name (Photo[])
router.post("/property", userMiddleware, upload.array("Photo"), createproperty);
router.get("/getproperty", getproperty);
router.post("/create-propertyType", createPropertyType);
router.get("/getPropertyType", getAllPropertyTypes);
router.post("/create-construction-phase", createConstructionPhase);
router.get("/get-construction-phase", getAllConstructionPhase);
router.patch("/update-property-status/:id", updatePropertyStatus);
router.get("/get-AllProperty", userMiddleware);

router.get("/get-booked-Service", userMiddleware, getBookedServices);
router.get("/getservice", getservice);
router.get("/getServiceScope", getServiceScope);
router.post("/bookService", userMiddleware, bookService);
router.get("/:id", getpropertybyid);
router.get("/getServicePrice/:id", getServicePrice);
router.get("/getScopePrice/:id", getScopePrice);
router.post("/filter", filter);
module.exports = router;
