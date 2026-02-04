const fileUpload = document.getElementById("fileUpload");

fileUpload?.addEventListener("change", () => {
  const count = fileUpload.files.length;
  const label = document.querySelector(".upload label");
  if (label) {
    label.textContent = count ? `Обрано файлів: ${count}` : "Завантажити";
  }
});
