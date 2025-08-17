class HttpException extends Error {
  constructor(status, message, data) {
    this.stack = status;
    this.message = message;
    this.data = data;
  }
}

module.exports = { HttpException };
