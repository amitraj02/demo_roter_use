const routes = { // Define an object mapping hash paths to HTML files
    404: "404.html", // Fallback route for unknown paths
    "": "home.html", // Default route when no hash is provided
    "#": "home.html", // Default route for an empty hash
    "#home": "home.html", // Route for the home page
    "#profile": "profile.html", // Route for the profile page
    "#products": "products.html", // Route for the products page
    "#niftychartAnalysis": "niftychartAnalysis.html", // Route for the Nifty chart analysis page
};

const handleLocation = async () => { // Function to handle route changes
    let path = window.location.hash; // Get the current hash from the URL
    if (path.length === 0) { // If there is no hash
        path = "#home"; // Default to the home route
    }
    const route = routes[path] || routes[404]; // Find the HTML file for the path, or use 404

    try {
        const response = await fetch(route); // Fetch the content of the target HTML file
        if (!response.ok) throw new Error("File not found"); // Throw an error if the file is not found
        const html = await response.text(); // Get the HTML content as text
        const mainPage = document.getElementById("main-page");
        mainPage.innerHTML = html; // Inject the HTML into the main page container

        mainPage.querySelectorAll("script").forEach((oldScript) => {
            const newScript = document.createElement("script");
            Array.from(oldScript.attributes).forEach((attr) => {
                newScript.setAttribute(attr.name, attr.value);
            });
            newScript.textContent = oldScript.textContent;
            oldScript.parentNode.replaceChild(newScript, oldScript);
        });

        // Execute view-specific logic
        if (path === "#home" || path === "" || path === "#") { // If the current path is the home page
            if (typeof renderHome === "function") { // Check if the renderHome function exists
                renderHome(); // Execute the renderHome function
            }
        }
    } catch (e) {
        document.getElementById("main-page").innerHTML = "<h1>Error loading page</h1><p>Ensure you are running on a local server.</p>"; // Display an error message if fetching fails
    }
};

window.addEventListener("hashchange", handleLocation); // Listen for hash changes in the URL to trigger the router

handleLocation(); // Call the routing function initially to load the current page




// if (path === "/") {
//     document.getElementById("main-page").innerHTML = "<h1>Home</h1>";
// }
// else if (path === "/profile") {
//     document.getElementById("main-page").innerHTML = "<h1>Profile</h1>";
// }
// else if (path === "/products") {
//     document.getElementById("main-page").innerHTML = "<h1>Products</h1>";
// }
// else {
//     document.getElementById("main-page").innerHTML = "<h1>404 Not Found</h1>";
// }
