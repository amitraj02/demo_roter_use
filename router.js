const routes = {
    404: "404.html",
    "": "home.html",
    "#": "home.html",
    "#home": "home.html",
    "#profile": "profile.html",
    "#products": "products.html",
};

const handleLocation = async () => {
    let path = window.location.hash;
    if (path.length === 0) {
        path = "#home";
    }
    const route = routes[path] || routes[404];

    try {
        const response = await fetch(route);
        if (!response.ok) throw new Error("File not found");
        const html = await response.text();
        document.getElementById("main-page").innerHTML = html;

        // Execute view-specific logic
        if (path === "#home" || path === "" || path === "#") {
            if (typeof renderHome === "function") {
                renderHome();
            }
        }
    } catch (e) {
        document.getElementById("main-page").innerHTML = "<h1>Error loading page</h1><p>Ensure you are running on a local server.</p>";
    }
};

window.addEventListener("hashchange", handleLocation);

handleLocation();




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
