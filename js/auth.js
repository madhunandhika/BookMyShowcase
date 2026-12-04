/**
 * BookMyShowcase — Client-Side Authentication, Route Protection,
 * Password Hashing, Registration, Login, Remember Me, and Password Reset.
 *
 * Loaded synchronously in <head> so protected pages (booking.html, confirmation.html)
 * redirect unauthenticated visitors before protected content renders.
 */

(function () {
  "use strict";

  const USERS_KEY = "bookMyShowcase_users";
  const SESSION_KEY = "bookMyShowcase_session";
  const REMEMBERED_EMAIL_KEY = "bookMyShowcase_rememberedEmail";

  const PROTECTED_PAGES = ["booking.html", "confirmation.html"];
  const ALLOWED_REDIRECT_BASES = [
    "index.html",
    "booking.html",
    "confirmation.html"
  ];

  // Compact pure-JS SHA-256 fallback for file:// contexts where crypto.subtle may be unavailable
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }

    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    const lengthProperty = "length";
    let i, j;
    let result = "";

    const words = [];
    const asciiBitLength = ascii[lengthProperty] * 8;

    const hash = [];
    const k = [];
    let primeCounter = 0;

    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) {
          isComposite[i] = candidate;
        }
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    ascii += "\x80";
    while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;

    for (j = 0; j < words[lengthProperty]; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);

      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];

        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

        hash[7] = hash[6];
        hash[6] = hash[5];
        hash[5] = hash[4];
        hash[4] = (hash[3] + temp1) | 0;
        hash[3] = hash[2];
        hash[2] = hash[1];
        hash[1] = hash[0];
        hash[0] = (temp1 + temp2) | 0;
      }

      for (i = 0; i < 8; i++) {
        hash[i] = (hash[i] + oldHash[i]) | 0;
      }
    }

    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashPassword(password, salt) {
    const input = salt + ":" + password;
    if (
      window.crypto &&
      window.crypto.subtle &&
      typeof TextEncoder !== "undefined"
    ) {
      try {
        const data = new TextEncoder().encode(input);
        const digest = await window.crypto.subtle.digest("SHA-256", data);
        return Array.from(new Uint8Array(digest))
          .map(function (b) {
            return b.toString(16).padStart(2, "0");
          })
          .join("");
      } catch (err) {
        return sha256Fallback(unescape(encodeURIComponent(input)));
      }
    }
    return sha256Fallback(unescape(encodeURIComponent(input)));
  }

  function generateSalt() {
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(12);
      window.crypto.getRandomValues(bytes);
      return Array.from(bytes)
        .map(function (b) {
          return b.toString(16).padStart(2, "0");
        })
        .join("");
    }
    return (
      Date.now().toString(16) +
      Math.floor(Math.random() * 1e9).toString(16)
    );
  }

  function getStoredUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveStoredUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getCurrentUser() {
    const sources = [sessionStorage, localStorage];
    for (let i = 0; i < sources.length; i++) {
      try {
        const raw = sources[i].getItem(SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email && parsed.fullName) {
            return parsed;
          }
        }
      } catch (err) {
        // Ignore malformed storage entries
      }
    }
    return null;
  }

  function setSession(user, rememberMe) {
    const sessionData = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      rememberMe: Boolean(rememberMe),
      loggedInAt: new Date().toISOString()
    };

    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);

      if (rememberMe) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
        localStorage.setItem(REMEMBERED_EMAIL_KEY, user.email);
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }
    } catch (err) {
      // Storage unavailable
    }
  }

  function logout() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch (err) {
      // Ignore
    }
    window.location.href = "index.html";
  }

  function getCurrentPageName() {
    const path = window.location.pathname || "";
    const segments = path.split("/");
    const last = segments[segments.length - 1];
    return last || "index.html";
  }

  function getSafeRedirectTarget(rawTarget) {
    if (!rawTarget || typeof rawTarget !== "string") {
      return "index.html#events";
    }
    const trimmed = rawTarget.trim();
    if (
      trimmed.startsWith("//") ||
      trimmed.includes("://") ||
      /^(javascript|data|vbscript):/i.test(trimmed)
    ) {
      return "index.html#events";
    }
    const basePart = trimmed.split(/[?#]/)[0];
    if (ALLOWED_REDIRECT_BASES.indexOf(basePart) === -1) {
      return "index.html#events";
    }
    return trimmed;
  }

  // Immediate route guard for protected pages
  const currentPage = getCurrentPageName();
  if (PROTECTED_PAGES.indexOf(currentPage) !== -1 && !getCurrentUser()) {
    const requestedTarget =
      currentPage + (window.location.search || "") + (window.location.hash || "");
    const loginUrl =
      "login.html?auth=required&redirect=" + encodeURIComponent(requestedTarget);
    window.location.replace(loginUrl);
  }

  function normalizePhoneDigits(rawPhone) {
    const cleaned = String(rawPhone || "").replace(/[\s()-]/g, "");
    if (cleaned.startsWith("+91")) {
      return cleaned.slice(3);
    }
    if (cleaned.startsWith("0") && cleaned.length === 11) {
      return cleaned.slice(1);
    }
    return cleaned;
  }

  function isValidEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      String(email || "").trim()
    );
  }

  function isValidName(name) {
    const val = String(name || "").trim();
    return val.length >= 2 && /^[a-zA-Z][a-zA-Z\s.'-]{1,}$/.test(val);
  }

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add("is-visible");
      }
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.remove("is-visible");
      }
    }
  }

  function initPasswordToggles() {
    const toggles = document.querySelectorAll("[data-toggle-password]");
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-toggle-password");
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        btn.textContent = isPassword ? "Hide" : "Show";
        btn.setAttribute(
          "aria-label",
          isPassword ? "Hide password" : "Show password"
        );
      });
    });
  }

  function syncAuthNavigationAndGates() {
    const user = getCurrentUser();

    // Update top navigation & mobile drawer auth links
    const navAuthLink = document.getElementById("navAuthLink");
    const headerPrimaryCta = document.getElementById("headerPrimaryCta");
    const mobileAuthLink = document.getElementById("mobileAuthLink");
    const mobilePrimaryCta = document.getElementById("mobilePrimaryCta");

    if (user) {
      if (navAuthLink) {
        navAuthLink.textContent = "Logout";
        navAuthLink.setAttribute("href", "#logout");
        navAuthLink.classList.remove("is-active");
        navAuthLink.addEventListener("click", function (e) {
          e.preventDefault();
          logout();
        });
      }
      if (headerPrimaryCta) {
        headerPrimaryCta.textContent = "Book Now";
        headerPrimaryCta.setAttribute("href", "booking.html");
      }
      if (mobileAuthLink) {
        mobileAuthLink.textContent = "Logout (" + user.fullName + ")";
        mobileAuthLink.setAttribute("href", "#logout");
        mobileAuthLink.addEventListener("click", function (e) {
          e.preventDefault();
          logout();
        });
      }
      if (mobilePrimaryCta) {
        mobilePrimaryCta.textContent = "Book Now";
        mobilePrimaryCta.setAttribute("href", "booking.html");
      }
    } else {
      if (navAuthLink) {
        navAuthLink.textContent = "Login";
        navAuthLink.setAttribute("href", "login.html");
      }
      if (headerPrimaryCta) {
        headerPrimaryCta.textContent = "Register";
        headerPrimaryCta.setAttribute("href", "register.html");
      }
      if (mobileAuthLink) {
        mobileAuthLink.textContent = "Login";
        mobileAuthLink.setAttribute("href", "login.html");
      }
      if (mobilePrimaryCta) {
        mobilePrimaryCta.textContent = "Register";
        mobilePrimaryCta.setAttribute("href", "register.html");
      }
    }

    // Gate protected sections on index.html (events, pricing, hackathons)
    const authedSections = document.querySelectorAll("[data-auth-only]");
    const guestSections = document.querySelectorAll("[data-guest-only]");

    authedSections.forEach(function (el) {
      el.hidden = !user;
    });
    guestSections.forEach(function (el) {
      el.hidden = Boolean(user);
    });

    const memberGreetingEl = document.getElementById("memberGreeting");
    if (memberGreetingEl && user) {
      memberGreetingEl.textContent = "Signed in as " + user.fullName;
    }

    // Update hero actions for guest vs authenticated user on index.html
    const heroPrimaryBtn = document.getElementById("heroPrimaryBtn");
    const heroSecondaryBtn = document.getElementById("heroSecondaryBtn");
    if (heroPrimaryBtn && heroSecondaryBtn) {
      if (user) {
        heroPrimaryBtn.textContent = "Book Tickets Now";
        heroPrimaryBtn.setAttribute("href", "booking.html");
        heroSecondaryBtn.textContent = "Browse Categories";
        heroSecondaryBtn.setAttribute("href", "#events");
      } else {
        heroPrimaryBtn.textContent = "Create Free Account";
        heroPrimaryBtn.setAttribute("href", "register.html");
        heroSecondaryBtn.textContent = "Sign In to Unlock";
        heroSecondaryBtn.setAttribute("href", "login.html");
      }
    }
  }

  function initRegisterPage() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    const fullNameInput = document.getElementById("regFullName");
    const emailInput = document.getElementById("regEmail");
    const phoneInput = document.getElementById("regPhone");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");
    const formError = document.getElementById("registerSummaryError");
    const formSuccess = document.getElementById("registerSuccessAlert");

    function validateFullName() {
      const val = fullNameInput.value.trim();
      if (!val) {
        setFieldError(fullNameInput, "regFullNameError", "Full name is required.");
        return false;
      }
      if (!isValidName(val)) {
        setFieldError(
          fullNameInput,
          "regFullNameError",
          "Enter a valid full name (at least 2 letters)."
        );
        return false;
      }
      setFieldError(fullNameInput, "regFullNameError", "");
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim().toLowerCase();
      if (!val) {
        setFieldError(emailInput, "regEmailError", "Email address is required.");
        return false;
      }
      if (!isValidEmail(val)) {
        setFieldError(
          emailInput,
          "regEmailError",
          "Enter a valid email address."
        );
        return false;
      }
      const existing = getStoredUsers().some(function (u) {
        return u.email.toLowerCase() === val;
      });
      if (existing) {
        setFieldError(
          emailInput,
          "regEmailError",
          "An account with this email is already registered."
        );
        return false;
      }
      setFieldError(emailInput, "regEmailError", "");
      return true;
    }

    function validatePhone() {
      const raw = phoneInput.value.trim();
      if (!raw) {
        setFieldError(phoneInput, "regPhoneError", "Phone number is required.");
        return false;
      }
      const digits = normalizePhoneDigits(raw);
      if (!/^\d{10}$/.test(digits)) {
        setFieldError(
          phoneInput,
          "regPhoneError",
          "Enter a valid 10-digit phone number."
        );
        return false;
      }
      setFieldError(phoneInput, "regPhoneError", "");
      return true;
    }

    function validatePassword() {
      const val = passwordInput.value;
      if (!val) {
        setFieldError(passwordInput, "regPasswordError", "Password is required.");
        return false;
      }
      if (val.length < 8 || !/[A-Za-z]/.test(val) || !/\d/.test(val)) {
        setFieldError(
          passwordInput,
          "regPasswordError",
          "Use at least 8 characters including letters and numbers."
        );
        return false;
      }
      setFieldError(passwordInput, "regPasswordError", "");
      return true;
    }

    function validateConfirmPassword() {
      const val = confirmInput.value;
      if (!val) {
        setFieldError(
          confirmInput,
          "regConfirmPasswordError",
          "Please confirm your password."
        );
        return false;
      }
      if (val !== passwordInput.value) {
        setFieldError(
          confirmInput,
          "regConfirmPasswordError",
          "Passwords do not match."
        );
        return false;
      }
      setFieldError(confirmInput, "regConfirmPasswordError", "");
      return true;
    }

    fullNameInput.addEventListener("input", function () {
      if (fullNameInput.classList.contains("is-invalid")) validateFullName();
    });
    emailInput.addEventListener("input", function () {
      if (emailInput.classList.contains("is-invalid")) validateEmail();
    });
    phoneInput.addEventListener("input", function () {
      if (phoneInput.classList.contains("is-invalid")) validatePhone();
    });
    passwordInput.addEventListener("input", function () {
      if (passwordInput.classList.contains("is-invalid")) validatePassword();
      if (confirmInput.value) validateConfirmPassword();
    });
    confirmInput.addEventListener("input", function () {
      if (confirmInput.classList.contains("is-invalid")) validateConfirmPassword();
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      const checks = [
        { valid: validateFullName(), el: fullNameInput },
        { valid: validateEmail(), el: emailInput },
        { valid: validatePhone(), el: phoneInput },
        { valid: validatePassword(), el: passwordInput },
        { valid: validateConfirmPassword(), el: confirmInput }
      ];

      const firstInvalid = checks.find(function (c) {
        return !c.valid;
      });
      if (firstInvalid) {
        formError.classList.add("is-visible");
        formSuccess.classList.remove("is-visible");
        firstInvalid.el.focus();
        return;
      }

      formError.classList.remove("is-visible");

      const salt = generateSalt();
      const passwordHash = await hashPassword(passwordInput.value, salt);

      const newUser = {
        id: "USR-" + Date.now().toString(36).toUpperCase(),
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim().toLowerCase(),
        phone: normalizePhoneDigits(phoneInput.value.trim()),
        salt: salt,
        passwordHash: passwordHash,
        createdAt: new Date().toISOString()
      };

      const users = getStoredUsers();
      users.push(newUser);
      saveStoredUsers(users);

      formSuccess.classList.add("is-visible");
      form.reset();

      const params = new URLSearchParams(window.location.search);
      const redirectParam = params.get("redirect");
      const nextUrl =
        "login.html?registered=1" +
        (redirectParam ? "&redirect=" + encodeURIComponent(redirectParam) : "");

      setTimeout(function () {
        window.location.href = nextUrl;
      }, 900);
    });
  }

  function initLoginPage() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const rememberCheckbox = document.getElementById("rememberMe");
    const infoAlert = document.getElementById("loginInfoAlert");
    const errorAlert = document.getElementById("loginErrorAlert");
    const errorText = document.getElementById("loginErrorText");

    const params = new URLSearchParams(window.location.search);
    const redirectTarget = getSafeRedirectTarget(params.get("redirect"));

    if (params.get("registered") === "1" && infoAlert) {
      infoAlert.textContent =
        "Account created successfully! Sign in below to unlock event listings, hackathons, and ticket booking.";
      infoAlert.classList.add("is-visible");
    } else if (params.get("auth") === "required" && infoAlert) {
      infoAlert.textContent =
        "Please sign in with your registered account to access booking and confirmation pages.";
      infoAlert.classList.add("is-visible");
    }

    // Update register link on login page to preserve redirect target
    const registerLink = document.getElementById("goToRegisterLink");
    if (registerLink && params.get("redirect")) {
      registerLink.setAttribute(
        "href",
        "register.html?redirect=" + encodeURIComponent(params.get("redirect"))
      );
    }

    // Pre-fill remembered email if saved
    try {
      const remembered = localStorage.getItem(REMEMBERED_EMAIL_KEY);
      if (remembered) {
        emailInput.value = remembered;
        rememberCheckbox.checked = true;
      }
    } catch (err) {
      // Ignore
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      errorAlert.classList.remove("is-visible");

      const emailVal = emailInput.value.trim().toLowerCase();
      const passwordVal = passwordInput.value;

      let valid = true;
      if (!emailVal || !isValidEmail(emailVal)) {
        setFieldError(emailInput, "loginEmailError", "Enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, "loginEmailError", "");
      }

      if (!passwordVal) {
        setFieldError(passwordInput, "loginPasswordError", "Password is required.");
        valid = false;
      } else {
        setFieldError(passwordInput, "loginPasswordError", "");
      }

      if (!valid) return;

      const users = getStoredUsers();
      const matchedUser = users.find(function (u) {
        return u.email.toLowerCase() === emailVal;
      });

      if (!matchedUser) {
        errorText.textContent =
          "No registered account found for this email. Please register before logging in.";
        errorAlert.classList.add("is-visible");
        return;
      }

      const computedHash = await hashPassword(passwordVal, matchedUser.salt);
      if (computedHash !== matchedUser.passwordHash) {
        errorText.textContent =
          "Incorrect password. Please try again or use Forgot Password.";
        errorAlert.classList.add("is-visible");
        return;
      }

      setSession(matchedUser, rememberCheckbox.checked);
      window.location.href = redirectTarget;
    });

    // Forgot Password Panel Logic
    const forgotBtn = document.getElementById("forgotPasswordBtn");
    const forgotPanel = document.getElementById("forgotPasswordPanel");
    const cancelForgotBtn = document.getElementById("cancelForgotBtn");
    const forgotForm = document.getElementById("forgotPasswordForm");
    const forgotEmail = document.getElementById("forgotEmail");
    const forgotPhone = document.getElementById("forgotPhone");
    const forgotNewPwd = document.getElementById("forgotNewPassword");
    const forgotError = document.getElementById("forgotErrorAlert");
    const forgotSuccess = document.getElementById("forgotSuccessAlert");

    if (forgotBtn && forgotPanel && forgotForm) {
      forgotBtn.addEventListener("click", function () {
        const isHidden = forgotPanel.hidden;
        forgotPanel.hidden = !isHidden;
        if (isHidden && emailInput.value.trim()) {
          forgotEmail.value = emailInput.value.trim();
        }
        forgotError.classList.remove("is-visible");
        forgotSuccess.classList.remove("is-visible");
      });

      if (cancelForgotBtn) {
        cancelForgotBtn.addEventListener("click", function () {
          forgotPanel.hidden = true;
        });
      }

      forgotForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        forgotError.classList.remove("is-visible");
        forgotSuccess.classList.remove("is-visible");

        const fEmail = forgotEmail.value.trim().toLowerCase();
        const fPhone = normalizePhoneDigits(forgotPhone.value.trim());
        const fPwd = forgotNewPwd.value;

        if (!isValidEmail(fEmail) || !/^\d{10}$/.test(fPhone)) {
          forgotError.textContent =
            "Enter the registered email address and 10-digit phone number.";
          forgotError.classList.add("is-visible");
          return;
        }

        if (fPwd.length < 8 || !/[A-Za-z]/.test(fPwd) || !/\d/.test(fPwd)) {
          forgotError.textContent =
            "New password must be at least 8 characters with letters and numbers.";
          forgotError.classList.add("is-visible");
          return;
        }

        const users = getStoredUsers();
        const idx = users.findIndex(function (u) {
          return (
            u.email.toLowerCase() === fEmail &&
            normalizePhoneDigits(u.phone) === fPhone
          );
        });

        if (idx === -1) {
          forgotError.textContent =
            "No registered account matches that email and phone number.";
          forgotError.classList.add("is-visible");
          return;
        }

        const newSalt = generateSalt();
        const newHash = await hashPassword(fPwd, newSalt);
        users[idx].salt = newSalt;
        users[idx].passwordHash = newHash;
        saveStoredUsers(users);

        forgotSuccess.classList.add("is-visible");
        emailInput.value = fEmail;
        forgotForm.reset();
      });
    }
  }

  window.BookMyShowcaseAuth = {
    getCurrentUser: getCurrentUser,
    logout: logout,
    isValidEmail: isValidEmail,
    isValidName: isValidName,
    normalizePhoneDigits: normalizePhoneDigits
  };

  document.addEventListener("DOMContentLoaded", function () {
    syncAuthNavigationAndGates();
    initPasswordToggles();
    initRegisterPage();
    initLoginPage();
  });
})();
