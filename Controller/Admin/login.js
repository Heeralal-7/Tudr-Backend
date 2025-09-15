const Admin = require("../../Model/admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")

// admin/register
const register = async(req,res) =>{
    try {
        const {name,email,password} = req.body
        if(!name||!email||!password) {
            return res.send({
                success:0,
                message:"please fill all the details"
            })
        }
    const hash = await bcrypt.hash(password,10)

    const data = await Admin.create({
        name,
        email,
        password:hash,
    })
    return res.send({
        success:1,
        message:"create successfully",
        details:data
    })
    } catch (error) {
        return res.send({
            success:0,
            message:error.message
        })
    }
}


// End point: /admin/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Admin.findOne({ email });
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

    const update = await Admin.findByIdAndUpdate(
      user._id,
      { token: token },
      { new: true }
    );

    return res.send({
      success: 1,
      message: "finded",
      details: update,
      token: token, 
    });
  } catch (error) {
    return res.send({
      success: 0,
      message: error.message,
    });
  }
};



// End point: /admin/update-password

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

    const user = await Admin.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: 0,
        message: "User with this email was not found.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // --- 4. Update User's Password ---
    await Admin.findByIdAndUpdate(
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

// End point: /admin/edit-profile/:id
const editProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = await Admin.findById(id);

    if (!user) {
      return res.status(404).send({
        success: 0,
        message: "User not found",
      });
    }

    const updatedData = {};

    if (name) updatedData.name = name;
    if (email) updatedData.email = email;

    if (req.file) {
      updatedData.profileImage = `/admin/profileImage/${req.file.filename}`;
    }

    const updatedUser = await Admin.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    return res.send({
      success: 1,
      message: "Profile updated successfully",
      details: updatedUser,
    });
  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};

// Endpoint: GET /admin/profile
const getAdminProfile = async (req, res) => {
    try {
        // req.user is now populated by the authMiddleware
        const user = await Admin.findById(req.user._id).select('-password');
        if (!user) {
            return res.status(404).send({ success: 0, message: "User not found" });
        }
        return res.send({ success: 1, details: user });
    } catch (error) {
        return res.status(500).send({ success: 0, message: "Server Error: " + error.message });
    }
};

module.exports = {register,login,forgotPassword,editProfile,getAdminProfile}