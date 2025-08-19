const express = require("express");
const router = express.Router();
const { applyLeave, updateLeaveStatus } = require("../controllers/leaveController");

router.post("/apply", applyLeave);
router.post("/update-status", updateLeaveStatus);

module.exports = router;