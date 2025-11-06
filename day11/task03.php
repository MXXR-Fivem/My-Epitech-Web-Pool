<?php

function dynamic_body() {
    if (!empty($_GET["page"])) {
        return file_get_contents($_GET["page"].".html");
    } else {
        return "<p>Unknown page</p>";
    }
}

?>