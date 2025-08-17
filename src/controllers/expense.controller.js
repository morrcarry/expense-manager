const ExpenseService = require("../services/expense.service");
const { HttpException } = require("../error/http-exception");
const httpStatus = require("../error/http-status");
const {
  validateAddExpense,
  validateUpdateExpense,
} = require("../validators/expense.validator");

class ExpenseController {
  constructor() {
    this.expenseService = new ExpenseService();
  }

  async addExpense(req, res) {
    const { error } = validateAddExpense(req.body);
    if (error) {
      throw new HttpException(
        httpStatus.BAD_REQUEST.status,
        error.details[0].message
      );
    }

    const data = await this.expenseService.addExpense(req.user.id, req.body);

    res.status(201).json({
      success: true,
      data: data,
      message: "Expense created successfully",
    });
  }

  async getExpense(req, res) {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sort = req.query.sort || "desc";
    const sortType = req.query.sortType || "date";

    const userId = req.user.id;
    const data = await this.expenseService.getExpense(userId, {
      page,
      limit,
      sort,
      sortType,
    });

    res.status(200).json({
      success: true,
      data: data,
      message: "Expenses fetched successfully",
    });
  }

  async getExpenseById(req, res) {
    const { id } = req.params;
    const data = await this.expenseService.getExpenseById(id);
    if (!data) {
      throw new HttpException(httpStatus.NOT_FOUND.status, "Expense not found");
    }
    res.status(200).json({
      success: true,
      data: data,
      message: "Expense fetched successfully",
    });
  }

  async updateExpense(req, res) {
    const { id } = req.params;
    const { error } = validateUpdateExpense(req.body);
    if (error) {
      throw new HttpException(
        httpStatus.BAD_REQUEST.status,
        error.details[0].message
      );
    }

    const data = await this.expenseService.updateExpense(
      req.user.id,
      id,
      req.body
    );
    if (!data) {
      throw new HttpException(httpStatus.NOT_FOUND.status, "Expense not found");
    }

    res.status(200).json({
      success: true,
      data: data,
      message: "Expense updated successfully",
    });
  }

  async deleteExpense(req, res) {
    const { id } = req.params;
    const data = await this.expenseService.deleteExpense(req.user.id, id);
    if (!data) {
      throw new HttpException(httpStatus.NOT_FOUND.status, "Expense not found");
    }

    res.status(200).json({
      success: true,
      data: data,
      message: "Expense deleted successfully",
    });
  }

  async getMonthlySummary(req, res) {
    const userId = req.user.id;

    const data = await this.expenseService.getMonthlySummary(userId);

    res.status(200).json({
      success: true,
      data: data,
      message: "Monthly summary fetched successfully",
    });
  }
}

module.exports = ExpenseController;
