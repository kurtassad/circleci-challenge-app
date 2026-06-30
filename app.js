const button = document.getElementById("reveal-button");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.classList.remove("hidden");
});
