<?php

header("Content-Type: application/json; charset=utf-8");

$database = new SQLite3("ajax_products.db");

if (isset($_GET["brand"])) {
    $brand = $_GET["brand"];
    if (strlen($brand) < 2) {
        http_response_code(400);
        echo json_encode(["$brand: this brand does not have enough characters."]);
        exit;
    } elseif (strlen($brand) > 20) {
        http_response_code(400);
        echo json_encode(["$brand: this brand has too many characters."]);
        exit;
    }
    if (!preg_match('/^[a-zA-Z0-9\-\&]+$/', $brand)) {
        http_response_code(400);
        echo json_encode(["$brand: this brand has invalid characters."]);
        exit;
    }
    $stmt = $database->prepare('SELECT COUNT(*) FROM products WHERE brand = :brand');
    $stmt->bindValue(':brand', strtolower($brand), SQLITE3_TEXT);
    $result = $stmt->execute();
    $row = $result->fetchArray(SQLITE3_ASSOC);
    if ($row['COUNT(*)'] > 0) {
        http_response_code(400);
        echo json_encode(["$brand: this brand already exists in databases."]);
        exit;
    }
    $type = isset($_GET["type"]) ? $_GET["type"] : null;
    if ($type) {
        $stmt = $database->prepare('SELECT COUNT(*) FROM products WHERE type = :type');
        $stmt->bindValue(':type', strtolower($type), SQLITE3_TEXT);
        $result = $stmt->execute();
        $row = $result->fetchArray(SQLITE3_ASSOC);
        
        if ($row['COUNT(*)'] == 0) {
            http_response_code(200);
            echo json_encode(["$brand: this brand is valid for the type $type."]);
            exit;
        }
    }
    echo json_encode(["$brand: this brand is valid for the type $type."]);
} elseif (isset($_GET["type"])) {
    $type = $_GET["type"];
    if (strlen($type) < 3) {
        http_response_code(400);
        echo json_encode(["$type: this type does not have enough characters."]);
        exit;
    } elseif (strlen($type) > 10) {
        http_response_code(400);
        echo json_encode(["$type: this type has too many characters."]);
        exit;
    }
    if (!preg_match('/^[a-zA-Z\-]+$/', $type)) {
        http_response_code(400);
        echo json_encode(["$type: this type has non-alphabetical characters (different from '-')."]);
        exit;
    }
    $stmt = $database->prepare('SELECT COUNT(*) FROM products WHERE type = :type');
    $stmt->bindValue(':type', strtolower($type), SQLITE3_TEXT);
    $result = $stmt->execute();
    $row = $result->fetchArray(SQLITE3_ASSOC);
    if ($row['COUNT(*)'] == 0) {
        http_response_code(400);
        echo json_encode(["$type: this type doesn't exist in our shop."]);
        exit;
    }
    echo json_encode(["$type: this type exists in databases."]);
} else {
    echo json_encode(["No type or brand sent yet!"]);
}

?>