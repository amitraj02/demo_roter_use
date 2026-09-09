# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.
commint : 9 sep 2026
Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

---------------------------------------------------------
Here are the core concepts used to develop this project:
---------------------------------------------------------
1. React Fundamentals
Component-Based Architecture: Splitting the User Interface into separate, modular files (like 

Navbar.jsx
 and 

Profile.jsx
) that are imported and composed together inside 

App.jsx
.
React State (useState Hook): Used in 

App.jsx
 to remember which tab is active and re-render the view when the state changes.
Component Props: Passing data and callback functions (like activeTab and setActiveTab) from the parent component (

App.jsx
) down to the child component (

Navbar.jsx
).
Conditional Rendering: Using a JavaScript switch-case statement inside 

App.jsx
 to decide which component to display dynamically based on the state.
Dynamic Array Rendering (.map()): Loop-rendering navigation elements in 

Navbar.jsx
 and table rows in 

FilesAndPurpose.jsx
 dynamically from an array of objects.
2. Styling and Layout (CSS)
Flexbox: Used in 

index.css
 for alignment, centering, and building horizontal list headers (such as the navigation bar and the profile stats columns).
Reset & Typography styling: Overwriting default browser styling, specifying font hierarchies (sans-serif and monospaced tables), margins, and borders.
Interactive Hover States: Adding hover reactions (:hover) and transitions (transition: color 0.2s) to buttons and links to make them feel interactive.
3. Build & Package Tooling (Vite & NPM)
Vite Dev Server: A fast build tool that bundles JavaScript modules and provides Hot Module Replacement (HMR) (live updating the browser when you save a file).
NPM Package Management: Resolving and installing core dependencies (like react and react-dom) and configuring build scripts in 

package.json
.
Static Asset Compilation: Using npm run build to compile the source React JSX files into browser-compatible HTML/CSS/JS files inside the /dist directory.
4. Git and Version Control
Git Commit Cycles: Staging and committing incremental logic changes locally.
Conflict Resolution: Merging different git histories and resolving manual code collisions in 

index.html
.
Remote Upstream Linking: Attaching remote repository targets and pushing codebranches up to GitHub.