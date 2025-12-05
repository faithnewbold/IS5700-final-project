const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// Schema defines what the object should look like in database
const contactSchema = new Schema({
   name: {
        type: String,
        required: true,
        maxlength: [50, "Name must be 50 characters or fewer."],
        minlength: [1, "Name must be at least 1 character."]
    },
    email: {
        type: String,
        required: [true, 'Please provide an email address.'],
        validate:{
            validator: (value) => { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);},
            message: (props) => `${props.value} is not a valid email address!`
        }
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    postDate:{
        type: Date,
        required: true
    },
    response: {
        type: String,
        default: null
    },
    responseDate: {
        type: Date,
        default: null
    }    
});


// Model implements the schema and provides functions for working with the objects
module.exports = mongoose.model('Contact', contactSchema);
