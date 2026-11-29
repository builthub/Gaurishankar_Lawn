# Gaurishankar Celebrations — Official Website

Static wedding lawn & banquet hall website for **Gaurishankar Celebrations**, Mangli, Tumsar, Maharashtra 441912.

## Folder Structure

```text
gaurishankar-celebration/
├── index.html
├── styles.css
├── script.js
├── .nojekyll
├── README.md
└── assets/
    └── images/
        ├── logo-crest.png
        └── gallery/
            ├── lawn-01.jpeg
            ├── ...
            └── lawn-20.jpeg
```

All image, CSS, and JS paths are strictly relative and lowercase so photos load properly on both `username.github.io` and project subpath URLs like `username.github.io/gaurishankar-celebration/`.

## Host on GitHub Pages

1. Create a new repository on GitHub (e.g. `gaurishankar-celebration`).
2. Upload the **contents** of this folder (`index.html`, `styles.css`, `script.js`, `.nojekyll`, and the `assets/` folder — preserving the `assets/images/gallery/` folder structure).
   - **Using Git CLI:**
     ```bash
     git init
     git add .
     git commit -m "Initial Gaurishankar Celebrations website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/gaurishankar-celebration.git
     git push -u origin main
     ```
   - **Using GitHub Web Upload:** Open your repository -> **Add file** -> **Upload files** -> drag all files and the `assets` folder directly into the upload area -> **Commit changes**.
3. Go to **Settings -> Pages** -> under **Build and deployment**, select **Deploy from a branch** -> Branch `main` (`/ (root)`) -> **Save**.
4. Wait 1–2 minutes and open `https://<your-username>.github.io/gaurishankar-celebration/`.
