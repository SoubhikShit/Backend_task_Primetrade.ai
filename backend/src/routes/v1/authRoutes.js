const express = require("express");

const { register, login, me, adminOnly } = require("../../controllers/authController");
const { protect } = require("../../middlewares/auth");
const { allowRoles } = require("../../middlewares/role");
const validate = require("../../middlewares/validate");
const { registerValidator, loginValidator } = require("../../validators/authValidator");

const router = express.Router();

router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.get("/me", protect, me);
router.get("/admin/ping", protect, allowRoles("admin"), adminOnly);

module.exports = router;
