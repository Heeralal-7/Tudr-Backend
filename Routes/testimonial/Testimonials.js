const { Router } = require("express");
const router = Router();
const { userMiddleware } = require("../../Middleware/auth"); // Assuming this path is correct
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// --- Controller Imports ---
// Ensure these paths are correct relative to where this router file is located
const {
  getTestimonials,
  getTestimonialById,
  createTestimonial // This controller will need to be updated to handle file paths
} = require('../../Controller/User/Testimonial');

// --- File Upload Configuration ---
const uploadDir = "Uploads/User/Testimonials";

// Ensure the upload directory exists, with robust error handling
try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log(`Upload directory created at: ${uploadDir}`);
  }
} catch (error) {
  console.error(`ERROR: Failed to create upload directory "${uploadDir}". Check permissions or path:`, error.message);
  // Depending on your application's criticality, you might want to exit here
  // process.exit(1);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Ensure only files for the 'Photo' field are saved to the designated directory
    if (file.fieldname === "Photo") {
      cb(null, uploadDir);
    } else {
      // Reject files from other fieldnames
      cb(new Error("Invalid field name for upload. Only 'Photo' is allowed."));
    }
  },
  filename: function (req, file, cb) {
    // Create a unique filename: fieldname-timestamp-randomnumber.extension
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = path.extname(file.originalname);
    // Sanitize originalname in case it contains invalid characters, though Multer often handles this.
    // Using `path.basename` to ensure no path traversal in the original name.
    const sanitizedOriginalName = path.basename(file.originalname, extension).replace(/\s+/g, "_");
    cb(null, `${file.fieldname}-${uniqueSuffix}-${sanitizedOriginalName}${extension}`);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Limit file size to 5MB (5 * 1024 * 1024 bytes)
  },
  fileFilter: (req, file, cb) => {
    // Allowed MIME types for images
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true); // Accept the file
    } else {
      // Reject the file with an error message
      cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.'));
    }
  }
});

// --- Routes ---

// GET all testimonials (protected by userMiddleware)
router.get('/getAll', userMiddleware, getTestimonials);

// GET a testimonial by ID (protected by userMiddleware)
router.get('/getById/:id', userMiddleware, getTestimonialById);

// POST to create a new testimonial (protected by userMiddleware and handles image upload)
// Using upload.array("Photo", 5) to allow up to 5 photos for a testimonial.
// If you only expect ONE photo, change it to upload.single("Photo").
router.post(
  '/create',
  userMiddleware,
  upload.single("Photo",2), // 'Photo' is the field name in the form. Max 1 file.
  // Multer errors are caught by Express's error handling middleware,
  // but you can add a specific error handler for Multer if needed:
  (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
      // A Multer error occurred when uploading.
      return res.status(400).json({ success: false, message: `Upload error: ${error.message}` });
    } else if (error) {
      // An unknown error occurred. (e.g., from fileFilter or storage destination)
      return res.status(400).json({ success: false, message: `General upload error: ${error.message}` });
    }
    next(); // Continue to the createTestimonial controller if no upload errors
  },
  createTestimonial
);


module.exports = router;