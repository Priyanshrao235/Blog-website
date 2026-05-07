// script.js

// Explore button scroll
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("blogs").scrollIntoView({
    behavior: "smooth"
  });
});

// Contact form alert
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  alert("Message Sent Successfully!");

  this.reset();
});

// Read More buttons
const buttons = document.querySelectorAll(".read-btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Full blog page coming soon!");
  });
});