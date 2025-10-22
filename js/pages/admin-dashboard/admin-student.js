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

if (!token || localStorage.getItem("role") !== "admin") {
  window.location.href = "../../../index.html";
}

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
    btnText.textContent = "+ Add Student";
  }

  closeModalBtn.addEventListener("click", () => {
    closeModal();
    loadStudents();
  });

  cancelModalBtn.addEventListener("click", () => {
    closeModal();
    loadStudents();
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
    const select = document.getElementById("select-class");
    select.innerHTML = '<option value="">Select Class</option>';

    (data.classRoom || []).forEach((cls) => {
      const option = document.createElement("option");
      option.value = cls._id;
      option.textContent = cls.className;
      select.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading classes:", err);
  }
}
loadClasses();

const studentTableBody = document.getElementById("studentTableBody");
let currentEditId = null;

window.loadStudents = async function () {
  try {
    studentTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="py-8 text-center text-gray-500">
          <div class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <span>Loading students...</span>
          </div>
        </td>
      </tr>
    `;

    const res = await fetch(`${BASE_URL}/student`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    const students = data.users || [];
    studentTableBody.innerHTML = "";

    const noTeachersCard = document.getElementById("NoTeachersState");
    const teacherTableContainer = document.getElementById(
      "StudentTableContainer"
    );

    if (students.length === 0) {
      teacherTableContainer.classList.add("hidden");
      noTeachersCard.classList.remove("hidden");
      return;
    } else {
      teacherTableContainer.classList.remove("hidden");
      noTeachersCard.classList.add("hidden");
    }

    function insertBreaks(str, interval = 5) {
      return str.replace(new RegExp(`(.{${interval}})`, "g"), "$1<wbr>");
    }

    students.forEach((student, index) => {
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
      const formattedEmail =
        window.innerWidth < 640
          ? insertBreaks(student.email, 5)
          : student.email;

      tr.innerHTML = `
        <td class="px-3 py-2">${index + 1}</td>
        <td class="px-3 py-2">${student.firstName} ${student.lastName}</td>
        <td class="px-3 py-2">${student.studentClass?.className || "N/A"}</td>
        <td class="px-3 py-2 text-[10px] sm:text-sm break-words whitespace-normal">${formattedEmail}</td>
        <td class="px-3 py-2">${student.role}</td>
        <td class="px-3 py-2 text-right">
          <div class="inline-flex items-center justify-end gap-2">
            <button onclick="editStudent('${student._id}', '${
        student.firstName
      }', '${student.lastName}', '${student.email}')"
              class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-4 h-4 rounded-full  text-blue-600" title="Edit"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.50016 21.7499C1.39432 21.7505 1.28955 21.7288 1.19273 21.686C1.09591 21.6433 1.00922 21.5805 0.938385 21.5019C0.867544 21.4233 0.814149 21.3305 0.781708 21.2298C0.749266 21.129 0.738514 21.0226 0.750158 20.9174L1.32766 15.6674C1.34822 15.4996 1.42486 15.3437 1.54516 15.2249L13.8152 2.95488C14.0381 2.73151 14.3029 2.5543 14.5944 2.43339C14.8859 2.31248 15.1983 2.25024 15.5139 2.25024C15.8295 2.25024 16.142 2.31248 16.4335 2.43339C16.7249 2.5543 16.9897 2.73151 17.2127 2.95488L19.5452 5.28738C19.7685 5.51031 19.9457 5.77509 20.0667 6.06659C20.1876 6.35808 20.2498 6.67056 20.2498 6.98613C20.2498 7.30171 20.1876 7.61419 20.0667 7.90568C19.9457 8.19717 19.7685 8.46196 19.5452 8.68488L7.28266 20.9474C7.16389 21.0677 7.00796 21.1443 6.84016 21.1649L1.59016 21.7424L1.50016 21.7499ZM2.79766 16.0874L2.34766 20.1524L6.41266 19.7024L18.4877 7.62738C18.5716 7.54377 18.6381 7.44442 18.6836 7.33502C18.729 7.22562 18.7524 7.10834 18.7524 6.98988C18.7524 6.87143 18.729 6.75414 18.6836 6.64475C18.6381 6.53535 18.5716 6.436 18.4877 6.35238L16.1477 4.01238C16.064 3.92848 15.9647 3.86191 15.8553 3.81648C15.7459 3.77106 15.6286 3.74767 15.5102 3.74767C15.3917 3.74767 15.2744 3.77106 15.165 3.81648C15.0556 3.86191 14.9563 3.92848 14.8727 4.01238L2.79766 16.0874Z" fill="#4269D9"/>
<path d="M17.2499 10.6575C17.1512 10.6581 17.0534 10.6392 16.962 10.6018C16.8706 10.5645 16.7875 10.5095 16.7174 10.44L12.0599 5.7675C11.99 5.69757 11.9345 5.61456 11.8967 5.52319C11.8588 5.43182 11.8394 5.3339 11.8394 5.235C11.8394 5.13611 11.8588 5.03818 11.8967 4.94682C11.9345 4.85545 11.99 4.77243 12.0599 4.7025C12.1299 4.63257 12.2129 4.5771 12.3042 4.53926C12.3956 4.50141 12.4935 4.48193 12.5924 4.48193C12.6913 4.48193 12.7892 4.50141 12.8806 4.53926C12.972 4.5771 13.055 4.63257 13.1249 4.7025L17.7974 9.375C17.8677 9.44472 17.9235 9.52768 17.9616 9.61907C17.9997 9.71046 18.0193 9.80849 18.0193 9.9075C18.0193 10.0065 17.9997 10.1045 17.9616 10.1959C17.9235 10.2873 17.8677 10.3703 17.7974 10.44C17.7256 10.5113 17.64 10.5674 17.5459 10.6048C17.4518 10.6421 17.3511 10.6601 17.2499 10.6575Z" fill="#4269D9"/>
<path d="M12.064 9.37762L6.2251 15.2166L7.28576 16.2772L13.1247 10.4383L12.064 9.37762Z" fill="#4269D9"/>
<path d="M22.5 21.75H10.5C10.3011 21.75 10.1103 21.671 9.96967 21.5303C9.82902 21.3897 9.75 21.1989 9.75 21C9.75 20.8011 9.82902 20.6103 9.96967 20.4697C10.1103 20.329 10.3011 20.25 10.5 20.25H22.5C22.6989 20.25 22.8897 20.329 23.0303 20.4697C23.171 20.6103 23.25 20.8011 23.25 21C23.25 21.1989 23.171 21.3897 23.0303 21.5303C22.8897 21.671 22.6989 21.75 22.5 21.75Z" fill="#4269D9"/>
</svg>
</button>
            <button onclick="deleteStudent('${student._id}')"
              class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-4 h-4 rounded-full" title="Delete"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.1875 8.5874H10.3125V17.5874H9.1875V8.5874Z" fill="#FF6568"/>
<path d="M11.4375 8.5874H12.5625V17.5874H11.4375V8.5874Z" fill="#FF6568"/>
<path d="M13.6875 8.5874H14.8125V17.5874H13.6875V8.5874Z" fill="#FF6568"/>
<path d="M4.6875 5.2124H19.3125V6.3374H4.6875V5.2124Z" fill="#FF6568"/>
<path d="M14.7751 5.775H13.7251V4.65C13.7251 4.3125 13.4626 4.05 13.1251 4.05H10.8751C10.5376 4.05 10.2751 4.3125 10.2751 4.65V5.775H9.2251V4.65C9.2251 3.75 9.9751 3 10.8751 3H13.1251C14.0251 3 14.7751 3.75 14.7751 4.65V5.775Z" fill="#FF6568"/>
<path d="M15.375 20.9625H8.625C7.725 20.9625 6.9375 20.2125 6.8625 19.3125L5.8125 5.81255L6.9375 5.73755L7.9875 19.2375C8.025 19.575 8.325 19.8375 8.625 19.8375H15.375C15.7125 19.8375 16.0125 19.5375 16.0125 19.2375L17.0625 5.73755L18.1875 5.81255L17.1375 19.3125C17.0625 20.25 16.275 20.9625 15.375 20.9625Z" fill="#FF6568"/>
</svg>
</button>
          </div>
        </td>
      `;
      studentTableBody.appendChild(tr);
    });
  } catch (err) {
    console.error("Failed to load students", err);
    studentTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4 text-red-500">
          Failed to load students. Please try again.
        </td>
      </tr>
    `;
  }
};

window.editStudent = function (id, firstName, lastName, email) {
  currentEditId = id;
  document.getElementById("editFirstName").value = firstName;
  document.getElementById("editLastName").value = lastName;
  document.getElementById("editEmail").value = email;
  document.getElementById("editStudentModal").classList.remove("hidden");
};

window.closeEditModal = function () {
  document.getElementById("editStudentModal").classList.add("hidden");
};

document
  .getElementById("editStudentForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentEditId) return;

    const firstName = document.getElementById("editFirstName").value.trim();
    const lastName = document.getElementById("editLastName").value.trim();

    try {
      const res = await fetch(`${BASE_URL}/student/${currentEditId}`, {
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

      alert("Student updated successfully!");
      closeEditModal();
      await loadStudents();
    } catch (err) {
      console.error("Edit failed", err);
      alert("Something went wrong. Check console for details.");
    }
  });

window.deleteStudent = async function (id) {
  if (!(await confirm("Are you sure you want to delete this student?"))) return;

  try {
    const res = await fetch(`${BASE_URL}/student/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      throw new Error("Failed to delete student");
    }

    alert("Student deleted successfully ✅");
    loadStudents();
  } catch (err) {
    console.error("Delete failed", err);
    alert("Failed to delete student ❌");
  }
};

document.getElementById("studentform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const selectedClass = document.getElementById("select-class").value;

  const payload = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    role: "student",
    studentClass: selectedClass,
  };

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
    if (res.ok) {
      closeStudentModal();
      showFeedbackModal({
        type: "success",
        title: "Success",
        message: "You have successfully added a Student",
        primaryText: "View List",
        secondaryText: "Add another Student",
        onPrimary: () => {
          loadStudents();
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
    iconContainer.classList.add("bg-[#34C759]");
    iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-[white]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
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
loadStudents();
