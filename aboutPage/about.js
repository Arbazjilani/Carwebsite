// 1. Target the correct IDs that actually exist in your HTML (s1, s2, s3)
let card1 = document.getElementById("s1");
let card2 = document.getElementById("s2");
let card3 = document.getElementById("s3");
let card4 = document.getElementById("s4"); // Added the 4th card from your HTML

// 2. Target the actual class element used for your stats section
const servicesEl = document.querySelector(".stats");
let started = false;

window.addEventListener("scroll", () => {
  // Prevent code from running if the stats element is missing
  if (!servicesEl) return;

  const scrollValue = window.scrollY;
  const sectionTop = servicesEl.offsetTop;

  // Trigger when the stats section comes into view
  if (scrollValue > sectionTop - 650 && !started) {
    started = true;

    let num1 = 0;
    let num2 = 0;
    let num3 = 0;
    let num4 = 0; // Added tracking for the 4th card

    const counter = setInterval(() => {
      // Increment speeds
      num1 += 3;
      num2 += 1;
      num3 += 45; // Generates faster increments to hit 2100 cleanly
      num4 += 1;

      // Ensure numbers don't overshoot their specific HTML targets
      if (num1 >= 99) num1 = 99; // Target for Cars Listed
      if (num2 >= 26) num2 = 26; // Target for Brands
      if (num3 >= 2100) num3 = 2100; // Target for Happy Customers
      if (num4 >= 18) num4 = 18; // Target for Service Centers

      // Update the DOM elements safely if they exist
      if (card1) card1.innerText = num1 + " +";
      if (card2) card2.innerText = num2 + " +";
      if (card3) card3.innerText = num3 + " +";
      if (card4) card4.innerText = num4 + " +";

      // Stop the interval cleanly when all targets are satisfied
      if (num1 === 99 && num2 === 26 && num3 === 2100 && num4 === 18) {
        clearInterval(counter);
      }
    }, 60);
  }
});
