SELECT COUNT(*) AS 'Number of movies that starts with "eX"' FROM movies 
WHERE SUBSTRING(movies.title, 1, 2) = "eX";