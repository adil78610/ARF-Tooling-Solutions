<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "u619497713_Arf";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>