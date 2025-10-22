document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
  const continueBtn = document.getElementById("continueBtn");
  const signupBtn = document.getElementById("signupBtn");
  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  const stepIndicator = document.getElementById("stepIndicator");
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const emailMessage = document.getElementById("emailMessage");
  const passwordMessage = document.getElementById("passwordMessage");
  const session = document.getElementById("session");

  let selectedTerm = "";

  const eyeOpen = document.getElementById("eyeOpen");
  const eyeClosed = document.getElementById("eyeClosed");
  const togglePasswordBtn = document.getElementById("togglePassword");

  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = password.type === "password";
    password.type = isPassword ? "text" : "password";
    eyeOpen.classList.toggle("hidden", !isPassword);
    eyeClosed.classList.toggle("hidden", isPassword);
  });

  function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "Email is required.";
    if (!emailRegex.test(value)) return "Incorrect email format.";
    return "";
  }

  function validatePassword(value) {
    const valid = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!valid.test(value))
      return "Password must contain at least 1 uppercase and 1 number.";
    return "";
  }

  email.addEventListener("input", () => {
    const message = validateEmail(email.value.trim());
    emailMessage.textContent = message;
    emailMessage.classList.toggle("hidden", !message);
    checkStep1();
  });

  password.addEventListener("input", () => {
    const message = validatePassword(password.value.trim());
    passwordMessage.textContent = message;
    passwordMessage.classList.toggle("hidden", !message);
    checkStep1();
  });

  firstName.addEventListener("input", checkStep1);
  lastName.addEventListener("input", checkStep1);

  function checkStep1() {
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const firstValue = firstName.value.trim();
    const lastValue = lastName.value.trim();

    const emailError = validateEmail(emailValue);
    const passError = validatePassword(passwordValue);

    const allFilled = firstValue && lastValue && emailValue && passwordValue;
    const noErrors = emailError === "" && passError === "";

    if (allFilled && noErrors) {
      continueBtn.disabled = false;
      continueBtn.classList.remove("opacity-50", "cursor-not-allowed");
    } else {
      continueBtn.disabled = true;
      continueBtn.classList.add("opacity-50", "cursor-not-allowed");
    }
  }

  function checkStep2() {
    signupBtn.disabled = !(selectedTerm && session.value.trim());
  }

  continueBtn.addEventListener("click", () => {
    if (continueBtn.disabled) return;
    step1.classList.add("hidden");
    step2.classList.remove("hidden");
    stepIndicator.textContent = "Step 2 of 2";
  });

  const currentYear = new Date().getFullYear();
  session.addEventListener("input", () => {
    if (session.value && session.value < currentYear) {
      session.value = currentYear;
    }
    checkStep2();
  });

  const signupForm = document.getElementById("signupForm");
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    signupBtn.disabled = true;
    signupBtn.textContent = "Loading...";

    const formData = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      password: password.value.trim(),
      term: selectedTerm.trim(),
      session: session.value.trim(),
    };

    const endpoint = `${BASE_URL}/auth/admin/sign-up`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Signup failed. Please try again.");
        step2.classList.add("hidden");
        step1.classList.remove("hidden");
        stepIndicator.textContent = "Step 1 of 2";
      } else {
        alert("Signup successful! Redirecting to login...");
        setTimeout(() => (window.location.href = "/login.html"), 2000);
      }
    } catch (error) {
      alert("Network error. Please try again.");
      step2.classList.add("hidden");
      step1.classList.remove("hidden");
      stepIndicator.textContent = "Step 1 of 2";
    } finally {
      signupBtn.disabled = false;
      signupBtn.textContent = "Sign Up";
    }
  });

  // Dropdown Logic
  const selectBtn = document.getElementById("selectBtn");
  const dropdown = document.getElementById("dropdown");
  const selectedValue = document.getElementById("selectedValue");
  const chevron = document.getElementById("chevron");
  const dropdownItems = document.querySelectorAll(".dropdown-item");

  selectBtn.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
    chevron.classList.toggle("rotate-180");
  });

  dropdownItems.forEach((item) => {
    item.addEventListener("click", () => {
      selectedTerm = item.getAttribute("data-value");
      selectedValue.textContent = item.textContent.trim();
      selectedValue.classList.remove("text-gray-400");
      selectedValue.classList.add("text-gray-900");
      dropdown.classList.add("hidden");
      chevron.classList.remove("rotate-180");
      checkStep2();
    });
  });

  document.addEventListener("click", (e) => {
    if (!selectBtn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add("hidden");
      chevron.classList.remove("rotate-180");
    }
  });
});
