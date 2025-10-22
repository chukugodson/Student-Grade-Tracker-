lucide.createIcons();

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");
const userId = localStorage.getItem("userId");
const API = {
  CLASS: `${BASE_URL}/class/teacher`,
  ATTENDANCE: `${BASE_URL}/attendance/report`,
  GRADE_SUMMARY: `${BASE_URL}/grades/average/class`,
};

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

// no token redirection
// no token redirection
// no token redirection

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "teacher") {
    window.location.href = "../../../index.html";
  }
});

//  profile card
//  profile card
//  profile card
//  profile card
//  profile card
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

// this to be fixed latter
// const circle = document.getElementById("attendanceCircle");
// const circumference = 2 * Math.PI * 65;
// const progress = 0.9;
// circle.setAttribute("stroke-dasharray", circumference);
// circle.setAttribute("stroke-dashoffset", circumference * (1 - progress));

// user profile
// user profile
// user profile
// user profile
async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.querySelectorAll(".userName").forEach((el) => {
    el.innerText = firstName || "";
  });

  document.getElementById("userRole").innerText = role || "";
}

loadUserProfile();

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

const activityList = document.getElementById("activityList");
const activityLoader = document.getElementById("activityLoader");
const emptyState = document.getElementById("emptyState");

function getActivityIcon(activity) {
  const type = (activity.activityType || "").toUpperCase();
  const role = (activity.metadata?.role || "").toUpperCase();

  if (type.includes("CLASS")) {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.5 14.9995C16.495 14.991 19.186 14.883 20.756 14.7925C21.794 14.7325 22.632 13.997 22.752 12.9645C22.8785 11.88 23 10.25 23 8C23 5.75 22.8785 4.12 22.752 3.035C22.632 2.003 21.794 1.2675 20.7565 1.2075C19.1215 1.113 16.2715 1 12 1C11.6573 1 11.324 1.00067 11 1.002M6.25 17V22.5M3 4.75C3 5.61195 3.34241 6.4386 3.9519 7.0481C4.5614 7.65759 5.38805 8 6.25 8C7.11195 8 7.9386 7.65759 8.5481 7.0481C9.15759 6.4386 9.5 5.61195 9.5 4.75C9.5 3.88805 9.15759 3.0614 8.5481 2.4519C7.9386 1.84241 7.11195 1.5 6.25 1.5C5.38805 1.5 4.5614 1.84241 3.9519 2.4519C3.34241 3.0614 3 3.88805 3 4.75Z" stroke="#34C759" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.5 14.9995C16.495 14.991 19.186 14.883 20.756 14.7925C21.794 14.7325 22.632 13.997 22.752 12.9645C22.8785 11.88 23 10.25 23 8C23 5.75 22.8785 4.12 22.752 3.035C22.632 2.003 21.794 1.2675 20.7565 1.2075C19.1215 1.113 16.2715 1 12 1C11.6573 1 11.324 1.00067 11 1.002M6.25 17V22.5M3 4.75C3 5.61195 3.34241 6.4386 3.9519 7.0481C4.5614 7.65759 5.38805 8 6.25 8C7.11195 8 7.9386 7.65759 8.5481 7.0481C9.15759 6.4386 9.5 5.61195 9.5 4.75C9.5 3.88805 9.15759 3.0614 8.5481 2.4519C7.9386 1.84241 7.11195 1.5 6.25 1.5C5.38805 1.5 4.5614 1.84241 3.9519 2.4519C3.34241 3.0614 3 3.88805 3 4.75Z" stroke="black" stroke-opacity="0.2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.5 14.9995C16.495 14.991 19.186 14.883 20.756 14.7925C21.794 14.7325 22.632 13.997 22.752 12.9645C22.8785 11.88 23 10.25 23 8C23 5.75 22.8785 4.12 22.752 3.035C22.632 2.003 21.794 1.2675 20.7565 1.2075C19.1215 1.113 16.2715 1 12 1C11.6573 1 11.324 1.00067 11 1.002M6.25 17V22.5M3 4.75C3 5.61195 3.34241 6.4386 3.9519 7.0481C4.5614 7.65759 5.38805 8 6.25 8C7.11195 8 7.9386 7.65759 8.5481 7.0481C9.15759 6.4386 9.5 5.61195 9.5 4.75C9.5 3.88805 9.15759 3.0614 8.5481 2.4519C7.9386 1.84241 7.11195 1.5 6.25 1.5C5.38805 1.5 4.5614 1.84241 3.9519 2.4519C3.34241 3.0614 3 3.88805 3 4.75Z" stroke="black" stroke-opacity="0.2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.2695 8.16896C14.582 8.18696 14.8655 8.35846 14.9325 8.66396C15.0045 8.99196 15.0455 9.50146 14.915 10.2155C14.8435 10.606 14.5105 10.8865 14.117 10.9405L10 11.5L9.10001 21.16C9.04001 21.802 8.57501 22.3315 7.93501 22.405C7.38677 22.468 6.83537 22.4997 6.28351 22.5C5.65201 22.5 5.08201 22.458 4.62451 22.4075C3.95551 22.333 3.47451 21.77 3.43801 21.0975L3.12901 15.439C2.6988 15.4167 2.26905 15.3862 1.84001 15.3475C1.60725 15.3263 1.39153 15.2165 1.23757 15.0406C1.0836 14.8648 1.00319 14.6365 1.01301 14.403C1.07151 12.518 1.30951 10.795 1.50751 9.64546C1.65651 8.78146 2.38851 8.15696 3.26451 8.11446C6.74351 7.94546 10.6845 7.96346 14.2695 8.16946V8.16896Z" stroke="#34C759" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.2695 8.16896C14.582 8.18696 14.8655 8.35846 14.9325 8.66396C15.0045 8.99196 15.0455 9.50146 14.915 10.2155C14.8435 10.606 14.5105 10.8865 14.117 10.9405L10 11.5L9.10001 21.16C9.04001 21.802 8.57501 22.3315 7.93501 22.405C7.38677 22.468 6.83537 22.4997 6.28351 22.5C5.65201 22.5 5.08201 22.458 4.62451 22.4075C3.95551 22.333 3.47451 21.77 3.43801 21.0975L3.12901 15.439C2.6988 15.4167 2.26905 15.3862 1.84001 15.3475C1.60725 15.3263 1.39153 15.2165 1.23757 15.0406C1.0836 14.8648 1.00319 14.6365 1.01301 14.403C1.07151 12.518 1.30951 10.795 1.50751 9.64546C1.65651 8.78146 2.38851 8.15696 3.26451 8.11446C6.74351 7.94546 10.6845 7.96346 14.2695 8.16946V8.16896Z" stroke="black" stroke-opacity="0.2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.2695 8.16896C14.582 8.18696 14.8655 8.35846 14.9325 8.66396C15.0045 8.99196 15.0455 9.50146 14.915 10.2155C14.8435 10.606 14.5105 10.8865 14.117 10.9405L10 11.5L9.10001 21.16C9.04001 21.802 8.57501 22.3315 7.93501 22.405C7.38677 22.468 6.83537 22.4997 6.28351 22.5C5.65201 22.5 5.08201 22.458 4.62451 22.4075C3.95551 22.333 3.47451 21.77 3.43801 21.0975L3.12901 15.439C2.6988 15.4167 2.26905 15.3862 1.84001 15.3475C1.60725 15.3263 1.39153 15.2165 1.23757 15.0406C1.0836 14.8648 1.00319 14.6365 1.01301 14.403C1.07151 12.518 1.30951 10.795 1.50751 9.64546C1.65651 8.78146 2.38851 8.15696 3.26451 8.11446C6.74351 7.94546 10.6845 7.96346 14.2695 8.16946V8.16896Z" stroke="black" stroke-opacity="0.2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    `;
  }

  if (role === "STUDENT" || type.includes("STUDENT")) {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="#6155F5" stroke-width="2" stroke-linejoin="round"/>
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="#6155F5" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="#6155F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    `;
  }

  if (role === "TEACHER" || type.includes("TEACHER")) {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="#6155F5" stroke-width="2" stroke-linejoin="round"/>
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M12 11C14.4853 11 16.5 8.98528 16.5 6.5C16.5 4.01472 14.4853 2 12 2C9.51472 2 7.5 4.01472 7.5 6.5C7.5 8.98528 9.51472 11 12 11Z" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="#6155F5" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M2.5 22C2.5 17.7815 5.5875 13.844 8.2 13C8.2 13 10.575 15.5315 12 17.219L15.8 13C17.9375 13.2815 21.5 17.7815 21.5 22" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="#6155F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1 22H23" stroke="black" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
    `;
  }

  if (type.includes("SUBJECT")) {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4 3H16C17.1046 3 18 3.89543 18 5V19C18 20.1046 17.1046 21 16 21H4V3Z" stroke="#34C759" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M8 7H12" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 11H12" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 15H12" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M20 3L20 21" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M20 3L22 5" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M20 21L22 19" stroke="#34C759" stroke-width="1.5" stroke-linecap="round"/>
</svg>

    `;
  }

  if (type.includes("ATTENDANCE")) {
    return `
      <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#0EA5E9" stroke-width="2"/>
        <path d="M8 12L11 15L16 9" stroke="#0EA5E9" stroke-width="2"/>
      </svg>
    `;
  }

  if (type.includes("GRADE")) {
    return `
      <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 4H21V20H3V4Z" stroke="#8B5CF6" stroke-width="2"/>
        <path d="M3 10H21" stroke="#8B5CF6" stroke-width="2"/>
        <path d="M8 4V20" stroke="#8B5CF6" stroke-width="2"/>
      </svg>
    `;
  }

  return `
    <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="#9CA3AF" stroke-width="2"/>
      <path d="M12 6V12L16 14" stroke="#9CA3AF" stroke-width="2"/>
    </svg>
  `;
}

async function loadRecentActivities() {
  try {
    const res = await fetch(`${BASE_URL}/activities/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    // const userActivities = (data.data || []).filter(
    //   (activity) => activity.performedBy?._id === userId
    // );

    const userActivities = data.data || [];

    activityLoader.classList.add("hidden");

    if (!userActivities.length) {
      emptyState.classList.remove("hidden");
      activityList.classList.add("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    activityList.classList.remove("hidden");

    activityList.innerHTML = userActivities
      .map((activity) => {
        const date = new Date(activity.updatedAt).toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        // Pass the full activity object
        const icon = getActivityIcon(activity);

        return `
      <div class="flex items-center gap-6 border-b border-gray-200 pb-3">
        <div class="flex-shrink-0">${icon}</div>
        <div class="flex flex-col">
          <p class="text-sm text-gray-800">${activity.description}</p>
          <span class="text-xs text-gray-500">${date}</span>
        </div>
      </div>
    `;
      })
      .join("");
  } catch (err) {
    console.error("Error loading activities:", err);
    activityLoader.textContent = "Failed to load recent activities.";
  }
}

document.addEventListener("DOMContentLoaded", loadRecentActivities);

async function loadClasses() {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch(API.CLASS, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Failed to fetch classes");

    const data = await res.json();
    console.log("Fetched classes:", data);

    // Save classes array to localStorage
    if (data.classes && data.classes.length > 0) {
      localStorage.setItem("classes", JSON.stringify(data.classes));
      console.log("Classes saved to localStorage");
    } else {
      console.warn("No classes found in response");
    }
  } catch (err) {
    console.error("Error loading classes:", err);
  }
}

loadClasses();

// Fetch and display attendance + report averages for the selected class
async function displayClassAverages() {
  const classesData = JSON.parse(localStorage.getItem("classes") || "[]");
  const token = localStorage.getItem("token");

  const classId = classesData.length > 0 ? classesData[0]._id : null;
  const className = classesData.length > 0 ? classesData[0].className : null;

  console.log("Extracted class:", { classId, className });

  const API = {
    ATTENDANCE: `${BASE_URL}/attendance/report`,
    GRADE_SUMMARY: `${BASE_URL}/grades/average/class`,
  };

  if (!classId || !token) {
    console.warn("Missing classId or token in localStorage");
    document.getElementById("attendanceAverage").textContent = "--";
    document.getElementById("reportAverage").textContent = "--";
    return;
  }

  try {
    const attendanceRes = await fetch(`${API.ATTENDANCE}?classId=${classId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const attendanceData = await attendanceRes.json();
    console.log("Attendance API response:", attendanceData);

    const attendanceRateString =
      attendanceData.classReport?.presentRate || "--";

    let attendanceAvg = "--";
    if (attendanceRateString.includes("%")) {
      const numericPart = attendanceRateString.replace("%", "").trim();
      attendanceAvg = numericPart.split(".")[0];
    }

    document.getElementById(
      "attendanceAverage"
    ).textContent = `${attendanceAvg}%`;

    const gradeRes = await fetch(`${API.GRADE_SUMMARY}/${classId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const gradeData = await gradeRes.json();
    console.log("Grade API response:", gradeData);

    const reportAvg = !isNaN(Number(gradeData.average))
      ? Number(gradeData.average).toFixed(1)
      : "--";

    document.getElementById("reportAverage").textContent = `${reportAvg}%`;

    console.log("Class Averages:", { attendanceAvg, reportAvg });
  } catch (error) {
    console.error("Error loading averages:", error);
    document.getElementById("attendanceAverage").textContent = "Error";
    document.getElementById("reportAverage").textContent = "Error";
  }
}

document.addEventListener("DOMContentLoaded", displayClassAverages);
displayClassAverages();
