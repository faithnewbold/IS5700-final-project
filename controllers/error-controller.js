// Handle unrecognized requests
exports.get404 = (req, res) => {
    res.status(404).render("error/404", { pageTitle: "Page not found", path: req.originalUrl });
  };
  
  
  // Display custom error message for server errors.
  exports.get500 = (error, req, res, next) => {
    res.status(500).render("error/500", {pageTitle: "Server Error", errorMessage: error.message || "An unexpected error occured."});
  };