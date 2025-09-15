const { Schema, model } = require("mongoose");

const rentalAgreementSchema = new Schema({
  // Contract Details
  cityProperty: { type: String, required: true },
  depositAmount: { type: Number, required: true },
  stampAmount: { type: Number, required: true },
  agreementDuration: { type: String, required: true },
  monthlyRent: { type: Number, required: true },
  excludeMaintenance: { type: String, required: true },
  increaseRent: { type: Boolean, default: false },
  startDate: { type: Date, required: true },
  userRole: { type: String, enum: ['tenant', 'owner'], default: 'tenant' },
  lockinPeriod: { type: String, required: true },
  noticePeriod: { type: String, required: true },
  amenities: { type: String },

  // Property Details
  propertyAddress: { type: String, required: true },
  propertyType: { type: String, required: true },
  bhkType: { type: String, required: true },
  propertySize: { type: Number },
  furnishedType: { type: String },
  parking: { type: String },

  // Landlord Details
  landlordName: { type: String, required: true },
  landlordPhone: { type: String, required: true },
  landlordEmail: { type: String },
  landlordAddress: { type: String, required: true },
  landlordPan: { type: String },

  // Tenant Details
  tenantName: { type: String, required: true },
  tenantPhone: { type: String, required: true },
  tenantEmail: { type: String },
  tenantOccupation: { type: String },
  tenantAddress: { type: String, required: true },
  tenantPan: { type: String },
  tenantEmergency: { type: String },
  
  // Status and tracking
  status: { 
    type: String, 
    enum: ['draft', 'pending', 'approved', 'rejected', 'completed'], 
    default: 'draft' 
  },
  createdBy: { type: Schema.Types.ObjectId, ref: 'userdetails' },
  paymentStatus: { type: Boolean, default: false },
  paymentAmount: { type: Number },
  documentUrl: { type: String }
}, { 
  timestamps: true 
});

module.exports = model("RentalAgreement", rentalAgreementSchema);