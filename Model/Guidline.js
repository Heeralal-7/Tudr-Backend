const { Schema, model } = require("mongoose");

const userguidelineschema = Schema({
  INTRODUCTION: { type: [Object], default: [] },
  DISCLOSURE: { type: [Object], default: [] },
  SECTIONALTITLEPROPERTY: { type: [Object], default: [] },
  FREEHOLDPROPERTY: { type: [Object], default: [] },
  CLUSTERPROPERTY: { type: [Object], default: [] },
  GENERALDOCUMENTS: { type: [Object], default: [] },
  ISSUESTOCONSIDER: { type: [Object], default: [] },
  VATRegistration: { type: [Object], default: [] },
  ApprovedBuildingPlans: { type: [Object], default: [] },
  HomeOwnersAssociation: { type: [Object], default: [] },
  FixturesandFittings: { type: [Object], default: [] },
  SpecialPowerofAttorney: { type: [Object], default: [] },
  NationalCreditActNCA: { type: [Object], default: [] },
  CancellationFiguresMortgageBond: { type: [Object], default: [] },
  NoExistingMortgageBond: { type: [Object], default: [] },
  RatesClearanceCertificates: { type: [Object], default: [] },
  Eskom: { type: [Object], default: [] },
  ComplianceCertificates: { type: [Object], default: [] },
  RiskandInsurance: { type: [Object], default: [] },
  Maintenance: { type: [Object], default: [] },
  COSTS: { type: [Object], default: [] },
  CONVEYANCER: { type: [Object], default: [] },
  CAPITALGAINSTAX: { type: [Object], default: [] },

  AdminId: {
    type: Schema.Types.ObjectId,
    ref: "Admin",
  },
}, { timestamps: true });

module.exports = model("userguideline", userguidelineschema);
