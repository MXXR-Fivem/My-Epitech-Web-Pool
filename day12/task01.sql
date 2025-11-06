SELECT
    COUNT(*) AS "Number of members",
    ROUND(AVG(strftime("%Y", "now") - strftime("%Y", birthdate))) AS "Average age"
FROM profiles;