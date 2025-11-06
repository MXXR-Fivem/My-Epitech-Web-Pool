<?php
    header("Content-Type: application/json; charset=utf8");

    $email = isset($_POST["email"]) ? $_POST["email"] : "Unknown";
    if ($email !== "Unknown") {
        if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(200);
            echo json_encode(["email" => $email, "isValid" => "address is valid"]);
        } else {
            http_response_code(400);
            echo json_encode(["email" => $email, "isValid" => "address is not valid"]);
        }
    }
?>