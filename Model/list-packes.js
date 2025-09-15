const {Schema,model} = require('mongoose');

const packageSchema = new Schema({
  name: {
    type: String,
    required: true,
    enum: ['Free', 'Standard', 'Premium', 'Professional']
  },
  price: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'ZAR'
  },
  features: [{
    type: String,
    required: true
  }],
  buttonText: {
    type: String,
    required: true
  },
  buttonClass: {
    type: String,
    required: true
  },
  popular: {
    type: Boolean,
    default: false
  },
  selected: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  durationDays: {
    type: Number,
    required: true
  },
  photoLimit: {
    type: Number,
    required: true
  },
  listingType: {
    type: String,
    enum: ['Basic', 'Featured', 'TopFeatured'],
    required: true
  },
  supportType: {
    type: String,
    enum: ['Standard', 'Priority', 'Dedicated'],
    default: 'Standard'
  }
}, {
  timestamps: true
});

// Index for better query performance
packageSchema.index({ name: 1, isActive: 1 });

module.exports = model('Package', packageSchema);