<?php

function whoami() {
    if ((empty($_POST["name"]) && empty($_POST["age"])) || ((!empty($_POST["name"]) && !is_string($_POST["name"])) && (empty($_POST["age"]) && !is_numeric($_POST["age"])))) {
        echo "Hi, I have no name.";
    } elseif (empty($_POST["name"])) {
        echo "Hi, I have no name and I'm " .$_POST["age"]. " years old.";
    } elseif ((!empty($_POST["name"]) && is_string($_POST["name"])) && (empty($_POST["age"]) || !is_numeric($_POST["age"]))) {
        echo "Hi, my name is " .$_POST["name"]. ".";
    } else {
        echo "Hi, my name is " . $_POST["name"] . " and I'm " .$_POST["age"]. " years old.";
    }
}

?>