const menuButton = document.querySelector(".menu-toggle");
const page = document.body;

// Provide adjacent-page arrows across the whole site, including on mobile.
const sitePages = ["index.html", "rooms.html", "artists.html", "experiences.html", "booking.html"];
const currentPage = window.location.pathname.split("/").pop() || "index.html";
const currentPageIndex = sitePages.indexOf(currentPage);

if (currentPageIndex !== -1) {
  [
    { direction: "prev", target: sitePages[currentPageIndex - 1], label: "წინა გვერდი", symbol: "←" },
    { direction: "next", target: sitePages[currentPageIndex + 1], label: "შემდეგი გვერდი", symbol: "→" }
  ].forEach(function (navigation) {
    if (!navigation.target || document.querySelector(".edge-" + navigation.direction + "[href]")) return;

    const link = document.createElement("a");
    link.className = "edge-hint edge-" + navigation.direction;
    link.href = navigation.target;
    link.setAttribute("aria-label", navigation.label);
    link.textContent = navigation.symbol;
    link.style.width = "44px";
    link.style.height = "48px";
    document.body.appendChild(link);
  });
}

if (menuButton) {
  menuButton.addEventListener("click", function () {
    const isOpen = page.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute("aria-label", isOpen ? "მენიუს დახურვა" : "მენიუს გახსნა");
  });
}

document.querySelectorAll(".site-nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    page.classList.remove("menu-open");
    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "მენიუს გახსნა");
    }
  });
});

document.addEventListener("pointermove", function (event) {
  const desktop = window.innerWidth > 660;
  const hasPreviousPage = document.querySelector(".edge-prev[href]");
  const hasNextPage = document.querySelector(".edge-next[href]");

  page.classList.toggle("cursor-prev", desktop && event.clientX < 35 && hasPreviousPage);
  page.classList.toggle("cursor-next", desktop && event.clientX > window.innerWidth - 35 && hasNextPage);
});

document.addEventListener("pointerleave", function () {
  page.classList.remove("cursor-prev", "cursor-next");
});

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", function (event) {
  if (event.touches.length !== 1) return;
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
}, { passive: true });

document.addEventListener("touchend", function (event) {
  if (!event.changedTouches.length) return;

  const deltaX = event.changedTouches[0].clientX - touchStartX;
  const deltaY = event.changedTouches[0].clientY - touchStartY;

  if (Math.abs(deltaX) < 70 || Math.abs(deltaX) < Math.abs(deltaY) * 1.5) return;

  const target = deltaX > 0
    ? document.querySelector(".edge-prev[href]")
    : document.querySelector(".edge-next[href]");

  if (target) window.location.href = target.href;
}, { passive: true });

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    page.classList.remove("menu-open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
  }

  if (event.target.matches("input, select, textarea") || document.querySelector("dialog[open]")) {
    return;
  }

  if (event.key === "ArrowDown" || event.key === "PageDown") {
    event.preventDefault();
    window.scrollBy({ top: window.innerHeight * 0.75, behavior: "smooth" });
  }

  if (event.key === "ArrowUp" || event.key === "PageUp") {
    event.preventDefault();
    window.scrollBy({ top: -window.innerHeight * 0.75, behavior: "smooth" });
  }

  const previousLink = document.querySelector(".edge-prev[href]");
  const nextLink = document.querySelector(".edge-next[href]");

  if (event.key === "ArrowLeft" && previousLink) {
    event.preventDefault();
    window.location.href = previousLink.href;
  }

  if (event.key === "ArrowRight" && nextLink) {
    event.preventDefault();
    window.location.href = nextLink.href;
  }
});

const registrationForm = document.querySelector(".registration-form");

if (registrationForm) {
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector(".form-result").textContent =
      "ფორმა სწორად შეივსო. დემო ვერსია მონაცემებს არ აგზავნის.";
  });
}

const artistDialog = document.querySelector("#artist-dialog");

if (artistDialog) {
  const artistRows = document.querySelectorAll(".artist-row");
  const closeButton = artistDialog.querySelector(".artist-dialog-close");

  artistRows.forEach(function (row) {
    row.addEventListener("click", function () {
      artistDialog.querySelector(".artist-dialog-photo").src = row.dataset.photo;
      artistDialog.querySelector(".artist-dialog-photo").alt = row.dataset.artist;
      artistDialog.querySelector(".artist-dialog-number").textContent = row.querySelector(".artist-number").textContent;
      artistDialog.querySelector(".artist-dialog-title").textContent = row.dataset.artist;
      artistDialog.querySelector(".artist-dialog-description").textContent = row.dataset.description;
      artistDialog.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    artistDialog.close();
  });

  artistDialog.addEventListener("click", function (event) {
    if (event.target === artistDialog) {
      artistDialog.close();
    }
  });
}

const experienceDialog = document.querySelector("#experience-dialog");

if (experienceDialog) {
  const experienceCards = document.querySelectorAll(".experience-card");
  const closeButton = experienceDialog.querySelector(".experience-dialog-close");

  experienceCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const photo = experienceDialog.querySelector(".experience-dialog-photo");
      photo.src = card.dataset.photo;
      photo.alt = card.dataset.title;
      experienceDialog.querySelector(".experience-dialog-title").textContent = card.dataset.title;
      experienceDialog.querySelector(".experience-dialog-description").textContent = card.dataset.description;
      experienceDialog.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    experienceDialog.close();
  });

  experienceDialog.addEventListener("click", function (event) {
    if (event.target === experienceDialog) {
      experienceDialog.close();
    }
  });
}
