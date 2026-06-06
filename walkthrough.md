# Walkthrough: Pure HTML/CSS/JS Random Name Shuffler & Serializer

I have created a standalone, serverless static web application using only HTML, CSS, and JavaScript. Shuffling runs entirely client-side using the Fisher-Yates shuffle algorithm.

All code files are successfully created in your local scratch directory under:
`/Users/d892770/.gemini/antigravity/scratch/name-shuffler-js/`

---

## File Structure

Below is the directory structure for the static project:
```
name-shuffler-js/
├── index.html       # Single-page interface layout and containers
├── style.css        # Premium dark glassmorphic styling and keyframe animations
├── app.js           # Client-side state, local storage, shuffling, and export logic
└── walkthrough.md   # This documentation file
```

---

## How to Run the App

Since this project has no backend server requirements, you can open and run it instantly:

### Method 1: Open Directly in Browser
You can simply double-click or open the `index.html` file in any modern web browser:
👉 **[`/Users/d892770/.gemini/antigravity/scratch/name-shuffler-js/index.html`](file:///Users/d892770/.gemini/antigravity/scratch/name-shuffler-js/index.html)**

### Method 2: Serve using Local HTTP Server (Python, Node, etc.)
If you prefer running it via a local HTTP port, navigate to the folder in your terminal:
```bash
cd /Users/d892770/.gemini/antigravity/scratch/name-shuffler-js
```
Then start a static server of your choice:

* **Using Python 3:**
  ```bash
  python3 -m http.server 8000
  ```
  Then open: **http://localhost:8000**

* **Using Node.js (`npx`):**
  ```bash
  npx http-server -p 8000
  ```
  Then open: **http://localhost:8000**

---

## Features Implemented
1. **Interactive Glassmorphic UI**: High-fidelity, modern dark design with glow-in-the-dark background elements and transitions.
2. **Local Storage Cache**:
   - Save added names under the `js_names_list_cache` key.
   - Save shuffled serialized names under the `js_shuffled_results_cache` key.
   - Restores state automatically on page load/refresh.
3. **Independent Clear Options**:
   - Click "Clear All" in the left panel to reset input names.
   - Click "Clear Results" in the right panel to clear shuffled lists.
4. **Interactive Shuffle Effect**: Triggers a beautiful spinning gear animation for 1.2s before cascading the numbered results into view.
5. **Copy & CSV Download**: Allows one-click copying to the clipboard or exporting the final serialized table as a `.csv` file.
