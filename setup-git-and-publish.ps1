# Setup Git and prepare the repo for GitHub Pages

# Install Git if needed using winget
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git is not installed. Installing Git via winget..."
    winget install --id Git.Git -e --source winget
}

# Initialize the repository if it doesn't already exist
if (-not (Test-Path .git)) {
    git init
}

git add .
git commit -m "Initial website commit" -q

Write-Host "Repository is initialized locally."
Write-Host "Next step: create a GitHub repository named PawsConnect, then run:"
Write-Host "git remote add origin https://github.com/<your-username>/PawsConnect.git"
Write-Host "git branch -M main"
Write-Host "git push -u origin main"
