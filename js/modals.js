function showToast(message, type = "info", duration = 4000) {
  const container = document.getElementById("toast-container");

  const styles = {
    success: "bg-green-500 border-green-400",
    error: "bg-red-500 border-red-400",
    info: "bg-blue-500 border-blue-400",
    warning: "bg-yellow-500 border-yellow-400 text-black",
  };

  const icons = {
    success: "✅",
    error: "❌",
    info: "ℹ️",
    warning: "⚠️",
  };

  const toast = document.createElement("div");
  toast.className = `
      flex items-center gap-3 min-w-[250px] max-w-sm text-white
      px-4 py-3 rounded-lg shadow-lg border-l-4
      transform transition-all duration-300 opacity-0 translate-x-10
      ${styles[type] || styles.info}
    `;

  toast.innerHTML = `
      <span class="text-xl">${icons[type] || icons.info}</span>
      <span class="flex-1">${message}</span>
      <button class="ml-2 text-white/80 hover:text-white" onclick="this.parentElement.remove()">✖</button>
    `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove("opacity-0", "translate-x-10");
    toast.classList.add("opacity-100", "translate-x-0");
  }, 50);

  setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-x-0");
    toast.classList.add("opacity-0", "translate-x-10");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

window.alert = function (message) {
  if (/error|fail/i.test(message)) {
    showToast(message, "error");
  } else if (/success|saved|done/i.test(message)) {
    showToast(message, "success");
  } else if (/warn|caution/i.test(message)) {
    showToast(message, "warning");
  } else {
    showToast(message, "info");
  }
};
