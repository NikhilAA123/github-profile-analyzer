const db = require("../config/db");

const saveProfile = async (profile) => {
  const query = `
    INSERT INTO github_profiles (
      username,
      name,
      followers,
      following,
      public_repos,
      public_gists,
      account_age,
      profile_score,
      profile_url,
      total_stars,
      most_starred_repo,
      most_starred_repo_stars,
      top_languages,
      followers_repo_ratio,
      last_activity
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      followers = VALUES(followers),
      following = VALUES(following),
      public_repos = VALUES(public_repos),
      public_gists = VALUES(public_gists),
      account_age = VALUES(account_age),
      profile_score = VALUES(profile_score),
      profile_url = VALUES(profile_url),
      total_stars = VALUES(total_stars),
      most_starred_repo = VALUES(most_starred_repo),
      most_starred_repo_stars = VALUES(most_starred_repo_stars),
      top_languages = VALUES(top_languages),
      followers_repo_ratio = VALUES(followers_repo_ratio),
      last_activity = VALUES(last_activity)
  `;

  const values = [
    profile.username,
    profile.name,
    profile.followers,
    profile.following,
    profile.public_repos,
    profile.public_gists,
    profile.account_age,
    profile.profile_score,
    profile.profile_url,

    profile.total_stars,
    profile.most_starred_repo,
    profile.most_starred_repo_stars,
    profile.top_languages,
    profile.followers_repo_ratio,
    profile.last_activity,
  ];

  return db.query(query, values);
};

const getAllProfiles = async () => {
  const [rows] = await db.query(
    "SELECT * FROM github_profiles ORDER BY analyzed_at DESC"
  );

  return rows;
};

const getProfileByUsername = async (username) => {
  const [rows] = await db.query(
    "SELECT * FROM github_profiles WHERE username = ?",
    [username]
  );

  return rows[0];
};

module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
};