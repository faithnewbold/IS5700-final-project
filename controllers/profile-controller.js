const User = require("../models/user-model");

exports.getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.session.user._id);

        if (!user) {
            const error = new Error("User not found.");
            error.status = 404;
            return next(error);
        }

        res.render("profile", {pageTitle: "Your Profile", user});
    } catch (error) {
        console.error(error);
        const customError = new Error("Unable to load profile.");
        next(customError);  
    }
};

exports.updateProfile = async (req, res, next) => {
    try {
        const updates = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            bio: req.body.bio
        };

        if (req.file) {
            updates.profileImage = `/assets/img/${req.file.filename}`;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.session.user._id,
            updates,
            { new: true, runValidators: true }
        );

        req.session.user = updatedUser; // <-- THIS FIXES DISPLAY

        req.flash("success", "Profile updated!");
        return res.redirect("/profile");

    } catch (error) {
        console.error(error);
        next(new Error("Unable to update profile."));
    }
};
