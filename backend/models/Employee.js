const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  joiningDate: { type: Date, required: true },
  leaveBalance: {
    casual: { type: Number, default: 12 },
    sick: { type: Number, default: 8 }
  }
});

module.exports = mongoose.model("Employee", employeeSchema);