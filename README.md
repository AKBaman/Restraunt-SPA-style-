# Élan Bistro 🍽️  
**A modern, app-like restaurant web experience with menu browsing, reservations, and live events.**  

---

## 🌟 Overview  
Élan Bistro is a **progressive web-style application** designed for restaurants, cafés, and bistros. It delivers a seamless, mobile-first dining experience that combines:  

- 📖 **Interactive Menu** with search, categories, and favorites.  
- 🗓️ **Reservations System** with local storage booking history.  
- 🎶 **Events Showcase** for live music nights, chef’s specials, and seasonal occasions.  
- 📱 **App-like UI/UX** featuring sticky navigation, blurred backgrounds, and responsive layouts.  
- 🌗 **Light/Dark Mode Support** via system theme detection.  

This project demonstrates **modern front-end practices** using **vanilla JavaScript, HTML5, and CSS3** with emphasis on usability, accessibility, and industry-level design patterns.

---

## ✨ Features  

### 🍴 Menu
- Category-based filtering (`Starters`, `Mains`, `Desserts`, `Drinks`).  
- Instant search for dishes or ingredients.  
- "Add to Favorites" functionality with visual toggling.  
- Responsive card layout with images, price tags, and chef badges.  

### 🗓️ Reservations
- Reservation form with:
  - Name, phone, party size, date, time, occasion, and special notes.  
  - Pre-populated timeslots for lunch/dinner.  
  - Auto-set **minimum date** (today onwards).  
- Bookings stored in **localStorage** with ability to view saved reservations.  
- Instant confirmation with success feedback.  

### 🎶 Events
- Upcoming event list with **date formatting**, event description, and highlights.  
- Modern card-style design with accent date boxes.  

### 🎨 Design & UX
- **Glassmorphism-inspired UI** with blurred backgrounds, soft shadows, and rounded corners.  
- Adaptive **dark/light themes** using `prefers-color-scheme`.  
- Sticky top navigation with branding and **real-time open/closed indicator**.  
- Mobile-first **bottom tabbar navigation** for app-like feel.  

---

## 🛠️ Tech Stack  

- **Frontend**:  
  - HTML5, CSS3 (modern layout: CSS Grid, Flexbox).  
  - Vanilla JavaScript (ES6+).  
  - No external frameworks → lightweight and fast.  

- **Storage**:  
  - Browser `localStorage` for reservations persistence.  

- **UI Enhancements**:  
  - Responsive design (desktop + mobile).  
  - System-based theme switching.  
  - CSS variables for theming and maintainability.  

---

## 🚀 Getting Started  

### Prerequisites  
- Modern web browser (Chrome, Firefox, Safari, Edge).  
- (Optional) Local server for better dev experience (`Live Server` in VS Code or `http-server`).

## Live on 
- **LiveLink :** [Elan Bestro](https://akbaman.github.io/Restraunt-SPA-style-/)

### Installation  
```bash
# Clone this repository
git clone https://github.com/your-username/elan-bistro.git

# Navigate into project
cd elan-bistro

# Open index.html in browser (or serve locally)
