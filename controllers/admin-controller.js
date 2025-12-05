const Trainer = require("../models/trainer-model");
const Course = require("../models/course-model");
const User = require("../models/user-model");
const Contact = require("../models/contact-model");

const slugify = require("slugify");

exports.getCreateCourse = async (req, res) => {
    const trainers = await Trainer.find();
    res.render("admin/create-course", {pageTitle: "Create Course", trainers});
};

exports.postCreateCourse = async (req, res) => {
    try {
        await Course.create({
            title: req.body.title,
            summary: req.body.summary,
            description: req.body.description,
            price: req.body.price,
            capacity: req.body.capacity,
            trainer: req.body.trainer,
            schedule: req.body.schedule || "",
            image: req.file.filename,
            slug: slugify(req.body.title, {lower: true, trim: true})
        });

        req.flash("success", "Course created successfully!");
        res.redirect("/courses");
    } catch (error) {
        console.error(error);
        req.flash("error", "Could not create new course. Please try again.")
        res.redirect("/admin/create-course");
    };
};

exports.getEditCourse = async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    const trainers = await Trainer.find();
    res.render("admin/edit-course", {pageTitle: "Edit Course", course, trainers});
};

exports.postEditCourse = async (req, res) => {
    try {
        const updateData = {
            title: req.body.title,
            summary: req.body.summary,
            description: req.body.description,
            price: req.body.price,
            capacity: req.body.capacity,
            trainer: req.body.trainer,
            schedule: req.body.schedule
        };

        if (req.file) updateData.image = req.file.filename;

        await Course.findByIdAndUpdate(req.body.courseId, updateData);

        req.flash("success", "Course updated successfully!");
        res.redirect("/courses");

    } catch (error) {
        console.error(error);
        req.flash("error", "Could not edit course. Please try again.")
        res.redirect("/courses");
    }
};

exports.postDeleteCourse = async (req, res) => {
    try {
        const {courseId} = req.body;

        await User.updateMany(
            {courses: courseId},
            {$pull: {courses: courseId}}
        );

        await Course.findByIdAndDelete(courseId);

        req.flash("success", "Course deleted successfully.");
        res.redirect("/courses");

    } catch (error) {
        console.error(error);
        req.flash("error", "Could not delete course. Please try again.")
        res.redirect("/courses");
    }
};

exports.getContactList = async (req, res) => {
    try {
        const contacts = await Contact.find({
            $or: [
                {response: {$exists: false}},
                {response: null},
                {response: ""}
            ]
            }).sort({createdAt: -1});
        res.render("admin/contact-list", {pageTitle: "Contact Requests", contacts});
    } catch (error) {
        console.error(error);
        const customError = new Error("Unable to retrieve contact list.");
        next(customError);
    }
};

exports.getContactResponseForm = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.contactId);
        if (!contact) return res.redirect("/admin/contact-requests");

        res.render("admin/contact-response", {pageTitle: "Respond to Contact", contact});
    } catch (error) {
        console.error(error);
        const customError = new Error("Unable to retrieve contact response form.");
        next(customError);
      }
};

exports.postContactResponse = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.contactId);
        if (!contact) return res.redirect("/admin/contact-requests");

        contact.response = req.body.response;
        contact.responseDate = new Date();
        await contact.save();

        req.flash("success", "Response sent successfully.");
        res.redirect("/admin/contact-requests");
    } catch (error) {
        console.error(error);
        const customError = new Error("Unable to post contact response.");
        next(customError);
    }
};