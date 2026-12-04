# BookMyShowcase – Online Event Ticket Booking System

BookMyShowcase is a responsive, client-side online event ticket booking web application built with HTML5, CSS3, and vanilla JavaScript. Users can browse five curated entertainment categories, calculate total ticket costs dynamically in real time, validate booking inputs, and receive an instant confirmation pass with a unique generated Booking ID powered by `localStorage`.

## Features

- **Light Mode, Dark Mode & 50 Color Themes (`js/theme.js`)**:
  - Instant Sun (Light Mode) and Moon (Dark Mode) mode toggle in the navigation bar with smooth transitions and zero-flash loading.
  - **Theme Settings Customization Panel** accessible from the navbar, mobile menu, and footer featuring **25 curated Light Mode themes** (Lavender Dream, Rose Blossom, Ocean Breeze, Peach Paradise, Mint Fresh, Sunset Glow, Royal Purple, Candy Pop, Turquoise Paradise, Golden Hour, Cherry Blossom, Emerald Garden, Blueberry Bliss, Coral Reef, Rainbow Pastel, Strawberry Milk, Lemon Fresh, Tropical Paradise, Ocean Pearl, Ruby Elegance, Orchid Beauty, Sky Paradise, Mango Magic, Floral Garden, Silver Elegance) and **25 curated Dark Mode themes** (led by Midnight Royal).
  - Theme selection and mode persist in `localStorage` across refreshes, page navigation, login, and logout.
- **User Registration & Login (`register.html`, `login.html`, `js/auth.js`)**:
  - Registration with Full Name, Email Address, Phone Number, Password, and Confirm Password validation.
  - Login with Email Address, Password, **Remember Me** (persists session across browser restarts vs. single-tab session), and **Forgot Password** verification & reset.
  - Salted SHA-256 password hashing in `localStorage`.
  - **Protected Route Guard**: Unauthenticated visitors are blocked from accessing `booking.html`, `confirmation.html`, complete event listings, hackathon listings, registration forms, and ticket/payment amounts directly via URL.
- **Home Page (`index.html`)**:
  - Responsive navigation bar (`Home`, `Events`, `Book Tickets`, `Contact`, `Login`/`Logout`) with mobile drawer support.
  - Hero showcase introducing the platform (`Discover Events. Book Your Experience!`).
  - Unified authenticated Events Catalog (`#events`) featuring **20 event categories** with interactive search, category filtering, and price/name sorting:
    - Music Concert (₹500), Movie (₹200), Comedy Show (₹300), Sports Event (₹400), Theatre Show (₹350), Cultural Festival (₹250), Technical Symposium (₹300), Workshop (₹450), Dance Competition (₹250), Photography Exhibition (₹150), Art Exhibition (₹150), Gaming Competition (₹300), **Hackathon** (₹250), Startup Innovation Event (₹600), Coding Competition (₹200), Tech Fest (₹350), Business Conference (₹750), Robotics Competition (₹400), Science Exhibition (₹180), and Design Competition (₹250).
  - Hackathon cards inside `#events` include coding/tech imagery, theme, registration deadline, event date, venue, individual/team participation, and maximum team size.
  - Interactive Contact inquiry form with validation.
- **Ticket Booking Page (`booking.html`)**:
  - Protected form pre-filled with authenticated member details (Customer Name, Email Address, Phone Number), Event Type dropdown across all 20 categories, contextual Hackathon participation fields, Number of Tickets with `-`/`+` stepper controls, and Event Date.
  - **Dynamic Price Calculation**: Automatically calculates `Total Amount = Ticket Price × Number of Tickets` as soon as the event type or ticket count changes.
  - **Client-Side Validation**: Validates required fields, email format, 10-digit phone numbers, ticket quantity (`>= 1`), and non-past event dates before allowing submission.
- **Booking Confirmation Page (`confirmation.html`)**:
  - Protected confirmation pass displaying `"Your Tickets Have Been Successfully Booked!"`.
  - Generates and displays a unique Booking ID (e.g., `BMS-2026-XXXX1234`) with one-click copy and printable ticket pass support.
  - Reads and displays Customer Name, Selected Event, Number of Tickets, Event Date, Unit Price, and Total Booking Amount from `localStorage`.

## Technologies Used

- **HTML5**: Semantic multi-page markup (`index.html`, `booking.html`, `confirmation.html`, `login.html`, `register.html`).
- **CSS3**: Custom responsive grid/flexbox layouts, purple and dark blue color system, domain-accented vector artwork, CSS custom properties, and accessible focus/error states (`css/style.css`).
- **JavaScript (ES6+)**: Theme engine & 50-theme settings panel, authentication & route protection, salted SHA-256 password hashing, dynamic price calculation, search/filter/sort catalog controls, form validation, unique Booking ID generation, and `localStorage` / `sessionStorage` persistence (`js/theme.js`, `js/auth.js`, `js/script.js`, `js/booking.js`).

## Project Folder Structure

```text
BookMyShowcase/
│
├── index.html
├── booking.html
├── confirmation.html
├── login.html
├── register.html
├── css/
│   └── style.css
├── js/
│   ├── theme.js
│   ├── auth.js
│   ├── script.js
│   └── booking.js
├── images/
│   ├── art-gallery.jpg
│   ├── business-conference.jpg
│   ├── comedy-show.jpg
│   ├── cultural-festival.jpg
│   ├── gaming-esports.jpg
│   ├── hackathon.jpg
│   ├── hero-showcase.jpg
│   ├── movie.jpg
│   ├── music-concert.jpg
│   ├── sports-event.jpg
│   ├── tech-symposium.jpg
│   └── theatre-show.jpg
└── README.md
```

## How to Run the Project Locally

1. Download or clone the repository onto your machine.
2. Open the `BookMyShowcase` folder.
3. Run the project using any of the following methods:
   - **Option A (Direct Browser)**: Double-click `index.html` to open it in your web browser.
   - **Option B (VS Code Live Server)**: Open the folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.
   - **Option C (Local Static Server)**:
     ```bash
     npx serve .
     ```
     Then open the printed `http://localhost` URL in your browser.

## Upload to GitHub

Run these Git commands inside the `BookMyShowcase` project root to initialize a repository and push it to GitHub:

```bash
git init
git add .
git commit -m "Initial commit - BookMyShowcase"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
