function decodeJwt(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginBtn = document.getElementById("loginBtn");

  function validateLoginFields() {
    const email = emailInput.value?.trim();
    const password = passwordInput.value?.trim();

    if (email && password) {
      loginBtn.disabled = false;
      loginBtn.classList.remove("opacity-50", "cursor-not-allowed");
    } else {
      loginBtn.disabled = true;
      loginBtn.classList.add("opacity-50", "cursor-not-allowed");
    }
  }

  loginBtn.disabled = true;
  loginBtn.classList.add("opacity-50", "cursor-not-allowed");

  emailInput.addEventListener("input", validateLoginFields);
  passwordInput.addEventListener("input", validateLoginFields);

  const runAutofillCheck = () => {
    validateLoginFields();
    let attempts = 0;
    const maxAttempts = 10;

    const interval = setInterval(() => {
      validateLoginFields();
      attempts++;
      if (!loginBtn.disabled || attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 200);
  };

  requestAnimationFrame(runAutofillCheck);
  window.addEventListener("load", runAutofillCheck);
  window.addEventListener("pageshow", runAutofillCheck);

  emailInput.addEventListener("animationstart", (e) => {
    if (e.animationName === "onAutoFillStart") validateLoginFields();
  });
  passwordInput.addEventListener("animationstart", (e) => {
    if (e.animationName === "onAutoFillStart") validateLoginFields();
  });

  const style = document.createElement("style");
  style.textContent = `
    @keyframes onAutoFillStart {}
    input:-webkit-autofill {
      animation-name: onAutoFillStart;
      animation-duration: 0.001s;
    }
  `;
  document.head.appendChild(style);

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    loginBtn.disabled = true;
    loginBtn.textContent = "Loading...";

    const formData = {
      email: emailInput.value.trim(),
      password: passwordInput.value.trim(),
    };

    try {
      const response = await fetch(
        "https://be.trackademic.kode.camp/api/v1/auth/sign-in",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        const token = data.token || data.data?.token;
        const user = data.user || data.data?.user || {};
        if (!token || !user.role) throw new Error("Unexpected response format");

        localStorage.setItem("token", token);
        const decoded = decodeJwt(token);

        localStorage.setItem("role", user.role || decoded.role || "");
        localStorage.setItem("firstName", user.firstName || "");
        localStorage.setItem("lastName", user.lastName || "");
        localStorage.setItem("userId", user.userId || decoded.userId || "");
        localStorage.setItem("email", decoded.email || "");
        localStorage.setItem(
          "currentTerm",
          user.currentTerm || decoded.currentTerm || ""
        );
        localStorage.setItem(
          "currentSession",
          user.currentSession || decoded.currentSession || ""
        );

        const role = (user.role || decoded.role || "").toLowerCase().trim();
        if (role === "admin")
          window.location.href = "/pages/admin/admin-dashboard.html";
        else if (role === "teacher")
          window.location.href = "/pages/teachers/teacher-dashboard.html";
        else if (role === "student")
          window.location.href = "/pages/students/student-dashboard.html";
        else alert("Unknown role: " + role);
      } else {
        alert(data.message || "Login failed. Try again!");
        loginBtn.disabled = false;
        loginBtn.textContent = "Log in";
      }
    } catch (err) {
      console.error("Error during login:", err);
      alert("Something went wrong. Please try again.");
      loginBtn.disabled = false;
      loginBtn.textContent = "Log in";
    }
  });
});
