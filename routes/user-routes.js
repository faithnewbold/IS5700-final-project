const express = require("express");
const router = express.Router();
const userController = require("../controllers/user-controller");

router.get("/signup", userController.getSignup);
router.post("/signup", userController.postSignup);

router.get("/login", userController.getLogin);
router.post("/login", userController.authUser, userController.postLogin);

router.get("/logout", userController.logout);

module.exports = router;
