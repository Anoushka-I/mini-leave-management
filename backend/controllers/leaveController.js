const LeaveRequest = require("../models/LeaveRequest");
const Employee = require("../models/Employee");

exports.applyLeave = async (req, res) => {
  try {
    const { employeeId, leaveType, startDate, endDate } = req.body;
    const employee = await Employee.findById(employeeId);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    if (new Date(startDate) < new Date(employee.joiningDate)) {
      return res.status(400).json({ message: "Cannot apply leave before joining date" });
    }
    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ message: "End date cannot be before start date" });
    }

    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000*60*60*24)) + 1;
    if (employee.leaveBalance[leaveType] < days) {
      return res.status(400).json({ message: "Insufficient leave balance" });
    }

    const overlappingLeave = await LeaveRequest.findOne({
      employeeId,
      status: "approved",
      $or: [
        { startDate: { $lte: new Date(endDate), $gte: new Date(startDate) } },
        { endDate: { $lte: new Date(endDate), $gte: new Date(startDate) } }
      ]
    });

    if (overlappingLeave) return res.status(400).json({ message: "Overlapping leave request exists" });

    const leaveRequest = new LeaveRequest({ employeeId, leaveType, startDate, endDate });
    await leaveRequest.save();
    res.status(201).json(leaveRequest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { leaveId, action } = req.body;
    const leaveRequest = await LeaveRequest.findById(leaveId);
    if (!leaveRequest) return res.status(404).json({ message: "Leave request not found" });
    if (leaveRequest.status !== "pending") return res.status(400).json({ message: "Leave already processed" });

    if (action === "approve") {
      const employee = await Employee.findById(leaveRequest.employeeId);
      const days = Math.ceil((leaveRequest.endDate - leaveRequest.startDate) / (1000*60*60*24)) + 1;
      employee.leaveBalance[leaveRequest.leaveType] -= days;
      await employee.save();
      leaveRequest.status = "approved";
    } else if (action === "reject") {
      leaveRequest.status = "rejected";
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    await leaveRequest.save();
    res.json(leaveRequest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};