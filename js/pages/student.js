async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.getElementById("userName").innerText = firstName;
  document.getElementById("userRole").innerText = role;
}

loadUserProfile();

