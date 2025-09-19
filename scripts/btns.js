const openBtn = document.querySelector(".open-btn");
const noBtn = document.querySelector(".no-btn");

const modal = document.getElementById("gift-modal");
const modalCard = document.getElementById("modal-card");
const modalTitle = document.getElementById("modal-title");
const modalSub = document.getElementById("modal-sub");
const modalActions = document.getElementById("modal-actions");

// Función para cerrar modal limpiamente
function closeModal(nextScreen, animationClass = "slide-out-up") {
  modalCard.classList.add(animationClass);

  modalCard.addEventListener(
    "animationend",
    () => {
      modal.classList.remove("active"); // oculta modal + backdrop
      modalCard.classList.remove(animationClass); // limpia clase
      showScreen(nextScreen); // continúa flujo (ej: "screen-cake")
    },
    { once: true }
  );
}

// Botón evasivo
makeButtonEvade(noBtn);

// Click en "Open"
openBtn.addEventListener("click", () => {
  closeModal("screen-cake", "slide-out-up");
});

// Click en "No, thanks"
noBtn.addEventListener("click", () => {
  modalTitle.textContent = "Too bad…";
  modalSub.textContent = "But here's your gift anyway!";
  modalActions.innerHTML = `
    <button id="ok-btn" class="btn primary">Ok, thank you</button>
    <button id="reject-btn" class="btn danger">I said no</button>
  `;

  const okBtn = document.getElementById("ok-btn");
  const rejectBtn = document.getElementById("reject-btn");

  // Si acepta → cerrar modal normal
  okBtn.addEventListener("click", () => {
    modalCard.classList.add("slide-out-right");
    modalCard.addEventListener("animationend", () => {
      modal.classList.remove("active");
      showScreen("screen-cake");
    }, { once: true });
  });

  let rejectClicks = 0;
  rejectBtn.addEventListener("click", () => {
    rejectClicks++;
    if (rejectClicks === 1) {
      rejectBtn.disabled = true;
      modalSub.textContent = "Let me make it easier for you…";
      setTimeout(() => {
        rejectBtn.disabled = false;
      }, 1000);
    } else if (rejectClicks === 2) {
      rejectBtn.classList.add("destroy");
      rejectBtn.addEventListener(
        "animationend",
        () => {
          rejectBtn.remove();
          modalSub.textContent = "Now you have no choice 😉";
        },
        { once: true }
      );
    }
  });
});

// === Botón evasivo ===
function makeButtonEvade(button) {
  const parent = button.closest(".modal-card");
  if (!parent) return;

  button.style.willChange = "transform";
  button.style.transform = "translate3d(0,0,0)";
  let animating = false;

  function moveAwayFromPointer(clientX, clientY) {
    const pr = parent.getBoundingClientRect();
    const br = button.getBoundingClientRect();
    const cx = br.left + br.width / 2;
    const cy = br.top + br.height / 2;
    const dx = cx - clientX;
    const dy = cy - clientY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const minDist = 120;

    if (dist > minDist) return;

    const strength = (minDist - dist) / minDist;
    const push = 30 + Math.round(120 * strength);

    const translateX = (dx / dist) * push;
    const translateY = (dy / dist) * push;

    if (!animating) {
      animating = true;
      requestAnimationFrame(() => {
        button.style.transition =
          "transform 180ms cubic-bezier(.2,.9,.3,1)";
        button.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
        setTimeout(() => {
          button.style.transition = "";
          animating = false;
        }, 200);
      });
    }
  }

  parent.addEventListener(
    "pointermove",
    (ev) => {
      if (ev.pointerType === "touch") return;
      moveAwayFromPointer(ev.clientX, ev.clientY);
    },
    { passive: true }
  );

  button.addEventListener("mouseenter", (ev) => {
    moveAwayFromPointer(ev.clientX, ev.clientY);
  });

  button.addEventListener(
    "touchstart",
    (ev) => {
      const t = ev.touches && ev.touches[0];
      if (t) moveAwayFromPointer(t.clientX, t.clientY);
    },
    { passive: true }
  );
}
