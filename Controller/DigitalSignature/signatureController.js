
const Signature = require('../../Model/Signature');


// End Point:  /digital-signature/upload
uploadSignature = async (req, res) => {
    try {
      if (!req.file) {  
        return res.status(400).json({ 
          success: false, 
          message: 'No file uploaded' 
        });
      }
  
      if (!req.file.mimetype.startsWith('image/')) {
        return res.status(400).json({
          success: false,
          message: 'Only image files are allowed'
        });
      }
  
      const newSignature = new Signature({
        filename: req.file.filename,  
      });
  
      await newSignature.save();
      
      res.status(200).json({ 
        success: true, 
        message: 'File uploaded successfully',
        data: {
          id: newSignature._id,
          path: `/uploads/${req.file.filename}` 
        }
      });
    } catch (err) {
      console.error('Upload Error:', err);
      res.status(500).json({ 
        success: false, 
        message: 'Server Error',
        error: err.message 
      });
    }
  };

module.exports = {uploadSignature} ;