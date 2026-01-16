const API = "http://localhost:5000";

// Add employee
function addEmployee() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;

  fetch(`${API}/add-employee`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, role })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

// Load dashboard
if (window.location.pathname.includes("dashboard")) {
  fetch(`${API}/employees`)
    .then(res => res.json())
    .then(data => {
      let html = "";

      data.forEach(emp => {
        const taskKeys = Object.keys(emp.tasks);
        const completed = taskKeys.filter(t => emp.tasks[t]).length;
        const total = taskKeys.length;
        const percent = Math.round((completed / total) * 100);

        const statusText = completed === total
  ? "<span style='color:green;'>Onboarding Completed ✅</span>"
  : "<span style='color:orange;'>Onboarding In Progress ⏳</span>";

html += `
  <div class="card">
    <h3>${emp.name} (${emp.role})</h3>
    <p><strong>Status:</strong> ${statusText}</p>


            <p><strong>Progress:</strong> ${completed} / ${total} tasks</p>

            <div class="progress-container">
              <div class="progress-bar" style="width:${percent}%"></div>
            </div>
        `;

        taskKeys.forEach(task => {
          html += `
  <div class="task-row">
    <span class="task-name">${task}</span>
    <span>
      ${emp.tasks[task] ? "✅" : "❌"}
      ${!emp.tasks[task]
        ? `<button onclick="updateTask(${emp.id}, '${task}')">Mark Done</button>`
        : ""}
    </span>
  </div>
`;

        });

        html += `</div>`;
      });

      document.getElementById("employees").innerHTML = html;
    });
}




function updateTask(empId, taskName) {
  fetch(`${API}/update-task`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: empId,
      task: taskName
    })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    location.reload(); // refresh dashboard
  });
}

