const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  firstName: {
    type: String,
    required: [true, "Please provide your first name"]
  },
  lastName: {
    type: String,
    required: [true, "Please provide your last name"]
  },
  email: {
    type: String,
    required: [true, "Please provide your email address"],
    validate:{
      validator: (value) => { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);},
      message: (props) => `${props.value} is not a valid email address!`
  }
  },
  password: {
    type: String,
    required: [true, "Please provide your password"],
    minLength: [6, "Password must be at least 6 characters"]
  },
  roles: {
    type: [String], 
    enum: ["user", "admin"], 
    default: ["user"], 
    validate: {
      validator: function (roles) {
        return roles.every(role => ["user", "admin"].includes(role));
      },
      message: (props) => `Invalid role(s): ${props.value.join(", ")}. Allowed roles are: user, admin.`
    }
  },
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
  }],
  bio: {
    type: String,
    default: ""
  },
  profileImage: {
    type: String,
    default: "/assets/img/default-user.png"
  }
});

// hash password before saving
userSchema.pre("save", async function () {
  if (this.isModified("password")) { 
    this.password = await bcrypt.hash(this.password, 12);
  }
});

// validate password
userSchema.methods.validatePassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Static method for checking if email is unique
userSchema.statics.checkEmailUnique = async function (email) {
  const user = await this.findOne({email: email});
  return !Boolean(user);
}

module.exports = mongoose.model("User", userSchema, "users");


