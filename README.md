# OpportunityHub

AI-powered career and scholarship tracker for students. Discover, save and track internships, scholarships, hackathons, research programs and entry-level jobs, with AI help for resumes and applications.

> Status: work in progress. The backend authentication module is complete. The frontend and AI features are being built.

## Planned Features

- User authentication with JWT
- Opportunity management with search and filters
- Application tracker (Interested, Applied, Shortlisted, Rejected, Selected)
- AI resume analyzer (Google Gemini)
- AI opportunity matcher
- AI cover letter and email assistant

## Tech Stack

- **Frontend:** React, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT, bcrypt
- **AI:** Google Gemini API
- **Deployment:** AWS (EC2, S3, Amplify or CloudFront), MongoDB Atlas

## Completed So Far

- Express server with MVC folder structure
- MongoDB Atlas connection
- Health check endpoint
- User registration with password hashing
- User login with JWT
- Route protection middleware

## Run the Backend Locally

1. Clone the repository and open the `backend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example` and fill in your own values.
4. Start the development server:

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint             | Description                 | Auth |
| ------ | -------------------- | --------------------------- | ---- |
| GET    | `/api/health`        | Server and database status  | No   |
| POST   | `/api/auth/register` | Create a new account        | No   |
| POST   | `/api/auth/login`    | Log in and receive a token  | No   |
| GET    | `/api/auth/me`       | Get the logged-in user      | Yes  |