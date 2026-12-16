
const authMiddleware = (req, res, next) => {
  // Check if the user is logged in
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Please log in first.",
    });
  }

  // Allow the request to continue
  next();
};

module.exports = authMiddleware;
