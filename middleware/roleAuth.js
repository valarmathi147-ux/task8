const mongoose = require("mongoose");
const User = require("../models/user");

/**
 * Resolve a user from the x-user-id header and enforce the requested role.
 * This is a lightweight identity mechanism for the existing internship API,
 * which does not currently implement login/JWT authentication.
 */
const requireRole = (requiredRole) => async (req, res, next) => {
  try {
    const userId = req.header("x-user-id");

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Missing x-user-id header",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(userId).select("name email role status");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.status === false) {
      return res.status(403).json({
        success: false,
        message: "User account is inactive",
      });
    }

    if (user.role !== requiredRole) {
      return res.status(403).json({
        success: false,
        message: `Access denied. ${requiredRole} role required`,
      });
    }

    req.currentUser = user;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify user role",
    });
  }
};

module.exports = { requireRole };
