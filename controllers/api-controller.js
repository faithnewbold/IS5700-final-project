const Course = require("../models/course-model");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const JWT_SECRET = process.env.JWT_SECRET;

// Retrieve API token
exports.getToken = (req, res) => {
    try {
        const token = jwt.sign(
            {api: true},
            JWT_SECRET,
            { expiresIn: "24h" }
        );

        res.json({token});

    } catch (error) {
        console.error(error);
        const customError = new Error("Failed to generate API token.");
        next(customError);
    }
};

// verify token
exports.verifyToken = (req, res, next) => {
    try {
        const token = req.query.token;

        if (!token) {
            throw new Error("Missing token.")
        }

        jwt.verify(token, JWT_SECRET, (err, decoded) => {
            if (err) {
                throw new Error("Invalid or expired token.")
            }

            next();
        });
    } catch (error) {
        console.error(error);
        const customError = new Error("Authentication failed.");
        next(customError);
    }
};

exports.getCourses = async (req, res) => {
    try {
        let courses = await Course.find().lean();

        courses = courses.map((course) => {
            delete course.registrants;

            course.imageUrl = `http://localhost:3000/img/${course.image}`;

            return course;
        });

        res.json(courses);
    } catch (error) {
        console.error(error);
        const customError = new Error("Failed to retrieve course data.");
        next(customError);
    }
};

// external api function
exports.getDogImages = async (req, res) => {
    try {
        const response = await axios.get("https://dog.ceo/api/breeds/image/random/10");

        const images = response.data.message;

        res.render("external-api", {
            pageTitle: "Random Dog Images",
            images
        });
    } catch (error) {
        console.error(error);
        const customError = new Error("Unable to load dog images. Please try again later.");
        next(customError);
    }
};