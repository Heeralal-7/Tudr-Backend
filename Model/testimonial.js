const {Schema,model} = require("mongoose")

const testimonialSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    location: {
      type: String,
      required: [true, 'Please add a location'],
    },
    quote: {
      type: String,
      required: [true, 'Please add a quote'],
    },
    rating: {
      type: Number,
      required: [true, 'Please add a rating'],
      min: 1,
      max: 5,
    },
    image: {
      type: String, 
      default: '', 
    },
  },
  {
    timestamps: true,
  }
);

module.exports = model("Testimonial", testimonialSchema);
