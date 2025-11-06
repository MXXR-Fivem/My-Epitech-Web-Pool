<?php

function sequence(int $nbr): void {
    $oldSequence = "1";
    echo $oldSequence . "\n";
    for ($i = 1; $i <= $nbr; $i++) {
        $newSequence = "";
        $count = 1;
        for ($j = 1; $j <= strlen($oldSequence)-1; $j++) {
            if ($oldSequence[$j] == $oldSequence[$j-1]) {
                $count ++;
            } else {
                $newSequence .= $count . $oldSequence[$j-1];
                $count = 1;
            }
        }
        $newSequence .= $count . $oldSequence[strlen($oldSequence)-1];
        echo $newSequence . "\n";
        $oldSequence = $newSequence;
    }
}

?>