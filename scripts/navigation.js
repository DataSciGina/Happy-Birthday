// Simple screen switcher
function showScreen(screenId) {
  // Ocultar todas las pantallas
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });

  // Mostrar la pantalla deseada
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
}

// Exportar a window para que btns.js lo use
window.showScreen = showScreen;
