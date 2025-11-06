<?php

function dog_bark(int $woof_nb) {
    if ($woof_nb < 1) {
        echo "\n";
    } else {
        for ($i = 1; $i <= $woof_nb; $i++) {
            echo "woof";
            if ($i !== $woof_nb) {
                echo " ";
            } elseif ($i === $woof_nb) {
                echo "\n";
            }
        }
    }
}

?>