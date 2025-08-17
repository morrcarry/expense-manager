const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const { JWT_SECRET_KEY } = require("../../config/env");
const { HttpException } = require("../error/http-exception");
const httpStatus = require("../error/http-status");
const logger = require("log4js").getLogger("auth.middleware.js");

const authToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];
  const decoded = jwt.verify(token, JWT_SECRET_KEY);
  const user = await User.findById(decoded._id);

  if (!user) {
    throw new HttpException(httpStatus.NOT_FOUND.status, "User not found");
  }

  req.token = token;
  req.user = user;
  next();
};

module.exports = { authToken };
