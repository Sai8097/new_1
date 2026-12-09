
let clockedIn = false;

function clockIn() {
  if (clockedIn) {
    alert("Already Clocked In!");
    return;
  }

  clockedIn = true;

  let time = new Date().toLocaleTimeString();

  document.getElementById("clockStatus").innerText =
    "Clocked In at " + time;

  alert("Clock In Successful!");
}

function clockOut() {
  if (!clockedIn) {
    alert("Please Clock In First!");
    return;
  }

  clockedIn = false;

  let time = new Date().toLocaleTimeString();

  document.getElementById("clockStatus").innerText =
    "Clocked Out at " + time;
}

function applyLeave() {
  let name = document.getElementById("name").value;
  let date = document.getElementById("date").value;

  if (name === "" || date === "") {
    alert("Please fill all fields!");
    return;
  }

  document.getElementById("leaveStatus").innerText =
    name + " applied for leave on " + date;

  alert("Leave Request Submitted!");
}
