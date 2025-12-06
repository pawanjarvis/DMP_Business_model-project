<?php
// login.php - JSON-based Login Script
session_start();

// JSON file path
$jsonFile = 'data.json';

// Get form data
$mobile = $_POST['mobile'];
$password = $_POST['password'];

// Check if JSON file exists
if (!file_exists($jsonFile)) {
    die("Error: No users registered yet. <a href='registration.html'>Register first</a>");
}

// Read user data
$jsonData = file_get_contents($jsonFile);
$data = json_decode($jsonData, true);

// Check if JSON decode was successful and users array exists
if ($data === null || !isset($data['users'])) {
    die("Error: Invalid data format. <a href='registration.html'>Register first</a>");
}

// Find user by mobile number
$userFound = false;
foreach ($data['users'] as $user) {
    if ($user['mobile'] === $mobile) {
        $userFound = true;
        // Verify password
        if (password_verify($password, $user['password'])) {
            // Login successful - redirect to login-thank-you page with user data
            header("Location: login-thank-you.html?name=" . urlencode($user['name']) . 
                   "&mobile=" . urlencode($user['mobile']) . "&email=" . urlencode($user['email']) . 
                   "&address=" . urlencode($user['address']));
            exit();
        } else {
            echo "Error: Invalid password. <a href='login.html'>Try again</a>";
        }
        break;
    }
}

if (!$userFound) {
    echo "Error: User not found. <a href='registration.html'>Register first</a>";
}
?>