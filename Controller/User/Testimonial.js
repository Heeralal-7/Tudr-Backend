const Testimonial = require('../../Model/testimonial');

//Get All
// Endpoint: /testimonial/getAll
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({});
    res.status(200).json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get By Id
// Endpoint: /testimonial/getById/:id
const getTestimonialById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create
// Endpoint: /testimonial/create
const createTestimonial = async (req, res) => {
  const { name, location, quote, rating, image } = req.body;

  const newTestimonial = new Testimonial({
    name,
    location,
    quote,
    rating,
    image,
  });

  try {
    const savedTestimonial = await newTestimonial.save();
    res.status(201).json(savedTestimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getTestimonials,
  getTestimonialById,
  createTestimonial
};
