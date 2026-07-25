# ✨ Daily Habit Tracker

A beautifully designed, minimalist web app to help you stay on top of your daily habits. Track, complete, and manage your daily tasks with an elegant, feminine design aesthetic.

---

## 🎯 Features

- ✅ **Add New Habits** — Quickly add tasks to your daily plan with a simple, intuitive interface
- 🗑️ **Delete Habits** — Remove tasks you no longer need with one click
- ☑️ **Custom CSS Checkboxes** — Elegant, interactive checkboxes with smooth animations and a blush pink accent color
- 💾 **Local Storage Persistence** — Your habits are automatically saved to your browser's local storage, so your data persists even after you close the app
- 📱 **Fully Responsive** — Beautiful experience on desktop, tablet, and mobile devices
- 🎨 **Minimal & Editorial Design** — Bold typography, soft color palette, and clean spacing for a premium feel
- ♿ **Accessibility Ready** — Semantic HTML and ARIA labels for inclusive browsing

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup for structure and accessibility
- **CSS3** — Flexbox, transitions, and pseudo-elements for elegant styling
- **Vanilla JavaScript (ES6+)** — No frameworks or dependencies; pure, modern JavaScript for all functionality

---

## 🚀 Getting Started

### Installation

No installation required! This app runs entirely in your browser.

### How to Use

1. **Download or clone** the project files to your computer
2. **Open `index.html`** in your web browser (just double-click the file)
3. **Start adding habits:**
   - Type a habit name in the input field
   - Click **"Add task"** or press **Enter**
   - Check off completed habits
   - Delete tasks you no longer need

Your habits are automatically saved, so they'll still be there when you come back!

### File Structure

```
Daily Habit Tracker/
├── index.html       # Main HTML structure
├── style.css        # Beautiful styling & responsive design
├── script.js        # Vanilla JavaScript logic
└── README.md        # This file
```

---

## 💡 How It Works

### State Management
Habits are stored in a simple array of objects:
```javascript
{
  id: timestamp,
  text: "Your habit name",
  completed: false
}
```

### Local Storage
- **Automatic Save** — Every time you add, complete, or delete a habit, it's saved to your browser
- **Persistent Data** — Close the app and come back later; your habits will still be there
- **Clear Data** — Open your browser's Developer Tools (F12) → Application → Local Storage to manually clear if needed

### Dynamic Rendering
The app uses JavaScript to dynamically create list items from your state array. No page refreshes needed—everything updates instantly.

---

## 🎨 Design Highlights

- **Color Palette**: Creamy off-white background (#faf9f6) with deep charcoal text (#2c2c2c) and sophisticated blush pink accents (#e0b0b0)
- **Typography**: Bold, editorial magazine-style heading paired with clean, modern sans-serif body text
- **Interactions**: Smooth transitions, hover effects, and a satisfying completed state with strikethrough text
- **Layout**: Perfectly centered, generous padding, and responsive flexbox for all screen sizes

---

## 📝 Example Tasks

Get inspired with some starter habits:

- 🧘 Morning Yoga
- ⏳ Wait 30 mins before breakfast
- 🥛 Drink Kefir
- 💧 Drink 8 glasses of water
- 📚 Read for 20 minutes
- ✍️ Journal your thoughts
- 🚴 Take a walk

---

## 🔧 Customization

### Change Colors
Edit the color values in `style.css`:
- Background: `#faf9f6`
- Text: `#2c2c2c`
- Accent: `#e0b0b0`

### Modify Typography
Update font sizes, weights, and font families in the `h1`, `body`, and other selectors in `style.css`.

### Add New Features
The `script.js` file uses clean, modular functions that are easy to extend:
- `addHabit()` — Add a new task
- `deleteHabit()` — Remove a task
- `toggleHabitCompletion()` — Mark as done
- `render()` — Refresh the display

---

## 💬 Notes

- This app works best in modern browsers (Chrome, Firefox, Safari, Edge)
- Data is stored locally in your browser; it's not synced across devices
- No internet connection required after loading the page
- Perfect for personal productivity, wellness tracking, or building new routines

---

## 📄 License

Feel free to use, modify, and share this project however you like!

---

**Enjoy tracking your habits! 🌟**
