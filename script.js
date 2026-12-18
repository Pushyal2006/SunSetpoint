const hero = document.getElementById("hero");
const modeToggle = document.getElementById("modeToggle");
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const modal = document.getElementById("tripModal");
const tripForm = document.getElementById("tripForm");
const formMsg = document.getElementById("formMsg");

// 1. Open modal & focus close button for keyboard accessibility
openModalBtn.addEventListener("click", () => {
  modal.classList.add("open");
  formMsg.textContent = "";
  closeModalBtn.focus();
});

// 2. Close modal & restore focus back to "Plan your trip" button
function closeModal() {
  modal.classList.remove("open");
  openModalBtn.focus();
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// 3. Handle trip planner form submission without page reload
tripForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const dest = document.getElementById("destination").value;
  const date = document.getElementById("travelDate").value;
  formMsg.textContent = `Trip to ${dest} saved for ${date}!`;
  tripForm.reset();
});

// 4. Task 4 Live Comparison: Gradient Overlay vs. Text-Shadow
modeToggle.addEventListener("click", () => {
  const isShadow = hero.classList.toggle("shadow-mode");
  modeToggle.textContent = isShadow
    ? "Mode: Text-Shadow (Task 4 Demo)"
    : "Mode: Gradient Overlay";
});