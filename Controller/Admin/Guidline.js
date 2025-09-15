const Guidline = require("../../Model/Guidline");

//Endpoint  guidline/createguidline
const createguidline = async (req, res) => {
  try {
    const AdminId = req.user._id;
    const allowedFields = [
      "INTRODUCTION",
      "DISCLOSURE",
      "SECTIONALTITLEPROPERTY",
      "FREEHOLDPROPERTY",
      "CLUSTERPROPERTY",
      "GENERALDOCUMENTS",
      "ISSUESTOCONSIDER",
      "VATRegistration",
      "ApprovedBuildingPlans",
      "HomeOwnersAssociation",
      "FixturesandFittings",
      "SpecialPowerofAttorney",
      "NationalCreditActNCA",
      "CancellationFiguresMortgageBond",
      "NoExistingMortgageBond",
      "RatesClearanceCertificates",
      "Eskom",
      "ComplianceCertificates",
      "RiskandInsurance",
      "Maintenance",
      "COSTS",
      "CONVEYANCER",
      "CAPITALGAINSTAX"
    ];

    // Prepare update object
    const updateData = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Find and update the guideline document
    const existingGuideline = await Guidline.findOneAndUpdate(
      {},
      { 
        ...updateData,
        $setOnInsert: { createdBy: AdminId } // Only set on create
      },
      { 
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).send({
      success: true,
      message: "Guideline saved/updated successfully",
      data: existingGuideline
    });
  } catch (error) {
    console.error("createGuideline error:", error.message);
    return res.status(500).send({
      success: false,
      message: error.message
    });
  }
};

// Update single field
// Endpoint: /guidline/updateguidline/:id
const updateField = async (req, res) => {
  try {
    const { id } = req.params;
    const { fieldName, value } = req.body;
    
    const update = { [fieldName]: value };
    
    const updatedGuideline = await Guidline.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );
    
    if (!updatedGuideline) {
      return res.status(404).send({
        success: false,
        message: "Guideline not found"
      });
    }
    
    return res.status(200).send({
      success: true,
      message: "Field updated successfully",
      data: updatedGuideline
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: error.message
    });
  }
};




module.exports = {createguidline,updateField}