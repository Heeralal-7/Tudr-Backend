const { Schema, model } = require("mongoose");


const legalServiceSchema = Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/.+\@.+\..+/, 'Please enter a valid email'],
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  serviceId: {
    type: Schema.Types.ObjectId,
    ref: 'consultantservice',
    required: [true, 'Service selection is required']
  },
  message: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    enum: ['0', '1', '2'],
    default: '0'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
legalServiceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = model('LegalService', legalServiceSchema);