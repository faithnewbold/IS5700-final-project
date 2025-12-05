const mongoose = require('mongoose');
const slugify = require("slugify");

const Schema = mongoose.Schema;

// Schema defines what the object should look like in database
const courseSchema = new Schema({
   title: {
        type: String,
        required: true,
        maxlength: [50, "Title must be 50 characters or fewer."],
        minlength: [1, "Title must be at least 1 character."],
    },
    image: {
        type: String,
        required: true,
        validate:{
            validator: (value) => /\.(jpg|jpeg|png)$/i.test(value),
            message: "Image must be a .jpg, .jpeg, or .png file"
        }
    },
    summary: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    registrants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    likes: {
      type: Number,
      default: 0
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trainer",
      required: true
    },
    slug: {
      type: String,
      required: true
    },
    schedule: {
      type: String,
      required: false
    }
});

courseSchema.pre("save", function () {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, {lower: true, trim: true});
  }
});


// Model implements the schema and provides functions for working with the objects
module.exports = mongoose.model('Course', courseSchema);

