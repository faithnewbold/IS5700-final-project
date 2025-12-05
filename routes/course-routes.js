const express = require("express");
const router = express.Router();
const courseController = require("../controllers/course-controller");
const {requireLogin} = require("../middleware/auth");

router.get("/", courseController.getCourses);

router.get("/register/:courseId", requireLogin, courseController.getRegisterView);

router.post("/register", requireLogin, courseController.postRegister);

router.post("/:courseId/unregister", requireLogin, courseController.postUnregister);

router.get("/:slug", courseController.getCourseDetails);

module.exports = router;
