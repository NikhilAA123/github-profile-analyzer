# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a backend service built with Node.js, Express.js, and MySQL. It fetches public GitHub profile data using the GitHub REST API, analyzes the profile, stores useful insights in a MySQL database, and provides APIs to retrieve analyzed profiles.

---

## Features

### Core Features

* Fetch GitHub profile data using GitHub username
* Analyze profile statistics
* Store analysis results in MySQL
* Retrieve all analyzed profiles
* Retrieve a single analyzed profile

### Bonus Features

* Account Age Calculation
* Profile Score Calculation
* Total Stars Across Repositories
* Most Starred Repository
* Top Programming Languages Used
* Followers-to-Repository Ratio
* Last Activity Tracking

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub REST API
* Axios
* dotenv

---

## Project Structure

```text
github-prof-analyzer/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── githubController.js
│   │
│   ├── models/
│   │   └── profileModel.js
│   │
│   ├── routes/
│   │   └── githubRoutes.js
│   │
│   ├── services/
│   │   └── githubService.js
│   │
│   └── app.js
│
├── database_schema.sql
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd github-prof-analyzer
```

### Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=github_analyzer
```

---

## Database Setup

Create database:

```sql
CREATE DATABASE github_analyzer;
```

Use the provided `database_schema.sql` file to create the table.

---

## Run Application

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

Server runs at:

```text
http://localhost:5000
```

---

## API Endpoints

### Health Check

```http
GET /
```

Response:

```json
{
  "success": true,
  "message": "GitHub Profile Analyzer API Running"
}
```

---

### Analyze GitHub Profile

```http
POST /api/github/analyze/:username
```

Example:

```http
POST /api/github/analyze/NikhilAA123
```

Response:

```json
{
  "success": true,
  "message": "Profile analyzed and stored successfully"
}
```

---

### Get All Profiles

```http
GET /api/github/profiles
```

Response:

```json
{
  "success": true,
  "count": 1,
  "data": [...]
}
```

---

### Get Single Profile

```http
GET /api/github/profiles/:username
```

Example:

```http
GET /api/github/profiles/NikhilAA123
```

Response:

```json
{
  "success": true,
  "data": {...}
}
```

---

## Database Fields

The application stores:

* username
* name
* followers
* following
* public_repos
* public_gists
* account_age
* profile_score
* profile_url
* total_stars
* most_starred_repo
* most_starred_repo_stars
* top_languages
* followers_repo_ratio
* last_activity
* analyzed_at

---

## Author

Nikhil Pantam

GitHub: https://github.com/NikhilAA123
