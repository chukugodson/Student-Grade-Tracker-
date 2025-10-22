lucide.createIcons();

const BASE_URL = "https://be.trackademic.kode.camp/api/v1";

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
          <span class="capitalize">${firstName}</span> 
          <span>${lastName}</span>
        `;
    }
  }
  loadUserProfile();
});

async function loadAttendance() {
  try {
    const studentId = localStorage.getItem("userId");
    if (!studentId) {
      console.error("No studentId found in localStorage");
      return;
    }

    const res = await fetch(`${BASE_URL}/attendance`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();
    console.log("Attendance API:", data);

    const weeks = {};

    data.attendances.forEach((att) => {
      const weekNumber = new Date(att.date).getWeek();

      const record = att.attendanceRecords.find(
        (r) => r.studentId?._id === studentId
      );

      if (record) {
        if (!weeks[weekNumber]) weeks[weekNumber] = { total: 0, present: 0 };
        weeks[weekNumber].total++;
        if (record.status === "present") weeks[weekNumber].present++;
      }
    });

    const tbody = document.getElementById("attendanceBody");
    tbody.innerHTML = "";

    Object.entries(weeks).forEach(([week, stats]) => {
      const percent =
        stats.total > 0 ? ((stats.present / stats.total) * 100).toFixed(0) : 0;

      tbody.innerHTML += `
          <tr class="py-3 border-b hover:bg-gray-50 transition">
            <td class="px-3 py-5 font-medium">${week}</td>
            <td class="px-3 py-5">${stats.present}/${stats.total}</td>
            <td class="px-3 py-5">${percent}%</td>
          </tr>
        `;
    });
  } catch (err) {
    console.error("Error fetching attendance:", err);
  }
}

Date.prototype.getWeek = function () {
  const date = new Date(this.getTime());
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));
  const week1 = new Date(date.getFullYear(), 0, 4);
  return (
    1 +
    Math.round(
      ((date.getTime() - week1.getTime()) / 86400000 -
        3 +
        ((week1.getDay() + 6) % 7)) /
        7
    )
  );
};

loadAttendance();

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
