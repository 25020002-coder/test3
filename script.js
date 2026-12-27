const btn = document.getElementById("test-btn");
const statusText = document.getElementById("status");

btn.addEventListener("click", () => {
  statusText.textContent = "Kết nối HTML - CSS - JS thành công!";
});
