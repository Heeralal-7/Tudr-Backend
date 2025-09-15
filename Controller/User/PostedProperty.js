const property = require("../../Model/Userproperty");


// property/property
const getAllProperties = async (req, res) => {
    try {
      const properties = await property.find({ verifyStatus: "1" }) // Only fetch verified properties
        .sort({ createdAt: -1 }) // Sort by newest first
        .populate('userId', 'name email phone'); // Optional: populate user details
  
      return res.send({
        success: 1,
        message: "Properties fetched successfully",
        data: properties,
        count: properties.length
      });
    } catch (error) {
      console.error("Error fetching properties:", error);
      return res.status(500).send({
        success: 0,
        message: error.message,
      });
    }
  };

  // Update property status
  // Endpoint: /property/update-property-status/:id
 const updatePropertyStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { verifyStatus } = req.body;

    // Validate the status
    if (!['pending', 'approved', 'rejected'].includes(verifyStatus)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    // Find and update the property
    const updatedProperty = await property.findByIdAndUpdate(
      id,
      { verifyStatus },
      { new: true } 
    );

    if (!updatedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({
      message: 'Property status updated successfully',
      property: updatedProperty
    });
  } catch (error) {
    console.error('Error updating property status:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

module.exports = {getAllProperties,updatePropertyStatus}