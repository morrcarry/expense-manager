const Expense = require("../models/expense.model");
const { HttpException } = require("../error/http-exception");
const httpStatus = require("../error/http-status");
const mongoose = require("mongoose");
const logger = require("log4js").getLogger("expenses_service");

class ExpenseService {
  async addExpense(userId, expenseDetails) {
    if (!userId) {
      throw new HttpException(httpStatus.NOT_FOUND.status, "User not found");
    }
    const expense = await Expense.create({
      userId,
      title: expenseDetails.title,
      amount: expenseDetails.amount,
      category: expenseDetails.category,
      description: expenseDetails.description,
    });

    logger.info(`Expense added for user ${userId}`);
    return expense;
  }

  async getExpense(userId, filters) {
    const { page = 1, limit = 10, sort = "desc", sortType = "date" } = filters;

    const sortOptions = {};
    if (sortType === "date") {
      sortOptions.date = sort === "asc" ? 1 : -1;
    } else if (sortType === "amount") {
      sortOptions.amount = sort === "asc" ? 1 : -1;
    }

    const totalRecords = await Expense.countDocuments({ userId });
    const expenses = await Expense.find({ userId })
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(limit);

    logger.info(
      `Fetched ${expenses.length} expenses for user ${userId}, page ${page}`
    );

    return {
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      currentPage: page,
      pageSize: limit,
      expenses,
    };
  }

  async updateExpense(userId, expenseId, updateData) {
    const expense = await Expense.findOneAndUpdate(
      { _id: expenseId, userId },
      updateData,
      { new: true }
    );

    if (!expense) {
      throw new HttpException(
        httpStatus.NOT_FOUND.status,
        "Expense not found or unauthorized"
      );
    }

    logger.info(`Expense ${expenseId} updated for user ${userId}`);
    return expense;
  }

  async deleteExpense(userId, expenseId) {
    const expense = await Expense.findOneAndDelete({ _id: expenseId, userId });

    if (!expense) {
      throw new HttpException(
        httpStatus.NOT_FOUND.status,
        "Expense not found or unauthorized"
      );
    }

    logger.info(`Expense ${expenseId} deleted for user ${userId}`);
    return expense;
  }

  async getMonthlySummary(userId) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59
    );

    const summary = await Expense.aggregate([
      {
        $match: {
          $expr: {
            $and: [
              { $eq: ["$userId", { $toObjectId: userId }] },
              { $gte: ["$date", startOfMonth] },
              { $lte: ["$date", endOfMonth] },
            ],
          },
        },
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          totalAmount: 1,
        },
      },
    ]);

    const total = summary.length > 0 ? summary[0].totalAmount : 0;
    logger.info(`Current month summary for user ${userId}: ${total}`);
    return {
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      totalAmount: total,
    };
  }
}

module.exports = ExpenseService;
