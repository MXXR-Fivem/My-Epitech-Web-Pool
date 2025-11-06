<?php
    header("Content-Type: application/json; charset=utf8");
    $name = isset($_GET["name"]) ? $_GET["name"] : "Unknown";
    echo json_encode(["name" => $name]);
?>