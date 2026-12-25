// =====================================================
// 0) Helpers
// =====================================================
var htmlElm = document.documentElement;

// =====================================================
// 1) Active link in the navbar (يتغير مع الـ scroll)
// =====================================================
var navLinks = document.querySelectorAll(".nav-links a");
var navSections = [];

for (var i = 0; i < navLinks.length; i++) {
  var sectionId = navLinks[i].getAttribute("href").substring(1); // نشيل علامة #
  navSections.push(document.getElementById(sectionId));
}

function updateActiveLink() {
  var scrollPosition = window.scrollY + 150; // 150 = مسافة تعويض للـ navbar
  var currentIndex = 0;

  for (var i = 0; i < navSections.length; i++) {
    if (navSections[i].offsetTop <= scrollPosition) {
      currentIndex = i;
    }
  }

  // لو وصلنا لآخر الصفحة نخلي آخر لينك هو الـ active
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
    currentIndex = navSections.length - 1;
  }

  for (var j = 0; j < navLinks.length; j++) {
    if (j == currentIndex) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}

// =====================================================
// 6) Scroll to top button
// =====================================================
var scrollTopBtn = document.getElementById("scroll-to-top");

function toggleScrollTopBtn() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollTopBtn.classList.add("opacity-0", "invisible");
  }
}

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", function () {
  updateActiveLink();
  toggleScrollTopBtn();
});
updateActiveLink();
toggleScrollTopBtn();

// =====================================================
// 2) Dark / Light theme
// =====================================================
var themeBtn = document.getElementById("theme-toggle-button");

function setTheme(mode) {
  if (mode == "dark") {
    htmlElm.classList.add("dark");
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    htmlElm.classList.remove("dark");
    themeBtn.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem("theme", mode);
}

themeBtn.addEventListener("click", function () {
  if (htmlElm.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

// =====================================================
// 3) Portfolio filters (Tabs) من غير Bootstrap
// =====================================================
var filterBtns = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var activeFilterClasses = ["bg-linear-to-r", "from-primary", "to-secondary", "text-white"];
var inactiveFilterClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "border",
  "border-slate-300",
  "dark:border-slate-700",
  "hover:bg-slate-100",
  "dark:hover:bg-slate-700",
];

function setFilterBtnState(btn, isActive) {
  var toRemove = isActive ? inactiveFilterClasses : activeFilterClasses;
  var toAdd = isActive ? activeFilterClasses : inactiveFilterClasses;
  for (var i = 0; i < toRemove.length; i++) {
    btn.classList.remove(toRemove[i]);
  }
  for (var j = 0; j < toAdd.length; j++) {
    btn.classList.add(toAdd[j]);
  }
  if (isActive) {
    btn.classList.add("active");
  } else {
    btn.classList.remove("active");
  }
  btn.setAttribute("aria-pressed", isActive);
}

function filterPortfolio(filter, clickedBtn) {
  for (var i = 0; i < portfolioItems.length; i++) {
    var category = portfolioItems[i].getAttribute("data-category");
    if (filter == "all" || category == filter) {
      portfolioItems[i].classList.remove("hidden");
    } else {
      portfolioItems[i].classList.add("hidden");
    }
  }
  for (var j = 0; j < filterBtns.length; j++) {
    setFilterBtnState(filterBtns[j], filterBtns[j] == clickedBtn);
  }
}

for (var f = 0; f < filterBtns.length; f++) {
  filterBtns[f].addEventListener("click", function () {
    filterPortfolio(this.getAttribute("data-filter"), this);
  });
}
filterPortfolio("all", filterBtns[0]);

// =====================================================
// 4) Testimonials carousel
// =====================================================
var carousel = document.getElementById("testimonials-carousel");
var cards = carousel.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var slideIndex = 0;
var autoPlay;

// كام كارت ظاهر حسب عرض الشاشة (نفس breakpoints بتاعة الـ CSS)
function getVisibleCards() {
  if (window.innerWidth >= 1024) {
    return 3;
  }
  if (window.innerWidth >= 640) {
    return 2;
  }
  return 1;
}

function showSlide(index) {
  var maxIndex = cards.length - getVisibleCards();
  if (index > maxIndex) {
    index = 0; // نرجع للأول
  }
  if (index < 0) {
    index = maxIndex; // نروح للآخر
  }
  slideIndex = index;

  // الصفحة RTL فالـ translateX بيبقى موجب
  carousel.style.transform = "translateX(" + (index * 100) / getVisibleCards() + "%)";

  // الـ indicators (عددهم 4)
  var activeDot = Math.min(index, indicators.length - 1);
  for (var i = 0; i < indicators.length; i++) {
    if (i == activeDot) {
      indicators[i].classList.add("bg-accent");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlay = setInterval(function () {
    showSlide(slideIndex + 1);
  }, 5000);
}
function stopAutoPlay() {
  clearInterval(autoPlay);
}

nextBtn.addEventListener("click", function () {
  showSlide(slideIndex + 1);
  startAutoPlay();
});
prevBtn.addEventListener("click", function () {
  showSlide(slideIndex - 1);
  startAutoPlay();
});
for (var d = 0; d < indicators.length; d++) {
  indicators[d].addEventListener("click", function () {
    showSlide(Number(this.getAttribute("data-index")));
    startAutoPlay();
  });
}
// نوقف الحركة لما الماوس يبقى فوق الكاروسيل
carousel.parentElement.addEventListener("mouseenter", stopAutoPlay);
carousel.parentElement.addEventListener("mouseleave", startAutoPlay);
window.addEventListener("resize", function () {
  showSlide(slideIndex);
});

showSlide(0);
startAutoPlay();

// =====================================================
// 5) Settings sidebar (Colors & Fonts)
// =====================================================
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
var resetBtn = document.getElementById("reset-settings");
var colorsGrid = document.getElementById("theme-colors-grid");
var fontBtns = document.querySelectorAll(".font-option");

function openSettings() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggle.setAttribute("aria-expanded", "true");
  settingsToggle.style.right = "20rem"; // عرض الـ sidebar (w-80)
}
function closeSettings() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggle.setAttribute("aria-expanded", "false");
  settingsToggle.style.right = "0";
}

settingsToggle.addEventListener("click", function () {
  if (settingsSidebar.classList.contains("translate-x-full")) {
    openSettings();
  } else {
    closeSettings();
  }
});
closeSettingsBtn.addEventListener("click", closeSettings);
document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeSettings();
  }
});

// ----- الألوان -----
var themeColors = [
  { name: "Indigo", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { name: "Emerald", primary: "#10b981", secondary: "#14b8a6", accent: "#f59e0b" },
  { name: "Rose", primary: "#f43f5e", secondary: "#ec4899", accent: "#f97316" },
  { name: "Sky", primary: "#0ea5e9", secondary: "#6366f1", accent: "#22d3ee" },
  { name: "Orange", primary: "#f97316", secondary: "#ef4444", accent: "#eab308" },
  { name: "Teal", primary: "#14b8a6", secondary: "#0ea5e9", accent: "#8b5cf6" },
  { name: "Purple", primary: "#a855f7", secondary: "#ec4899", accent: "#6366f1" },
  { name: "Amber", primary: "#f59e0b", secondary: "#f97316", accent: "#ef4444" },
];

var colorBtns;

function displayColors() {
  var cartona = "";
  for (var i = 0; i < themeColors.length; i++) {
    var c = themeColors[i];
    cartona += `
      <button class="color-option" type="button" onclick="setColor(${i})"
        aria-label="${c.name}" title="${c.name}"
        style="background: linear-gradient(135deg, ${c.primary}, ${c.secondary})">
        <i class="fa-solid fa-check" aria-hidden="true"></i>
      </button>`;
  }
  colorsGrid.innerHTML = cartona;
  colorBtns = colorsGrid.querySelectorAll(".color-option");
}

function setColor(index) {
  var c = themeColors[index];
  htmlElm.style.setProperty("--color-primary", c.primary);
  htmlElm.style.setProperty("--color-secondary", c.secondary);
  htmlElm.style.setProperty("--color-accent", c.accent);

  for (var i = 0; i < colorBtns.length; i++) {
    if (i == index) {
      colorBtns[i].classList.add("active");
    } else {
      colorBtns[i].classList.remove("active");
    }
  }
  localStorage.setItem("color", index);
}

// ----- الخطوط -----
function setFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);

  for (var i = 0; i < fontBtns.length; i++) {
    if (fontBtns[i].getAttribute("data-font") == fontName) {
      fontBtns[i].classList.add("active");
      fontBtns[i].setAttribute("aria-checked", "true");
    } else {
      fontBtns[i].classList.remove("active");
      fontBtns[i].setAttribute("aria-checked", "false");
    }
  }
  localStorage.setItem("font", fontName);
}

for (var k = 0; k < fontBtns.length; k++) {
  fontBtns[k].addEventListener("click", function () {
    setFont(this.getAttribute("data-font"));
  });
}

// ----- Reset -----
resetBtn.addEventListener("click", function () {
  setColor(0);
  setFont("tajawal");
  setTheme("dark");
  localStorage.removeItem("color");
  localStorage.removeItem("font");
  localStorage.removeItem("theme");
});

// ----- نرجّع الإعدادات المحفوظة -----
displayColors();
setColor(localStorage.getItem("color") != null ? Number(localStorage.getItem("color")) : 0);
setFont(localStorage.getItem("font") != null ? localStorage.getItem("font") : "tajawal");
setTheme(localStorage.getItem("theme") != null ? localStorage.getItem("theme") : "dark");

// =====================================================
// 7) Custom selects في الفورم (Project type / Budget)
// =====================================================
var customSelects = document.querySelectorAll(".custom-select");

function closeAllSelects() {
  var allOptions = document.querySelectorAll(".custom-options");
  for (var i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.add("hidden");
  }
  for (var j = 0; j < customSelects.length; j++) {
    customSelects[j].setAttribute("aria-expanded", "false");
    customSelects[j].querySelector("i").style.transform = "rotate(0deg)";
  }
}

function toggleSelect(select) {
  var options = select.parentElement.querySelector(".custom-options");
  var wasHidden = options.classList.contains("hidden");
  closeAllSelects();
  if (wasHidden) {
    options.classList.remove("hidden");
    select.setAttribute("aria-expanded", "true");
    select.querySelector("i").style.transform = "rotate(180deg)";
  }
}

for (var s = 0; s < customSelects.length; s++) {
  customSelects[s].addEventListener("click", function () {
    toggleSelect(this);
  });
  customSelects[s].addEventListener("keydown", function (e) {
    if (e.key == "Enter" || e.key == " ") {
      e.preventDefault();
      toggleSelect(this);
    }
  });

  var options = customSelects[s].parentElement.querySelectorAll(".custom-option");
  for (var o = 0; o < options.length; o++) {
    options[o].addEventListener("click", function () {
      var wrapper = this.closest(".custom-select-wrapper");
      var select = wrapper.querySelector(".custom-select");
      var selectedText = select.querySelector(".selected-text");
      selectedText.textContent = this.getAttribute("data-value");
      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedText.classList.add("text-slate-800", "dark:text-white");
      closeAllSelects();
    });
  }
}

document.addEventListener("click", function (e) {
  if (!e.target.closest(".custom-select-wrapper")) {
    closeAllSelects();
  }
});
