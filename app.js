const fileUpload = document.getElementById("fileUpload");
const label = document.querySelector(".upload label");
const defaultLabel = label?.dataset.default ?? "Завантажити";

const updateLabel = () => {
  if (!label || !fileUpload) {
    return;
  }

  const count = fileUpload.files.length;
  label.textContent = count ? `Обрано файлів: ${count}` : defaultLabel;
};

if (fileUpload && label) {
  fileUpload.addEventListener("click", () => {
    fileUpload.value = "";
  });
  fileUpload.addEventListener("change", updateLabel);
  updateLabel();
}
