/**
 * BookMyShowcase — Ticket Booking Form Validation,
 * Dynamic Price Calculation across all 20 Event Categories,
 * Unique Booking ID Generation, and localStorage Persistence.
 */

(function () {
  "use strict";

  const TICKET_PRICES = {
    "Music Concert": 500,
    Movie: 200,
    "Comedy Show": 300,
    "Sports Event": 400,
    "Theatre Show": 350,
    "Cultural Festival": 250,
    "Technical Symposium": 300,
    Workshop: 450,
    "Dance Competition": 250,
    "Photography Exhibition": 150,
    "Art Exhibition": 150,
    "Gaming Competition": 300,
    Hackathon: 250,
    "Startup Innovation Event": 600,
    "Coding Competition": 200,
    "Tech Fest": 350,
    "Business Conference": 750,
    "Robotics Competition": 400,
    "Science Exhibition": 180,
    "Design Competition": 250
  };

  function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function generateBookingId() {
    const year = new Date().getFullYear();
    const timePart = Date.now().toString(36).toUpperCase().slice(-4);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return "BMS-" + year + "-" + timePart + randomNum;
  }

  function formatCurrency(amount) {
    if (window.BookMyShowcase && window.BookMyShowcase.formatINR) {
      return window.BookMyShowcase.formatINR(amount);
    }
    return "₹" + (Number(amount) || 0).toLocaleString("en-IN");
  }

  function formatDateDisplay(isoDate) {
    if (window.BookMyShowcase && window.BookMyShowcase.formatReadableDate) {
      return window.BookMyShowcase.formatReadableDate(isoDate);
    }
    return isoDate || "Not selected";
  }

  document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    if (!bookingForm) return;

    const nameInput = document.getElementById("customerName");
    const emailInput = document.getElementById("customerEmail");
    const phoneInput = document.getElementById("customerPhone");
    const eventSelect = document.getElementById("eventType");
    const ticketInput = document.getElementById("ticketCount");
    const dateInput = document.getElementById("eventDate");
    const decreaseBtn = document.getElementById("decreaseTicketsBtn");
    const increaseBtn = document.getElementById("increaseTicketsBtn");
    const stepperWrap = document.getElementById("ticketStepperWrap");
    const summaryAlert = document.getElementById("formSummaryError");

    const hackathonFields = document.getElementById("hackathonBookingFields");
    const participationSelect = document.getElementById("participationType");
    const teamNameInput = document.getElementById("teamNameInput");

    const displayEventName = document.getElementById("displayEventName");
    const displayEventDate = document.getElementById("displayEventDate");
    const displayTicketPrice = document.getElementById("displayTicketPrice");
    const displayTicketCount = document.getElementById("displayTicketCount");
    const displayTotalAmount = document.getElementById("displayTotalAmount");
    const displayPriceFormula = document.getElementById("displayPriceFormula");
    const summaryEventTitle = document.getElementById("summaryEventTitle");
    const summaryEventImage = document.getElementById("summaryEventImage");

    const todayISO = getTodayISO();
    dateInput.setAttribute("min", todayISO);

    // Pre-fill authenticated member details if fields are empty
    const currentUser =
      window.BookMyShowcaseAuth && window.BookMyShowcaseAuth.getCurrentUser();
    if (currentUser) {
      if (!nameInput.value && currentUser.fullName) {
        nameInput.value = currentUser.fullName;
      }
      if (!emailInput.value && currentUser.email) {
        emailInput.value = currentUser.email;
      }
      if (!phoneInput.value && currentUser.phone) {
        phoneInput.value = currentUser.phone;
      }
    }

    // Pre-select event and optional Hackathon title/maxTeam from query parameters
    const params = new URLSearchParams(window.location.search);
    const preselectedEvent = params.get("event");
    const preselectedTitle = params.get("title") || "";
    const maxTeamParam = Number(params.get("maxTeam")) || 4;

    if (
      preselectedEvent &&
      Object.prototype.hasOwnProperty.call(TICKET_PRICES, preselectedEvent)
    ) {
      eventSelect.value = preselectedEvent;
    }

    if (participationSelect && maxTeamParam >= 2) {
      const teamOpt = participationSelect.querySelector('option[value="Team"]');
      if (teamOpt) {
        teamOpt.textContent = "Team (Up to " + maxTeamParam + " Members)";
      }
    }

    function toggleHackathonFields() {
      if (!hackathonFields) return;
      const isHackathon = eventSelect.value === "Hackathon";
      hackathonFields.hidden = !isHackathon;
    }

    function setFieldError(inputEl, errorId, message, containerEl) {
      const errorEl = document.getElementById(errorId);
      const targetBorderEl = containerEl || inputEl;

      if (message) {
        targetBorderEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add("is-visible");
        }
      } else {
        targetBorderEl.classList.remove("is-invalid");
        inputEl.removeAttribute("aria-invalid");
        if (errorEl) {
          errorEl.textContent = "";
          errorEl.classList.remove("is-visible");
        }
      }
    }

    function calculateAndRenderTotal() {
      const selectedEvent = eventSelect.value;
      const unitPrice = TICKET_PRICES[selectedEvent] || 0;
      const rawQuantity = Number(ticketInput.value);
      const validQuantity =
        Number.isInteger(rawQuantity) && rawQuantity >= 1 ? rawQuantity : 0;
      const totalAmount = unitPrice * validQuantity;

      const labelForDisplay =
        selectedEvent === "Hackathon" && preselectedTitle
          ? preselectedTitle
          : selectedEvent || "Not selected";

      displayEventName.textContent = labelForDisplay;
      displayEventDate.textContent = dateInput.value
        ? formatDateDisplay(dateInput.value)
        : "Not selected";
      displayTicketPrice.textContent = formatCurrency(unitPrice);
      displayTicketCount.textContent = String(validQuantity);
      displayTotalAmount.textContent = formatCurrency(totalAmount);

      if (selectedEvent && validQuantity >= 1) {
        summaryEventTitle.textContent = labelForDisplay;
        displayPriceFormula.textContent =
          formatCurrency(unitPrice) +
          " × " +
          validQuantity +
          (validQuantity === 1 ? " ticket" : " tickets");
      } else {
        summaryEventTitle.textContent =
          selectedEvent || "Select an Event Category";
        displayPriceFormula.textContent = "Ticket Price × Number of Tickets";
      }

      if (
        window.BookMyShowcase &&
        window.BookMyShowcase.EVENT_CATALOG &&
        window.BookMyShowcase.EVENT_CATALOG[selectedEvent]
      ) {
        const meta = window.BookMyShowcase.EVENT_CATALOG[selectedEvent];
        summaryEventImage.src = meta.image;
        summaryEventImage.alt = meta.alt;
      } else {
        summaryEventImage.src = "images/hero-showcase.jpg";
        summaryEventImage.alt = "Selected event showcase preview";
      }

      return {
        unitPrice: unitPrice,
        quantity: validQuantity,
        totalAmount: totalAmount,
        eventLabel: labelForDisplay
      };
    }

    function validateName() {
      const val = nameInput.value.trim();
      if (!val) {
        setFieldError(nameInput, "customerNameError", "Customer name is required.");
        return false;
      }
      if (val.length < 2 || !/^[a-zA-Z][a-zA-Z\s.'-]{1,}$/.test(val)) {
        setFieldError(
          nameInput,
          "customerNameError",
          "Enter a valid full name (at least 2 letters)."
        );
        return false;
      }
      setFieldError(nameInput, "customerNameError", "");
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!val) {
        setFieldError(emailInput, "customerEmailError", "Email address is required.");
        return false;
      }
      if (!emailRegex.test(val)) {
        setFieldError(
          emailInput,
          "customerEmailError",
          "Enter a valid email address (e.g., name@domain.com)."
        );
        return false;
      }
      setFieldError(emailInput, "customerEmailError", "");
      return true;
    }

    function normalizePhoneDigits(rawPhone) {
      const cleaned = rawPhone.replace(/[\s()-]/g, "");
      if (cleaned.startsWith("+91")) {
        return cleaned.slice(3);
      }
      if (cleaned.startsWith("0") && cleaned.length === 11) {
        return cleaned.slice(1);
      }
      return cleaned;
    }

    function validatePhone() {
      const raw = phoneInput.value.trim();
      if (!raw) {
        setFieldError(phoneInput, "customerPhoneError", "Phone number is required.");
        return false;
      }
      const digits = normalizePhoneDigits(raw);
      if (!/^\d{10}$/.test(digits)) {
        setFieldError(
          phoneInput,
          "customerPhoneError",
          "Enter a valid 10-digit phone number."
        );
        return false;
      }
      setFieldError(phoneInput, "customerPhoneError", "");
      return true;
    }

    function validateEventType() {
      const val = eventSelect.value;
      if (!val || !Object.prototype.hasOwnProperty.call(TICKET_PRICES, val)) {
        setFieldError(eventSelect, "eventTypeError", "Please select an event category.");
        return false;
      }
      setFieldError(eventSelect, "eventTypeError", "");
      return true;
    }

    function validateTicketCount() {
      const val = Number(ticketInput.value);
      if (!ticketInput.value || !Number.isInteger(val) || val < 1) {
        setFieldError(
          ticketInput,
          "ticketCountError",
          "Ticket quantity must be at least 1.",
          stepperWrap
        );
        return false;
      }
      setFieldError(ticketInput, "ticketCountError", "", stepperWrap);
      return true;
    }

    function validateEventDate() {
      const val = dateInput.value;
      if (!val) {
        setFieldError(dateInput, "eventDateError", "Please select an event date.");
        return false;
      }
      if (val < todayISO) {
        setFieldError(
          dateInput,
          "eventDateError",
          "Event date cannot be in the past."
        );
        return false;
      }
      setFieldError(dateInput, "eventDateError", "");
      return true;
    }

    // Dynamic pricing listeners
    eventSelect.addEventListener("change", function () {
      toggleHackathonFields();
      calculateAndRenderTotal();
      if (eventSelect.classList.contains("is-invalid")) validateEventType();
    });

    ticketInput.addEventListener("input", function () {
      calculateAndRenderTotal();
      if (stepperWrap.classList.contains("is-invalid")) validateTicketCount();
    });

    dateInput.addEventListener("change", function () {
      calculateAndRenderTotal();
      if (dateInput.classList.contains("is-invalid")) validateEventDate();
    });

    nameInput.addEventListener("input", function () {
      if (nameInput.classList.contains("is-invalid")) validateName();
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.classList.contains("is-invalid")) validateEmail();
    });

    phoneInput.addEventListener("input", function () {
      if (phoneInput.classList.contains("is-invalid")) validatePhone();
    });

    decreaseBtn.addEventListener("click", function () {
      const current = parseInt(ticketInput.value, 10) || 1;
      ticketInput.value = String(Math.max(1, current - 1));
      calculateAndRenderTotal();
      validateTicketCount();
    });

    increaseBtn.addEventListener("click", function () {
      const current = parseInt(ticketInput.value, 10) || 0;
      ticketInput.value = String(Math.max(1, current + 1));
      calculateAndRenderTotal();
      validateTicketCount();
    });

    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const checks = [
        { valid: validateName(), el: nameInput },
        { valid: validateEmail(), el: emailInput },
        { valid: validatePhone(), el: phoneInput },
        { valid: validateEventType(), el: eventSelect },
        { valid: validateTicketCount(), el: ticketInput },
        { valid: validateEventDate(), el: dateInput }
      ];

      const firstInvalid = checks.find(function (item) {
        return !item.valid;
      });

      if (firstInvalid) {
        summaryAlert.classList.add("is-visible");
        firstInvalid.el.focus();
        return;
      }

      summaryAlert.classList.remove("is-visible");

      const pricing = calculateAndRenderTotal();
      const isHackathon = eventSelect.value === "Hackathon";
      const bookingPayload = {
        bookingId: generateBookingId(),
        customerName: nameInput.value.trim(),
        customerEmail: emailInput.value.trim(),
        customerPhone: phoneInput.value.trim(),
        eventType: eventSelect.value,
        eventLabel:
          isHackathon && preselectedTitle ? preselectedTitle : eventSelect.value,
        participationType:
          isHackathon && participationSelect ? participationSelect.value : "",
        teamName:
          isHackathon && teamNameInput ? teamNameInput.value.trim() : "",
        ticketPrice: pricing.unitPrice,
        ticketCount: pricing.quantity,
        eventDate: dateInput.value,
        totalAmount: pricing.totalAmount,
        bookedAt: new Date().toISOString()
      };

      const storageKey =
        (window.BookMyShowcase && window.BookMyShowcase.STORAGE_KEY) ||
        "bookMyShowcase_latestBooking";

      try {
        localStorage.setItem(storageKey, JSON.stringify(bookingPayload));

        const historyKey = "bookMyShowcase_bookingHistory";
        const existingRaw = localStorage.getItem(historyKey);
        const existingList = existingRaw ? JSON.parse(existingRaw) : [];
        if (Array.isArray(existingList)) {
          existingList.unshift(bookingPayload);
          localStorage.setItem(
            historyKey,
            JSON.stringify(existingList.slice(0, 20))
          );
        }
      } catch (storageError) {
        summaryAlert.textContent =
          "Unable to save booking details in browser storage. Please enable localStorage and try again.";
        summaryAlert.classList.add("is-visible");
        return;
      }

      window.location.href = "confirmation.html";
    });

    toggleHackathonFields();
    calculateAndRenderTotal();
  });
})();
