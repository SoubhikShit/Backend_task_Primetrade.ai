const { body, param } = require("express-validator");

const mongoIdValidator = [
  param("id").isMongoId().withMessage("Invalid task id")
];

const createTaskValidator = [
  body("title").trim().isLength({ min: 3, max: 120 }).withMessage("Title must be 3-120 chars"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description must be at most 1000 chars"),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "done"])
    .withMessage("Invalid status")
];

const updateTaskValidator = [
  ...mongoIdValidator,
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("Title must be 3-120 chars"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description must be at most 1000 chars"),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "done"])
    .withMessage("Invalid status")
];

module.exports = { mongoIdValidator, createTaskValidator, updateTaskValidator };
