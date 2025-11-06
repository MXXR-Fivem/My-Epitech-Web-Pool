SELECT title FROM movies 
JOIN genres ON genres.id = movies.genre_id 
WHERE genres.name = "action" OR genres.name = "romance";