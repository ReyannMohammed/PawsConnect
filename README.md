# PawsConnect

Static website for a pet store project.

## Setup and publish

This folder is ready for deployment. The remaining step is to install Git and publish it to GitHub Pages.

### 1. Install Git (if needed)

If Git is not installed, run this in PowerShell:

```powershell
winget install --id Git.Git -e --source winget
```

### 2. Initialize the local repository

From this folder:

```powershell
git init
git add .
git commit -m "Initial website commit"
```

### 3. Create a GitHub repository

Create a new repository on GitHub named `PawsConnect`.

### 4. Add the remote and push

```powershell
git remote add origin https://github.com/<your-username>/PawsConnect.git
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to Settings > Pages.
3. Set the source branch to `main` and the folder to `/`.
4. Save.

After a few minutes, your site should be available at:

```text
https://<your-username>.github.io/PawsConnect
```

## Alternative: Netlify or Vercel

1. Create an account.
2. Import the repository or drag and drop this folder.
3. Use the generated public URL to share the site.
