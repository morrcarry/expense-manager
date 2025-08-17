const AuthRoute = require("./auth.routes");
const ExpenseRoute = require("./expense.routes");

module.exports = [new AuthRoute(), new ExpenseRoute()];
