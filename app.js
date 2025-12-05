// Import libraries
const path = require("path");
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const mongoose = require('mongoose');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const flash = require("connect-flash");
require("dotenv").config();
const compression = require("compression");
const helmet = require("helmet");

// Import Middleware
const requestLogger = require("./middleware");

// Import Routes
const homeRoutes = require("./routes/home-routes");
const trainerRoutes = require("./routes/trainer-routes");
const eventRoutes = require("./routes/event-routes");
const courseRoutes = require("./routes/course-routes");
const contactRoutes = require("./routes/contact-routes");
const userRoutes = require("./routes/user-routes");
const adminRoutes = require("./routes/admin-routes");
const apiRoutes = require("./routes/api-routes");
const externalApiRoutes = require("./routes/external-api-routes");
const profileRoutes = require("./routes/profile-routes");

const errorController = require("./controllers/error-controller");

// Database connection string
const MONGODB_URI = process.env.MONGODB_URI;

// Initialize session store
const store = new MongoDBStore({
  uri: MONGODB_URI,
  collection: 'sessions'
});

const app = express();

// Set the view engine to ejs
app.set("view engine", "ejs");
app.set("views", "views");

// Layout settings
app.use(expressLayouts);
app.set("layout", "layout");

// compress static resources
app.use(compression());

// set secure headers
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      connectSrc: ["'self'"],
      fontSrc: [
        "'self'",
        "https://fonts.gstatic.com",
        "https://cdn.jsdelivr.net",
        "https://cdnjs.cloudflare.com",
      ],
      frameAncestors: ["'self'"],
      frameSrc: [
        "'self'",
        "https://www.google.com",      // Allow Google Maps iframe
        "https://maps.google.com",
        "https://maps.googleapis.com"
      ],
      imgSrc: [
        "'self'",
        "data:",
        "https://images.dog.ceo",
        "https://maps.gstatic.com",     // Map tiles/images
        "https://*.googleusercontent.com"
      ],
      objectSrc: ["'none'"],
      scriptSrc: [
        "'self'",
        "https://code.jquery.com",
        "https://cdn.jsdelivr.net",
        "https://cdnjs.cloudflare.com",
        "https://maps.googleapis.com",  // Google Maps scripts
        "'unsafe-inline'"
      ],
      styleSrc: [
        "'self'",
        "https://fonts.googleapis.com",
        "https://cdn.jsdelivr.net",
        "https://cdnjs.cloudflare.com",
        "'unsafe-inline'"
      ],
      upgradeInsecureRequests: [],
    },
  })
);

  

// Register session middleware 
app.use(
  session({
    secret: process.env.SESSION_SECRET, 
    resave: false, 
    saveUninitialized: false, 
    store: store, 
    cookie: {
      maxAge : 1000 * 60 * 60, 
      sameSite: true 
    }
  })
);

// enable flash messages
app.use(flash());

// Middleware
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.locals.currentUser = req.session.user;
  res.locals.successMessage = req.flash("success");
  res.locals.isAuthenticated = !!req.session.user;
  res.locals.pageClass = res.locals.pageClass || "";
  next();
});

// Use routes
app.use("/trainers", trainerRoutes);
app.use("/events", eventRoutes);
app.use("/courses", courseRoutes);
app.use("/contacts", contactRoutes);
app.use("/auth", userRoutes);
app.use("/admin", adminRoutes);
app.use("/api", apiRoutes);
app.use("/profile", profileRoutes);
app.use("/", externalApiRoutes);
app.use("/", homeRoutes);

// Handle unrecognized requests
app.use(errorController.get404);

// Handle server errors
app.use(errorController.get500);

// Launch the app
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Mongoose Connected!");
    // Launch express app
    app.listen(process.env.PORT || 3000);
  })
  .catch((error) => {
    console.error(error);
  });
