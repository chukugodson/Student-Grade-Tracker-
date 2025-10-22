const burger = document.getElementById("burger");
const mobileNavModal = document.getElementById("mobileNavModal");
const mobileBackdrop = document.getElementById("mobileBackdrop");

function openMobileNav() {
  if (!mobileNavModal) return;
  mobileNavModal.classList.remove("hidden");
}

function closeMobileNav() {
  if (!mobileNavModal) return;
  mobileNavModal.classList.add("hidden");
}

if (burger) {
  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    if (mobileNavModal.classList.contains("hidden")) {
      openMobileNav();
    } else {
      closeMobileNav();
    }
  });
}

if (mobileBackdrop) {
  mobileBackdrop.addEventListener("click", closeMobileNav);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobileNav();
});
