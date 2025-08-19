const express = require("express");
const mongoose = require("mongoose");
const { MONGO_URI, PORT } = require("./config");
const employeeRoutes = require("./routes/employeeRoutes");
const leaveRoutes = require("./routes/leaveRoutes");

const app = express();
app.use(express.json());

app.use("/api/employee", employeeRoutes);
app.use("/api/leave", leaveRoutes);

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log(err));