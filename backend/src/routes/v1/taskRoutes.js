const express = require("express");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../../controllers/taskController");
const { protect } = require("../../middlewares/auth");
const validate = require("../../middlewares/validate");
const {
  mongoIdValidator,
  createTaskValidator,
  updateTaskValidator
} = require("../../validators/taskValidator");

const router = express.Router();

router.use(protect);

router.route("/").post(createTaskValidator, validate, createTask).get(getTasks);

router
  .route("/:id")
  .get(mongoIdValidator, validate, getTaskById)
  .put(updateTaskValidator, validate, updateTask)
  .delete(mongoIdValidator, validate, deleteTask);

module.exports = router;
