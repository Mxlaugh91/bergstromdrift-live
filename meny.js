const menuToggle = document.querySelector(".menu-toggle");
const menuDialog = document.querySelector(".menu-dialog");

if (typeof menuDialog.showModal === "function") {
  const mobileLayout = window.matchMedia("(max-width: 760px)");
  const mobileNav = document.querySelector(".main-nav").cloneNode(true);
  mobileNav.className = "mobile-nav";
  menuDialog.querySelector(".menu-panel").append(mobileNav);
  menuToggle.hidden = false;

  menuToggle.addEventListener("click", () => {
    menuDialog.showModal();
    menuToggle.setAttribute("aria-expanded", "true");
  });

  menuDialog.addEventListener("close", () => {
    menuToggle.setAttribute("aria-expanded", "false");
  });

  menuDialog.addEventListener("click", (event) => {
    if (event.target === menuDialog) {
      menuDialog.close();
    }
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.target.closest("a") && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      menuDialog.close();
    }
  });

  mobileLayout.addEventListener("change", (event) => {
    if (!event.matches && menuDialog.open) {
      menuDialog.close();
    }
  });
}
