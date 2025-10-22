const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
lucide.createIcons();

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "student") {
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
  function loadUserProfile() {
    const firstName = localStorage.getItem("firstName");
    const lastName = localStorage.getItem("lastName");
    const role = localStorage.getItem("role");

    const userNameEl = document.getElementById("userName");
    const userRoleEl = document.getElementById("userRole");
    const userFullNameEl = document.getElementById("userFullName");

    if (userNameEl) userNameEl.innerText = firstName || "";
    if (userRoleEl) userRoleEl.innerText = role || "";

    if (firstName && lastName && userFullNameEl) {
      userFullNameEl.innerHTML = `
          <span>${firstName}</span> 
          <span>${lastName}</span>
        `;
    }
  }
  loadUserProfile();
});

function displayStudentClass() {
  const studentClassData = JSON.parse(localStorage.getItem("studentClass"));

  if (studentClassData && studentClassData.length > 0) {
    const className = studentClassData[0].className || "N/A";
    const classNameEl = document.getElementById("studentClassName");
    const classLevelEl = document.getElementById("studentClassLevel");

    classNameEl.textContent = className;

    if (className.toUpperCase().startsWith("J")) {
      classLevelEl.textContent = "Junior Secondary";
    } else if (className.toUpperCase().startsWith("S")) {
      classLevelEl.textContent = "Senior Secondary";
    } else {
      classLevelEl.textContent = "Other";
    }
  }
}
displayStudentClass();

function displayCurrentTerm() {
  const currentTerm = localStorage.getItem("currentTerm");
  const termEl = document.getElementById("currentTermDisplay");
  termEl.textContent = currentTerm || "N/A";
}
document.addEventListener("DOMContentLoaded", () => {
  displayCurrentTerm();
});

async function fetchStudentGrades() {
  const tbody = document.getElementById("scoresTableBody");
  const loadingRow = document.getElementById("loadingRow");

  tbody.innerHTML = loadingRow.outerHTML;

  try {
    const token = localStorage.getItem("token");
    const studentClass = JSON.parse(localStorage.getItem("studentClass"));
    const userId = localStorage.getItem("userId");

    if (!token || !studentClass || !userId) {
      throw new Error("Missing student info or token in localStorage.");
    }

    const classId = studentClass[0]?._id;
    const url = `${BASE_URL}/grades/class/${classId}/student/${userId}`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.message || "Failed to load grades");

    tbody.innerHTML = "";

    (result.data || []).forEach((grade) => {
      const row = `
          <tr class="py-3 hover:bg-gray-50 transition">
            <td class="px-3 py-5">${grade.subjectId?.subjectName || "N/A"}</td>
            <td class="px-3 py-5">${grade.test ?? "-"}</td>
            <td class="px-3 py-5">${grade.exam ?? "-"}</td>
            <td class="px-3 py-5">${
              grade.totalScore ?? grade.test + grade.exam
            }</td>
            <td class="px-3 py-5">${grade.remark || "-"}</td>
          </tr>
        `;
      tbody.insertAdjacentHTML("beforeend", row);
    });

    if ((result.data || []).length === 0) {
      tbody.innerHTML = `
          <tr>
            <td colspan="5" class="py-5 text-gray-500 text-center">
              No grades found.
            </td>
          </tr>
        `;
    }
  } catch (err) {
    tbody.innerHTML = `
        <tr>
          <td colspan="5" class="py-5 text-red-500 text-center">
            ⚠️ ${err.message}
          </td>
        </tr>
      `;
  }
}

fetchStudentGrades();
