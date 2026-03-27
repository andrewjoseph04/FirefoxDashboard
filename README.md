# Andrew's Productivity Dashboard

A minimalist personal browser start page designed to reinforce productive habits.

This dashboard replaces the default browser homepage with a clean interface that highlights key daily activities such as reading, typing practice, and learning.

The goal is to reduce distractions and encourage intentional use of the internet.

---

## Features

### Mechanical-Style Analog Clock

* Smooth sweeping second hand (similar to an automatic watch)
* Custom rendered dial markers
* Lightweight JavaScript implementation

### Kindle Reading Streak Widget

Displays your current Kindle reading streak directly on the dashboard.

The value is automatically refreshed using a small Firefox extension that reads the streak from:

https://www.amazon.com/kindle/reading/insights

### Productivity Shortcuts

Quick access to frequently used tools:

* Typing Practice
* Quantexa Learning Resources
* Kindle Reading Stats
* GitHub

These links are intentionally limited to avoid distractions.

### Modern Minimal UI

* Dark gradient background
* Glass-style cards
* Smooth hover animations
* Clean grid layout

---

## Project Structure

```
dashboard-project
│
├── dashboard.html
├── styles.css
│
└── extension
    ├── manifest.json
    ├── background.js
    ├── kindle.js
    └── dashboard.js
```

---

## How It Works

1. The dashboard loads as your browser homepage.
2. A small Firefox extension runs in the background.
3. The extension opens Kindle Insights once per day.
4. It extracts the **"Days in a row"** reading streak.
5. The value is stored locally and displayed on the dashboard.

This allows the dashboard to show the current reading streak automatically.

---

## Installation

### 1. Clone the Repository

```
git clone https://github.com/yourusername/dashboard-project.git
```

### 2. Set Homepage

In your browser settings, set the homepage to:

```
dashboard.html
```

or the hosted location of the file.

### 3. Install the Firefox Extension

Open:

```
about:debugging
```

Then:

1. Click **This Firefox**
2. Click **Load Temporary Add-on**
3. Select the `manifest.json` file inside the extension folder

---

## Customization

You can easily modify the dashboard by editing:

```
dashboard.html
styles.css
```

Examples:

* Add more shortcut cards
* Change the color theme
* Add new widgets
* Modify the clock style

---

## Motivation

Modern browsers often encourage passive consumption.

This dashboard takes the opposite approach — it surfaces tools that support learning, focus, and skill development.

Every time the browser opens, the interface nudges toward:

* Reading
* Practicing typing
* Learning new technical concepts

---

## Future Improvements

Possible upgrades:

* Reading goal tracker
* Keyboard navigation shortcuts
* Typing speed widget
* Weather card
* Daily habit indicators

---

## License

Personal project — free to modify and adapt.

---
