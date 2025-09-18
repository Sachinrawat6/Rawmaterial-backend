const express = require("express");
const { createUser, getUsers , updateUser, deleteUser, resetPassword, login, logout } = require("../controllers/user.controller");
const router = express.Router();


router.route("/register").post(createUser);
router.route("/").get(getUsers);
router.route("/:id").put(updateUser);
router.route("/:id").delete(deleteUser);
router.route("/reset-password").patch(resetPassword);
router.route("/login").post(login);
router.route("/logout").post(logout);
// router.route("/forget-password").patch(forgetPassword);

module.exports = router;