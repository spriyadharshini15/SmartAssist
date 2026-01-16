const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let employees = [];

// Add new employee
app.post("/add-employee", (req, res) => {
  const { name, role } = req.body;

  let tasks = {};

  if (role === "Developer") {
    tasks = {
      laptop: false,
      email: false,
      software: false,
      github: false
    };
  } else if (role === "Tester") {
    tasks = {
      laptop: false,
      email: false,
      testingTools: false
    };
  } else {
    // Default role (HR / Others)
    tasks = {
      laptop: false,
      email: false,
      portalAccess: false
    };
  }

  const employee = {
    id: Date.now(),
    name,
    role,
    tasks
  };

  employees.push(employee);
  res.json({ message: "Employee added with role-based tasks" });
});


// Get all employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// Update task status
app.post("/update-task", (req, res) => {
  const { id, task } = req.body;
  const emp = employees.find(e => e.id === id);
  if (emp) {
    emp.tasks[task] = true;
    res.json({ message: "Task updated" });
  } else {
    res.json({ message: "Employee not found" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
