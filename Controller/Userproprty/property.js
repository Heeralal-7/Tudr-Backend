const property = require("../../Model/Userproperty");
const Service = require("../../Model/Services");
const UserService = require("../../Model/userservice");
const Scope = require("../../Model/ServiceScope");
const propertyTypeModel = require("../../Model/PropertyType")
const ConstructionPhase1 = require("../../Model/ConstructionPhase")

// property/property
const createproperty = async (req, res) => {
  try {
    const {
      category,
      location,
      city,
      squareFit,
      propertyTitle,
      propertyTypeId,
      Description,
      ExpectedPrice,
      MaintenanceCharges,
      Floor,
      numberOfRoom,
      NumberOfBedroom,
      Numberofbathrooms,
      DateOfconstruction,
      Address,
      RentalPeriod,
      Occupacy,
      CommercialType
    } = req.body;

    const userId = req.user._id;

    const Photo =
      req.files?.map((file) => `/User/Property/${file.filename}`) || [];

    const data = await property.create({
      userId,
      category,
      location,
      city,
      squareFit,
      propertyTitle,
      propertyTypeId,
      Description,
      ExpectedPrice,
      MaintenanceCharges,
      Photo,
      Floor,
      numberOfRoom,
      NumberOfBedroom,
      Numberofbathrooms,
      DateOfconstruction,
      Address,
      RentalPeriod,
      Occupacy,
      CommercialType,
      verifyStatus: "1", 
    });

    return res.send({
      success: 1,
      message: "Property created successfully",
      data,
    });
  } catch (error) {
    console.error("Property creation error:", error);
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};

// Endpoint:  property/getproperty
const getproperty = async (req, res) => {
  try {
    const { city, propertyType, minPrice, maxPrice,RentalPeriod,Occupacy,CommercialType } = req.query;

    const filter = {};

    if (city?.trim()) {
      filter.city = city.trim();
    }
   
        if (RentalPeriod?.trim()) {
      filter.RentalPeriod = RentalPeriod.trim();
    }
      if (Occupacy?.trim()) {
      filter.Occupacy = Occupacy.trim();
    }
    if (CommercialType?.trim()) {
      filter.CommercialType = CommercialType.trim();
    }

    if (propertyType?.trim()) {
      filter.propertyType = propertyType.trim();
    }

    // ✅ Safe check: Only parse if value is a valid number
    if ((minPrice && !isNaN(minPrice)) || (maxPrice && !isNaN(maxPrice))) {
      filter.ExpectedPrice = {};

      if (minPrice && !isNaN(minPrice)) {
        filter.ExpectedPrice.$gte = parseInt(minPrice);
      }

      if (maxPrice && !isNaN(maxPrice)) {
        filter.ExpectedPrice.$lte = parseInt(maxPrice);
      }
    }

    console.log("Final Mongo Filter:", filter); // Debugging

    const data = await property
      .find(filter) .sort({ createdAt: -1 })
     

      .collation({ locale: "en", strength: 2 });

    return res.status(200).send({
      success: 1,
      message: "Filtered properties fetched successfully",
      details: data,
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};

// Create a new property type
// Endpoint: property/create-propertyType
const createPropertyType = async (req, res) => {
  try {
    const { propertyType } = req.body;
    
    if (!propertyType) {
      return res.status(400).json({ error: "Property type is required" });
    }

    const newPropertyType = new propertyTypeModel({ propertyType });
    await newPropertyType.save();

    res.status(201).json({
      message: "Property type created successfully",
      data: newPropertyType
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Property type already exists" });
    }
    res.status(500).json({ error: error.message });
  }
};
// Create a new construction phase
// Endpoint: property/crete-construction-phase
const createConstructionPhase = async (req, res) => {
  try {
    // Step 1: Request ki body se 'construction' value nikalna
    const { construction } = req.body;

    // Step 2: Validate karna ki value khaali na ho
    if (!construction || !construction.trim()) {
      return res.status(400).json({
        success: false,
        message: "Construction phase name is required. Please send it in the JSON body.",
      });
    }

    // Step 3: Database mein nayi entry banana
    const newPhase = await ConstructionPhase1.create({
      construction: construction.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "New construction phase created successfully!",
      data: newPhase,
    });

  } catch (error) {
    // Step 4: Agar wahi naam dobara daala jaaye to error handle karna
    if (error.code === 11000) {
      return res.status(409).json({ // 409 Conflict - sahi status code
        success: false,
        message: `Error: The construction phase '${req.body.construction}' already exists in the list.`,
      });
    }

    // Baaki errors ke liye
    console.error("Error in createConstructionPhase:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Get all property types
// Endpoint: /property/getPropertyType
const getAllPropertyTypes = async (req, res) => {
  try {
    const propertyTypes = await propertyTypeModel.find();
    res.status(200).json({
      message: "Property types retrieved successfully",
      data: propertyTypes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Get all construction phase
// Endpoint: /property/get-construction-phase
const getAllConstructionPhase = async (req, res) => {
  try {
    const construction = await ConstructionPhase1.find();
    res.status(200).json({
      message: "Property types retrieved successfully",
      data: construction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Endpoint: property/:id
const getpropertybyid = async (req, res) => {
  try {
    const { id } = req.params;
    // Find the property document with populated references
    const prop = await property
      .findById(id)
      .populate('propertyTypeId') // Populate propertyTypeId
      .populate('userId'); // Populate userId (optional)

    if (!prop) {
      return res.status(404).json({
        success: 0,
        message: "Property not found",
      });
    }
    // Return the full document with populated data
    return res.json({
      success: 1,
      property: prop,
    });
  } catch (error) {
    console.error("getPropertyById error:", error);
    return res.status(500).json({
      success: 0,
      message: error.message,
    });
  }
};

// property/getservice
const getservice = async (req, res) => {
  try {
    const results = await Service.aggregate([
      // Filter out documents where servicetype is null or empty
      {
        $match: {
          servicetype: { $ne: null, $ne: "" },
        },
      },
      // Group by servicetype and get first doc ID
      {
        $group: {
          _id: "$servicetype",
          docId: { $first: "$_id" },
        },
      },
      // Return the desired shape
      {
        $project: {
          _id: "$docId",
          servicetype: "$_id",
        },
      },
    ]);

    return res.send({
      success: 1,
      message: "All distinct service types without null values",
      details: results,
    });
  } catch (error) {
    return res.send({
      success: 0,
      message: error.message,
    });
  }
};

// property/getServiceScope
const getServiceScope = async (req, res) => {
  try {
    const results = await Scope.aggregate([
      // 1) group by ServiceScope, keeping the first document’s _id in each bucket
      {
        $group: {
          _id: "$ServiceScope",
          id: { $first: "$_id" },
        },
      },
      // 2) remap into { ServiceScope, id }
      {
        $project: {
          _id: 0,
          ServiceScope: "$_id",
          id: 1,
        },
      },
    ]);

    return res.send({
      success: 1,
      message: "All distinct service scopes with example IDs",
      details: results,
    });
  } catch (error) {
    return res.send({
      success: 0,
      message: error.message,
    });
  }
};

// property/bookService
const bookService = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      ServiceId,
      ServiceScopeId,
      name,
      email,
      Phone,
      Address,
      date,
      Description,
      PropertySize,
      AdditionalOptions,
      ServiceFrequency,
    } = req.body;

    const [svc, scope] = await Promise.all([
      Service.findById(ServiceId).select("price"),
      Scope.findById(ServiceScopeId).select("price"),
    ]);

    if (!svc || !scope) {
      return res.status(404).send({
        success: 0,
        message: !svc
          ? "Selected service not found"
          : "Selected scope not found",
      });
    }

    const EstimatedTotal = svc.price + scope.price;

    const booking = await UserService.create({
      userId,
      ServiceId,
      ServiceScopeId,
      name,
      email,
      Phone,
      Address,
      date,
      Description,
      PropertySize,
      AdditionalOptions, 
      ServiceFrequency,
      EstimatedTotal,
      serviceStatus: "0",
    });

    return res.status(201).send({
      success: 1,
      message: "Service booked successfully",
      details: booking,
    });
  } catch (error) {
    console.error("bookService error:", error);
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};

// GET /property/getServicePrice/:id
const getServicePrice = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).select("price");
    if (!service) return res.status(404).send({ price: 0 });
    return res.send({ price: service.price });
  } catch (e) {
    return res.status(500).send({ price: 0 });
  }
};
// GET /property/getScopePrice/:id
const getScopePrice = async (req, res) => {
  try {
    const scope = await Scope.findById(req.params.id).select("price");
    if (!scope) return res.status(404).send({ price: 0 });
    return res.send({ price: scope.price });
  } catch (e) {
    return res.status(500).send({ price: 0 });
  }
};
// get / property/filter
const filter = async (req, res) => {
  try {
    const { city, propertyType, ExpectedPrice } = req.body;

    // Initialize filter object
    let filterQuery = {};

    // Filter by city
    if (city) {
      filterQuery.city = city;
    }

    // Filter by propertyType
    if (propertyType) {
      filterQuery.propertyType = propertyType;
    }

    // Filter by ExpectedPrice
    if (ExpectedPrice) {
      if (ExpectedPrice.under) {
        // Budget under (e.g. ExpectedPrice: { under: 500000 })
        filterQuery.ExpectedPrice = { $lte: ExpectedPrice.under };
      } else if (ExpectedPrice.min && ExpectedPrice.max) {
        // Range filter (e.g. ExpectedPrice: { min: 5000, max: 60000 })
        filterQuery.ExpectedPrice = {
          $gte: ExpectedPrice.min,
          $lte: ExpectedPrice.max,
        };
      }
    }

    // Fetch matching properties
    const properties = await property.find(filterQuery);

    return res.send({
      success: 1,
      message: "Filtered properties fetched successfully",
      data: properties,
    });
  } catch (error) {
    return res.send({
      success: 0,
      message: error.message,
    });
  }
};
const getBookedServices = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const bookings = await UserService.find({ userId })
      .populate('ServiceId', 'name price')
      .populate('ServiceScopeId', 'name price')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    if (!bookings.length) {
      return res.status(200).json({
        success: true,
        message: "No services booked yet",
        data: []
      });
    }

    return res.status(200).json({
      success: true,
      data: bookings
    });

  } catch (error) {
    console.error("Booking fetch error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching bookings"
    });
  }
};
module.exports = {
  createproperty,
  getproperty,
  getservice,
  getServiceScope,
  bookService,
  getpropertybyid,
  getServicePrice,
  getScopePrice,
  filter,
  getBookedServices,
  createPropertyType,
  getAllPropertyTypes,
  createConstructionPhase,
  getAllConstructionPhase 
};
