const CityFromModel = require("../../Model/CityFromMover");
const CityToModel = require("../../Model/CityToMover");
const moverPropertyModel = require("../../Model/PropertySizeMover");
const MoverServiceModel = require("../../Model/MoverService");
const { default: mongoose } = require("mongoose");
const { validationResult } = require("express-validator");


// POST API - Create fromCity
// Endpoint: /mover-service/create-from-city
const createfromCity = async (req, res) => {
  try {
    const { fromCity } = req.body;

    // Validate input
    if (!fromCity || typeof fromCity !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid city name is required",
      });
    }

    const trimmedCity = fromCity.trim();

    // Check if city already exists
    const existingCity = await CityFromModel.findOne({
      fromCity: trimmedCity,
    });

    if (existingCity) {
      return res.status(409).json({
        success: false,
        message: "City already exists",
      });
    }

    // Create new city entry
    const newCity = await CityFromModel.create({
      fromCity: trimmedCity,
    });

    return res.status(201).json({
      success: true,
      message: "City created successfully",
      data: newCity,
    });
  } catch (error) {
    console.error("createFromCity error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create city",
      error: error.message,
    });
  }
};

// GET API - get fromCity
// Endpoint: /mover-service/getfromcity

const getFromCity = async (req, res) => {
  try {
    const CityFromModel = require("../../Model/CityFromMover");
    fromCityData = await CityFromModel.find();
    return res.status(200).json({
      success: true,
      message: "city from data is fetched ",
      data: fromCityData,
    });
  } catch (err) {
    console.log("getCityFrom error:", err);
    return res.status(500).json({
      success: false,
      message: "failed to fetch data",
      error: err.message,
    });
  }
};
// --------------------------------
// POST API - Create toCity
// Endpoint: /mover-service/create-to-city
const createToCity = async (req, res) => {
  try {
    const { toCity } = req.body;

    // Validate input
    if (!toCity) {
      return res.status(400).json({
        success: false,
        message: "Valid destination city name is required",
      });
    }

    const trimmedCity = toCity.trim();

    // Check if city already exists
    const existingCity = await CityToModel.findOne({
      toCity: trimmedCity,
    });

    if (existingCity) {
      return res.status(409).json({
        success: false,
        message: "Destination city already exists",
      });
    }

    // Create new city entry
    const newCity = await CityToModel.create({
      toCity: trimmedCity,
    });

    return res.status(201).json({
      success: true,
      message: "Destination city created successfully",
      data: newCity,
    });
  } catch (error) {
    console.error("createToCity error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create destination city",
      error: error.message,
    });
  }
};

// GET API - get toCity
// Endpoint: /mover-service/gettocity

const getToCity = async (req, res) => {
  try {
    toCityData = await CityToModel.find();
    return res.status(200).json({
      success: true,
      message: "city to data is fetched ",
      data: toCityData,
    });
  } catch (err) {
    console.log("getCityTo error:", err);
    return res.status(500).json({
      success: false,
      message: "failed to fetch data",
      error: err.message,
    });
  }
};
// --------------------------------

// POST API - create Property Size
// Endpoint: /mover-service/create-propertySize
const createPropertySize = async (req, res) => {
  try {
    const { propertySize } = req.body;
    if (!propertySize) {
      return res.status(400).json({
        success: 0,
        message: "Valid property size is required",
      });
    }

    const propertySizeData = await moverPropertyModel.create({
      propertySize: propertySize,
    });

    return res.status(201).json({
      success: 1,
      message: "Property size created successfully",
      data: propertySizeData,
    });
  } catch (error) {
    console.log("create property error", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create property size of mover service",
      error: error.message,
    });
  }
};

// GET API - get Property Size
// Endpoint: /mover-service/getProperty-size

const getPropertySize = async (req, res) => {
  try {
    propertySizeData = await moverPropertyModel.find();
    return res.status(200).json({
      success: true,
      message: "Property size data is fetched ",
      data: propertySizeData,
    });
  } catch (err) {
    console.log("get Propertysize error:", err);
    return res.status(500).json({
      success: false,
      message: "failed to fetch data",
      error: err.message,
    });
  }
};
// --------------------------------

// POST Api: create Packer Mover Services
// Endpoint: /mover-service/create-mover-services

 const createPackerMoverServices = async (req, res) => {
  try {
    // Validate request body (optional, but recommended)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      fullName,
      email,
      phone,
      address,
      cityFromId,
      cityToId,
      propertySizeId,
      dateField,
    } = req.body;

    const newMoverService = await MoverServiceModel.create({
      fullName,
      email,
      phone,
      address,
      cityFromId,
      cityToId,
      propertySizeId,
      dateField,
    });

    res.status(201).json({
      success: true,
      message: "Mover service request created successfully",
      data: newMoverService,
    });
  } catch (error) {
    console.error("Error creating mover service:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create mover service request",
      error: error.message,
    });
  }
};

// PATCH API - Update moverStatus (0, 1, 2)
// EndPoint: /mover-service/update-mover-service/:id
const updateMoverStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { moverStatus } = req.body;

    // Check if status is valid (0, 1, or 2)
    if (!["0", "1", "2"].includes(moverStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be '0', '1', or '2'",
      });
    }

    const updatedMoverService = await MoverServiceModel.findByIdAndUpdate(
      id,
      { moverStatus },
      { new: true } // Return the updated document
    );

    if (!updatedMoverService) {
      return res.status(404).json({
        success: false,
        message: "Mover service request not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Mover status updated successfully",
      data: updatedMoverService,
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


// GET API - get by Id
// EndPoint: /mover-service/get-mover-service/:ById
 const getMoverServiceById = async (req, res) => {
  try {
    const moverService = await MoverServiceModel.findById(req.params.id)
      .populate('cityFromId cityToId propertySizeId'); // Optional: Populate references

    if (!moverService) {
      return res.status(404).json({
        success: false,
        message: "Mover service not found"
      });
    }

    res.status(200).json({
      success: true,
      data: moverService
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// GET API - get Packer Mover Services
// Endpoint: /mover-service/get-mover-service

const getMoverService = async (req, res) => {
  try {
    const moverServices = await MoverServiceModel.find()
      .populate('cityFromId cityToId propertySizeId') 
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: moverServices.length,
      data: moverServices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createfromCity,
  createToCity,
  createPropertySize,
  getFromCity,
  getToCity,
  getPropertySize,
  createPackerMoverServices,
  getMoverService,
  updateMoverStatus,
  getMoverServiceById
};
