const openBtn = document.querySelector(".open-btn");
const noBtn = document.querySelector(".no-btn");
const message = document.querySelector(".message");

// Botón "No, thanks" escurridizo
document.addEventListener("mousemove", (e) => {
    const rect = noBtn.getBoundingClientRect();
    const distance = 50; // sensibilidad mayor

    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    if (Math.abs(x) < distance && Math.abs(y) < distance) {
    const offsetX = (Math.random() * 500 - 200);
    const offsetY = (Math.random() * 500 - 200);
    noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    }
});

// Al hacer click en "Open"
openBtn.addEventListener("click", () => {
    message.textContent = "Thanks for accepting! 🎉 Here’s your gift!";
    message.classList.add("show");
});

// Al hacer click en "No, thanks" (si logran atraparlo)
noBtn.addEventListener("click", () => {
    message.textContent = "Well, too bad 😏 Here’s your gift anyway!";
    message.classList.add("show");
});