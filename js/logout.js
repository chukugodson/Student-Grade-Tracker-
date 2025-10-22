const logoutBtn = document.getElementById("logoutBtn");
const logoutModal = document.getElementById("logoutModal");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogout = document.getElementById("confirmLogout");

logoutBtn.addEventListener("click", () => {
  logoutModal.classList.remove("hidden");
});

cancelLogout.addEventListener("click", () => {
  logoutModal.classList.add("hidden");
});

confirmLogout.addEventListener("click", () => {
  localStorage.clear();

  window.location.href = "/index.html";
});


// profile card username and email
// profile card username and email
// profile card username and email
// profile card username and email
const profileNameEl = document.getElementById("profileUserName");
const profileEmailEl = document.getElementById("profileUserEmail");


const firstName = localStorage.getItem("firstName") || "First";
const lastName = localStorage.getItem("lastName") || "Last";
const email = localStorage.getItem("email") || "user@example.com";

const spans = profileNameEl.querySelectorAll("span");
spans[0].textContent = firstName;
spans[1].textContent = lastName;
profileEmailEl.textContent = email;
