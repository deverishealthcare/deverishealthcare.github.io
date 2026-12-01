# Deveris Health Care

This repository contains two static website versions:

- Version A: `https://deverishealthcare.github.io/deverishealthcare/a/`
- Version B: `https://deverishealthcare.github.io/deverishealthcare/b/`

Each version is maintained on its own branch (`feature/deveris-a` and `feature/deveris-b`) and built with React, Vite, and Tailwind CSS 4. The `Deploy static sites to GitHub Pages` workflow combines both builds and publishes them with a small landing page.

Set the repository's Pages source to **GitHub Actions**. The inquiry forms create an email draft; the static sites do not store or send submissions.
