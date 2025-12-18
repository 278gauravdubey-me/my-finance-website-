function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("loginMessage").innerText =
      "❌ Invalid username or password";
  }
}
function logout() {
  window.location.href = "login.html";
}function logout() {
  window.location.href = "login.html";
}