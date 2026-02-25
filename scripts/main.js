function toggleMembership(id) {
    const element = document.getElementById(id);
    element.style.display =
        element.style.display === "block" ? "none" : "block";
}

document.getElementById("joinForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("Please fill in all fields.");
        return;
    }

    alert("Form submitted successfully!");
});