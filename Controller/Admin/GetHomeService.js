const homeServices = require("../../Model/userservice")


// Endpoint: /service/gethome-service

const getHomeServices = async (req,res) => {
    try{
      userserviceData = await homeServices.find({}) 
                       .sort({ createdAt: -1 });
             
           if(!userserviceData||userserviceData.length===0){
             return res.status(404).send({
               success:0,
               message:"homeServices data in not found"
             })
           }
           return res.status(200).send({
             success:1,
             message:"data get successfully",
             data:userserviceData,
           })
       
         }
         catch(error) {
           console.error("getAllhomeServices error:",error.message )
           return res.status(500).send({
             success:0,
             message:"failed to fetch homeServices",
             error: error.message
           })
    }
}

const updateHomeService = async (req, res) => {
  try {
    const { id } = req.params;
    const { serviceStatus } = req.body;

    // Validate input
    if (!['0', '1', '2'].includes(serviceStatus)) {
      return res.status(400).send({
        success: 0,
        message: "Invalid status. Status must be 0 (pending), 1 (approved), or 2 (rejected)."
      });
    }

    const updatedService = await homeServices.findByIdAndUpdate(
      id,
      { serviceStatus },
      { new: true }
    );

    if (!updatedService) {
      return res.status(404).send({
        success: 0,
        message: "Home service not found"
      });
    }

    return res.status(200).send({
      success: 1,
      message: "Status updated successfully",
      data: updatedService
    });
  } catch (error) {
    console.error("updateHomeService error:", error.message);
    return res.status(500).send({
      success: 0,
      message: "Failed to update home service status",
      error: error.message
    });
  }
};


module.exports = {getHomeServices,updateHomeService }