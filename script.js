function login() {
  const nationalId = document.getElementById("nationalId").value;
  const password = document.getElementById("password").value;

  if (nationalId === "" || password === "") {
    alert("Please enter your login details.");
    return;
  }

  document.querySelector(".card").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

function bookAppointment() {
  const agency = document.getElementById("agency").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (date === "" || time === "") {
    alert("Please select date and time.");
    return;
  }

  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("confirmation").classList.remove("hidden");

  document.getElementById("details").innerHTML =
    `Agency: <b>${agency}</b><br>
     Date: <b>${date}</b><br>
     Time: <b>${time}</b>`;
}
