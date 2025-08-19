const Employee = require("../models/Employee");

exports.addEmployee = async (req, res) => {
  try {
    const { name, email, department, joiningDate } = req.body;
    const employee = new Employee({ name, email, department, joiningDate });
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLeaveBalance = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee.leaveBalance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};