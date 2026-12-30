/* ===================================================
   js/script.js - Single External Script
   Uses jQuery for menu toggle, fade-in, project filter
   Uses plain JavaScript for theme, print, validation
   =================================================== */

// Run after the HTML page finishes loading
$(document).ready(function () {

  // 1. jQuery: Mobile menu toggle
  $("#menu-btn").on("click", function () {
    $("#nav-links").slideToggle(200);
    var expanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!expanded));
  });

  // 2. jQuery: Fade-in animation for sections on page load
  $(".fade-section").hide().fadeIn(600);

  // 3. jQuery: Project category filter (on projects.html)
  $(".filter-btn").on("click", function () {
    var selected = $(this).attr("data-filter");

    // Highlight clicked filter button
    $(".filter-btn").removeClass("active-filter");
    $(this).addClass("active-filter");

    var visibleCount = 0;

    $(".project-card").each(function () {
      var category = $(this).attr("data-category");

      if (selected === "all" || category === selected) {
        $(this).fadeIn(250);
        visibleCount++;
      } else {
        $(this).hide();
      }
    });

    // Show message if no cards match the selected filter
    if (visibleCount === 0) {
      $("#no-projects").show();
    } else {
      $("#no-projects").hide();
    }
  });

});

// 4. Plain JavaScript: Light / Dark theme toggle (saved in localStorage)
var themeBtn = document.getElementById("theme-toggle");
var savedTheme = localStorage.getItem("theme");

// Apply saved theme on every page load
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  if (themeBtn) {
    themeBtn.textContent = "Light Mode";
  }
}

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
      localStorage.setItem("theme", "dark");
      themeBtn.textContent = "Light Mode";
    } else {
      localStorage.setItem("theme", "light");
      themeBtn.textContent = "Dark Mode";
    }
  });
}

// 5. Plain JavaScript: Print button (on resume.html)
var printBtn = document.getElementById("print-btn");
if (printBtn) {
  printBtn.addEventListener("click", function () {
    window.print();
  });
}

// 6. Plain JavaScript: Contact form validation (on contact.html)
var contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // Stop the form from reloading the page (no backend server)
    event.preventDefault();

    var nameInput = document.getElementById("name").value.trim();
    var emailInput = document.getElementById("email").value.trim();
    var messageInput = document.getElementById("message").value.trim();

    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var messageError = document.getElementById("message-error");
    var successMsg = document.getElementById("form-success");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.style.display = "none";

    var isValid = true;

    // Validate Name
    if (nameInput === "") {
      nameError.textContent = "Please enter your name.";
      isValid = false;
    }

    // Validate Email format using a simple regular expression
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput === "") {
      emailError.textContent = "Please enter your email.";
      isValid = false;
    } else if (!emailPattern.test(emailInput)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Validate Message
    if (messageInput === "") {
      messageError.textContent = "Please enter a message.";
      isValid = false;
    } else if (messageInput.length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      isValid = false;
    }

    // Show success message and clear inputs if everything is valid
    if (isValid) {
      successMsg.style.display = "block";
      contactForm.reset();
    }
  });
}
