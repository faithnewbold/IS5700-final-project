module.exports = (req, res, next) => {
    if (!req.session.user || !req.session.user.roles.includes("admin")) {
        return res.redirect("/auth/login");
    }
    next();
};