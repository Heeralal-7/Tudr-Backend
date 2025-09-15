const jwt = require("jsonwebtoken");
const User = require("../Model/User")
const mongoose = require("mongoose");
const Admin = require("../Model/admin")
const generateMiddleware = (model) => async (req, res, next) => {
  try {
    if (req.headers && req.headers.token) {
      const token = req.headers.token;
      const decode = jwt.verify(token, process.env.JWT_SECRET);
      
      req.user = await model.findById(decode._id); // ✅ fixed _id
      if (!req.user) {
        return res.status(404).json({
          success: 0,
          message: "User not found",
        });
      }

      next();
    } else {
      return res.status(401).send({
        success: 0,
        message: "Unauthorized: Token missing",
      });x
    }
  } catch (error) {
    return res.status(401).send({
      success: 0,
      message: "Invalid token: " + error.message,
    });
  }
};


const userMiddleware = generateMiddleware(User);

const AdminMiddleware = generateMiddleware(Admin);

module.exports = { userMiddleware ,AdminMiddleware};
