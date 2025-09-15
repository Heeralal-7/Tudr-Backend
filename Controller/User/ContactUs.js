 const Contactus = require("../../Model/Contactus")


 
 // Get Api
 //Endpoints:/contact/getcontact
 const getContactUs = async (req,res) => {
   try{
     contactData = await Contactus.find({})
                   .sort({ createdAt: -1 });

       
     if(!contactData||contactData.length===0){
       return res.status(404).send({
         success:0,
         message:"Contactus data in not found"
       })
     }
     return res.status(200).send({
       success:1,
       message:"data get successfully",
       data:contactData,
     })
 
   }
   catch(error) {
     console.error("getAllContactus error:",error.message )
     return res.status(500).send({
       success:0,
       message:"failed to fetch Contactus",
       error: error.message
     })
   }
 }
 // Delete API
// Endpoint: /contact/deletecontact/:id
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ID is provided
    if (!id) {
      return res.status(400).send({
        success: 0,
        message: "Contact ID is required"
      });
    }

    // Find and delete the contact
    const deletedContact = await Contactus.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).send({
        success: 0,
        message: "Contact not found"
      });
    }

    return res.status(200).send({
      success: 1,
      message: "Contact deleted successfully",
      data: deletedContact
    });

  } catch (error) {
    console.error("deleteContact error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "Failed to delete contact",
      error: error.message
    });
  }
}
//.            /contact/AdminMassage
const AdminMassage = async (req, res) => {
  try {
    const { AdminMassage } = req.body; // message text from admin
    const { userId } = req.query; // userId to match

    if (!userId || !AdminMassage) {
      return res.status(400).send({
        success: 0,
        message: "userId and AdminMassage are required",
      });
    }

    // Update the existing record where userId matches
    const updated = await Contactus.findOneAndUpdate(
      { userId }, // filter
      { AdminMassage }, // update
      { new: true } // return updated doc
    );

    if (!updated) {
      return res.status(404).send({
        success: 0,
        message: "No contact found for this userId",
      });
    }

    return res.send({
      success: 1,
      message: "Admin message saved successfully",
      data: updated,
    });

  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message,
    });
  }
};


const getAdminMessage = async (req, res) => {
  try {
    // ✅ userId comes directly from middleware
    const userId = req.user._id;

    // Find contact record & return only AdminMassage field
    const contact = await Contactus.findOne({ userId }).select("AdminMassage");

    if (!contact) {
      return res.status(404).send({
        success: 0,
        message: "No contact found for this user"
      });
    }

    return res.send({
      success: 1,
      AdminMassage: contact.AdminMassage
    });

  } catch (error) {
    return res.status(500).send({
      success: 0,
      message: error.message
    });
  }
};

 module.exports = {getContactUs,deleteContact,AdminMassage,getAdminMessage}