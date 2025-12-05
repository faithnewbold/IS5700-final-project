const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// Schema defines what the object should look like in database
const trainerSchema = new Schema({
   name: {
        type: String,
        required: true,
        maxlength: [50, "Name must be 50 characters or fewer."],
        minlength: [1, "Name must be at least 1 character."]
    },
    image: {
      type: String,
      required: true,
      validate:{
          validator: (value) => /\.(jpg|jpeg|png)$/i.test(value),
          message: "Image must be a .jpg, .jpeg, or .png file"
      }
    },
    expertise: {
      type: String,
      required: true
    },
    bio: {
      type: String,
      required: true
    }
});


// Model implements the schema and provides functions for working with the objects
module.exports = mongoose.model('Trainer', trainerSchema);

