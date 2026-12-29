# Experiment 10: GitHub Project Submission

## Student API Project

The submission-ready project is available in `student-api/`.
Experiment 9 also contains the same API project in `Experiment-9/student-api/`.

This folder contains Git submission instructions and a final checklist.

## Create and push the repository

Run these commands from `Experiment-10/student-api`:

```bash
git init
git add .
git status
git commit -m "Initial commit: Student REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-api.git
git push -u origin main
```

If `origin` already exists, check it instead:

```bash
git remote -v
```

Use the following for later updates:

```bash
git add .
git commit -m "Describe your changes"
git push
```
