# astro-vision
# ✦ Astro Insights

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=for-the-badge&logo=css3&logoColor=white)

> *"The stars may guide you, but your choices create your journey."*

A modern, responsive **Astrology & Cosmic Reading** web application built with **React 19** and **Vite**. Enter your name, date of birth, and birth state to instantly discover your zodiac sign along with personalized insights covering **Lifestyle**, **Money**, **Health**, **Career**, **Love**, your **Lucky Color**, and your **Lucky Number**.

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Supported Zodiac Signs](#-supported-zodiac-signs)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Getting Started (Run Locally)](#-getting-started-run-locally)
- [Available Scripts](#-available-scripts)
- [How to Use the App](#-how-to-use-the-app)
- [Key Engineering Highlights](#-key-engineering-highlights)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🌟 About the Project

**Astro Insights** started as a vanilla **HTML, CSS, and JavaScript** project and was refactored into a clean, modular **React + Vite** single-page application. The goal of the project is to combine an atmospheric cosmic UI with clean frontend engineering—turning simple birth details into an engaging, personalized reading experience.

Everything runs entirely on the client side with zero external backend dependencies, making the app fast, lightweight, and easy to deploy on platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

---

## ✨ Features

- **Automatic Zodiac Detection:** Accurately identifies all 12 Western zodiac signs from the user's date of birth along with each sign's Unicode symbol.
- **Timezone-Safe Date Parsing:** Manually splits `YYYY-MM-DD` strings to avoid UTC timezone offset bugs that can shift birth dates by a day.
- **60 Curated Predictions:** Includes 5 unique prediction variations for every zodiac sign in approachable Hinglish/English covering:
  - 🌙 **Lifestyle**
  - 💰 **Money**
  - ❤️ **Health**
  - 🚀 **Career**
  - 💜 **Love**
- **Lucky Picks:** Reveals a **Lucky Color** and **Lucky Number** with every reading.
- **Searchable Birth Location:** Built-in autocomplete (`<datalist>`) featuring all **28 Indian states**.
- **Smooth Reading Flow:** Features form validation, a brief cosmic loading state (`READING THE STARS...`), automatic smooth scrolling to results, and a one-click reset button.
- **Immersive Cosmic UI:**
  - Multi-layer drifting starfield animation
  - Floating crescent moon
  - Continuously rotating 12-symbol zodiac ring
  - Frosted glassmorphism form & insight cards
  - Smooth hover animations and gradient accents
- **Fully Responsive Design:** Adapts cleanly across desktop, tablet (`<= 700px`), and mobile (`<= 450px`) screens.

---

## ⚙️ How It Works

1. **Input Collection (`AstroForm.jsx`):** Captures the user's First Name, Last Name, Date of Birth, and Birth State using controlled React state.
2. **Validation & Loading (`App.jsx`):** Checks that all required fields are filled and trimmed, disables the submit button, and displays a loading animation for `1.2s`.
3. **Zodiac Calculation (`utils/zodiac.js`):** Calls `getZodiac(dateValue)` to parse the birth date and match it against all 12 zodiac date ranges.
4. **Prediction Matching (`data/predictions.js`):** Filters the 60-entry dataset for the detected sign and selects a random reading variation.
5. **Result Rendering (`ResultSection.jsx`):** Conditionally displays the personalized heading, zodiac badge, 5 insight cards, lucky color, and lucky number, then smoothly scrolls the result section into view.
6. **Reset Flow:** Clicking **Get Another Reading** clears state, resets the form, and scrolls back to the top.

---

## ♈ Supported Zodiac Signs

| Symbol | Sign | Date Range |
| :---: | :--- | :--- |
| ♈ | Aries | Mar 21 – Apr 19 |
| ♉ | Taurus | Apr 20 – May 20 |
| ♊ | Gemini | May 21 – Jun 20 |
| ♋ | Cancer | Jun 21 – Jul 22 |
| ♌ | Leo | Jul 23 – Aug 22 |
| ♍ | Virgo | Aug 23 – Sep 22 |
| ♎ | Libra | Sep 23 – Oct 22 |
| ♏ | Scorpio | Oct 23 – Nov 21 |
| ♐ | Sagittarius | Nov 22 – Dec 21 |
| ♑ | Capricorn | Dec 22 – Jan 19 |
| ♒ | Aquarius | Jan 20 – Feb 18 |
| ♓ | Pisces | Feb 19 – Mar 20 |

---

## 🛠️ Technologies Used

| Category | Technology |
| :--- | :--- |
| **Library** | React 19 (`react`, `react-dom`) |
| **Build Tool** | Vite 8 (`@vitejs/plugin-react`) |
| **Language** | JavaScript (ES6+) |
| **Styling** | CSS3 (Gradients, Keyframe Animations, Glassmorphism, Grid, Media Queries) |
| **Typography** | Google Fonts — `Playfair Display` & `DM Sans` |
| **Linting** | Oxlint |

---

## 📁 Project Structure

```text
astro-insights/
├── index.html                    # Entry HTML & Google Fonts
├── package.json                  # Project dependencies & npm scripts
├── vite.config.js                # Vite configuration
├── .gitignore                    # Ignored files (node_modules, dist, etc.)
└── src/
    ├── main.jsx                  # React root entry point
    ├── App.jsx                   # Main state, submit handler, timer & scroll logic
    ├── index.css                 # Complete styling, animations & responsive rules
    ├── components/
    │   ├── StarsBackground.jsx   # 3-layer animated starfield backdrop
    │   ├── Header.jsx            # Brand logo & live cosmic reading badge
    │   ├── Hero.jsx              # Floating moon, title, rotating zodiac ring & quote
    │   ├── AstroForm.jsx         # Controlled form with Indian state autocomplete
    │   ├── ResultSection.jsx     # Zodiac badge, 5 insight cards, lucky picks & reset
    │   └── Footer.jsx            # Brand footer
    ├── data/
    │   ├── predictions.js        # 60 curated predictions (5 per zodiac sign)
    │   └── states.js             # List of all 28 Indian states
    └── utils/
        └── zodiac.js             # Timezone-safe zodiac sign calculation helper
```

---

## 🚀 Getting Started (Run Locally)

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git

# 2. Navigate into the project directory
cd <your-repo-name>

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Creates an optimized production build inside the `dist/` folder. |
| `npm run preview` | Locally previews the production build before deploying. |
| `npm run lint` | Runs **Oxlint** to check for code issues. |

---

## 🧭 How to Use the App

1. Launch the app in your browser.
2. Scroll down to the **Personal Details** card.
3. Enter your **First Name** and **Last Name**.
4. Select your **Date of Birth** using the calendar picker.
5. Search and select your **Location of Birth** (Indian state).
6. Click **REVEAL MY INSIGHTS →** and wait a moment while the app reads the stars.
7. View your **Zodiac Sign**, **5 personalized life insights**, **Lucky Color**, and **Lucky Number**.
8. Click **✦ GET ANOTHER READING** to reset the form and explore another reading.

---

## 📸 Screenshots

> *Add screenshots of your app here to make your GitHub repository stand out!*

```markdown
![Hero Section](./screenshots/hero.png)
![Personal Details Form](./screenshots/form.png)
![Reading Results](./screenshots/results.png)
```

---

## 💡 Key Engineering Highlights

- **Separation of Concerns:** UI components, static datasets, and date logic live in dedicated folders.
- **Controlled Components:** Every form field is synchronized with React state for predictable validation and instant resets.
- **Safe Timer Cleanup:** Uses `useRef` and `useEffect` cleanup to cancel pending timeouts if the component unmounts mid-reading.
- **Smooth UX:** Uses `forwardRef` + `scrollIntoView({ behavior: "smooth" })` so users automatically land on their reading when ready.
- **Zero UI Library Bloat:** Built with pure CSS animations and responsive Grid layouts for fast load times.

---

## 🔮 Future Enhancements

- [ ] Save and view past readings using `localStorage`
- [ ] Add **Birth Time & Ascendant (Rising Sign)** calculations
- [ ] Daily date-seeded horoscopes (same reading for the whole day per sign)
- [ ] Share reading as an image or copy-to-clipboard card
- [ ] Language toggle (**English / Hinglish / Hindi**)
- [ ] AI-powered personalized astrology insights via an API

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available for learning and personal portfolio use. You can add an [MIT License](https://choosealicense.com/licenses/mit/) if you plan to share it publicly.

---

## 👤 Author

**`<your-name>`**
- GitHub: https://github.com/sumitswami6378-a11y
- LinkedIn: www.linkedin.com/in/sumit-swami-52230841a

---

> *If you liked this project, consider giving it a ⭐ on GitHub!*
