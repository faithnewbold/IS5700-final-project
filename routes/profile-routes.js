const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profile-controller");
const upload = require("../middleware/multer-config");

const isAuth = (req, res, next) => {
    if (!req.session.user) {
        const error = new Error("You must be logged in to access your profile.");
        return next(error);
    }
    next();
};

router.get("/", isAuth, profileController.getProfile);
router.post("/update", isAuth, upload.single("profilePicture"), profileController.updateProfile);

module.exports = router;