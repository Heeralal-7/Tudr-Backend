const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Model/User"); // adjust path as needed
const Property = require("../Model/Userproperty")

// togouser/signin
const register = async(req,res)=>{
  try {
    const {name,email,password} = req.body
    if(!name||!email||!password){
      return res.send({
        success:0,
        message:"please all the details"
      })
    }
    const hash = await bcrypt.hash(password , 10)
    const data  = await User.create({
      name,email,
      password:hash,
      
    })
    return res.send({
      success:1,
      message:"Account created",
      deatils:data
    })
  } catch (error) {
    return res.send({
      success:0,
      message:error.message
    })
  }
}
//         togouser/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
 

    const user = await User.findOne({ email });
    if (!user) {
      return res.send({
        success: 0,
        message: "email is wrong",
      });
    }

    const camp = await bcrypt.compare(password, user.password);
    if (!camp) {
      return res.send({
        success: 0,
        message: "password is wrong",
      });
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

    const update = await User.findByIdAndUpdate(
      user._id,
      { token: token },
      { new: true }
    );

    return res.send({
      success: 1,
      message: "finded",
      details: update,
      token: token, // ✅ Token is now included
    });
  } catch (error) {
    return res.send({
      success: 0,
      message: error.message,
    });
  }
};

//.      togouser/getuser
const getuser = async (req, res) => {
  try {
    const user = req.user; // ✅ from middleware

    if (!user) {
      return res.status(404).json({
        success: 0,
        message: "User not found",
      });
    }

    // Hide password just in case
    const userData = user.toObject();
    delete userData.password;

    return res.status(200).json({
      success: 1,
      message: "User fetched successfully",
      data: userData,
    });
  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message,
    });
  }
};

//     togouser/editProfile
const editProfile = async (req, res) => {
  try {
    const userId = req.user._id; // ✅ Get ID from middleware

    const { name, phone, Address } = req.body;

   const profilepicture = req.files?.map((file) => `/User/Property/Profile/${file.filename}`) || [];

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(Address && { Address }),
        ...(profilepicture && { profilepicture }),
      },
      { new: true }
    );

    return res.status(200).json({
      success: 1,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message,
    });
  }
};
//.  togouser/userproperty
const userproperty = async (req, res) => {
  try {
    const userId = req.user._id;
    const { category } = req.body;

    if (!category) {
      return res.status(400).send({
        success: 0,
        message: "Category is required",
      });
    }

    const properties = await Property.find({
      userId,
      category: category,
    });

    return res.status(200).send({
      success: 1,
      message: "User properties fetched successfully",
      count: properties.length,
      data: properties,
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};

//      togouser/forgot-password
const forgotPassword = async (req, res) => {
  try {
    const { email, newPassword, confirmPassword } = req.body;

    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: 0,
        message: "Please provide email, newPassword, and confirmPassword.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: 0,
        message: "New password and confirm password do not match.",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: 0,
        message: "User with this email was not found.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // --- 4. Update User's Password ---
    await User.findByIdAndUpdate(
      user._id,
      { password: hashedPassword },
      { new: true }
    );

    return res.status(200).json({
      success: 1,
      message: "Password has been updated successfully.",
    });

  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message,
    });
  }
};





module.exports = {register,login,getuser,editProfile,userproperty,forgotPassword }