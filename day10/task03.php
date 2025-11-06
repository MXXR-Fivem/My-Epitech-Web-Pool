<?php

function get_shortest(array $tab) {
    $shortestWord = null;
    foreach ($tab as $elt) {
        if ($shortestWord == null || strlen($elt) < strlen($shortestWord)) {
            $shortestWord = $elt;
        }
    }
    return $shortestWord;
}

?>