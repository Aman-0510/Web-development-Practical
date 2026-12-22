const toggleButton = document.getElementById("toggle-details");
const studentDetails = document.getElementById("student-details");

toggleButton.addEventListener("click", function() {
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
    studentDetails.hidden = isExpanded;
    toggleButton.setAttribute("aria-expanded", String(!isExpanded));
    toggleButton.textContent = isExpanded ? "Show Details" : "Hide Details";
});
