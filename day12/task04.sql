SELECT SUBSTRING(summary, 1, 92) AS "Summaries"
FROM movies
WHERE (id % 2) != 0 AND id > 42 AND id < 84;