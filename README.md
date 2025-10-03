# Fantasy Cricket 11 App

## Overview
Fantasy Cricket 11 is a web application that allows users to create and manage their fantasy cricket teams based on the Indian cricket team's schedule for 2025 and 2026. The application includes user signup functionality, utilizes an SQLite database for storing user details and schedule information, and implements a fantasy points system for contests.

## Features
- User signup and authentication
- Management of user profiles
- Retrieval and management of cricket schedules
- Creation and management of fantasy contests
- Fantasy points calculation based on player performance

## Technologies Used
- Node.js
- Express.js
- TypeScript
- SQLite
- ESPN Cricinfo API

## Project Structure
```
fantasy-cricket-11-app
├── src
│   ├── app.ts
│   ├── controllers
│   │   ├── authController.ts
│   │   ├── userController.ts
│   │   ├── scheduleController.ts
│   │   └── contestController.ts
│   ├── routes
│   │   ├── authRoutes.ts
│   │   ├── userRoutes.ts
│   │   ├── scheduleRoutes.ts
│   │   └── contestRoutes.ts
│   ├── models
│   │   ├── user.ts
│   │   ├── schedule.ts
│   │   └── contest.ts
│   ├── services
│   │   ├── espnApiService.ts
│   │   └── pointsSystemService.ts
│   ├── database
│   │   └── sqlite.ts
│   └── types
│       └── index.ts
├── public
│   ├── index.html
│   └── styles.css
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd fantasy-cricket-11-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Set up the SQLite database:
   - Ensure you have SQLite installed.
   - Run the database initialization script (if available).

5. Start the application:
   ```
   npm start
   ```

## Usage
- Visit the application in your web browser at `http://localhost:3000`.
- Sign up for a new account or log in to an existing account.
- Create your fantasy cricket team and participate in contests based on the upcoming matches.

## API Integration
The application fetches cricket schedules and player data from the ESPN Cricinfo API. Ensure you have the necessary API keys and permissions to access the data.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.