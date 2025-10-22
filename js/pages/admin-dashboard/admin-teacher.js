lucide.createIcons();

const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

function togglePassword() {
  const passwordInput = document.getElementById("password");
  const eyeOpen = document.getElementById("eyeOpen");
  const eyeClosed = document.getElementById("eyeClosed");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeOpen.classList.add("hidden");
    eyeClosed.classList.remove("hidden");
  } else {
    passwordInput.type = "password";
    eyeOpen.classList.remove("hidden");
    eyeClosed.classList.add("hidden");
  }
}

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.getElementById("userName").innerText = firstName;
  document.getElementById("userRole").innerText = role;
}
loadUserProfile();

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "admin") {
    window.location.href = "../../../index.html";
  }
});

const toggleBtnProfile = document.getElementById("profileToggleBtn");
const toggleIcon = document.getElementById("cardToggleIcon");
const card = document.getElementById("profileCard");

toggleBtnProfile.addEventListener("click", (event) => {
  event.stopPropagation();
  card.classList.toggle("hidden");
  toggleIcon.classList.toggle("rotate-180");
});

document.addEventListener("click", (e) => {
  if (!card.contains(e.target) && !toggleBtnProfile.contains(e.target)) {
    card.classList.add("hidden");
    toggleIcon.classList.remove("rotate-180");
  }
});

document.addEventListener("click", (e) => {
  if (!card.contains(e.target) && !toggleBtnProfile.contains(e.target)) {
    card.classList.add("hidden");
    toggleBtnProfile.classList.remove("rotate-180");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleStudentFormBtn");
  const modal = document.getElementById("addStudentModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const cancelModalBtn = document.getElementById("cancelModalBtn");
  const spinner = document.getElementById("toggleStudentBtnSpinner");
  const btnText = document.getElementById("toggleStudentBtnText");

  toggleBtn.addEventListener("click", () => {
    spinner.classList.remove("hidden");
    btnText.textContent = "Loading...";

    setTimeout(() => {
      modal.classList.toggle("hidden");
      modal.classList.toggle("flex");
      spinner.classList.add("hidden");

      btnText.textContent = modal.classList.contains("hidden")
        ? "+ Add Teacher"
        : "Close Form";
    }, 500);
  });

  window.closeStudentModal = function () {
    const modal = document.getElementById("addStudentModal");
    const btnText = document.getElementById("toggleStudentBtnText");

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    btnText.textContent = "+ Add Student";
  };

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    btnText.textContent = "+ Add Teacher";
  }

  closeModalBtn.addEventListener("click", () => {
    closeModal();
    loadTeachers();
  });

  cancelModalBtn.addEventListener("click", () => {
    closeModal();
    loadTeachers();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
});

async function loadClasses() {
  try {
    const res = await fetch(`${BASE_URL}/class`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    console.log("Classes API response:", data);

    const select = document.getElementById("select-class");
    if (!select) {
      console.error("❌ Could not find #select-class in DOM");
      return;
    }

    select.innerHTML = "";
    data.classRoom.forEach((cls) => {
      const option = document.createElement("option");
      option.value = cls._id;
      option.textContent = cls.className;
      select.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading classes:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("teacherform");
  const submitBtn = document.getElementById("Save");
  const inputs = form.querySelectorAll("input, select");

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  let emailError = document.getElementById("emailcheck");
  let passwordError = document.getElementById("passwordcheck");

  if (!emailError) {
    emailError = document.createElement("p");
    emailError.id = "emailcheck";
    emailInput.insertAdjacentElement("afterend", emailError);
  }
  if (!passwordError) {
    passwordError = document.createElement("p");
    passwordError.id = "passwordcheck";
    passwordInput.insertAdjacentElement("afterend", passwordError);
  }

  emailError.className = "text-red-500 text-[10px]  mt-1";
  passwordError.className = "text-red-500 text-[10px] mt-1";

  submitBtn.disabled = true;
  submitBtn.classList.add("opacity-50", "cursor-not-allowed");

  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  function isStrongPassword(password) {
    const pattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]{8,}$/;
    return pattern.test(password);
  }

  function validateForm() {
    let allFilled = true;
    let emailValid = isValidEmail(emailInput.value.trim());
    let passwordValid = isStrongPassword(passwordInput.value.trim());

    inputs.forEach((input) => {
      if (input.type !== "button" && input.type !== "submit") {
        if (!input.value.trim()) allFilled = false;
      }
    });

    if (!emailInput.value.trim()) {
      emailError.textContent = "";
    } else if (!emailValid) {
      emailError.textContent = "Please enter a valid email address.";
    } else {
      emailError.textContent = "";
    }

    if (!passwordInput.value.trim()) {
      passwordError.textContent = "";
    } else if (!passwordValid) {
      passwordError.textContent =
        "Password must be 8+ chars, include uppercase, number, and symbol.";
    } else {
      passwordError.textContent = "";
    }

    if (allFilled && emailValid && passwordValid) {
      submitBtn.disabled = false;
      submitBtn.classList.remove("opacity-50", "cursor-not-allowed");
    } else {
      submitBtn.disabled = true;
      submitBtn.classList.add("opacity-50", "cursor-not-allowed");
    }
  }

  inputs.forEach((input) => {
    input.addEventListener("input", validateForm);
    input.addEventListener("change", validateForm);
  });
});

document.getElementById("teacherform").addEventListener("submit", async (e) => {
  e.preventDefault();

  const selectedClass = document.getElementById("select-class").value;

  const payload = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    role: "teacher",
    teacherClass: selectedClass,
  };

  console.log("Payload being sent:", payload);

  try {
    const res = await fetch(`${BASE_URL}/auth/users/sign-up`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    console.log("Response:", result);

    if (res.ok) {
      closeStudentModal();
      showFeedbackModal({
        type: "success",
        title: "Success",
        message: "You have successfully added a Teacher",
        primaryText: "View List",
        secondaryText: "Add another Teacher",
        onPrimary: () => {
          loadTeachers();
          closeModal();
        },
        onSecondary: () => {
          const modal = document.getElementById("addStudentModal");
          if (modal.classList.contains("hidden")) {
            modal.classList.remove("hidden");
            modal.classList.add("flex");
          } else {
            modal.classList.remove("flex");
            modal.classList.add("hidden");
          }
        },
      });
    } else {
      showFeedbackModal({
        type: "error",
        title: "Error",
        message: result.message || "Failed to create teacher",
      });
    }
  } catch (err) {
    console.error("Error creating teacher:", err);
    showFeedbackModal({
      type: "error",
      title: "Error",
      message: "An error occurred while creating teacher",
    });
  }
});

function showFeedbackModal({
  type = "success",
  title = "",
  message = "",
  primaryText = "OK",
  secondaryText = "",
  onPrimary = null,
  onSecondary = null,
}) {
  const modal = document.getElementById("feedbackModal");
  const iconContainer = document.getElementById("feedbackIcon");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackMessage = document.getElementById("feedbackMessage");
  const primaryBtn = document.getElementById("feedbackPrimaryBtn");
  const secondaryBtn = document.getElementById("feedbackSecondaryBtn");

  iconContainer.innerHTML = "";
  iconContainer.className =
    "flex items-center justify-center w-14 h-14 mx-auto rounded-full mb-4";

  if (type === "success") {
    iconContainer.classList.add("bg-green-100");
    iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    `;
  } else {
    iconContainer.classList.add("bg-red-100");
    iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    `;
  }

  feedbackTitle.textContent = title;
  feedbackMessage.textContent = message;
  primaryBtn.textContent = primaryText;
  secondaryBtn.textContent = secondaryText;
  secondaryBtn.classList.toggle("hidden", !secondaryText);

  modal.classList.remove("hidden");

  primaryBtn.onclick = () => {
    modal.classList.add("hidden");
    if (onPrimary) onPrimary();
  };

  secondaryBtn.onclick = () => {
    modal.classList.add("hidden");
    if (onSecondary) onSecondary();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const API_URL = `${BASE_URL}/teacher`;
  const teacherTableBody = document.getElementById("teacherTableBody");

  let currentEditTeacherId = null;

  async function loadTeachers() {
    try {
      teacherTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="py-8 text-center text-gray-500">
          <div class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <span>Loading teachers...</span>
          </div>
        </td>
      </tr>
    `;

      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      const teachers = data.users || [];
      teacherTableBody.innerHTML = "";

      const noTeachersCard = document.getElementById("NoTeachersState");
      const teacherTableContainer = document.getElementById(
        "teacherTableContainer"
      );

      if (teachers.length === 0) {
        teacherTableContainer.classList.add("hidden");
        noTeachersCard.classList.remove("hidden");
        return;
      } else {
        teacherTableContainer.classList.remove("hidden");
        noTeachersCard.classList.add("hidden");
      }

      teachers.forEach((teacher, index) => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 text-gray-600 hover:text-gray-800";
        if (index % 2 === 0) {
          tr.classList.add("bg-white");
        } else {
          tr.classList.add(
            "bg-white",
            "hover:bg-gray-50",
            "text-gray-600",
            "hover:text-gray-800"
          );
        }

        tr.innerHTML = `
        <td class="px-3 py-2">${index + 1}</td>
        <td class="px-3 py-2">${teacher.firstName} ${teacher.lastName}</td>
        <td class="px-3 py-2">${teacher.teacherClass?.className || "N/A"}</td>
        <td class="px-3 py-2">${teacher.email}</td>
        <td class="px-3 py-2">${teacher.role}</td>
        <td class="px-3 py-2 text-right">
          <button onclick="editTeacher('${teacher._id}', '${
          teacher.firstName
        }', '${teacher.lastName}', '${teacher.email}')"
            class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-4 h-4 rounded-full  text-blue-600 "
            title="Edit"><svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.00016 21.7499C1.89432 21.7505 1.78955 21.7288 1.69273 21.686C1.59591 21.6433 1.50922 21.5805 1.43838 21.5019C1.36754 21.4233 1.31415 21.3305 1.28171 21.2298C1.24927 21.129 1.23851 21.0226 1.25016 20.9174L1.82766 15.6674C1.84822 15.4996 1.92486 15.3437 2.04516 15.2249L14.3152 2.95488C14.5381 2.73151 14.8029 2.5543 15.0944 2.43339C15.3859 2.31248 15.6983 2.25024 16.0139 2.25024C16.3295 2.25024 16.642 2.31248 16.9335 2.43339C17.2249 2.5543 17.4897 2.73151 17.7127 2.95488L20.0452 5.28738C20.2685 5.51031 20.4457 5.77509 20.5667 6.06659C20.6876 6.35808 20.7498 6.67056 20.7498 6.98613C20.7498 7.30171 20.6876 7.61419 20.5667 7.90568C20.4457 8.19717 20.2685 8.46196 20.0452 8.68488L7.78266 20.9474C7.66389 21.0677 7.50796 21.1443 7.34016 21.1649L2.09016 21.7424L2.00016 21.7499ZM3.29766 16.0874L2.84766 20.1524L6.91266 19.7024L18.9877 7.62738C19.0716 7.54377 19.1381 7.44442 19.1836 7.33502C19.229 7.22562 19.2524 7.10834 19.2524 6.98988C19.2524 6.87143 19.229 6.75414 19.1836 6.64475C19.1381 6.53535 19.0716 6.436 18.9877 6.35238L16.6477 4.01238C16.564 3.92848 16.4647 3.86191 16.3553 3.81648C16.2459 3.77106 16.1286 3.74767 16.0102 3.74767C15.8917 3.74767 15.7744 3.77106 15.665 3.81648C15.5556 3.86191 15.4563 3.92848 15.3727 4.01238L3.29766 16.0874Z" fill="#4269D9"/>
<path d="M17.7499 10.6575C17.6512 10.6581 17.5534 10.6392 17.462 10.6018C17.3706 10.5645 17.2875 10.5095 17.2174 10.44L12.5599 5.7675C12.49 5.69757 12.4345 5.61456 12.3967 5.52319C12.3588 5.43182 12.3394 5.3339 12.3394 5.235C12.3394 5.13611 12.3588 5.03818 12.3967 4.94682C12.4345 4.85545 12.49 4.77243 12.5599 4.7025C12.6299 4.63257 12.7129 4.5771 12.8042 4.53926C12.8956 4.50141 12.9935 4.48193 13.0924 4.48193C13.1913 4.48193 13.2892 4.50141 13.3806 4.53926C13.472 4.5771 13.555 4.63257 13.6249 4.7025L18.2974 9.375C18.3677 9.44472 18.4235 9.52768 18.4616 9.61907C18.4997 9.71046 18.5193 9.80849 18.5193 9.9075C18.5193 10.0065 18.4997 10.1045 18.4616 10.1959C18.4235 10.2873 18.3677 10.3703 18.2974 10.44C18.2256 10.5113 18.14 10.5674 18.0459 10.6048C17.9518 10.6421 17.8511 10.6601 17.7499 10.6575Z" fill="#4269D9"/>
<path d="M12.564 9.37762L6.7251 15.2166L7.78576 16.2772L13.6247 10.4383L12.564 9.37762Z" fill="#4269D9"/>
<path d="M23 21.75H11C10.8011 21.75 10.6103 21.671 10.4697 21.5303C10.329 21.3897 10.25 21.1989 10.25 21C10.25 20.8011 10.329 20.6103 10.4697 20.4697C10.6103 20.329 10.8011 20.25 11 20.25H23C23.1989 20.25 23.3897 20.329 23.5303 20.4697C23.671 20.6103 23.75 20.8011 23.75 21C23.75 21.1989 23.671 21.3897 23.5303 21.5303C23.3897 21.671 23.1989 21.75 23 21.75Z" fill="#4269D9"/>
</svg>
</button>
          <button onclick="deleteTeacher('${teacher._id}')"
            class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-4 h-4 rounded-full  text-red-600"
            title="Delete"><svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.6875 8.5874H10.8125V17.5874H9.6875V8.5874Z" fill="#FF6568"/>
<path d="M11.9375 8.5874H13.0625V17.5874H11.9375V8.5874Z" fill="#FF6568"/>
<path d="M14.1875 8.5874H15.3125V17.5874H14.1875V8.5874Z" fill="#FF6568"/>
<path d="M5.1875 5.2124H19.8125V6.3374H5.1875V5.2124Z" fill="#FF6568"/>
<path d="M15.2751 5.775H14.2251V4.65C14.2251 4.3125 13.9626 4.05 13.6251 4.05H11.3751C11.0376 4.05 10.7751 4.3125 10.7751 4.65V5.775H9.7251V4.65C9.7251 3.75 10.4751 3 11.3751 3H13.6251C14.5251 3 15.2751 3.75 15.2751 4.65V5.775Z" fill="#FF6568"/>
<path d="M15.875 20.9625H9.125C8.225 20.9625 7.4375 20.2125 7.3625 19.3125L6.3125 5.81255L7.4375 5.73755L8.4875 19.2375C8.525 19.575 8.825 19.8375 9.125 19.8375H15.875C16.2125 19.8375 16.5125 19.5375 16.5125 19.2375L17.5625 5.73755L18.6875 5.81255L17.6375 19.3125C17.5625 20.25 16.775 20.9625 15.875 20.9625Z" fill="#FF6568"/>
</svg>
</button>
        </td>
      `;
        teacherTableBody.appendChild(tr);
      });
    } catch (err) {
      console.error("Failed to load teachers", err);
      teacherTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-4 text-red-500">
          Failed to load teachers. Please try again.
        </td>
      </tr>
    `;
    }
  }

  window.loadTeachers = loadTeachers;

  window.editTeacher = function (id, firstName, lastName, email) {
    currentEditTeacherId = id;
    document.getElementById("editTeacherFirstName").value = firstName;
    document.getElementById("editTeacherLastName").value = lastName;
    document.getElementById("editTeacherEmail").value = email;
    document.getElementById("editTeacherModal").classList.remove("hidden");
  };

  window.closeEditTeacherModal = function () {
    document.getElementById("editTeacherModal").classList.add("hidden");
  };

  document
    .getElementById("editTeacherForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!currentEditTeacherId) return;

      const firstName = document
        .getElementById("editTeacherFirstName")
        .value.trim();
      const lastName = document
        .getElementById("editTeacherLastName")
        .value.trim();

      try {
        const res = await fetch(`${API_URL}/${currentEditTeacherId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ firstName, lastName }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          alert("Edit failed: " + (errorData.message || "Unknown error"));
          return;
        }

        alert("Teacher updated successfully!");
        closeEditTeacherModal();
        await loadTeachers();
      } catch (err) {
        console.error("Edit failed", err);
        alert("Something went wrong. Check console for details.");
      }
    });

  window.deleteTeacher = async function (id) {
    if (!(await confirm("Are you sure you want to delete this teacher?")))
      return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error("Failed to delete teacher");
      }

      alert("Teacher deleted successfully ✅");
      loadTeachers();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete teacher ❌");
    }
  };

  loadClasses();
  loadTeachers();
});
