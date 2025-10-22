const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");

lucide.createIcons();
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

document.addEventListener("DOMContentLoaded", () => {
  const role = localStorage.getItem("role");
  if (!token || role !== "teacher") {
    window.location.href = "../../../index.html";
  }
});

async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");
  document.getElementById("userName").innerText = firstName || "";
  document.getElementById("userRole").innerText = role || "";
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

const saveBtn = document.getElementById("saveGradesBtn");
const loadBtn = document.getElementById("loadGradesBtn");
const classSelect = document.getElementById("select-class");
const subjectSelect = document.getElementById("select-subject");
const assessmentSelect = document.getElementById("select-assessment");
const tbody = document.getElementById("studentsBody");
const spinner = document.getElementById("loadingSpinner");
const saveSpinner = document.getElementById("saveSpinner");
if (gradeEntryTable) gradeEntryTable.classList.add("hidden");

let allClasses = [];

function validateSelections() {
  if (classSelect.value && subjectSelect.value && assessmentSelect.value) {
    loadBtn.disabled = false;
    saveBtn.disabled = false;
  } else {
    loadBtn.disabled = true;
    saveBtn.disabled = true;
  }
}

[classSelect, subjectSelect, assessmentSelect].forEach((el) =>
  el.addEventListener("change", validateSelections)
);

async function loadClasses() {
  try {
    const res = await fetch(`${BASE_URL}/class/teacher`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    console.log("Classes API response:", data);

    allClasses = data.classes || [];
    classSelect.innerHTML = '<option value="">--Select class--</option>';

    allClasses.forEach((cls) => {
      const option = document.createElement("option");
      option.value = cls._id;
      option.textContent = cls.className;
      classSelect.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading classes:", err);
  }
}

classSelect.addEventListener("change", async () => {
  const classId = classSelect.value;
  subjectSelect.innerHTML = '<option value="">--Select subject--</option>';
  tbody.innerHTML = "";
  if (!classId) return;

  try {
    const res = await fetch(`${BASE_URL}/subject/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    console.log("Subjects API response:", data);

    const subjects = data.subjects || [];
    if (subjects.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "No subjects found";
      subjectSelect.appendChild(option);
    } else {
      subjects.forEach((subj) => {
        const option = document.createElement("option");
        option.value = subj._id;
        option.textContent = subj.subjectName;
        subjectSelect.appendChild(option);
      });
    }
  } catch (err) {
    console.error("Error loading subjects:", err);
  }

  validateSelections();
});

function loadStudentsForClass(classId) {
  const selectedClass = allClasses.find((c) => c._id === classId);
  tbody.innerHTML = "";
  spinner.classList.remove("hidden");

  setTimeout(() => {
    if (!selectedClass || !selectedClass.studentIds?.length) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="py-4 text-gray-500">No students found for this class.</td></tr>';
      saveBtn.disabled = true;
      spinner.classList.add("hidden");
      return;
    }

    selectedClass.studentIds.forEach((student) => {
      const row = document.createElement("tr");
      row.dataset.studentId = student._id;
      row.innerHTML = `
          <td class="px-3 py-2">${student.firstName} ${student.lastName}</td>
          <td class="px-3 py-2"><input type="number" name="test-${student._id}" class="sm:w-[90px] w-20 border rounded-[10px] px-2 py-1.5" /></td>
          <td class="px-3 py-2"><input type="number" name="exam-${student._id}" class="sm:w-[90px] w-20 border rounded-[10px] px-2 py-1.5" /></td>
          <td class="px-3 py-2">100</td>
          <td class="px-3 py-2"><input type="text" name="remark-${student._id}" class="sm:w-[120px] w-28 border rounded-[10px] px-2 py-1.5" /></td>
        `;
      tbody.appendChild(row);
    });

    spinner.classList.add("hidden");
    saveBtn.disabled = false;
  }, 600);
}

loadBtn.addEventListener("click", () => {
  const classId = classSelect.value;
  const gradeEntryTable = document.getElementById("gradeEntryTable");

  if (!classId) return alert("Please select a class first");

  gradeEntryTable.classList.add("hidden");

  loadStudentsForClass(classId);

  gradeEntryTable.classList.remove("hidden");
});

const saveText = document.getElementById("saveText");

saveBtn.addEventListener("click", async () => {
  const classId = classSelect.value;
  const subjectId = subjectSelect.value;
  const assessment = assessmentSelect.value;

  if (!classId || !subjectId || !assessment) {
    return alert("Please select class, subject, and assessment.");
  }

  const selectedClass = allClasses.find((c) => c._id === classId);
  if (!selectedClass) return alert("Invalid class selected");

  const rows = Array.from(document.querySelectorAll("#studentsBody tr"));
  if (rows.length === 0) return alert("No students to save grades for.");

  saveBtn.disabled = true;
  saveSpinner.classList.remove("hidden");
  saveText.textContent = "Saving...";

  try {
    const gradeRecords = rows.map((row) => {
      const studentId = row.dataset.studentId;
      const test = Number(
        row.querySelector(`[name="test-${studentId}"]`).value || 0
      );
      const exam = Number(
        row.querySelector(`[name="exam-${studentId}"]`).value || 0
      );
      const remark =
        row.querySelector(`[name="remark-${studentId}"]`).value || "";

      return {
        teacherId: selectedClass.teacherId,
        studentId,
        subjectId,
        schoolId: selectedClass.schoolId,
        classId,
        assignmentName: assessment,
        test,
        exam,
        remark,
      };
    });

    const res = await fetch(`${BASE_URL}/grades`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ grades: gradeRecords }),
    });

    const result = await res.json();

    if (!res.ok) {
      console.error("Save failed:", result);
      showFeedbackModal(
        "error",
        "Save Failed",
        result.message || "Unknown error occurred."
      );
    } else {
      showFeedbackModal("success", "Success", "All grades saved successfully!");
      tbody.innerHTML = "";
      saveBtn.disabled = true;
    }
  } catch (err) {
    console.error("Error saving grades:", err);
    showFeedbackModal("error", "Error", "Failed to save grades.");
  } finally {
    saveSpinner.classList.add("hidden");
    saveText.textContent = "Save Grades";
    saveBtn.disabled = false;
    validateSelections();
  }

  function showFeedbackModal(type, title, message) {
    const modal = document.getElementById("feedbackModal");
    const iconContainer = document.getElementById("feedbackIcon");
    const feedbackTitle = document.getElementById("feedbackTitle");
    const feedbackMessage = document.getElementById("feedbackMessage");
    const primaryBtn = document.getElementById("feedbackPrimaryBtn");

    iconContainer.className =
      "flex items-center justify-center w-14 h-14 mx-auto rounded-full mb-4";
    iconContainer.innerHTML = "";

    feedbackTitle.textContent = title;
    feedbackMessage.textContent = message;

    if (type === "success") {
      iconContainer.classList.add("bg-green-100");
      iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    `;
    } else if (type === "error") {
      iconContainer.classList.add("bg-red-100");
      iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    `;
    }

    modal.classList.remove("hidden");

    primaryBtn.onclick = () => modal.classList.add("hidden");
  }
});

loadClasses();
loadBtn.disabled = true;
saveBtn.disabled = true;
