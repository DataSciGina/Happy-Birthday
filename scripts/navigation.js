function showScreen(screenId) {
  // Ocultar todas
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });

  // Mostrar la pedida
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
}


// Ejemplo de flujo:
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.querySelector(".open-btn");
  const noBtn = document.querySelector(".no-btn");
  const messageTitle = document.getElementById("message-title");
  const messageText = document.getElementById("message-text");
  const seeGiftBtn = document.getElementById("see-gift-btn");

  // Click en "Open"
  openBtn.addEventListener("click", () => {
    messageTitle.textContent = "Thanks for accepting!";
    messageText.textContent = "Here’s your gift 🎉";
    showScreen("screen-message");
  });

  // Click en "No, thanks"
  noBtn.addEventListener("click", () => {
    messageTitle.textContent = "Well, too bad 😏";
    messageText.textContent = "Here’s your gift anyway!";
    showScreen("screen-message");
  });

  // Click en "See gift"
  seeGiftBtn.addEventListener("click", () => {
    showScreen("screen-cake");
  });
});
