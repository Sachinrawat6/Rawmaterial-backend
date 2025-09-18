const express = require("express");
const { createStyle, getStyle , updateStyle , deleteStyle } = require("../controllers/style.controller");
const router = express.Router();


router.route("/").get(getStyle);
router.route("/").post(createStyle);
router.route("/:id").put(updateStyle);
router.route("/:id").delete(deleteStyle);


module.exports = router;