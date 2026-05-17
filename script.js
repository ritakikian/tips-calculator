let employeeCount = 0;

function addEmployee() {
  employeeCount++;

  const employeesDiv = document.getElementById("employees");

  const employeeDiv = document.createElement("div");
  employeeDiv.className = "employee";

  employeeDiv.innerHTML = `
    <input type="text" placeholder="Employee name" class="employeeName">
    <input type="number" placeholder="Hours worked" class="employeeHours">
  `;

  employeesDiv.appendChild(employeeDiv);
}

function calculateTips() {
  const totalTips = parseFloat(document.getElementById("totalTips").value);
  const names = document.querySelectorAll(".employeeName");
  const hours = document.querySelectorAll(".employeeHours");
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  if (isNaN(totalTips) || totalTips <= 0) {
    resultsDiv.innerHTML = "<p>Please enter a valid total tips amount.</p>";
    return;
  }

  let totalHours = 0;

  hours.forEach(hourInput => {
    const hour = parseFloat(hourInput.value);
    if (!isNaN(hour) && hour > 0) {
      totalHours += hour;
    }
  });

  if (totalHours === 0) {
    resultsDiv.innerHTML = "<p>Please enter employee hours.</p>";
    return;
  }

  const tipPerHour = totalTips / totalHours;

  resultsDiv.innerHTML += `
    <div class="result-card">
      <strong>Total Hours:</strong> ${totalHours.toFixed(2)}<br>
      <strong>Tip Per Hour:</strong> $${tipPerHour.toFixed(2)}
    </div>
  `;

  for (let i = 0; i < names.length; i++) {
    const name = names[i].value || `Employee ${i + 1}`;
    const employeeHours = parseFloat(hours[i].value);

    if (!isNaN(employeeHours) && employeeHours > 0) {
      const employeeTip = employeeHours * tipPerHour;

      resultsDiv.innerHTML += `
        <div class="result-card">
          <strong>${name}</strong><br>
          Hours: ${employeeHours}<br>
          Tip Amount: $${employeeTip.toFixed(2)}
        </div>
      `;
    }
  }
}

addEmployee();