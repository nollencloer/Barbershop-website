// ============
// File: js/main.js
// Vintaa=ge Barbershop Project
// ============
// ----- DOM Elements ----
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading");
const featureGrid = document.getElementById("featureGrid");
// ----- Services Data ----- (Array of Objects)
const services = [
  {
    title: "Classic Haircut",
    text: "Timeless cuts with modern precision tailored to your style.",
    image: "assets/images/feature-1.jpg",
  },
  {
    title: "Beard Trim",
    text: "Shape and line-up your beard for a clean, sharp-finish",
    image: "assets/images/feature-2.jpg",
  },
  {
    title: "Straight Razor Shave",
    text: "Hot towel treament with a smooth traditional shave. ",
    image: "assets/images/feature-3.jpg",
  },
];
// ----Helpers / Functions-----
// Update footer year automatically
const setCurrentYear = () => {
  const now = new Date();
  yearEl.textContent = now.getFullYear();
};
// Toggle mobile menu open/close
let isMenuOpen = false;
const toggleMobileMenu = () => {
  if (!mobileMenu) return;
  if (isMenuOpen === false) {
    mobileMenu.classList.add("is-open");
    isMenuOpen = true;
  } else {
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
  }
};
// Closed mobile menu (used when a link is closed)
const closeMobileMenu = () => {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("is-open");
  isMenuOpen = false;
};
// Reusable funtion with parameters(pratice pattern)
const updateHeadingText = (newText) => {
  if (!heading) return;
  heading.textContent = newText;
};
// -----Event Listeners-----
// 1) Set year on your page load
setCurrentYear();
// 2) Hamburger toggle menu
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    toggleMobileMenu();
  });
}
// 3) close mobile menu when a mobile link is clicked (event delegation)
if (mobileMenu) {
  mobileMenu.addEventListener("click", (event) => {
    // If they click an <a> inside the menu, close it
    if (event.target.tagName === "A") {
      closeMobileMenu();
    }
  });
}
// 4) CTA Button: "Book Now" (placeholder behavior)
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    updateHeadingText("Booking coming next - great choice!");
  });
}
// 5) Call Button: try to use the phone number in the footer
if (callBtn) {
  callBtn.addEventListener("click", () => {
    // If you later set phoneLink herf to tel:, this will work perfectly.
    // For now, this is a beginer-friendly placeholder.
    if (phoneLink) {
      updateHeadingText("Call us at" + phoneLink.textContent);
    } else {
      updateHeadingText("Call feature coming next!");
    }
  });
}

// ----- Render Features using forEach-----
// const renderFeatures = () => {
//   if (!featureGrid) return;
//   services.forEach((service) => {
//     const card = document.createElement("article");
//     card.classList.add("feature-card");
//     card.innerHTML = `
//         <img src="${service.image}" alt="${service.title}" class="feature-img"
//         />
//         <h3 class="feature-title">${service.title}</h3>
//         <p class="feature-text">${service.text}</p>
//         `;
//     featureGrid.appendChild(card);
//   });
// };
// renderFeatures();
// -----Render Features using map-----
const renderFeaturesMap = () => {
  const cardsHTML = services.map(service => {
    return`
    <article class="feature-card">
    <img src="${service.image}" alt="${service.title}" class="feature-img" />
    <h3 class="feature-title">${service.title}</h3>
    <p class="feature-text">${service.text}</p>
    </article>
    `;
  }).join("");
  featureGrid.innerHTML = cardsHTML;
};
renderFeaturesMap();