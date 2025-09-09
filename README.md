# Virtual Keyboard Visualizer

A fun project that simulates a **virtual keyboard** in the browser.  
When you press a key, the corresponding key on the on-screen keyboard is highlighted with an animation, and the typed character is displayed above.

---

## 🚀 Features
- Virtual keyboard layout built with HTML & CSS
- Highlights pressed key with animation
- Displays typed text in real-time
- Handles Backspace for text deletion
- Color-coded keys for different fingers

---

## 📂 Project Structure
```plaintext
├── index.html        # HTML keyboard layout
├── css/
│   └── style.css     # styles and animations
└── js/
    └── script.js     # logic: key events, highlight, text update
```
---

## 🎮 How to Use
- Open the `index.html` file in your browser.  
- Start typing on your keyboard.  
- The virtual keys will animate and the typed text will appear above.  
- Press **Backspace** to remove characters.  

---

## 📸 Preview

![Keyboard Screenshot](asset/keyboard.png)

---

## 🛠️ Implementation Notes
- Event listener used: `keyup`
- Each key is matched with its `id` using `event.key`
- `.hit` CSS class triggers the animation when a key is pressed

---

## 🤝 Contributing
Feel free to fork this repo and add extra features such as:
- Support for Shift/Alt/Control keys
- Typing games
- Dark/Light themes