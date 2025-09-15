const serviceConsult = require("../../Model/ServiceforConsultationS");

// POST API - Create service consultation
// Endpoint: /consult-service/createconsultservice (keeping your existing endpoint)
const createServiceConsult = async (req, res) => {
  try {
    const { service, description } = req.body;
    
    if (!service) {
      return res.status(400).send({
        success: 0,
        message: "Service name is required"
      });
    }

    // NEW: Check if service already exists (prevents duplicates)
    const existingService = await serviceConsult.findOne({ 
      service: service.trim() 
    });
    
    if (existingService) {
      return res.status(409).send({
        success: 0,
        message: "Service already exists"
      });
    }

    const serviceData = await serviceConsult.create({ 
      service: service.trim(), // NEW: Trim whitespace
      description: description?.trim() || ''
    });
    
    return res.status(201).send({
      success: 1,
      message: "Service created successfully",
      data: serviceData
    });

  } catch (error) {
    console.error("createServiceConsult error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "Failed to create service",
      error: error.message
    });
  }
};

// IMPROVED VERSION - Use this instead of your current one
// GET API - Get all service consultations
// Endpoint: /consult-service/getConsultservice (keeping your existing endpoint)
const getServiceConsult = async (req, res) => {
  try {
    const { isActive } = req.query;
    
    // NEW: Build filter object
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }

    // FIXED: Corrected 'length' spelling
    const ServiceConsult = await serviceConsult.find(filter).sort({ createdAt: -1 });
    
    if (!ServiceConsult || ServiceConsult.length === 0) {
      return res.status(404).send({
        success: 0,
        message: "service not found",
        data: []
      });
    }
    
    return res.status(200).send({
      success: 1,
      message: "data get successfully",
      count: ServiceConsult.length, // NEW: Added count
      data: ServiceConsult
    });

  } catch (error) {
    console.error("getServiceConsult error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "failed to fetch getServiceConsult",
      error: error.message
    });
  }
};

// NEW ENDPOINTS - Add these for complete functionality
// GET service by ID
const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const service = await serviceConsult.findById(id);
    
    if (!service) {
      return res.status(404).send({
        success: 0,
        message: "Service not found"
      });
    }
    
    return res.status(200).send({
      success: 1,
      message: "Service retrieved successfully",
      data: service
    });

  } catch (error) {
    console.error("getServiceById error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "Failed to fetch service",
      error: error.message
    });
  }
};

// UPDATE service
const updateServiceConsult = async (req, res) => {
  try {
    const { id } = req.params;
    const { service, description, isActive } = req.body;
    
    const updateData = {};
    if (service) updateData.service = service.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (isActive !== undefined) updateData.isActive = isActive;
    updateData.updatedAt = Date.now();

    const updatedService = await serviceConsult.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedService) {
      return res.status(404).send({
        success: 0,
        message: "Service not found"
      });
    }
    
    return res.status(200).send({
      success: 1,
      message: "Service updated successfully",
      data: updatedService
    });

  } catch (error) {
    console.error("updateServiceConsult error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "Failed to update service",
      error: error.message
    });
  }
};

module.exports = {
  createServiceConsult, // Improved version
  getServiceConsult,    // Improved version
  getServiceById,       // New
  updateServiceConsult  // New
};