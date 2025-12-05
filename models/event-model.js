const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// Schema defines what the object should look like in database
const eventSchema = new Schema({
   title: {
        type: String,
        required: true,
        maxlength: [50, "Event name must be 50 characters or fewer."],
        minlength: [1, "Event name must be at least 1 character."]
    },
    summary: {
      type: String,
      required: true,
      maxlength: [350, "Event summary must be 350 characters or fewer."],
      minlength: [1, "Event summary must be at least 1 character."]
    },
    image: {
      type: String,
      required: true,
      validate:{
          validator: (value) => /\.(jpg|jpeg|png)$/i.test(value),
          message: "Image must be a .jpg, .jpeg, or .png file"
      }
    },
    date:{
      type: Date,
      required: true
    }  
});


// Model implements the schema and provides functions for working with the objects
module.exports = mongoose.model('Event', eventSchema);
