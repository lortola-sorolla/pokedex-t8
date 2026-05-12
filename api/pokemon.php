<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require "config.php";

$sql = "SELECT * FROM pokemon WHERE 1=1";

if (!empty($_GET["nombre"])) {
    $nombre = mysqli_real_escape_string($conexion, $_GET["nombre"]);
    $sql .= " AND name LIKE '%$nombre%'";
}

if (!empty($_GET["tipo"])) {
    $tipo = mysqli_real_escape_string($conexion, $_GET["tipo"]);
    $sql .= " AND (type1 = '$tipo' OR type2 = '$tipo')";
}

if (!empty($_GET["generacion"])) {
    $gen = (int) $_GET["generacion"];
    $sql .= " AND generation = $gen";
}

if (isset($_GET["legendario"]) && $_GET["legendario"] !== "") {
    $leg = (int) $_GET["legendario"];
    $sql .= " AND is_legendary = $leg";
}

$resultado = mysqli_query($conexion, $sql);

if (!$resultado) {
    http_response_code(500);
    echo json_encode(["error" => "Error en la consulta"]);
    exit;
}

$pokemon = [];
while ($fila = mysqli_fetch_assoc($resultado)) {
    $pokemon[] = $fila;
}

echo json_encode($pokemon);

mysqli_close($conexion);
