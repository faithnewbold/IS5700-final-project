const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// Schema defines what the object should look like in database
const testimonialSchema = new Schema({
   name: {
        type: String,
        required: true,
        maxlength: [50, "Name must be 50 characters or fewer."],
    },
    title: {
      type: String,
      required: true,
      maxlength: [100, "Title must be 100 characters or fewer."],
    },
    rating: {
      type: Number,
      required: true,
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"]
    },
    testimonial: {
      type: String,
      required: true
    },
    image: {
      type: String,
      validate:{
          validator: (value) => /\.(jpg|jpeg|png)$/i.test(value),
          message: "Image must be a .jpg, .jpeg, or .png file"
      }
    },
});


// Model implements the schema and provides functions for working with the objects
module.exports = mongoose.model('Testimonial', testimonialSchema);

