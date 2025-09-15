const RentalAgreement = require('../../Model/rentalAgreementModel');

// @desc    Create a new rental agreement (Admin)
// @route   POST /admin/rental-agreements
const createRentalAgreement = async (req, res) => {
  try {
    const newAgreement = new RentalAgreement({
      ...req.body,
      createdBy: req.user.id,
      status: 'pending'
    });
    
    const savedAgreement = await newAgreement.save();
    
    res.status(201).json({
      success: true,
      message: 'Rental agreement created successfully.',
      data: savedAgreement
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to create rental agreement.',
      error: error.message
    });
  }
};

// @desc    Get all rental agreements (Admin)
// @route   GET /admin/rental-agreements
const getAllRentalAgreements = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    const agreements = await RentalAgreement.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name email');
      
    res.status(200).json({
      success: true,
      count: agreements.length,
      data: agreements
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch rental agreements.',
      error: error.message
    });
  }
};

// @desc    Get single rental agreement (Admin)
// @route   GET /admin/rental-agreements/:id
const getRentalAgreement = async (req, res) => {
  try {
    const agreement = await RentalAgreement.findById(req.params.id)
      .populate('createdBy', 'name email');
      
    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: 'Rental agreement not found.'
      });
    }
    
    res.status(200).json({
      success: true,
      data: agreement
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch rental agreement.',
      error: error.message
    });
  }
};

// @desc    Update rental agreement status (Admin)
// @route   PUT /admin/rental-agreements/:id/status
// In admin controller
const updateAgreementStatus = async (req, res) => {
  try {
    // Admin updates status to approved/rejected
    const agreement = await RentalAgreement.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status }, // Comes from admin panel
      { new: true }
    );
    
    res.status(200).json(agreement);
  } catch (error) {
    // error handling
  }
};


// @desc    Delete rental agreement (Admin)
// @route   DELETE /admin/rental-agreements/:id
const deleteRentalAgreement = async (req, res) => {
  try {
    const agreement = await RentalAgreement.findByIdAndDelete(req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: 'Rental agreement not found.'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Rental agreement deleted successfully.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete rental agreement.',
      error: error.message
    });
  }
};

module.exports = {
  createRentalAgreement,
  getAllRentalAgreements,
  getRentalAgreement,
  updateAgreementStatus,
  deleteRentalAgreement
};