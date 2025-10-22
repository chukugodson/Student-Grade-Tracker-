async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");
  const displayName = localStorage.getItem("firstName");

  document.getElementById("userName").innerText = firstName;
  document.getElementById("userRole").innerText = role;
  document.getElementById("displayName").innerText = displayName;
}

loadUserProfile();

async function fetchAndSaveStats() {
  const token = localStorage.getItem("token");
  const url = "https://be.trackademic.kode.camp/api/v1/school/count";

  try {
    const response = await fetch(url, {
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
    console.log("Fetched JSON:", data);

    const stats = data.data || data;

    localStorage.setItem("adminStats", JSON.stringify(stats));
    console.log("Saved to localStorage:", stats);

    displayStats(stats);
  } catch (err) {
    console.error("Fetch failed:", err);
  }
}

function displayStats(stats) {
  if (!stats) {
    console.log("No stats to display");
    return;
  }

  console.log("Stats for display:", stats);

  document.getElementById("teachersCount").textContent = stats.teachers ?? 0;
  document.getElementById("studentsCount").textContent = stats.students ?? 0;
  document.getElementById("parentsCount").textContent = stats.parents ?? 0;
  document.getElementById("classesCount").textContent = stats.classes ?? 0;
}

const cachedStats = JSON.parse(localStorage.getItem("adminStats"));
if (cachedStats) {
  displayStats(cachedStats);
}

fetchAndSaveStats();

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
