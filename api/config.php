<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "pokemon_db";

$conexion = mysqli_connect($host, $user, $pass, $db);

if (!$conexion) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode(["error" => "No se pudo conectar a la base de datos"]);
    exit;
}

mysqli_set_charset($conexion, "utf8");
