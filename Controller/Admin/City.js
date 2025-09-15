const cityModel = require("../../Model/City")


// Endpoint: /cities/create-city
const createCity = async (req,res) => {
    try {
    const { city } = req.body;
    // new code 

    if (!city) {
      return res.status(400).json({ success: false, message: "City name is required" });
    }

    const newCity = new cityModel({ city });
    await newCity.save();

    res.status(201).json({ success: true, data: newCity });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "City already exists" });
    }
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET API of cities
// Endpoint: /cities/get-cities
const getCity = async (req,res) =>{
     try {
    const cities = await cityModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: cities });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {getCity,createCity}