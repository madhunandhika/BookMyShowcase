/**
 * BookMyShowcase — Shared Navigation, Unified 20-Category Event Filtering/Search/Sort,
 * Contact Form Validation, and Confirmation Page Renderer.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "bookMyShowcase_latestBooking";

  const EVENT_CATALOG = {
    "Music Concert": {
      price: 500,
      image: "images/music-concert.jpg",
      alt: "Live band performing under purple and indigo concert stage lights"
    },
    Movie: {
      price: 200,
      image: "images/movie.jpg",
      alt: "Modern luxury cinema screening hall with tiered seats and projection beam"
    },
    "Comedy Show": {
      price: 300,
      image: "images/comedy-show.jpg",
      alt: "Stand-up comedy club stage with microphone under violet spotlight"
    },
    "Sports Event": {
      price: 400,
      image: "images/sports-event.jpg",
      alt: "Floodlit championship sports stadium packed with spectators at twilight"
    },
    "Theatre Show": {
      price: 350,
      image: "images/theatre-show.jpg",
      alt: "Historic proscenium theatre stage illuminated by purple theatrical lighting"
    },
    "Cultural Festival": {
      price: 250,
      image: "images/cultural-festival.jpg",
      alt: "Outdoor cultural festival stage lit with warm lanterns and violet floodlights"
    },
    "Technical Symposium": {
      price: 300,
      image: "images/tech-symposium.jpg",
      alt: "Modern technical symposium stage with blue and purple geometric panels"
    },
    Workshop: {
      price: 450,
      image: "images/tech-symposium.jpg",
      alt: "Technical workshop lab session presentation stage"
    },
    "Dance Competition": {
      price: 250,
      image: "images/cultural-festival.jpg",
      alt: "Vibrant stage performance during dance competition"
    },
    "Photography Exhibition": {
      price: 150,
      image: "images/art-gallery.jpg",
      alt: "Curated gallery wing for photography exhibition"
    },
    "Art Exhibition": {
      price: 150,
      image: "images/art-gallery.jpg",
      alt: "Contemporary art exhibition gallery with spotlighted framed artworks"
    },
    "Gaming Competition": {
      price: 300,
      image: "images/gaming-esports.jpg",
      alt: "Esports gaming competition stage with rows of glowing gaming rigs"
    },
    Hackathon: {
      price: 250,
      image: "images/hackathon.jpg",
      alt: "Developers coding together on laptops in a purple-lit auditorium during a live hackathon"
    },
    "Startup Innovation Event": {
      price: 600,
      image: "images/business-conference.jpg",
      alt: "Startup innovation and pitch stage inside modern conference atrium"
    },
    "Coding Competition": {
      price: 200,
      image: "images/hackathon.jpg",
      alt: "Programmers competing on algorithmic coding challenges"
    },
    "Tech Fest": {
      price: 350,
      image: "images/tech-symposium.jpg",
      alt: "Annual tech fest main keynote auditorium"
    },
    "Business Conference": {
      price: 750,
      image: "images/business-conference.jpg",
      alt: "Executive business conference hall with glass atrium and blue-purple stage"
    },
    "Robotics Competition": {
      price: 400,
      image: "images/tech-symposium.jpg",
      alt: "Engineering arena prepared for robotics challenges"
    },
    "Science Exhibition": {
      price: 180,
      image: "images/tech-symposium.jpg",
      alt: "Discovery hall showcasing interactive science prototypes"
    },
    "Design Competition": {
      price: 250,
      image: "images/art-gallery.jpg",
      alt: "Minimalist studio gallery hosting product design sprint"
    }
  };

  function formatINR(amount) {
    const numeric = Number(amount) || 0;
    return "₹" + numeric.toLocaleString("en-IN");
  }

  function formatReadableDate(isoDate) {
    if (!isoDate) return "Not selected";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const dateObj = new Date(year, month, day);
    if (Number.isNaN(dateObj.getTime())) return isoDate;
    return dateObj.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggleBtn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    drawer.querySelectorAll("a, [data-open-theme-settings]").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  function initEventCatalogControls() {
    const grid = document.getElementById("eventsGrid");
    if (!grid) return;

    const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
    const categorySelect = document.getElementById("categoryFilterSelect");
    const searchInput = document.getElementById("eventSearchInput");
    const sortSelect = document.getElementById("eventSortSelect");
    const resultCountEl = document.getElementById("catalogResultCount");
    const emptyStateEl = document.getElementById("catalogEmptyState");
    const resetBtn = document.getElementById("resetCatalogFiltersBtn");

    const cards = Array.from(grid.querySelectorAll(".event-card[data-category]"));
    cards.forEach(function (card, idx) {
      card.setAttribute("data-order", String(idx));
    });

    let activeCategory = "all";

    function syncActiveTab(category) {
      filterTabs.forEach(function (btn) {
        const isMatch = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      });
      if (categorySelect && categorySelect.value !== category) {
        categorySelect.value = category;
      }
    }

    function applyFilterAndSort() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const sortMode = sortSelect ? sortSelect.value : "featured";

      const sortedCards = cards.slice().sort(function (a, b) {
        if (sortMode === "price-asc") {
          return Number(a.dataset.price || 0) - Number(b.dataset.price || 0);
        }
        if (sortMode === "price-desc") {
          return Number(b.dataset.price || 0) - Number(a.dataset.price || 0);
        }
        if (sortMode === "name-asc") {
          return String(a.dataset.name || "").localeCompare(
            String(b.dataset.name || "")
          );
        }
        return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
      });

      let visibleCount = 0;
      sortedCards.forEach(function (card) {
        grid.appendChild(card);
        const cardCat = card.getAttribute("data-category") || "";
        const cardText = (card.textContent || "").toLowerCase();

        const matchesCategory =
          activeCategory === "all" || cardCat === activeCategory;
        const matchesQuery = !query || cardText.indexOf(query) !== -1;

        const shouldShow = matchesCategory && matchesQuery;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) visibleCount++;
      });

      if (resultCountEl) {
        if (activeCategory === "all" && !query) {
          resultCountEl.textContent =
            "Showing " + visibleCount + " events across 20 categories";
        } else {
          resultCountEl.textContent =
            "Showing " +
            visibleCount +
            (visibleCount === 1 ? " matching event" : " matching events");
        }
      }

      if (emptyStateEl) {
        emptyStateEl.hidden = visibleCount > 0;
      }
    }

    filterTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeCategory = tab.getAttribute("data-filter") || "all";
        syncActiveTab(activeCategory);
        applyFilterAndSort();
      });
    });

    if (categorySelect) {
      categorySelect.addEventListener("change", function () {
        activeCategory = categorySelect.value || "all";
        syncActiveTab(activeCategory);
        applyFilterAndSort();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilterAndSort);
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", applyFilterAndSort);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeCategory = "all";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "featured";
        syncActiveTab("all");
        applyFilterAndSort();
      });
    }

    applyFilterAndSort();
  }

  function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");
    const successAlert = document.getElementById("contactSuccess");
    const errorAlert = document.getElementById("contactError");

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      const isNameValid = nameVal.length >= 2;
      const isEmailValid = emailRegex.test(emailVal);
      const isMessageValid = messageVal.length >= 5;

      nameInput.classList.toggle("is-invalid", !isNameValid);
      emailInput.classList.toggle("is-invalid", !isEmailValid);
      messageInput.classList.toggle("is-invalid", !isMessageValid);

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        successAlert.classList.remove("is-visible");
        errorAlert.classList.add("is-visible");
        return;
      }

      errorAlert.classList.remove("is-visible");
      successAlert.classList.add("is-visible");
      contactForm.reset();
    });
  }

  function initConfirmationPage() {
    const confirmationCard = document.getElementById("confirmationCard");
    const emptyState = document.getElementById("emptyConfirmationState");
    if (!confirmationCard || !emptyState) return;

    let booking = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        booking = JSON.parse(raw);
      }
    } catch (err) {
      booking = null;
    }

    if (
      !booking ||
      !booking.bookingId ||
      !booking.customerName ||
      !booking.eventType
    ) {
      confirmationCard.hidden = true;
      emptyState.hidden = false;
      return;
    }

    confirmationCard.hidden = false;
    emptyState.hidden = true;

    const setText = function (id, value) {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    const ticketLabel =
      Number(booking.ticketCount) === 1
        ? "1 Ticket"
        : booking.ticketCount + " Tickets";

    let eventDisplay = booking.eventLabel || booking.eventType;
    if (booking.participationType) {
      eventDisplay += " (" + booking.participationType;
      if (booking.teamName) {
        eventDisplay += " — " + booking.teamName;
      }
      eventDisplay += ")";
    }

    setText("confirmBookingId", booking.bookingId);
    setText("confirmName", booking.customerName);
    setText("confirmEvent", eventDisplay);
    setText("confirmTickets", ticketLabel);
    setText("confirmDate", formatReadableDate(booking.eventDate));
    setText("confirmEmail", booking.customerEmail || "—");
    setText("confirmPhone", booking.customerPhone || "—");
    setText("confirmUnitPrice", formatINR(booking.ticketPrice));
    setText("confirmTotalAmount", formatINR(booking.totalAmount));

    const copyBtn = document.getElementById("copyBookingIdBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(booking.bookingId).then(function () {
            copyBtn.textContent = "Copied!";
            setTimeout(function () {
              copyBtn.textContent = "Copy Booking ID";
            }, 1800);
          });
        }
      });
    }

    const printBtn = document.getElementById("printTicketBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  window.BookMyShowcase = {
    STORAGE_KEY: STORAGE_KEY,
    EVENT_CATALOG: EVENT_CATALOG,
    formatINR: formatINR,
    formatReadableDate: formatReadableDate
  };

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initEventCatalogControls();
    initContactForm();
    initConfirmationPage();
  });
})();
