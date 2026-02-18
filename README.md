# USD COMM Course → Résumé Translator

A free tool for University of San Diego Communication students that translates academic coursework into professional, resume-ready skill bullets tailored to six career fields.
Made with the help of our course catalog by Nik Usher and coded with Claude.ai
**Live demo:** *(add your GitHub Pages URL here after deploying)*

## What It Does

Students select the COMM courses they've taken, pick a target career field, and instantly get polished resume bullet points they can copy directly into their resume. No login, no API key, no cost — it works entirely in the browser.

### Career Fields Supported
- 💬 Communications
- 📢 Public Relations
- 📊 Marketing
- 🎪 Events Planning
- 🤝 Nonprofit
- 📰 Journalism

### Courses Included
All 45+ courses from the USD Department of Communication catalog, from COMM 100 through COMM 498.

---

## How to Deploy to GitHub Pages

You don't need to be a developer to do this. Here are the steps:

### First Time Setup (do this once)

1. **Install Node.js** if you don't have it: go to [nodejs.org](https://nodejs.org/) and download the LTS version. Install it like any other app.

2. **Download this folder** to your computer (or clone the repo if you know how).

3. **Open Terminal** (Mac) or **Command Prompt** (Windows):
   - Mac: search "Terminal" in Spotlight
   - Windows: search "cmd" in the Start menu

4. **Navigate to the project folder.** For example, if you put it on your Desktop:
   ```
   cd ~/Desktop/usd-comm-resume-translator
   ```

5. **Install dependencies** (this downloads the tools the project needs):
   ```
   npm install
   ```

6. **Test it locally** to make sure it works:
   ```
   npm run dev
   ```
   This will show a URL like `http://localhost:5173` — open that in your browser and you should see the app. Press `Ctrl+C` to stop it when you're done checking.

### Deploy to GitHub Pages

1. **Create a new repository** on GitHub:
   - Go to [github.com/new](https://github.com/new)
   - Name it `usd-comm-resume-translator`
   - Make it **Public**
   - Don't add a README (we already have one)
   - Click **Create repository**

2. **Important:** If you name your repo something different, open `vite.config.js` and change the `base` line to match:
   ```js
   base: '/your-repo-name-here/',
   ```

3. **Push the code to GitHub.** In your Terminal, from inside the project folder:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/usd-comm-resume-translator.git
   git push -u origin main
   ```
   (Replace `YOUR-USERNAME` with your actual GitHub username.)

4. **Build and deploy:**
   ```
   npm run build
   ```
   This creates a `dist` folder with the finished site. Now deploy it:
   ```
   npx gh-pages -d dist
   ```
   If it asks you to install `gh-pages`, say yes.

5. **Enable GitHub Pages:**
   - Go to your repo on GitHub → **Settings** → **Pages**
   - Under "Source," select **Deploy from a branch**
   - Under "Branch," select **gh-pages** and **/ (root)**
   - Click **Save**

6. **Wait 1-2 minutes**, then visit:
   ```
   https://YOUR-USERNAME.github.io/usd-comm-resume-translator/
   ```

That's it! Share that URL with your students.

### To Update Later

If you make changes to the code, just run:
```
npm run build
npx gh-pages -d dist
```
And the live site will update in a minute or two.

---

## Project Structure

```
usd-comm-resume-translator/
├── index.html          ← the web page shell
├── package.json        ← project config and dependencies
├── vite.config.js      ← build settings (change "base" if you rename the repo)
├── .gitignore          ← tells git to skip node_modules and build files
├── README.md           ← this file
└── src/
    ├── main.jsx        ← React startup code (don't need to touch this)
    └── App.jsx         ← THE APP — all courses, skills, and UI live here
```

**If you want to edit courses or add skills**, everything is in `src/App.jsx`. The `SKILL_MAP` object near the top contains every course and its bullet points. The structure is:

```js
"COMM 358": {
  all: ["Bullets that apply to ALL career fields"],
  comms: ["Bullet specific to Communications jobs"],
  pr: ["Bullet specific to PR jobs"],
  marketing: ["..."],
  events: ["..."],
  nonprofit: ["..."],
  journalism: ["..."],
},
```

---

## Credits

Built for the University of San Diego Department of Communication.

Course descriptions from [USD Communication Courses](https://www.sandiego.edu/cas/communication-studies/curriculum/courses.php).
