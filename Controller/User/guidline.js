const Guidline = require("../../Model/Guidline");
const AboutUs = require("../../Model/AboutUs");

// Get Api
//Endpoints:/about/getAboutUs
const getAllAboutUs = async (req,res) => {
  try{
    aboutData = await AboutUs.find({});
      
    if(!aboutData||aboutData.length===0){
      return res.status(404).send({
        success:0,
        message:"AboutUs data in not found"
      })
    }
    return res.status(200).send({
      success:1,
      message:"data get successfully",
      data:aboutData
    })

  }
  catch(error) {
    console.error("getAllAboutUs error:",error.message )
    return res.status(500).send({
      success:0,
      message:"failed to fetch AboutUs",
      error: error.message
    })
  }
}
// --------------------------------------------
// Get all api
//Endpoint: userguidline/getAllGuidelines
const getAllGuidelines = async (req, res) => {
  try {
    const allGuidelines = await Guidline.find({})
    .sort({ createdAt: -1 }); // Newest first

    if (allGuidelines.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No guidelines found in the database",
        data: []
      });
    }

    return res.status(200).send({
      success: true,
      count: allGuidelines.length, 
      data: allGuidelines
    });

  } catch (error) {
    console.error("getAllGuidelines error:", error.message);
    return res.status(500).send({
      success: false,
      message: "Failed to fetch guidelines"
    });
  }
};


module.exports = {getAllGuidelines,getAllAboutUs}
