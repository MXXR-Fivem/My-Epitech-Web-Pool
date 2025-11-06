<?php

function calc_average(array $tab) {
    return round(array_sum($tab)/count($tab), 1);
}

?>