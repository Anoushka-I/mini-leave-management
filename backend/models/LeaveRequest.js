const mongoose = require("mongoose");

const leaveRequestSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  leaveType: { type: String, enum: ["casual", "sick"], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  appliedOn: { type: Date, default: Date.now }
});

module.exports = mongoose.model("LeaveRequest", leaveRequestSchema);