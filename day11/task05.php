<?php

function form_is_submitted() {
    return isset($_POST["submit"]);
}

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
    if (!empty($_POST["curriculum"])) {
        if ($_POST["curriculum"] === "msc") $name = "MSc Pro";
        if ($_POST["curriculum"] === "pge") $name = "PGE (Programme Grande Ecole)";
        if ($_POST["curriculum"] === "coding") $name = "Coding Academy";
        if ($_POST["curriculum"] === "wac") $name = "Web@cademie";
        echo " I'm a student of " . $name . ".";
    }
}

?>