const {
  getGithubProfile,
  getUserRepos,
} = require("../services/githubService");

const {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
} = require("../models/profileModel");

// Analyze and Store GitHub Profile
const analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await getGithubProfile(username);
    const repos = await getUserRepos(username);

    let totalStars = 0;
    let mostStarredRepo = "";
    let mostStarredRepoStars = 0;

    const languages = {};

    let lastActivity = null;

    repos.forEach((repo) => {
      totalStars += repo.stargazers_count;

      if (repo.stargazers_count > mostStarredRepoStars) {
        mostStarredRepoStars = repo.stargazers_count;
        mostStarredRepo = repo.name;
      }

      if (repo.language) {
        languages[repo.language] =
          (languages[repo.language] || 0) + 1;
      }

      if (
        !lastActivity ||
        new Date(repo.updated_at) > new Date(lastActivity)
      ) {
        lastActivity = repo.updated_at;
      }
    });

    const followersRepoRatio =
      profile.public_repos > 0
        ? profile.followers / profile.public_repos
        : 0;

    const accountAge =
      new Date().getFullYear() -
      new Date(profile.created_at).getFullYear();

    const profileScore =
      profile.followers * 2 +
      profile.public_repos +
      profile.public_gists;

    const profileData = {
      username: profile.login,
      name: profile.name,
      followers: profile.followers,
      following: profile.following,
      public_repos: profile.public_repos,
      public_gists: profile.public_gists,

      account_age: accountAge,
      profile_score: profileScore,
      profile_url: profile.html_url,

      total_stars: totalStars,
      most_starred_repo: mostStarredRepo,
      most_starred_repo_stars: mostStarredRepoStars,

      top_languages: JSON.stringify(languages),

      followers_repo_ratio: Number(
        followersRepoRatio.toFixed(2)
      ),

      last_activity: lastActivity
        ? lastActivity.replace("T", " ").replace("Z", "")
        : null,
    };

    await saveProfile(profileData);

    res.status(201).json({
      success: true,
      message: "Profile analyzed and stored successfully",
      data: profileData,
    });
  } catch (error) {
    console.error(error);

    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: "GitHub user not found",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Stored Profiles
const getProfiles = async (req, res) => {
  try {
    const profiles = await getAllProfiles();

    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Stored Profile
const getProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await getProfileByUsername(username);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  analyzeProfile,
  getProfiles,
  getProfile,
};