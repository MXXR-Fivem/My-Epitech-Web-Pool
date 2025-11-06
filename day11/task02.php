<?php

function render_body(string $str) {
    if ((!empty($str)) && ($str === "home" or $str === "sql" or $str === "php")) {
        return file_get_contents($str.".html");
    } else {
        return '<p>Unknown page</p>';
    }
}

?>