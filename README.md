# CW-06 React Fundamentals

React project based on the CW-06 Learning Hub, rubric and lecture slides. Review the code and reflections before submitting and follow the course rules on assistance.

## Local setup
Install Node.js and Git. In this folder run `npm install`, then `npm start`. Open http://localhost:3000. The pinned React 16 and React Bootstrap 0.32 versions preserve the course MenuItem API.

## Deployment
Create an empty public GitHub repository named CW6. In this folder run:

```
git init
git add .
git commit -m "Complete CW-06 React fundamentals"
git branch -M main
git remote add origin https://github.com/ahayes9238/CW6.git
git push -u origin main
npm run deploy
```

In repository Settings > Pages, select Deploy from a branch, gh-pages, /(root), Save. Verify https://ahayes9238.github.io/CW6/ in Chrome. This URL is proposed, not verified. Adjust the username/repo if needed. Submit the actual working URL, source package and five reflections in iCollege. No optional missions included.

## Verification
Run `npm test` and `npm run build`. The environment used to prepare this package could not access npm, so full dependency installation, browser tests and production build remain unverified.

## XAMPP preview (Windows)
After running `npm install` and `npm run build`, copy the contents of the generated `build` folder into `C:\xampp\htdocs\CW6`. Start Apache from the XAMPP Control Panel and open http://localhost/CW6/ in Chrome. MySQL is not needed. The relative homepage setting supports hosting in this subfolder. Do not copy the raw JSX source alone to htdocs; Apache does not compile it. For live editing, use `npm start` instead.
