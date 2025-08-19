## Mini Leave Management System

## Setup
1. Clone the repository
git clone <repo_url>
cd mini-leave-management/backend
2. Install dependencies
    npm install express mongoose
3. Start MongoDB
    mongod
    Make sure MongoDB runs on mongodb://localhost:27017.
4. Run the server
    node app.js
5. Server URL
    http://localhost:5000
6. Test APIs using Postman or any REST client.
## Assumptions
- Each employee starts with 12 casual and 8 sick leave days.
- Leave requests are full-day only.
- Single-level approval workflow: HR approves/rejects leaves.
- Leave balance updates automatically only upon approval.
- Employee ID is unique and used to track leave requests.
## APIs
- POST /api/employee/add → Add employee
- GET /api/employee/:id/leave-balance → Fetch leave balance
- POST /api/leave/apply → Apply leave
- POST /api/leave/update-status → Approve/Reject leave

## Edge Cases Handled
- Leave before joining date
- End date before start date
- Insufficient balance
- Overlapping leave requests
- Employee not found
- Invalid action for leave approval

## Future Improvements
- Half-day leave
- Multi-level approval
- Email notifications
- Web frontend dashboard