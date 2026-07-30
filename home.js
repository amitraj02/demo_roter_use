function renderHome() {
    const tableDiv = document.getElementById("tableOfTwo");
    if (tableDiv) {
        let tableHtml = "<ul>";
        for (let i = 1; i <= 10; i++) {
            tableHtml += `<li>${2 * i}</li>`;
        }
        tableHtml += "</ul>";
        tableDiv.innerHTML = "print a table of 2 here:<br>" + tableHtml;
    }
}
