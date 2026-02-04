// MOF Global Nigeria Limited - MVP Website JS
// Currently minimal for future use

console.log("MOF Global Website Loaded");

// Optional: Example interactive feature
document.addEventListener("DOMContentLoaded", () => {
    const btns = document.querySelectorAll(".btn");
    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Thank you for your interest! Please check the Contact page to send us a message.");
        });
    });
});
-