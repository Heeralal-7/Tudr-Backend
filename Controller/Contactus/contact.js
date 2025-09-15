const Contact = require("../../Model/Contactus");

// /contact/contact
const contact = async (req, res) => {
  try {
    const { FirstName, LastName, email, Phone, Message } = req.body;
    if(!FirstName||!email||!Phone||!Message) {
      return res.send({
      success:0,
      message:"please fill all the details "
      })
    }
    const userId = req.user._id;

    const newContact = new Contact({
      FirstName,
      LastName,
      email,
      Phone,
      Message,
      userId,
    });

    await newContact.save();

    return res.status(200).json({
      success: 1,
      message: "Contact submitted successfully",
      data: newContact,
    });
  } catch (error) {
    return res.status(500).json({
      success: 0,
      message: error.message,
    });
  }
};


module.exports = {contact}