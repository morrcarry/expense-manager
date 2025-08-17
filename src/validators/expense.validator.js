const Joi = require("joi");

function validateAddExpense(object) {
  return Joi.object({
    title: Joi.string().min(2).required().messages({
      "string.empty": "Title is required.",
      "string.min": "Title must be at least 2 characters long.",
    }),
    amount: Joi.number().precision(2).positive().required().messages({
      "number.base": "Amount must be a valid number.",
      "number.positive": "Amount must be greater than 0.",
      "any.required": "Amount is required.",
    }),
    category: Joi.string()
      .valid("food", "travel", "shopping", "bills", "other")
      .required()
      .messages({
        "any.only":
          "Category must be one of food, travel, shopping, bills, other.",
        "any.required": "Category is required.",
      }),
    description: Joi.string().allow("").max(200).messages({
      "string.max": "Description cannot be longer than 200 characters.",
    }),
  }).validate(object);
}

function validateUpdateExpense(object) {
  return Joi.object({
    title: Joi.string().min(2).optional(),
    amount: Joi.number().precision(2).positive().optional(),
    category: Joi.string()
      .valid("food", "travel", "shopping", "bills", "other")
      .optional(),
    description: Joi.string().allow("").max(200).optional(),
  }).validate(object);
}

module.exports = {
  validateAddExpense,
  validateUpdateExpense,
};
