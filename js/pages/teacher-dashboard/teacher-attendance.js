lucide.createIcons();
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");

document.addEventListener("DOMContentLoaded", () => {
  const role = localStorage.getItem("role");
  if (!token || role !== "teacher") {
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

async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.getElementById("userName").innerText = firstName || "";
  document.getElementById("userRole").innerText = role || "";
}
loadUserProfile();

let allClasses = [];

async function loadClasses() {
  try {
    const res = await fetch(`${BASE_URL}/class/teacher`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    console.log("Classes API response:", data);

    allClasses = data.classes || [];
    const select = document.getElementById("select-class");
    select.innerHTML = '<option value="">--Select class--</option>';

    allClasses.forEach((cls) => {
      const option = document.createElement("option");
      option.value = cls._id;
      option.textContent = cls.className;
      select.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading classes:", err);
  }
}

function loadStudentsForClass(classId) {
  const selectedClass = allClasses.find((c) => c._id === classId);
  const tbody = document.getElementById("studentsBody");

  tbody.innerHTML = `
      <tr>
        <td colspan="3" class="py-6 text-center">
          <div class="flex justify-center items-center gap-2">
            <svg class="animate-spin h-5 w-5 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <span>Loading students...</span>
          </div>
        </td>
      </tr>
    `;

  setTimeout(() => {
    tbody.innerHTML = "";

    if (!selectedClass || !selectedClass.studentIds?.length) {
      tbody.innerHTML = `
          <tr>
            <td colspan="3" class="py-4 text-gray-500">
              No students found for this class.
            </td>
          </tr>`;
      document.getElementById("saveAttendanceBtn").disabled = true;
      return;
    }

    selectedClass.studentIds.forEach((student, index) => {
      const row = document.createElement("tr");
      row.dataset.studentId = student._id;
      if (index % 2 === 0) {
        row.classList.add("bg-white");
      } else {
        row.classList.add("bg-gray-50");
      }
      row.innerHTML = `
          <td class="px-3 py-2">${student.firstName} ${student.lastName}</td>
          <td class="px-3 py-2">
            <input type="radio" name="status-${student._id}" value="present" />
          </td>
          <td class="px-3 py-2">
            <input type="radio" name="status-${student._id}" value="absent" checked />
          </td>
        `;
      tbody.appendChild(row);
    });

    document.getElementById("saveAttendanceBtn").disabled = false;
  }, 800);
}

document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("attendance-date");
  const classSelect = document.getElementById("select-class");
  const loadBtn = document.getElementById("loadStudentsBtn");
  const saveBtn = document.getElementById("saveAttendanceBtn");
  const mainAttendanceTable = document.getElementById("mainAttendanceTable");

  if (mainAttendanceTable) mainAttendanceTable.classList.add("hidden");

  const disableButton = (btn) => {
    btn.disabled = true;
    btn.classList.add("opacity-50", "cursor-not-allowed");
    btn.classList.remove("hover:bg-blue-800");
  };

  const enableButton = (btn) => {
    btn.disabled = false;
    btn.classList.remove("opacity-50", "cursor-not-allowed");
    btn.classList.add("hover:bg-blue-800");
  };

  if (loadBtn) disableButton(loadBtn);
  if (saveBtn) disableButton(saveBtn);

  const updateLoadButtonState = () => {
    const selectedDate = dateInput.value;
    const selectedClass = classSelect.value;
    if (selectedDate && selectedClass) {
      enableButton(loadBtn);
    } else {
      disableButton(loadBtn);
      disableButton(saveBtn);
      if (mainAttendanceTable) mainAttendanceTable.classList.add("hidden");
    }
  };

  if (dateInput) dateInput.addEventListener("change", updateLoadButtonState);
  if (classSelect)
    classSelect.addEventListener("change", updateLoadButtonState);

  if (loadBtn) {
    loadBtn.addEventListener("click", () => {
      const classId = classSelect.value;
      const selectedDate = dateInput.value;

      if (!classId) return alert("Please select a class first");
      if (!selectedDate) return alert("Please choose a date");

      if (typeof loadStudentsForClass === "function") {
        loadStudentsForClass(classId);
      } else {
        console.warn("loadStudentsForClass function not defined");
      }

      if (mainAttendanceTable) mainAttendanceTable.classList.remove("hidden");
      enableButton(saveBtn);
    });
  }
});

document
  .getElementById("saveAttendanceBtn")
  .addEventListener("click", async () => {
    const classId = document.getElementById("select-class").value;
    const dateInput = document.getElementById("attendance-date").value;

    if (!classId) return alert("Please select a class");
    if (!dateInput) return alert("Please choose a date");

    const dateISO = new Date(dateInput).toISOString();
    const rows = Array.from(
      document.querySelectorAll("#studentsBody tr")
    ).filter((r) => r.dataset?.studentId);

    if (!rows.length) return alert("No students to save attendance for.");

    const attendanceRecords = rows.map((row) => {
      const studentId = row.dataset.studentId;
      const checked = document.querySelector(
        `input[name="status-${studentId}"]:checked`
      );
      return { studentId, status: checked ? checked.value : "absent" };
    });

    const payload = { date: dateISO, classId, attendanceRecords };
    console.log("Saving attendance payload:", payload);

    const saveBtn = document.getElementById("saveAttendanceBtn");
    saveBtn.disabled = true;
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = `
      <span class="flex items-center gap-2">
        <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
        </svg>
        Saving...
      </span>
    `;

    try {
      const res = await fetch(`${BASE_URL}/attendance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const resultText = await res.text();
      let result;
      try {
        result = JSON.parse(resultText);
      } catch {
        result = { message: resultText };
      }

      if (res.ok) {
        showFeedbackModal({
          type: "success",
          title: "Success",
          message: /*result.message ||*/ "Attendance saved successfully!",
          primaryText: "Dismiss",
          onPrimary: () => {
            document.getElementById("studentsBody").innerHTML = "";
            document
              .getElementById("mainAttendanceTable")
              .classList.add("hidden");
            document.getElementById("attendance-date").value = "";

            saveBtn.disabled = true;
            saveBtn.classList.add("opacity-50", "cursor-not-allowed");
            saveBtn.classList.remove("hover:bg-blue-800");
          },
        });
      } else if (res.status === 409) {
        showFeedbackModal({
          type: "warning",
          title: "Already Marked",
          message:
            result.message ||
            "Attendance for this class and date has already been marked.",
          primaryText: "Dismiss",
        });
      } else {
        console.error("Save failed:", result);
        showFeedbackModal({
          type: "error",
          title: "Error",
          message:
            result.message || "Failed to save attendance. Please try again.",
          primaryText: "Dismiss",
        });
      }
    } catch (err) {
      console.error("Error saving attendance:", err);
      alert("Failed to save attendance. Check console for details.");
    } finally {
      saveBtn.innerHTML = originalText;
      saveBtn.disabled = false;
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

loadClasses();
