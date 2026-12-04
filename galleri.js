const galleryDialog = document.querySelector(".gallery-dialog");
const galleryImage = galleryDialog.querySelector("img");
const galleryTitle = galleryDialog.querySelector("figcaption");

if (typeof galleryDialog.showModal === "function") {
  document.querySelectorAll(".gallery-card").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      galleryImage.src = link.href;
      galleryImage.loading = "eager";
      galleryImage.alt = link.querySelector("img").alt;
      galleryTitle.textContent = link.querySelector(".gallery-caption span").textContent;
      galleryDialog.showModal();
    });
  });

  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) {
      galleryDialog.close();
    }
  });
}
