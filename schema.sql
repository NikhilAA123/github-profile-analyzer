Table,"Create Table"
github_profiles,"CREATE TABLE `github_profiles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `followers` int DEFAULT '0',
  `following` int DEFAULT '0',
  `public_repos` int DEFAULT '0',
  `public_gists` int DEFAULT '0',
  `account_age` int DEFAULT NULL,
  `profile_score` int DEFAULT NULL,
  `profile_url` varchar(500) DEFAULT NULL,
  `analyzed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `total_stars` int DEFAULT '0',
  `most_starred_repo` varchar(255) DEFAULT NULL,
  `most_starred_repo_stars` int DEFAULT '0',
  `top_languages` json DEFAULT NULL,
  `followers_repo_ratio` float DEFAULT NULL,
  `last_activity` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci"
