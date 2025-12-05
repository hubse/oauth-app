# Instagram Auth Demo

A simple Node.js application demonstrating Instagram OAuth authentication using Express.js. This app allows users to log in via Instagram and fetches basic user profile information.

## Features

- Instagram OAuth 2.0 authentication flow
- Fetches user ID and username after successful login
- Simple web interface for initiating login
- Error handling for authentication failures

## Prerequisites

- Node.js (version 14 or higher)
- An Instagram Developer account with a registered app
- Instagram App ID, App Secret, and Redirect URI

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd instagram-auth-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Instagram app credentials:
   ```
   INSTAGRAM_APP_ID=your_app_id_here
   INSTAGRAM_APP_SECRET=your_app_secret_here
   REDIRECT_URI=http://localhost:3000/auth/instagram/callback
   PORT=3000
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000` to test the authentication.

## Usage

1. Click the "Connect Instagram" button on the homepage.
2. You'll be redirected to Instagram for authorization.
3. After granting permission, you'll be redirected back to the app and see your username and user ID.

## API Endpoints

- `GET /` - Serves the login page
- `GET /auth/instagram` - Initiates Instagram OAuth flow
- `GET /auth/instagram/callback` - Handles the OAuth callback and fetches user data

## Dependencies

- `express` - Web framework
- `axios` - HTTP client for API requests
- `dotenv` - Environment variable management
- `qs` - Query string parsing

## Notes

- Ensure your Instagram app is configured with the correct redirect URI.
- This is a demo application and should not be used in production without additional security measures.
- Instagram's API may have rate limits and require app review for certain permissions.

## License

This project is for educational purposes. Please refer to Instagram's Developer Terms of Service.
