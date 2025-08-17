const AuthService = require("../services/auth.service");
const { HttpException } = require("../error/http-exception");
const httpStatus = require("../error/http-status");
const {
  validateSignup,
  validateLogin,
} = require("../validators/auth.validator");

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async signUp(req, res) {
    const { error } = validateSignup(req.body);
    if (error) {
      throw new HttpException(
        httpStatus.BAD_REQUEST.status,
        error.details[0].message
      );
    }
    const data = await this.authService.signUp(req.body);
    res.status(200).json({
      success: true,
      data: data,
      message: "Signup successful",
    });
  }

  async login(req, res) {
    const { error } = validateLogin(req.body);
    if (error) {
      throw new HttpException(
        httpStatus.BAD_REQUEST.status,
        error.details[0].message
      );
    }
    const data = await this.authService.login(req.body);

    res
      .status(200)
      .json({ success: true, data: data.data, message: data.message });
  }
}

module.exports = AuthController;
