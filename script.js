/* ===================================================
   js/script.js - jQuery Client-Side Validation
   BCSL504 Web Technology Lab
   =================================================== */

$(document).ready(function () {

  // Helper function to clear all error messages and red borders
  function clearErrors() {
    $(".error-msg").text("");
    $(".input-error").removeClass("input-error");
  }

  // Helper function to display an error message under a field
  function showError(errorId, message, fieldSelector) {
    $(errorId).text(message);
    if (fieldSelector) {
      $(fieldSelector).addClass("input-error");
    }
  }

  // Clear all errors when Reset button is clicked
  $("#reset-btn").on("click", function () {
    clearErrors();
  });

  // Validate form before submitting to submit.php
  $("#registration-form").on("submit", function (event) {
    clearErrors();
    var isValid = true;

    // 1. Full Name
    var fullname = $.trim($("#fullname").val());
    if (fullname === "") {
      showError("#fullname-error", "Please enter your full name.", "#fullname");
      isValid = false;
    } else if (fullname.length < 2) {
      showError("#fullname-error", "Name must be at least 2 characters.", "#fullname");
      isValid = false;
    }

    // 2. USN
    var usn = $.trim($("#usn").val());
    if (usn === "") {
      showError("#usn-error", "Please enter your USN.", "#usn");
      isValid = false;
    }

    // 3. Email format check
    var email = $.trim($("#email").val());
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      showError("#email-error", "Please enter your email address.", "#email");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      showError("#email-error", "Please enter a valid email address.", "#email");
      isValid = false;
    }

    // 4. 10-digit Phone check
    var phone = $.trim($("#phone").val());
    var phonePattern = /^[0-9]{10}$/;
    if (phone === "") {
      showError("#phone-error", "Please enter your phone number.", "#phone");
      isValid = false;
    } else if (!phonePattern.test(phone)) {
      showError("#phone-error", "Phone number must be exactly 10 digits.", "#phone");
      isValid = false;
    }

    // 5. Date of Birth (required and not in the future)
    var dob = $("#dob").val();
    var today = new Date().toISOString().split("T")[0];
    if (dob === "") {
      showError("#dob-error", "Please select your date of birth.", "#dob");
      isValid = false;
    } else if (dob > today) {
      showError("#dob-error", "Date of birth cannot be in the future.", "#dob");
      isValid = false;
    }

    // 6. Gender (radio button)
    if ($("input[name='gender']:checked").length === 0) {
      showError("#gender-error", "Please select your gender.");
      isValid = false;
    }

    // 7. Branch (dropdown)
    if ($("#branch").val() === "") {
      showError("#branch-error", "Please select your branch.", "#branch");
      isValid = false;
    }

    // 8. Semester (dropdown)
    if ($("#semester").val() === "") {
      showError("#semester-error", "Please select your semester.", "#semester");
      isValid = false;
    }

    // 9. Events (at least one checkbox)
    if ($("input[name='events[]']:checked").length === 0) {
      showError("#events-error", "Please select at least one event.");
      isValid = false;
    }

    // 10. Address
    var address = $.trim($("#address").val());
    if (address === "") {
      showError("#address-error", "Please enter your address.", "#address");
      isValid = false;
    } else if (address.length < 5) {
      showError("#address-error", "Address must be at least 5 characters.", "#address");
      isValid = false;
    }

    // 11. Terms checkbox
    if (!$("#terms").is(":checked")) {
      showError("#terms-error", "Please confirm that your details are correct.");
      isValid = false;
    }

    // Stop form submission if any field is invalid
    if (!isValid) {
      event.preventDefault();
    }
  });

});
