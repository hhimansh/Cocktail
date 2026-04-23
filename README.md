# 🍸 Cocktail Explorer

A beautiful React web app for exploring cocktails — powered by TheCocktailDB. No login required.

---

## 📁 Folder Structure

```
cocktail-explorer/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── api.js
    ├── index.css
    └── components/
        ├── HomeScreen.jsx
        ├── HomeScreen.module.css
        ├── CocktailCard.jsx
        ├── CocktailCard.module.css
        ├── DetailScreen.jsx
        └── DetailScreen.module.css
```

---

## 🚀 Run Locally (Step by Step)

### Prerequisites
- Install **Node.js** from https://nodejs.org (LTS version)
- Install **VS Code** from https://code.visualstudio.com

### Steps

1. Open the project folder in VS Code
2. Open the terminal in VS Code: `` Ctrl + ` ``
3. Run:

```bash
npm install
npm run dev
```

4. Open your browser at: **http://localhost:5173**

---

## 📤 Push to GitHub (Step by Step)

### First time setup

1. Create a new repo on https://github.com (click **New repository**)
2. Don't add README or .gitignore — keep it empty
3. Copy the repo URL (looks like `https://github.com/yourname/cocktail-explorer.git`)

### In your VS Code terminal:

```bash
# 1. Initialize git (only needed once)
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "Initial commit - Cocktail Explorer"

# 4. Connect to your GitHub repo
git remote add origin https://github.com/YOURNAME/YOURREPO.git

# 5. Push
git push -u origin main
```

That's it — your code is now on GitHub!

### For future updates:
```bash
git add .
git commit -m "your message"
git push
```
