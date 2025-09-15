const Admin = require("../../Model/admin");
const Service = require("../../Model/Services");
const Scope = require("../../Model/ServiceScope")
const User = require("../../Model/User")
const mongoose = require("mongoose");
const Property = require("../../Model/Userproperty")
//Endpoint: service/cretaeservice
// post api
const cretaeservice = async(req,res) =>{
    try {
        const {servicetype,price} = req.body;
        
        const data = await Service.create({
            servicetype,
            
            price
        })
        return res.send({
            success:1,
            message:"created",
            details:data
        })
    } catch (error) {
        return res.send({
            success:0,
            message:error.message
        })
    }
}
//Endpoint: service/ServiceScope
// Post api
const ServiceScope = async(req,res) =>{
    try {
        const {ServiceScope,price} = req.body;
        
        const data = await Scope.create({
            ServiceScope,
            price
        })
        return res.send({
            success:1,
            message:"created",
            details:data
        })
    } catch (error) {
        return res.send({
            success:0,
            message:error.message
        })
    }
}
// service/getUserStats
const getUserStats = async (req, res) => {
  try {
    // Example: March 2024 to March 2025
    const startDate = new Date(2025, 2, 31); // Month index 2 = March
    const endDate = new Date(2026, 2,31); // March 2025 end

    const data = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          totalUsers: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 }
      }
    ]);

    // 12 months ka array banayenge, missing months = 0 users
    let result = [];
    let current = new Date(startDate);

    while (current <= endDate) {
      const year = current.getFullYear();
      const month = current.getMonth() + 1; // 1-12

      const found = data.find(d => d._id.year === year && d._id.month === month);
      result.push({
        year,
        month,
        totalUsers: found ? found.totalUsers : 0
      });

      current.setMonth(current.getMonth() + 1);
    }

    return res.json({
      success: 1,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message
    });
  }
};


const getUserPropertyStats = async (req, res) => {
  try {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Agar current month < March hai, to pichle saal March se data lo
    const startYear = now.getMonth() < 2 ? currentYear - 1 : currentYear;
    const endYear = startYear + 1;

    const startDate = new Date(startYear, 2, 1); // March 1
    const endDate = new Date(endYear, 2, 31);    // March 31 next year

    // 📌 Aggregate properties per month
    const propertyData = await Property.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          totalProperties: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 }
      }
    ]);

    // 📌 Aggregate users per month
    const userData = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          totalUsers: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 }
      }
    ]);

    // 📌 Fill missing months for both properties & users
    let result = [];
    let current = new Date(startDate);

    while (current <= endDate) {
      const year = current.getFullYear();
      const month = current.getMonth() + 1;

      const foundProperty = propertyData.find(
        d => d._id.year === year && d._id.month === month
      );

      const foundUser = userData.find(
        d => d._id.year === year && d._id.month === month
      );

      result.push({
        year,
        month,
        totalProperties: foundProperty ? foundProperty.totalProperties : 0,
        totalUsers: foundUser ? foundUser.totalUsers : 0
      });

      current.setMonth(current.getMonth() + 1);
    }

    // 📌 Totals
    const grandTotalProperties = result.reduce((sum, m) => sum + m.totalProperties, 0);
    const grandTotalUsers = result.reduce((sum, m) => sum + m.totalUsers, 0);

    return res.json({
      success: 1,
      totalProperties: grandTotalProperties,
      totalUsers: grandTotalUsers,
      monthlyData: result
    });

  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message
    });
  }
};

//      togouser/getUserlatest
const getlatestUser = async (req, res) => {
  try {
    const users = await User.find({})
      .sort({ createdAt: -1 })   // sabse latest registration pehle
      .limit(5);                 // sirf 5 users

    return res.status(200).send({
      success: 1,
      message: "Latest 5 registered users fetched successfully",
      data: users
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message
    });
  }
};

// togouser/getLatestProperties
const getLatestProperties = async (req, res) => {
  try {
    const properties = await Property.find({})
      .sort({ createdAt: -1 })   // sabse nayi properties pehle
      .limit(5);                 // sirf 5 properties

    return res.status(200).send({
      success: 1,
      message: "Latest 5 properties fetched successfully",
      data: properties
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message
    });
  }
};


module.exports = {cretaeservice,ServiceScope,getUserStats,getUserPropertyStats,getlatestUser,getLatestProperties}