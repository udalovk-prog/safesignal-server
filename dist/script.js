
function showAlert(type) {
  const overlay = document.getElementById("alertOverlay");
  const title = document.getElementById("alertTitle");
  const message = document.getElementById("alertMessage");

  if (!overlay || !title || !message) return;

  if (type === "air") {
    title.textContent = "ПОВІТРЯНА ТРИВОГА!";
    message.textContent = "Увага! Перейдіть в укриття.";
  } else {
    title.textContent = "ПОЖЕЖНА ТРИВОГА!";
    message.textContent = "Увага! Дотримуйтесь правил евакуації.";
  }

  overlay.style.display = "flex";
}

function closeAlert() {
  document.getElementById("alertOverlay").style.display = "none";
}

function testVibration() {
  if ("vibrate" in navigator) {
    navigator.vibrate([300, 200, 300]);
  } else {
    alert("Вібрація не підтримується цим пристроєм.");
  }
}

function showSafe() {
  alert("Демонстрація: зараз небезпеки немає.");
}
