<?php
// registration.php - JSON-based Registration Script

// JSON file path
$jsonFile = 'data.json';

// Get form data
$name = $_POST['name'];
$mobile = $_POST['mobile'];
$email = $_POST['email'];
$address = $_POST['address'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);
$registeredDate = date('Y-m-d H:i:s'); // Current date and time

// Validate mobile number
if (!preg_match('/^\d{10}$/', $mobile)) {
    die("Error: Invalid mobile number. <a href='registration.html'>Try again</a>");
}

// Check if JSON file exists, if not create it
if (!file_exists($jsonFile)) {
    $initialData = json_encode(['users' => []], JSON_PRETTY_PRINT);
    file_put_contents($jsonFile, $initialData);
}

// Read existing data
$jsonData = file_get_contents($jsonFile);
$data = json_decode($jsonData, true);

// Check if JSON decode was successful
if ($data === null) {
    $data = ['users' => []];
}

// Check if mobile already exists
foreach ($data['users'] as $user) {
    if ($user['mobile'] === $mobile) {
        die("Error: Mobile number already registered. <a href='registration.html'>Try again</a>");
    }
}

// Add new user
$newUser = [
    'name' => $name,
    'mobile' => $mobile,
    'email' => $email,
    'address' => $address,
    'password' => $password,
    'registeredDate' => $registeredDate
];

$data['users'][] = $newUser;

// Save back to JSON file
if (file_put_contents($jsonFile, json_encode($data, JSON_PRETTY_PRINT))) {
    // Registration successful, redirect to thank-you page with user data
    header("Location: thank-you.html?type=registration&name=" . urlencode($name) . 
           "&mobile=" . urlencode($mobile) . "&email=" . urlencode($email) . 
           "&address=" . urlencode($address));
    exit();
} else {
    echo "Error: Unable to save data. <a href='registration.html'>Try again</a>";
}
?>