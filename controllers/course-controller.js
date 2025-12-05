const Course = require("../models/course-model");
const Trainer = require("../models/trainer-model");
const User = require("../models/user-model");

exports.getCourses = async (req, res, next) => {
  // Get all courses
  try {
    const courses = await Course.find().populate("trainer");

    let populatedUser = null;

    if (req.session.user) {
      populatedUser = await User.findById(req.session.user._id).populate("courses");
    }

    res.render("courses", {
      pageTitle: "Courses",
      pageClass: "courses-page",
      courses,
      currentUser: populatedUser
    });

  } catch (err) {
    console.error(error);
    const customError = new Error("Unable to retrieve courses. Please try again later.");
    next(customError);
  }
};

exports.getCourseDetails = async (req, res, next) => {
  try {
    const course = await Course.findOne({slug: req.params.slug})
      .populate("trainer");

    let user = null;
    if (req.session.user) {
      user = await User.findById(req.session.user._id).populate("courses");
    }

    res.render("course-details", {
      pageTitle: "Course Details",
      course,
      currentUser: user
    });

  } catch (error) {
    console.error(error);
    const customError = new Error("Unable to retrieve course details. Please try again later.");
    next(customError);
  }
};

exports.getTopCoursesByLikes = async (limit, next) => {
  // get top courses for the home page
  try {
    const courses = await Course.find()
      .populate("trainer")
      .sort({likes: -1})
      .limit(limit);

    return courses;
    
  } catch (error) {
    console.error(error);
    const customError = new Error("Unable to retrieve top courses.");
    next(customError);
  }
};

// show the registration form
exports.getRegisterView = async (req, res, next) => {
  try {
    const {courseId} = req.params;
    const courses = await Course.find();
    const selectedCourse = await Course.findById(courseId);

    res.render("register-course", {
      pageTitle: "Register for Course",
      user: req.session.user,
      courses,
      selectedCourse,
      errorMessage: null
    });
  } catch (error) {
    console.error(error);
    res.redirect("/courses");
  }
};

exports.postRegister = async (req, res, next) => {
  const {courseId} = req.body;
  const userId = req.session.user._id;

  try {
    const user = await User.findById(userId);
    const course = await Course.findById(courseId);

    if (!user || !course) {
      return res.render("register-course", {
        pageTitle: "Register for Course",
        user: req.session.user,
        courses: await Course.find(),
        selectedCourse: course,
        errorMessage: "Invalid course or user."
      });
    }

    if (!user.courses.some(c => c.toString() === course._id.toString())) {
      user.courses.push(course._id);
      await user.save();
    }
    
    if (!course.registrants.some(u => u.toString() === userId.toString())) {
      course.registrants.push(userId);
      await course.save();
    }

    req.flash("success", `You are registered for ${course.title}!`);
    req.session.user = await User.findById(userId).populate("courses");
    res.redirect("/courses");
  } catch (error) {
    console.error(error);
    res.render("register-course", {
      pageTitle: "Register for Course",
      user: req.session.user,
      courses: await Course.find(),
      selectedCourse: await Course.findById(courseId),
      errorMessage: "An error occured, please try again"
    });
  };
};

// handle unregistration
exports.postUnregister = async (req, res, next) => {
  const {courseId} = req.body;
  const userId = req.session.user._id;

  try {
    const user = await User.findById(userId);
    const course = await Course.findById(courseId);

    if (!user || !course) return res.redirect("/courses");

    user.courses = user.courses.filter(c => c.toString() !== courseId);
    course.registrants = course.registrants.filter(u => u.toString() !== userId.toString());

    await user.save();
    await course.save();

    req.flash("success", `You have unregistered from ${course.title}.`);
    req.session.user = await User.findById(userId).populate("courses");
    res.redirect("/courses");

  } catch (error) {
    console.error(error);
    req.flash("error", "Could not unregister from the course. Please try again.")
    res.redirect("/courses");
  }
};
