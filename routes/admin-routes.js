const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin-controller");
const isAdmin = require("../middleware/is-admin");
const multer = require("../middleware/multer-config");

router.get("/create-course", isAdmin, adminController.getCreateCourse);
router.post("/create-course", isAdmin, multer.single("image"), adminController.postCreateCourse);

router.get("/edit-course/:courseId", isAdmin, adminController.getEditCourse);
router.post("/edit-course/:courseId", isAdmin, multer.single("image"), adminController.postEditCourse);

router.post("/delete-course/:courseId", isAdmin, adminController.postDeleteCourse);

router.get("/contact-requests", isAdmin, adminController.getContactList);

router.get("/contact-requests/:contactId/respond", isAdmin, adminController.getContactResponseForm);

router.post("/contact-requests/:contactId/respond", isAdmin, adminController.postContactResponse);

module.exports = router;