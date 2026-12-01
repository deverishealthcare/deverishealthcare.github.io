# Deveris Health Care

The root Pages URL serves Version A:

- Version A: `https://deverishealthcare.github.io/`
- Version B: `https://deverishealthcare.github.io/b/` (linked from Version A)

Each version is maintained on its own branch (`feature/deveris-a` and `feature/deveris-b`) and built with React, Vite, and Tailwind CSS 4. The `Deploy static sites to GitHub Pages` workflow publishes Version A at the root and Version B under `/b/`.

Set the repository's Pages source to **GitHub Actions**. The inquiry forms create an email draft; the static sites do not store or send submissions.
