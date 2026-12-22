/* ==============================
   VELORA - INTERACTIVE WEBSITE
============================== */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", opened);
  menuToggle.textContent = opened ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// 2. PROPERTY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const propertyCards = document.querySelectorAll(".property-card");
const noResults = document.getElementById("noResults");

let currentFilter = "all";

function filterProperties() {

  const location = document
    .getElementById("location")
    .value.trim().toLowerCase();

  const type = document.getElementById("type").value;
  const budget = document.getElementById("budget").value;

  let count = 0;

  propertyCards.forEach(card => {

    const cardType = card.dataset.type;
    const cardLocation = card.dataset.location;
    const cardPrice = Number(card.dataset.price);

    const matchFilter =
      currentFilter === "all" || cardType === currentFilter;

    const matchType =
      type === "all" || cardType === type;

    const matchLocation =
      !location || cardLocation.includes(location);

    const matchBudget =
      budget === "all" || cardPrice <= Number(budget);

    const visible =
      matchFilter && matchType && matchLocation && matchBudget;

    card.hidden = !visible;

    if (visible) count++;

  });

  noResults.hidden = count > 0;
}


// Filter buttons

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterProperties();

  });

});


// Search

document.getElementById("searchForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    filterProperties();

    document.getElementById("properties")
      .scrollIntoView({ behavior: "smooth" });

  });


// 3. FAVORITES

document.querySelectorAll(".favorite-btn")
  .forEach(button => {

    button.addEventListener("click", () => {

      button.classList.toggle("active");

      const favorite = button.classList.contains("active");

      button.textContent = favorite ? "♥" : "♡";

    });

  });


// 4. PROPERTY DETAILS

const modal = document.getElementById("propertyModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.getElementById("modalLocation");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".details-btn")
  .forEach(button => {

    button.addEventListener("click", () => {

      const card = button.closest(".property-card");

      const image = card.querySelector(".property-image img");
      const title = card.querySelector("h3");
      const location = card.querySelector(".location");
      const price = card.querySelector(".price");
      const details = card.querySelector(".details");

      modalImage.src = image.src;
      modalImage.alt = image.alt;

      modalTitle.textContent = title.textContent;
      modalLocation.textContent = location.textContent;
      modalPrice.textContent = price.textContent;

      modalDescription.textContent =
        "Discover this exceptional property in " +
        location.textContent + ". " +
        details.textContent +
        ". Contact VELORA to learn more about this property.";

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      modalClose.focus();

    });

  });


// Close modal

function closeModal() {

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeModal();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }

});


// 5. CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !interest || !message) {

    formMessage.textContent = "Please complete all fields.";
    formMessage.style.color = "#b23a48";

    return;
  }

  formMessage.textContent =
    "Thank you, " + name +
    "! Your inquiry has been received in this demo.";

  formMessage.style.color = "#39724b";

  contactForm.reset();

});


// 6. INITIALIZE WEBSITE

filterProperties();

console.log("VELORA website loaded successfully.");