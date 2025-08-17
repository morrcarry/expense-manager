const { Router } = require("express");
const ExpensesController = require("../controllers/expense.controller");
const { authToken } = require("../middlewares/auth.middleware");

class ExpensesRoute {
  constructor() {
    this.path = "/api/expenses/";
    this.router = Router();
    this.expensesController = new ExpensesController();
    this.initializeRoutes();
  }

  initializeRoutes() {
    this.router.post(
      `${this.path}add`,
      authToken,
      this.expensesController.addExpense.bind(this.expensesController)
    );

    this.router.get(
      `${this.path}get`,
      authToken,
      this.expensesController.getExpense.bind(this.expensesController)
    );

    this.router.put(
      `${this.path}:id`,
      authToken,
      this.expensesController.updateExpense.bind(this.expensesController)
    );

    this.router.delete(
      `${this.path}:id`,
      authToken,
      this.expensesController.deleteExpense.bind(this.expensesController)
    );

    this.router.get(
      `${this.path}monthly`,
      authToken,
      this.expensesController.getMonthlySummary.bind(this.expensesController)
    );
  }
}

module.exports = ExpensesRoute;
