const Package = require('../../Model/list-packes');
const asyncHandler = require('express-async-handler');

// @desc    Get all packages
// @route   GET /list-packages/packages-getAll
// @access  Public
const getPackages = asyncHandler(async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true }).sort({ price: 1 });
    
    // Format the response to match frontend expectations
    const formattedPackages = packages.map(pkg => ({
      _id: pkg._id,
      name: pkg.name,
      price: `R ${pkg.price}`,
      features: pkg.features,
      buttonText: pkg.buttonText,
      buttonClass: pkg.buttonClass,
      popular: pkg.popular,
      selected: pkg.selected,
      durationDays: pkg.durationDays,
      photoLimit: pkg.photoLimit,
      listingType: pkg.listingType,
      supportType: pkg.supportType
    }));

    res.status(200).json({
      success: true,
      count: formattedPackages.length,
      data: formattedPackages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Get single package
// @route   GET /list-packages/packageById/:id
// @access  Public
const getPackage = asyncHandler(async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    
    if (!package || !package.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    const formattedPackage = {
      _id: package._id,
      name: package.name,
      price: `R ${package.price}`,
      features: package.features,
      buttonText: package.buttonText,
      buttonClass: package.buttonClass,
      popular: package.popular,
      selected: package.selected,
      durationDays: package.durationDays,
      photoLimit: package.photoLimit,
      listingType: package.listingType,
      supportType: package.supportType
    };

    res.status(200).json({
      success: true,
      data: formattedPackage
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid package ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Create new package (Admin only)
// @route   POST /list-packages/create
// @access  Private/Admin
const createPackage = asyncHandler(async (req, res) => {
  try {
    const {
      name,
      price,
      features,
      buttonText,
      buttonClass,
      popular,
      durationDays,
      photoLimit,
      listingType,
      supportType
    } = req.body;

    // Check if package with same name already exists
    const existingPackage = await Package.findOne({ name, isActive: true });
    if (existingPackage) {
      return res.status(400).json({
        success: false,
        message: 'Package with this name already exists'
      });
    }

    const newPackage = new Package({
      name,
      price,
      features,
      buttonText,
      buttonClass,
      popular: popular || false,
      selected: false,
      durationDays,
      photoLimit,
      listingType,
      supportType: supportType || 'Standard'
    });

    const savedPackage = await newPackage.save();

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      data: savedPackage
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Update package (Admin only)
// @route   PUT /list-packages/package-update/:id
// @access  Private/Admin
const updatePackage = asyncHandler(async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    
    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      data: updatedPackage
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid package ID'
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Delete package (Admin only - soft delete)
// @route   DELETE /list-packages/package-delete/:id
// @access  Private/Admin
const deletePackage = asyncHandler(async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    
    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    // Soft delete by setting isActive to false
    package.isActive = false;
    await package.save();

    res.status(200).json({
      success: true,
      message: 'Package deleted successfully'
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid package ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Get popular packages
// @route   GET /list-packages/popular
// @access  Public
const getPopularPackages = asyncHandler(async (req, res) => {
  try {
    const popularPackages = await Package.find({ 
      popular: true, 
      isActive: true 
    }).sort({ price: 1 });

    const formattedPackages = popularPackages.map(pkg => ({
      _id: pkg._id,
      name: pkg.name,
      price: `R ${pkg.price}`,
      features: pkg.features,
      buttonText: pkg.buttonText,
      buttonClass: pkg.buttonClass,
      popular: pkg.popular,
      selected: pkg.selected
    }));

    res.status(200).json({
      success: true,
      count: formattedPackages.length,
      data: formattedPackages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

module.exports = {
  getPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  getPopularPackages
};