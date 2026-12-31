<?php
/* ===================================================
   submit.php - Server-Side Validation & Output Page
   BCSL504 Web Technology Lab
   =================================================== */

// 1. Accept POST requests only; otherwise redirect back to index.html
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit();
}

// Helper function to safely escape output (prevents XSS attacks)
function e($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

// Allowed lists for radio buttons, dropdowns, and checkboxes
$allowedGenders = ["Male", "Female", "Other"];
$allowedBranches = ["CSE", "ISE", "ECE", "EEE", "ME", "CV", "AI & ML"];
$allowedSemesters = ["1", "2", "3", "4", "5", "6", "7", "8"];
$allowedEvents = ["Coding", "Quiz", "Paper Presentation", "UI Design"];

// 2. Read inputs safely (using ?? prevents "Undefined array key" warnings)
$fullname = trim($_POST["fullname"] ?? "");
$usn      = trim($_POST["usn"] ?? "");
$email    = trim($_POST["email"] ?? "");
$phone    = trim($_POST["phone"] ?? "");
$dob      = trim($_POST["dob"] ?? "");
$gender   = trim($_POST["gender"] ?? "");
$branch   = trim($_POST["branch"] ?? "");
$semester = trim($_POST["semester"] ?? "");
$address  = trim($_POST["address"] ?? "");
$terms    = isset($_POST["terms"]);

// Safely handle missing events checkboxes without PHP warnings
$rawEvents = $_POST["events"] ?? [];
$events = [];
if (is_array($rawEvents)) {
    foreach ($rawEvents as $ev) {
        if (is_string($ev) && in_array($ev, $allowedEvents, true)) {
            $events[] = $ev;
        }
    }
}

// 3. Re-validate every field on the server side
$errors = [];

if ($fullname === "" || strlen($fullname) < 2) {
    $errors[] = "Full Name is required (at least 2 characters).";
}

if ($usn === "") {
    $errors[] = "USN is required.";
}

if ($email === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "A valid Email address is required.";
}

if (!preg_match("/^[0-9]{10}$/", $phone)) {
    $errors[] = "Phone number must be exactly 10 digits.";
}

if ($dob === "") {
    $errors[] = "Date of Birth is required.";
} else {
    $dobObj = DateTime::createFromFormat("Y-m-d", $dob);
    $today = date("Y-m-d");
    if (!$dobObj || $dobObj->format("Y-m-d") !== $dob) {
        $errors[] = "Date of Birth must be a valid date.";
    } elseif ($dob > $today) {
        $errors[] = "Date of Birth cannot be in the future.";
    }
}

if (!in_array($gender, $allowedGenders, true)) {
    $errors[] = "Please select a valid Gender.";
}

if (!in_array($branch, $allowedBranches, true)) {
    $errors[] = "Please select a valid Branch.";
}

if (!in_array($semester, $allowedSemesters, true)) {
    $errors[] = "Please select a valid Semester (1 to 8).";
}

if (count($events) === 0) {
    $errors[] = "Please select at least one Event.";
}

if ($address === "" || strlen($address) < 5) {
    $errors[] = "Address is required (at least 5 characters).";
}

if (!$terms) {
    $errors[] = "You must accept the confirmation checkbox.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registration Summary | BCSL504</title>
  <!-- Same external stylesheet as index.html -->
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <!-- Header -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand">Online Registration</a>
      <span class="header-tag">BCSL504 Web Technology Lab</span>
    </div>
  </header>

  <!-- Main Content -->
  <main class="container">
    <section class="card">

      <?php if (count($errors) > 0): ?>
        <!-- Shown if server-side validation fails -->
        <h1 class="status-heading error-heading">Validation Failed</h1>
        <p class="subtitle">Please fix the following errors and submit the form again:</p>

        <ul class="error-list">
          <?php foreach ($errors as $err): ?>
            <li><?php echo e($err); ?></li>
          <?php endforeach; ?>
        </ul>

        <div class="btn-group no-print">
          <a href="index.html" class="btn">Back to Form</a>
        </div>

      <?php else: ?>
        <!-- Shown when all fields pass server-side validation -->
        <h1 class="status-heading success-heading">Registration Successful!</h1>
        <p class="subtitle">Your submitted details are displayed below. Save or print this page for your record.</p>

        <div class="table-wrap">
          <table class="summary-table">
            <tbody>
              <tr>
                <th scope="row">Full Name</th>
                <td><?php echo e($fullname); ?></td>
              </tr>
              <tr>
                <th scope="row">USN</th>
                <td><?php echo e($usn); ?></td>
              </tr>
              <tr>
                <th scope="row">Email</th>
                <td><?php echo e($email); ?></td>
              </tr>
              <tr>
                <th scope="row">Phone</th>
                <td><?php echo e($phone); ?></td>
              </tr>
              <tr>
                <th scope="row">Date of Birth</th>
                <td><?php echo e($dob); ?></td>
              </tr>
              <tr>
                <th scope="row">Gender</th>
                <td><?php echo e($gender); ?></td>
              </tr>
              <tr>
                <th scope="row">Branch</th>
                <td><?php echo e($branch); ?></td>
              </tr>
              <tr>
                <th scope="row">Semester</th>
                <td><?php echo e($semester); ?></td>
              </tr>
              <tr>
                <th scope="row">Events Selected</th>
                <td><?php echo e(implode(", ", $events)); ?></td>
              </tr>
              <tr>
                <th scope="row">Address</th>
                <td><?php echo nl2br(e($address)); ?></td>
              </tr>
              <tr>
                <th scope="row">Terms Accepted</th>
                <td>Yes</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="btn-group no-print">
          <a href="index.html" class="btn btn-outline">Back to Form</a>
          <button type="button" class="btn" onclick="window.print()">Print</button>
        </div>

      <?php endif; ?>

    </section>
  </main>

  <!-- Footer (replace with your name and USN) -->
  <footer class="site-footer">
    <div class="container">
      <p>&copy; 2026 [Your Name] | USN: [Your USN] | BCSL504 Web Technology Lab</p>
    </div>
  </footer>

</body>
</html>
