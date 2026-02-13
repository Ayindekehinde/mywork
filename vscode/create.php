<?php
 echo "php is working";
error_reporting(E_ALL);
ini_set('display_errors', 1);

include "config.php";

$email = $_POST['email'];
$password = $_POST['password'];

// check if email exists
$check = $conn->prepare("SELECT * FROM myapp WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();

$result = $check->get_result();

if ($result->num_rows > 0) {
    echo "exists";
    exit();
}

// hash password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// insert new user
$insert = $conn->prepare("INSERT INTO myapp (email, password) VALUES (?, ?)");
$insert->bind_param("ss", $email, $hashedPassword);

if ($insert->execute()) {
    echo "success";
} else {
    echo "error";
}
?>