const Aboutus = require("../../Model/AboutUs.js")

const createAbout = async (req, res) => {
  try {
    const { fieldName, fieldValue } = req.body;
    
    if (!fieldName || !fieldValue) {
      return res.status(400).send({
        success: 0,
        message: "Field name and value are required"
      });
    }

    // Find existing document or create new
    let aboutData = await Aboutus.findOne();
    if (!aboutData) {
      aboutData = new Aboutus();
    }

    // Map field name to actual schema field
    const fieldMap = {
      whoIsTrust: 'WhoisTrust',
      whatWeDo: 'Whatwedo',
      paymentMethods: 'WhatPaymentMethod',
      modifyOrder: 'ModifiCancelOrder',
      trackOrder: 'HowTrackOrder',
      returnPolicy: 'WhatYourPolicy'
    };

    const schemaField = fieldMap[fieldName];
    if (!schemaField) {
      return res.status(400).send({
        success: 0,
        message: "Invalid field name"
      });
    }

    // Update the specific field
    aboutData[schemaField] = fieldValue;
    await aboutData.save();

    return res.send({
      success: 1,
      message: "Field updated successfully",
      details: aboutData
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message
    });
  }
};

module.exports = {
  createAbout
};