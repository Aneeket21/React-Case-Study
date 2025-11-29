<!-- this is the read me file -->
<!-- Folder structure -->
node_modules
src
   components
   contexts
   pages
   styles
   tests
   app.jsx
   main.jsx
.gitignore
package.json
package-lock.json

<!-- steps to run this file  -->
1. git clone https://github.com/Aneeket21/React-Case-Study.git
2. go to root directory and npm install
3. npm run dev
4. to run the test cases (login functionality)
command - npm test

edge cases, error boundaries

<!-- Adding Edge Case Tests -->
Edge cases are situations that might not occur often but could cause problems. For your Login form, example edge cases could include:

Very long input strings
Entering special characters
Submitting with only one field filled
Unusual whitespace input (spaces/tabs only)
Simulating rapid multiple submissions


<!-- Implementing Error Boundaries -->
React Error Boundaries catch JavaScript errors in the render phase of their child components and show a fallback UI instead of breaking the whole app.
Error boundaries do not catch errors in event handlers (use try/catch there), nor async code.


