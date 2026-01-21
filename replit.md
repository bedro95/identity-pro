# Identity Pro

## Overview

Identity Pro is a simple web application that displays a user's X (Twitter) profile information. It connects to the X API to fetch and render authenticated user data including profile picture, bio, username, and follower count. The application serves a single-page view using server-side rendering.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Framework
- **Express.js (v5)** serves as the web framework
- Single route (`/`) handles the main page request
- Server binds to all network interfaces (`0.0.0.0`) for Replit compatibility

### Templating
- **EJS** is used for server-side HTML rendering
- Views are stored in the default `views/` directory
- Two templates exist: `index.ejs` (main page) and `error.ejs` (error handling)

### API Integration Pattern
- X API credentials are loaded from environment variables using `dotenv`
- The `twitter-api-v2` library handles OAuth 1.0a authentication
- API calls fetch the authenticated user's profile data on each page load
- Profile images are processed to remove the `_normal` suffix for higher resolution

### Static Assets
- Static files are served from the `public/` directory

### Error Handling
- API errors are caught and render a dedicated error page
- Errors are logged to console for debugging

## External Dependencies

### X (Twitter) API
The application requires four OAuth 1.0a credentials stored as environment variables:
- `X_API_KEY` - API key (consumer key)
- `X_API_SECRET` - API secret (consumer secret)
- `X_ACCESS_TOKEN` - User access token
- `X_ACCESS_SECRET` - User access token secret

These credentials must have read access to the authenticated user's profile data. The app uses the v2 API endpoint (`/2/users/me`).

### Environment Variables
- `PORT` - Server port (defaults to 5000 if not set)