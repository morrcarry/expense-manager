const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const { HttpException } = require("../error/http-exception");
const httpStatus = require("../error/http-status");
const logger = require("log4js").getLogger("auth_service");
const { SALT } = require("../../config/env");

class AuthService {
  async signUp(signupDetails) {
    let user = await User.findOne({ email: signupDetails.email });

    if (user) {
      throw new HttpException(
        httpStatus.CONFLICT.status,
        "Email already exists , Please use different email"
      );
    }

    const hashedPassword = await bcrypt.hash(
      signupDetails.password,
      Number(SALT)
    );

    user = await User.create({
      name: signupDetails.name,
      email: signupDetails.email,
      password: hashedPassword,
    });
    logger.info(
      `User successfully signed up with email ${signupDetails.email}`
    );
    return user;
  }

  async login(loginDetails) {
    console.log("one");
    const user = await User.findOne({ email: loginDetails.email });

    const password = await bcrypt.compare(loginDetails.password, user.password);
    if (!password) {
      throw new HttpException(
        httpStatus.UNAUTHORIZED.status,
        "Invalid Password"
      );
    }

    const token = await user.generateAuthToken();
    logger.info(`User logged in successfully with email ${loginDetails.email}`);
    return { data: { token, user }, message: "Login Successfull" };
  }
}

module.exports = AuthService;
