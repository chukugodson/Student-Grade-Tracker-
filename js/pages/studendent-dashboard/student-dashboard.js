lucide.createIcons();

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("hidden");
  });
}

const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

document.addEventListener("DOMContentLoaded", () => {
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
  const firstName = localStorage.getItem("firstName");
  const lastName = localStorage.getItem("lastName");
  const role = localStorage.getItem("role");

  const userNameEl = document.getElementById("userName");
  const userRoleEl = document.getElementById("userRole");
  const userFullNameEl = document.getElementById("userFullName");

  if (userNameEl) userNameEl.innerText = firstName || "";
  if (userRoleEl) userRoleEl.innerText = role || "";
  if (firstName && lastName && userFullNameEl) {
    userFullNameEl.innerHTML = `<span>${firstName}</span> <span>${lastName}</span>`;
  }
});

function displayStudentClass() {
  const studentClassData = JSON.parse(localStorage.getItem("studentClass"));

  if (studentClassData && studentClassData.length > 0) {
    const className = studentClassData[0].className || "N/A";
    const classNameEl = document.getElementById("studentClassName");
    const classLevelEl = document.getElementById("studentClassLevel");

    if (classNameEl) classNameEl.textContent = className;

    if (classLevelEl) {
      const raw = className.toLowerCase();

      let label = "Learner";

      if (raw.startsWith("jss") || raw.startsWith("j")) {
        label = "Junior Secondary";
      } else if (raw.startsWith("ss") || raw.startsWith("s")) {
        label = "Senior Secondary";
      } else if (raw.includes("grade") || raw.includes("class")) {
        label = "Basic Education";
      } else if (
        raw.includes("level") ||
        raw.includes("year") ||
        raw.includes("university") ||
        raw.includes("100") ||
        raw.includes("200") ||
        raw.includes("300") ||
        raw.includes("400")
      ) {
        label = "Tertiary";
      } else if (raw.trim() === "") {
        label = "Unassigned";
      } else {
        label = "General Studies";
      }

      classLevelEl.textContent = label;
    }
  }
}

async function fetchAndSaveStudentClass() {
  try {
    const response = await fetch(`${BASE_URL}/class/student`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Student class response:", data);

    const studentClass = data.studentClass || [];
    localStorage.setItem("studentClass", JSON.stringify(studentClass));
    console.log("Saved student class to localStorage:", studentClass);

    displayStudentClass();
    return studentClass;
  } catch (err) {
    console.error("Failed to fetch student class:", err);
  }
}

function displayCurrentTerm() {
  const currentTerm = localStorage.getItem("currentTerm");
  const termEl = document.getElementById("currentTermDisplay");

  if (termEl) {
    termEl.textContent = currentTerm || "N/A";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  displayStudentClass();
  fetchAndSaveStudentClass();
  displayCurrentTerm();
});

const daysContainer = document.getElementById("calendar-days");
const monthLabel = document.getElementById("month-label");
const prevBtn = document.getElementById("prev-month");
const nextBtn = document.getElementById("next-month");

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let currentDate = new Date();

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  monthLabel.textContent = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const adjustedFirstDay = firstDay === 0 ? 7 : firstDay;

  const totalDays = new Date(year, month + 1, 0).getDate();

  daysContainer.innerHTML = "";

  for (let i = 1; i < adjustedFirstDay; i++) {
    const empty = document.createElement("span");
    empty.classList.add("text-gray-300");
    daysContainer.appendChild(empty);
  }

  for (let day = 1; day <= totalDays; day++) {
    const dayEl = document.createElement("span");
    dayEl.textContent = day;

    const isToday =
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear();

    if (isToday) {
      dayEl.className =
        "bg-[#687BB1] text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto animate-[zoomInOut_1.5s_ease-in-out_infinite]";
    } else {
      dayEl.className =
        "hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto cursor-pointer hover:animate-[zoomInOut_1.5s_ease-in-out_infinite] ";
    }

    daysContainer.appendChild(dayEl);
  }
}

prevBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

renderCalendar();

if (window.lucide) lucide.createIcons();
