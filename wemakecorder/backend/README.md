# Backend Project Structure

## Folders

- **src/**: Source code
  - **config/**: Configuration files (e.g., db.js)
  - **controllers/**: Route handler logic
  - **middleware/**: Express middleware (auth, error handling)
  - **models/**: Database models
  - **otp/**: OTP helpers/config (if needed)
  - **routes/**: Express route definitions
  - **utils/**: Helper functions
- **tests/**: Automated tests

## Key Files

- **src/app.js**: Main Express app
- **src/server.js**: Server entry point
- **.env**: Environment variables
- **package.json**: Project dependencies

## Example Usage

- Add new routes in `routes/`, logic in `controllers/`, and models in `models/`.
- Use middleware for authentication and error handling.
- Place utility functions in `utils/`.

---

This structure keeps your backend organized and scalable!
