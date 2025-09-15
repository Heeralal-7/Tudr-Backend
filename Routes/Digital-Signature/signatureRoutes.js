const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadSignature } = require('../../Controller/DigitalSignature/signatureController');
const fs = require('fs');
const uploadPath = 'uploads';

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.post('/upload', upload.single('signature'), uploadSignature);

module.exports = router;
