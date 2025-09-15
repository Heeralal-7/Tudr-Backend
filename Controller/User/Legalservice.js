const legalService = require("../../Model/Legalservice");
const serviceConsult = require("../../Model/ServiceforConsultationS");
const mongoose = require("mongoose");


// POST API - Create legal service booking
// Endpoint: /consultation-booking/createlegalService
const createLegalService = async (req, res) => {
  try {
    const { fullName, email, phone, serviceId, message } = req.body;
    
    if (!fullName || !email || !phone || !serviceId) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, phone, and service selection are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    const serviceExists = await serviceConsult.findById(serviceId);
    if (!serviceExists) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    // Create and save booking
    const newBooking = await legalService.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      serviceId,
      message: (message || '').trim(),
      status: '0' // Default status
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: newBooking
    });

  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
// GET API - Get all legal service bookings
// Endpoint: /consultation-booking/getlegalService
const getAllLegalServices = async (req, res) => {
  try {
    const bookings = await legalService.find()
      .populate('serviceId', 'service') // Populate service name
      .sort({ createdAt: -1 }); // Newest first

    res.status(200).json({
      success:1,
      message:" legal service data is found",
      data: bookings
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// PATCH API - Update legal service status
// Endpoint: /consultation-booking/updateLegalServiceStatus/:id
const updateLegalServiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Check if status is valid (0, 1, or 2)
    if (!["0", "1", "2"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be '0', '1', or '2'",
      });
    }

    const updateLegalServiceStatus = await legalService.findByIdAndUpdate(
      id,
      { status },
      { new: true } // Return the updated document
    );

    if (!updateLegalServiceStatus) {
      return res.status(404).json({
        success: false,
        message: "Mover service request not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Mover status updated successfully",
      data: updateLegalServiceStatus,
    });
  } catch (error) {
    console.error("Error updating mover status:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update mover status",
      error: error.message,
    });
  }
};
module.exports = {
  createLegalService,
  getAllLegalServices,
  updateLegalServiceStatus,
  
};
