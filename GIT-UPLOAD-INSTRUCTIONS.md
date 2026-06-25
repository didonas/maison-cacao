# 📤 Upload to GitHub - Step by Step

## ✅ Local Git Setup (COMPLETE)

Your code is now ready to push! I've completed:
- ✅ Initialized Git repository
- ✅ Created .gitignore file
- ✅ Added all project files
- ✅ Created initial commit
- ✅ Added comprehensive README

## 🌐 Create GitHub Repository

### Option A: Via GitHub Website (Easiest)

1. **Go to GitHub**: https://github.com/new

2. **Repository Settings**:
   - **Repository name**: `maison-cacao` (or your preferred name)
   - **Description**: "Luxury chocolate e-commerce website with WebGL transitions"
   - **Visibility**: 
     - ✅ Public (if you want to share)
     - or Private (if keeping it private)
   - **DO NOT** initialize with README (we already have one)
   - **DO NOT** add .gitignore (we already have one)
   - **DO NOT** add license (you can add later)

3. **Click**: "Create repository"

4. **Copy the repository URL** that appears (looks like):
   ```
   https://github.com/YOUR_USERNAME/maison-cacao.git
   ```

---

## 🚀 Push Your Code to GitHub

### Step 1: Add Remote Repository

Open PowerShell in your project folder and run:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/maison-cacao.git
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

### Step 2: Rename Branch to Main (if needed)

```powershell
git branch -M main
```

### Step 3: Push to GitHub

```powershell
git push -u origin main
```

**You may be asked to authenticate:**
- Enter your GitHub username
- Enter your password (or Personal Access Token)

---

## 🎯 Quick Commands (Copy & Paste)

```powershell
# Navigate to project folder (if not already there)
cd C:\Users\HP\Desktop\choco

# Add remote (REPLACE YOUR_USERNAME!)
git remote add origin https://github.com/YOUR_USERNAME/maison-cacao.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## 🔐 GitHub Authentication

### If Password Doesn't Work:

GitHub now requires **Personal Access Tokens** instead of passwords.

**Create a Token**:
1. Go to: https://github.com/settings/tokens
2. Click: "Generate new token" → "Generate new token (classic)"
3. Name: `maison-cacao-upload`
4. Select scopes: ✅ `repo` (full control)
5. Click: "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. Use this token instead of password when pushing

---

## 🌐 Enable GitHub Pages (Optional)

After pushing, to make your site live:

1. Go to your repository on GitHub
2. Click: **Settings** tab
3. Scroll to: **Pages** section (left sidebar)
4. Under "Source":
   - Branch: `main`
   - Folder: `/ (root)`
5. Click: **Save**
6. Wait 1-2 minutes
7. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/maison-cacao/
   ```

---

## 📋 Future Updates

When you make changes to your code:

```powershell
# 1. Add changed files
git add .

# 2. Commit with a message
git commit -m "Update: describe what you changed"

# 3. Push to GitHub
git push
```

---

## 🆘 Troubleshooting

### "Permission denied" or "Authentication failed"
→ You need a Personal Access Token (see above)

### "Repository not found"
→ Make sure you created the repository on GitHub first
→ Check the URL is correct

### "fatal: remote origin already exists"
→ Run: `git remote remove origin`
→ Then add it again

### Can't push to main branch
→ Try: `git push -u origin master` (if branch is named master)

---

## ✅ Success Checklist

After pushing, verify:
- [ ] Code appears on GitHub repository
- [ ] README.md shows on repository homepage
- [ ] All files are uploaded (check file count)
- [ ] Repository description is set
- [ ] (Optional) GitHub Pages is live

---

## 🎉 You're Done!

Your luxury chocolate website is now on GitHub! 🍫

**Repository URL**: `https://github.com/YOUR_USERNAME/maison-cacao`

**Live Site** (if Pages enabled): `https://YOUR_USERNAME.github.io/maison-cacao`

---

## 📧 Need Help?

If you encounter any issues:
1. Check the error message carefully
2. Search the error on Google/Stack Overflow
3. Make sure your GitHub account is set up
4. Verify you have internet connection

---

**Happy coding!** 🚀
