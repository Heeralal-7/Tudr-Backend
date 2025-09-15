const RentalAgreement = require('../../Model/rentalAgreementModel');

// @desc    Create a new rental agreement (User)
// @route   POST /api/rental-agreements
// In user controller
const createUserRentalAgreement = async (req, res) => {
  try {
    // Data comes from user form
    const newAgreement = new RentalAgreement({
      ...req.body,
      createdBy: req.user.id, // Comes from userMiddleware
      status: 'pending', // Starts as pending
      userRole: 'tenant' // Default role for user-created agreements
    });
    
    const savedAgreement = await newAgreement.save();
    
    res.status(201).json(savedAgreement);
  } catch (error) {
    // error handling
  }
};

// @desc    Get user's rental agreements
// @route   GET /api/rental-agreements
const getUserRentalAgreements = async (req, res) => {
  try {
    const agreements = await RentalAgreement.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 });
      
    res.status(200).json({
      success: true,
      count: agreements.length,
      data: agreements
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch your rental agreements.',
      error: error.message
    });
  }
};

// @desc    Get single rental agreement (User)
// @route   GET /api/rental-agreements/:id
const getUserRentalAgreement = async (req, res) => {
  try {
    const agreement = await RentalAgreement.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    });
    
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

// @desc    Update payment status (User)
// @route   PUT /api/rental-agreements/:id/payment
const updatePaymentStatus = async (req, res) => {
  try {
    const agreement = await RentalAgreement.findOneAndUpdate(
      { 
        _id: req.params.id,
        createdBy: req.user.id 
      },
      { 
        paymentStatus: true,
        status: 'completed'
      },
      { new: true }
    );
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: 'Rental agreement not found.'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Payment status updated successfully.',
      data: agreement
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update payment status.',
      error: error.message
    });
  }
};

module.exports = {
  createUserRentalAgreement,
  getUserRentalAgreements,
  getUserRentalAgreement,
  updatePaymentStatus
};