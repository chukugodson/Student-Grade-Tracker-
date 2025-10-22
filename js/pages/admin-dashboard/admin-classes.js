lucide.createIcons();
const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");
const TOKEN = localStorage.getItem("token");
const subjectTableBody = document.getElementById("subjectTableBody");
const subjectModalContainer = document.getElementById("subjectModalContainer");

async function loadSubjectsTable() {
  try {
    subjectTableBody.innerHTML = `
           <tr id="teacherTableLoader">
                  <td colspan="5" class="py-8 text-center text-gray-500">
                    <div class="flex items-center justify-center gap-2">
                      <svg
                        class="animate-spin h-5 w-5 text-blue-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          class="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          stroke-width="4"
                        ></circle>
                        <path
                          class="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                      </svg>
                      <span>Loading ...</span>
                    </div>
                  </td>
                </tr>`;

    const res = await fetch(`${BASE_URL}/subject/`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);

    const subjects = Array.isArray(data.subjects) ? data.subjects : [];
    subjectTableBody.innerHTML = "";
    subjectModalContainer.innerHTML = "";

    if (subjects.length === 0) {
      subjectTableBody.innerHTML = `
              <tr>
                <td colspan="3" class="text-center py-4 text-gray-500">No subjects found</td>
              </tr>`;
      return;
    }

    subjects.forEach((subject, index) => {
      const tr = document.createElement("tr");
      tr.className = "hover:bg-gray-50";
      tr.innerHTML = `
          <td class="px-4 py-3">${index + 1}</td>
          <td class="px-4 py-3">${subject.subjectName}</td>
          <td class="px-4 py-3 text-right space-x-2">
            <button
              class="edit-btn inline-flex items-center justify-center w-9 h-9 rounded-full  text-blue-600"
              data-id="${subject._id}"
              data-name="${subject.subjectName}"
              title="Edit"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.50016 21.7499C1.39432 21.7505 1.28955 21.7288 1.19273 21.686C1.09591 21.6433 1.00922 21.5805 0.938385 21.5019C0.867544 21.4233 0.814149 21.3305 0.781708 21.2298C0.749266 21.129 0.738514 21.0226 0.750158 20.9174L1.32766 15.6674C1.34822 15.4996 1.42486 15.3437 1.54516 15.2249L13.8152 2.95488C14.0381 2.73151 14.3029 2.5543 14.5944 2.43339C14.8859 2.31248 15.1983 2.25024 15.5139 2.25024C15.8295 2.25024 16.142 2.31248 16.4335 2.43339C16.7249 2.5543 16.9897 2.73151 17.2127 2.95488L19.5452 5.28738C19.7685 5.51031 19.9457 5.77509 20.0667 6.06659C20.1876 6.35808 20.2498 6.67056 20.2498 6.98613C20.2498 7.30171 20.1876 7.61419 20.0667 7.90568C19.9457 8.19717 19.7685 8.46196 19.5452 8.68488L7.28266 20.9474C7.16389 21.0677 7.00796 21.1443 6.84016 21.1649L1.59016 21.7424L1.50016 21.7499ZM2.79766 16.0874L2.34766 20.1524L6.41266 19.7024L18.4877 7.62738C18.5716 7.54377 18.6381 7.44442 18.6836 7.33502C18.729 7.22562 18.7524 7.10834 18.7524 6.98988C18.7524 6.87143 18.729 6.75414 18.6836 6.64475C18.6381 6.53535 18.5716 6.436 18.4877 6.35238L16.1477 4.01238C16.064 3.92848 15.9647 3.86191 15.8553 3.81648C15.7459 3.77106 15.6286 3.74767 15.5102 3.74767C15.3917 3.74767 15.2744 3.77106 15.165 3.81648C15.0556 3.86191 14.9563 3.92848 14.8727 4.01238L2.79766 16.0874Z" fill="#4269D9"/>
<path d="M17.2499 10.6575C17.1512 10.6581 17.0534 10.6392 16.962 10.6018C16.8706 10.5645 16.7875 10.5095 16.7174 10.44L12.0599 5.7675C11.99 5.69757 11.9345 5.61456 11.8967 5.52319C11.8588 5.43182 11.8394 5.3339 11.8394 5.235C11.8394 5.13611 11.8588 5.03818 11.8967 4.94682C11.9345 4.85545 11.99 4.77243 12.0599 4.7025C12.1299 4.63257 12.2129 4.5771 12.3042 4.53926C12.3956 4.50141 12.4935 4.48193 12.5924 4.48193C12.6913 4.48193 12.7892 4.50141 12.8806 4.53926C12.972 4.5771 13.055 4.63257 13.1249 4.7025L17.7974 9.375C17.8677 9.44472 17.9235 9.52768 17.9616 9.61907C17.9997 9.71046 18.0193 9.80849 18.0193 9.9075C18.0193 10.0065 17.9997 10.1045 17.9616 10.1959C17.9235 10.2873 17.8677 10.3703 17.7974 10.44C17.7256 10.5113 17.64 10.5674 17.5459 10.6048C17.4518 10.6421 17.3511 10.6601 17.2499 10.6575Z" fill="#4269D9"/>
<path d="M12.064 9.37762L6.2251 15.2166L7.28576 16.2772L13.1247 10.4383L12.064 9.37762Z" fill="#4269D9"/>
<path d="M22.5 21.75H10.5C10.3011 21.75 10.1103 21.671 9.96967 21.5303C9.82902 21.3897 9.75 21.1989 9.75 21C9.75 20.8011 9.82902 20.6103 9.96967 20.4697C10.1103 20.329 10.3011 20.25 10.5 20.25H22.5C22.6989 20.25 22.8897 20.329 23.0303 20.4697C23.171 20.6103 23.25 20.8011 23.25 21C23.25 21.1989 23.171 21.3897 23.0303 21.5303C22.8897 21.671 22.6989 21.75 22.5 21.75Z" fill="#4269D9"/>
</svg>
</button>
            <button
              class="delete-btn inline-flex items-center justify-center w-9 h-9 rounded-full  text-red-600"
              data-id="${subject._id}"
              title="Delete"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.1875 8.5874H10.3125V17.5874H9.1875V8.5874Z" fill="#FF6568"/>
<path d="M11.4375 8.5874H12.5625V17.5874H11.4375V8.5874Z" fill="#FF6568"/>
<path d="M13.6875 8.5874H14.8125V17.5874H13.6875V8.5874Z" fill="#FF6568"/>
<path d="M4.6875 5.2124H19.3125V6.3374H4.6875V5.2124Z" fill="#FF6568"/>
<path d="M14.7751 5.775H13.7251V4.65C13.7251 4.3125 13.4626 4.05 13.1251 4.05H10.8751C10.5376 4.05 10.2751 4.3125 10.2751 4.65V5.775H9.2251V4.65C9.2251 3.75 9.9751 3 10.8751 3H13.1251C14.0251 3 14.7751 3.75 14.7751 4.65V5.775Z" fill="#FF6568"/>
<path d="M15.375 20.9625H8.625C7.725 20.9625 6.9375 20.2125 6.8625 19.3125L5.8125 5.81255L6.9375 5.73755L7.9875 19.2375C8.025 19.575 8.325 19.8375 8.625 19.8375H15.375C15.7125 19.8375 16.0125 19.5375 16.0125 19.2375L17.0625 5.73755L18.1875 5.81255L17.1375 19.3125C17.0625 20.25 16.275 20.9625 15.375 20.9625Z" fill="#FF6568"/>
</svg>
</button>
          </td>`;
      subjectTableBody.appendChild(tr);

      const modal = document.createElement("div");
      modal.id = `subjectEditModal-${subject._id}`;
      modal.className =
        "hidden fixed inset-0 flex items-center justify-center bg-black/50 z-50";
      modal.innerHTML = `
              <div class="bg-white rounded-lg p-6 w-96 shadow-lg">
                <h2 class="text-lg font-semibold mb-4">Edit Subject</h2>
                <input
                  type="text"
                  id="subjectEditInput-${subject._id}"
                  class="w-full border-2 border-[#1E3A8A] px-3 py-2 rounded-lg focus:ring-blue-500 mb-4"
                  value="${subject.subjectName}"
                />
                <div class="flex justify-end gap-2">
                  <button onclick="closeSubjectEditModal('${subject._id}')"
                    class="px-4 py-2 bg-white text-[#1E3A8A] border border-[#1E3A8A] rounded-[10px] hover:bg-gray-50 hover:transition-transform hover:-translate-y-1">
                    Cancel
                  </button>
                  <button onclick="saveSubjectEdit('${subject._id}')"
                    class="px-4 py-2 bg-[#1E3A8A] text-white rounded-[10px] hover:transition-transform hover:-translate-y-1 hover:bg-blue-800">
                    Save
                  </button>
                </div>
              </div>`;
      subjectModalContainer.appendChild(modal);
    });
  } catch (err) {
    console.error("❌ Failed to load subjects:", err);
    subjectTableBody.innerHTML = `
            <tr>
              <td colspan="3" class="text-center py-4 text-red-500">Failed to load subjects</td>
            </tr>`;
  }
}

function openSubjectEditModal(id) {
  document.getElementById(`subjectEditModal-${id}`).classList.remove("hidden");
}

function closeSubjectEditModal(id) {
  document.getElementById(`subjectEditModal-${id}`).classList.add("hidden");
}

async function saveSubjectEdit(id) {
  const input = document.getElementById(`subjectEditInput-${id}`);
  const newName = input.value.trim();
  if (!newName) return alert("Subject name cannot be empty");

  try {
    const res = await fetch(`${BASE_URL}/subject/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ subjectName: newName }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Update failed");

    alert("✅ Subject updated successfully!");
    closeSubjectEditModal(id);
    loadSubjectsTable();
  } catch (err) {
    console.error("Edit failed:", err);
    alert("❌ " + err.message);
  }
}

async function deleteSubject(id) {
  if (!confirm("Are you sure you want to delete this subject?")) return;

  try {
    const res = await fetch(`${BASE_URL}/subject/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Delete failed");

    alert("🗑️ Subject deleted successfully!");
    loadSubjectsTable();
  } catch (err) {
    console.error("Delete failed:", err);
    alert("❌ " + err.message);
  }
}

subjectTableBody.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  const deleteBtn = e.target.closest(".delete-btn");

  if (editBtn) openSubjectEditModal(editBtn.dataset.id);
  if (deleteBtn) deleteSubject(deleteBtn.dataset.id);
});

loadSubjectsTable();

/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

document.addEventListener("DOMContentLoaded", () => {
  const role = localStorage.getItem("role");
  if (!TOKEN || role !== "admin") {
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

function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.getElementById("userName").innerText = firstName;
  document.getElementById("userRole").innerText = role;
}
loadUserProfile();

function toggleForm() {
  const addClassForm = document.getElementById("addClassForm");
  const toggleBtn = document.getElementById("toggleBtn");

  if (addClassForm.classList.contains("hidden")) {
    addClassForm.classList.remove("hidden");
    toggleBtn.textContent = "Close";
    loadSubjects();
  } else {
    addClassForm.classList.add("hidden");
    toggleBtn.textContent = "+ Create Class";
    fetchClassrooms();
    loadSubjects();
  }
}

document.getElementById("cancelModalBtn").addEventListener("click", () => {
  document.getElementById("addClassForm").classList.add("hidden");
  document.getElementById("toggleBtn").textContent = "+ Create Class";
  fetchClassrooms();
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("addClassForm").classList.add("hidden");
  document.getElementById("toggleBtn").textContent = "+ Create Class";
  fetchClassrooms();
});

window.addEventListener("click", (e) => {
  const modal = document.getElementById("addClassForm");
  const content = modal.querySelector("div.relative");
  if (e.target === modal) {
    modal.classList.add("hidden");
    document.getElementById("toggleBtn").textContent = "+ Create Class";
    fetchClassrooms();
    loadSubjects();
  }
});

function addSubjectForm() {
  const addSubjectForm = document.getElementById("addSubjectForm");
  const toggleBtn = document.getElementById("toggleBtn");
  const toggleCreateBtn = document.getElementById("toggleCreateBtn");
  const manageBtn = document.getElementById("manageSubjectBtn");

  if (addSubjectForm.classList.contains("hidden")) {
    addSubjectForm.classList.remove("hidden");
    toggleCreateBtn.textContent = "Close";
    toggleBtn.classList.add("hidden");
    manageBtn.classList.add("hidden");
  } else {
    addSubjectForm.classList.add("hidden");
    toggleCreateBtn.textContent = "+ Add Subject";
    toggleBtn.classList.remove("hidden");
    manageBtn.classList.remove("hidden");
  }
}

document
  .getElementById("cancelSubjectModalBtn")
  .addEventListener("click", () => {
    document.getElementById("addSubjectForm").classList.add("hidden");
    document.getElementById("toggleCreateBtn").textContent = "+ Add Subject";
    document.getElementById("toggleBtn").classList.remove("hidden");
    document.getElementById("manageSubjectBtn").classList.remove("hidden");
  });

document
  .getElementById("closeSubjectModalBtn")
  .addEventListener("click", () => {
    document.getElementById("addSubjectForm").classList.add("hidden");
    document.getElementById("toggleCreateBtn").textContent = "+ Add Subject";
    document.getElementById("toggleBtn").classList.remove("hidden");
    document.getElementById("manageSubjectBtn").classList.remove("hidden");
  });

window.addEventListener("click", (e) => {
  const modal = document.getElementById("addSubjectForm");
  const content = modal.querySelector("div.relative");
  if (e.target === modal) {
    modal.classList.add("hidden");
    document.getElementById("toggleCreateBtn").textContent = "+ Add Subject";
    document.getElementById("toggleBtn").classList.remove("hidden");
    document.getElementById("manageSubjectBtn").classList.remove("hidden");
  }
});

function toggleSubjectTable() {
  const subjectTableWrapper = document.getElementById("subjectTableWrapper");
  const toggleBtn = document.getElementById("toggleBtn");
  const toggleCreateBtn = document.getElementById("toggleCreateBtn");
  const manageBtn = document.getElementById("manageSubjectBtn");

  if (subjectTableWrapper.classList.contains("hidden")) {
    subjectTableWrapper.classList.remove("hidden");
    manageBtn.textContent = "Close";
    toggleBtn.classList.add("hidden");
    toggleCreateBtn.classList.add("hidden");
    loadSubjects();
    loadSubjectsTable();
  } else {
    subjectTableWrapper.classList.add("hidden");
    manageBtn.textContent = "Manage Subjects";
    toggleBtn.classList.remove("hidden");
    toggleCreateBtn.classList.remove("hidden");
  }
}

async function loadSubjects() {
  try {
    const res = await fetch(`${BASE_URL}/subject/`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    const text = await res.text();
    // console.log("Raw response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Backend did not return valid JSON");
    }

    console.log("Parsed data:", data);

    const subjects = Array.isArray(data.subjects) ? data.subjects : [];
    if (!subjects.length) throw new Error("No subjects found");

    const container = document.getElementById("subjectsContainer");
    container.innerHTML = "";

    subjects.forEach((subject) => {
      const div = document.createElement("div");
      div.className = "flex justify-between mb-2";
      div.innerHTML = `
              <span>${subject.subjectName}</span>
              <input type="checkbox" class="subject-checkbox" data-id="${subject._id}" value="${subject.subjectName}" />
            `;
      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
  }
}
loadSubjects();

document.getElementById("Save").addEventListener("click", async (e) => {
  e.preventDefault();

  const className = document.getElementById("className").value.trim();
  if (!className) return alert("Please enter a class name");

  const subjectIds = Array.from(
    document.querySelectorAll(".subject-checkbox:checked")
  ).map((cb) => cb.dataset.id);

  if (subjectIds.length === 0)
    return alert("Please select at least one subject");

  try {
    const res = await fetch(`${BASE_URL}/class`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({ className, subjectIds }),
    });

    const data = await res.json();
    if (res.ok) {
      document.getElementById("addClassForm").classList.add("hidden");
      document.getElementById("toggleBtn").textContent = "+ Create Class";

      showFeedbackModal({
        type: "success",
        title: "Success",
        message: data.message || "Class created successfully!",
        primaryText: "View List",
        secondaryText: "Add another Class",
        onPrimary: () => {
          fetchClassrooms();
        },
        onSecondary: () => {
          document.getElementById("className").value = "";
          document
            .querySelectorAll(".subject-checkbox")
            .forEach((cb) => (cb.checked = false));

          setTimeout(() => {
            toggleForm();
          }, 200);
        },
      });
    } else {
      showFeedbackModal({
        type: "error",
        title: "Error",
        message: data.message || "Failed to create class",
      });
    }
  } catch (err) {
    console.error(err);
    alert("An error occurred while saving the class");
  }
});

document.getElementById("SaveSubject").addEventListener("click", async () => {
  const inputs = document.querySelectorAll(".subject-input");
  const subjects = Array.from(inputs)
    .map((input) => input.value.trim())
    .filter((val) => val !== "");

  if (subjects.length === 0) {
    alert("Please enter at least one subject.");
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}/subject/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({ subjects }),
    });

    const data = await response.json();
    if (response.ok) {
      document.getElementById("toggleCreateBtn").textContent = "+ Add Subject";
      document.getElementById("toggleBtn").classList.remove("hidden");
      document.getElementById("manageSubjectBtn").classList.remove("hidden");

      const form = document.getElementById("addSubjectForm");
      form.classList.add("hidden");

      showFeedbackModal({
        type: "success",
        title: "Success",
        message: data.message || "Subjects saved successfully!",
        primaryText: "OK",
        secondaryText: "Add another Subject",
        onPrimary: () => {
          inputs.forEach((input) => (input.value = ""));
        },
        onSecondary: () => {
          document.getElementById("className").value = "";
          document
            .querySelectorAll(".subject-checkbox")
            .forEach((cb) => (cb.checked = false));

          addSubjectForm();
        },
      });
    } else {
      showFeedbackModal({
        type: "error",
        title: "Error",
        message: data.message || "Failed to save subjects",
      });
    }
  } catch (error) {
    console.error(error);
    alert("An error occurred while saving subjects");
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
    iconContainer.classList.add("bg-green-500");
    iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>`;
  } else if (type === "error") {
    iconContainer.classList.add("bg-red-500");
    iconContainer.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>`;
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

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
}

const CLASS_API_URL = `${BASE_URL}/class`;
let editingClassId = null;

async function fetchClassrooms() {
  const spinner = document.getElementById("classSpinner");
  const tbody = document.getElementById("classroomTableBody");

  spinner.classList.remove("hidden");
  tbody.innerHTML = "";

  try {
    const res = await fetch(CLASS_API_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) {
      throw new Error("Failed to load classrooms");
    }

    const data = await res.json();
    tbody.innerHTML = "";

    const noTeachersCard = document.getElementById("NoTeachersState");
    const teacherTableContainer = document.getElementById(
      "subjectTableContainer"
    );

    if (!data.classRoom || data.classRoom.length === 0) {
      teacherTableContainer.classList.add("hidden");
      noTeachersCard.classList.remove("hidden");
      return;
    } else {
      teacherTableContainer.classList.remove("hidden");
      noTeachersCard.classList.add("hidden");
    }

    data.classRoom.forEach((cls, index) => {
      const subjects =
        cls.subjectIds?.map((s) => s.subjectName).join(", ") || "—";
      const teacher = cls.teacherId
        ? `${cls.teacherId.firstName} ${cls.teacherId.lastName}`
        : "No teacher";
      const studentCount = cls.studentIds?.length || 0;

      const tr = document.createElement("tr");
      if (index % 2 === 0) {
        tr.classList.add("bg-white");
      } else {
        tr.classList.add(
          "bg-white",
          "hover:gray-50",
          "text-gray-600",
          "hover:text-gray-800"
        );
      }
      tr.className = "hover:bg-gray-50 text-gray-600 hover:text-gray-800";
      tr.innerHTML = `
        <td class="px-3 py-2">${index + 1}</td>
        <td class="px-3 py-2">${cls.className}</td>
        <td class="px-3 py-2">${subjects}</td>
        <td class="px-3 py-2">${teacher}</td>
        <td class="px-3 py-2">${studentCount}</td>
        <td class="px-3 py-2 text-right flex gap-3 justify-end">
          <button onclick="openEditModal('${cls._id}', '${
        cls.className
      }')" class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-6 h-6 rounded-full  text-blue-600 ">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.00016 21.7501C1.89432 21.7508 1.78955 21.729 1.69273 21.6863C1.59591 21.6435 1.50922 21.5808 1.43838 21.5021C1.36754 21.4235 1.31415 21.3308 1.28171 21.23C1.24927 21.1293 1.23851 21.0228 1.25016 20.9176L1.82766 15.6676C1.84822 15.4998 1.92486 15.3439 2.04516 15.2251L14.3152 2.95513C14.5381 2.73176 14.8029 2.55455 15.0944 2.43364C15.3859 2.31273 15.6983 2.25049 16.0139 2.25049C16.3295 2.25049 16.642 2.31273 16.9335 2.43364C17.2249 2.55455 17.4897 2.73176 17.7127 2.95513L20.0452 5.28763C20.2685 5.51055 20.4457 5.77534 20.5667 6.06683C20.6876 6.35832 20.7498 6.6708 20.7498 6.98638C20.7498 7.30195 20.6876 7.61443 20.5667 7.90592C20.4457 8.19742 20.2685 8.4622 20.0452 8.68513L7.78266 20.9476C7.66389 21.0679 7.50796 21.1446 7.34016 21.1651L2.09016 21.7426L2.00016 21.7501ZM3.29766 16.0876L2.84766 20.1526L6.91266 19.7026L18.9877 7.62763C19.0716 7.54401 19.1381 7.44466 19.1836 7.33526C19.229 7.22587 19.2524 7.10858 19.2524 6.99013C19.2524 6.87167 19.229 6.75439 19.1836 6.64499C19.1381 6.53559 19.0716 6.43624 18.9877 6.35263L16.6477 4.01263C16.564 3.92872 16.4647 3.86215 16.3553 3.81673C16.2459 3.7713 16.1286 3.74792 16.0102 3.74792C15.8917 3.74792 15.7744 3.7713 15.665 3.81673C15.5556 3.86215 15.4563 3.92872 15.3727 4.01263L3.29766 16.0876Z" fill="#4269D9"/>
<path d="M17.7499 10.6575C17.6512 10.6581 17.5534 10.6392 17.462 10.6018C17.3706 10.5645 17.2875 10.5095 17.2174 10.44L12.5599 5.7675C12.49 5.69757 12.4345 5.61456 12.3967 5.52319C12.3588 5.43182 12.3394 5.3339 12.3394 5.235C12.3394 5.13611 12.3588 5.03818 12.3967 4.94682C12.4345 4.85545 12.49 4.77243 12.5599 4.7025C12.6299 4.63257 12.7129 4.5771 12.8042 4.53926C12.8956 4.50141 12.9935 4.48193 13.0924 4.48193C13.1913 4.48193 13.2892 4.50141 13.3806 4.53926C13.472 4.5771 13.555 4.63257 13.6249 4.7025L18.2974 9.375C18.3677 9.44472 18.4235 9.52768 18.4616 9.61907C18.4997 9.71046 18.5193 9.80849 18.5193 9.9075C18.5193 10.0065 18.4997 10.1045 18.4616 10.1959C18.4235 10.2873 18.3677 10.3703 18.2974 10.44C18.2256 10.5113 18.14 10.5674 18.0459 10.6048C17.9518 10.6421 17.8511 10.6601 17.7499 10.6575Z" fill="#4269D9"/>
<path d="M12.564 9.37786L6.7251 15.2168L7.78576 16.2775L13.6247 10.4385L12.564 9.37786Z" fill="#4269D9"/>
<path d="M23 21.75H11C10.8011 21.75 10.6103 21.671 10.4697 21.5303C10.329 21.3897 10.25 21.1989 10.25 21C10.25 20.8011 10.329 20.6103 10.4697 20.4697C10.6103 20.329 10.8011 20.25 11 20.25H23C23.1989 20.25 23.3897 20.329 23.5303 20.4697C23.671 20.6103 23.75 20.8011 23.75 21C23.75 21.1989 23.671 21.3897 23.5303 21.5303C23.3897 21.671 23.1989 21.75 23 21.75Z" fill="#4269D9"/>
</svg>

          </button>
          <button onclick="removeClassroom('${
            cls._id
          }')" class="inline-flex items-center justify-center sm:w-9 sm:h-9 w-6 h-6 rounded-full text-red-600">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.6875 8.5874H10.8125V17.5874H9.6875V8.5874Z" fill="#FF6568"/>
<path d="M11.9375 8.5874H13.0625V17.5874H11.9375V8.5874Z" fill="#FF6568"/>
<path d="M14.1875 8.5874H15.3125V17.5874H14.1875V8.5874Z" fill="#FF6568"/>
<path d="M5.1875 5.2124H19.8125V6.3374H5.1875V5.2124Z" fill="#FF6568"/>
<path d="M15.2751 5.775H14.2251V4.65C14.2251 4.3125 13.9626 4.05 13.6251 4.05H11.3751C11.0376 4.05 10.7751 4.3125 10.7751 4.65V5.775H9.7251V4.65C9.7251 3.75 10.4751 3 11.3751 3H13.6251C14.5251 3 15.2751 3.75 15.2751 4.65V5.775Z" fill="#FF6568"/>
<path d="M15.875 20.9623H9.125C8.225 20.9623 7.4375 20.2123 7.3625 19.3123L6.3125 5.8123L7.4375 5.7373L8.4875 19.2373C8.525 19.5748 8.825 19.8373 9.125 19.8373H15.875C16.2125 19.8373 16.5125 19.5373 16.5125 19.2373L17.5625 5.7373L18.6875 5.8123L17.6375 19.3123C17.5625 20.2498 16.775 20.9623 15.875 20.9623Z" fill="#FF6568"/>
</svg>

          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error("Failed to fetch classrooms", err);
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4 text-red-500">
          Failed to load classrooms
        </td>
      </tr>
    `;
  } finally {
    spinner.classList.add("hidden");
  }
}

function openEditModal(classId, className) {
  editingClassId = classId;
  document.getElementById("editClassName").value = className;
  document.getElementById("editClassModal").classList.remove("hidden");
}

function closeEditModal() {
  editingClassId = null;
  document.getElementById("editClassModal").classList.add("hidden");
}

document
  .getElementById("editClassForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const newName = document.getElementById("editClassName").value;

    try {
      const res = await fetch(`${CLASS_API_URL}/${editingClassId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({ className: newName }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return alert(
          "Update failed: " + (errorData.message || "Unknown error")
        );
      }

      alert("Class updated successfully!");
      closeEditModal();
      fetchClassrooms();
    } catch (err) {
      console.error("Update failed", err);
    }
  });

async function removeClassroom(classId) {
  if (!confirm("Are you sure you want to delete this class?")) return;

  try {
    const res = await fetch(`${CLASS_API_URL}/${classId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) {
      const errorData = await res.json();
      return alert("Delete failed: " + (errorData.message || "Unknown error"));
    }

    alert("Class deleted successfully!");
    fetchClassrooms();
  } catch (err) {
    console.error("Delete failed", err);
  }
}

fetchClassrooms();
