const User = require('../models/user-model');
const bcrypt = require('bcryptjs');

exports.getSignup = (req, res, next) => {
    try {
        res.render("signup", { pageTitle: "Signup", errorMessage: null });
    } catch (error) {
        next(new Error("Unable to load signup page."))
    }
  };
  
  exports.getLogin = (req, res, next) => {
    try {
        res.render("login", { pageTitle: "Login", errorMessage: null });
    } catch (error) {
        next(new Error("Unable to load login page."))
    }
  };

exports.postSignup = async (req, res, next) => {
    const { firstName, lastName, email, password, confirm_password } = req.body;
  
    if (password !== confirm_password) {
      return res.render("signup", {
        pageTitle: "Signup",
        errorMessage: "Please make sure your passwords match.",
        entries: req.body,
      });
    }
  
    try {
      const emailUnique = await User.checkEmailUnique(email);
  
      if (!emailUnique) {
        return res.render("signup", {
          pageTitle: "Signup",
          errorMessage: "Sorry, that email address is taken.  Please choose a different one.",
          entries: req.body,
        });
      }


      const user = new User({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password,
        roles: ["user"],
        courses: []
      });
      
      await user.save();
  
      req.session.isAuthenticated = true;
      req.session.user = user;
  
      req.session.save((err) => {
        if (err) {
          console.log("Error saving session: ", err);
        }
        req.flash("success", "Signup Successful!");

        if (req.session.returnTo) {
          let redirectTo = req.session.returnTo;
          delete req.session.returnTo; 
          return res.redirect(redirectTo);
        }
        res.redirect("/");
      });
    } catch (error) {

      console.log(error);
      res.render("signup", {
        pageTitle: "Signup",
        entries: req.body,
        errors: Object.values(err.errors),
      });
    }
  };

// Generic user auth function that can be used for web app or API authentication
exports.authUser = async (req, res, next) => {

    const { email, password } = req.body;
  
    try {

      const user = await User.findOne({ email: email });
      let passwordsMatch = false;
      if (user) {
        passwordsMatch = await user.validatePassword(password);
      }

      res.locals.user = user;
      res.locals.passwordsMatch = passwordsMatch;
      next();

    } catch (error) {
        next(new Error("Login authentication failed. Please try again later."))
    }
  
  }
  

  exports.postLogin = async (req, res, next) => {
  
    const { user, passwordsMatch } = res.locals;
  
  
    if (user && passwordsMatch) {
      req.session.isAuthenticated = true;
      req.session.user = user;

      return req.session.save((err) => {
        console.log(err);
        req.flash("success", `Welcome, ${user.firstName}!`);
  
        if (req.session.returnTo) {
          let redirectTo = req.session.returnTo;
          delete req.session.returnTo; 
          return res.redirect(redirectTo);
        }
        res.redirect("/"); 
      });
    }
    return res.render("login", {
      pageTitle: "Login",
      errorMessage: "Invalid Credentials",
      entries: req.body,
    });
  
}

exports.logout = (req, res, next) => {
    try {
        req.session.destroy((err) => {
            if (err) console.log(err);
            res.redirect("/");
        });
    } catch (error) {
        next (new Error("Unable to logout. Please try again later."))
    }
};