lucide.createIcons();

const BASE_URL = "https://be.trackademic.kode.camp/api/v1";
const token = localStorage.getItem("token");

const API = {
  CLASS: `${BASE_URL}/class/teacher`,
  ATTENDANCE: `${BASE_URL}/attendance/report`,
  GRADE_SUMMARY: `${BASE_URL}/grades/average/class`,
};

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

async function loadUserProfile() {
  const firstName = localStorage.getItem("firstName");
  const role = localStorage.getItem("role");

  document.getElementById("userName").innerText = firstName || "";
  document.getElementById("userRole").innerText = role || "";
}

loadUserProfile();

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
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

async function loadClasses() {
  const classSelect = document.getElementById("select-class");
  classSelect.innerHTML = `<option value="">Loading classes...</option>`;
  classSelect.disabled = true;

  try {
    const res = await fetch(API.CLASS, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Failed to fetch classes");
    const data = await res.json();
    console.log("Teacher class API response:", data);

    classSelect.innerHTML = `<option value="">Select Class</option>`;
    (data.classes || []).forEach((cls) => {
      const opt = document.createElement("option");
      opt.value = cls._id;
      opt.textContent = cls.className;
      classSelect.appendChild(opt);
    });
  } catch (err) {
    console.error("Error loading classes:", err);
    classSelect.innerHTML = `<option value="">Error loading classes</option>`;
  } finally {
    classSelect.disabled = false;
  }
}

document
  .getElementById("generateReport")
  .addEventListener("click", async () => {
    const classId = document.getElementById("select-class").value;
    const reportType = document.getElementById("select-report").value;
    const reportValueEl = document.getElementById("report-value");
    const reportLabelEl = document.getElementById("report-label");
    const generateBtn = document.getElementById("generateReport");

    if (!classId || !reportType) {
      reportValueEl.innerHTML = `<p class="text-gray-600">--</p>`;
      reportLabelEl.textContent = "Please select both class and report type";
      return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Loading...";
    reportValueEl.innerHTML = `
      <div class="flex justify-center items-center py-6">
        <svg class="animate-spin h-6 w-6 text-blue-600 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
        </svg>
        <span class="text-gray-600 text-lg">Fetching report...</span>
      </div>`;
    reportLabelEl.textContent = "Fetching report...";

    try {
      let url = "";
      let label = "";

      switch (reportType) {
        case "attendance-class":
          url = `${API.ATTENDANCE}?classId=${classId}`;
          label = "Average attendance for selected class";
          break;
        case "attendance-student":
          url = `${API.ATTENDANCE}?classId=${classId}`;
          label = "Average attendance % by students";
          break;
        case "grade-summary":
          url = `${API.GRADE_SUMMARY}/${classId}`;
          label = "Grade summary for selected class";
          break;
      }

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch report");
      const data = await res.json();
      console.log("Fetched report:", data);

      reportValueEl.innerHTML = "";
      reportLabelEl.textContent = label;

      if (reportType === "attendance-class") {
        reportValueEl.textContent = data.classReport?.presentRate || "--";
      } else if (reportType === "attendance-student") {
        const table = document.createElement("table");
        table.className =
          "min-w-full divide-y divide-gray-500 text-center text-sm mb-6";

        table.innerHTML = `
    <thead class="bg-[#0A4BFF1A]">
      <tr class="h-14">
        <th class="px-3 py-2 font-semibold text-gray-900 sm:text-[20px]">S/N</th>
        <th class="px-3 py-2 font-semibold text-gray-900 sm:text-[20px]">Student</th>
        <th class="px-3 py-2 font-semibold text-gray-900 sm:text-[20px]">Present Days</th>
        <th class="px-3 py-2 font-semibold text-gray-900 sm:text-[20px]">%</th>
      </tr>
    </thead>
    <tbody class="bg-white divide-y divide-gray-500">
      ${
        data.studentReports
          ?.map(
            (r, index) => `
            <tr>
              <td class="px-3 font-normal py-2">${index + 1}</td>
              <td class="px-3 font-normal py-2">${r.studentName}</td>
              <td class="px-3 font-normal py-2">${r.present}/${r.total}</td>
              <td class="px-3 font-normal py-2">${(
                (r.present / r.total) *
                100
              ).toFixed(0)}%</td>
            </tr>`
          )
          .join("") || ""
      }
    </tbody>
  `;

        reportValueEl.appendChild(table);
      } else if (reportType === "grade-summary") {
        const avg = data.average ? data.average.toFixed(1) : "--";
        reportValueEl.textContent = `${avg}%`;
      }
    } catch (err) {
      console.error("Error fetching report:", err);
      reportValueEl.innerHTML = `<p class="text-red-600">Error loading report</p>`;
      reportLabelEl.textContent = "Error loading report";
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = "Generate";
    }
  });

document.addEventListener("DOMContentLoaded", loadClasses);
