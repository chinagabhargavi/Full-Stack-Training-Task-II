# Frontend - Employee Portal

This repository contains the frontend for a simple employee portal built with HTML, CSS, and JavaScript.

## Project Structure

- `client/index.html` - Login page.
- `client/register.html` - Registration page.
- `client/home.html` - Dashboard page shown after login.
- `client/style.css` - Styling for all pages.
- `client/script.js` - Frontend logic for registration, login, user session, and logout.
- `client/image.png` - Logo used across the app.

## Features

- Employee login form with email and password inputs.
- Registration form with name, email, mobile, password, and role selection.
- Dashboard page displaying user welcome text and role.
- Client-side user storage using `localStorage`.
- Simple success/error messaging and redirect behavior.

## How to Run

1. Open the `client` folder.
2. Open `index.html` in a browser.
3. Register a new user via `register.html`.
4. Login using the registered email and password.

## Notes

- This frontend uses browser `localStorage` for data persistence, so it is best for local demos and prototypes.
- No backend server is included.
- The app is designed for static hosting or local file preview.

## Improvements

Potential improvements include:
- Adding form validation and stronger password requirements.
- Replacing `localStorage` with a backend API.
- Improving mobile responsiveness and accessibility.
