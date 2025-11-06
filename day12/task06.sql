SELECT 
    title AS "Movie title",
    CAST(julianday("now")-julianday(release_date) AS INT) AS "Number of days passed"
FROM movies
WHERE release_date IS NOT NULL;